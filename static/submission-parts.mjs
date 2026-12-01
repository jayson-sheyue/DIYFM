// Transport envelopes for GitHub's per-attachment limit. The channel ZIP itself
// stays byte-for-byte compatible with existing DIYFM readers.
import { zipSync, unzipSync, strToU8, strFromU8 } from "./vendor/fflate.mjs";
import { SHARE_LIMIT, sha256 } from "./sharing.mjs?v=2.6.2";

export const ATTACHMENT_LIMIT = 24_000_000;
export const PART_BYTES = 23_000_000;
export const MAX_PARTS = 5;
const invalid = () => { throw Error("Submission parts are incomplete, mixed or damaged. Attach every part from the same export."); };

export async function createSubmissionFiles(blob, filename, { partBytes = PART_BYTES } = {}) {
  if (!(blob instanceof Blob) || !blob.size || blob.size > SHARE_LIMIT) throw Error("Package exceeds 100MB.");
  if (!Number.isSafeInteger(partBytes) || partBytes < 1 || partBytes > PART_BYTES) invalid();
  if (blob.size <= partBytes) return [{ name: filename, blob }];
  const bytes = new Uint8Array(await blob.arrayBuffer());
  const count = Math.ceil(bytes.length / partBytes);
  if (count > MAX_PARTS) invalid();
  const digest = await sha256(bytes), files = [];
  for (let index = 0; index < count; index++) {
    const payload = bytes.subarray(index * partBytes, (index + 1) * partBytes);
    const info = { format: "diyfm-submission-part", version: 1, sha256: digest,
      bytes: bytes.length, part_bytes: partBytes, count, index, payload_sha256: await sha256(payload) };
    const zip = zipSync({ "submission.json": strToU8(JSON.stringify(info)), "payload.bin": payload }, { level: 0 });
    if (zip.length > ATTACHMENT_LIMIT) invalid();
    files.push({ name: filename.replace(/\.zip$/i, "") + `-${digest.slice(0, 12)}.part${String(index + 1).padStart(2, "0")}-of-${count}.zip`,
      blob: new Blob([zip], { type: "application/zip" }) });
  }
  return files;
}

async function readPart(bytes) {
  let size = 0, count = 0;
  const names = new Set();
  const files = unzipSync(bytes, { filter(entry) {
    if (++count > 5000) invalid();
    if (!["submission.json", "payload.bin"].includes(entry.name)) return false;
    if (names.has(entry.name)) invalid();
    names.add(entry.name);
    size += entry.originalSize;
    if (entry.originalSize < 0 || size > PART_BYTES + 4096 || (entry.name === "submission.json" && entry.originalSize > 4096)) invalid();
    return true;
  } });
  if (!files["submission.json"]) return null;
  if (bytes.length > ATTACHMENT_LIMIT || count !== 2 || !files["payload.bin"]) invalid();
  let info;
  try { info = JSON.parse(strFromU8(files["submission.json"])); } catch { invalid(); }
  const hash = v => typeof v === "string" && /^[a-f0-9]{64}$/.test(v);
  if (!info || info.format !== "diyfm-submission-part" || info.version !== 1 || !hash(info.sha256) || !hash(info.payload_sha256)
    || !Number.isSafeInteger(info.bytes) || info.bytes < 1 || info.bytes > SHARE_LIMIT
    || !Number.isSafeInteger(info.part_bytes) || info.part_bytes < 1 || info.part_bytes > PART_BYTES
    || !Number.isSafeInteger(info.count) || info.count < 2 || info.count > MAX_PARTS || info.count !== Math.ceil(info.bytes / info.part_bytes)
    || !Number.isSafeInteger(info.index) || info.index < 0 || info.index >= info.count) invalid();
  const payload = files["payload.bin"];
  if (payload.length !== Math.min(info.part_bytes, info.bytes - info.index * info.part_bytes)
    || await sha256(payload) !== info.payload_sha256) invalid();
  return { info, payload };
}

export async function assembleSubmissionFiles(buffers) {
  if (!buffers.length || buffers.length > MAX_PARTS) invalid();
  const parts = [];
  for (const bytes of buffers) {
    if (!(bytes instanceof Uint8Array) || !bytes.length || bytes.length > SHARE_LIMIT) invalid();
    parts.push(await readPart(bytes));
  }
  if (parts.length === 1 && parts[0] === null) return buffers[0];
  if (parts.some(p => !p)) invalid();
  const first = parts[0].info, indices = new Set();
  if (parts.length !== first.count) invalid();
  for (const { info } of parts) {
    if (["sha256", "bytes", "part_bytes", "count"].some(k => info[k] !== first[k]) || indices.has(info.index)) invalid();
    indices.add(info.index);
  }
  const bytes = new Uint8Array(first.bytes);
  for (const { info, payload } of parts) bytes.set(payload, info.index * first.part_bytes);
  if (await sha256(bytes) !== first.sha256) invalid();
  return bytes;
}
