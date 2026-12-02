import { readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { parseCatalog } from "../static/sharing.mjs";
import { validateCatalog } from "./catalog.mjs";
import { readListingRecords, LISTING_RECORDS, writeJsonAtomic } from "./catalog-records.mjs";
import { githubJson, assertApproverPermission, commentOnIssue, ensureIssueLabel, removeIssueLabel, APPROVED_LABEL, LISTED_LABEL } from "./list-submission.mjs";

export const UNLIST_LABEL = "channel-unlist";
export const UNLISTED_LABEL = "channel-unlisted";
const CATALOG_DIR = resolve(new URL("../static/catalog/", import.meta.url).pathname);

export async function unlistSubmission({ token, repository, issueNumber, actor, catalogDir = CATALOG_DIR,
  recordsPath = LISTING_RECORDS, fetchImpl = fetch, permission, issue, dryRun = false, requireLabel = true } = {}) {
  if (!/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repository || "")) throw Error("Invalid repository name.");
  const number = Number(issueNumber);
  if (!Number.isSafeInteger(number) || number < 1) throw Error("ISSUE_NUMBER must be a positive integer.");
  if (!actor) throw Error("Actor (label sender) is required.");
  if (!token && (permission == null || issue == null)) throw Error("GITHUB_TOKEN is required.");
  const access = permission ?? (await githubJson(`/repos/${repository}/collaborators/${encodeURIComponent(actor)}/permission`, { token, fetchImpl })).permission;
  assertApproverPermission(access);
  const submission = issue ?? await githubJson(`/repos/${repository}/issues/${number}`, { token, fetchImpl });
  if (submission.pull_request || Number(submission.number) !== number) throw Error("Target must be the original submission issue.");
  if (requireLabel && !submission.labels?.some(l => (typeof l === "string" ? l : l.name) === UNLIST_LABEL))
    throw Error(`The issue no longer has ${UNLIST_LABEL}; no catalog change was made.`);
  // Never resolve the target from editable issue text, attachments or comments.
  const records = await readListingRecords(recordsPath), record = records.issues[String(number)];
  if (!record) throw Error("No trusted listing record for this issue. A maintainer must verify/backfill its original listing first.");
  const indexPath = join(catalogDir, "index.json"), doc = JSON.parse(await readFile(indexPath, "utf8"));
  parseCatalog(doc);
  await validateCatalog(catalogDir);
  const entry = doc.channels.find(c => c.id === record.channel_id);
  if (entry && entry.sha256 !== record.digest)
    throw Error("A newer package is listed for this channel. Use its latest approved submission issue; no catalog change was made.");
  const result = { issueNumber: number, channel: { id: record.channel_id, title: record.title }, digest: record.digest,
    removed: !!entry, dryRun: !!dryRun };
  if (entry && !dryRun) {
    doc.channels = doc.channels.filter(c => c.id !== record.channel_id);
    parseCatalog(doc);
    // Unlisting only removes discovery. Keep the ZIP and Git history for recovery/audit.
    await writeJsonAtomic(indexPath, doc);
  }
  return result;
}
function displayTitle(value) { return String(value).replace(/\s+/g, " ").replace(/@/g, "＠").replace(/[\\`*_[\]<>]/g, "\\$&"); }
export function unlistSuccessComment(result) {
  return [
    `${result.removed ? "Unlisted" : "Confirmed unlisted"} **${displayTitle(result.channel.title)}** (\`${result.channel.id}\`) from Discover.`, "",
    `- Original package SHA-256: \`${result.digest}\``,
    "- The catalog update has been deployed to GitHub Pages. Refresh Discover while online to see it.",
    "- Existing local copies and older offline bundled catalogs are not recalled. The ZIP, submission and Git history are retained; this is not a takedown of every download URL.", "",
    `To re-list after review, remove \`${UNLIST_LABEL}\`, then add \`${APPROVED_LABEL}\` again.`,
    `To retry a failed deployment, remove \`${UNLIST_LABEL}\` and add it again.`,
  ].join("\n");
}
export async function finishUnlisting({ token, repository, issueNumber, result, fetchImpl = fetch }) {
  if (result.dryRun || result.issueNumber !== Number(issueNumber)) throw Error("Refusing to finalize a preview or mismatched issue.");
  // Called only by the deploy job after Pages reports success.
  for (const label of [APPROVED_LABEL, LISTED_LABEL]) await removeIssueLabel({ token, repository, issueNumber, label, fetchImpl });
  await ensureIssueLabel({ token, repository, issueNumber, label: UNLISTED_LABEL, fetchImpl });
  await commentOnIssue({ token, repository, issueNumber, body: unlistSuccessComment(result), fetchImpl });
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const token = process.env.GITHUB_TOKEN, repository = process.env.GITHUB_REPOSITORY,
    issueNumber = process.env.ISSUE_NUMBER, actor = process.env.ACTOR,
    resultPath = process.env.UNLIST_RESULT_PATH || "unlist-result.json";
  try {
    if (process.argv.includes("--comment-success")) {
      const result = JSON.parse(await readFile(resultPath, "utf8"));
      await finishUnlisting({ token, repository, issueNumber, result });
    } else {
      const result = await unlistSubmission({ token, repository, issueNumber, actor,
        dryRun: process.argv.includes("--dry-run") || process.env.DRY_RUN === "true",
        requireLabel: process.env.GITHUB_EVENT_NAME !== "workflow_dispatch" });
      await writeFile(resultPath, JSON.stringify(result, null, 2) + "\n");
      console.log(JSON.stringify(result));
    }
  } catch (e) {
    const message = e.message || String(e);
    console.error(token ? message.split(token).join("[REDACTED]") : message);
    process.exitCode = 1;
  }
}
