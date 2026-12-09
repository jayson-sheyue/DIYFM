# README screenshots

## Current: DIYFM 2.7.1, English / Japanese / Chinese

The three root READMEs use the files in `2.7.1/`. They reuse the real UI captures prepared for the Wonder House core-feature gallery, captured on 2026-12-08 from runtime revision `249938dd27f8c6f89c2491206a72678f4bda48f0` and added here on 2026-12-09.

- Each filename ends in `-en`, `-ja` or `-zh`, matching the actual interface language and the README that embeds it. Episode text remains in its listening language; switching the interface does not translate saved samples or public channel titles.
- Desktop source viewport: 1280 × 720. Phone source viewport: 390 × 844. These are the shared responsive **Web UI**, not native Mac/Android-device captures. The phone plates contain two complete views side by side.
- Still-image plates are 2400 × 1500, with a neutral mat and fine cobalt rules. They contain the full captured frame; captions and explanations remain in Markdown.
- Isolated browser storage contained only the official public starter channels `show_starter_en` and `show_starter_ja` and the public Discover catalog. No private library, real API key or paid model request was used. Series themes and music keywords are demonstration drafts; no generation was submitted.

| Feature / scene | Matching-language still (`{locale}` = `en`, `ja`, `zh`) | Coverage |
| --- | --- | --- |
| Listen without a key | `2.7.1/listen-home-{locale}.png` | Desktop home and public sample |
| Phone library and full-screen player | `2.7.1/phone-player-{locale}.png` | Phone library and playback |
| Estimated sentence highlight and mini player | `2.7.1/read-along-{locale}.png` | Phone transcript and continued playback |
| Custom series | `2.7.1/create-series-{locale}.png` | Theme, listening language, level and duration |
| Two voices and optional music | `2.7.1/voices-bgm-{locale}.png` | Separate host voices and custom BGM scene |
| Discover | `2.7.1/discover-{locale}.png` | Preview and add public channels locally |
| Share finished episodes | `2.7.1/share-channel-{locale}.png` | Selected episodes, public credits and ZIP actions |
| Settings and backups | `2.7.1/settings-backup-{locale}.png` | Interface language, collapsed key options and backup/import |

`2.7.1/listening-flow-{locale}.gif` is a four-frame, 8.2-second animated walkthrough: episode list → full player → highlighted transcript → mini player, with the library retained on the left. Each frame is a genuine captured UI state; the GIF is an edited state sequence, **not a continuous screen recording or proof of elapsed-time synchronization**. The stills and walkthrough show the same shared Web UI used by the clients; they do not establish native-platform behavior. The 2.7.1 metadata-language, ready-only numbering and missing-highlight fixes are described in the READMEs; the public sample images are not generated-output tests for those fixes.

## Archived: DIYFM 2.5.0 Web screenshots

Captured from the DIYFM 2.5.0 web source on 2026-11-24 in an isolated headless browser and local static render environment. These are application renders, not mockups or native-client screenshots.

| File | Scene |
| --- | --- |
| `listen-home.png` | Default English interface and English public sample |
| `listen-home-zh.png` | Chinese interface and Japanese public sample |
| `listen-home-ja.png` | Japanese interface and Japanese public sample |
| `key-settings.png` | Settings with an empty key input; no key enabled |
| `create-series.png` | Example draft, everyday-surprises theme, Japanese listening, Elementary, about five minutes; no generation submitted |
| `read-along.png` | Public Japanese sample paused at 0:12, using the existing estimated sentence-highlighting behavior |
| `discover.png` | The bundled public curated catalog |

The rendering environment used separate browser storage and only the repository's public samples. No user profile, private library, real API key or paid model call was used. A temporary scene driver outside the repository selected existing UI controls; it was not added to the application or build.

## 2.7.0 portrait native screenshots

`2.7.0-portrait-library.png` and `2.7.0-portrait-player.png` were captured from the final signed 2.7.0 APK on an isolated Android API 36 ARM64 emulator on 2026-12-03. They show Chinese UI with synthetic channels/test tones created by instrumentation tests, including previous regression fixtures in the library. No private library, key or paid model call was used. These are actual native WebView screenshots, not design mockups.
