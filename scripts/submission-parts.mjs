import { readFile, writeFile, mkdir, stat } from "node:fs/promises";
import { basename, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { SHARE_LIMIT, decodeChannel } from "../static/sharing.mjs";
import { createSubmissionFiles, assembleSubmissionFiles, MAX_PARTS } from "../static/submission-parts.mjs";

export async function submissionParts(command, output, inputs) {
  if (!output || !inputs.length || inputs.length > MAX_PARTS || !["split", "join"].includes(command)
    || (command === "split" && inputs.length !== 1)) {
    throw Error("Usage: node scripts/submission-parts.mjs split OUTPUT_DIR CHANNEL.zip | join OUTPUT.zip PART1.zip PART2.zip ...");
  }
  const buffers = []; let total = 0;
  for (const file of inputs) {
    const size = (await stat(file)).size; total += size;
    if (size > SHARE_LIMIT || total > SHARE_LIMIT + MAX_PARTS * 4096) throw Error("Package exceeds 100MB.");
    buffers.push(new Uint8Array(await readFile(file)));
  }
  if (command === "join") {
    const bytes = await assembleSubmissionFiles(buffers);
    await decodeChannel(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength));
    await writeFile(output, bytes, { flag: "wx" });
    return [output];
  }
  const bytes = buffers[0];
  await decodeChannel(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength));
  const files = await createSubmissionFiles(new Blob([bytes]), basename(inputs[0]));
  await mkdir(output, { recursive: true });
  const written = [];
  for (const file of files) {
    const path = join(output, file.name);
    await writeFile(path, new Uint8Array(await file.blob.arrayBuffer()), { flag: "wx" });
    written.push(path);
  }
  return written;
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  try {
    for (const file of await submissionParts(process.argv[2], process.argv[3], process.argv.slice(4))) console.log(file);
  } catch (e) { console.error(e.message); process.exitCode = 1; }
}
