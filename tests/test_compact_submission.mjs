import test from "node:test";
import assert from "node:assert/strict";
import { indexedDB } from "fake-indexeddb";
import { Library } from "../static/library.mjs";
import { createBrowserAPI } from "../static/browser-api.mjs";
import { encodeChannel, decodeChannel, SUBMISSION_LIMIT, SHARE_LIMIT, sha256 } from "../static/sharing.mjs";
import { wavBlob, RATE, readWav } from "../static/audio.mjs";
import { mp3Info } from "../static/mp3-info.mjs";
import { zipSync, unzipSync, strFromU8, strToU8 } from "../static/vendor/fflate.mjs";
import { mkdtemp, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { listApprovedSubmission } from "../scripts/list-submission.mjs";
import { validateCatalog } from "../scripts/catalog.mjs";

const credit = { author: "Synthetic QA", license: "Test fixture", submission: true };
const library = () => new Library({ indexedDB, name: "compact-" + crypto.randomUUID() });
const list = async api => (await (await api.fetch("/api/shows")).json()).shows;
const showFor = (count, seconds) => ({ id: "qa_compact", title: "Synthetic radio", language: "en", difficulty: "basic", wish: "PRIVATE_WISH",
  episodes: Array.from({ length: count }, (_, i) => ({ id: `ep${i}`, title: `Episode ${i}`, status: "ready", duration_seconds: seconds,
    script: "Host: Hello.\nGuest: Hi.", input: { secret: "PRIVATE_INPUT" }, music_source: "generated" })) });

test("four finished episodes export as one compact ZIP without changing masters, and import atomically as WAV", async () => {
  const db = library(); await db.ready;
  const show = showFor(4, 150), original = wavBlob(new Float32Array(RATE * 150)), hash = await sha256(await original.arrayBuffer());
  await db.write([["shows", [show]], ...show.episodes.map(e => ["audio:" + e.id, original])]);
  const source = createBrowserAPI({ library: db, request() { throw Error("No cloud calls"); } }); await source.ready;
  const progress = [];
  const blob = await source.exportChannel(show.id, { ...credit, episodeIds: show.episodes.map(e => e.id), onProgress: p => progress.push(p.current) });
  assert.ok(original.size * 4 > 25_000_000);
  assert.ok(blob.size < SUBMISSION_LIMIT);
  const decoded = await decodeChannel(await blob.arrayBuffer());
  assert.equal(decoded.manifest.version, 2);
  assert.equal(decoded.manifest.episodes.length, 4);
  const catalogDir = await mkdtemp(join(tmpdir(), "diyfm-compact-list-"));
  try {
    await writeFile(join(catalogDir, "index.json"), JSON.stringify({ format: "diyfm-catalog", version: 1, channels: [] }));
    const listing = await listApprovedSubmission({ repository: "test/fm", issueNumber: 1, actor: "QA", permission: "write",
      issueBody: "[one ZIP](https://github.com/user-attachments/files/1/compact.zip)", catalogDir, fetchImpl: async () => new Response(blob) });
    assert.equal(listing.episodes, 4); assert.equal(await validateCatalog(catalogDir), 1);
  } finally { await rm(catalogDir, { recursive: true, force: true }); }
  assert.deepEqual(progress, [1, 2, 3, 4]);
  assert.doesNotMatch(strFromU8(decoded.files["channel.json"]), /PRIVATE_|host_voice|llm_model/);
  for (const ep of show.episodes) assert.equal(await sha256(await (await db.get("audio:" + ep.id)).arrayBuffer()), hash);
  const targetDB = library(); let decodes = 0;
  const target = createBrowserAPI({ library: targetDB, decodeAudio: async blob => {
    assert.equal(blob.type, "audio/mpeg"); assert.ok(mp3Info(new Uint8Array(await blob.arrayBuffer())));
    decodes++; return new Float32Array(RATE * 150);
  } }); await target.ready;
  const preview = await target.prepareImport(await blob.arrayBuffer());
  assert.equal((await list(target)).length, 0);
  const result = await target.commitImport(preview.token);
  assert.equal(result.episodes, 4); assert.equal(decodes, 4);
  const restored = (await list(target))[0];
  for (const ep of restored.episodes) {
    const wav = await targetDB.get("audio:" + ep.id);
    assert.equal(wav.type, "audio/wav"); assert.equal(readWav(await wav.arrayBuffer()).pcm.length, RATE * 150);
  }
  const full = await target.exportChannel(restored.id, { ...credit, submission: false, episodeIds: restored.episodes.map(e => e.id) });
  assert.equal((await decodeChannel(await full.arrayBuffer())).manifest.version, 1);
});

// Frame fixtures test byte budgets and bitrate selection, not sound decoding.
function frames(pcm, { bitrate }) {
  const index = { 64: 8, 80: 9, 96: 10, 128: 12 }[bitrate];
  const length = bitrate * 3, count = Math.ceil((pcm.length + 1104) / 576), bytes = new Uint8Array(length * count);
  for (let i = 0; i < bytes.length; i += length) bytes.set([255, 243, (index << 4) | 4, 192], i);
  return new Blob([bytes], { type: "audio/mpeg" });
}

test("near-100MiB masters select an appropriate bitrate and still produce one bounded ZIP", async () => {
  const show = showFor(10, 218), original = wavBlob(new Float32Array(RATE * 218)), bitrates = [];
  assert.ok(original.size * 10 < SHARE_LIMIT); assert.ok(original.size * 10 > SHARE_LIMIT * .99);
  const blob = await encodeChannel(show, { ...credit, episodeIds: show.episodes.map(e => e.id) }, async () => original, {
    mp3Encoder: async (pcm, opts) => { bitrates.push(opts.bitrate); return frames(pcm, opts); },
  });
  assert.deepEqual(bitrates, Array(10).fill(80)); assert.ok(blob.size < SUBMISSION_LIMIT);
  assert.equal((await decodeChannel(await blob.arrayBuffer())).manifest.episodes.length, 10);
});

test("malformed compressed media and oversized decoded budgets fail before writes", async () => {
  const show = showFor(1, 1), original = wavBlob(new Float32Array(RATE));
  const blob = await encodeChannel(show, { ...credit, episodeIds: ["ep0"] }, async () => original);
  const files = unzipSync(new Uint8Array(await blob.arrayBuffer()));
  const raw = JSON.parse(strFromU8(files["channel.json"])), path = raw.episodes[0].audio.path;
  const variants = [
    (m, f) => { f[path] = f[path].slice(0, -1); },
    (m, f) => { f[path][2] |= 8; },
    m => { m.episodes[0].duration_seconds = 3000; },
  ];
  for (const change of variants) {
    const f = Object.fromEntries(Object.entries(files).map(([k, v]) => [k, v.slice()])), m = structuredClone(raw);
    change(m, f); m.episodes[0].audio.bytes = f[path].length; m.episodes[0].audio.sha256 = await sha256(f[path]);
    f["channel.json"] = strToU8(JSON.stringify(m));
    await assert.rejects(decodeChannel(zipSync(f).buffer));
  }
  const target = createBrowserAPI({ library: library(), decodeAudio: async () => { throw Error("Decoder unavailable"); } }); await target.ready;
  await assert.rejects(target.prepareImport(await blob.arrayBuffer()), /Decoder unavailable/);
  assert.equal((await list(target)).length, 0);
  const controller = new AbortController(); controller.abort();
  await assert.rejects(encodeChannel(show, { ...credit, episodeIds: ["ep0"], signal: controller.signal }, async () => original), { name: "AbortError" });
});
