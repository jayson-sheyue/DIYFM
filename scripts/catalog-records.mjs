import { readFile, writeFile, rename, rm } from "node:fs/promises";
import { resolve, dirname, join } from "node:path";

export const LISTING_RECORDS = resolve(new URL("../.github/channel-listings.json", import.meta.url).pathname);
export function assertListingRecord(record) {
  if (!record || !/^[A-Za-z0-9_-]{1,100}$/.test(record.channel_id || "") ||
      !/^[a-f0-9]{64}$/.test(record.digest || "") || typeof record.title !== "string")
    throw Error("Invalid trusted channel listing record.");
  return record;
}
export async function readListingRecords(path = LISTING_RECORDS) {
  let doc;
  try { doc = JSON.parse(await readFile(path, "utf8")); }
  catch (e) { if (e.code === "ENOENT") return { format: "diyfm-channel-listings", version: 1, issues: {} }; throw e; }
  if (doc.format !== "diyfm-channel-listings" || doc.version !== 1 || !doc.issues || Array.isArray(doc.issues) || typeof doc.issues !== "object")
    throw Error("Invalid trusted channel listing records file.");
  for (const [number, record] of Object.entries(doc.issues)) {
    if (!/^[1-9][0-9]*$/.test(number)) throw Error("Invalid issue number in listing records.");
    assertListingRecord(record);
  }
  return doc;
}
export async function writeJsonAtomic(path, value) {
  const temp = join(dirname(path), `.${process.pid}-${crypto.randomUUID()}.tmp`);
  try { await writeFile(temp, JSON.stringify(value, null, 2) + "\n"); await rename(temp, path); }
  finally { await rm(temp, { force: true }); }
}
export async function recordApprovedListing(issueNumber, result, path = LISTING_RECORDS) {
  if (!Number.isSafeInteger(issueNumber) || issueNumber < 1) throw Error("Invalid issue number for listing record.");
  const doc = await readListingRecords(path);
  doc.issues[String(issueNumber)] = assertListingRecord({ channel_id: result.channel.id, digest: result.digest, title: result.channel.title });
  await writeJsonAtomic(path, doc);
}
