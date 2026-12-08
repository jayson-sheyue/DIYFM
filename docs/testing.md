

# DIYFM 验证记录

## v2.7.1：生成语言、期号与台本高亮（2026-12-08）

- 用户确认标题和简介跟随栏目目标语言。新任务将 metadata_language 固定为栏目 en/ja，生成器不读取界面语言；新生成的选题解释也使用目标语言。已有成片、栏目名称与用户输入不改写。
- 旧失败任务重试如持有另一语言的标题和简介，只转换这两项并保留已审台本、配音缓存及原失败记录；转换结果保留在新任务里。回归检查验证文本编排不重跑、已成功配音不重做，后续调用仍使用用户 Key。
- 同时纳入下节记录的失败记录不占期号、未完成台本缓存失效、旧录音缺时长时跟随当前媒体重建句子等修复。
- 发布前本地检查：39 项 Python、166 项 JavaScript、语法/编译、Mac 原生文件与服务契约、静态构建、源码脱敏通过。Android 新增原生回归覆盖实际成片编号、缺时长台本在真实播放器内高亮和双目标语提示词。最终安装包与升级验证见下节。

### 2.7.1 最终产物与升级验收

- 运行时提交 `249938dd27f8` 先推送 main，再从干净提交构建。Pages [48051826058](https://github.com/jayson-sheyue/DIYFM/actions/runs/48051826058) 成功；线上首页与 app/browser-api/harness/transcript/updates 模块逐字节匹配验收后的 dist。
- 最终签名 APK 在隔离 API 36 ARM64（1080×2400 / 420dpi）通过 **14 项原生测试**，包含新增的失败两次后首次成片编号 01、旧台本无保存时长时真实播放并高亮、跳转到后段句子，以及中文界面快照下英/日两种目标语标题和简介提示词检查。
- 真实签名 2.7.0 → 2.7.1 覆盖升级保留合成栏目、模型偏好、栏目数量和 WAV SHA-256。最初失败由测试预期数量的 localStorage 标记未及时落盘引起，具体现场是 expected=null、actual=1；不是栏目丢失。测试改用 SharedPreferences.commit 同步保存预期数量，并保留原有严格比较。两阶段重跑通过，错误原因也保留在测试报告中。
- Mac Universal arm64/x86_64、严格 ad-hoc 签名、DMG checksum、DMG/ZIP 应用逐文件一致性通过。两端随包静态资源与 dist 一致；Android 保持原发布证书。源码/待推历史、dist、解包后的 Mac 应用及发布白名单深度扫描通过。完整编译目录包含不公开的签名文件及 Gradle 缓存路径误报，因此发布仅复制三份安装包和校验值，不上传整个 build 或签名目录。
- APK SHA-256：`d72ebb41af200c6794941971ffd2267f5244420b063cb1b719ede0ef8cdec39e`。DMG：`7d19eec8bf8748995c769be5492aaafa3b1ff57324a6ce4c2eb58dd9c099cbce`。ZIP：`d3f67195e70d6a8658409e613ad39c223a9cb517dd5abbd250072fd991998330`。
- [Release v2.7.1](https://github.com/jayson-sheyue/DIYFM/releases/tag/v2.7.1) 已公开，三份安装包及 SHA256SUMS.txt 的 GitHub asset digest 与本地候选逐项一致；新 tag 对应运行时提交且已包含在 origin/main 中。原安装包保持不变。
- 公开 DMG 重新下载并核对哈希后，正常退出旧应用，仅归档旧程序包，再替换 `/Applications/DIYFM.app`。完整应用逐文件等同公开 DMG，严格签名检查通过，版本/提交为 `2.7.1` / `249938dd27f8`。真实界面确认原栏目和可播放集数保留，原先被失败记录挤占的第 4/3 期已显示为第 2/1 期；设置页显示 `DIYFM 2.7.1 · macOS`。用户数据目录未被复制、修改或删除；UI 观察不等同对私人书库的字节级审计。
- 公开资产存在后才刷新更新清单，6 项更新清单契约与最终静态构建通过。原生归档保留打包时的旧清单并读取线上版本，避免安装包哈希自引用。
- 无真实付费生成调用或私人书库导出；实体 Android、Intel 实机和全部受支持系统版本未验收。Mac 仍未做 Apple 公证。

## 2026-12-08：初始核查与本地复现（后并入 2.7.1）

### 生成语言规则核查

- 初查时新任务的 `metadata_language` 取应用内界面语言，与系统语言及输入文本语言分开；标题、简介和选题解释使用该值，台词与音频使用栏目 `language`。初次修复暂未修改该策略；随后按用户明确选择改为目标语言，见上节 2.7.1 记录。
- 新增定向提示词契约：英文栏目名称、主题和单集愿望，配合中文 metadata_language，仍请求中文标题与简介、英语对白。现有用例覆盖任务中切换界面语言与备份恢复。

### 失败任务占用期号

- 复现：两个失败记录在创建时间排序中占位，首个成功节目显示第 3 期。修复为仅成功成片参与编号；制作中的记录显示下一期，失败任务保留在消息里。编号为界面计算，已有记录无需重写。
- 回归覆盖失败两次后成功、重试成功、后续成片和制作中预期编号。

### 台本高亮缺失

- 复现：配音完成前打开台本，缓存没有 duration_seconds 的草稿；成片后页面与全屏播放器仍复用草稿，无法生成句子位置。统一读取入口，不保留未完成或缺时长的台本缓存；完成后的台本继续跨阅读入口复用。
- 旧台本缺时长时，先使用同一节目列表中的时长，再使用正在播放的该集媒体时长。媒体就绪后补建页面与全屏播放器各自的句子 DOM；不借用其他节目的媒体时长。同步仍是估算，不是逐句识别时间戳。
- 受控集成覆盖真实 IndexedDB、制作任务、配音等待期间查看台本、生成音频后重新读取、时长与实际 WAV 一致。双阅读器用例覆盖媒体时长晚到及错误曲目隔离。
- `./scripts/check.sh` 通过：39 项 Python、165 项 JavaScript、语法与编译检查；`npm run build` 与 `git diff --check` 通过。未调用付费生成服务，未构建或安装新版原生包，未发布网页。未确认用户反馈的每个受影响节目都属于上述原因。

## v2.6.1：导入栏目续作设定（2026-11-27）

- 根因：公开频道包按隐私白名单不带私人 wish/theme_id，导入时仅保存公开简介；“栏目设定开设后固定”的校验却同时封死了补填入口，生成因此报“请先选择栏目主题”。不是 LLM/TTS 接口故障。
- 共享 Web 客户端按实际主题完整性标记 setup_required，兼容已导入栏目与旧备份；制作新一期先引导一次性设定，保存无需 Key 或模型调用。后端原子校验完整主题、版本及并发，保存后锁定；保留原音频、集数、公开简介和来源。完整栏目不能借该接口改写固定偏好。
- Chrome 真实界面用独立本机站点导入随包公开样例，验证制作按钮进入补填 → 中文主题草稿跨设置页/语言保留 → 无 Key 保存 → 原集数保留 → 制作按钮进入 Key 设置，未再报缺少主题；390px 窄屏检查通过，无真实模型调用。
- 新增回归覆盖公开 ZIP 导入 → 主题补全 → 实际受控生成成片、原混音哈希不变、刷新、完整备份、旧导入记录、并发一次保存、陈旧版本冲突与非法主题；前端测试覆盖缺 Key 前进入补填入口。135 项 JavaScript 测试通过。

### 2.6.1 发布与升级验收

- [Release v2.6.1](https://github.com/jayson-sheyue/DIYFM/releases/tag/v2.6.1) 的干净运行时 `51ff8cf03596` 已在远端 main，Pages 运行时部署 Actions `45972185438` 成功。39 项 Python、135 项 JavaScript、静态构建、Mac 原生文件/服务契约检查通过。
- 最终签名 APK 在隔离 API 36 ARM64（1080×2400 / 420dpi）通过 **11 项原生集成测试**。新增实际随包公开 ZIP 导入 → 首次补填 → 主题草稿跨页保留 → 无 Key 保存 → 原集数及 WAV SHA-256 不变 → 下一期进入正常 Key 要求。真实 2.6.0 → 2.6.1 覆盖安装保留合成测试频道、设置、节目数量与成片哈希。
- Mac Universal 双架构、严格 ad-hoc 签名、DMG checksum、ZIP/DMG 应用逐文件一致性通过；APK 维持原发布证书。最终发布白名单深度扫描通过，GitHub 资产 digest 与本地产物逐一相同。无真实付费调用、Intel 实机或实体 Android 测试；Mac 未做 Apple 公证。
- APK SHA-256：`358e47531dbe82ab06d2d9dc267bc7425faf9fca9d48361f928510882607682e`。DMG：`e2cf95f2ba5175a8aba92fecb1e02485730d992d5074af7078de7cc500a4d471`。ZIP：`f43f7338f731d0ff7869e7c2ab0f99523528d1a7324de63daa90d251eb0ac6e1`。
- Release 公开后生成更新清单，6 项版本/清单测试及静态构建通过。后续清单/记录提交不改动已发布包。
- 公开 DMG 重新下载并核对哈希。替换前发现本机正在制作节目，等待其显示可播放后才正常退出旧版；用同一公开包替换 `/Applications/DIYFM.app` 并启动。实际界面原节目库及刚完成节目仍可见，设置显示 `DIYFM 2.6.1 · macOS`；进程路径、签名与公开 DMG 的应用逐文件一致。只备份旧程序包，未读取/改写用户数据目录，未自动替用户填写主题或调用生成模型。最终公开更新清单（Actions `45972808815`）与本地版本、下载 URL、各包 SHA-256 一致。

## v2.6.0：关键词定制底乐（2026-11-27）

- 新建栏目在声音与底乐中可选自定义关键词或场景，最多 240 字；短描述先交给已配置文本模型整理为简洁英文器乐指示，再交给 Lyria。保留悲伤、心碎、争吵张力和史诗感，约束为适合对白下方循环的无歌词/无人声音乐。既有预设直接调用音乐模型，不增加文本调用。
- 输入、文本模型、音乐模型和润色版本共同确定缓存；试听仅取已有音频，不触发收费生成。相同任务合并，最多并行两种底乐。润色先保存断点，Lyria 失败可复用；重新生成也复用润色。最多保留 20 条自定义底乐缓存及仍在途的条目，不清理已保存节目的混音成片。关键词与实际指示保留于私人备份；公共频道分享继续只带成片和原有公开字段。
- `./scripts/check.sh` 的 39 项 Python、132 项 JavaScript 测试及语法检查通过；`npm run build` 和 `npm run test:mac` 通过。新增回归覆盖校验、润色契约、缓存隔离/容量、失败断点、并发合并、成片与备份，以及晚到预览不抢播。
- Chrome 受控完整流程已验证：空关键词禁用 → 输入中文短句 → 润色/音乐各一次 → 重复试听/切页/刷新不再调用 → 创建栏目、制作成片并复用底乐 → 查看锁定设定。390px 窄屏及中英日界面通过；实际调用用合成音轨模拟，未使用真实 Key，不代表音乐审美效果已验收。

### 2.6.0 发布与升级验收

- 最终 APK 在隔离 API 36 ARM64 模拟器（1080×2400 / 420dpi）通过 **10 项原生集成测试**，新增关键词输入校验、切页草稿保留、刷新持久化、已存栏目只读及拒绝 PATCH。真实签名 2.5.2 → 2.6.0 覆盖安装保留合成频道、模型偏好、节目数量与 WAV SHA-256。
- [Release v2.6.0](https://github.com/jayson-sheyue/DIYFM/releases/tag/v2.6.0) 基于远端 main 的干净运行时 `aa7791b6e80b`。Mac Universal ZIP/DMG 应用逐文件一致，双架构、严格 ad-hoc 签名和镜像 checksum 验证通过；APK 签名证书与 2.5.2 一致。最终上传白名单深度脱敏扫描通过，GitHub 资产 digest 与本地产物相同。Pages 运行时部署 Actions `45967251988` 成功。
- APK SHA-256：`c52e3f2b5856897c5e18611e9b3395df6449b8d51b6248adefc20667de38677b`。DMG：`92c2e525f9f2f0f7d027d293cb817cbe39cb0a04e3f309c7ac1f067bc4b3a31b`。ZIP：`8e232f7c1a729043937896f3a0fb1509a419b3fe85b05136ba7c93e9db08c3a4`。
- 重新下载公开 DMG 并匹配校验值；正常退出 2.5.2 后替换 `/Applications/DIYFM.app`，只归档旧程序包，未读取或改写用户数据目录。新版实际界面保留原节目库，设置显示 `DIYFM 2.6.0 · macOS`。更新清单在 Release 公开后生成，6 项版本/清单测试及静态构建通过。后续记录与清单提交不改动安装包。
- 本轮未使用真实 Key、未验收真实音乐听感；Mac 未做 Apple 公证，Intel 实机与实体 Android 未测试。APK 证书检查首次因未指定 JAVA_HOME 未运行，设置现有 JDK 17 后通过；安装包未重建。

## v2.5.2：消息盒子的原始报错（2026-11-27）

- 服务商 HTTP 失败响应保留状态码、状态文本与原始正文的空白/格式；JSON 的 error.code/status/message/details、纯文本和 HTML 都不被通用解释替换。HTTP 200 内的失败、截断和安全拦截保留原始响应；网络/中止失败显示浏览器原始异常，不虚构 HTTP 状态码。仅脱敏响应中回显的当前 API Key，不记录请求头。
- 文本、配音、试听和底乐的错误信息传至消息盒子；底乐单独失败保留可播放纯人声成片，同时新增对应失败消息。原文使用可选择复制的 pre 文本、HTML 转义和换行；切换界面语言不改写服务商报错。旧版本丢弃的响应无法恢复。
- `./scripts/check.sh`：39 项 Python、122 项 JavaScript 测试及语法检查通过。新增覆盖 400/401/403/404/429/500/503、非 JSON/空响应、实际网络异常、HTTP 200 失败/拦截、Key 回显脱敏，以及生成任务保存/查询/试听和底乐部分失败。
- `npm run build` 与 `npm run test:mac` 通过。Chrome 本地受控完整流程实际打开消息盒子，确认原始 HTTP 404、JSON 代码及 details 可见，带 script 标记的正文作为文本展示。未使用真实 Key 或请求付费模型。
- 原始响应保留功能属于共享 Web 源码，适用于 Web、macOS、Android。原生新增消息测试最初因 evaluateJavascript 的动态 import 相对基址为 about:blank 而未能准备测试数据；改为显式按应用 URL 解析模块后，定向测试通过，发布运行时及包文件没有改变。
- 最终 APK 通过 **9 项原生集成测试**（隔离 API 36 ARM64 模拟器，1080×2400 / 420dpi），包含消息原文逐字一致、刷新保留、切换语言不改写和 HTML 不执行。
- 安装包基于已在远端 main 的干净运行时 `d70f68f2f4ac` 构建。Mac Universal ZIP/DMG 的应用内容逐文件一致、严格 ad-hoc 签名、DMG checksum 通过；APK 维持原发布签名。最终上传白名单目录深度脱敏检查通过。实际签名 2.5.1 → 2.5.2 Android 覆盖安装保留合成频道、模型偏好、节目数量和 WAV SHA-256。

### 2.5.2 发布与本机替换

- [Release v2.5.2](https://github.com/jayson-sheyue/DIYFM/releases/tag/v2.5.2) 已公开，包含 APK、Universal DMG/ZIP 与 SHA256SUMS；tag 的运行时 `d70f68f2f4ac` 已合入远端 main。运行时 Pages 部署成功（Actions `45960655729`）。旧 Release 和旧校验文件未覆盖。
- APK SHA-256：`4401f3acc02e5e39d61abdbac1b5c1d584feb54f72fb19bc420d4fce8a0e16cb`。DMG：`60ec2d18585ffed4e2f8124312ac4a695da18f488ae638093d9278fc3b4649f3`。ZIP：`dbcfb3129a179706c75dfe095a955abc89269dc9f59a227654e212bfa33fe7f2`。GitHub 上传 digest 与最终产物一致；发布过程中没有重建或替换包。
- 重新下载公开 DMG 并匹配哈希；正常退出原 2.5.1 后，以同一公开包替换 `/Applications/DIYFM.app` 并启动。包内版本/修订、运行路径、签名与公开 DMG 应用逐文件一致性验证通过。只归档旧程序包，未读取或改写用户数据目录；真实 Mac 界面原有频道与本集仍可见，设置显示 `DIYFM 2.5.2 · macOS`。没有给用户节目库植入测试失败记录或发起真实模型请求。
- 更新清单仅在公开包可下载后切换至 2.5.2；版本/清单测试 6 项及静态构建通过。后续清单/验证记录提交不改变已发布包。Mac 保持原有 ad-hoc 签名，未做 Apple 公证；无真实付费 API 失败调用、Intel 实机或实体 Android 设备验收。

## v2.5.1：TTS 正文边界与模型选择（2026-11-27）

- `./scripts/check.sh`：39 项 Python 测试、118 项 JavaScript 测试及语法检查通过。新增回归覆盖英文/日文台词与表演指示分离、新旧 TTS 请求协议、自定义模型原样传递、设置持久化与恢复，以及旧试听/断点音频失效。
- `npm run build`：静态产物构建与产物凭据模式检查通过。`npm run test:mac` 的真实原生文件及本地服务契约检查通过。
- Chrome 本地界面实测：三类模型预设切换、自定义 ID 保存与刷新恢复、恢复默认、中英日文案、390px 窄屏及 Tab 键焦点正常。
- 读取用户提供的频道台本和 WAV 元信息：台本没有应用层的 `Say the following...` 指示；旧适配器会在请求正文前拼入这些指示。新版按官方 Interactions TTS 契约把表演指导移至 `speech_metadata.style`，并显式请求 24 kHz PCM。旧 Preview 路径仅保留兼容。
- 本轮未使用真实 Key 发起 TTS 请求、未对原 WAV 做转写或逐句听审；音频内容效果尚需真实生成验收。已完成节目不自动重制。本次修改共享 Web 源码；2.5.1 安装包与发布验证另记于下方。

### 2.5.1 安装包验收

- 安装包基于已推送 `main` 的干净运行时代码 `032d1742ae87` 构建。macOS ZIP/DMG 的应用内容逐文件一致，均含 `arm64` 与 `x86_64`，包内版本 2.5.1、源码修订正确，严格 ad-hoc 签名和 DMG checksum 验证通过；未做 Developer ID 签名或 Apple 公证。
- Android 最终 APK 签名证书与 2.5.0 一致。隔离 API 36 ARM64 模拟器上的真实签名 2.5.0 → 2.5.1 覆盖安装，保留合成测试频道、模型偏好、节目库数量及 WAV SHA-256。
- 初次完整 Android 测试有 2 项失败：初始化检查过早、在 1080×1920 / 420dpi 较矮视口下首个播放按钮需要滚动。后一项在旧版 2.5.0 基线上同样失败，未因本次设置修改引入；本次未改造该页面。测试已改为等待事件绑定及首次界面渲染完成，并使用标准 Pixel 6 尺寸 1080×2400 / 420dpi；保留较矮视口的已知限制。
- 最终 Android APK 通过 **8 项原生集成测试**（标准 Pixel 6 尺寸 API 36 ARM64 模拟器）。新增真实 Android WebView 模型设置回归，覆盖预设 → 自定义 → 保存 → 刷新恢复 → 默认恢复。首次新增测试在设置已保存但界面尚未更新时断言过早，已同时等待存储与可见字段结果，不放宽断言。
- 全目录构建扫描会命中本机私有签名库和非发布的构建元数据；源码/未推送提交扫描及仅含最终安装包、校验文件的发布白名单目录深度扫描均通过。签名材料、构建中间文件与用户数据不在上传目录内。

### 2.5.1 发布与本机替换

- [Release v2.5.1](https://github.com/jayson-sheyue/DIYFM/releases/tag/v2.5.1) 已公开，包含原签名 APK、Universal DMG/ZIP 与 SHA256SUMS。运行时代码为 `032d1742ae87`，tag 属于远端 `main`；发布包未重建或替换。Pages 运行时代码部署成功（Actions `45948078210`），公开站点已核对新默认模型、预设列表及版本 2.5.1。
- APK SHA-256：`e56dd5aa22f21b657b0e88727630f92824812d5dadc7521c50da5306611bbc6b`。DMG：`dd2d141dae6238318ca68f7a28a672de2e3fc4150ac46334787ae64f5693a03a`。ZIP：`de495d29a6a60503f7fefeb5e52b95df199359bb55844fd3f4b3b42c52e9f956`。发布资产的 GitHub digest 与本地最终产物相符。
- 从公开 Release 重新下载 DMG 并核对哈希；正常退出原 2.5.0 后，使用其中同一应用替换 `/Applications/DIYFM.app`。仅归档旧程序包到忽略的构建目录，未复制、读取或改写用户数据目录。新版从安装位置启动，包内版本 2.5.1、修订 `032d1742ae87`、运行路径、严格签名及公开 DMG 应用逐文件一致性均已核对。
- 本机真实 Mac 界面确认原有频道和本集仍可见；设置显示 `DIYFM 2.5.1 · macOS`，模型设置内三类预设与手工输入均可见，当前 TTS ID 为 `gemini-3.8-flash-tts`。没有对用户节目库逐文件做哈希比对，也未重新生成用户成片。重启后需重新填写页内 Key，符合原先的内存凭据设计。
- 更新清单在公开资产可下载后才切至 2.5.1；清单解析与版本检查 6 项测试、静态构建通过。后续元数据提交不改变已发布安装包。

## v2.4.9 历史记录

日期：2026-11-06。目标产物：GitHub Pages 项目子路径下的纯静态站点，每位使用者自带 API Key。旧 Python 后端仅保留兼容和迁移用途。

## 验收范围

- 没有 Python API 时也能打开主页、设置、创建和保存频道、读取与播放已保存音频。
- Key 启用、替换、清除，只在本页内存保留；普通状态、IndexedDB、备份和发布产物不包含 Key。
- 编排保持独立虚构来信、按需核查、目标语和难度约束、结构检查与最多一次审稿修订。
- 声线、底乐、首次配置快照、播放、暂停、倍速、单曲 / 连播、MP3、删除和备份导入形成完整流程。
- 失败记录留在消息中，重试复用已完成内容；停止或换页不会被旧音频回调抢播。
- 支持现代 Chrome、Edge、Firefox、Safari 所需的 ES modules、IndexedDB、Web Audio、Worker；实际人工浏览器验收范围单独列出，未验收的浏览器不冒充已验证。

## 可重复执行

```bash
npm ci --ignore-scripts
npm run vendor
npm test
npm run build

# 原 Python 环境可额外执行：
./scripts/check.sh
```

静态版自动检查覆盖：固定 Google 请求来源、Key 仅进请求头、错误正文脱敏、Key 清除与刷新、真实 IndexedDB 事务的受控替代、参数快照、幂等提交、失败后复用已检查台本、音频文件与进度清理、ZIP 合并与失败原子性、PCM / WAV、事实来源、语言与表达检查，以及原有播放竞态和循环模式。

音频测试使用明确标注的短静音 WAV，文本 / 语音 / 音乐服务使用受控返回验证请求与保存契约，不冒充真实 Google 账户联调。Key 保密测试使用无效的合成测试字符串，不包含真实凭据。

发布检查：`static/` 白名单构建到 `dist/`，不复制本机 `data/`、环境文件、日志、旧成片和私人验收截图；凭据模式检查扫描整个产物。GitHub Actions 使用相同 npm 检查与构建入口。

## 真实服务边界

本次尚未收到使用者的真实 AI Studio Key，不从聊天收集 Key。Google 文本、Search、TTS、Lyria 的成功调用与教学效果不能仅凭受控测试声明通过；公开页面可由使用者自行填写 Key 后验证。旧版 ADC 的成功调用不算新版 Key 接口成功。

需要分别验证：Key 检查、一次英语完整制作、一次日语完整制作、一次涉及真实背景的 Search、Lyria 音乐、Key 对应账户的地区与费用限制。模型是否开放、额度和网络状况以使用者账户为准。

## 浏览器与发布记录

- 本机快速检查：38 个 Python、44 个 Node 测试通过，语法 / 编译检查通过，静态产物凭据模式检查通过。
- Key 格式回归：合成的 `AQ.` 授权 Key 可启用，含句点与超过旧 256 字符上限的字符串可原样进入请求头；换行、网址和超限输入被拒绝且不覆盖原 Key。不根据前缀切换到 Vertex，也不使用真实 Key 联调来冒充格式测试。
- Chrome 内核内嵌浏览器：在只有静态 HTTP 文件服务的 `/DIYFM/` 子路径验收，主页与设置可用。未填 Key 时会引导到设置并保留愿望；使用合成无效 Key 只测试本地启用状态，启用后输入框清空，刷新后显示未填写。
- ZIP：通过真实文件选择器导入两段明确标注的 4 秒静音 WAV，频道和台本显示正常。
- MP3：实际浏览器 Worker 下载后，用 FFmpeg 解码检查有效性；此处不是假下载或仅断言按钮存在。
- 播放：导入的静音成片通过 `blob:` 音频源实际进入播放状态，浏览器读取时长为 4 秒；停止按钮可以结束播放。
- 窄屏：390 × 844 的设置页正常换行，页面宽度与视口均为 390，没有横向溢出。
- 预览浏览器控制台未发现 error / warn；没有把本机成片发布为公共示例。
- 本机旧库：重启更新后的本机入口，实际复制显示 3 个频道、4 集已完成节目；未删除旧 `data/` 文件，未将其上传。
- 公开发布：仓库 `jayson-sheyue/DIYFM` 已确认为 public。首次 [Actions 构建与部署](https://github.com/jayson-sheyue/DIYFM/actions/runs/42174041618) 成功，静态产物通过检查；[HTTPS 站点](https://jayson-sheyue.github.io/DIYFM/) 实际返回 HTTP 200。
- 线上浏览器：从空节目库打开公开站点，主页和 Key 设置正常，控制台无 error / warn。没有使用本机后端或共享 Key。

Firefox / Safari 独立系统浏览器、长期容量和真实 Google Key 成功调用仍未验证。

## v2.1.1 MP3 底乐下载修复

- 修复前回归用例实际失败：成片 WAV 已包含底乐时，未校验的旧 MP3 缓存仍被直接下载。修复后对成片计算 SHA-256，并核对编码器版本；旧版、导入或源音频变化的缓存重新本地编码。
- 47 个 Node 测试及静态构建通过。新增用例覆盖底乐与人声进入编码器、缓存复用与失效、并发下载独立可读、失败保留旧文件、删除清理元数据；Python 路径本次未改动，沿用此前 38 项通过记录。
- 实际浏览器在纯静态 `/DIYFM/` 子路径导入明确标注的 4 秒合成测试备份：WAV 包含 880 Hz 主音轨与 220 Hz 底乐音轨，另带有效但缺少底乐的旧 MP3。使用真实文件选择器导入和真实 MP3 Worker 下载，没有注入浏览器内部状态。
- FFmpeg 实际解码下载文件：主音轨幅度约 0.23745，底乐幅度约 0.02375；旧缓存的底乐幅度小于 0.000001。两条音轨均保留，浏览器控制台无 warn / error。截图仅保留在本机忽略目录，不发布测试音频或私人节目。
- 下载与缓存重建无需 Key 或模型请求；本次没有云端生成调用。原本未包含底乐的成片不会凭空增加音乐。

## v2.1 国际化验收

- 首次进入固定英语；在设置中切换 English / 日本語 / 中文，不读取 OS / 浏览器语言来覆盖用户选择。浏览器实际验证三语切换及刷新恢复，文档 `lang` 与页面标题同步。
- Key、草稿和未保存模型：在纯静态候选页面使用无效合成 Key 仅做本地启用检查；切换后 Key 仍启用、输入框为空、原愿望与听力语言及未保存模型保持。刷新后界面语言恢复，Key 消失。未向 Google 提交该合成 Key。
- 制作与播放：受控测试验证语言切换不改播放器来源、播放时间、倍速、暂停状态、Key 与在途任务标志；制作的辅助信息语言单独快照，切换和备份导入不改变该字段。
- 既有作品：实际导入明确标记的短静音测试备份，英语界面播放有效 `blob:` 音频；切换日语后，中文频道 / 单集标题和原始英语台本不被翻译或改写。
- 交互与布局：实际检查三语 390 × 844 设置页、日语声音选项和中文主页，页面宽度均未超出视口。错误提示可随界面切换；试音提示的格式化换行、台本文案渲染和愿望空白保留有回归用例。
- 文案：集中维护三语消息；缺失日语译文回退英语；翻译仅作用于静态模板与已知系统消息，不处理用户内容插值。动态系统参数及三语插值槽位通过检查。
- 文档：英文 `README.md`、`README.ja.md`、`README.zh-CN.md` 完整互链；已检查本地链接、相同模型 ID 与快速开始命令。
- 本次没有真实 Google Key，不声明新语言下的实际云端生成或教学效果已经验证。Firefox / Safari 独立浏览器和长期容量仍未验证。

## v2.1.2 MP3 Worker 启动兼容

- 用户反馈公开站点 Chrome / Edge 出现 Worker 启动失败；当时两个站点的 Worker 和编码库均返回 HTTP 200，未取得用户浏览器底层错误，不能将具体原因断言为脚本权限。
- 修复前的 Worker 不可用回归用例实际失败。新增启动握手、8 秒启动期限及页面内分块备用编码，构造异常、加载错误和消息错误均可回退；编码总超时与失败仍保留原成果。备用路径使用自托管的固定版 lamejs，不使用 eval、第三方转码或 Key。
- 52 项 Node 测试与静态构建通过；新增真实编码器回退、迟到回调隔离、批次间让出页面、正常握手、无法加载编码库、编码失败以及无响应 Worker 的回归。
- Chrome 内核内嵌浏览器实际访问 `/blocked/` 候选站点，HTTP CSP 明确设为 `worker-src 'none'`。通过正式导入与下载按钮取得 MP3；服务日志确认没有 Worker 请求，而是加载备用编码模块。未关闭浏览器保护或注入应用内部状态。
- 同一候选产物在不限制 Worker 的 `/DIYFM/` 子路径也完成实际下载，日志确认加载带版本号 Worker 与编码库。两条路径均用 FFmpeg 解码下载文件，880 Hz 主音轨幅度约 0.23745，220 Hz 底乐幅度约 0.02375，保留原混音。
- 使用明确标注的 4 秒合成测试样本，不涉及真实 Key 或收费模型调用。用户的具体扩展、网络和浏览器策略未在本机复制；独立系统 Edge / Firefox / Safari 未实测。

## v2.2 原生客户端验收（2026-11-09）

- 采用用户选定的“共享现有界面＋原生能力”：资源内置、无新后台、各端独立本地库、Key 仅运行内存、三语界面。详细支持与分发条件见 [客户端说明](clients.md)。
- 自动检查：61 项 Node 测试通过；新增文件分块/取消/中断、原生队列准备、A→B 与停止后的迟到回调、系统轨道/暂停同步、删除与队列准备交错、拒绝远程媒体来源。它们是受控契约测试，不冒充平台实际运行。
- Mac 原生文件测试实际通过：完整提交、顺序检查、哈希、拒绝路径穿越、失败保留原导出、原子替换、缓存清理。Mac arm64 / x86_64 均编译，Apple Silicon 实际运行；无 Intel 实机与全新普通账户验证。
- Mac 实际界面：从系统文件选择器导入明确标注的两集 4 秒合成 WAV；真实 AVPlayer 频道连播自动从 A 切到 B，暂停和时间进度可见；重开程序仍保留频道与节目。英语首次打开、日语和中文切换通过，作品原名不变，原生更新入口翻译跟随。
- Mac 文件闭环：实际 MP3 保存后使用 FFmpeg 解码，人声测试频率 880 Hz 幅度约 0.171、BGM 测试频率 220 Hz 幅度约 0.019，两条音轨均保留。备份取消后可再次导出，原两集保留；实际导出的 ZIP 经程序导入验证为 1 个频道、2 条可用成片。
- Android：在隔离的 API 36 / ARM64 模拟器，debug 与本地签名 release 两种构建各 3 项真实平台集成测试通过，覆盖真实文件校验、Media3 自动换集、Activity 后台播放、暂停/恢复、倍速单曲循环、停止后的旧请求拒绝，系统 MediaController 暂停/恢复/定位与返回应用的 PendingIntent，以及内置前端英语启动与原生桥。测试不使用真实 Key、不发模型请求。Android 实机、不同厂商节电策略、系统锁屏按钮和文件提供器的完整人工验收仍未完成；不将集成测试称为全部手动 UI 验收。
- 首次 Android 停止测试发现 ExoPlayer.stop 不会清除 playWhenReady，已修复为先 pause，再 stop/clear，并通过原用例回归。Mac 首次读取音频失败定位在 WebKit 对 Blob 的连接策略，CSP 明确允许本机 Blob 读取后实际播放通过；没有放宽外部 Google API 来源或绕过 TLS 校验。
- 当前没有 Apple Developer ID 身份，Mac 采用 ad-hoc 签名，未公证；不声明下载到其他 Mac 的 Gatekeeper 验收通过。Android 本地发布密钥仅在忽略目录，不公开；包应在最终源码提交后重建并校验签名与来源。
- 未验证真实 Google Key 在新客户端内的付费生成成功；原有模型契约、缓存和 Key 保密回归通过，合成测试音轨不能代表云端合成或教学效果。


## v2.2.1 手机竖屏适配（2026-11-09）

- 原始实际 Android WebView 为 412×915 CSS px，主按钮仅 42 px；新增回归先在旧样式上失败。改为 native 容器处理 Insets 后可用视窗为 412×839，顶部约 125 px。第一次样式修正仍因 `.primary` 优先级覆盖通用按钮规则而失败；修正对应组件规则后，实际 Android 初始页可见按钮和选择器均达到 48 px，无横向溢出。
- 内容区独立滚动，播放器留在可用视窗内；消息图标保留三语无障碍名称，手机频道条横向滚动，页面本身不横向滚动。320×700、360×800、430×932 和 800×360 浏览器尺寸实际检查了正文滚动、播放器边界以及横竖往返。窄屏下实际操作了三语设置、单曲/频道与倍速、展开声线/BGM、缺少 Key 时提交→设置→返回；原愿望和声音偏好保留，没有收费调用。
- 61 项共享 Node 测试通过；Android 发布构建的 4 项平台集成回归覆盖原有播放/文件、竖屏几何、48 px 触摸区、实际 Activity 横竖往返和受控 IME Insets 收缩/恢复。IME 验证向真实 View 层发送受控 WindowInsets，读取真实 WebView 布局；不冒充人工点开系统软键盘或 Android 真机验收。
- 本轮没有 Android 真机和厂商键盘环境；浏览器截图仅作为共享竖屏布局预览。网页与 Mac 同步共享布局，按用户后续选择更新 Mac 常用安装；升级前的本地备份保留在忽略目录，绝不上传到仓库或 Release。原生数据存储格式和 Android 签名身份不变。最终包、升级保留和公开下载校验结果记录在对应 Release，未公开的中间包不作为交付包。

- 升级夹具通过本地节目库 API 在已发布的 Android 2.2.0 上创建明确标注的测试频道、合成 WAV 和自定义模型偏好；不使用 UI 脚本点击或真实 Key。复验命令在安装新 APK 前后分别运行 `adb shell am instrument -w -e class io.github.jaysonsheyue.diyfm.ClientIntegrationTest#bundledFrontendStartsEnglishAndNativeBridgeWithoutNetwork -e upgradePhase seed -e expectedVersion 2.2.0 io.github.jaysonsheyue.diyfm.test/androidx.test.runner.AndroidJUnitRunner` 与 `-e upgradePhase verify -e expectedVersion 2.2.1`。先在隔离设备安装签名测试 APK；中间仅 `adb install -r 新APK`，不能卸载，否则无法验证保留。最终阶段结果见 Release。

- 一轮签名候选回归在首个布局 DOM 回调等待阶段超时；原始报告保存在本地 `build/qa/portrait-cold-start-timeout.xml`。此前测试没有等待 WebView 首次导航提交，现先验证应用 URL 和页面进度完成再读取，并保留有界回调期限与全部布局断言；未将这一失败直接归因为 CSS 或放宽尺寸断言。

- 另一轮受控 IME 测试发现一次性 `dispatchApplyWindowInsets` 不能持续代表键盘状态：真实系统仍报告键盘关闭，后续重新分发布局 Insets 可覆盖夹具。诊断日志实际记录到布局期间 1 次真实关闭键盘回调。测试现在在该检查期间固定受控 Insets 来源，仍调用生产处理函数并断言真实 WebView 收缩、频道条折叠和恢复；结束时恢复系统来源。生产逻辑继续服从真实系统，不锁定或忽略系统 Insets。原始失败报告仅保留本地 `build/qa/portrait-controlled-insets-overridden.xml`。

## v2.3 单频道分享与精选目录（2026-11-10）

- 用户选择「官网精选目录」：目录与经审核的频道包随 Pages 发布，无账号、上传后台、P2P 服务或第三方目录订阅。公开目录初始为空；所有本轮 QA 音轨和真实用户备份只保存在忽略目录及本机，不作为公开频道上传。
- Web、Mac、Android 共用 `diyfm-channel` v1 ZIP；仅选定的完整混音 WAV、台本、公开资料及署名进入包。每条音轨验证字节数、SHA-256、PCM 格式与时长；拒绝未来版本、重复记录、非法路径、缺音频、额外文件和目录资料不一致。最多 50 集、100 MiB。署名为分享者申报，哈希不代表身份认证或安全背书。
- 82 项 Node 检查通过，覆盖原有生成/Key/播放契约与新包的字段白名单、原混音逐字节保留、预览无写入、取消/过期预览、并发重复提交与跨标签去重、不同版本另存、源署名再分享/备份恢复、存储失败可重试、无凭据目录请求及下载边界。导入/导出不发模型请求。
- 隔离 API 36 ARM64 模拟器的签名发布构建，5 项平台检查通过：保留文件/Media3/前端/旋转与受控 IME 原有回归，新增在真实 WebView 用本地库 API 完成分享导出→预览→提交→重复导入，读取导入音频并与原合成音轨 SHA-256 比较。平台测试不冒充 Android 系统文件选择器完整人工验收。
- 浏览器实际操作：同源静态目录加载→预览/台本展开→关闭（未增频道）→语言筛选→一键加入→实际 `blob:` 音频播放（8 秒）→停止→分享仅勾选一集→真实下载 ZIP→文件选择器重复导入→打开已有频道（未重复新增）。下载包实读只有一集 WAV、台本和原来源署名，无设置或制作中间文件。另用损坏 ZIP 验证错误后已有节目保留。
- 英/日/中界面在 320 px 窄屏实查无横向溢出、可见按钮/选择器至少 48 px；预览正文独立滚动，顶部关闭与底部确认在视窗内。测试频道明确标为合成测试音，不是语言教学节目或真实云端生成结果。
- 资源更新统一入口与 API 所用的国际化模块 URL；一项旧单例测试最初导入了未带版本的另一份模块而失败，同步为实际入口的同一模块后回归通过。未通过删除断言或放宽结果处理。
- 最终安装包、2.2.1→2.3.0 升级、Mac 本机数据保留和公开下载校验在对应 Release 记录。源代码/中间构建测试不替代最终包核验。Android 真机与系统文件提供器、物理 Intel Mac、独立系统浏览器和 100 MiB 上限压力场景尚未全面验收。Windows/iOS 未开发，不列为本轮已交付平台。


## v2.3.1 Listening-first phone layout (2026-11-10)

- The supplied Android portrait recording exposed a gap in earlier checks: zero horizontal overflow and 48 px targets did not prove a coherent screen hierarchy or that existing episodes were reachable before the production form. The revised layout separates bottom app navigation, the top channel selector, episode listening, production/preferences, and contextual management.
- Shared regression suite: **84 Node tests** passed, including saving a retained draft when the composer is absent and refreshing the header count after episode changes. Native contract tests remain applicable; no model requests are used for this layout change.
- A signed Android candidate passed **6 integration tests** on the isolated API 36 ARM64 emulator. The new test uses actual bundled WebView DOM controls to open a two-episode synthetic fixture, verifies the first Play action is above bottom navigation, walks content → sound → content → episodes → content, checks the missing-Key detour preserves input, and switches English/Japanese/Chinese. Existing file, player/background, sharing, rotation and controlled IME checks remain enabled. A test screenshot contains only synthetic QA content; this is emulator evidence, not physical-device review.
- Real browser checks at 320×740, 360×800 and 412×839 across English/Japanese/Chinese found no horizontal page overflow or visible button/select below 48 px. Tested menu → share → close, playback → open options → change mode/speed → stop, new draft → first voice/BGM choices → missing Key → return, expanded model settings → save, and desktop-width rendering. Deletion was exercised on a recoverable synthetic test episode and exposed a stale header count, now fixed. Browser-native confirmation cancellation was not reliably observed in that manual attempt; the pre-existing controlled cancellation regression remains in the Node suite. No private user episode was used.
- First-run English remains the policy; existing user language choices are retained. Sharing format, keys, storage origin, Android signing identity and channel data format are unchanged.
- Final artifacts were built from clean commit `c940e2059737` and embed that revision. On the isolated API 36 ARM64 emulator, the published 2.3.0 APK was seeded through the local library API with a synthetic channel, model preference and WAV, then replaced with `adb install -r` of the published 2.3.1 APK. Verification kept version 2.3.1, the channel title, model preference and audio SHA-256. The APK pulled back from the device matched the published file. That same installed package then passed all 6 release instrumentation tests. The Mac DMG executable and Info.plist match `/Applications/DIYFM.app`; that process serves the 2.3.1 page, its window shows `DIYFM 2.3.1 · macOS`, and the pre-existing WebKit library still lists the saved channel. The public site serves `app.css?v=2.3.1` with the phone navigation. Checksums and this result are in the v2.3.1 Release.
- No physical Android device or vendor IME, physical Intel Mac, independent iPad/iOS client or paid Google generation was exercised in this layout work. The controlled IME test is not a claim of real keyboard manual QA. UI checks cover the documented affected paths, not every possible action permutation. The Mac check is the existing Apple Silicon install, not a clean account.

## v2.4.0 Built-in English & Japanese starter channels (2026-11-11)

- Curated two finished sample packages in `static/catalog/` (`show_starter_en` — *Starter · English Letters*, 139.6 s PCM WAV; `show_starter_ja` — *Starter · 日本語のお便り*, 143.0 s PCM WAV) from existing local finished recordings without paid model calls. Stripped all private inputs, model configs, and opaque `vertexaisearch` grounding redirect tokens; validated via `node scripts/catalog.mjs check` and `npm run build` credential-pattern scan.
- Bundled `catalog/packages/*.zip` into both macOS (`DIYFM.app/Contents/Resources/web/catalog/`) and Android (`assets/web/catalog/`, uncompressed `.zip` entries in `build.gradle`) installers. Raised macOS `LocalServer.swift` static asset ceiling from 4 MiB to 100 MiB (`SHARE_LIMIT`), added `application/zip` MIME mapping, and switched TCP response completion to `.finalMessage` + `isComplete: true` so multi-megabyte bundled packages stream without premature socket reset.
- First-launch seeding (`seedStarters()` in `static/browser-api.mjs`) runs once when IndexedDB is empty and `starter-seeded` is unset, preserving English-first initial UI (`Starter · English Letters` ordered first, `Starter · 日本語のお便り` second). Deleting starter channels never resurrects them on reload; upgrading an existing non-empty library sets `starter-seeded` without injecting starter channels; offline native Discover falls back to `bundledCatalogURL` and online `prepareCatalog()` reuses verified local bundle bytes when SHA-256 matches.
- Automated verification: **86 Node tests** (`npm test`), `node scripts/catalog.mjs check`, `npm run build` credential scan, and `npm run test:mac` (including >7 MiB `.zip` `LocalServer` response resolution, `Host` check, and path-traversal rejection) all passed. Android release APK and macOS universal DMG/ZIP build, upgrade preservation (`2.3.1` → `2.4.0`), and release checksums are verified on the clean `v2.4.0` commit.

## v2.4.1 Per-turn Host/Guest voice isolation & refreshed starter samples (2026-11-11)

- Root cause verified via acoustic F0 and multimodal listening checks on finished recordings:
  1. Gemini TTS multi-speaker mode (`multiSpeakerVoiceConfig` / `MultiSpeakerMarkup`) frequently drops speaker transitions across multi-turn scripts or after long quoted listener-letter passages (in prior local English recordings, 75%–100% of `Guest` turns collapsed onto `Host`'s voice).
  2. Even in single-speaker mode, steerable Gemini TTS voices (`Puck`, etc.) can drift into a soft high-pitched register on gentle/empathetic lines unless the prompt anchors each voice's natural vocal register.
- Fix across web/native (`static/gemini.mjs`, `static/harness.mjs`, `static/audio.mjs`, `static/browser-api.mjs`) and legacy Python synthesis (`fm_synth.py`):
  - Every `Host` turn and `Guest` turn is synthesized via isolated single-speaker `voiceConfig` (`host_voice` vs `guest_voice`) with a natural register anchor (`MALE_VOICES` chest register vs `FEMALE_VOICES` clear register), leading/trailing silence trimming, quiet-turn loudness lifting, `220 ms` conversational inter-turn pause, bounded `HTTP 429`/`503` backoff retry, and per-turn checkpointing (`voice:{id}:turn:{i}`) isolated from legacy batch keys.
- Re-synthesized both bundled starter packages (`show_starter_en` and `show_starter_ja`) through the per-turn register-anchored pipeline and verified all 9 turns of each episode aurally and acoustically before mixing with `morning_acoustic` BGM and validating via `node scripts/catalog.mjs check`.
- Automated verification: **89 Node tests** (`npm test`), **39 Python tests** (`.venv/bin/python -m unittest`), `node scripts/catalog.mjs check`, `npm run build` credential scan, and `npm run test:mac` all passed.

## v2.4.2 Discover channel submission link & MIT license (2026-11-16)

- Discover previously had no route for a listener to propose a channel, while its heading reads "From the community". A prompt below the catalog grid now links to a public GitHub issue form (`.github/ISSUE_TEMPLATE/channel-submission.yml`). The application still has no account, upload service or automatic listing: the form is opened outside DIYFM, and a maintainer lists approved packages with `node scripts/catalog.mjs add`.
- Automated verification: **91 Node tests** (`npm test`), **39 Python tests** (`.venv/bin/python -m unittest`), `node scripts/catalog.mjs check`, the `npm run build` credential scan and `npm run test:mac` passed. Two new tests check that the link's `template` parameter names an issue form present in the repository, and that the prompt renders with `target="_blank" rel="noopener noreferrer"` in English, Japanese and Chinese both before the catalog loads and below listed channels. The second test paints into a minimal stand-in for the page, not a browser.
- Real headless Chrome against the built `dist/`, in English, Japanese and Chinese at 1280×900 and 320×740: the prompt sits below the two starter cards with no horizontal overflow; at 320 px the link is 48 px tall and every visible Discover button and select is at least 48 px; Tab reaches the link and shows the 3 px focus ring; clicking opens a separate tab while the application stays on Discover. That tab was signed out, so it reached GitHub's sign-in redirect for the form address. The rendered form itself was not viewed, because GitHub serves issue forms only from the default branch.
- The Mac and Android clients have no client-specific code for this link. They hand `https` links to the system browser through the navigation handlers that the existing **View source** links already use. The source checks above do not exercise those handlers; what was verified on the final 2.4.2 packages is recorded below and in the v2.4.2 Release.
- The repository now carries an MIT `LICENSE` for DIYFM's own source code, with `package.json` and the three READMEs updated to match. Third-party components keep their own licenses (`THIRD_PARTY.md`), and catalog channel packages keep the usage terms in their credits. `.gitignore` additionally excludes common credential, cookie/session-state, local database and key-file patterns; no tracked file matched them.
- Final artifacts were built from clean commit `eacab95d8a2d` and embed that revision. Public Release `v2.4.2` assets re-downloaded with matching SHA-256 (`bacada26…` APK, `671ac12c…` DMG, `c4e32973…` ZIP). The APK and Mac bundle both contain `SUBMIT_URL` pointing at `channel-submission.yml`; neither package embeds the Android publisher keystore. Pages deploy for that push succeeded, and `https://jayson-sheyue.github.io/DIYFM/sharing-ui.mjs?v=2.4.2` serves the submission prompt. The issue-form URL returns GitHub's sign-in redirect when unauthenticated, as expected for a public form on the default branch. `/Applications/DIYFM.app` was replaced from the published DMG (previous 2.4.1 app archived under the ignored Application Support backup directory); the running process is `/Applications/DIYFM.app/Contents/MacOS/DIYFM` at version `2.4.2` / revision `eacab95d8a2d`. No Android device or emulator was attached for an over-install check in this round.
- Follow-up (same day): the issue form dropped the redundant required **Creator credit** and **Usage terms** fields; those values stay inside the shared ZIP. Labels and help text are bilingual/trilingual plain language. No client rebuild: GitHub serves the template from `main`.
- Follow-up: maintainer label `channel-approved` runs `.github/workflows/list-channel.yml`, which validates the issue ZIP via `scripts/list-submission.mjs`, commits `static/catalog/` to `main`, deploys Pages in-workflow (token pushes do not re-trigger `pages.yml`), and comments on the issue. Unit tests cover URL extraction, permission gating, HTTPS download rules and a local catalog update.
- Series-radio creation boundary (option A): new channels require a series name, one-line pitch (`description`) and ongoing theme (`wish`); new episodes require `episode_wish` as the in-series angle. Episode lists show ordinals. Sharing/Discover snapshot behavior is unchanged in this slice.


## v2.4.3 Series-radio creation boundary (2026-11-16)

- New channels require a series name, one-line pitch (`description`) and ongoing theme (`wish`); new episodes require an in-series angle (`episode_wish`). Episode lists show ordinals. Sharing/Discover snapshot behavior is unchanged.
- Automated checks: series unit tests plus browser/playback/i18n suites covering the new required fields. Final package hashes and Mac install verification are recorded in the v2.4.3 Release after publish.
- Final artifacts embed revision `4d024ed2ef31`. Release `v2.4.3` asset SHA-256 matched on re-download (`d2134524…` APK, `7c1300a0…` DMG, `2c38f995…` ZIP). `/Applications/DIYFM.app` replaced from the published DMG at 2.4.3 / 4d024ed2ef31. Catalog validation counted 3 curated channels (includes the issue #1 listing committed earlier). No Android device attached for over-install in this round.

## v2.4.4 Unlist Discover test submission (2026-11-16)

- Issue #1 was an end-to-end label-approval test and had been auto-listed; it is removed from `static/catalog/` so public Discover again ships only the two starter packages. The catalog unit test now asserts starters are present rather than requiring the catalog length to be exactly two.
- Final 2.4.4 package hashes and Mac install verification are recorded in the v2.4.4 Release after publish.

## Theme-first one-tap episodes (A1 / B1) — v2.4.5 (2026-11-16)

- Compose UI: series name + theme chips (`daily` / `love` / `work` / `random` / `custom`). Custom uses one text box (wish = description). Random keeps a fixed surprise-theme wish; the model picks a fresh angle each episode when `episode_wish` is empty.
- API: `theme_id` required on create; `description` syncs from `wish` when omitted; empty `episode_wish` allowed. Harness plans a new in-theme story when the episode angle is blank. Listen toolbar **制作新一期** starts generation without reopening the angle form.
- Automated checks before publish: `npm test` (98 Node tests) passed, including `tests/test_series_channel.mjs`, browser/playback and i18n completeness.
- Final 2.4.5 package hashes and Mac install verification are recorded in the v2.4.5 Release after publish.

## Locked series preferences after create — v2.4.6 (2026-11-16)

- After a series exists, theme / language / difficulty / length / voices / BGM are read-only in the UI; PATCH rejects preference mutations with「栏目设定在开设后不可修改。」
- Channel menu exposes **栏目设定** and **声音与底乐** as locked viewers (preview still allowed). New episodes reuse the creation snapshot without a preference save step.
- Automated checks: `npm test` (99 Node tests) including series lock coverage. Final 2.4.6 package hashes and Mac install verification are recorded in the v2.4.6 Release after publish.

## Series creation layout polish — v2.4.7 (2026-11-16)

- Hero title uses two translated line spans instead of HTML `<br>` inside i18n strings (avoids escaped literal `<br>`).
- Language / difficulty / length use an equal three-column `.series-options` grid; create CTA is full-width under the hint.
- Primary button label stays「开设栏目并制作第一期」for new series (no longer overwritten to「开始收听」).
- Automated checks: `npm test` (99 Node tests). Final 2.4.7 package hashes are recorded in the v2.4.7 Release after publish.

## Same-channel Discover snapshot replace — v2.4.8 (2026-11-16)

- Re-listing the same `channel.id` with a revised ZIP replaces the Discover catalog entry and deletes the previous unreferenced package file; approval via `channel-approved` is unchanged.
- Submit form, Discover hint and curator success comment explain replace vs new listing; already-downloaded local copies stay manual.
- Automated checks: catalog replace + orphan ZIP prune in `test_sharing.mjs`; list-submission success wording in `test_list_submission.mjs`; i18n prompt coverage in `test_sharing_ui.mjs`. `npm test` (99 Node tests). Final 2.4.8 package hashes are recorded in the v2.4.8 Release after publish.

## Soft client update check + version in Settings — v2.4.9 (2026-11-16)

- Pages hosts `releases/index.json` (`diyfm-releases`); clients SemVer-compare and open the platform GitHub asset URL in the system browser only.
- Native `app.updates` accepts an optional URL limited to this repo’s Releases paths; Mac menu still opens the Releases index.
- Settings always shows the current app version (`DIYFM x.y.z`, plus platform on native). Web uses `APP_VERSION`; native prefers the shell version from `app.info`.
- No in-app download/install. Failed checks do not claim current. Maintainer helper: `scripts/write-releases.mjs`.
- Automated checks: `tests/test_updates.mjs` (parse, allowlist, available/current, `APP_VERSION` ↔ `package.json`). Final 2.4.9 package hashes are recorded in the v2.4.9 Release after publish.

## v2.5.0 — listen-first homepage and estimated sentence following (2026-11-24)

- `npm test`: **113 Node tests passed**. Added coverage for measured-turn cue boundaries, seeking backwards, gaps, Japanese sentence splitting and the no-`Intl.Segmenter` fallback; channel/backup timing round trips; first-run APIs remaining independent of sample downloads; shared sample requests, retry and no implicit imports/model calls; leaving the homepage during sample loading; native sample queues, play-once mode and timeline events. The Japanese harness test verifies review → at most one rewrite → review and failure after that budget; its controlled responses do not establish real linguistic quality.
- `npm run build` passed, including catalog validation and the existing artifact credential-pattern scan. `git diff --check` passed.
- Actual Chrome on macOS, served from an isolated loopback origin: homepage English/Japanese playback without a key; changing sample stops the old sound; visible sentence highlight; manual transcript scrolling suspends following; return-to-current restores it; pause retains highlighting. An imported starter also played and displayed highlights; using the player's seek control moved to a later position; refreshing restored the selected saved channel without autoplay. Composer → key settings → Listen preserved the entered title and custom theme.
- Chrome device emulation at **360 × 800**: inspected the first-run homepage and transcript layout; the play button was visible in the first viewport. This was an emulated viewport, not an Android/iPhone device test.
- Final signed Android 2.5.0 APK passed **7 instrumentation tests** on an isolated Android API 36 ARM64 emulator: offline bundled samples and actual native English/Japanese playback; sentence highlights, manual scroll suspension, pause retention and seek; library sharing, navigation, portrait/IME/rotation, native file integrity and background/system playback. A real signed **2.4.9 → 2.5.0 over-install** preserved the synthetic channel, model preference, total library count and WAV SHA-256. Android publisher certificate matched 2.4.9. No live paid generation or speech-recognition service was called.
- `npm run test:mac` passed actual file/local-server contracts. Final Universal ZIP/DMG embed clean runtime commit `050d81988976`, contain both `arm64` and `x86_64`, pass strict ad-hoc signature checks, have identical application payloads, and the DMG passes its image checksum. The ZIP candidate started on Apple Silicon and served 2.5.0 from the stable loopback origin. Desktop control timed out, so a new Mac GUI click-through was not completed; earlier Chrome UI and actual Android native playback checks are separate evidence. Intel hardware and physical Android devices remain untested.
- During Android verification, two test-fixture races were reproduced and fixed: seeking before the native slider had received its duration (the control was still disabled), and reusing an old document while a repeated fixture import triggered reload. The final full 7-test run passed after waiting for enabled seek controls and the new document; neither fix changed shipped runtime code.
- Highlighting is approximate, not forced alignment: newly synthesized episodes keep measured turn durations and the actual assembly gap; sentences within a turn are estimated. Older recordings and bundled starters fall back to whole-recording estimates. No human-review gate was added.
- Homepage preview loads only the selected bundled starter, with a bounded download, package/hash validation and an in-memory reusable result. It does not insert channels into the user's library. Existing saved channels and previous startup-seeding deletions remain untouched; Discover remains the explicit path for offline web saving.

### v2.5.0 publication

- [GitHub Release v2.5.0](https://github.com/jayson-sheyue/DIYFM/releases/tag/v2.5.0) contains the signed APK, Universal DMG/ZIP and `SHA256SUMS.txt`, built from `050d81988976` on `main`. Source push deployed Pages successfully (Actions run `45320408841`).
- APK SHA-256: `6fedc111e667cb2c55ee589514b2aacb6dd0888c3eb46dab58b145fbdead4de2`. DMG: `e3ffe76452cfa4eefa324f42c782816ad18e3d0d0ac497079ba9008d31c4fbac`. ZIP: `6528c792dffc3c61a59930b89a7014511debb2ee27575cabd59e301bec1a1157`. Source/staged publish payload secret scans passed; private signing material and build intermediates were not included in publish payloads.
- The public Mac DMG was re-downloaded with the exact verified SHA-256, then installed to `/Applications/DIYFM.app` after the user normally quit 2.4.9. The old program bundle was archived separately; user data directories were not copied, changed or deleted by the installer. The running installed process path, version `2.5.0`, revision `050d81988976`, strict signature and complete equality to the public DMG payload were verified, and its stable `127.0.0.1:24618` service returned 2.5.0 resources. This establishes package/source/startup alignment; it is not a new Mac GUI click-through or a count-by-count inspection of the user library.

## ZIP submission attachments (2026-12-01, local validation)

- GitHub's 25 MB per-attachment limit is handled by **Share channel → Save submission attachments**. Packages split into at most five ZIP envelopes below 24,000,000 bytes; the complete channel format retains its 50-episode / 100 MiB limits and original WAV bytes.
- `npm test`: 140 tests passed, including four 150-second synthetic WAV episodes (28,802,641 bytes), export into two attachments, out-of-order download/reassembly, exact original archive SHA-256, one catalog entry with all four episodes, and unchanged catalog after a missing-part failure. Tests also cover duplicate/mixed/damaged parts, per-part and complete-package checksums, invalid counts/indices, attachment size and URL deduplication.
- `npm run build`: passed. The existing catalog still validates. Three-language sharing hints, submission form and README usage were updated.
- Real browser check on a localhost synthetic-data harness: opened the share form, prepared two attachments, cancelled/retried a save, downloaded both files (23,000,626 and 5,803,132 bytes), displayed a simulated save failure with retry controls, closed/reopened the dialog, and downloaded the normal complete ZIP. Checked the attachments dialog at desktop and 390 px widths. No external submission or cloud generation was made.
- `node scripts/submission-parts.mjs join` restored the browser-downloaded attachments in reverse order into a complete, validated four-episode ZIP. Curators can use this command to listen before applying the approval label; `split` also supports existing complete channel ZIPs. Existing output files are not overwritten.
- Website deployment, GitHub attachment upload / hosted Action execution, and rebuilt native Mac/Android installation have not been performed in this local validation.

### v2.6.2 release and installation (2026-12-01)

- Source commit `e4e9567e0ca3` was pushed to `main` before building. [Pages run 46648277091](https://github.com/jayson-sheyue/DIYFM/actions/runs/46648277091) passed and the public application served version 2.6.2. The [v2.6.2 Release](https://github.com/jayson-sheyue/DIYFM/releases/tag/v2.6.2) was published from that commit with signed APK, Universal DMG/ZIP and `SHA256SUMS.txt`; the tag is an ancestor of `origin/main`.
- All 140 JavaScript tests and the Mac native file/local-server contracts passed. Mac and Android bundled web resources matched audited `dist/` (Android excludes Pages-only `.nojekyll`). Source/history and the exact release payload passed secret scans; private signing material was excluded from the payload.
- All 11 signed-release Android integration tests passed on an isolated API 36 emulator. An actual 2.6.1 → 2.6.2 APK upgrade preserved synthetic audio SHA-256, library count and model preferences. New and previous APK signing certificate SHA-256 values matched.
- The public DMG was downloaded again, verified by SHA-256, and used to replace `/Applications/DIYFM.app` after normal quit. The previous application bundle was archived locally; user data directories were not copied, changed or deleted. The installed application launched, displayed `DIYFM 2.6.2 · macOS`, retained the existing channel list and exposed **Save submission attachments** in its native share dialog. This was a UI/state retention check, not a byte-by-byte audit of the user's library.
- Android APK SHA-256: `74ad168e4c231c0468ae4349ac676bfd7662056162a1b7e21fd36fe2dd915ad8`. Mac DMG: `68b6225e935913386a84793feb44102b88eca96fe814e6c9fe849e516be83878`. Mac ZIP: `ee2e6804c853b43ec87741756341e3b941e3bc7fc6a2aa0d321b7770d68ed081`.
- The online update manifest was refreshed only after the Release assets existed; its six contract tests and Pages build passed. The native archives retain the prior bundled release index and fetch the live manifest for update checks, avoiding self-referential package checksums.
- Mac testing used Apple Silicon; Intel was cross-compiled, not physically exercised. Android used the API 36 emulator, not a physical device or every supported OS. No real creator package was uploaded to GitHub for QA; download/reassembly and listing were tested locally with synthetic audio. The existing ad-hoc Mac signing / no-notarization status remains documented in the client guide.

## v2.6.3 single compressed submission ZIP (2026-12-02)

- The primary Share channel action now saves one v2 MP3 ZIP at most 24,000,000 bytes. It automatically chooses 128/96/80/64 kbps, shows episode progress, supports cancellation and retains the form. Original local WAVs are read without writes; v1 original-audio export remains available.
- All 144 JavaScript tests passed, including real MP3 encoding of four 150-second episodes, a near-100MiB budget/bitrate fixture, complete frame/hash/duration checks, bounded restored audio size, single-file catalog listing, atomic import failure, WAV re-export, cancellation and original-master hashes. The near-limit unit fixture tests frame/budget structure rather than sound decoding.
- A real localhost browser harness used four 540-second synthetic recordings (103,680,176 WAV bytes). The UI generated one 21,602,880-byte ZIP, with all four episodes and unchanged source hash; real Web Audio decoding/atomic import restored all four 540-second WAVs. Cancellation retained the input and re-enabled export. The test harness's initial download-event wait stalled before export was triggered; direct UI operation then completed the export and round trip.
- Compressed packages require 2.6.3+; current readers retain v1 compatibility. Native bridges and library backups still contain normalized WAVs. No server, extra runtime dependency, cloud model request or real creator upload was added.
- Mac native file/server contracts and Pages build passed. A new Android instrumentation case exercises compressed ZIP export, actual MP3 decoding and native-readable WAV restoration without modifying source audio. Final native package/release results are recorded below after execution.

### v2.6.3 release verification

- Runtime/source commit `2eaf8a6a235e` was pushed to `main` before building. [Pages run 46799487236](https://github.com/jayson-sheyue/DIYFM/actions/runs/46799487236) passed. [Release v2.6.3](https://github.com/jayson-sheyue/DIYFM/releases/tag/v2.6.3) contains the signed APK, Universal DMG/ZIP and SHA256SUMS.txt; the tag is contained in `origin/main`.
- All 12 signed-release Android integration tests passed on an isolated API 36 emulator, including real compressed ZIP encoding, MP3 decoding, four full WAV restorations and unchanged original audio hash. A 2.6.2 → 2.6.3 upgrade preserved synthetic WAV SHA-256, library count and model preferences. The Android signing certificate matches 2.6.2.
- Mac candidate startup and the installed public package both displayed `DIYFM 2.6.3 · macOS`, retained the existing channel list and exposed **Save submission ZIP** without a multipart download screen. The public DMG was downloaded again and verified before installation. The previous application was archived; user data directories were not copied, changed or deleted. Mac checks cover UI/state retention, not a byte-by-byte audit of the user's library.
- APK SHA-256: `b3b985d54fc05dd287b3a767cd1481464c1d7250090984f5156da558724095ec`. DMG: `c72b9483ebb389b1e917de01d459fe59e241bcd5a7c525afa26fb990270094cd`. ZIP: `3e58c5995a4b505f4a6cb34f4ab926adc5998a4b860ab50113fbf1c3ca5579e3`. GitHub asset digests matched; source/history and the exact release directory passed secret scans. Mac/Android web resources matched the audited distribution (Android omits Pages-only .nojekyll).
- The update manifest was refreshed after public assets existed. Its six contract tests and the final Pages build passed. The native archives intentionally retain the prior bundled release index and read the live manifest for update checks, avoiding self-referential checksums.
- Physical Intel and physical Android devices were not exercised; Mac used Apple Silicon and Android used the API 36 emulator. Existing ad-hoc Mac signing / no-notarization status remains documented. No real creator content was uploaded to GitHub for QA and no Google generation calls were made.

## Discover maintainer unlisting (2026-12-02)

- Added `channel-unlist` request / `channel-unlisted` completion labels and a GitHub workflow. Permission checks happen before issue resolution; IDs and approved digests come from committed mappings rather than editable submissions. Existing active submission mappings (#2/#4/#6) were cross-checked against their original bot commits and comments. No live channel was selected for removal by this implementation.
- Removal preserves package bytes and history, rejects mismatched newer revisions, supports idempotent retry, and updates status labels/comments only after Pages deployment. Re-listing records the latest approved digest; changing to another channel ID in the same issue is rejected. Shared queued moderation/Pages publication checks out current main. Manual preview defaults to no mutations or deployment.
- This is repository automation; client runtime and installer contents do not change. Native releases remain 2.6.3.
- Local validation: `./scripts/check.sh` passed 39 Python and 152 JavaScript tests; focused moderation/listing contracts and `npm run build` passed. YAML parsed for all workflows. Official actionlint 1.7.12 passed the remaining syntax/expressions after excluding only `concurrency.queue`, a newer GitHub-documented key that this actionlint release does not yet recognize; live GitHub validation is recorded after deployment. Source/history secret guard passed.
- Live verification: [Pages run 46821178918](https://github.com/jayson-sheyue/DIYFM/actions/runs/46821178918) passed against `77da8c5`; GitHub accepted the new concurrency queue configuration. [Unlist preview run 46821206501](https://github.com/jayson-sheyue/DIYFM/actions/runs/46821206501) passed with issue #6 and `dry_run=true`: real actor permission and issue lookup succeeded, its artifact matched the verified channel ID/digest, and commit/build/deploy/status-comment steps were skipped as intended. The original issue still had one comment and its existing labels; main stayed on the source commit until this QA note. Public Discover JSON matched the local catalog exactly (five entries). No real unlisting/re-listing was exercised because no channel was designated for removal; actual removal/retry/re-listing and post-deploy API effects were covered with isolated local fixtures.
- Both repository labels (`channel-unlist`, `channel-unlisted`) were created with explanatory descriptions. Web, Mac and Android clients continue reading the same catalog; no identical native installers or new client version were issued for this automation-only change.

## v2.7.0 portrait listening redesign (2026-12-03)

- User-selected direction: a listening-first library → episode details → focused full-screen player, retaining the light letter-radio palette and existing local/BYOK model. Phone widths use a searchable channel library, compact episode rows, independent details, a minimizable player and layered Back. Production/management and transcript/options are progressively revealed. Wider layouts retain the established studio.
- Finished phone playback survives view/channel navigation; voice/music preview navigation still stops that preview. The same web/native audio session backs full and mini controls. Seek, ±15 seconds, queue navigation, pause, speed/repeat and late transcript loads share the existing intent/cache rules. Existing credits, source references, MP3 export, deletion confirmation and imported-theme setup are preserved.
- Chrome isolated fixture checks at 390×844 and 320×740: library → channel → details → play → transcript → minimize → Settings, then changing language and browsing without stopping the saved track; next-episode retains the expanded player. Full player geometry equals the viewport with a 48px seek target and no horizontal overflow. Fixtures use fictional channels and generated test tones, never private data or paid generation.
- Checks so far: 39 Python and 158 JavaScript tests, syntax checks, static build and Mac native contracts passed. Added contracts cover phone navigation versus preview cancellation, Back/root behavior, queue filtering, search/escaping, metadata time formatting and corrected listening CTA translations. Real Android/native installer verification is recorded below after execution.

### v2.7.0 final release verification

- Final runtime commit `237e616d1477` was pushed to `main` before packaging. [Pages run 47016068159](https://github.com/jayson-sheyue/DIYFM/actions/runs/47016068159) passed. [Release v2.7.0](https://github.com/jayson-sheyue/DIYFM/releases/tag/v2.7.0) contains the signed APK, Universal DMG/ZIP and SHA256SUMS.txt. GitHub asset digests match the exact audited payload.
- Final checks passed: 39 Python / 159 JavaScript tests, Mac native contracts, strict Mac ad-hoc signing, Universal arm64/x86_64 architecture and DMG integrity. ZIP/DMG application payloads match. Mac and Android web resources match the audited distribution (Android omits Pages-only `.nojekyll`). Source/history, dist and the exact publish directory passed secret scans; private signing intermediates are excluded.
- All **13 signed-release Android instrumentation tests passed** on an isolated API 36 ARM64 emulator. They include actual native English/Japanese sample playback, seek, sentence following, mini/full controls, previous/next, transcript/settings, language changes, real platform Back dispatch and playback continuity while browsing, plus the existing sharing/MP3/native-file/background-playback regressions. A real signed **2.6.3 → final 2.7.0 upgrade** preserved synthetic WAV SHA-256, library count and model preferences. Publisher certificate is unchanged.
- The first full native run reproduced a real duplicate-view regression: the homepage transcript updated a shared “rendered cue” flag, preventing the full player copy from highlighting. Each reader now owns its rendered cue state, and shared follow buttons synchronize; the controlled two-copy test and final native run pass. The first phone test also incorrectly checked a hidden child's own display rather than ancestor/layout visibility; that fixture was corrected. Screenshots wait for UI idle and a stable frame rather than capturing the prior dialog.
- [Library screenshot](images/2.7.0-portrait-library.png) and [full-player screenshot](images/2.7.0-portrait-player.png) are from the final native APK with synthetic fixtures. No private library or real key was used, and no paid model generation call was made. Physical Android/Intel hardware and all supported OS versions remain untested; the existing Mac no-notarization limitation remains documented.
- APK SHA-256: `503a02f194a08016571f2dca12faf3de8b8bc98b0c37512afe732c5bd9f1d43b`. DMG: `46f651de0842cc215e4641d4121308d2f127e25c95998b36fb2497accf6d74f3`. ZIP: `686431aaca4137752c409aeaca5aad58bdbdd3d3a2c403374ffc9aefe7e00992`.
- The published Mac DMG was downloaded again with the exact hash above and installed after normal quit. `/Applications/DIYFM.app` launched with version `2.7.0` / revision `237e616d1477`, passed strict signature and complete equality with the public DMG payload, and served 2.7.0 resources at the stable loopback origin. Normal UI inspection retained the same seven channels and episode counts and showed `DIYFM 2.7.0 · macOS`. The previous program bundle was archived locally. User data directories were not copied, printed, modified or deleted by the installer; the UI check is not a byte-level audit of the user's library.
- The live release manifest was updated only after assets were public. Its six contract tests and the final static build passed. Native packages retain the prior bundled index and read the current online manifest, avoiding circular package checksums.
