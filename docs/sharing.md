# Channel packages and the curated catalog

DIYFM 2.3 adds the same sharing workflow to the website, Android and Mac. No account, shared API key, upload service or P2P listener is added. Windows and iOS clients are not part of this release; the versioned data format is available for future clients to implement.

## Share one channel

Open a saved channel and choose **Channel options → Share channel**. Select 1–50 finished episodes and enter public creator credits and usage terms. **Save submission ZIP** is the primary action: it automatically encodes a listening copy as mono 24 kHz MP3, chooses 128/96/80/64 kbps to fit, and saves **one ZIP at most 24,000,000 bytes**. Save it once and attach it once. The local original WAVs are never replaced or modified; compression makes no model/network calls. Preparation shows episode progress and can be cancelled without losing the form or the original audio.

**Save original-audio package** remains available for lossless sharing or archiving. It produces the established v1 PCM 16-bit WAV package without re-encoding. Both formats include only selected finished mixes (including BGM), scripts, expressions, references and public credits. Private wishes, per-episode inputs, drafts, incomplete records, raw intermediates, model settings, keys and unrelated channels are excluded.

The channel limit remains **100 MiB and 50 episodes**: original selected audio plus metadata and the reconstructed 24 kHz WAV library representation are bounded before exporting/importing. Final submission ZIP size is checked independently. If even 64 kbps cannot fit, the form asks for fewer episodes; it never creates split attachments. Metadata is limited to 1 MiB.

Creator credits and usage terms are supplied by the sharer. They are **not verified identity, a security certificate or an automatic grant of redistribution rights**. Review them before reusing content. Re-sharing an imported episode retains its original source credit and identifies the new sharer separately. Publishing a channel does not publish your local library.

## Preview and save locally

Choose **Discover → Import channel package** or **Settings → Import file** and select a ZIP. Both new channel packages and existing whole-library backups are supported. The preview shows channels, episodes, size, available credits and scripts. Nothing is written before confirmation. Close the preview to cancel.

After **Add to library**, finished audio and metadata are saved atomically to this device's library. Ordinary model settings, keys and existing channels remain unchanged. The channel opens immediately and can be played offline without a Google key. This does not imply that reopening an uncached web application itself works without a network; native clients bundle the application resources.

Importing the same normalized channel package again opens the saved copy, including across concurrent tabs. A different package version is a separate snapshot, not an overwrite or automatic subscription update. Deleting a saved channel allows a later explicit import to add it again. Full backups retain their existing merge-with-new-IDs behavior; they are not deduplicated as public packages.

Imported credits and descriptions survive whole-library backup/restore. Existing backups without credits still work. Compressed v2 ZIPs require DIYFM **2.6.3 or later**, including when downloading newly listed compressed channels. Existing v1 WAV packages continue to work in 2.3+; choose Save original-audio package for older receiving clients. New readers accept both formats. Compressed audio is decoded and normalized to the existing WAV library/native-player format before an atomic import; decoding failures leave the library unchanged.

## Discover curated channels & built-in starters

**Discover** reads a data-only catalog from the official GitHub Pages site. Filter by English or Japanese, inspect credits and usage terms, and choose **Preview** or **Add to library**. The latter is a one-click download/check/save action; it needs no key. Downloads can be cancelled before saving. A failed network or integrity check leaves the library unchanged. Refresh failures keep any already-loaded entries visible with an error, and locally saved programs remain usable offline.

Starting in **v2.4.0**, the curated catalog ships two reviewed starter packages (`show_starter_en` — *Starter · English Letters*, and `show_starter_ja` — *Starter · 日本語のお便り*) containing fictional listener letters, AI-synthesized voices/music, transcripts and expressions, with all private inputs and internal tokens stripped. Both packages are also bundled inside the Android and macOS installers:

- **Brand-new install:** When the local library is empty and has never been seeded (`starter-seeded` not set), DIYFM verifies and seeds the bundled starter channels once so listeners can press Play immediately offline without an API key.
- **No resurrection & safe upgrades:** Deleting one or both starter channels never re-adds them on reload/restart. Upgrading an existing installation that already has saved channels sets `starter-seeded` without injecting starter channels into the user's library.
- **Offline native fallback:** Native clients check the live GitHub Pages catalog first when online (and reuse verified local bundle bytes when a listed package's SHA-256 matches the bundled copy), and fall back to the bundled local catalog when offline so deleted starter channels can still be previewed or re-added without a network connection.

Local synthetic QA fixtures and private user libraries are never published. Catalog/package requests omit credentials and referrers, reject redirects, and accept packages only from the catalog's own `packages/` directory. Native CSP permits only the existing Google API plus the official catalog path and local bundle origin; management/file bridges retain their original local-origin restrictions.

## Submit a channel for Discover

Listeners cannot publish to the catalog from inside the application; there is still no account, upload service or automatic listing. To propose a channel, save a channel package as described above, then choose **Discover → Submit your channel**. The link opens the repository's [channel submission form](https://github.com/jayson-sheyue/DIYFM/issues/new?template=channel-submission.yml) in your browser, outside DIYFM, and needs a GitHub account.

- **Submissions are public.** The issue and anything attached to it can be read and downloaded by anyone before any review, so include only content you may distribute and nothing private.
- Choose **Share channel → Save submission ZIP**, then drag that **one ZIP** into the form. Encoding happens on your device; there are no multiple-file saves or volume management. Existing HTTPS download links to complete packages remain supported, but are not required. Credits and usage terms already live inside the ZIP.
- A maintainer listens to the audio and reads credits and usage terms from the package before listing anything. A submission may be declined.
- **Same-channel updates:** Re-export the same DIYFM channel (stable `channel.id`) with the episodes you want listed, submit again, and after `channel-approved` the catalog **replaces** that channel’s previous Discover snapshot. Listeners still see one curated card; people who already added an older snapshot keep that local copy until they import the new package explicitly.

## Curator publishing workflow

1. Start from a **channel package**, not a whole-library backup, received through the [submission form](https://github.com/jayson-sheyue/DIYFM/issues/new?template=channel-submission.yml) or directly from the creator. Download the attached ZIP and import it into DIYFM 2.6.3+ to inspect credits and listen before approving. A compressed package can also be opened as a ZIP to listen to its MP3 files directly. Obtain permission and check BGM/source restrictions. Clearly disclose AI synthesis and fictional material as appropriate.
2. **Preferred:** on the submission issue, add the `channel-approved` label (requires repository write access). The [List approved channel](../.github/workflows/list-channel.yml) workflow downloads the ZIP and validates the manifest, audio hashes, complete MP3 frame boundaries/durations and decoded-size budget with the same rules as `scripts/catalog.mjs`, commits `static/catalog/` to `main`, deploys Pages in the same run (because `GITHUB_TOKEN` pushes do not re-trigger the Pages workflow), comments on the issue, and adds `channel-listed`. Remove `channel-approved` and add it again to retry.

   Previously exported 2.6.2 multipart submissions remain accepted by the reviewer tooling for compatibility; the current app only creates single-file submissions.

3. **Manual fallback** (offline package, or when you prefer a local review commit):

   ```bash
   node scripts/catalog.mjs add /absolute/path/to/diyfm-channel.zip
   node scripts/catalog.mjs check
   npm test
   npm run build
   ```

   Review `static/catalog/index.json` and `static/catalog/packages/`, then commit and push `main`. The script derives listing metadata from the validated package and names it by its SHA-256. Adding a revised package for the same `channel.id` replaces that channel's catalog listing and removes the previous unreferenced ZIP; existing local listener snapshots are retained. The `channel-approved` Action comments whether the run was a new listing or an update.
4. After Pages updates, check **Preview** / **Add to library** on the site or a native client. Keep the catalog small and curated to stay within the static host's repository/bandwidth limits.

### Unlist a channel as a maintainer

1. Open the **original approved submission issue** and add **`channel-unlist`**. The label sender must have repository **write**, **maintain** or **admin** permission; read/triage is insufficient. No client update is needed.
2. Wait for [Unlist channel](../.github/workflows/unlist-channel.yml) to succeed. It resolves the channel ID and approved SHA-256 from the committed [listing records](../.github/channel-listings.json), not the issue’s editable title, text or attachments. It removes only that Discover entry, commits `main`, validates/builds the catalog and deploys Pages in the same run.
3. Only after deployment succeeds does it add `channel-unlisted`, remove `channel-approved` / `channel-listed`, and comment on the issue. Refresh Discover online to see the result. Failed runs do not claim a successful deployment; inspect Actions, correct the problem, then remove/re-add `channel-unlist` to retry. Retrying an already-removed entry can finish an interrupted deployment safely.
4. **Re-list:** review the package again, remove `channel-unlist`, then add `channel-approved`. Approval records the current ID/digest and clears `channel-unlisted` after deployment. Reusing an issue for a different channel ID is refused; make a new submission instead. An older issue cannot unlist a different, newer package revision—use the latest approved submission for that channel.

Unlisting preserves the ZIP, submission and Git history for recovery. It removes the online Discover listing; it does **not** revoke every existing download URL, delete listeners’ saved copies, or rewrite old clients’ bundled offline catalogs. Removing `channel-approved` alone is not an unlist operation. This change does not select or remove any currently listed channel by itself.

The workflow’s **Run workflow** form also accepts the original issue number. **Preview only** is enabled by default: it checks permission and the recorded target, emits an artifact, and does not edit the catalog, labels or comments or deploy the site. Turning preview off performs the same authorized removal without needing to add the request label.

Listings made before this workflow need a verified mapping: the existing live submissions #2, #4 and #6 were backfilled by checking their original bot commits and matching bot comments. Missing mappings fail without guessing. For a manually listed channel, either verify/backfill `.github/channel-listings.json` in a reviewed commit or remove its exact entry from `static/catalog/index.json`, validate and publish manually. Unreferenced packages may be cleaned separately after review; this workflow keeps them.

Approval, removal and main-branch Pages publication share a queued concurrency group and check out current `main` so independent moderation events do not race catalog commits or deploy older snapshots over newer ones. [GitHub concurrency and queue documentation](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency), [repository permission endpoint](https://docs.github.com/en/rest/collaborators/collaborators#get-repository-permissions-for-a-user).

## Format and verification boundaries

Each ZIP has `channel.json` (`format: diyfm-channel`) and exactly its referenced audio files: v1 uses `audio/<episode-id>.wav`; v2 uses `audio/<episode-id>.mp3`. The v2 encoder emits MPEG-2 Layer III mono 24 kHz frames, with no arbitrary codecs or external audio URLs. Hash and full-frame checks precede MP3 decoding. A restored-WAV byte budget is checked before media decoding, and imported timing/credits are preserved. The manifest has an allowlisted public channel record, attribution, and episode records with audio byte counts and SHA-256 values. No remote scripts, arbitrary filesystem paths or external audio URLs are accepted. A canonical manifest hash identifies the imported snapshot; archive hashes separately verify catalog downloads. Credits can still be false and a valid hash does not make arbitrary content trustworthy.

The catalog uses `format: diyfm-catalog`, `version: 1` and a `channels` array. Each entry repeats the public channel metadata, attribution, episode count, package path, compressed byte count and SHA-256. Builds validate each listed package against the listing, and native Mac/Android installers bundle the validated `catalog/` directory for offline first-launch seeding and Discover fallback.

See [verification notes](testing.md) for executed tests and platform limitations. Relevant APIs: [Fetch credentials](https://developer.mozilla.org/en-US/docs/Web/API/Request/credentials), [SubtleCrypto digest](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/digest), [HTML dialog](https://html.spec.whatwg.org/multipage/interactive-elements.html#the-dialog-element), and the bundled [fflate 0.8.2 ZIP implementation](https://github.com/101arrowz/fflate/tree/v0.8.2).

## Transcript timing

Channel packages may include optional `transcript_timing` (version 1, per-turn durations and inter-turn gap). Current readers validate its shape and total against the script and recording; invalid or missing timing falls back to whole-recording sentence estimates. Timing survives current-version channel sharing and library backups. Older clients may ignore it. This is estimated sentence following, not word alignment or speech recognition.

## Continuing an imported channel

Public channel ZIPs omit the author’s private production theme. In 2.6.1+, **Make next episode** opens a one-time series setup when the theme is missing, including channels already imported by older versions. Choose a theme and confirm language, voices and background music, then **Save series setup**. Saving needs no API key or model request and preserves imported audio and source credits. The saved preferences then become fixed; new production needs your own key. Complete library backups already containing a theme remain fixed without this step.
