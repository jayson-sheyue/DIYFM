# Google API 与静态部署依据

核实日期：2026-11-06。公共版使用 Gemini Developer API，不使用 Vertex / Cloud TTS 的 ADC 路径。默认模型来自对应官方目录；模型是否对某个 Key 开放仍需由账户实际权限确认。

AI Studio 新版授权 Key 可能以 `AQ.` 开头；前端允许句点，不根据前缀猜测服务类型或跳转请求来源。Vertex AI Express Mode 使用独立的 `https://aiplatform.googleapis.com/v1/publishers/google/models/{model}:generateContent` 路径，当前公共版尚未实现该适配。依据：[授权 Key](https://ai.google.dev/gemini-api/docs/api-key)、[Express Mode REST](https://docs.cloud.google.com/gemini-enterprise-agent-platform/reference/express-mode/api-reference)。

| 功能 | 实际集成 | 官方文档 |
| --- | --- | --- |
| API Key | HTTPS `x-goog-api-key` 请求头；只发往 `generativelanguage.googleapis.com` | [Key 管理与保护](https://ai.google.dev/gemini-api/docs/api-key) |
| 文本 | `POST /v1beta/models/{model}:generateContent`；JSON 输出，不使用过时采样参数 | [生成接口](https://ai.google.dev/api/generate-content)、[Gemini 3.8 Flash](https://ai.google.dev/gemini-api/docs/latest-model) |
| 背景核查 | 同一生成接口，`tools: [{googleSearch: {}}]`；只保存实际 `groundingMetadata` 中的 HTTPS 来源 | [Google Search grounding](https://ai.google.dev/gemini-api/docs/google-search) |
| 双人语音 | `responseModalities: [AUDIO]`；逐回合使用单声线 `speechConfig.voiceConfig.prebuiltVoiceConfig`（含 `languageCode`），`Host` 仅绑定 `host_voice`、`Guest` 仅绑定 `guest_voice`，本地裁静音、均衡响度并以自然停顿拼接，物理杜绝双人模式长文本/引文串台 | [TTS](https://ai.google.dev/gemini-api/docs/speech-generation)、[3.1 Flash TTS](https://ai.google.dev/gemini-api/docs/models/gemini-3.1-flash-tts-preview) |
| 音乐 | `POST /v1beta/interactions`；`model`, `input`, `store: false`；从 `steps[].content[]` 的 audio block 读取 Base64 音频 | [音乐生成](https://ai.google.dev/gemini-api/docs/music-generation)、[Interactions](https://ai.google.dev/gemini-api/docs/interactions-overview) |
| Key 检查 | `GET /v1beta/models/{文本模型}`，不发起内容生成 | [Models API](https://ai.google.dev/api/models) |
| 静态托管 | GitHub Actions 检查、构建、上传 Pages artifact、部署；不注入 Gemini Secret | [创建 Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)、[自定义工作流](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) |

文本与 TTS 保留官方支持的 `generateContent` 路径。Lyria 使用官方当前 Interactions 音乐接口；没有把旧 Vertex `predict` 请求直接加上 Key 冒充兼容。

Gemini 3.1 TTS 通常返回单声道 24kHz、16-bit PCM；程序读取 MIME 中的采样率并封装 WAV，也支持有 WAV 头或浏览器可解码的音频。多段语音在浏览器中拼接，底乐解码后按小音量循环混入。MP3 编码使用本地 Worker，不上传音频给额外服务。

每次任务使用启动时的模型与内存凭据快照；只有非秘密的模型配置进入节目记录。语音合成在单回合遇到瞬时 `HTTP 429` / `503` 时最多退避重试 3 次，且每完成一回合即写入本地断点（`voice:{id}:turn:{i}`），重试时从中断回合继续；不自动无限重试，也不切换其他模型。音乐失败保留人声结果；内容未通过检查或语音不完整时保留失败状态及进度。

最新费用与地区 / 账户限制请查看 [Google 定价](https://ai.google.dev/gemini-api/docs/pricing) 和 [支持地区](https://ai.google.dev/gemini-api/docs/available-regions)。不承诺 GitHub 免费托管等于免费生成。


原生客户端使用的 WebKit / Android WebView / Media3 与系统文件接口、固定版本及官方依据见 [客户端集成说明](clients.md#official-integration-references)。Google 模型端点与鉴权方式不因客户端改变。

## Compact channel submission packages (2.6.3)

MP3 encoding uses the existing self-hosted lamejs 1.2.1 encoder (mono 24 kHz, 128/96/80/64 kbps). Full-frame validation is restricted to this output profile; version 2 manifests and restored WAV budgets are checked before decoding. Import uses the existing browser [decodeAudioData API](https://developer.mozilla.org/en-US/docs/Web/API/BaseAudioContext/decodeAudioData) and normalizes back to 24 kHz PCM for the established native bridge. MPEG frame duration/length checks were cross-checked against [FFmpeg's MPEG audio header parser](https://github.com/FFmpeg/FFmpeg/blob/master/libavcodec/mpegaudiodecheader.c). No model request or upload service is used for encoding.
