import test from "node:test";
import assert from "node:assert/strict";
import { zipSync, unzipSync, strToU8, strFromU8 } from "../static/vendor/fflate.mjs";
import { ATTACHMENT_LIMIT, createSubmissionFiles, assembleSubmissionFiles } from "../static/submission-parts.mjs";
import { SHARE_LIMIT, sha256 } from "../static/sharing.mjs";

const original = () => new Blob([zipSync({ "channel.json": strToU8('{"test":"transport"}'), "audio/test.wav": new Uint8Array(1000).fill(7) }, { level: 0 })]);
const bytesOf = async files => Promise.all(files.map(async f => new Uint8Array(await f.blob.arrayBuffer())));
function rewrite(bytes, change) {
  const files = unzipSync(bytes), info = JSON.parse(strFromU8(files["submission.json"]));
  change(info, files); files["submission.json"] = strToU8(JSON.stringify(info));
  return zipSync(files, { level: 0 });
}

test("small submission files remain ordinary ZIPs, including the exact split boundary", async () => {
  const blob = original();
  const files = await createSubmissionFiles(blob, "channel.zip", { partBytes: blob.size });
  assert.equal(files.length, 1); assert.equal(files[0].blob, blob); assert.equal(files[0].name, "channel.zip");
  assert.deepEqual(await assembleSubmissionFiles(await bytesOf(files)), new Uint8Array(await blob.arrayBuffer()));
  await assert.rejects(createSubmissionFiles(new Blob([new Uint8Array(SHARE_LIMIT + 1)]), "large.zip"), /100MB/);
});

test("split ZIPs restore exact bytes regardless of order and carry export-specific names", async () => {
  const blob = original(), files = await createSubmissionFiles(blob, "channel.zip", { partBytes: 400 });
  assert.equal(files.length, 4);
  assert.match(files[0].name, /channel-[a-f0-9]{12}\.part01-of-4\.zip$/);
  assert.ok(files.every(f => f.blob.size < ATTACHMENT_LIMIT));
  const bytes = await bytesOf(files);
  assert.deepEqual(await assembleSubmissionFiles(bytes.reverse()), new Uint8Array(await blob.arrayBuffer()));
});

test("missing, duplicate, mixed, corrupt, excessive and malformed parts cannot be assembled", async () => {
  const blob = original(), bytes = await bytesOf(await createSubmissionFiles(blob, "channel.zip", { partBytes: 400 }));
  const cases = [
    bytes.slice(1),
    [bytes[0], bytes[0], ...bytes.slice(2)],
    [new Uint8Array(await blob.arrayBuffer()), ...bytes.slice(1)],
    [rewrite(bytes[0], info => info.sha256 = "f".repeat(64)), ...bytes.slice(1)],
    [rewrite(bytes[0], (info, files) => files["payload.bin"][0] ^= 1), ...bytes.slice(1)],
    [rewrite(bytes[0], info => info.index = -1), ...bytes.slice(1)],
    [rewrite(bytes[0], info => info.bytes = SHARE_LIMIT + 1), ...bytes.slice(1)],
    [rewrite(bytes[0], (info, files) => files["extra.txt"] = strToU8("extra")), ...bytes.slice(1)],
    [...bytes, ...bytes], [],
  ];
  for (const parts of cases) await assert.rejects(assembleSubmissionFiles(parts), /incomplete, mixed or damaged/);
  // A payload with its own updated checksum must still fail the whole-package checksum.
  const changed = unzipSync(bytes[0]); changed["payload.bin"][0] ^= 1;
  const info = JSON.parse(strFromU8(changed["submission.json"])); info.payload_sha256 = await sha256(changed["payload.bin"]);
  changed["submission.json"] = strToU8(JSON.stringify(info));
  await assert.rejects(assembleSubmissionFiles([zipSync(changed), ...bytes.slice(1)]), /incomplete, mixed or damaged/);
});
