// UI messages only. Source messages are stable keys, including legacy local errors.
import { SHARING_MESSAGES } from "./sharing-messages.mjs?v=2.7.1";
export const MESSAGES = {
  ...SHARING_MESSAGES,
  "节目库": {"en": "Library", "ja": "ライブラリ", "zh-CN": "节目库"},
  "制作与试听": {"en": "Production & previews", "ja": "制作と試聴", "zh-CN": "制作与试听"},
  "配置 API Key": {"en": "Set up API key", "ja": "APIキーを設定", "zh-CN": "配置 API Key"},
  "返回": {"en": "Go back", "ja": "戻る", "zh-CN": "返回"},
  "栏目": {"en": "Channel", "ja": "チャンネル", "zh-CN": "栏目"},
  "我的栏目": {"en": "My channels", "ja": "マイチャンネル", "zh-CN": "我的栏目"},
  "搜索栏目": {"en": "Search channels", "ja": "チャンネルを検索", "zh-CN": "搜索栏目"},
  "全部节目": {"en": "Episodes", "ja": "エピソード", "zh-CN": "全部节目"},
  "返回节目库": {"en": "Back to library", "ja": "ライブラリに戻る", "zh-CN": "返回节目库"},
  "先听一封样例来信": {"en": "Listen to a sample letter", "ja": "サンプルのお便りを聴く", "zh-CN": "先听一封样例来信"},
  "没有找到这个栏目": {"en": "No matching channels", "ja": "該当するチャンネルがありません", "zh-CN": "没有找到这个栏目"},
  "换个关键词试试。": {"en": "Try another search.", "ja": "別のキーワードで検索してください。", "zh-CN": "换个关键词试试。"},
  "把喜欢的故事放进来": {"en": "Make room for good stories", "ja": "好きな物語を集めよう", "zh-CN": "把喜欢的故事放进来"},
  "从精选加入一个栏目，或开始制作自己的来信。": {"en": "Add a channel from Discover, or create your own letters.", "ja": "おすすめから番組を追加するか、自分のお便りを制作しましょう。", "zh-CN": "从精选加入一个栏目，或开始制作自己的来信。"},
  "去精选看看": {"en": "Explore Discover", "ja": "おすすめを見る", "zh-CN": "去精选看看"},
  "栏目简介": {"en": "About this channel", "ja": "この番組について", "zh-CN": "栏目简介"},
  "单集详情": {"en": "Episode details", "ja": "エピソード詳細", "zh-CN": "单集详情"},
  "播放这一集": {"en": "Play this episode", "ja": "このエピソードを再生", "zh-CN": "播放这一集"},
  "展开播放器": {"en": "Open player", "ja": "プレイヤーを開く", "zh-CN": "展开播放器"},
  "收起播放器": {"en": "Minimize player", "ja": "プレイヤーを小さくする", "zh-CN": "收起播放器"},
  "正在收听": {"en": "NOW PLAYING", "ja": "再生中", "zh-CN": "正在收听"},
  "后退 15 秒": {"en": "Back 15 seconds", "ja": "15秒戻る", "zh-CN": "后退 15 秒"},
  "前进 15 秒": {"en": "Forward 15 seconds", "ja": "15秒進む", "zh-CN": "前进 15 秒"},
  "上一集": {"en": "Previous", "ja": "前の話", "zh-CN": "上一集"},
  "下一集": {"en": "Next", "ja": "次の話", "zh-CN": "下一集"},
  "底乐与声线试听": {"en": "Music & voice preview", "ja": "BGM・声の試聴", "zh-CN": "底乐与声线试听"},
  "正在载入台本…": {"en": "Loading transcript…", "ja": "台本を読み込み中…", "zh-CN": "正在载入台本…"},
  "收听样例": {"en": "Sample episode", "ja": "サンプル音声", "zh-CN": "收听样例"},

  "保存后固定用于后续新节目，已有节目不会重新制作。保存设定不调用模型。": {"en": "Saved preferences apply to future episodes and become fixed. Existing episodes are not remade. Saving setup makes no model call.", "ja": "保存後は設定が固定され、今後の制作に使われます。既存の音声は作り直されません。設定の保存ではモデルを呼び出しません。", "zh-CN": "保存后固定用于后续新节目，已有节目不会重新制作。保存设定不调用模型。"},
  "这个导入栏目缺少制作主题。续作前请补全一次栏目设定；保存后固定，已有节目仍保留。": {"en": "This imported channel has no production theme. Complete its series setup once before continuing. Saved preferences become fixed; existing episodes remain available.", "ja": "この取り込み番組には制作テーマがありません。続きの制作前に一度だけ設定してください。保存後は固定され、既存のエピソードは残ります。", "zh-CN": "这个导入栏目缺少制作主题。续作前请补全一次栏目设定；保存后固定，已有节目仍保留。"},
  "保存栏目设定": {"en": "Save series setup", "ja": "番組設定を保存", "zh-CN": "保存栏目设定"},
  "栏目设定已保存，可以制作新一期。": {"en": "Series setup saved. You can now make the next episode.", "ja": "番組設定を保存しました。新しいエピソードを制作できます。", "zh-CN": "栏目设定已保存，可以制作新一期。"},

  "句子高亮为估算位置，可能略有偏差。": {"en": "Sentence highlighting is approximate and may be slightly off.", "ja": "文ごとのハイライト位置は推定のため、多少ずれることがあります。", "zh-CN": "句子高亮为估算位置，可能略有偏差。"},
  "正在跟随播放": {"en": "Following playback", "ja": "再生に追従中", "zh-CN": "正在跟随播放"},
  "回到当前句": {"en": "Back to current sentence", "ja": "再生中の文へ", "zh-CN": "回到当前句"},
  "台本": {"en": "Transcript", "ja": "台本", "zh-CN": "台本"},
  "暂时无法载入样例，请重试。": {"en": "Could not load the sample. Please try again.", "ja": "サンプルを読み込めませんでした。もう一度お試しください。", "zh-CN": "暂时无法载入样例，请重试。"},
  "无需账号或 Key，先听一集。": {"en": "No account or API key. Start with a story.", "ja": "アカウントもキーも不要。まずは1話聴いてみましょう。", "zh-CN": "无需账号或 Key，先听一集。"},
  "先听这一集": {"en": "Start here", "ja": "まずはこの1話", "zh-CN": "先听这一集"},
  "收听语言": {"en": "Listening language", "ja": "聴く言語", "zh-CN": "收听语言"},
  "来信语言电台": {"en": "Letter radio", "ja": "お便りラジオ", "zh-CN": "来信语言电台"},
  "正在载入样例…": {"en": "Loading sample…", "ja": "サンプルを読み込み中…", "zh-CN": "正在载入样例…"},
  "重新载入样例": {"en": "Reload sample", "ja": "サンプルを再読み込み", "zh-CN": "重新载入样例"},
  "播放样例": {"en": "Play sample", "ja": "サンプルを再生", "zh-CN": "播放样例"},
  "AI 生成的虚构来信，适合通勤、做家务时轻松练听力。偶尔可能有不自然的表达，不作为考试备考教材。": {"en": "AI-generated fictional letters for casual listening on your commute or while doing chores. Some expressions may sound unnatural; this is not exam-prep material.", "ja": "AIが作った架空のお便りです。通勤や家事の合間に気軽に聴けます。表現が不自然な場合もあり、試験対策用の教材ではありません。", "zh-CN": "AI 生成的虚构来信，适合通勤、做家务时轻松练听力。偶尔可能有不自然的表达，不作为考试备考教材。"},
  "想听自己的主题？开设一个栏目。": {"en": "Have a topic in mind? Create your own series.", "ja": "好きなテーマで聴きたい？自分の番組を作りましょう。", "zh-CN": "想听自己的主题？开设一个栏目。"},
  "开设自己的栏目": {"en": "Create your own series", "ja": "自分の番組を作る", "zh-CN": "开设自己的栏目"},
  "制作节目需要自己的 Gemini API Key，调用可能产生费用。": {"en": "Creating episodes requires your own Gemini API key and may incur charges.", "ja": "番組の制作には自分のGemini APIキーが必要です。料金が発生する場合があります。", "zh-CN": "制作节目需要自己的 Gemini API Key，调用可能产生费用。"},
  "先听样例": {"en": "Listen to a sample", "ja": "サンプルを聴く", "zh-CN": "先听样例"},
  "收听样例无需 Key。制作节目需要自己的 Gemini API Key，调用可能产生费用。": {"en": "Samples need no key. Creating episodes requires your own Gemini API key and may incur charges.", "ja": "サンプルの再生にキーは不要です。番組の制作には自分のGemini APIキーが必要で、料金が発生する場合があります。", "zh-CN": "收听样例无需 Key。制作节目需要自己的 Gemini API Key，调用可能产生费用。"},
  "设置 Key": {"en": "Set up key", "ja": "キーを設定", "zh-CN": "设置 Key"},
  "保存与制作说明": { en: "Storage & production", ja: "保存と制作について", "zh-CN": "保存与制作说明" },
  "模型设置": { en: "Model settings", ja: "モデル設定", "zh-CN": "模型设置" },
  "新一期": { en: "New episode", ja: "新しいエピソード", "zh-CN": "新一期" },
  "选择频道": {"en": "Choose channel", "ja": "チャンネルを選択", "zh-CN": "选择频道"},
  "新建频道": {"en": "New series", "ja": "新しい番組", "zh-CN": "开设栏目"},
  "返回节目": {"en": "Back to episodes", "ja": "エピソードに戻る", "zh-CN": "返回节目"},
  "内容与偏好": {"en": "Content & preferences", "ja": "内容と好み", "zh-CN": "内容与偏好"},
  "频道管理": {"en": "Channel options", "ja": "チャンネル管理", "zh-CN": "频道管理"},
  "来源与使用条款": {"en": "Source & usage terms", "ja": "出典と利用条件", "zh-CN": "来源与使用条款"},
  "本集操作": {"en": "Episode options", "ja": "エピソードの操作", "zh-CN": "本集操作"},
  "节目库与文件": {"en": "Library & files", "ja": "ライブラリとファイル", "zh-CN": "节目库与文件"},
  "备份整个节目库，或导入朋友分享的频道。": {"en": "Back up your library or import a shared channel.", "ja": "ライブラリをバックアップしたり、共有チャンネルを取り込めます。", "zh-CN": "备份整个节目库，或导入朋友分享的频道。"},
  "Key 隐私与费用": {"en": "Key privacy & costs", "ja": "キーの保護と料金", "zh-CN": "Key 隐私与费用"},
  "播放设置": {"en": "Playback settings", "ja": "再生設定", "zh-CN": "播放设置"},

  已取消: { en: "Cancelled", ja: "キャンセル済み", "zh-CN": "已取消" },

  "无法读取本机音频，原节目仍保留。": {
    en: "Could not read local audio. Your episode is safe.",
    ja: "ローカル音声を読み込めませんでした。番組は保持されています。",
    "zh-CN": "无法读取本机音频，原节目仍保留。",
  },
  "无法校验本机音频，原节目仍保留。": {
    en: "Could not verify local audio. Your episode is safe.",
    ja: "ローカル音声を検証できませんでした。番組は保持されています。",
    "zh-CN": "无法校验本机音频，原节目仍保留。",
  },
  "无法准备系统播放文件，原节目仍保留。": {
    en: "Could not prepare system playback files. Your episode is safe.",
    ja: "システム再生用のファイルを準備できませんでした。番組は保持されています。",
    "zh-CN": "无法准备系统播放文件，原节目仍保留。",
  },
  "系统播放器启动失败，原节目仍保留。": {
    en: "The system player could not start. Your episode is safe.",
    ja: "システムプレーヤーを開始できませんでした。番組は保持されています。",
    "zh-CN": "系统播放器启动失败，原节目仍保留。",
  },

  播放进度: { en: "Playback position", ja: "再生位置", "zh-CN": "播放进度" },
  "保存已取消，原节目仍保留。": {
    en: "Saving cancelled. Your episode is still saved.",
    ja: "保存をキャンセルしました。番組は保持されています。",
    "zh-CN": "保存已取消，原节目仍保留。",
  },
  "客户端操作未完成，原节目仍保留。请重试。": {
    en: "The app could not complete this action. Your episodes are safe. Try again.",
    ja: "操作を完了できませんでした。番組は保持されています。再試行してください。",
    "zh-CN": "客户端操作未完成，原节目仍保留。请重试。",
  },
  下载客户端更新: {
    en: "Download app updates",
    ja: "アプリの更新をダウンロード",
    "zh-CN": "下载客户端更新",
  },
  正在检查更新: {
    en: "Checking for updates…",
    ja: "更新を確認しています…",
    "zh-CN": "正在检查更新…",
  },
  已是最新版本: {
    en: "You are on the latest version.",
    ja: "最新バージョンです。",
    "zh-CN": "已是最新版本。",
  },
  "有可用更新：{0}": {
    en: "Update available: {0}",
    ja: "更新があります：{0}",
    "zh-CN": "有可用更新：{0}",
  },
  "下载更新 {0}": {
    en: "Download update {0}",
    ja: "更新 {0} をダウンロード",
    "zh-CN": "下载更新 {0}",
  },
  "无法检查更新，请稍后重试。": {
    en: "Could not check for updates. Try again later.",
    ja: "更新を確認できませんでした。後でもう一度お試しください。",
    "zh-CN": "无法检查更新，请稍后重试。",
  },
  "更新清单格式无效，请稍后重试。": {
    en: "Invalid update listing. Please try again later.",
    ja: "更新一覧の形式が無効です。後でもう一度お試しください。",
    "zh-CN": "更新清单格式无效，请稍后重试。",
  },
  "更新下载地址无效。": {
    en: "Invalid update download address.",
    ja: "更新のダウンロード先が無効です。",
    "zh-CN": "更新下载地址无效。",
  },
  "更新说明地址无效。": {
    en: "Invalid release notes address.",
    ja: "リリースノートのアドレスが無効です。",
    "zh-CN": "更新说明地址无效。",
  },
  "无法检查更新，请检查网络后重试。": {
    en: "Could not check for updates. Check your network and try again.",
    ja: "更新を確認できませんでした。ネットワークを確認して再試行してください。",
    "zh-CN": "无法检查更新，请检查网络后重试。",
  },
  "当前平台没有可用的更新包。": {
    en: "No update package is available for this platform.",
    ja: "このプラットフォーム向けの更新パッケージはありません。",
    "zh-CN": "当前平台没有可用的更新包。",
  },
  "发现新版本 {0}。打开下载页安装；本机节目库不会自动改写。": {
    en: "Version {0} is available. Open the download page to install; your local library is not changed automatically.",
    ja: "バージョン {0} があります。ダウンロードページを開いてインストールしてください。端末内のライブラリは自動では変わりません。",
    "zh-CN": "发现新版本 {0}。打开下载页安装；本机节目库不会自动改写。",
  },

  "正在理解愿望、策划来信": {
    en: "Planning your letter",
    ja: "テーマを考えています",
    "zh-CN": "正在理解愿望、策划来信",
  },
  正在搜索和核对背景: {
    en: "Searching and checking the background",
    ja: "背景情報を検索・確認しています",
    "zh-CN": "正在搜索和核对背景",
  },
  正在写双人台本: {
    en: "Writing the conversation",
    ja: "会話台本を作成しています",
    "zh-CN": "正在写双人台本",
  },
  正在检查故事与语言: {
    en: "Reviewing the story and language",
    ja: "物語と言葉を確認しています",
    "zh-CN": "正在检查故事与语言",
  },
  正在合成双人语音: {
    en: "Generating both voices",
    ja: "二人の音声を生成しています",
    "zh-CN": "正在合成双人语音",
  },
  正在准备底乐: {
    en: "Preparing background music",
    ja: "BGMを準備しています",
    "zh-CN": "正在准备底乐",
  },
  正在混音: {
    en: "Mixing the episode",
    ja: "音声をミックスしています",
    "zh-CN": "正在混音",
  },
  制作已中断: {
    en: "Production interrupted",
    ja: "制作が中断されました",
    "zh-CN": "制作已中断",
  },
  英语: {
    en: "English",
    ja: "英語",
    "zh-CN": "英语",
  },
  日语: {
    en: "Japanese",
    ja: "日本語",
    "zh-CN": "日语",
  },
  入门: {
    en: "Beginner",
    ja: "入門",
    "zh-CN": "入门",
  },
  基础: {
    en: "Elementary",
    ja: "初級",
    "zh-CN": "基础",
  },
  进阶: {
    en: "Advanced",
    ja: "上級",
    "zh-CN": "进阶",
  },
  生活趣事: {
    en: "Everyday surprises",
    ja: "日常のひとこま",
    "zh-CN": "生活趣事",
  },
  "想听日常生活里有点离谱的小事，轻松好笑，但不要幼稚。": {
    en: "I'd like funny, slightly absurd everyday stories. Keep them light, but not childish.",
    ja: "日常のちょっと変わった出来事を、気軽に笑える話で聞きたいです。子どもっぽすぎない内容で。",
    "zh-CN": "想听日常生活里有点离谱的小事，轻松好笑，但不要幼稚。",
  },
  恋爱与友情: {
    en: "Love & friendship",
    ja: "恋愛と友情",
    "zh-CN": "恋爱与友情",
  },
  "想听朋友相处和感情里的小误会，温暖一点，不要说教。": {
    en: "I'd like warm stories about misunderstandings between friends or partners, without a lecture.",
    ja: "友達や恋人との小さなすれ違いを、説教っぽくない温かい話で聞きたいです。",
    "zh-CN": "想听朋友相处和感情里的小误会，温暖一点，不要说教。",
  },
  职场见闻: {
    en: "Life at work",
    ja: "職場の出来事",
    "zh-CN": "职场见闻",
  },
  "想听同事之间的尴尬小事，有幽默感，不要职场成功学。": {
    en: "I'd like humorous stories about awkward moments with coworkers, without career advice.",
    ja: "同僚との気まずい出来事をユーモラスに聞きたいです。仕事の成功法則は不要です。",
    "zh-CN": "想听同事之间的尴尬小事，有幽默感，不要职场成功学。",
  },
  来点意外: {
    en: "Surprise me",
    ja: "おまかせ",
    "zh-CN": "来点意外",
  },
  随机: {
    en: "Surprise",
    ja: "おまかせ",
    "zh-CN": "随机",
  },
  自定义: {
    en: "Custom",
    ja: "カスタム",
    "zh-CN": "自定义",
  },
  栏目主题: {
    en: "Series theme",
    ja: "番組テーマ",
    "zh-CN": "栏目主题",
  },
  自定义主题: {
    en: "Custom theme",
    ja: "カスタムテーマ",
    "zh-CN": "自定义主题",
  },
  "开设时已确定，后续每一期沿用，不能再改。": {
    en: "Set when the series was created. Later episodes reuse it and cannot change it.",
    ja: "開設時に確定済み。以降の話もそのまま使い、変更できません。",
    "zh-CN": "开设时已确定，后续每一期沿用，不能再改。",
  },
  "主题、语言、难度与声音一经开设就固定；点一下制作第一期。": {
    en: "Theme, language, level and voices lock after creation—tap to make episode 1.",
    ja: "テーマ・言語・レベル・声は開設後に固定。タップで第1話を作ります。",
    "zh-CN": "主题、语言、难度与声音一经开设就固定；点一下制作第一期。",
  },
  "声线与底乐在开设时已固定。仍可试听当前选择；重新生成试听不会改动栏目设定。": {
    en: "Voices and BGM locked at creation. You can still preview; regenerating a preview does not change the series.",
    ja: "声とBGMは開設時に固定。試聴はできますが、作り直しても番組設定は変わりません。",
    "zh-CN": "声线与底乐在开设时已固定。仍可试听当前选择；重新生成试听不会改动栏目设定。",
  },
  "栏目设定在开设后不可修改。": {
    en: "Series preferences cannot be changed after creation.",
    ja: "番組設定は開設後に変更できません。",
    "zh-CN": "栏目设定在开设后不可修改。",
  },
  "试听使用栏目的{0}，切页会停止播放。": {
    en: "Previews use the series' {0}; switching pages stops playback.",
    ja: "試聴はこの番組の{0}を使います。画面を切り替えると再生は止まります。",
    "zh-CN": "试听使用栏目的{0}，切页会停止播放。",
  },
  "帮我选一个意想不到但容易听懂的生活来信话题。": {
    en: "Choose an unexpected, easy-to-follow letter about everyday life.",
    ja: "意外性があって聞き取りやすい、日常の出来事のお便りを選んでください。",
    "zh-CN": "帮我选一个意想不到但容易听懂的生活来信话题。",
  },
  "帮我选一个意想不到但容易听懂的生活来信话题。每一期换新故事，不要重复近期选题。": {
    en: "Choose an unexpected, easy-to-follow everyday letter. Fresh story each episode—avoid recent topics.",
    ja: "意外性があって聞き取りやすい日常のお便りを選んで。毎話新しい話で、最近のテーマは繰り返さないで。",
    "zh-CN": "帮我选一个意想不到但容易听懂的生活来信话题。每一期换新故事，不要重复近期选题。",
  },
  "页面曾刷新，试听等待已结束。再次试听会优先使用本浏览器缓存。": {
    en: "The page was refreshed, so the preview stopped waiting. Try again to reuse this browser's cache.",
    ja: "ページが再読み込みされ、試聴の待機が終了しました。再度試聴すると、このブラウザのキャッシュを優先します。",
    "zh-CN": "页面曾刷新，试听等待已结束。再次试听会优先使用本浏览器缓存。",
  },
  "页面曾刷新，请重新确认下载结果，已有作品仍保留。": {
    en: "The page was refreshed. Check your download; your saved episodes are still here.",
    ja: "ページが再読み込みされました。ダウンロード結果を確認してください。保存済みの番組は残っています。",
    "zh-CN": "页面曾刷新，请重新确认下载结果，已有作品仍保留。",
  },
  "{0}分{1}秒": {
    en: "{0}m {1}s",
    ja: "{0}分{1}秒",
    "zh-CN": "{0}分{1}秒",
  },
  "请求失败（{0}）": {
    en: "Request failed ({0})",
    ja: "リクエストに失敗しました（{0}）",
    "zh-CN": "请求失败（{0}）",
  },
  "连接等待超时。输入已保留，可在消息中查看任务后重试。": {
    en: "The connection timed out. Your input is saved; check Messages before retrying.",
    ja: "接続がタイムアウトしました。入力は保持されています。「メッセージ」で状況を確認してから再試行してください。",
    "zh-CN": "连接等待超时。输入已保留，可在消息中查看任务后重试。",
  },
  停止播放: {
    en: "Stop playback",
    ja: "再生を停止",
    "zh-CN": "停止播放",
  },
  "音频已就绪，但浏览器没有播放。可在下方播放器重试。": {
    en: "Audio is ready, but playback was blocked. Try the player below.",
    ja: "音声は準備できましたが、ブラウザで再生できませんでした。下のプレーヤーでお試しください。",
    "zh-CN": "音频已就绪，但浏览器没有播放。可在下方播放器重试。",
  },
  单曲循环: {
    en: "Repeat one",
    ja: "1話をリピート",
    "zh-CN": "单曲循环",
  },
  频道内连播: {
    en: "Play channel",
    ja: "チャンネル連続再生",
    "zh-CN": "频道内连播",
  },
  "频道内按来信列表顺序连播，最后一集回到第一集": {
    en: "Play ready episodes in list order, then return to the first",
    ja: "一覧順に再生し、最後の話の後は最初に戻ります",
    "zh-CN": "频道内按来信列表顺序连播，最后一集回到第一集",
  },
  "播放模式仅用于已完成的来信，试听只播放一次": {
    en: "Playback modes apply to finished episodes; previews play once",
    ja: "再生モードは完成済みの番組に適用されます。試聴は1回のみです",
    "zh-CN": "播放模式仅用于已完成的来信，试听只播放一次",
  },
  暂停: {
    en: "Pause",
    ja: "一時停止",
    "zh-CN": "暂停",
  },
  播放: {
    en: "Play",
    ja: "再生",
    "zh-CN": "播放",
  },
  "已停止等待。已发出的 Google 请求仍可能继续，结果可在消息中查看。": {
    en: "Stopped waiting. Google requests already sent may continue; check Messages for results.",
    ja: "待機を停止しました。送信済みのGoogleへのリクエストは続く場合があります。結果は「メッセージ」で確認できます。",
    "zh-CN": "已停止等待。已发出的 Google 请求仍可能继续，结果可在消息中查看。",
  },
  "音频暂时无法播放，请检查文件或网络后重试。": {
    en: "Audio cannot play right now. Check the file or connection and try again.",
    ja: "音声を再生できません。ファイルや接続を確認して再試行してください。",
    "zh-CN": "音频暂时无法播放，请检查文件或网络后重试。",
  },
  制作中: {
    en: "In production",
    ja: "制作中",
    "zh-CN": "制作中",
  },
  "{0} 集可听": {
    en: "{0} ready",
    ja: "{0}話が再生可能",
    "zh-CN": "{0} 集可听",
  },
  "你的频道会保存在这里。": {
    en: "Your series will appear here.",
    ja: "作成した番組がここに表示されます。",
    "zh-CN": "你的栏目会保存在这里。",
  },
  "听一封来信，": {
    en: "Listen to a letter.",
    ja: "お便りを聞いて、",
    "zh-CN": "听一封来信，",
  },
  "走进另一种语言。": {
    en: "Step into another language.",
    ja: "もうひとつの言葉の世界へ。",
    "zh-CN": "走进另一种语言。",
  },
  "两位主持，一封虚构来信。让日常里的小意外，成为今天想听的故事。": {
    en: "Two hosts, one fictional letter. Small everyday surprises become stories worth listening to.",
    ja: "二人のホストが届ける、ひとつの架空のお便り。日常の小さな驚きが、聞きたくなる物語に。",
    "zh-CN": "两位主持，一封虚构来信。让日常里的小意外，成为今天想听的故事。",
  },
  "频道记住你的口味，每一集都是新的来信。": {
    en: "Your channel remembers your taste. Every episode brings a new letter.",
    ja: "好みを覚えたチャンネルが、毎回新しいお便りを届けます。",
    "zh-CN": "频道记住你的口味，每一集都是新的来信。",
  },
  频道页面: {
    en: "Channel pages",
    ja: "チャンネルメニュー",
    "zh-CN": "频道页面",
  },
  收听与偏好: {
    en: "Listen & preferences",
    ja: "聴く・好み",
    "zh-CN": "收听与偏好",
  },
  声音设置: {
    en: "Voice & music",
    ja: "声とBGM",
    "zh-CN": "声音设置",
  },
  删除频道: {
    en: "Delete channel",
    ja: "チャンネルを削除",
    "zh-CN": "删除频道",
  },
  "想听什么语言？": {
    en: "Which language would you like to hear?",
    ja: "どの言語で聞きますか？",
    "zh-CN": "想听什么语言？",
  },
  "比如：想听日本职场里的尴尬小事，轻松好笑一点，日语别太难。": {
    en: "For example: Funny awkward moments at Japanese workplaces, in easy Japanese.",
    ja: "例：日本の職場での気まずい出来事を、やさしい日本語で楽しく聞きたい。",
    "zh-CN": "比如：想听日本职场里的尴尬小事，轻松好笑一点，日语别太难。",
  },
  选题灵感: {
    en: "Topic ideas",
    ja: "テーマのヒント",
    "zh-CN": "选题灵感",
  },
  收听难度: {
    en: "Listening level",
    ja: "リスニングレベル",
    "zh-CN": "收听难度",
  },
  大约听多久: {
    en: "Episode length",
    ja: "番組の長さ",
    "zh-CN": "大约听多久",
  },
  "想听点什么？": {
    en: "What would you like to hear?",
    ja: "どんな話を聞きたいですか？",
    "zh-CN": "想听点什么？",
  },
  "这个频道，想听点什么？": {
    en: "What is this channel about?",
    ja: "このチャンネルではどんな話を聞きますか？",
    "zh-CN": "这个频道，想听点什么？",
  },
  "开设一个栏目，<br>一期一期听下去。": {
    en: "Start a series,<br>episode by episode.",
    ja: "連載チャンネルを開き、<br>一話ずつ聴いていこう。",
    "zh-CN": "开设一个栏目，<br>一期一期听下去。",
  },
  "开设一个栏目，": {
    en: "Start a series,",
    ja: "連載チャンネルを開き、",
    "zh-CN": "开设一个栏目，",
  },
  "一期一期听下去。": {
    en: "episode by episode.",
    ja: "一話ずつ聴いていこう。",
    "zh-CN": "一期一期听下去。",
  },
  收听选项: {
    en: "Listening options",
    ja: "聴取オプション",
    "zh-CN": "收听选项",
  },
  "先定栏目名、一句话定位和主题口味，再写第一期想讲什么。语言与声线会留给后面每一期。": {
    en: "Name the series, write a one-line pitch and its taste, then say what episode one covers. Language and voices carry to later episodes.",
    ja: "番組名、一言コンセプト、テーマを決めてから第1話の角度を書きます。言語と声は以降の話にも引き継がれます。",
    "zh-CN": "先定栏目名、一句话定位和主题口味，再写第一期想讲什么。语言与声线会留给后面每一期。",
  },
  "先定栏目名和主题，再选语言与难度。主题一旦定下，后面每一期都会沿用。": {
    en: "Name the series and pick a theme, then choose language and level. That theme carries to every later episode.",
    ja: "番組名とテーマを決めてから、言語とレベルを選びます。テーマは以降の話にも引き継がれます。",
    "zh-CN": "先定栏目名和主题，再选语言与难度。主题一旦定下，后面每一期都会沿用。",
  },
  "主题一旦定下，后面每一期都会沿用；点一下就能制作。": {
    en: "Once the theme is set, every episode reuses it—one tap to make the next.",
    ja: "テーマを決めたら以降もそのまま。ワンタップで次の話を作れます。",
    "zh-CN": "主题一旦定下，后面每一期都会沿用；点一下就能制作。",
  },
  "沿用栏目主题一键制作；已生成的节目保存在本浏览器。": {
    en: "One-tap episodes reuse the series theme; finished shows stay in this browser.",
    ja: "番組テーマのままワンタップ制作。完成した番組はこのブラウザに残ります。",
    "zh-CN": "沿用栏目主题一键制作；已生成的节目保存在本浏览器。",
  },
  栏目名称: { en: "Series name", ja: "番組名", "zh-CN": "栏目名称" },
  "比如：周末小事电台": {
    en: "e.g. Weekend Little Things Radio",
    ja: "例：週末の小さな話ラジオ",
    "zh-CN": "比如：周末小事电台",
  },
  栏目设定: { en: "Series setup", ja: "番組設定", "zh-CN": "栏目设定" },
  本栏目: { en: "This series", ja: "この番組", "zh-CN": "本栏目" },
  "栏目一句话": { en: "One-line pitch", ja: "一言コンセプト", "zh-CN": "栏目一句话" },
  "这个栏目是什么": {
    en: "What this series is",
    ja: "この番組は何か",
    "zh-CN": "这个栏目是什么",
  },
  "比如：两位主持聊留学生活里的小尴尬，轻松日语。": {
    en: "e.g. Two hosts on small study-abroad awkward moments, easy Japanese.",
    ja: "例：留学生活の小さな気まずさを、やさしい日本語で二人で話す。",
    "zh-CN": "比如：两位主持聊留学生活里的小尴尬，轻松日语。",
  },
  栏目主题与人设: {
    en: "Series theme & hosts' vibe",
    ja: "テーマとキャラ",
    "zh-CN": "栏目主题与人设",
  },
  "这个栏目的主题口味": {
    en: "This series' ongoing taste",
    ja: "この番組の継続テーマ",
    "zh-CN": "这个栏目的主题口味",
  },
  "这一集在系列里讲什么": {
    en: "What this episode covers in the series",
    ja: "今話はシリーズのどこを話すか",
    "zh-CN": "这一集在系列里讲什么",
  },
  "必填，只影响这一集": {
    en: "Required · this episode only",
    ja: "必須・今回のみ",
    "zh-CN": "必填，只影响这一集",
  },
  "比如：第一期聊弄错车站后的互助": {
    en: "e.g. Episode 1: help after getting off at the wrong station",
    ja: "例：第1話は乗り間違えたあとの助け合い",
    "zh-CN": "比如：第一期聊弄错车站后的互助",
  },
  "栏目设定会留给后面每一期；这一集只写本期角度。": {
    en: "Series setup carries forward; this field is only for this episode's angle.",
    ja: "番組設定は以降も引き継ぎ、ここは今話の角度だけです。",
    "zh-CN": "栏目设定会留给后面每一期；这一集只写本期角度。",
  },
  "栏目设定会继承；已生成的节目保存在本浏览器。": {
    en: "Series setup is inherited; finished episodes stay in this browser.",
    ja: "番組設定は引き継がれ、完成した番組はこのブラウザに残ります。",
    "zh-CN": "栏目设定会继承；已生成的节目保存在本浏览器。",
  },
  开设栏目并制作第一期: {
    en: "Create series & make episode 1",
    ja: "番組を開設して第1話を作る",
    "zh-CN": "开设栏目并制作第一期",
  },
  修改栏目资料: {
    en: "Edit series details",
    ja: "番組情報を編集",
    "zh-CN": "修改栏目资料",
  },
  固定栏目连载: {
    en: "Ongoing series episodes",
    ja: "連載番組",
    "zh-CN": "固定栏目连载",
  },
  栏目里的来信: {
    en: "Letters in this series",
    ja: "この番組のお便り",
    "zh-CN": "栏目里的来信",
  },
  "第 {0} 期": {
    en: "Episode {0}",
    ja: "第{0}話",
    "zh-CN": "第 {0} 期",
  },
  "请先给栏目起个名字。": {
    en: "Please name the series first.",
    ja: "先に番組名をつけてください。",
    "zh-CN": "请先给栏目起个名字。",
  },
  "请先选择栏目主题。": {
    en: "Please choose a series theme first.",
    ja: "先に番組テーマを選んでください。",
    "zh-CN": "请先选择栏目主题。",
  },
  "请选择或填写栏目主题。": {
    en: "Choose or write a series theme.",
    ja: "番組テーマを選ぶか記入してください。",
    "zh-CN": "请选择或填写栏目主题。",
  },
  "请用一句话写清这个栏目是什么（至少约一句话）。": {
    en: "Write a one-line pitch for this series (about one sentence).",
    ja: "この番組が何かを一言で書いてください（だいたい一文）。",
    "zh-CN": "请用一句话写清这个栏目是什么（至少约一句话）。",
  },
  "请写清栏目的人设或主题口味（至少约一句话）。": {
    en: "Describe the series theme or host vibe (about one sentence).",
    ja: "番組のテーマやキャラを書いてください（だいたい一文）。",
    "zh-CN": "请写清栏目的人设或主题口味（至少约一句话）。",
  },
  "请写清这一集在系列里想讲什么。": {
    en: "Say what this episode covers within the series.",
    ja: "今話がシリーズのどこを話すか書いてください。",
    "zh-CN": "请写清这一集在系列里想讲什么。",
  },
  "{0} · {1} · 固定栏目连载。制作时会贴合栏目设定与这一集的角度。": {
    en: "{0} · {1} · Ongoing series. Production follows the series setup and this episode's angle.",
    ja: "{0} · {1} · 連載番組。番組設定と今話の角度に沿って作ります。",
    "zh-CN": "{0} · {1} · 固定栏目连载。制作时会贴合栏目设定与这一集的角度。",
  },
  "{0} · {1} · {2} · 固定栏目连载。每一期都会沿用这个主题。": {
    en: "{0} · {1} · {2} · Ongoing series. Every episode reuses this theme.",
    ja: "{0} · {1} · {2} · 連載番組。どの話もこのテーマを引き継ぎます。",
    "zh-CN": "{0} · {1} · {2} · 固定栏目连载。每一期都会沿用这个主题。",
  },
  "这一集的角度：{0}": {
    en: "Episode angle: {0}",
    ja: "今話の角度：{0}",
    "zh-CN": "这一集的角度：{0}",
  },
  声音与底乐: {
    en: "Voices & background music",
    ja: "声とBGM",
    "zh-CN": "声音与底乐",
  },
  "首次制作前也可以选择、试听": {
    en: "Choose and preview before your first episode",
    ja: "初回の制作前に選んで試聴できます",
    "zh-CN": "首次制作前也可以选择、试听",
  },
  这期换个口味: {
    en: "A twist for this episode",
    ja: "今回の気分",
    "zh-CN": "这期换个口味",
  },
  "可选，只影响这一集": {
    en: "Optional · this episode only",
    ja: "任意・今回のみ",
    "zh-CN": "可选，只影响这一集",
  },
  "比如：今天温暖一点，不聊工作": {
    en: "For example: Something warmer today, and no work stories.",
    ja: "例：今日は温かい話で、仕事の話題はなし。",
    "zh-CN": "比如：今天温暖一点，不聊工作",
  },
  "没有想法也没关系，可以直接开始。": {
    en: "No ideas? You can start with a surprise.",
    ja: "思いつかなくても大丈夫。おまかせで始められます。",
    "zh-CN": "没有想法也没关系，可以直接开始。",
  },
  "偏好会保存，已生成的节目会保存在本浏览器。": {
    en: "Preferences and finished episodes are saved in this browser.",
    ja: "好みと完成した番組は、このブラウザに保存されます。",
    "zh-CN": "偏好会保存，已生成的节目会保存在本浏览器。",
  },
  保存偏好: {
    en: "Save preferences",
    ja: "好みを保存",
    "zh-CN": "保存偏好",
  },
  开始收听: {
    en: "Start listening",
    ja: "聴きはじめる",
    "zh-CN": "开始收听",
  },
  制作新一期: {
    en: "Make a new episode",
    ja: "新しい番組を作る",
    "zh-CN": "制作新一期",
  },
  修改频道名称: {
    en: "Rename channel",
    ja: "チャンネル名を変更",
    "zh-CN": "修改频道名称",
  },
  频道名称: {
    en: "Channel name",
    ja: "チャンネル名",
    "zh-CN": "频道名称",
  },
  原创虚构来信: {
    en: "Original fictional letters",
    ja: "オリジナルの架空のお便り",
    "zh-CN": "原创虚构来信",
  },
  按难度编排: {
    en: "Matched to your level",
    ja: "レベルに合わせた構成",
    "zh-CN": "按难度编排",
  },
  "自动保存 · 可下载": {
    en: "Saved automatically · downloadable",
    ja: "自動保存・ダウンロード可能",
    "zh-CN": "自动保存 · 可下载",
  },
  频道里的来信: {
    en: "Letters in this channel",
    ja: "このチャンネルのお便り",
    "zh-CN": "频道里的来信",
  },
  播放模式: {
    en: "Playback mode",
    ja: "再生モード",
    "zh-CN": "播放模式",
  },
  "比如：想听室友之间的生活误会，轻松好笑一点，英语别太难。": {
    en: "For example: Funny misunderstandings between roommates, in easy English.",
    ja: "例：ルームメイトとの小さな勘違いを、やさしい英語で楽しく聞きたい。",
    "zh-CN": "比如：想听室友之间的生活误会，轻松好笑一点，英语别太难。",
  },
  "{0} · {1} · 虚构来信电台。制作时会根据你的愿望编排故事。": {
    en: "{0} · {1} · Fictional letter radio, shaped by what you want to hear.",
    ja: "{0}・{1}。聞きたい内容に合わせて作る、架空のお便りラジオです。",
    "zh-CN": "{0} · {1} · 虚构来信电台。制作时会根据你的愿望编排故事。",
  },
  "{0}。可以在应用内换页，进度与结果都在「消息」中。请保持此网页打开。": {
    en: "{0}. You can switch views in this app; check Messages for progress. Keep this webpage open.",
    ja: "{0}。アプリ内の画面は切り替えられます。進捗は「メッセージ」で確認できます。このページは開いたままにしてください。",
    "zh-CN":
      "{0}。可以在应用内换页，进度与结果都在「消息」中。请保持此网页打开。",
  },
  正在制作: {
    en: "In production",
    ja: "制作中",
    "zh-CN": "正在制作",
  },
  "配置保存在本浏览器，新任务使用新配置。": {
    en: "Settings are saved in this browser and apply to new tasks.",
    ja: "設定はこのブラウザに保存され、新しいタスクに適用されます。",
    "zh-CN": "配置保存在本浏览器，新任务使用新配置。",
  },
  "想听的时候，制作新一期。已有节目可以反复播放。": {
    en: "Make another episode whenever you like. Saved episodes are always ready to replay.",
    ja: "聞きたいときに次の番組を作れます。保存済みの番組は繰り返し再生できます。",
    "zh-CN": "想听的时候，制作新一期。已有节目可以反复播放。",
  },
  "选择语言，说说想听什么，就能开始。": {
    en: "Choose a language and tell us what you'd like to hear.",
    ja: "言語を選び、聞きたいことを書いて始めましょう。",
    "zh-CN": "选择语言，说说想听什么，就能开始。",
  },
  "正在开始…": {
    en: "Starting…",
    ja: "開始しています…",
    "zh-CN": "正在开始…",
  },
  "正在制作…": {
    en: "Making your episode…",
    ja: "制作しています…",
    "zh-CN": "正在制作…",
  },
  制作完成后可以删除频道: {
    en: "You can delete this channel when production finishes",
    ja: "制作が終わると削除できます",
    "zh-CN": "制作完成后可以删除频道",
  },
  删除频道及其全部来信和音频: {
    en: "Delete this channel and all its letters and audio",
    ja: "チャンネルとすべてのお便り・音声を削除します",
    "zh-CN": "删除频道及其全部来信和音频",
  },
  "当前输入仍保留。": {
    en: "Your current input is still here.",
    ja: "現在の入力は保持されています。",
    "zh-CN": "当前输入仍保留。",
  },
  重新载入已保存版本: {
    en: "Load the saved version",
    ja: "保存済みの内容を読み込む",
    "zh-CN": "重新载入已保存版本",
  },
  用当前输入覆盖: {
    en: "Overwrite with my input",
    ja: "現在の入力で上書き",
    "zh-CN": "用当前输入覆盖",
  },
  "频道偏好已保存。": {
    en: "Channel preferences saved.",
    ja: "チャンネルの好みを保存しました。",
    "zh-CN": "频道偏好已保存。",
  },
  "请先填写自己的 AI Studio API Key。收听愿望已保留。": {
    en: "Enter your AI Studio API key in Settings first. Your listening wish is saved.",
    ja: "先に設定でAI Studio APIキーを入力してください。聞きたい内容は保持されています。",
    "zh-CN": "请先填写自己的 AI Studio API Key。收听愿望已保留。",
  },
  "上次请求已结束，可再次制作。": {
    en: "The last request has ended. You can make another episode.",
    ja: "前回のリクエストは終了しています。再び制作できます。",
    "zh-CN": "上次请求已结束，可再次制作。",
  },
  " 再次点击会复用同一个请求编号，避免重复制作。": {
    en: " Clicking again reuses the same request ID to avoid duplicate production.",
    ja: " 再度クリックしても同じリクエストIDを使用し、二重制作を防ぎます。",
    "zh-CN": " 再次点击会复用同一个请求编号，避免重复制作。",
  },
  "请等这个频道制作完成后再删除。": {
    en: "Wait for this channel's production to finish before deleting it.",
    ja: "このチャンネルの制作が終わってから削除してください。",
    "zh-CN": "请等这个频道制作完成后再删除。",
  },
  "删除「{0}」频道及其全部来信、台本和音频？此操作无法撤销，可先在设置导出备份。":
    {
      en: "Delete “{0}” and all its letters, scripts and audio? This cannot be undone. You can export a backup in Settings first.",
      ja: "「{0}」とすべてのお便り・台本・音声を削除しますか？元に戻せません。必要なら先に設定でバックアップを書き出してください。",
      "zh-CN":
        "删除「{0}」频道及其全部来信、台本和音频？此操作无法撤销，可先在设置导出备份。",
    },
  "频道与音频已删除。": {
    en: "Channel and audio deleted.",
    ja: "チャンネルと音声を削除しました。",
    "zh-CN": "频道与音频已删除。",
  },
  "请等这个频道制作完成后再删除来信。": {
    en: "Wait for this channel's production to finish before deleting a letter.",
    ja: "このチャンネルの制作が終わってからお便りを削除してください。",
    "zh-CN": "请等这个频道制作完成后再删除来信。",
  },
  "删除「{0}」这一集及其台本和音频？频道偏好和其他来信会保留，此操作无法撤销。":
    {
      en: "Delete “{0}” with its script and audio? Channel preferences and other letters will stay. This cannot be undone.",
      ja: "「{0}」の台本と音声を削除しますか？チャンネルの好みと他のお便りは残ります。元に戻せません。",
      "zh-CN":
        "删除「{0}」这一集及其台本和音频？频道偏好和其他来信会保留，此操作无法撤销。",
    },
  "这封来信与音频已删除，频道偏好已保留。": {
    en: "Letter and audio deleted. Channel preferences are unchanged.",
    ja: "お便りと音声を削除しました。チャンネルの好みは保持されています。",
    "zh-CN": "这封来信与音频已删除，频道偏好已保留。",
  },
  "还没有可播放的来信。": {
    en: "No letters ready to play yet.",
    ja: "まだ再生できるお便りはありません。",
    "zh-CN": "还没有可播放的来信。",
  },
  "制作完成后保存在这里，进度与未完成记录可在「消息」中查看。": {
    en: "Finished episodes appear here. Check Messages for progress and unfinished attempts.",
    ja: "完成した番組がここに表示されます。進捗と未完成の記録は「メッセージ」で確認できます。",
    "zh-CN": "制作完成后保存在这里，进度与未完成记录可在「消息」中查看。",
  },
  一封虚构来信: {
    en: "A fictional letter",
    ja: "架空のお便り",
    "zh-CN": "一封虚构来信",
  },
  本期正在制作: {
    en: "Episode in production",
    ja: "番組を制作中",
    "zh-CN": "本期正在制作",
  },
  "删除这一集：": {
    en: "Delete episode: ",
    ja: "この番組を削除：",
    "zh-CN": "删除这一集：",
  },
  "删除中…": {
    en: "Deleting…",
    ja: "削除しています…",
    "zh-CN": "删除中…",
  },
  删除本集: {
    en: "Delete episode",
    ja: "この番組を削除",
    "zh-CN": "删除本集",
  },
  "这期的口味：": {
    en: "This episode's twist: ",
    ja: "今回の気分：",
    "zh-CN": "这期的口味：",
  },
  "。应用内换页不会取消，请保持此网页打开。": {
    en: ". Switching views won't cancel production. Keep this webpage open.",
    ja: "。画面を切り替えても制作は続きます。このページは開いたままにしてください。",
    "zh-CN": "。应用内换页不会取消，请保持此网页打开。",
  },
  "下载 MP3": {
    en: "Download MP3",
    ja: "MP3をダウンロード",
    "zh-CN": "下载 MP3",
  },
  历史成片: {
    en: "Saved audio",
    ja: "保存済み音声",
    "zh-CN": "历史成片",
  },
  " · 无底乐": {
    en: " · Voice only",
    ja: "・声のみ",
    "zh-CN": " · 无底乐",
  },
  台本与本期信息: {
    en: "Script & episode details",
    ja: "台本と番組の情報",
    "zh-CN": "台本与本期信息",
  },
  "浏览器未能播放，可在播放器重试。": {
    en: "Playback failed. Try again in the player.",
    ja: "再生できませんでした。プレーヤーでお試しください。",
    "zh-CN": "浏览器未能播放，可在播放器重试。",
  },
  "正在读取已保存的台本…": {
    en: "Loading the saved script…",
    ja: "保存した台本を読み込んでいます…",
    "zh-CN": "正在读取已保存的台本…",
  },
  "重点表达是播出记录，不代表已经掌握。": {
    en: "Featured expressions are a listening record, not a measure of mastery.",
    ja: "注目表現は登場した表現の記録です。習得を示すものではありません。",
    "zh-CN": "重点表达是播出记录，不代表已经掌握。",
  },
  "频道愿望：": {
    en: "Channel wish: ",
    ja: "チャンネルの希望：",
    "zh-CN": "频道愿望：",
  },
  "当期愿望：": {
    en: "Episode wish: ",
    ja: "今回の希望：",
    "zh-CN": "当期愿望：",
  },
  本期参考资料: {
    en: "Sources for this episode",
    ja: "今回の参考資料",
    "zh-CN": "本期参考资料",
  },
  "用于核对背景，来信情节为原创虚构。": {
    en: "Sources inform the background. The letter's story is original fiction.",
    ja: "背景の確認に使用した資料です。お便りの物語はオリジナルのフィクションです。",
    "zh-CN": "用于核对背景，来信情节为原创虚构。",
  },
  "本期为原创情境，没有使用外部搜索来源。": {
    en: "This is an original fictional setting; no external search sources were used.",
    ja: "今回はオリジナルの架空の設定です。外部の検索資料は使っていません。",
    "zh-CN": "本期为原创情境，没有使用外部搜索来源。",
  },
  自由选题: {
    en: "Surprise me",
    ja: "おまかせ",
    "zh-CN": "自由选题",
  },
  沿用频道口味: {
    en: "Use channel preferences",
    ja: "チャンネルの好みを使用",
    "zh-CN": "沿用频道口味",
  },
  "Google 搜索建议": {
    en: "Google Search suggestions",
    ja: "Google検索の候補",
    "zh-CN": "Google 搜索建议",
  },
  "正在准备…": {
    en: "Preparing…",
    ja: "準備しています…",
    "zh-CN": "正在准备…",
  },
  下载失败: {
    en: "Download failed",
    ja: "ダウンロードに失敗しました",
    "zh-CN": "下载失败",
  },
  主持一: {
    en: "Host 1",
    ja: "ホスト1",
    "zh-CN": "主持一",
  },
  试听: {
    en: "Preview",
    ja: "試聴",
    "zh-CN": "试听",
  },
  重新生成试听: {
    en: "Regenerate preview",
    ja: "試聴音声を作り直す",
    "zh-CN": "重新生成试听",
  },
  主持二: {
    en: "Host 2",
    ja: "ホスト2",
    "zh-CN": "主持二",
  },
  背景音乐: {
    en: "Background music",
    ja: "BGM",
    "zh-CN": "背景音乐",
  },
  重新生成底乐: {
    en: "Regenerate music",
    ja: "BGMを作り直す",
    "zh-CN": "重新生成底乐",
  },
  "相同模型、声线和语言会复用 7 天内的试听。重新生成会再次请求服务；失败时旧试听仍保留。":
    {
      en: "Previews with the same model, voice and language are cached for 7 days. Regenerating sends a new request; failure keeps the previous preview.",
      ja: "同じモデル・声・言語の試聴音声は7日間再利用します。作り直すと再びリクエストを送信します。失敗しても前の音声は残ります。",
      "zh-CN":
        "相同模型、声线和语言会复用 7 天内的试听。重新生成会再次请求服务；失败时旧试听仍保留。",
    },
  给频道选一种声音: {
    en: "Find your channel's sound",
    ja: "チャンネルの声を選ぶ",
    "zh-CN": "给频道选一种声音",
  },
  试听使用频道的: {
    en: "Previews use the channel's ",
    ja: "試聴に使う言語は",
    "zh-CN": "试听使用频道的",
  },
  "，切页会停止播放，已发出的生成仍会继续。修改只影响后续制作，正在制作的一集使用开始时的选择。":
    {
      en: ". Switching views stops playback, but requests already sent may continue. Changes affect future episodes; production in progress keeps its original choices.",
      ja: "です。画面を切り替えると再生は停止しますが、送信済みの生成は続く場合があります。変更は今後の制作に適用され、制作中の番組は開始時の設定を使います。",
      "zh-CN":
        "，切页会停止播放，已发出的生成仍会继续。修改只影响后续制作，正在制作的一集使用开始时的选择。",
    },
  停止等待: {
    en: "Stop waiting",
    ja: "待機を停止",
    "zh-CN": "停止等待",
  },
  "正在准备声线试听…": {
    en: "Preparing voice preview…",
    ja: "声の試聴を準備しています…",
    "zh-CN": "正在准备声线试听…",
  },
  "{0} · {1}试听": {
    en: "{0} · {1} preview",
    ja: "{0}・{1}の試聴",
    "zh-CN": "{0} · {1}试听",
  },
  试听失败: {
    en: "Preview failed",
    ja: "試聴に失敗しました",
    "zh-CN": "试听失败",
  },
  "正在准备试听，进度可以在消息中查看。": {
    en: "Preparing your preview. Check Messages for progress.",
    ja: "試聴を準備しています。進捗は「メッセージ」で確認できます。",
    "zh-CN": "正在准备试听，进度可以在消息中查看。",
  },
  "{0} · 声线试听": {
    en: "{0} · Voice preview",
    ja: "{0}・声の試聴",
    "zh-CN": "{0} · 声线试听",
  },
  "底乐还没有生成，请先生成底乐。": {
    en: "No music has been generated yet. Generate some first.",
    ja: "BGMはまだありません。先に生成してください。",
    "zh-CN": "底乐还没有生成，请先生成底乐。",
  },
  底乐试听: {
    en: "Music preview",
    ja: "BGMの試聴",
    "zh-CN": "底乐试听",
  },
  "这条底乐正在生成，可在消息中查看。": {
    en: "This music is being generated. Check Messages for progress.",
    ja: "このBGMは生成中です。「メッセージ」で確認できます。",
    "zh-CN": "这条底乐正在生成，可在消息中查看。",
  },
  "底乐正在生成，完成后可再次试听。": {
    en: "Music is being generated. You can preview it when it's ready.",
    ja: "BGMを生成しています。完了後に試聴できます。",
    "zh-CN": "底乐正在生成，完成后可再次试听。",
  },
  正在处理: {
    en: "Working",
    ja: "処理中",
    "zh-CN": "正在处理",
  },
  可播放: {
    en: "Ready to play",
    ja: "再生可能",
    "zh-CN": "可播放",
  },
  已准备并请求下载: {
    en: "Ready · download requested",
    ja: "準備完了・ダウンロードを要求済み",
    "zh-CN": "已准备并请求下载",
  },
  "已完成，可再次试听": {
    en: "Ready · preview again anytime",
    ja: "完了・再び試聴できます",
    "zh-CN": "已完成，可再次试听",
  },
  "未完成，点击查看": {
    en: "Unfinished · view details",
    ja: "未完了・詳細を見る",
    "zh-CN": "未完成，点击查看",
  },
  "制作未完成，请重试。": {
    en: "Production unfinished. Please retry.",
    ja: "制作が完了していません。再試行してください。",
    "zh-CN": "制作未完成，请重试。",
  },
  "愿望与已完成阶段保留。重试沿用本期原输入，使用当前模型配置。": {
    en: "Your wish and completed stages are saved. Retry uses the original input and current model settings.",
    ja: "希望と完了済みの段階は保持されています。再試行では元の入力と現在のモデル設定を使います。",
    "zh-CN": "愿望与已完成阶段保留。重试沿用本期原输入，使用当前模型配置。",
  },
  重试本期: {
    en: "Retry episode",
    ja: "この番組を再試行",
    "zh-CN": "重试本期",
  },
  查看频道: {
    en: "View channel",
    ja: "チャンネルを見る",
    "zh-CN": "查看频道",
  },
  "开始制作后，进度和结果会出现在这里。": {
    en: "Progress and results will appear here once you start.",
    ja: "制作を始めると、進捗と結果がここに表示されます。",
    "zh-CN": "开始制作后，进度和结果会出现在这里。",
  },
  "本页 Key 已启用": {
    en: "Key enabled for this page",
    ja: "このページでキーを有効化済み",
    "zh-CN": "本页 Key 已启用",
  },
  "尚未填写 Key": {
    en: "No key entered",
    ja: "キーが未入力です",
    "zh-CN": "尚未填写 Key",
  },
  "Key 已在本页启用。可以回到收听开始制作；刷新后需要重新填写。": {
    en: "Key enabled for this page. You can start listening; enter it again after refreshing.",
    ja: "このページでキーを有効にしました。制作を開始できます。再読み込み後は再入力が必要です。",
    "zh-CN": "Key 已在本页启用。可以回到收听开始制作；刷新后需要重新填写。",
  },
  "本页 Key 已清除。已提交的任务仍可能继续，后续新请求需要重新填写 Key。": {
    en: "Key cleared. Submitted tasks may continue; new requests need a key.",
    ja: "キーを消去しました。送信済みのタスクは続く場合があります。新しいリクエストにはキーが必要です。",
    "zh-CN":
      "本页 Key 已清除。已提交的任务仍可能继续，后续新请求需要重新填写 Key。",
  },
  "已导入 {0} 个频道、{1} 条记录。已有频道和模型设置保留。": {
    en: "Channels imported: {0}; records: {1}. Existing channels and model settings are unchanged.",
    ja: "{0}チャンネル・{1}件の記録を読み込みました。既存のチャンネルとモデル設定は保持されています。",
    "zh-CN": "已导入 {0} 个频道、{1} 条记录。已有频道和模型设置保留。",
  },
  "备份无法读取，已有频道仍保留。": {
    en: "Cannot read this backup. Existing channels are still safe.",
    ja: "バックアップを読み込めません。既存のチャンネルは保持されています。",
    "zh-CN": "备份无法读取，已有频道仍保留。",
  },
  "设置已保存，新制作与试听会使用新配置。": {
    en: "Settings saved. New episodes and previews will use them.",
    ja: "設定を保存しました。次の制作と試聴から適用されます。",
    "zh-CN": "设置已保存，新制作与试听会使用新配置。",
  },
  "已恢复模型默认值，当前页的 Key 不变。": {
    en: "Default models restored. Your page key is unchanged.",
    ja: "既定のモデルに戻しました。このページのキーは変わりません。",
    "zh-CN": "已恢复模型默认值，当前页的 Key 不变。",
  },
  导出电台备份: {
    en: "Export radio backup",
    ja: "ラジオのバックアップを書き出す",
    "zh-CN": "导出电台备份",
  },
  "备份导出失败，请重试。": {
    en: "Backup export failed. Please try again.",
    ja: "バックアップの書き出しに失敗しました。再試行してください。",
    "zh-CN": "备份导出失败，请重试。",
  },
  "备份已下载，包含频道、台本、设置与音频。": {
    en: "Backup download requested: channels, scripts, settings and audio included.",
    ja: "バックアップのダウンロードを要求しました。チャンネル・台本・設定・音声を含みます。",
    "zh-CN": "备份已下载，包含频道、台本、设置与音频。",
  },
  "暂时无法更新任务状态。输入与已有节目已保留，正在尝试重新连接。": {
    en: "Cannot update tasks right now. Your input and saved episodes are safe. Reconnecting…",
    ja: "現在タスクの状態を更新できません。入力と保存済みの番組は保持されています。再接続中です…",
    "zh-CN": "暂时无法更新任务状态。输入与已有节目已保留，正在尝试重新连接。",
  },
  "服务已重启，底乐任务状态未知。可再次试听本地结果。": {
    en: "Music task status is unknown after a restart. Try the saved local result again.",
    ja: "再起動後のBGMタスクの状態は不明です。保存済みの音声を再度お試しください。",
    "zh-CN": "服务已重启，底乐任务状态未知。可再次试听本地结果。",
  },
  "频道输入格式不正确。": {
    en: "Invalid channel input.",
    ja: "チャンネルの入力形式が正しくありません。",
    "zh-CN": "频道输入格式不正确。",
  },
  "未知的频道选项。": {
    en: "Unknown channel option.",
    ja: "不明なチャンネルの選択肢です。",
    "zh-CN": "未知的频道选项。",
  },
  "收听愿望请控制在 1200 字以内。": {
    en: "Keep your listening wish within 1,200 characters.",
    ja: "聞きたい内容は1,200文字以内で入力してください。",
    "zh-CN": "收听愿望请控制在 1200 字以内。",
  },
  未命名频道: {
    en: "Untitled channel",
    ja: "名前のないチャンネル",
    "zh-CN": "未命名频道",
  },
  "两位主持请选择不同声线。": {
    en: "Choose a different voice for each host.",
    ja: "二人のホストには異なる声を選んでください。",
    "zh-CN": "两位主持请选择不同声线。",
  },
  "本页已启用你的 API Key。Key 仅在内存中，刷新或关闭页面后需要重新填写。": {
    en: "Your API key is enabled in memory for this page. Refreshing or closing clears it.",
    ja: "このページのメモリ内でAPIキーが有効です。再読み込みや終了時に消去されます。",
    "zh-CN":
      "本页已启用你的 API Key。Key 仅在内存中，刷新或关闭页面后需要重新填写。",
  },
  "请填写自己的 Google AI Studio API Key。Key 只发往 Google，不进入本地存储、备份或公共仓库。":
    {
      en: "Enter your own Google AI Studio API key. It goes only to Google, never to storage, backups or the public repository.",
      ja: "自分のGoogle AI Studio APIキーを入力してください。キーはGoogleにのみ送信され、ストレージ・バックアップ・公開リポジトリには保存されません。",
      "zh-CN":
        "请填写自己的 Google AI Studio API Key。Key 只发往 Google，不进入本地存储、备份或公共仓库。",
    },
  "模型设置保存在当前浏览器；Key 不保存。不同访问者各自使用自己的 Key、额度和节目库。":
    {
      en: "Model settings are saved in this browser; keys are not. Each visitor has their own key, quota and library.",
      ja: "モデル設定はブラウザに保存されますが、キーは保存されません。キー・利用枠・番組ライブラリは利用者ごとに独立しています。",
      "zh-CN":
        "模型设置保存在当前浏览器；Key 不保存。不同访问者各自使用自己的 Key、额度和节目库。",
    },
  "下一次制作使用新设置；进行中的任务沿用开始时的配置。": {
    en: "New settings apply to new tasks; current tasks keep their starting settings.",
    ja: "新しい設定は次のタスクに適用されます。進行中のタスクは開始時の設定を使います。",
    "zh-CN": "下一次制作使用新设置；进行中的任务沿用开始时的配置。",
  },
  "频道不存在。": {
    en: "Channel not found.",
    ja: "チャンネルが見つかりません。",
    "zh-CN": "频道不存在。",
  },
  "节目不存在。": {
    en: "Episode not found.",
    ja: "番組が見つかりません。",
    "zh-CN": "节目不存在。",
  },
  "页面已关闭或刷新，制作没有继续。台本与已完成阶段已保留，可填写 Key 后重试。":
    {
      en: "The page was closed or refreshed, so production stopped. Your script and completed stages remain; enter a key to retry.",
      ja: "ページが閉じられたか再読み込みされたため、制作が停止しました。台本と完了済みの段階は残っています。キーを入力して再試行できます。",
      "zh-CN":
        "页面已关闭或刷新，制作没有继续。台本与已完成阶段已保留，可填写 Key 后重试。",
    },
  "有一段台词未能完整配音，已保留台本与已完成音频。": {
    en: "A voice segment is incomplete. The script and completed audio are saved.",
    ja: "一部の台詞の音声が不完全です。台本と完成済みの音声は保持されています。",
    "zh-CN": "有一段台词未能完整配音，已保留台本与已完成音频。",
  },
  "底乐未能生成，本期保留纯人声。可在声音设置重试底乐。": {
    en: "Music generation failed; this episode has voice only. Retry music in Voice & music.",
    ja: "BGMの生成に失敗したため、今回は声のみです。「声とBGM」で再試行できます。",
    "zh-CN": "底乐未能生成，本期保留纯人声。可在声音设置重试底乐。",
  },
  "节目已不存在。": {
    en: "This episode no longer exists.",
    ja: "この番組はもう存在しません。",
    "zh-CN": "节目已不存在。",
  },
  "本期未完成，可重试。": {
    en: "Episode unfinished. You can retry.",
    ja: "番組は未完成です。再試行できます。",
    "zh-CN": "本期未完成，可重试。",
  },
  本期制作未完成: {
    en: "Episode unfinished",
    ja: "番組が未完成です",
    "zh-CN": "本期制作未完成",
  },
  "请求编号无效。": {
    en: "Invalid request ID.",
    ja: "リクエストIDが無効です。",
    "zh-CN": "请求编号无效。",
  },
  "这个频道已有节目正在制作。": {
    en: "This channel already has an episode in production.",
    ja: "このチャンネルではすでに制作中の番組があります。",
    "zh-CN": "这个频道已有节目正在制作。",
  },
  "本页最多同时制作两集，请稍后再试。": {
    en: "This page can make at most two episodes at once. Please wait.",
    ja: "このページで同時に制作できる番組は2つまでです。しばらくお待ちください。",
    "zh-CN": "本页最多同时制作两集，请稍后再试。",
  },
  "频道偏好已在另一页更新，请重新载入后再制作。": {
    en: "Channel preferences changed in another tab. Reload them before producing.",
    ja: "別のタブで好みが更新されました。読み直してから制作してください。",
    "zh-CN": "频道偏好已在另一页更新，请重新载入后再制作。",
  },
  "本期愿望请控制在 600 字以内。": {
    en: "Keep this episode's wish within 600 characters.",
    ja: "今回の希望は600文字以内で入力してください。",
    "zh-CN": "本期愿望请控制在 600 字以内。",
  },
  "重试记录不存在。": {
    en: "Retry record not found.",
    ja: "再試行する記録が見つかりません。",
    "zh-CN": "重试记录不存在。",
  },
  "制作未完成，已有阶段保留。": {
    en: "Production unfinished. Completed stages are saved.",
    ja: "制作は未完了です。完了済みの段階は保持されています。",
    "zh-CN": "制作未完成，已有阶段保留。",
  },
  "这个频道还有节目正在制作，完成后可以删除。": {
    en: "This channel still has an episode in production. Delete it after production finishes.",
    ja: "このチャンネルには制作中の番組があります。完了後に削除できます。",
    "zh-CN": "这个频道还有节目正在制作，完成后可以删除。",
  },
  "这集节目不存在。": {
    en: "This episode was not found.",
    ja: "この番組が見つかりません。",
    "zh-CN": "这集节目不存在。",
  },
  "音频正在准备下载，请等准备完成后再删除。": {
    en: "Audio is being prepared for download. Wait before deleting.",
    ja: "ダウンロード用の音声を準備中です。完了後に削除してください。",
    "zh-CN": "音频正在准备下载，请等准备完成后再删除。",
  },
  "声线或语言无效。": {
    en: "Invalid voice or language.",
    ja: "声または言語が無効です。",
    "zh-CN": "声线或语言无效。",
  },
  "成片音频不存在。": {
    en: "Finished audio not found.",
    ja: "完成音声が見つかりません。",
    "zh-CN": "成片音频不存在。",
  },
  "备份超过 500MB，请分批下载成片或移除不再需要的节目。": {
    en: "Backup exceeds 500 MB. Download episodes separately or remove unneeded ones.",
    ja: "バックアップが500MBを超えています。音声を個別にダウンロードするか、不要な番組を整理してください。",
    "zh-CN": "备份超过 500MB，请分批下载成片或移除不再需要的节目。",
  },
  "备份不能超过 500MB。": {
    en: "Backups must be 500 MB or smaller.",
    ja: "バックアップは500MB以下にしてください。",
    "zh-CN": "备份不能超过 500MB。",
  },
  "解压后的备份过大。": {
    en: "The uncompressed backup is too large.",
    ja: "展開後のバックアップが大きすぎます。",
    "zh-CN": "解压后的备份过大。",
  },
  "备份中缺少节目清单。": {
    en: "The backup is missing its episode manifest.",
    ja: "バックアップに番組一覧がありません。",
    "zh-CN": "备份中缺少节目清单。",
  },
  "节目清单格式无效。": {
    en: "Invalid episode manifest.",
    ja: "番組一覧の形式が正しくありません。",
    "zh-CN": "节目清单格式无效。",
  },
  导入的频道: {
    en: "Imported channel",
    ja: "読み込んだチャンネル",
    "zh-CN": "导入的频道",
  },
  "备份含无效的节目编号。": {
    en: "The backup contains an invalid episode ID.",
    ja: "バックアップに無効な番組IDが含まれています。",
    "zh-CN": "备份含无效的节目编号。",
  },
  "备份缺少成片音频，未导入任何频道。": {
    en: "Finished audio is missing. No channels were imported.",
    ja: "完成音声が不足しています。チャンネルは読み込まれていません。",
    "zh-CN": "备份缺少成片音频，未导入任何频道。",
  },
  历史频道: {
    en: "Legacy channel",
    ja: "旧版のチャンネル",
    "zh-CN": "历史频道",
  },
  "旧版本机音频读取失败，原节目仍在 data 中，可稍后重试迁移。": {
    en: "Cannot read legacy local audio. Original files remain in data; retry migration later.",
    ja: "旧版の音声を読み込めません。元のファイルはdataに残っています。後で移行を再試行してください。",
    "zh-CN": "旧版本机音频读取失败，原节目仍在 data 中，可稍后重试迁移。",
  },
  导入的来信: {
    en: "Imported letter",
    ja: "読み込んだお便り",
    "zh-CN": "导入的来信",
  },
  "导入了未完成记录。原台本如有保留，可重新制作。": {
    en: "An unfinished record was imported. You can make it again using any saved script.",
    ja: "未完成の記録を読み込みました。台本が残っていれば、それを使って再制作できます。",
    "zh-CN": "导入了未完成记录。原台本如有保留，可重新制作。",
  },
  "已清理本浏览器的声线试听缓存，成片仍保留。": {
    en: "Voice preview cache cleared in this browser. Finished episodes are unchanged.",
    ja: "このブラウザの声の試聴キャッシュを消去しました。完成した番組は保持されています。",
    "zh-CN": "已清理本浏览器的声线试听缓存，成片仍保留。",
  },
  "请先选择一种底乐风格。": {
    en: "Choose a music style first.",
    ja: "先にBGMのスタイルを選んでください。",
    "zh-CN": "请先选择一种底乐风格。",
  },
  "这个浏览器还没有这条底乐，请先生成。": {
    en: "This browser has no saved music for this style. Generate it first.",
    ja: "このブラウザには、このスタイルのBGMがありません。先に生成してください。",
    "zh-CN": "这个浏览器还没有这条底乐，请先生成。",
  },
  日语来信电台: {
    en: "Japanese Letter Radio",
    ja: "日本語お便りラジオ",
    "zh-CN": "日语来信电台",
  },
  英语来信电台: {
    en: "English Letter Radio",
    ja: "英語お便りラジオ",
    "zh-CN": "英语来信电台",
  },
  "不支持的操作。": {
    en: "Unsupported operation.",
    ja: "対応していない操作です。",
    "zh-CN": "不支持的操作。",
  },
  "这个频道刚刚在另一页保存过，当前输入仍保留。": {
    en: "This channel was just saved in another tab. Your input is still here.",
    ja: "別のタブでチャンネルが保存されました。現在の入力は保持されています。",
    "zh-CN": "这个频道刚刚在另一页保存过，当前输入仍保留。",
  },
  "当前版本不支持这个操作。": {
    en: "This version does not support that operation.",
    ja: "このバージョンでは、この操作に対応していません。",
    "zh-CN": "当前版本不支持这个操作。",
  },
  "操作未完成，请重试。": {
    en: "The operation did not finish. Please retry.",
    ja: "操作が完了しませんでした。再試行してください。",
    "zh-CN": "操作未完成，请重试。",
  },
  "Key 可以访问所选文本模型；未运行生成请求，语音和底乐能力需分别使用时确认。":
    {
      en: "Your key can access the selected text model. No generation was run; voice and music access must be checked separately.",
      ja: "選択したテキストモデルにアクセスできました。生成は行っていません。音声とBGMへのアクセスは、それぞれの利用時に確認してください。",
      "zh-CN":
        "Key 可以访问所选文本模型；未运行生成请求，语音和底乐能力需分别使用时确认。",
    },
  "模型 ID 格式无效，请使用 AI Studio 支持的模型名称。": {
    en: "Invalid model ID. Enter an AI Studio model name.",
    ja: "モデルIDの形式が無効です。AI Studioで使えるモデル名を入力してください。",
    "zh-CN": "模型 ID 格式无效，请使用 AI Studio 支持的模型名称。",
  },
  "Key 格式无效，请复制完整 Key，勿包含空格、换行或网址。": {
    en: "Invalid key format. Copy the full key without spaces, line breaks or a URL.",
    ja: "キーの形式が無効です。空白・改行・URLを含めず、キー全体をコピーしてください。",
    "zh-CN": "Key 格式无效，请复制完整 Key，勿包含空格、换行或网址。",
  },
  "请先到设置填写自己的 Google AI Studio API Key。": {
    en: "Enter your Google AI Studio API key in Settings first.",
    ja: "先に設定でGoogle AI Studio APIキーを入力してください。",
    "zh-CN": "请先到设置填写自己的 Google AI Studio API Key。",
  },
  "不允许的 Google API 地址。": {
    en: "This Google API address is not allowed.",
    ja: "許可されていないGoogle APIアドレスです。",
    "zh-CN": "不允许的 Google API 地址。",
  },
  "模型不支持此请求，或输入格式不合要求。请检查模型能力。": {
    en: "The model does not support this request, or the input format is invalid. Check model capabilities.",
    ja: "モデルがこのリクエストに対応していないか、入力形式が正しくありません。モデルの機能を確認してください。",
    "zh-CN": "模型不支持此请求，或输入格式不合要求。请检查模型能力。",
  },
  "API Key 无效，请重新填写。": {
    en: "Invalid API key. Please enter it again.",
    ja: "APIキーが無効です。再入力してください。",
    "zh-CN": "API Key 无效，请重新填写。",
  },
  "请检查 Key 权限、地区、API 限制和计费设置。": {
    en: "Check key permissions, region, API restrictions and billing settings.",
    ja: "キーの権限・地域・API制限・課金設定を確認してください。",
    "zh-CN": "请检查 Key 权限、地区、API 限制和计费设置。",
  },
  "模型不存在或当前账户不可用，请检查设置。": {
    en: "Model not found or unavailable to this account. Check Settings.",
    ja: "モデルが存在しないか、このアカウントでは使用できません。設定を確認してください。",
    "zh-CN": "模型不存在或当前账户不可用，请检查设置。",
  },
  "配额或速率受限，请稍后重试。": {
    en: "Quota or rate limit reached. Please retry later.",
    ja: "利用枠またはレート制限に達しました。後で再試行してください。",
    "zh-CN": "配额或速率受限，请稍后重试。",
  },
  "服务暂时不可用，请稍后重试。": {
    en: "Service temporarily unavailable. Please retry later.",
    ja: "サービスを一時的に利用できません。後で再試行してください。",
    "zh-CN": "服务暂时不可用，请稍后重试。",
  },
  "模型结果过大，请缩短节目时长。": {
    en: "The model response is too large. Try a shorter episode.",
    ja: "モデルの出力が大きすぎます。番組の長さを短くしてください。",
    "zh-CN": "模型结果过大，请缩短节目时长。",
  },
  "Google 请求已超时或停止。已有台本和成片仍保留，可在消息中重试。": {
    en: "Google request timed out or stopped. Saved scripts and audio remain; retry in Messages.",
    ja: "Googleへのリクエストがタイムアウトしたか停止しました。保存済みの台本と音声は残っています。「メッセージ」で再試行できます。",
    "zh-CN": "Google 请求已超时或停止。已有台本和成片仍保留，可在消息中重试。",
  },
  "无法读取 Google 响应，请检查网络、浏览器限制或代理后重试。": {
    en: "Cannot read Google's response. Check your connection, browser restrictions or proxy.",
    ja: "Googleの応答を読み取れません。ネットワーク・ブラウザの制限・プロキシを確認してください。",
    "zh-CN": "无法读取 Google 响应，请检查网络、浏览器限制或代理后重试。",
  },
  "Google 请求失败": {
    en: "Google request failed",
    ja: "Googleへのリクエストに失敗しました",
    "zh-CN": "Google 请求失败",
  },
  模型结果过大: {
    en: "Model response too large",
    ja: "モデルの出力が大きすぎます",
    "zh-CN": "模型结果过大",
  },
  "Google 请求未完成，请检查网络后重试。": {
    en: "Google request incomplete. Check the connection and retry.",
    ja: "Googleへのリクエストが完了しませんでした。接続を確認して再試行してください。",
    "zh-CN": "Google 请求未完成，请检查网络后重试。",
  },
  "模型没有返回完整内容，本期未进入配音。": {
    en: "The model returned incomplete content. Voice generation has not started.",
    ja: "モデルの内容が不完全でした。音声生成は開始していません。",
    "zh-CN": "模型没有返回完整内容，本期未进入配音。",
  },
  "模型没有返回可用内容，本期未进入配音。": {
    en: "The model returned no usable content. Voice generation has not started.",
    ja: "モデルから使用可能な内容が返りませんでした。音声生成は開始していません。",
    "zh-CN": "模型没有返回可用内容，本期未进入配音。",
  },
  参考来源: {
    en: "Reference source",
    ja: "参考資料",
    "zh-CN": "参考来源",
  },
  "模型没有返回可播放的音频，已保留台本。": {
    en: "The model returned no playable audio. The script is saved.",
    ja: "再生できる音声が返りませんでした。台本は保持されています。",
    "zh-CN": "模型没有返回可播放的音频，已保留台本。",
  },
  "音乐模型没有返回音频，旧底乐仍保留。": {
    en: "The music model returned no audio. Previous music is unchanged.",
    ja: "音楽モデルから音声が返りませんでした。前のBGMは保持されています。",
    "zh-CN": "音乐模型没有返回音频，旧底乐仍保留。",
  },
  "音频文件不完整。": {
    en: "The audio file is incomplete.",
    ja: "音声ファイルが不完全です。",
    "zh-CN": "音频文件不完整。",
  },
  "当前浏览器不支持音频解码，请使用较新的 Chrome、Edge、Firefox 或 Safari。": {
    en: "This browser cannot decode audio. Use a recent Chrome, Edge, Firefox or Safari.",
    ja: "このブラウザでは音声をデコードできません。新しいChrome・Edge・Firefox・Safariを使用してください。",
    "zh-CN":
      "当前浏览器不支持音频解码，请使用较新的 Chrome、Edge、Firefox 或 Safari。",
  },
  "浏览器未能解码音频，台本与已有音频仍保留。": {
    en: "Audio decoding failed. Your script and saved audio remain.",
    ja: "音声のデコードに失敗しました。台本と保存済みの音声は保持されています。",
    "zh-CN": "浏览器未能解码音频，台本与已有音频仍保留。",
  },
  "语音 PCM 长度无效，台本已保留。": {
    en: "Invalid PCM audio length. The script is saved.",
    ja: "PCM音声の長さが無効です。台本は保持されています。",
    "zh-CN": "语音 PCM 长度无效，台本已保留。",
  },
  "生成音频超过 20 分钟，请缩短时长。": {
    en: "Generated audio exceeds 20 minutes. Choose a shorter episode.",
    ja: "生成音声が20分を超えました。番組の長さを短くしてください。",
    "zh-CN": "生成音频超过 20 分钟，请缩短时长。",
  },
  "MP3 编码超时，请重试，原音频仍保留。": {
    en: "MP3 encoding timed out. Try again; the original audio is safe.",
    ja: "MP3の変換がタイムアウトしました。元の音声は残っています。再試行してください。",
    "zh-CN": "MP3 编码超时，请重试，原音频仍保留。",
  },
  "MP3 编码未完成，原音频仍保留。": {
    en: "MP3 encoding did not finish. The original audio is safe.",
    ja: "MP3への変換が完了しませんでした。元の音声は保持されています。",
    "zh-CN": "MP3 编码未完成，原音频仍保留。",
  },
  "MP3 编码器加载或运行失败，请刷新页面后重试。原音频仍保留。": {
    en: "The MP3 encoder could not load or run. Refresh this page and try again. The original audio is safe.",
    ja: "MP3エンコーダーを読み込めないか、実行できませんでした。ページを再読み込みして再試行してください。元の音声は保持されています。",
    "zh-CN": "MP3 编码器加载或运行失败，请刷新页面后重试。原音频仍保留。",
  },
  "无法启动 MP3 编码，请确认浏览器允许本站脚本运行。": {
    en: "Cannot start MP3 encoding. Check that this browser allows site scripts.",
    ja: "MP3への変換を開始できません。このサイトのスクリプトが許可されているか確認してください。",
    "zh-CN": "无法启动 MP3 编码，请确认浏览器允许本站脚本运行。",
  },
  "浏览器未提供 IndexedDB，无法安全保存成片。请关闭受限模式或换一个浏览器。": {
    en: "IndexedDB is unavailable, so episodes cannot be saved safely. Leave restricted mode or try another browser.",
    ja: "IndexedDBが利用できないため、音声を安全に保存できません。制限モードを解除するか、別のブラウザをお試しください。",
    "zh-CN":
      "浏览器未提供 IndexedDB，无法安全保存成片。请关闭受限模式或换一个浏览器。",
  },
  "无法打开浏览器节目库，请检查存储权限。": {
    en: "Cannot open the browser library. Check storage permissions.",
    ja: "ブラウザのライブラリを開けません。ストレージの権限を確認してください。",
    "zh-CN": "无法打开浏览器节目库，请检查存储权限。",
  },
  "节目库读取失败，请检查浏览器存储权限。": {
    en: "Cannot read the library. Check browser storage permissions.",
    ja: "ライブラリを読み込めません。ブラウザのストレージ権限を確認してください。",
    "zh-CN": "节目库读取失败，请检查浏览器存储权限。",
  },
  "节目库读取失败。": {
    en: "Cannot read the library.",
    ja: "ライブラリを読み込めません。",
    "zh-CN": "节目库读取失败。",
  },
  "浏览器未能保存结果，可能存储空间不足。原有成片仍保留，请先导出备份。": {
    en: "Cannot save the result, possibly due to storage limits. Previous episodes remain; export a backup first.",
    ja: "保存できません。ストレージの空きが不足している可能性があります。以前の音声は残っています。先にバックアップを書き出してください。",
    "zh-CN":
      "浏览器未能保存结果，可能存储空间不足。原有成片仍保留，请先导出备份。",
  },
  "Zephyr · 明亮女声": {
    en: "Zephyr · Bright · feminine",
    ja: "Zephyr · 明るい・女性的",
    "zh-CN": "Zephyr · 明亮女声",
  },
  "Puck · 活泼男声": {
    en: "Puck · Upbeat · masculine",
    ja: "Puck · 快活・男性的",
    "zh-CN": "Puck · 活泼男声",
  },
  "Charon · 知性男声": {
    en: "Charon · Informative · masculine",
    ja: "Charon · 知的・男性的",
    "zh-CN": "Charon · 知性男声",
  },
  "Kore · 坚定女声": {
    en: "Kore · Firm · feminine",
    ja: "Kore · しっかり・女性的",
    "zh-CN": "Kore · 坚定女声",
  },
  "Fenrir · 兴奋男声": {
    en: "Fenrir · Excitable · masculine",
    ja: "Fenrir · 生き生き・男性的",
    "zh-CN": "Fenrir · 兴奋男声",
  },
  "Leda · 年轻女声": {
    en: "Leda · Youthful · feminine",
    ja: "Leda · 若々しい・女性的",
    "zh-CN": "Leda · 年轻女声",
  },
  "Orus · 坚定男声": {
    en: "Orus · Firm · masculine",
    ja: "Orus · しっかり・男性的",
    "zh-CN": "Orus · 坚定男声",
  },
  "Aoede · 轻快女声": {
    en: "Aoede · Breezy · feminine",
    ja: "Aoede · 軽やか・女性的",
    "zh-CN": "Aoede · 轻快女声",
  },
  "Callirrhoe · 随和女声": {
    en: "Callirrhoe · Easygoing · feminine",
    ja: "Callirrhoe · 気さく・女性的",
    "zh-CN": "Callirrhoe · 随和女声",
  },
  "Autonoe · 明亮女声": {
    en: "Autonoe · Bright · feminine",
    ja: "Autonoe · 明るい・女性的",
    "zh-CN": "Autonoe · 明亮女声",
  },
  "Enceladus · 气声男声": {
    en: "Enceladus · Breathy · masculine",
    ja: "Enceladus · 息を含む・男性的",
    "zh-CN": "Enceladus · 气声男声",
  },
  "Iapetus · 清晰男声": {
    en: "Iapetus · Clear · masculine",
    ja: "Iapetus · 明瞭・男性的",
    "zh-CN": "Iapetus · 清晰男声",
  },
  "Umbriel · 随和男声": {
    en: "Umbriel · Easygoing · masculine",
    ja: "Umbriel · 気さく・男性的",
    "zh-CN": "Umbriel · 随和男声",
  },
  "Algieba · 顺滑男声": {
    en: "Algieba · Smooth · masculine",
    ja: "Algieba · 滑らか・男性的",
    "zh-CN": "Algieba · 顺滑男声",
  },
  "Despina · 顺滑女声": {
    en: "Despina · Smooth · feminine",
    ja: "Despina · 滑らか・女性的",
    "zh-CN": "Despina · 顺滑女声",
  },
  "Erinome · 清晰女声": {
    en: "Erinome · Clear · feminine",
    ja: "Erinome · 明瞭・女性的",
    "zh-CN": "Erinome · 清晰女声",
  },
  "Algenib · 沙哑男声": {
    en: "Algenib · Gravelly · masculine",
    ja: "Algenib · ハスキー・男性的",
    "zh-CN": "Algenib · 沙哑男声",
  },
  "Rasalgethi · 知性男声": {
    en: "Rasalgethi · Informative · masculine",
    ja: "Rasalgethi · 知的・男性的",
    "zh-CN": "Rasalgethi · 知性男声",
  },
  "Laomedeia · 活泼女声": {
    en: "Laomedeia · Upbeat · feminine",
    ja: "Laomedeia · 快活・女性的",
    "zh-CN": "Laomedeia · 活泼女声",
  },
  "Achernar · 柔软女声": {
    en: "Achernar · Soft · feminine",
    ja: "Achernar · 柔らかい・女性的",
    "zh-CN": "Achernar · 柔软女声",
  },
  "Alnilam · 坚定男声": {
    en: "Alnilam · Firm · masculine",
    ja: "Alnilam · しっかり・男性的",
    "zh-CN": "Alnilam · 坚定男声",
  },
  "Schedar · 平稳男声": {
    en: "Schedar · Even · masculine",
    ja: "Schedar · 落ち着いた・男性的",
    "zh-CN": "Schedar · 平稳男声",
  },
  "Gacrux · 成熟女声": {
    en: "Gacrux · Mature · feminine",
    ja: "Gacrux · 大人らしい・女性的",
    "zh-CN": "Gacrux · 成熟女声",
  },
  "Pulcherrima · 直率女声": {
    en: "Pulcherrima · Forward · feminine",
    ja: "Pulcherrima · 率直・女性的",
    "zh-CN": "Pulcherrima · 直率女声",
  },
  "Achird · 亲切男声": {
    en: "Achird · Friendly · masculine",
    ja: "Achird · 親しみやすい・男性的",
    "zh-CN": "Achird · 亲切男声",
  },
  "Zubenelgenubi · 随意男声": {
    en: "Zubenelgenubi · Casual · masculine",
    ja: "Zubenelgenubi · カジュアル・男性的",
    "zh-CN": "Zubenelgenubi · 随意男声",
  },
  "Vindemiatrix · 温柔女声": {
    en: "Vindemiatrix · Gentle · feminine",
    ja: "Vindemiatrix · 優しい・女性的",
    "zh-CN": "Vindemiatrix · 温柔女声",
  },
  "Sadachbia · 生动男声": {
    en: "Sadachbia · Lively · masculine",
    ja: "Sadachbia · 表情豊か・男性的",
    "zh-CN": "Sadachbia · 生动男声",
  },
  "Sadaltager · 博学男声": {
    en: "Sadaltager · Knowledgeable · masculine",
    ja: "Sadaltager · 博識・男性的",
    "zh-CN": "Sadaltager · 博学男声",
  },
  "Sulafat · 温暖女声": {
    en: "Sulafat · Warm · feminine",
    ja: "Sulafat · 温かい・女性的",
    "zh-CN": "Sulafat · 温暖女声",
  },
  无底乐: {
    en: "No background music",
    ja: "BGMなし",
    "zh-CN": "无底乐",
  },
  "专注 Lo-fi": {
    en: "Focus Lo-fi",
    ja: "集中Lo-fi",
    "zh-CN": "专注 Lo-fi",
  },
  安静氛围: {
    en: "Quiet ambient",
    ja: "静かなアンビエント",
    "zh-CN": "安静氛围",
  },
  轻爵士: {
    en: "Light jazz",
    ja: "軽やかなジャズ",
    "zh-CN": "轻爵士",
  },
  夜间驾车: {
    en: "Night drive",
    ja: "夜のドライブ",
    "zh-CN": "夜间驾车",
  },
  晨光原声: {
    en: "Morning acoustic",
    ja: "朝のアコースティック",
    "zh-CN": "晨光原声",
  },
  雨窗阅读: {
    en: "Rainy window",
    ja: "雨の窓辺",
    "zh-CN": "雨窗阅读",
  },
  星际图书馆: {
    en: "Cosmic library",
    ja: "宇宙の図書館",
    "zh-CN": "星际图书馆",
  },
  趣味实验室: {
    en: "Playful lab",
    ja: "遊び心のあるラボ",
    "zh-CN": "趣味实验室",
  },
  纪实沉稳: {
    en: "Documentary",
    ja: "ドキュメンタリー",
    "zh-CN": "纪实沉稳",
  },
  短约3分钟: {
    en: "About 3 minutes",
    ja: "約3分",
    "zh-CN": "短约3分钟",
  },
  短约5分钟: {
    en: "About 5 minutes",
    ja: "約5分",
    "zh-CN": "短约5分钟",
  },
  标准约10分钟: {
    en: "About 10 minutes",
    ja: "約10分",
    "zh-CN": "标准约10分钟",
  },
  长约15分钟: {
    en: "About 15 minutes",
    ja: "約15分",
    "zh-CN": "长约15分钟",
  },
  "DIYFM — 来信语言电台": {
    en: "DIYFM — Letter Radio",
    ja: "DIYFM — お便りラジオ",
    "zh-CN": "DIYFM — 来信语言电台",
  },
  消息: {
    en: "Messages",
    ja: "メッセージ",
    "zh-CN": "消息",
  },
  关闭: {
    en: "Close",
    ja: "閉じる",
    "zh-CN": "关闭",
  },
  "关闭或看过不会取消合成，也不会删除成片。试听命中缓存时不会记一条新消息。": {
    en: "Closing or reading messages does not cancel production or delete audio. Cached previews do not create another message.",
    ja: "閉じたり既読にしても、制作のキャンセルや音声の削除は行いません。キャッシュ済みの試聴では新しいメッセージを作りません。",
    "zh-CN":
      "关闭或看过不会取消合成，也不会删除成片。试听命中缓存时不会记一条新消息。",
  },
  "听一封来信，走进另一种语言。": {
    en: "A letter to another language.",
    ja: "お便りで出会う、もうひとつの言葉。",
    "zh-CN": "听一封来信，走进另一种语言。",
  },
  主导航: {
    en: "Main navigation",
    ja: "メインナビゲーション",
    "zh-CN": "主导航",
  },
  收听: {
    en: "Listen",
    ja: "聴く",
    "zh-CN": "收听",
  },
  设置: {
    en: "Settings",
    ja: "設定",
    "zh-CN": "设置",
  },
  节目: {
    en: "Channels",
    ja: "チャンネル",
    "zh-CN": "节目",
  },
  "＋ 新建频道": {
    en: "＋ New series",
    ja: "＋ 新しい番組",
    "zh-CN": "＋ 开设栏目",
  },
  "英语 · 日语": {
    en: "English · Japanese",
    ja: "英語・日本語",
    "zh-CN": "英语 · 日语",
  },
  "一点日常，一点意外。": {
    en: "Everyday life. A little unexpected.",
    ja: "いつもの日常に、小さな驚き。",
    "zh-CN": "一点日常，一点意外。",
  },
  "自己的 Key，自己的电台": {
    en: "Your key. Your radio.",
    ja: "自分のキーで、自分のラジオ。",
    "zh-CN": "自己的 Key，自己的电台",
  },
  导出备份: {
    en: "Export backup",
    ja: "バックアップを書き出す",
    "zh-CN": "导出备份",
  },
  导入备份: {
    en: "Import backup",
    ja: "バックアップを読み込む",
    "zh-CN": "导入备份",
  },
  清理试听缓存: {
    en: "Clear preview cache",
    ja: "試聴キャッシュを消去",
    "zh-CN": "清理试听缓存",
  },
  恢复模型默认: {
    en: "Restore default models",
    ja: "モデルを既定に戻す",
    "zh-CN": "恢复模型默认",
  },
  保存模型设置: {
    en: "Save model settings",
    ja: "モデル設定を保存",
    "zh-CN": "保存模型设置",
  },
  "每位测试者使用自己的 Key 和额度。本站不会提供或收集共享 Key。": {
    en: "Each visitor uses their own key and quota. This site does not provide or collect a shared key.",
    ja: "利用者それぞれが自分のキーと利用枠を使います。サイトで共有キーを提供・収集することはありません。",
    "zh-CN": "每位测试者使用自己的 Key 和额度。本站不会提供或收集共享 Key。",
  },
  "你的 API Key": {
    en: "Your API key",
    ja: "自分のAPIキー",
    "zh-CN": "你的 API Key",
  },
  "从 Google AI Studio 复制，仅本页内存中使用": {
    en: "Copy from Google AI Studio · memory only",
    ja: "Google AI Studioからコピー・メモリ内のみ",
    "zh-CN": "从 Google AI Studio 复制，仅本页内存中使用",
  },
  "在本页启用 Key": {
    en: "Enable key for this page",
    ja: "このページでキーを有効化",
    "zh-CN": "在本页启用 Key",
  },
  "检查 Key": {
    en: "Check key",
    ja: "キーを確認",
    "zh-CN": "检查 Key",
  },
  "清除本页 Key": {
    en: "Clear page key",
    ja: "このページのキーを消去",
    "zh-CN": "清除本页 Key",
  },
  "Key 不写入浏览器存储、备份、地址栏或仓库。只通过 HTTPS 请求头发给 Google；不要在不信任的网页或浏览器扩展环境中使用 Key。刷新、关闭或离开页面后会清除。":
    {
      en: "Keys never enter browser storage, backups, URLs or the repository. They are sent only to Google in HTTPS headers. Use a trusted page and browser environment. Refreshing, closing or leaving clears the page key.",
      ja: "キーはブラウザのストレージ・バックアップ・URL・リポジトリに保存されません。HTTPSのヘッダーでGoogleにのみ送信します。信頼できるページとブラウザ環境で使用してください。再読み込み・終了・ページ移動時に消去されます。",
      "zh-CN":
        "Key 不写入浏览器存储、备份、地址栏或仓库。只通过 HTTPS 请求头发给 Google；不要在不信任的网页或浏览器扩展环境中使用 Key。刷新、关闭或离开页面后会清除。",
    },
  "获取 API Key": {
    en: "Get an API key",
    ja: "APIキーを取得",
    "zh-CN": "获取 API Key",
  },
  "保护 Key": {
    en: "Protect your key",
    ja: "キーの保護について",
    "zh-CN": "保护 Key",
  },
  费用与额度: {
    en: "Pricing & quotas",
    ja: "料金と利用枠",
    "zh-CN": "费用与额度",
  },
  "“检查 Key”只读取所选文本模型的信息，不生成内容。制作、首次试听和底乐生成可能计费；清除 Key 后，已发出的任务仍使用其开始时的 Key 直至完成或失败。":
    {
      en: "Check key only reads metadata for your text model; it does not generate content. Production, first previews and music generation may incur charges. After clearing the key, submitted tasks keep their starting key until they finish or fail.",
      ja: "キーの確認ではテキストモデルの情報のみを読み取り、生成は行いません。制作・初回試聴・BGM生成には料金が発生する場合があります。キーを消去しても、送信済みのタスクは完了または失敗まで開始時のキーを使います。",
      "zh-CN":
        "“检查 Key”只读取所选文本模型的信息，不生成内容。制作、首次试听和底乐生成可能计费；清除 Key 后，已发出的任务仍使用其开始时的 Key 直至完成或失败。",
    },
  "频道、台本、成片和底乐只保存在当前浏览器。清除站点数据会移除这些内容，请及时导出备份。制作时请保持本页打开，切换应用内页面不影响制作；刷新或关闭网页会中断制作。":
    {
      en: "Channels, scripts, audio and music are saved only in this browser. Clearing site data removes them, so export backups. Keep this webpage open during production; switching app views is fine, but refreshing or closing interrupts it.",
      ja: "チャンネル・台本・音声・BGMはこのブラウザにのみ保存されます。サイトデータの消去で失われるため、バックアップを書き出してください。制作中はページを開いたままにしてください。アプリ内の画面は切り替えられますが、再読み込みや終了で制作は中断されます。",
      "zh-CN":
        "频道、台本、成片和底乐只保存在当前浏览器。清除站点数据会移除这些内容，请及时导出备份。制作时请保持本页打开，切换应用内页面不影响制作；刷新或关闭网页会中断制作。",
    },
  节目编排: {
    en: "Editorial planning",
    ja: "番組の構成",
    "zh-CN": "节目编排",
  },
  "理解愿望、按需搜索、创作和审稿。": {
    en: "Understands your wish, searches when needed, writes and reviews.",
    ja: "希望を理解し、必要に応じて検索・創作・レビューを行います。",
    "zh-CN": "理解愿望、按需搜索、创作和审稿。",
  },
  "文本模型 ID": {
    en: "Text model ID",
    ja: "テキストモデルID",
    "zh-CN": "文本模型 ID",
  },
  "Google 模型目录": {
    en: "Google model catalog",
    ja: "Googleのモデル一覧",
    "zh-CN": "Google 模型目录",
  },
  双人语音: {
    en: "Two-host speech",
    ja: "二人の音声",
    "zh-CN": "双人语音",
  },
  "两位主持的自然对谈，声线在频道内选择。": {
    en: "Natural conversation between two hosts. Choose voices in your channel.",
    ja: "二人の自然な会話。声はチャンネルで選べます。",
    "zh-CN": "两位主持的自然对谈，声线在频道内选择。",
  },
  "TTS 模型 ID": {
    en: "TTS model ID",
    ja: "TTSモデルID",
    "zh-CN": "TTS 模型 ID",
  },
  "自定义关键词或场景": { en: "Custom mood or scene", ja: "気分・シーンを指定", "zh-CN": "自定义关键词或场景" },
  "底乐关键词或场景": { en: "Music mood or scene", ja: "BGMの気分・シーン", "zh-CN": "底乐关键词或场景" },
  "生成底乐": { en: "Generate music", ja: "BGMを生成", "zh-CN": "生成底乐" },
  "正在整理底乐关键词": { en: "Shaping the music direction", ja: "BGMのイメージを整理しています", "zh-CN": "正在整理底乐关键词" },
  "例如：悲伤、心碎、情侣争吵后的夜晚；或史诗般的宏大": {
    en: "For example: sadness, heartbreak, a night after an argument; or epic grandeur",
    ja: "例：悲しみ、失恋、恋人とのけんかの後の夜。または壮大な叙事詩の雰囲気",
    "zh-CN": "例如：悲伤、心碎、情侣争吵后的夜晚；或史诗般的宏大",
  },
  "几个关键词或一句场景描述即可。会先自动整理为器乐提示词，再生成底乐；首次需要文本与音乐两次模型调用。": {
    en: "A few keywords or one scene description are enough. They are shaped into an instrumental prompt before music is generated; the first generation uses both text and music models.",
    ja: "キーワード数個か短い場面説明だけで大丈夫です。器楽BGMの指示に整理してから生成するため、初回はテキストと音楽の両モデルを呼び出します。",
    "zh-CN": "几个关键词或一句场景描述即可。会先自动整理为器乐提示词，再生成底乐；首次需要文本与音乐两次模型调用。",
  },
  "底乐关键词格式无效。": { en: "Invalid music keywords.", ja: "BGMキーワードの形式が無効です。", "zh-CN": "底乐关键词格式无效。" },
  "底乐关键词或场景描述请控制在 240 字以内。": { en: "Keep the music keywords or scene description within 240 characters.", ja: "BGMのキーワード・場面説明は240文字以内にしてください。", "zh-CN": "底乐关键词或场景描述请控制在 240 字以内。" },
  "请填写底乐关键词或场景描述。": { en: "Enter music keywords or a scene description.", ja: "BGMのキーワードか場面説明を入力してください。", "zh-CN": "请填写底乐关键词或场景描述。" },
  "本页最多同时生成两条底乐，请等待完成。": { en: "Up to two music generations can run at once. Wait for one to finish.", ja: "同時に生成できるBGMは2件までです。完了をお待ちください。", "zh-CN": "本页最多同时生成两条底乐，请等待完成。" },
  "文本模型预设": { en: "Text model preset", ja: "テキストモデルのプリセット", "zh-CN": "文本模型预设" },
  "语音模型预设": { en: "Speech model preset", ja: "音声モデルのプリセット", "zh-CN": "语音模型预设" },
  "音乐模型预设": { en: "Music model preset", ja: "音楽モデルのプリセット", "zh-CN": "音乐模型预设" },
  "自定义模型": { en: "Custom model", ja: "カスタムモデル", "zh-CN": "自定义模型" },
  "可选择模型预设，也可直接输入自定义 ID。预设依据官方目录，实际可用性取决于账户、地区与计费；Preview 可能变更或停用。": {
    en: "Choose a model preset or enter a custom ID. Presets follow the official catalog; availability depends on your account, region and billing. Preview models may change or retire.",
    ja: "プリセットを選ぶか、モデルIDを直接入力できます。プリセットは公式一覧に基づきますが、利用可否はアカウント・地域・課金に依存します。Previewは変更・廃止される場合があります。",
    "zh-CN": "可选择模型预设，也可直接输入自定义 ID。预设依据官方目录，实际可用性取决于账户、地区与计费；Preview 可能变更或停用。",
  },
  "请选择支持语音输出的 TTS 模型，例如 gemini-3.8-flash-tts；普通文本模型不能代替 TTS。": {
    en: "Choose a TTS model with speech output, such as gemini-3.8-flash-tts; a text model cannot replace TTS.",
    ja: "gemini-3.8-flash-ttsなど、音声出力に対応するTTSモデルを選んでください。通常のテキストモデルはTTSの代わりにはなりません。",
    "zh-CN": "请选择支持语音输出的 TTS 模型，例如 gemini-3.8-flash-tts；普通文本模型不能代替 TTS。",
  },
  语音生成文档: {
    en: "Speech generation docs",
    ja: "音声生成のドキュメント",
    "zh-CN": "语音生成文档",
  },
  "默认 Lyria 3 Clip，生成短器乐并在本机循环混音。": {
    en: "Lyria 3 Clip makes short instrumental music, looped and mixed locally.",
    ja: "Lyria 3 Clipで短いインストゥルメンタルを生成し、ブラウザ内でループ・ミックスします。",
    "zh-CN": "默认 Lyria 3 Clip，生成短器乐并在本机循环混音。",
  },
  "音乐模型 ID": {
    en: "Music model ID",
    ja: "音楽モデルID",
    "zh-CN": "音乐模型 ID",
  },
  "AI Studio 版本使用 Gemini API 的 Interactions 音乐接口；旧 Vertex Lyria 2 不适用于此处。无底乐时可在频道选择“无底乐”。":
    {
      en: "AI Studio uses the Gemini Interactions music API. Legacy Vertex Lyria 2 is not supported here. Choose No background music in your channel to skip music.",
      ja: "AI Studio版ではGemini Interactionsの音楽APIを使います。旧Vertex Lyria 2には対応していません。音楽が不要ならチャンネルで「BGMなし」を選んでください。",
      "zh-CN":
        "AI Studio 版本使用 Gemini API 的 Interactions 音乐接口；旧 Vertex Lyria 2 不适用于此处。无底乐时可在频道选择“无底乐”。",
    },
  音乐生成文档: {
    en: "Music generation docs",
    ja: "音楽生成のドキュメント",
    "zh-CN": "音乐生成文档",
  },
  播放器: {
    en: "Player",
    ja: "プレーヤー",
    "zh-CN": "播放器",
  },
  播放速度: {
    en: "Playback speed",
    ja: "再生速度",
    "zh-CN": "播放速度",
  },
  知道了: {
    en: "Dismiss",
    ja: "閉じる",
    "zh-CN": "知道了",
  },
  界面语言: {
    en: "Interface language",
    ja: "表示言語",
    "zh-CN": "界面语言",
  },
  "界面语言与收听语言分别设置。切换不会清除 Key、停止播放或更改已有节目。": {
    en: "Interface and listening languages are separate. Switching keeps your key, playback and saved episodes.",
    ja: "表示言語と聞く言語は別々に設定できます。切り替えても、キー・再生状態・保存済みの番組は保持されます。",
    "zh-CN":
      "界面语言与收听语言分别设置。切换不会清除 Key、停止播放或更改已有节目。",
  },
  "Google 请求失败（HTTP {0}）。{1}": {
    en: "Google request failed (HTTP {0}). {1}",
    ja: "Googleへのリクエストに失敗しました（HTTP {0}）。{1}",
    "zh-CN": "Google 请求失败（HTTP {0}）。{1}",
  },
  "节目编排返回无效格式，未进入配音，可在消息中重试。": {
    en: "Editorial output is invalid. Speech has not started; retry in Messages.",
    ja: "番組構成の出力形式が無効です。音声生成は開始していません。「メッセージ」で再試行できます。",
    "zh-CN": "节目编排返回无效格式，未进入配音，可在消息中重试。",
  },
  "本期策划不完整，可重试。": {
    en: "Episode planning is incomplete. Please retry.",
    ja: "番組の構成が不完全です。再試行してください。",
    "zh-CN": "本期策划不完整，可重试。",
  },
  "重点表达不完整，可重试。": {
    en: "Featured expressions are incomplete. Please retry.",
    ja: "注目表現が不完全です。再試行してください。",
    "zh-CN": "重点表达不完整，可重试。",
  },
  "本期需要事实依据，但搜索没有返回可追溯来源，未进入配音。": {
    en: "This episode needs evidence, but search returned no traceable sources. Speech has not started.",
    ja: "今回の内容には根拠が必要ですが、検索から確認可能な出典が得られませんでした。音声生成は開始していません。",
    "zh-CN": "本期需要事实依据，但搜索没有返回可追溯来源，未进入配音。",
  },
  "本期内容检查未通过，策划和草稿已保留，尚未配音。": {
    en: "Content review did not pass. The plan and draft are saved; speech has not started.",
    ja: "内容の確認を通過しませんでした。構成案と下書きは保存され、音声生成はまだ行っていません。",
    "zh-CN": "本期内容检查未通过，策划和草稿已保留，尚未配音。",
  },
  "LETTERS, JUST FOR YOUR EARS": {
    en: "LETTERS, JUST FOR YOUR EARS",
    ja: "耳で楽しむお便り",
    "zh-CN": "只为倾听的来信",
  },
  "YOUR OWN FREQUENCY": {
    en: "YOUR OWN FREQUENCY",
    ja: "あなたのチャンネル",
    "zh-CN": "属于你的频率",
  },
  "Google AI Studio API Key": {
    en: "Google AI Studio API Key",
    ja: "Google AI Studio APIキー",
    "zh-CN": "Google AI Studio API Key",
  },
};
