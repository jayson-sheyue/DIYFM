# README screenshots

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
