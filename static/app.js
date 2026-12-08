"use strict";
const musicInput = (...args) => globalThis.DIYFM_MUSIC.musicInput(...args);
const musicInputKey = (...args) => globalThis.DIYFM_MUSIC.musicInputKey(...args);
const i18n = globalThis.DIYFM_I18N;
const tr = (key, values) => (i18n ? i18n.t(key, values) : key);
const trText = (parts, ...values) =>
  i18n
    ? i18n.msg(parts, ...values)
    : parts.reduce((s, p, i) => s + p + (values[i] ?? ""), "");
const trHTML = (parts, ...values) =>
  i18n
    ? i18n.html(parts, ...values)
    : parts.reduce((s, p, i) => s + p + (values[i] ?? ""), "");
const localizedLabels = (labels) =>
  new Proxy(labels, { get: (target, key) => tr(target[key]) });
const runtime = globalThis.DIYFM;
const fmFetch = (path, config) =>
  runtime ? runtime.fetch(path, config) : fetch(path, config);
const $ = (id) => document.getElementById(id);
const escapeHtml = (v) =>
  String(v ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const PHASE = localizedLabels({
  plan: "正在理解愿望、策划来信",
  research: "正在搜索和核对背景",
  script: "正在写双人台本",
  review: "正在检查故事与语言",
  voice: "正在合成双人语音",
  music: "正在准备底乐",
  music_prompt: "正在整理底乐关键词",
  mix: "正在混音",
  interrupted: "制作已中断",
});
const LANG = localizedLabels({ en: "英语", ja: "日语" });
const LEVEL = localizedLabels({
  beginner: "入门",
  basic: "基础",
  advanced: "进阶",
});
const SERIES_THEMES = [
  {
    id: "daily",
    label: "生活趣事",
    text: "想听日常生活里有点离谱的小事，轻松好笑，但不要幼稚。",
  },
  {
    id: "love",
    label: "恋爱与友情",
    text: "想听朋友相处和感情里的小误会，温暖一点，不要说教。",
  },
  {
    id: "work",
    label: "职场见闻",
    text: "想听同事之间的尴尬小事，有幽默感，不要职场成功学。",
  },
  {
    id: "random",
    label: "随机",
    text: "帮我选一个意想不到但容易听懂的生活来信话题。每一期换新故事，不要重复近期选题。",
  },
  { id: "custom", label: "自定义", text: "" },
];
const themeById = (id) => SERIES_THEMES.find((t) => t.id === id);
const themeLabel = (show) =>
  tr(themeById(show?.theme_id)?.label || "栏目主题");
function icon(name) {
  const paths = {
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
    letter:
      '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3 6 9 7 9-7"/>',
    heart:
      '<path d="M20 5c-3-3-6-1-8 1-2-2-5-4-8-1-4 4 1 10 8 15 7-5 12-11 8-15Z"/>',
    case: '<rect x="3" y="7" width="18" height="14" rx="3"/><path d="M8 7V4h8v3M3 12c6 4 12 4 18 0M12 12v4"/>',
    spark:
      '<path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5ZM20 2v4M18 4h4"/>',
    trash: '<path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7"/>',
    headphones:
      '<path d="M4 14v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="12" width="5" height="9" rx="2"/><rect x="16" y="12" width="5" height="9" rx="2"/>',
  };
  return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.letter}</svg>`;
}
function readLocal(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem("diyfm:" + key)) ?? fallback;
  } catch (_) {
    return fallback;
  }
}
function writeLocal(key, value) {
  try {
    if (value === null) localStorage.removeItem("diyfm:" + key);
    else localStorage.setItem("diyfm:" + key, JSON.stringify(value));
  } catch (_) {
    /* Server-saved results remain available. */
  }
}
const state = {
  shows: [],
  presets: null,
  current: null,
  view: "studio",
  tab: "listen",
  settings: null,
  notice: null,
  conflict: null,
  submitting: false,
  saving: false,
  polling: false,
  inbox: false,
  inboxTask: null,
  signature: "",
  tasks: readLocal("tasks", []),
  transcripts: new Map(),
  opened: new Set(),
  settingsDirty: false,
  deleting: new Set(),
  libraryVersion: 0,
  creating: false,
  phoneLibrary: true,
  sampleHome: false,
  libraryQuery: "",
  featuredLanguage: "en",
  featured: new Map(),
  featuredLoading: new Map(),
  featuredErrors: new Map(),
  readers: new Map(),
  playbackMode:
    readLocal("playback-mode", "channel") === "single" ? "single" : "channel",
};
state.tasks = state.tasks.map((t) =>
  t.status === "generating" && t.kind !== "bgm"
    ? {
        ...t,
        status: "unknown",
        error:
          t.kind === "voice"
            ? tr("页面曾刷新，试听等待已结束。再次试听会优先使用本浏览器缓存。")
            : tr("页面曾刷新，请重新确认下载结果，已有作品仍保留。"),
      }
    : { ...t, pending: false },
);
const nativeClient = globalThis.DIYFM_NATIVE;
const audio = nativeClient
  ? nativeClient.createAudio($("shared-audio"), {
      translate: tr,
      onTrack: (id, title) => {
        playback.episodeId = id;
        if (!id) $("player").hidden = true;
        $("player-title").textContent = title;
        updatePlayButtons();
      },
    })
  : $("shared-audio");
const playback = { token: 0, url: "", episodeId: null, waiting: false };
const voiceCache = new Map(),
  voiceInflight = new Map(),
  voiceEpoch = new Map(),
  voiceForce = new Set(),
  bgmCache = new Map();
const isPhone = () => window.matchMedia("(max-width:720px)").matches;
const currentShow = () => state.shows.find((s) => s.id === state.current);
const generating = (s) =>
  (s?.episodes || []).find((e) => e.status === "generating");
const durationLabel = (n) =>
  trText`${Math.floor(n / 60)}分${String(Math.round(n) % 60).padStart(2, "0")}秒`;
const formatDate = (s) => {
  const d = new Date(s);
  return Number.isNaN(d.getTime())
    ? ""
    : d.toLocaleString(i18n?.locale() || "en", {
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
      });
};
const options = (items, selected) =>
  items
    .map(
      (i) =>
        `<option value="${escapeHtml(i.id)}" ${i.id === selected ? "selected" : ""}>${escapeHtml(tr(i.label))}</option>`,
    )
    .join("");
function uid() {
  return crypto.randomUUID
    ? crypto.randomUUID()
    : `req_${Date.now()}_${Math.random().toString(36).slice(2)}`;
}
async function api(path, config = {}) {
  const controller = new AbortController(),
    timeout = setTimeout(() => controller.abort(), 25000);
  try {
    const r = await fmFetch(path, { ...config, signal: controller.signal });
    const body = await r.json();
    if (!r.ok) {
      const e = new Error(body.message || trText`请求失败（${r.status}）`);
      e.status = r.status;
      e.show = body.show;
      throw e;
    }
    return body;
  } catch (e) {
    if (e.name === "AbortError")
      throw new Error(
        tr("连接等待超时。输入已保留，可在消息中查看任务后重试。"),
      );
    throw e;
  } finally {
    clearTimeout(timeout);
  }
}
const jsonRequest = (method, body) => ({
  method,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body),
});
function notice(message, tone = "error") {
  state.notice = { message, tone };
  renderStatus();
}
function replaceShow(show) {
  state.libraryVersion++;
  const i = state.shows.findIndex((s) => s.id === show.id);
  if (i < 0) state.shows.unshift(show);
  else state.shows[i] = show;
  reconcilePlayback();
  nativeClient?.prune();
  renderSidebar();
  renderStatus();
}
function draftKey() {
  return state.current || "new";
}
function resolveThemeText(themeId, customText) {
  const theme = themeById(themeId);
  if (!theme) return "";
  if (theme.id === "custom") return (customText || "").trim();
  return tr(theme.text);
}
function formValues() {
  if (!$("wish-form")) return loadDraft(currentShow());
  const draft = loadDraft(currentShow());
  const themeId =
    document.querySelector?.("[name='series-theme']:checked")?.value ||
    draft.theme_id ||
    currentShow()?.theme_id ||
    "";
  const customText =
    $("custom-theme")?.value ?? draft.custom_theme ?? "";
  const wish = resolveThemeText(themeId, customText) || draft.wish || "";
  return {
    title: $("channel-title")?.value.trim() || currentShow()?.title || "",
    language: $("language")?.value || "en",
    difficulty: $("difficulty")?.value || "basic",
    theme_id: themeId,
    wish,
    description: wish,
    length: $("length")?.value || "SHORT",
    host_voice: $("host")?.value || currentShow()?.host_voice || "Kore",
    guest_voice: $("guest")?.value || currentShow()?.guest_voice || "Puck",
    music_style:
      $("music")?.value || currentShow()?.music_style || "morning_acoustic",
    music_keywords: $("music-keywords")?.value ?? currentShow()?.music_keywords ?? "",
    revision: Number($("wish-form")?.dataset.revision || 0),
    custom_theme: customText,
  };
}
function captureDraft() {
  if (!$("wish-form")) return;
  const values = formValues();
  writeLocal("draft:" + draftKey(), {
    ...values,
    ...($("channel-title") ? { title: $("channel-title").value } : {}),
  });
}
function loadDraft(show) {
  return {
    language: show?.language || "en",
    difficulty: show?.difficulty || "basic",
    wish: show?.wish || "",
    description: show?.description || show?.wish || "",
    theme_id: show?.theme_id || (show?.wish ? "custom" : ""),
    custom_theme:
      (show?.theme_id || (show?.wish ? "custom" : "")) === "custom"
        ? show?.wish || ""
        : "",
    length: show?.length || "SHORT",
    title: show?.title || "",
    revision: show?.revision || 0,
    host_voice: show?.host_voice || "Kore",
    guest_voice: show?.guest_voice || "Puck",
    music_style: show?.music_style || "morning_acoustic",
    music_keywords: show?.music_keywords || "",
    ...(readLocal("draft:" + (show?.id || "new"), null) || {}),
  };
}
function episodeOrdinal(show, episodeId) {
  const episodes = show?.episodes || [];
  const ordered = episodes.filter(ep => ep.status === "ready").sort(
    (a, b) => Date.parse(a.created_at || 0) - Date.parse(b.created_at || 0),
  );
  const index = ordered.findIndex((ep) => ep.id === episodeId);
  if (episodes.some(ep => ep.id === episodeId && ep.status === "generating"))
    return ordered.length + 1;
  return index >= 0 ? index + 1 : 0;
}
function seriesFormError(values, { retry = false } = {}) {
  if (retry) return "";
  if (!(values.title || "").trim()) return tr("请先给栏目起个名字。");
  if (!(values.theme_id || "").trim()) return tr("请先选择栏目主题。");
  if (!(values.wish || "").trim() || values.wish.trim().length < 8)
    return tr("请选择或填写栏目主题。");
  if (values.music_style === "custom") {
    try { musicInput("custom", values.music_keywords); }
    catch (e) { return tr(e.message); }
  }
  return "";
}
function themePicker(selectedId, customText) {
  return `<fieldset class="theme-picker"><legend>${escapeHtml(tr("栏目主题"))}</legend>
    <div class="topic-chips" role="radiogroup" aria-label="${escapeHtml(tr("栏目主题"))}">
      ${SERIES_THEMES.map(
        (theme) =>
          `<label class="topic-chip theme-option ${selectedId === theme.id ? "is-on" : ""}"><input type="radio" name="series-theme" value="${escapeHtml(theme.id)}" ${selectedId === theme.id ? "checked" : ""}>${icon({ daily: "letter", love: "heart", work: "case", random: "spark", custom: "spark" }[theme.id])}${escapeHtml(tr(theme.label))}</label>`,
      ).join("")}
    </div>
    <label for="custom-theme" class="wish-label custom-theme-label" ${selectedId === "custom" ? "" : "hidden"}>${escapeHtml(tr("自定义主题"))}</label>
    <textarea id="custom-theme" rows="3" maxlength="1200" ${selectedId === "custom" ? "" : "hidden"} placeholder="${escapeHtml(tr("比如：两位主持聊留学生活里的小尴尬，轻松日语。"))}">${escapeHtml(customText || "")}</textarea>
  </fieldset>`;
}
function stopPlayback() {
  ++playback.token;
  audio.onended = null;
  audio.loop = false;
  audio.pause();
  audio.removeAttribute("src");
  audio.load();
  if (playback.url) URL.revokeObjectURL(playback.url);
  playback.url = "";
  playback.episodeId = null;
  playback.waiting = false;
  $("player").hidden = true;
  updatePlayButtons();
  updateTranscriptHighlight();
  listeningUI?.paint();
}
function claimPlayback() {
  stopPlayback();
  return playback.token;
}
async function playSource(source, title, token, episodeId = null) {
  if (token !== playback.token) return;
  if (source instanceof Blob) {
    playback.url = URL.createObjectURL(source);
    source = playback.url;
  }
  const featured = [...state.featured.values()].some(ep => ep.id === episodeId);
  audio.setContext?.({
    title,
    episodeId,
    sample: featured,
    queue: episodeId
      ? featured ? [{ id: episodeId, title, url: source }] : (
          state.shows.find((s) =>
            (s.episodes || []).some((e) => e.id === episodeId),
          )?.episodes || []
        )
          .filter((e) => e.status === "ready" && e.url)
          .map((e) => ({ id: e.id, title: e.title, url: e.url }))
      : [],
  });
  audio.src = source;
  audio.playbackRate = Number($("playback-speed").value);
  playback.episodeId = episodeId;
  if (episodeId) reconcilePlayback();
  audio.onended = nativeClient ? null : () => advanceEpisode(token, episodeId);
  syncPlaybackMode();
  playback.waiting = false;
  audio.hidden = false;
  $("stop-player").textContent = tr("停止播放");
  $("player").hidden = false;
  $("player-title").textContent = title;
  try {
    const started = audio.play();
    listeningUI?.paint();
    await started;
    if (token === playback.token) updatePlayButtons();
  } catch (e) {
    if (token === playback.token)
      notice(
        nativeClient
          ? e.message
          : tr("音频已就绪，但浏览器没有播放。可在下方播放器重试。"),
      );
  }
}
function playbackModeOptions() {
  return options(
    [
      { id: "single", label: tr("单曲循环") },
      { id: "channel", label: tr("频道内连播") },
    ],
    state.playbackMode,
  );
}
function setPlaybackMode(mode) {
  if (!["single", "channel"].includes(mode)) return;
  state.playbackMode = mode;
  writeLocal("playback-mode", mode);
  syncPlaybackMode();
}
function syncPlaybackMode() {
  audio.loop = !!playback.episodeId && state.playbackMode === "single" &&
    ![...state.featured.values()].some(ep => ep.id === playback.episodeId);
  document.querySelectorAll("[data-playback-mode]").forEach((select) => {
    select.value = state.playbackMode;
    select.onchange = () => setPlaybackMode(select.value);
  });
  $("playback-mode").title = playback.episodeId
    ? tr("频道内按来信列表顺序连播，最后一集回到第一集")
    : tr("播放模式仅用于已完成的来信，试听只播放一次");
}
function reconcilePlayback() {
  if (
    playback.episodeId &&
    ![...state.featured.values()].some(ep => ep.id === playback.episodeId) &&
    !state.shows.some((s) =>
      (s.episodes || []).some(
        (ep) => ep.id === playback.episodeId && ep.status === "ready",
      ),
    )
  )
    stopPlayback();
  listeningUI?.reconcile();
  audio.reconcile?.(
    [...state.featured.values()].map(ep => ep.id).concat(state.shows.flatMap((show) =>
      (show.episodes || [])
        .filter((ep) => ep.status === "ready")
        .map((ep) => ep.id),
    )),
  );
}
async function advanceEpisode(token, episodeId) {
  // Stale media events, pauses, stops and previews must never start a playlist.
  if (
    token !== playback.token ||
    !episodeId ||
    playback.episodeId !== episodeId ||
    !audio.ended
  )
    return;
  if (state.playbackMode === "single") return; // Native media looping retains the current source.
  const show = state.shows.find((s) =>
    (s.episodes || []).some((ep) => ep.id === episodeId),
  );
  const queue = (show?.episodes || []).filter(
    (ep) => ep.status === "ready" && ep.url,
  );
  const index = queue.findIndex((ep) => ep.id === episodeId);
  if (index < 0) {
    stopPlayback();
    return;
  }
  const next = queue[(index + 1) % queue.length];
  const expanded = !!listeningUI?.isExpanded();
  const nextToken = claimPlayback();
  const started = playSource(next.url, next.title, nextToken, next.id);
  if (expanded) listeningUI?.openPlayer();
  await started;
}
function updatePlayButtons() {
  document.querySelectorAll("[data-play]").forEach((b) => {
    b.textContent =
      b.dataset.play === playback.episodeId && !audio.paused
        ? tr("暂停")
        : tr("播放");
    if (b.classList?.contains?.("episode-row-play")) {
      b.setAttribute("aria-label", b.textContent);
      b.closest?.(".episode-row")?.classList.toggle("is-playing", b.dataset.play === playback.episodeId && !audio.paused);
    }
  });
  listeningUI?.paint();
}
function readerDuration(id, data) {
  const saved = Number(data.duration_seconds) || Number(findListeningEpisode(id)?.ep.duration_seconds);
  if (Number.isFinite(saved) && saved > 0) return saved;
  const playing = id === playback.episodeId ? Number(audio.duration) : 0;
  return Number.isFinite(playing) && playing > 0 ? playing : 0;
}
function readerSentences(cues, script) {
  if (!cues.length) return `<pre>${escapeHtml(script)}</pre>`;
  return cues.map((cue, i) => `<span class="transcript-sentence" data-cue="${i}">${i === 0 || cues[i - 1].speaker !== cue.speaker ? `<strong class="speaker-label">${escapeHtml(cue.speaker)}</strong>` : ""}${escapeHtml(cue.text)}</span>`).join(" ");
}
function readerMarkup(id, data) {
  const duration = readerDuration(id, data);
  const cues = globalThis.DIYFM_TRANSCRIPT?.transcriptCues(data.script, duration, data.language, data.transcript_timing) || [];
  const following = state.readers.get(id)?.following ?? true;
  state.readers.set(id, { data, duration, cues, following });
  return `<div class="reader-tools"><span class="hint">${escapeHtml(tr("句子高亮为估算位置，可能略有偏差。"))}</span><button type="button" class="quiet" data-reader-follow="${escapeHtml(id)}">${escapeHtml(tr(following ? "正在跟随播放" : "回到当前句"))}</button></div>
    <div class="transcript-reader" tabindex="0" data-reader="${escapeHtml(id)}" aria-label="${escapeHtml(tr("台本"))}">${readerSentences(cues, data.script)}</div>`;
}
function bindReaders() {
  document.querySelectorAll("[data-reader]").forEach(reader => {
    const id = reader.dataset.reader;
    const stopFollowing = () => {
      const model = state.readers.get(id);
      if (model) model.following = false;
      document.querySelectorAll(`[data-reader-follow="${id}"]`).forEach(button => { button.textContent = tr("回到当前句"); });
    };
    reader.onwheel = stopFollowing;
    reader.ontouchmove = stopFollowing;
    reader.onpointerdown = stopFollowing;
    reader.onkeydown = e => { if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(e.key)) stopFollowing(); };
  });
  document.querySelectorAll("[data-reader-follow]").forEach(button => {
    button.onclick = () => {
      const model = state.readers.get(button.dataset.readerFollow);
      if (model) model.following = true;
      document.querySelectorAll(`[data-reader-follow="${button.dataset.readerFollow}"]`).forEach(control => { control.textContent = tr("正在跟随播放"); });
      updateTranscriptHighlight(true);
    };
  });
  updateTranscriptHighlight();
}
function updateTranscriptHighlight(force = false) {
  const helper = globalThis.DIYFM_TRANSCRIPT;
  if (!helper) return;
  document.querySelectorAll("[data-reader]").forEach(reader => {
    const model = state.readers.get(reader.dataset.reader);
    if (!model) return;
    // Old recordings can lack saved duration. Rebuild every reader copy once
    // this track's media metadata arrives, including readers opened before play.
    if (model.data && !model.duration) {
      const duration = readerDuration(reader.dataset.reader, model.data);
      if (duration) {
        model.duration = duration;
        model.cues = helper.transcriptCues(model.data.script, duration, model.data.language, model.data.transcript_timing);
      }
    }
    if (reader._diyfmCues !== model.cues) {
      reader.innerHTML = readerSentences(model.cues, model.data?.script || "");
      reader._diyfmCues = model.cues;
      reader._diyfmActiveCue = undefined;
    }
    const index = reader.dataset.reader === playback.episodeId
      ? helper.cueAt(model.cues, Number(audio.currentTime)) : -1;
    if (index !== reader._diyfmActiveCue) {
      reader.querySelectorAll(".is-current").forEach(el => { el.classList.remove("is-current"); el.removeAttribute("aria-current"); });
      reader._diyfmActiveCue = index;
      const sentence = reader.querySelector(`[data-cue="${index}"]`);
      sentence?.classList.add("is-current");
      sentence?.setAttribute("aria-current", "true");
    }
    if (index < 0 || !model.following || (audio.paused && !force)) return;
    const sentence = reader.querySelector(`[data-cue="${index}"]`);
    if (!sentence) return;
    const r = reader.getBoundingClientRect(), s = sentence.getBoundingClientRect();
    if (force || s.top < r.top || s.bottom > r.bottom)
      reader.scrollTop += s.top - r.top - reader.clientHeight / 3;
  });
}
audio.addEventListener("timeupdate", () => updateTranscriptHighlight());
audio.addEventListener("seeked", () => updateTranscriptHighlight(true));
audio.addEventListener("play", () => updateTranscriptHighlight());
audio.addEventListener("loadedmetadata", () => updateTranscriptHighlight());
audio.addEventListener("durationchange", () => updateTranscriptHighlight());

function loadFeatured(language) {
  if (state.featured.has(language)) return Promise.resolve(state.featured.get(language));
  if (state.featuredLoading.has(language)) return state.featuredLoading.get(language);
  state.featuredErrors.delete(language);
  const flight = runtime.featured(language).then(ep => {
    state.featured.set(language, ep);
    return ep;
  }).catch(() => {
    state.featuredErrors.set(language, tr("暂时无法载入样例，请重试。"));
    return null;
  }).finally(() => {
    state.featuredLoading.delete(language);
    if (!currentShow() && !state.creating && state.view === "studio" && state.featuredLanguage === language) renderHome();
  });
  state.featuredLoading.set(language, flight);
  return flight;
}
function renderHome() {
  const language = state.featuredLanguage;
  const ep = state.featured.get(language);
  const failure = state.featuredErrors.get(language);
  $("studio").innerHTML = `${isPhone() ? `<button type="button" class="linkish phone-editor-back" id="samples-back">‹ ${escapeHtml(tr("返回节目库"))}</button>` : ""}<section class="home-listen">
    <header class="radio-heading"><div><p class="eyebrow">DIYFM · LETTER RADIO</p><h1>${escapeHtml(tr("听一封来信，走进另一种语言。"))}</h1><p class="intro">${escapeHtml(tr("无需账号或 Key，先听一集。"))}</p></div></header>
    <article class="featured-episode"><div class="featured-top"><span class="station-tag">${escapeHtml(tr("先听这一集"))}</span><div class="featured-languages" role="group" aria-label="${escapeHtml(tr("收听语言"))}">${["en", "ja"].map(lang => `<button type="button" class="quiet" data-featured-language="${lang}" aria-pressed="${language === lang}">${escapeHtml(LANG[lang])}</button>`).join("")}</div></div>
    <h2>${escapeHtml(ep?.title || tr("来信语言电台"))}</h2>
    ${ep ? `<p class="featured-summary">${escapeHtml(ep.summary)}</p><p class="hint">${escapeHtml(LANG[language])} · ${escapeHtml(LEVEL[ep.difficulty])} · ${durationLabel(ep.duration_seconds)}</p>` : `<p class="hint" role="status">${escapeHtml(failure || tr("正在载入样例…"))}</p>`}
    <button type="button" class="primary" id="play-featured" ${ep ? `data-play="${ep.id}"` : ""}>${escapeHtml(tr(failure ? "重新载入样例" : "播放样例"))}</button>
    <p class="hint quality-note">${escapeHtml(tr("AI 生成的虚构来信，适合通勤、做家务时轻松练听力。偶尔可能有不自然的表达，不作为考试备考教材。"))}</p>
    ${ep ? `<details class="transcript" ${isPhone() ? "" : "open"}><summary>${escapeHtml(tr("台本"))}</summary>${readerMarkup(ep.id, ep)}</details>` : ""}</article>
    <div class="home-create"><p>${escapeHtml(tr("想听自己的主题？开设一个栏目。"))}</p><button type="button" class="quiet" id="home-create">${escapeHtml(tr("开设自己的栏目"))}</button><p class="hint">${escapeHtml(tr("制作节目需要自己的 Gemini API Key，调用可能产生费用。"))}</p></div>
    </section>`;
  if ($("samples-back")) $("samples-back").onclick = openPhoneLibrary;
  $("home-create").onclick = () => { state.creating = true; openShow(null); };
  document.querySelectorAll("[data-featured-language]").forEach(button => {
    button.onclick = () => {
      stopPlayback();
      state.featuredLanguage = button.dataset.featuredLanguage;
      renderHome();
    };
  });
  $("play-featured").onclick = async () => {
    if (ep && playback.episodeId === ep.id) {
      if (audio.paused) audio.play().catch(() => notice(tr("浏览器未能播放，可在播放器重试。")));
      else audio.pause();
      return;
    }
    const token = claimPlayback();
    $("play-featured").textContent = tr("正在载入样例…");
    const sample = await loadFeatured(language);
    if (sample && token === playback.token) await playSource(sample.url, sample.title, token, sample.id);
  };
  bindReaders();
  updatePlayButtons();
  if (!ep && !failure) loadFeatured(language);
}
$("stop-player").onclick = () => {
  const waiting = playback.waiting;
  stopPlayback();
  if (waiting)
    notice(
      tr("已停止等待。已发出的 Google 请求仍可能继续，结果可在消息中查看。"),
      "info",
    );
};
$("playback-speed").onchange = () => {
  audio.playbackRate = Number($("playback-speed").value);
};
$("playback-mode").innerHTML = playbackModeOptions();
syncPlaybackMode();
audio.addEventListener("play", updatePlayButtons);
audio.addEventListener("pause", updatePlayButtons);
audio.addEventListener("error", () => {
  if (audio.hasAttribute("src"))
    notice(tr("音频暂时无法播放，请检查文件或网络后重试。"));
});
const listeningTools = globalThis.DIYFM_LISTENING;
const findListeningEpisode = id => {
  for (const show of state.shows) { const ep = show.episodes?.find(e => e.id === id); if (ep) return { show, ep }; }
  for (const ep of state.featured.values()) if (ep.id === id) return { show: null, ep };
  return null;
};
async function listeningTranscript(id) {
  const sample = [...state.featured.values()].find(ep => ep.id === id);
  if (sample) return sample;
  if (!state.transcripts.has(id)) {
    const flight = api(`/api/episodes/${id}/transcript`).then(data => {
      // A draft has no final audio timing and must be fetched again after work
      // completes. Keep completed recordings reusable across both readers.
      if ((!data.script || data.status === "generating" || data.status === "failed" || !Number(data.duration_seconds)) && state.transcripts.get(id) === flight)
        state.transcripts.delete(id);
      return data;
    }).catch(e => {
      if (state.transcripts.get(id) === flight) state.transcripts.delete(id);
      throw e;
    });
    state.transcripts.set(id, flight);
  }
  return state.transcripts.get(id);
}
function seekListening(time) {
  const duration = Number(audio.duration);
  if (!Number.isFinite(duration) || duration <= 0) return;
  const target = Math.max(0, Math.min(duration, Number(time) || 0));
  if (audio.seek) audio.seek(target).catch(e => notice(e.message));
  else audio.currentTime = target;
  listeningUI?.paint();
}
async function playListeningEpisode(id, expand = false) {
  expand = expand || !!listeningUI?.isExpanded();
  const found = findListeningEpisode(id); if (!found || !found.ep.url) return;
  if (playback.episodeId === id) {
    if (audio.paused) audio.play().catch(e => notice(e.message));
    else if (!expand) audio.pause();
    if (expand) listeningUI?.openPlayer();
    return;
  }
  const token = claimPlayback(), started = playSource(found.ep.url, found.ep.title, token, id);
  if (expand) listeningUI?.openPlayer();
  await started;
}
const listeningUI = listeningTools?.createListeningUI({
  document, tr, h: escapeHtml, icon, audio, getPlayback: () => playback, findEpisode: findListeningEpisode,
  loadTranscript: listeningTranscript, readerMarkup, bindReaders, renderEpisodeTranscript: loadTranscript, creditMarkup: sourceCredit, onPlay: playListeningEpisode,
  onSeek: seekListening,
  onNeighbour: direction => {
    const ep = listeningTools.queueNeighbour(state.shows, playback.episodeId, direction);
    if (ep) playListeningEpisode(ep.id);
  },
  onDownload: downloadMp3, onDelete: deleteEpisode, onError: message => notice(message),
  onMode: setPlaybackMode, getMode: () => state.playbackMode,
  getSpeed: () => $("playback-speed").value,
  onSpeed: value => { $("playback-speed").value = value; audio.playbackRate = Number(value); },
});
function openKeySettings() {
  if ($("key-settings-group")) $("key-settings-group").open = true;
  $("api-key").focus?.();
}
function phonePageChrome(page) {
  document.body.dataset.phonePage = page;
  if ($("phone-header-title")) $("phone-header-title").textContent = tr({ channel: "栏目", create: "栏目设定", samples: "收听样例", library: "节目库" }[page] || "");
}
function openPhoneLibrary() {
  captureDraft();
  if (!playback.episodeId) stopPlayback();
  listeningUI?.closeDetail();
  state.creating = false; state.phoneLibrary = true; state.sampleHome = false; state.tab = "listen"; state.view = "studio"; state.notice = null;
  showView(); renderStudio(); $("studio").scrollTop = 0;
}
function paintLibraryRows() {
  const mount = $("library-channels"); if (!mount || !listeningTools) return;
  if ($("library-count")) $("library-count").textContent = String(state.shows.length);
  mount.innerHTML = listeningTools.libraryCards(state.shows, { h: escapeHtml, tr, icon, generating, query: state.libraryQuery });
  mount.querySelectorAll("[data-library-channel]").forEach(b => b.onclick = () => openShow(b.dataset.libraryChannel));
  mount.querySelectorAll("[data-library-discover]").forEach(b => b.onclick = () => setView("resources"));
}
function renderPhoneLibrary() {
  phonePageChrome("library");
  $("studio").innerHTML = `<section class="phone-library"><header class="library-heading"><div><p class="eyebrow">DIYFM · LETTER RADIO</p><h1>${escapeHtml(tr("节目库"))}</h1></div><button type="button" class="library-create icon-button" id="library-create" aria-label="${escapeHtml(tr("开设栏目"))}"><span aria-hidden="true">＋</span></button></header><label class="library-search"><span class="sr-only">${escapeHtml(tr("搜索栏目"))}</span>${icon("search")}<input type="search" id="library-search" value="${escapeHtml(state.libraryQuery)}" placeholder="${escapeHtml(tr("搜索栏目"))}" autocomplete="off"></label><div class="library-section-heading"><h2>${escapeHtml(tr("我的栏目"))}</h2><span id="library-count">${state.shows.length}</span></div><div id="library-channels"></div><button type="button" class="library-samples" id="library-samples"><span>${icon("headphones")}${escapeHtml(tr("先听一封样例来信"))}</span><span aria-hidden="true">›</span></button></section>`;
  $("library-create").onclick = () => $("new-channel").click();
  $("library-search").oninput = e => { state.libraryQuery = e.target.value; paintLibraryRows(); };
  $("library-samples").onclick = () => {
    state.current = null; state.phoneLibrary = false; state.sampleHome = true;
    phonePageChrome("samples"); renderHome();
  };
  paintLibraryRows();
}
function renderPhoneShow(show) {
  phonePageChrome("channel");
  const ready = (show.episodes || []).filter(ep => ep.status === "ready"), first = ready[0];
  $("studio").innerHTML = `<section class="phone-channel-page"><header class="phone-channel-hero">${listeningTools.artwork(show, { h: escapeHtml, icon })}<div class="phone-channel-copy"><p>${escapeHtml(LANG[show.language])} · ${escapeHtml(LEVEL[show.difficulty])}</p><h1>${escapeHtml(show.title)}</h1><span>${trText`${ready.length} 集可听`}</span></div><details class="channel-menu phone-channel-menu"><summary aria-label="${escapeHtml(tr("频道管理"))}"><span aria-hidden="true">···</span></summary><div class="channel-menu-items"><button type="button" id="make-next">${icon("spark")}${escapeHtml(tr("制作新一期"))}</button><button type="button" data-tab="compose">${escapeHtml(tr("栏目设定"))}</button><button type="button" data-tab="voice">${escapeHtml(tr("声音与底乐"))}</button><button type="button" id="share-channel" ${first ? "" : "disabled"}>${escapeHtml(tr("分享频道"))}</button><button type="button" class="danger" id="delete-channel">${escapeHtml(tr("删除频道"))}</button></div></details></header>${show.description ? `<details class="phone-channel-about"><summary>${escapeHtml(tr("栏目简介"))}</summary><p>${escapeHtml(show.description)}</p>${show.provenance ? sourceCredit(show.provenance) : ""}</details>` : show.provenance ? `<details class="phone-channel-about"><summary>${escapeHtml(tr("来源与使用条款"))}</summary>${sourceCredit(show.provenance)}</details>` : ""}${first ? `<button type="button" class="primary channel-listen" id="channel-listen">${icon("headphones")}${escapeHtml(tr("开始收听"))}</button>` : ""}<div class="phone-episode-heading"><h2>${escapeHtml(tr("全部节目"))}</h2><span>${(show.episodes || []).filter(ep => ep.status === "ready" || ep.status === "generating").length}</span></div><div id="episode-mount"></div></section>`;
  document.querySelectorAll("[data-tab]").forEach(b => b.onclick = () => changeChannelTab(b.dataset.tab));
  $("make-next").onclick = () => makeEpisode();
  $("share-channel").onclick = () => sharingUI?.share();
  $("delete-channel").onclick = () => deleteChannel();
  if ($("channel-listen")) $("channel-listen").onclick = () => playListeningEpisode(first.id, true);
  renderPhoneEpisodes(show);
}
function renderPhoneEpisodes(show) {
  const mount = $("episode-mount"); if (!mount) return;
  const eps = (show.episodes || []).filter(ep => ep.status === "ready" || ep.status === "generating");
  if (!eps.length) {
    mount.innerHTML = `<div class="library-empty"><h2>${escapeHtml(tr("还没有可播放的来信。"))}</h2><p>${escapeHtml(tr("制作完成后保存在这里，进度与未完成记录可在「消息」中查看。"))}</p><button type="button" class="quiet" id="empty-make">${escapeHtml(tr("制作新一期"))}</button></div>`;
    $("empty-make").onclick = () => makeEpisode(); return;
  }
  mount.innerHTML = eps.map(ep => `<article class="episode-row ${ep.status}"><span class="episode-row-number" aria-hidden="true">${String(episodeOrdinal(show,ep.id)).padStart(2,"0")}</span><button type="button" class="episode-row-content" data-episode-detail="${escapeHtml(ep.id)}" ${ep.status === "ready" ? "" : "disabled"}><strong>${escapeHtml(episodeTitle(ep))}</strong><span>${ep.status === "generating" ? escapeHtml(PHASE[ep.phase] || tr("正在制作")) : `${listeningTools.clockTime(ep.duration_seconds)} · ${escapeHtml(formatDate(ep.created_at))}`}</span></button>${ep.status === "ready" ? `<button type="button" class="episode-row-play" data-play="${escapeHtml(ep.id)}" aria-label="${escapeHtml(tr("播放"))}">${escapeHtml(tr("播放"))}</button>` : '<span class="spinner" aria-hidden="true"></span>'}</article>`).join("");
  mount.querySelectorAll("[data-episode-detail]").forEach(b => b.onclick = () => listeningUI.openEpisode(b.dataset.episodeDetail));
  mount.querySelectorAll("[data-play]").forEach(b => b.onclick = () => {
    if (playback.episodeId === b.dataset.play && !audio.paused) audio.pause();
    else playListeningEpisode(b.dataset.play,true);
  });
  updatePlayButtons();
}
function phoneBack() {
  if (!isPhone()) return false;
  if (listeningUI?.back()) return true;
  const sharedDialog = $("sharing-dialog");
  if (sharedDialog?.open) { sharedDialog.dispatchEvent(new Event("cancel", { cancelable: true })); return true; }
  if (state.inbox) { state.inbox = false; renderInbox(); return true; }
  if (state.view !== "studio") { setView("studio"); return true; }
  if (state.tab !== "listen" && currentShow()) { state.tab = "listen"; renderStudio(); return true; }
  if (state.creating || state.sampleHome || !state.phoneLibrary) { openPhoneLibrary(); return true; }
  return false;
}
if (listeningUI) {
  globalThis.DIYFM_NAVIGATE_BACK = phoneBack;
  $("phone-top-back").onclick = phoneBack;
  if (isPhone() && $("key-settings-group")) $("key-settings-group").open = false;
  const screen = window.matchMedia("(max-width:720px)");
  screen.addEventListener?.("change", () => {
    captureDraft(); listeningUI.closePlayer(); listeningUI.closeDetail();
    if (state.presets) renderStudio();
  });
}

function openShow(id, { saveDraft = true } = {}) {
  if (saveDraft) captureDraft();
  if (!isPhone() || !playback.episodeId) stopPlayback();
  listeningUI?.closeDetail();
  state.phoneLibrary = !id && !state.creating;
  state.sampleHome = false;
  state.current = id;
  state.tab = "listen";
  state.view = "studio";
  state.notice = null;
  state.conflict = null;
  writeLocal("current", id);
  showView();
  renderSidebar();
  renderStudio();
  $("studio").scrollTop = 0;
  if (window.matchMedia("(max-width:720px)").matches) window.scrollTo(0, 0);
}
function setView(view) {
  captureDraft();
  if (!isPhone() || !playback.episodeId) stopPlayback();
  listeningUI?.closeDetail();
  state.view = view;
  state.notice = null;
  showView();
  if (view === "settings" && !state.settingsDirty)
    loadSettings().catch((e) => notice(e.message));
  renderStatus();
  if (view === "resources") sharingUI?.enter();
}
function showView() {
  document.body.dataset.view = state.view;
  if (isPhone() && state.view !== "studio") phonePageChrome(state.view);
  else if (isPhone()) phonePageChrome(state.creating || state.tab !== "listen" ? "create" : state.sampleHome ? "samples" : state.phoneLibrary ? "library" : "channel");
  $("studio").hidden = state.view !== "studio";
  $("settings-view").hidden = state.view !== "settings";
  $("resources-view").hidden = state.view !== "resources";
  $("nav-studio").classList.toggle("is-on", state.view === "studio");
  $("nav-settings").classList.toggle("is-on", state.view === "settings");
  $("nav-resources").classList.toggle("is-on", state.view === "resources");
}
function renderSidebar() {
  document.body.classList.toggle("has-channels", state.shows.length > 0);
  $("channel-switch").innerHTML = `<option value="">${escapeHtml(tr("选择频道"))}</option>` + state.shows.map(s => `<option value="${escapeHtml(s.id)}" ${s.id === state.current ? "selected" : ""}>${escapeHtml(s.title)}</option>`).join("");
  $("channel-switch").value = state.current || "";
  $("show-list").innerHTML = state.shows.length
    ? state.shows
        .map(
          (s) =>
            `<li><button type="button" class="${s.id === state.current ? "active" : ""}" data-channel="${escapeHtml(s.id)}"><span class="station-monogram" aria-hidden="true">${s.language === "ja" ? "JP" : "EN"}</span><span class="station-caption"><strong>${escapeHtml(s.title)}</strong><small>${LANG[s.language] || tr("英语")} · ${generating(s) ? tr("制作中") : trText`${(s.episodes || []).filter((e) => e.status === "ready").length} 集可听`}</small></span></button></li>`,
        )
        .join("")
    : trHTML(['<li class="rack-empty">你的频道会保存在这里。</li>']);
  document
    .querySelectorAll("[data-channel]")
    .forEach((b) => (b.onclick = () => openShow(b.dataset.channel)));
}
function changeChannelTab(tab) {
  if (!currentShow() || !["listen", "compose", "voice"].includes(tab)) return;
  captureDraft();
  if (!isPhone() || !playback.episodeId) stopPlayback();
  state.phoneLibrary = false;
  state.tab = currentShow().setup_required && tab === "voice" ? "compose" : tab;
  renderStudio();
  $("studio").scrollTop = 0;
}
function renderStudio() {
  if (isPhone() && !state.creating && state.phoneLibrary && !state.sampleHome) { renderPhoneLibrary(); renderStatus(); return; }
  if (isPhone() && currentShow() && state.tab === "listen") { renderPhoneShow(currentShow()); renderStatus(); return; }
  if (!currentShow() && !state.creating && runtime?.featured) {
    renderHome();
    renderStatus();
    return;
  }
  const show = currentShow(),
    d = loadDraft(show),
    fresh = !show,
    setup = show?.setup_required === true;
  if (setup && state.tab === "voice") state.tab = "compose";
  $("studio").innerHTML = `
        <header class="radio-heading ${fresh ? "" : "channel-heading"}"><div>${fresh ? `<p class="eyebrow">${tr("LETTERS, JUST FOR YOUR EARS")}</p>` : ""}
        ${fresh ? `<h1 class="series-hero-title"><span class="title-line">${escapeHtml(tr("开设一个栏目，"))}</span><span class="title-line">${escapeHtml(tr("一期一期听下去。"))}</span></h1>` : `<h1>${escapeHtml(show.title)}</h1>`}
        <p class="intro" ${fresh ? "" : 'id="channel-meta"'}>${fresh ? tr("先定栏目名和主题，再选语言与难度。主题一旦定下，后面每一期都会沿用。") : `${LANG[show.language] || tr("英语")} · ${escapeHtml(themeLabel(show))} · ${trText`${(show.episodes || []).filter(e => e.status === "ready").length} 集可听`}`}</p></div>
        <img class="station-art" src="./letter-radio.svg" alt="" width="260" height="188"></header>
        ${fresh && runtime?.featured ? `<button type="button" class="linkish" id="back-home">← ${escapeHtml(tr("先听样例"))}</button>` : ""}
        ${
          fresh
            ? ""
            : `<div class="channel-toolbar ${state.tab === "listen" ? "is-library" : "is-editing"}">
                ${state.tab === "listen" ? `<button type="button" class="quiet" id="make-next">${icon("spark")}${tr("制作新一期")}</button>` : `<button type="button" class="quiet" data-tab="listen">← ${tr("返回节目")}</button>`}
                <details class="channel-menu"><summary>${tr("频道管理")} <span aria-hidden="true">···</span></summary><div class="channel-menu-items">
                <button type="button" data-tab="compose">${tr("栏目设定")}</button>
                <button type="button" data-tab="voice">${tr("声音与底乐")}</button>
                <button type="button" id="share-channel" ${(show.episodes || []).some(e => e.status === "ready") ? "" : "disabled"}>${tr("分享频道")}</button>
                <button type="button" class="danger" id="delete-channel">${icon("trash")}${tr("删除频道")}</button>
                </div></details>
              </div>
              ${state.tab === "listen" ? keyRequirement() : ""}
              ${state.tab === "listen" ? "" : trHTML`<nav class="tabs editor-tabs" aria-label="频道页面">
                  <button
                    type="button"
                    data-tab="compose"
                    class="${state.tab === "compose" ? "is-on" : ""}"
                  >
                    栏目设定</button
                  ><button
                    type="button"
                    data-tab="voice"
                    class="${state.tab === "voice" ? "is-on" : ""}"
                  >
                    声音与底乐
                  </button>
                </nav>`}`
        }
        ${show?.provenance ? `<details class="channel-source"><summary>${tr("来源与使用条款")} · ${escapeHtml(show.provenance.author)}</summary>${sourceCredit(show.provenance)}</details>` : ""}
        <div id="channel-body">${
          show && state.tab === "listen"
            ? `<section class="episode-section"><div class="section-heading"><h2>${tr("栏目里的来信")}</h2><label class="mode-control"><span>${tr("播放模式")}</span><select id="channel-playback-mode" data-playback-mode>${playbackModeOptions()}</select></label></div><div id="episode-mount"></div></section>`
            : show && state.tab === "compose" && !setup
              ? lockedSeriesSummary(show)
              : show && !setup
                ? ""
            : trHTML`
                <form
                  id="wish-form"
                  class="wish-card"
                  data-revision="${d.revision}"
                >
                  ${setup ? `<p class="hint">${escapeHtml(tr("这个导入栏目缺少制作主题。续作前请补全一次栏目设定；保存后固定，已有节目仍保留。"))}</p>` : ""}
                  ${trHTML`<label for="channel-title" class="wish-label">栏目名称</label>
                        <input id="channel-title" maxlength="80" required value="${escapeHtml(d.title || "")}" placeholder="${escapeHtml(tr("比如：周末小事电台"))}" />`}
                  ${themePicker(d.theme_id || "", d.custom_theme || "")}
                  ${keyRequirement()}
                  <div class="series-options" role="group" aria-label="${escapeHtml(tr("收听选项"))}">
                    <label for="language"
                      ><span>想听什么语言？</span
                      ><select id="language">
                        ${options(state.presets.languages, d.language)}
                      </select></label
                    >
                    <label for="difficulty"
                      ><span>收听难度</span
                      ><select id="difficulty">
                        ${options(state.presets.difficulties, d.difficulty)}
                      </select></label
                    >
                    <label for="length"
                      ><span>大约听多久</span
                      ><select id="length">
                        ${options(state.presets.lengths, d.length)}
                      </select></label
                    >
                  </div>
                  <p class="understanding" id="understanding"></p>
                  ${trHTML`<details class="first-sound" id="first-sound">
                        <summary>
                          声音与底乐 <span>首次制作前也可以选择、试听</span>
                        </summary>
                        ${voiceFields(d)}
                      </details>`}
                  <div class="wish-actions wish-actions-create">
                    <p class="hint">
                      ${tr(setup ? "保存后固定用于后续新节目，已有节目不会重新制作。保存设定不调用模型。" : "主题、语言、难度与声音一经开设就固定；点一下制作第一期。")}
                    </p>
                    <button class="primary" id="make" type="submit">
                      ${tr("开设栏目并制作第一期")}
                    </button>
                  </div>
                </form>
                ${trHTML`<div class="quiet-notes">
                      <span>${icon("letter")}固定栏目连载</span
                      ><span>${icon("headphones")}按难度编排</span
                      ><span>${icon("spark")}自动保存 · 可下载</span>
                    </div>`}
              `
        }</div>`;
  document.querySelectorAll("[data-tab]").forEach(b => b.onclick = () => changeChannelTab(b.dataset.tab));
  if ($("back-home")) $("back-home").onclick = () => { state.creating = false; openShow(null); };
  if (isPhone()) phonePageChrome("create");
  bindKeyLinks();
  if ($("make-next")) $("make-next").onclick = () => makeEpisode();
  if ($("delete-channel")) $("delete-channel").onclick = () => deleteChannel();
  if ($("share-channel")) $("share-channel").onclick = () => sharingUI?.share();
  if (state.tab === "voice" && show) {
    renderVoice(show);
    renderStatus();
    return;
  }
  if (show && state.tab === "listen") {
    syncPlaybackMode();
    renderEpisodes();
    renderStatus();
    renderConflict();
    return;
  }
  if (show && state.tab === "compose" && !setup) {
    if ($("make-locked")) $("make-locked").onclick = () => makeEpisode();
    renderStatus();
    renderConflict();
    return;
  }
  $("wish-form").onsubmit = (e) => {
    e.preventDefault();
    if (setup) saveSeriesSetup();
    else makeEpisode();
  };
  const syncThemeUI = () => {
    const selected =
      document.querySelector("[name='series-theme']:checked")?.value || "";
    document.querySelectorAll(".theme-option").forEach((el) => {
      el.classList.toggle(
        "is-on",
        el.querySelector("input")?.value === selected,
      );
    });
    const custom = selected === "custom";
    if ($("custom-theme")) $("custom-theme").hidden = !custom;
    document
      .querySelector(".custom-theme-label")
      ?.toggleAttribute("hidden", !custom);
  };
  $("wish-form").addEventListener("input", () => {
    captureDraft();
    renderUnderstanding();
  });
  $("wish-form").addEventListener("change", () => {
    syncThemeUI();
    captureDraft();
    renderUnderstanding();
  });
  syncThemeUI();
  bindVoiceControls(null);
  bindKeyLinks();
  renderUnderstanding();
  syncPlaybackMode();
  renderEpisodes();
  renderStatus();
  renderConflict();
}
function presetLabel(list, id, fallback = id) {
  const hit = (list || []).find((x) => x.id === id);
  return hit ? tr(hit.label) : fallback || id || "";
}
function lockedSeriesSummary(show) {
  return `<section class="wish-card series-locked" aria-label="${escapeHtml(tr("栏目设定"))}">
    <h2>${escapeHtml(tr("栏目设定"))}</h2>
    <p class="hint">${escapeHtml(tr("开设时已确定，后续每一期沿用，不能再改。"))}</p>
    <aside class="series-banner"><p class="station-tag">${escapeHtml(themeLabel(show))}</p><p>${escapeHtml(show.wish || show.description || "")}</p></aside>
    <dl class="locked-facts">
      <div><dt>${escapeHtml(tr("栏目名称"))}</dt><dd>${escapeHtml(show.title || "")}</dd></div>
      <div><dt>${escapeHtml(tr("想听什么语言？"))}</dt><dd>${escapeHtml(LANG[show.language] || show.language || "")}</dd></div>
      <div><dt>${escapeHtml(tr("收听难度"))}</dt><dd>${escapeHtml(LEVEL[show.difficulty] || show.difficulty || "")}</dd></div>
      <div><dt>${escapeHtml(tr("大约听多久"))}</dt><dd>${escapeHtml(presetLabel(state.presets?.lengths, show.length))}</dd></div>
    </dl>
    ${keyRequirement()}
    <div class="wish-actions">
      <p class="hint">${escapeHtml(tr("沿用栏目主题一键制作；已生成的节目保存在本浏览器。"))}</p>
      <div><button class="primary" type="button" id="make-locked">${escapeHtml(tr("制作新一期"))}</button></div>
    </div>
  </section>`;
}
function keyRequirement() {
  if (!runtime) return "";
  return `<aside class="key-requirement"><p class="hint">${escapeHtml(tr("收听样例无需 Key。制作节目需要自己的 Gemini API Key，调用可能产生费用。"))}</p>${!runtime.hasKey?.() ? `<button type="button" class="linkish" data-key-settings>${escapeHtml(tr("设置 Key"))} →</button>` : `<span class="hint">${escapeHtml(tr("本页 Key 已启用"))}</span>`}</aside>`;
}
function bindKeyLinks() {
  document.querySelectorAll("[data-key-settings]").forEach(button => {
    button.onclick = () => { setView("settings"); openKeySettings(); };
  });
}
function renderUnderstanding() {
  if (!$("understanding")) return;
  const f = formValues();
  const theme = themeById(f.theme_id);
  $("understanding").textContent = trText`${LANG[f.language]} · ${LEVEL[f.difficulty]} · ${theme ? tr(theme.label) : tr("栏目主题")} · 固定栏目连载。每一期都会沿用这个主题。`;
}
function renderStatus() {
  const job = generating(currentShow());
  let msg = state.notice;
  if (!msg)
    msg = job
      ? {
          message: trText`${PHASE[job.phase] || tr("正在制作")}。可以在应用内换页，进度与结果都在「消息」中。请保持此网页打开。`,
          tone: "busy",
        }
      : {
          message:
            state.view === "settings"
              ? tr("配置保存在本浏览器，新任务使用新配置。")
              : currentShow()
                ? tr("想听的时候，制作新一期。已有节目可以反复播放。")
                : tr("选择语言，说说想听什么，就能开始。"),
          tone: "info",
        };
  $("status-text").textContent = tr(msg.message);
  $("statusbar").dataset.tone = msg.tone;
  $("statusbar").hidden = !state.notice && !job;
  $("status-dismiss").hidden = msg.tone !== "error";
  const make = $("make");
  if (make) {
    make.disabled =
      state.submitting ||
      state.saving ||
      state.deleting.size > 0 ||
      !!job ||
      !!state.conflict;
    make.textContent = state.submitting
      ? tr("正在开始…")
      : job
        ? tr("正在制作…")
        : currentShow()?.setup_required
          ? tr("保存栏目设定")
          : currentShow()
          ? tr("制作新一期")
          : tr("开设栏目并制作第一期");
  }
  if ($("make-locked")) {
    $("make-locked").disabled =
      state.submitting ||
      state.saving ||
      state.deleting.size > 0 ||
      !!job ||
      !!state.conflict;
    $("make-locked").textContent = state.submitting
      ? tr("正在开始…")
      : job
        ? tr("正在制作…")
        : tr("制作新一期");
  }
  if ($("delete-channel")) {
    $("delete-channel").disabled =
      state.deleting.size > 0 || state.saving || state.submitting || !!job;
    $("delete-channel").title = job
      ? tr("制作完成后可以删除频道")
      : tr("删除频道及其全部来信和音频");
  }
  renderInbox();
  listeningUI?.paint();
}
function renderConflict() {
  const c = state.conflict,
    bar = $("conflict-bar");
  bar.hidden = !c;
  if (!c) return;
  bar.innerHTML = trHTML`<p>${escapeHtml(tr(c.message))}</p>
    <div class="fold-actions">
      <button type="button" class="quiet" id="reload-channel">
        重新载入已保存版本
      </button>
    </div>`;
  $("reload-channel").onclick = () => {
    writeLocal("draft:" + state.current, null);
    replaceShow(c.show);
    state.conflict = null;
    renderStudio();
  };
}
async function saveSeriesSetup() {
  const show = currentShow();
  if (!show?.setup_required || state.saving || state.submitting) return;
  captureDraft();
  const values = formValues(), gate = seriesFormError(values);
  if (gate) { notice(gate); return; }
  state.saving = true;
  renderStatus();
  try {
    const data = await api(`/api/shows/${show.id}/setup`, jsonRequest("POST", {
      ...values, description: show.description || values.description,
    }));
    replaceShow(data.show);
    writeLocal("draft:" + show.id, null);
    writeLocal("pending:" + show.id, null);
    if (state.current === show.id) {
      state.tab = "listen";
      renderStudio();
    }
    notice(tr("栏目设定已保存，可以制作新一期。"), "info");
  } catch (e) {
    if (e.status === 409 && e.show) state.conflict = { message: e.message, show: e.show };
    renderConflict();
    notice(e.message);
  } finally { state.saving = false; renderStatus(); }
}
async function makeEpisode(retryEpisodeId = "", showId = state.current) {
  const selected = state.shows.find(s => s.id === showId);
  if (!retryEpisodeId && selected?.setup_required) {
    state.current = showId;
    state.tab = "compose";
    renderStudio();
    notice(tr("这个导入栏目缺少制作主题。续作前请补全一次栏目设定；保存后固定，已有节目仍保留。"), "info");
    return;
  }

  if (runtime && !runtime.hasKey()) {
    setView("settings");
    openKeySettings();
    notice(tr("请先填写自己的 AI Studio API Key。收听愿望已保留。"), "info");
    return;
  }
  if (
    state.submitting ||
    state.saving ||
    state.deleting.size > 0 ||
    generating(state.shows.find((s) => s.id === showId)) ||
    (!retryEpisodeId && state.conflict)
  )
    return;
  captureDraft();
  const drafting = formValues();
  const existing = showId ? state.shows.find((s) => s.id === showId) : null;
  const gate = seriesFormError(
    {
      ...drafting,
      ...(existing
        ? {
            title: drafting.title || existing.title || "",
            theme_id:
              drafting.theme_id ||
              existing.theme_id ||
              (existing.wish ? "custom" : ""),
            wish: drafting.wish || existing.wish || "",
            description:
              drafting.description ||
              existing.description ||
              existing.wish ||
              "",
          }
        : {}),
    },
    { retry: !!retryEpisodeId },
  );
  if (gate) {
    notice(gate);
    return;
  }
  state.submitting = true;
  state.notice = null;
  renderStatus();
  let id = showId;
  try {
    if (!id) {
      const values = formValues(),
        data = await api("/api/shows", jsonRequest("POST", values));
      id = data.show.id;
      replaceShow(data.show);
      state.current = id;
      writeLocal("current", id);
      writeLocal("draft:new", null);
      state.tab = "listen";
      renderStudio();
    }
    let pending = readLocal("pending:" + id, null);
    if (!pending) {
      pending = {
        request_id: uid(),
        episode_wish: "",
        revision: state.shows.find((s) => s.id === id).revision,
        retry_episode_id: retryEpisodeId,
      };
      writeLocal("pending:" + id, pending);
    }
    const data = await api(
      `/api/shows/${id}/episodes`,
      jsonRequest("POST", pending),
    );
    writeLocal("pending:" + id, null);
    replaceShow(data.show);
    if (state.current === id) {
      if (!pending.retry_episode_id) state.tab = "listen";
      captureDraft();
      renderStudio();
      if (data.episode.status === "failed")
        notice(data.episode.error || tr("上次请求已结束，可再次制作。"));
    }
  } catch (e) {
    if (e.status && e.status < 500) writeLocal("pending:" + id, null);
    if (e.status === 409 && e.show && id === state.current) {
      state.conflict = { message: e.message, show: e.show };
      renderConflict();
    }
    notice(
      e.message +
        (e.status ? "" : tr(" 再次点击会复用同一个请求编号，避免重复制作。")),
    );
  } finally {
    state.submitting = false;
    renderStatus();
  }
}
function forgetLibraryRecords(showId, episodeIds, wholeChannel = false) {
  const ids = new Set(episodeIds),
    seen = readLocal("seen", {});
  state.tasks = state.tasks.filter((t) => {
    if (wholeChannel && t.showId === showId && t.kind === "bgm") {
      // Music jobs belong to the shared music library, not the deleted channel.
      t.showId = null;
      return true;
    }
    const remove =
      (wholeChannel && t.showId === showId) || ids.has(t.episodeId);
    if (remove) delete seen[t.id];
    return !remove;
  });
  for (const id of ids) {
    state.transcripts.delete(id);
    state.opened.delete(id);
    delete seen[id];
  }
  if (ids.has(state.inboxTask)) state.inboxTask = null;
  writeLocal("seen", seen);
  if (wholeChannel) {
    writeLocal("draft:" + showId, null);
    writeLocal("pending:" + showId, null);
  }
  persistTasks();
}
async function deleteChannel() {
  const s = currentShow();
  if (!s || state.deleting.size || state.submitting || state.saving) return;
  if (generating(s))
    return notice(tr("请等这个频道制作完成后再删除。"), "info");
  if (
    !confirm(
      trText`删除「${s.title}」频道及其全部来信、台本和音频？此操作无法撤销，可先在设置导出备份。`,
    )
  )
    return;
  state.deleting.add(s.id);
  renderStatus();
  try {
    await api(`/api/shows/${s.id}`, { method: "DELETE" });
    state.libraryVersion++;
    state.shows = state.shows.filter((v) => v.id !== s.id);
    if ((s.episodes || []).some((ep) => ep.id === playback.episodeId))
      stopPlayback();
    forgetLibraryRecords(
      s.id,
      (s.episodes || []).map((ep) => ep.id),
      true,
    );
    if (state.current === s.id) openShow(null, { saveDraft: false });
    else renderSidebar();
    notice(tr("频道与音频已删除。"), "ok");
  } catch (e) {
    notice(e.message);
  } finally {
    state.deleting.delete(s.id);
    renderStatus();
  }
}
async function deleteEpisode(id, showId = state.current) {
  const s = state.shows.find((v) => v.id === showId),
    ep = s?.episodes?.find((e) => e.id === id);
  if (!ep || state.deleting.size || state.submitting || state.saving) return;
  if (generating(s))
    return notice(tr("请等这个频道制作完成后再删除来信。"), "info");
  if (
    !confirm(
      trText`删除「${ep.title}」这一集及其台本和音频？频道偏好和其他来信会保留，此操作无法撤销。`,
    )
  )
    return;
  if (state.current === showId) captureDraft();
  state.deleting.add(id);
  renderEpisodes();
  renderStatus();
  try {
    const { show } = await api(`/api/shows/${showId}/episodes/${id}`, {
      method: "DELETE",
    });
    if (playback.episodeId === id) stopPlayback();
    const draft = readLocal("draft:" + showId, null);
    if (draft && draft.revision === s.revision) {
      draft.revision = show.revision;
      writeLocal("draft:" + showId, draft);
    }
    if (
      state.current === showId &&
      Number($("wish-form")?.dataset.revision) === s.revision
    )
      $("wish-form").dataset.revision = show.revision;
    replaceShow(show);
    forgetLibraryRecords(showId, [id]);
    notice(tr("这封来信与音频已删除，频道偏好已保留。"), "ok");
  } catch (e) {
    notice(e.message);
  } finally {
    state.deleting.delete(id);
    renderEpisodes();
    renderStatus();
  }
}
function episodeTitle(ep) {
  return ep.status !== "ready" && !ep.has_script ? tr(ep.title) : ep.title;
}
function sourceCredit(source) {
  return `<aside class="source-credit channel-credit"><strong>${escapeHtml(tr("创作者署名"))}: ${escapeHtml(source.author)}</strong><span>${escapeHtml(tr("使用条款"))}: ${escapeHtml(source.license)}</span>${source.source_url ? `<a href="${escapeHtml(source.source_url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(tr("查看来源"))} ↗</a>` : ""}</aside>`;
}
function renderEpisodes() {
  const mount = $("episode-mount"),
    show = currentShow();
  if (show && $("channel-meta")) {
    $("channel-meta").textContent = [
      LANG[show.language] || tr("英语"),
      themeLabel(show),
      trText`${(show.episodes || []).filter((e) => e.status === "ready").length} 集可听`,
    ].join(" · ");
  }
  if (!mount || !show) return;
  if (isPhone()) { renderPhoneEpisodes(show); return; }
  const eps = (show.episodes || []).filter(
    (ep) => ep.status === "ready" || ep.status === "generating",
  );
  if (!eps.length) {
    mount.innerHTML = trHTML([
      '<div class="empty-episodes"><span aria-hidden="true">✉</span><p>还没有可播放的来信。</p><small>制作完成后保存在这里，进度与未完成记录可在「消息」中查看。</small></div>',
    ]);
    return;
  }
  mount.innerHTML = eps
    .map(
      (ep) => `<article class="letter-episode ${ep.status}">
        <div class="episode-heading"><span class="episode-type">${icon("letter")}${trText`第 ${episodeOrdinal(show, ep.id)} 期`}${ep.status === "ready" ? "" : ` · ${tr("本期正在制作")}`}</span><div class="episode-tools"><time>${escapeHtml(formatDate(ep.created_at))}</time>${ep.status === "ready" ? `<details class="episode-menu"><summary aria-label="${tr("本集操作")}">···</summary>${trHTML`<button type="button" class="delete-control" data-delete-episode="${escapeHtml(ep.id)}" aria-label="删除这一集：${escapeHtml(episodeTitle(ep))}" ${state.deleting.size || generating(show) ? "disabled" : ""}>${icon("trash")}${state.deleting.has(ep.id) ? tr("删除中…") : tr("删除本集")}</button>`}</details>` : ""}</div></div>
        <h3>${escapeHtml(episodeTitle(ep))}</h3>
        ${ep.provenance && ep.provenance.content_id !== show.provenance?.content_id ? sourceCredit(ep.provenance) : ""}
        ${ep.interpretation ? `<p class="episode-description">${escapeHtml(ep.interpretation)}</p>` : ""}
        ${ep.input?.episode_wish ? `<p class="hint">${escapeHtml(trText`这一集的角度：${ep.input.episode_wish}`)}</p>` : ""}
        ${ep.status === "generating" ? trHTML`<p class="job-stage" role="status"><span class="spinner"></span>${escapeHtml(PHASE[ep.phase] || tr("正在制作"))}。应用内换页不会取消，请保持此网页打开。</p>` : ""}
        ${ep.status === "ready" ? trHTML`<div class="episode-actions"><button type="button" class="primary" data-play="${escapeHtml(ep.id)}">播放</button><button type="button" class="quiet" data-download="${escapeHtml(ep.id)}">下载 MP3</button><span class="hint">${ep.duration_seconds ? `${durationLabel(ep.duration_seconds)} · ` : ""}${LANG[ep.language] || tr("历史成片")}${ep.music_source === "skipped" ? tr(" · 无底乐") : ""}</span></div>` : ""}
        ${
          ep.has_script
            ? trHTML`<details
                class="transcript"
                data-transcript="${escapeHtml(ep.id)}"
                ${state.opened.has(ep.id) ? "open" : ""}
              >
                <summary>台本与本期信息</summary>
                <div
                  class="transcript-body"
                  id="transcript-${escapeHtml(ep.id)}"
                ></div>
              </details>`
            : ""
        }
        </article>`,
    )
    .join("");
  mount.querySelectorAll("[data-play]").forEach(
    (b) =>
      (b.onclick = () => {
        const ep = eps.find((e) => e.id === b.dataset.play);
        if (playback.episodeId === ep.id) {
          if (audio.paused)
            audio
              .play()
              .catch(() => notice(tr("浏览器未能播放，可在播放器重试。")));
          else audio.pause();
          return;
        }
        const token = claimPlayback();
        playSource(ep.url, ep.title, token, ep.id);
      }),
  );
  mount
    .querySelectorAll("[data-delete-episode]")
    .forEach((b) => (b.onclick = () => deleteEpisode(b.dataset.deleteEpisode)));
  mount
    .querySelectorAll("[data-download]")
    .forEach((b) => (b.onclick = () => downloadMp3(b.dataset.download, b)));
  mount.querySelectorAll("[data-transcript]").forEach((d) => {
    d.ontoggle = () => {
      if (d.open) {
        state.opened.add(d.dataset.transcript);
        loadTranscript(d.dataset.transcript);
      } else state.opened.delete(d.dataset.transcript);
    };
    if (d.open) loadTranscript(d.dataset.transcript);
  });
  updatePlayButtons();
}
async function loadTranscript(id) {
  const target = $("transcript-" + id);
  if (!target) return;
  try {
    if (!state.transcripts.has(id)) target.textContent = tr("正在读取已保存的台本…");
    const data = await listeningTranscript(id);
    if (!$("transcript-" + id)) return;
    const body = $("transcript-" + id);
    body.innerHTML = trHTML`<p class="hint">
        重点表达是播出记录，不代表已经掌握。
      </p>
      <p class="expression-list">
        ${(data.expressions || [])
          .map((e) => `<span>${escapeHtml(e)}</span>`)
          .join("")}
      </p>
      ${readerMarkup(id, data)}
      ${
        (data.sources || []).length
          ? trHTML`<h4>本期参考资料</h4>
            <p class="hint">用于核对背景，来信情节为原创虚构。</p>
            <ul>
              ${data.sources
                .filter((s) => /^https:\/\//.test(s.url))
                .map(
                  (s) =>
                    `<li><a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.title)}</a></li>`,
                )
                .join("")}
            </ul>`
          : trHTML([
              '<p class="hint">本期为原创情境，没有使用外部搜索来源。</p>',
            ])
      }
      <p class="hint">
        频道愿望：${escapeHtml(data.input?.wish || tr("自由选题"))}<br />当期愿望：${escapeHtml(
          data.input?.episode_wish || tr("沿用频道口味"),
        )}
      </p>`;
    const html = data.research?.search_suggestions;
    if (html) {
      const frame = document.createElement("iframe");
      frame.title = tr("Google 搜索建议");
      frame.className = "search-suggestions";
      frame.setAttribute(
        "sandbox",
        "allow-popups allow-popups-to-escape-sandbox",
      );
      frame.referrerPolicy = "no-referrer";
      frame.srcdoc =
        "<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; style-src 'unsafe-inline'; img-src https: data:; base-uri 'none'; form-action 'none'\">" +
        html;
      body.append(frame);
    }
    bindReaders();
  } catch (e) {
    state.transcripts.delete(id);
    if ($("transcript-" + id))
      $("transcript-" + id).textContent = tr(e.message);
  }
}
async function saveDownload(blob, name) {
  if (nativeClient) return nativeClient.saveFile(blob, name);
  const url = URL.createObjectURL(blob),
    a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
  return true;
}
async function downloadMp3(id, button) {
  const title =
    (currentShow()?.episodes || []).find((e) => e.id === id)?.title || id;
  const task = addTask({
    kind: "download",
    title: `MP3 · ${title}`,
    showId: state.current,
    episodeId: id,
  });
  button.disabled = true;
  button.textContent = tr("正在准备…");
  try {
    const r = await fmFetch(`/api/episodes/${id}/download`);
    if (!r.ok) throw new Error((await r.json()).message || tr("下载失败"));
    const saved = await saveDownload(await r.blob(), title + ".mp3");
    task.status = saved ? "ready" : "cancelled";
    if (!saved) notice(tr("保存已取消，原节目仍保留。"), "info");
  } catch (e) {
    task.status = "failed";
    task.error = e.message;
    notice(e.message);
  } finally {
    button.disabled = false;
    button.textContent = tr("下载 MP3");
    persistTasks();
  }
}
function addTask(task) {
  const t = {
    id: uid(),
    created_at: new Date().toISOString(),
    status: "generating",
    ...task,
  };
  state.tasks.unshift(t);
  state.tasks = state.tasks.slice(0, 24);
  persistTasks();
  return t;
}
function persistTasks() {
  writeLocal("tasks", state.tasks);
  renderInbox();
}
function voiceFields(show, { locked = false } = {}) {
  const selectAttrs = locked ? "disabled" : "";
  return trHTML` <div class="voice-row">
      <label
        >主持一<select id="host" ${selectAttrs}>
          ${options(state.presets.voices, show.host_voice)}
        </select></label
      ><button type="button" class="quiet" data-preview="host">试听</button
      ><button type="button" class="linkish" data-force="host">
        重新生成试听
      </button>
    </div>
    <div class="voice-row">
      <label
        >主持二<select id="guest" ${selectAttrs}>
          ${options(state.presets.voices, show.guest_voice)}
        </select></label
      ><button type="button" class="quiet" data-preview="guest">试听</button
      ><button type="button" class="linkish" data-force="guest">
        重新生成试听
      </button>
    </div>
    <div class="voice-row">
      <label
        >背景音乐<select id="music" ${selectAttrs}>
          ${options(state.presets.music, show.music_style)}
        </select></label
      ><button type="button" class="quiet" id="preview-music">试听</button
      ><button type="button" class="linkish" id="regenerate-music">
        重新生成底乐
      </button>
    </div>
    <div class="music-keywords" id="music-keywords-label" ${show.music_style === "custom" ? "" : "hidden"}>
      <label for="music-keywords">底乐关键词或场景</label>
      <textarea id="music-keywords" rows="2" maxlength="240" ${locked ? "readonly" : ""} aria-describedby="music-keywords-hint" placeholder="例如：悲伤、心碎、情侣争吵后的夜晚；或史诗般的宏大">${escapeHtml(show.music_keywords || "")}</textarea>
      <p class="hint" id="music-keywords-hint">几个关键词或一句场景描述即可。会先自动整理为器乐提示词，再生成底乐；首次需要文本与音乐两次模型调用。</p>
    </div>
    <p class="hint">
      ${
        locked
          ? tr("声线与底乐在开设时已固定。仍可试听当前选择；重新生成试听不会改动栏目设定。")
          : tr("相同模型、声线和语言会复用 7 天内的试听。重新生成会再次请求服务；失败时旧试听仍保留。")
      }
    </p>`;
}
function renderVoice(show) {
  $("channel-body").innerHTML = trHTML`<section class="wish-card voice-card series-locked">
    <h2>声音与底乐</h2>
    <p class="intro">
      ${tr("开设时已确定，后续每一期沿用，不能再改。")} ${trText`试听使用栏目的${LANG[show.language]}，切页会停止播放。`}
    </p>
    ${voiceFields(show, { locked: true })}
  </section>`;
  bindVoiceControls(null, { locked: true });
}
function bindVoiceControls(show, { locked = false } = {}) {
  const syncMusicControls = () => {
    const custom = $("music")?.value === "custom";
    if ($("music-keywords-label")) $("music-keywords-label").hidden = !custom;
    const unavailable = $("music")?.value === "none" || (custom && !$("music-keywords")?.value.trim());
    if ($("regenerate-music")) $("regenerate-music").textContent = tr(custom ? "生成底乐" : "重新生成底乐");
    for (const id of ["preview-music", "regenerate-music"])
      if ($(id)) $(id).disabled = unavailable;
  };
  syncMusicControls();
  if (!locked) {
    for (const id of ["host", "guest", "music"])
      if ($(id))
        $(id).onchange = () => {
          if (show) return;
          syncMusicControls();
          captureDraft();
        };
    if ($("music-keywords")) $("music-keywords").oninput = () => {
      syncMusicControls();
      captureDraft();
    };
  }
  document
    .querySelectorAll("[data-preview]")
    .forEach((b) => (b.onclick = () => previewVoice(b.dataset.preview, false)));
  document
    .querySelectorAll("[data-force]")
    .forEach((b) => (b.onclick = () => previewVoice(b.dataset.force, true)));
  if ($("preview-music")) $("preview-music").onclick = previewMusic;
  if ($("regenerate-music")) $("regenerate-music").onclick = regenerateMusic;
}
async function previewVoice(role, force) {
  const show = currentShow() || loadDraft(null);
  const voice = $(role).value,
    language = $("language")?.value || show.language,
    model = state.settings?.settings?.tts_model || "";
  const key = [
    state.settings?.effective_project_id,
    language,
    voice,
    role,
    model,
  ].join("|");
  const token = claimPlayback();
  playback.waiting = true;
  $("player").hidden = false;
  audio.hidden = true;
  $("stop-player").textContent = tr("停止等待");
  $("player-title").textContent = tr("正在准备声线试听…");
  try {
    let result = voiceCache.get(key);
    if (result && Date.now() - Date.parse(result.created) > 7 * 86400000)
      result = null;
    if (force || !result) {
      let job = force && !voiceForce.has(key) ? null : voiceInflight.get(key);
      if (!job) {
        const epoch = (voiceEpoch.get(key) || 0) + (force ? 1 : 0);
        voiceEpoch.set(key, epoch);
        const task = addTask({
          kind: "voice",
          title: trText`${LANG[language]} · ${role === "host" ? tr("主持一") : tr("主持二")}试听`,
          showId: show.id,
        });
        job = (async () => {
          try {
            const r = await fmFetch(
              "/api/voices/preview",
              jsonRequest("POST", { role, voice, language, force }),
            );
            if (!r.ok)
              throw new Error((await r.json()).message || tr("试听失败"));
            const item = {
              blob: await r.blob(),
              created:
                r.headers.get("X-DIYFM-Cached-At") || new Date().toISOString(),
            };
            if (voiceEpoch.get(key) === epoch) voiceCache.set(key, item);
            task.status = "ready";
            task.error = "";
            if (r.headers.get("X-DIYFM-Cache") === "hit")
              state.tasks = state.tasks.filter((t) => t.id !== task.id);
            persistTasks();
            return item;
          } catch (e) {
            task.status = "failed";
            task.error = e.message;
            persistTasks();
            throw e;
          }
        })();
        voiceInflight.set(key, job);
        if (force) voiceForce.add(key);
        job
          .finally(() => {
            if (voiceInflight.get(key) === job) {
              voiceInflight.delete(key);
              voiceForce.delete(key);
            }
          })
          .catch(() => {});
      }
      notice(tr("正在准备试听，进度可以在消息中查看。"), "busy");
      result = await job;
    }
    if (token !== playback.token) return;
    state.notice = null;
    renderStatus();
    await playSource(result.blob, trText`${LANG[language]} · 声线试听`, token);
  } catch (e) {
    if (token === playback.token) {
      stopPlayback();
      notice(e.message);
    }
  }
}
async function previewMusic() {
  const token = claimPlayback();
  try {
    const input = musicInput($("music").value, $("music-keywords")?.value || "");
    const cacheKey = musicInputKey(input, state.settings?.settings);
    let blob = bgmCache.get(cacheKey);
    if (!blob) {
      const r = await fmFetch("/api/bgm/preview", jsonRequest("POST", input));
      if (!r.ok) {
        if (r.status === 404 && state.tasks.some(t => t.kind === "bgm" && t.input_key === cacheKey && t.status === "generating")) {
          notice(tr("这条底乐正在生成，可在消息中查看。"), "busy");
          return;
        }
        throw new Error(
          (await r.json()).message || tr("底乐还没有生成，请先生成底乐。"),
        );
      }
      blob = await r.blob();
      bgmCache.set(cacheKey, blob);
      if (bgmCache.size > 20) bgmCache.delete(bgmCache.keys().next().value);
    }
    await playSource(blob, tr("底乐试听"), token);
  } catch (e) {
    if (token === playback.token) notice(e.message);
  }
}
async function regenerateMusic() {
  let input, inputKey;
  try {
    input = musicInput($("music").value, $("music-keywords")?.value || "");
    inputKey = musicInputKey(input, state.settings?.settings);
  } catch (e) { notice(tr(e.message)); return; }
  const style = input.style;
  if (
    state.tasks.some(
      (t) => t.kind === "bgm" && t.input_key === inputKey && t.status === "generating",
    )
  ) {
    notice(tr("这条底乐正在生成，可在消息中查看。"), "busy");
    return;
  }
  const task = addTask({
    kind: "bgm",
    title: tr("重新生成底乐"),
    style,
    keywords: input.keywords,
    input_key: inputKey,
    pending: true,
    showId: state.current,
  });
  try {
    const result = await api(`/api/bgm/${encodeURIComponent(style)}/regenerate`, jsonRequest("POST", { keywords: input.keywords }));
    task.job_key = result.job_key;
    task.pending = false;
    persistTasks();
    notice(tr("底乐正在生成，完成后可再次试听。"), "busy");
  } catch (e) {
    task.status = "failed";
    task.pending = false;
    task.error = e.message;
    persistTasks();
    notice(e.message);
  }
}
function inboxRows() {
  const episodes = state.shows.flatMap((s) =>
    (s.episodes || []).flatMap((ep) => [{
      ...ep,
      showId: s.id,
      channelTitle: s.title,
      kind: "episode",
    }, ...(ep.music_error ? [{
      id: ep.id + ":music", kind: "bgm", status: "failed",
      title: tr("背景音乐"), channelTitle: s.title + " · " + tr("背景音乐"), showId: s.id,
      created_at: ep.created_at, error: ep.music_error,
    }] : [])]),
  );
  return [...episodes, ...state.tasks]
    .sort(
      (a, b) =>
        (Date.parse(b.created_at) || 0) - (Date.parse(a.created_at) || 0),
    )
    .slice(0, 32);
}
function signature(row) {
  return [row.status, row.phase, row.error].join("|");
}
function renderInbox() {
  const rows = inboxRows(),
    seen = readLocal("seen", {}),
    unread = rows.filter((r) => seen[r.id] !== signature(r));
  $("inbox-badge").hidden = !unread.length;
  $("inbox-badge").textContent = unread.length;
  const inboxHtml = rows.length
    ? rows
        .map(
          (r) =>
            `<li><button type="button" data-task="${escapeHtml(r.id)}" ${r.kind === "episode" && r.status === "failed" ? `aria-expanded="${state.inboxTask === r.id}"` : ""}><strong>${escapeHtml(r.channelTitle || tr(r.title))}</strong><small>${escapeHtml(r.kind === "episode" ? episodeTitle(r) : "")} · ${escapeHtml(r.status === "generating" ? PHASE[r.phase] || tr("正在处理") : r.status === "ready" ? (r.kind === "episode" ? tr("可播放") : ["download", "backup", "share"].includes(r.kind) ? tr("已准备并请求下载") : tr("已完成，可再次试听")) : tr(r.status === "cancelled" ? "已取消" : "未完成，点击查看"))}</small><small>${escapeHtml(formatDate(r.created_at))}</small></button>
            ${
              state.inboxTask === r.id &&
              r.status !== "ready" &&
              r.status !== "generating"
                ? `<div class="inbox-failure"><pre class="inbox-error">${escapeHtml(/^(?:HTTP \d{3}\b|[A-Za-z]+Error:)/.test(r.error || "") ? r.error : tr(r.error) || tr("制作未完成，请重试。"))}</pre>${
                    r.kind === "episode"
                      ? trHTML`<p class="hint">
                            愿望与已完成阶段保留。重试沿用本期原输入，使用当前模型配置。
                          </p>
                          <button
                            type="button"
                            class="quiet"
                            data-retry-task="${escapeHtml(r.id)}"
                            ${
                              state.submitting ||
                              generating(
                                state.shows.find((s) => s.id === r.showId),
                              )
                                ? "disabled"
                                : ""
                            }
                          >
                            重试本期</button
                          ><button
                            type="button"
                            class="linkish"
                            data-task-channel="${escapeHtml(r.showId)}"
                          >
                            查看频道
                          </button>`
                      : r.kind === "share" && r.showId ? trHTML`<button type="button" class="quiet" data-task-channel="${escapeHtml(r.showId)}">查看频道</button>` : ""
                  }</div>`
                : ""
            }</li>`,
        )
        .join("")
    : trHTML(['<li class="hint">开始制作后，进度和结果会出现在这里。</li>']);
  if (state.inboxMarkup !== inboxHtml) {
    $("inbox-list").innerHTML = inboxHtml;
    state.inboxMarkup = inboxHtml;
  }
  document.querySelectorAll("[data-task]").forEach(
    (b) =>
      (b.onclick = () => {
        const row = rows.find((r) => r.id === b.dataset.task);
        if (row && !["ready", "generating"].includes(row.status)) {
          state.inboxTask = state.inboxTask === row.id ? null : row.id;
          renderInbox();
          return;
        }
        if (row?.kind === "backup") {
          toggleInbox(false);
          setView("settings");
          return;
        }
        if (row?.showId) {
          toggleInbox(false);
          openShow(row.showId);
          if (["voice", "bgm"].includes(row.kind)) {
            state.tab = "voice";
            renderStudio();
          }
        } else if (row && ["voice", "bgm"].includes(row.kind)) {
          toggleInbox(false);
          openShow(null);
          $("first-sound").open = true;
        }
      }),
  );
  document.querySelectorAll("[data-retry-task]").forEach(
    (b) =>
      (b.onclick = () => {
        const row = rows.find((r) => r.id === b.dataset.retryTask);
        if (row) makeEpisode(row.id, row.showId);
      }),
  );
  document.querySelectorAll("[data-task-channel]").forEach(
    (b) =>
      (b.onclick = () => {
        toggleInbox(false);
        openShow(b.dataset.taskChannel);
      }),
  );
  if (state.inbox) {
    rows.forEach((r) => (seen[r.id] = signature(r)));
    writeLocal("seen", seen);
    $("inbox-badge").hidden = true;
  }
}
function toggleInbox(open) {
  state.inbox = open;
  $("inbox").hidden = !open;
  $("inbox-btn").setAttribute("aria-expanded", String(open));
  renderInbox();
}
$("inbox-btn").onclick = () => toggleInbox(!state.inbox);
$("inbox-close").onclick = () => toggleInbox(false);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && state.inbox) {
    toggleInbox(false);
    $("inbox-btn").focus();
  }
});
function setInterfaceLanguage(language) {
  if (!i18n || !["en", "ja", "zh-CN"].includes(language)) return;
  captureDraft();
  const firstSoundOpen = $("first-sound")?.open;
  i18n.setLocale(language);
  i18n.apply(document);
  window.dispatchEvent?.(new Event("diyfm:locale"));
  renderSidebar();
  if (state.presets) {
    renderStudio();
    if ($("first-sound")) $("first-sound").open = !!firstSoundOpen;
  }
  // Repaint labels only; do not save/reload settings, change the media source, or reset the Key.
  if (state.settings) {
    $("auth-note").textContent = tr(state.settings.auth_note);
    $("settings-effect").textContent = [
      tr(state.settings.effect),
      tr(state.settings.priority),
    ].join(" ");
    $("key-state").textContent = tr(
      state.settings.has_key ? "本页 Key 已启用" : "尚未填写 Key",
    );
  }
  $("playback-mode").innerHTML = playbackModeOptions();
  syncPlaybackMode();
  $("stop-player").textContent = tr(playback.waiting ? "停止等待" : "停止播放");
  if (!playback.episodeId)
    $("player-title").textContent = tr($("player-title").textContent);
  renderStatus();
  sharingUI?.repaint();
  listeningUI?.repaint();
}
$("ui-language").onchange = () => setInterfaceLanguage($("ui-language").value);
document.addEventListener("click", e => {
  document.querySelectorAll(".channel-menu[open], .episode-menu[open], .player-settings[open]").forEach(menu => {
    if (!menu.contains(e.target)) menu.open = false;
  });
});
document.addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  document.querySelectorAll(".channel-menu[open], .episode-menu[open], .player-settings[open]").forEach(menu => {
    if (menu.contains(document.activeElement)) menu.querySelector("summary")?.focus();
    menu.open = false;
  });
});
$("channel-switch").onchange = () => { state.creating = false; openShow($("channel-switch").value || null); };
$("new-channel").onclick = () => { state.creating = true; openShow(null); };
$("nav-studio").onclick = () => {
  if (isPhone() && state.view === "studio") { openPhoneLibrary(); return; }
  setView("studio"); renderStudio();
};
$("nav-settings").onclick = () => setView("settings");
$("nav-resources").onclick = () => setView("resources");
$("status-dismiss").onclick = () => {
  state.notice = null;
  renderStatus();
};
const settingsFields = {
  "set-llm": "llm_model",
  "set-tts": "tts_model",
  "set-lyria": "lyria_model",
};
function paintSettings(data) {
  state.settings = data;
  for (const [id, key] of Object.entries(settingsFields)) {
    $(id).value = data.settings[key] || "";
    const preset = $(id + "-preset"),
      choices = data.model_presets?.[key] || [];
    preset.innerHTML = choices.map(model =>
      `<option value="${escapeHtml(model)}">${escapeHtml(model)}</option>`
    ).join("") +
      `<option value="" data-i18n="自定义模型">${tr("自定义模型")}</option>`;
    preset.value = choices.includes($(id).value) ? $(id).value : "";
  }
  $("auth-note").textContent = tr(data.auth_note);
  $("settings-effect").textContent = [tr(data.effect), tr(data.priority)].join(
    " ",
  );
  $("key-state").textContent = data.has_key
    ? tr("本页 Key 已启用")
    : tr("尚未填写 Key");
  $("clear-api-key").disabled = !data.has_key;
}
async function loadSettings() {
  const data = await api("/api/settings");
  if (!state.settingsDirty) paintSettings(data);
}
Object.entries(settingsFields).forEach(([id, key]) => {
  $(id).addEventListener("input", () => {
    state.settingsDirty = true;
    $(id + "-preset").value = (state.settings?.model_presets?.[key] || []).includes($(id).value.trim()) ? $(id).value.trim() : "";
  });
  $(id + "-preset").addEventListener("change", (event) => {
    if (event.target.value) $(id).value = event.target.value;
    else $(id).focus();
    state.settingsDirty = true;
  });
});
$("enable-api-key").onclick = async () => {
  const button = $("enable-api-key");
  button.disabled = true;
  try {
    paintSettings(await runtime.setKey($("api-key").value));
    voiceCache.clear();
    notice(
      tr("Key 已在本页启用。可以回到收听开始制作；刷新后需要重新填写。"),
      "ok",
    );
  } catch (e) {
    notice(e.message);
  } finally {
    $("api-key").value = "";
    button.disabled = false;
  }
};
$("clear-api-key").onclick = async () => {
  stopPlayback();
  paintSettings(await runtime.clearKey());
  voiceCache.clear();
  notice(
    tr("本页 Key 已清除。已提交的任务仍可能继续，后续新请求需要重新填写 Key。"),
    "info",
  );
};
$("test-api-key").onclick = async () => {
  const button = $("test-api-key");
  button.disabled = true;
  try {
    notice(await runtime.testKey(), "ok");
  } catch (e) {
    notice(e.message);
  } finally {
    button.disabled = false;
  }
};
$("import-backup").onclick = () => sharingUI?.chooseFile();
$("backup-file").onchange = async () => {
  const file = $("backup-file").files?.[0];
  if (!file) return;
  sharingUI?.prepareFile(file);
  $("backup-file").value = "";
};
window.addEventListener?.("beforeunload", (event) => {
  if (runtime?.isBusy() || sharingUI?.isBusy()) {
    event.preventDefault();
    event.returnValue = "";
  }
});
$("save-settings").onclick = async () => {
  const b = $("save-settings");
  b.disabled = true;
  try {
    const values = Object.fromEntries(
      Object.entries(settingsFields).map(([id, key]) => [
        key,
        $(id).value.trim(),
      ]),
    );
    const data = await api("/api/settings", jsonRequest("PUT", values));
    state.settingsDirty = false;
    paintSettings(data);
    voiceCache.clear();
    bgmCache.clear();
    notice(tr("设置已保存，新制作与试听会使用新配置。"), "ok");
  } catch (e) {
    notice(e.message);
  } finally {
    b.disabled = false;
  }
};
$("restore-settings").onclick = async () => {
  try {
    const data = await api("/api/settings/restore", { method: "POST" });
    state.settingsDirty = false;
    paintSettings(data);
    voiceCache.clear();
    bgmCache.clear();
    notice(tr("已恢复模型默认值，当前页的 Key 不变。"), "ok");
  } catch (e) {
    notice(e.message);
  }
};
$("clear-preview-cache").onclick = async () => {
  try {
    const data = await api("/api/voices/cache/clear", { method: "POST" });
    voiceCache.clear();
    notice(data.message, "ok");
  } catch (e) {
    notice(e.message);
  }
};
$("export-backup").onclick = async () => {
  const task = addTask({ kind: "backup", title: tr("导出电台备份") });
  const b = $("export-backup");
  b.disabled = true;
  try {
    const r = await fmFetch("/api/backup");
    if (!r.ok) throw new Error(tr("备份导出失败，请重试。"));
    const saved = await saveDownload(await r.blob(), "diyfm-backup.zip");
    notice(
      tr(
        saved
          ? "备份已下载，包含频道、台本、设置与音频。"
          : "保存已取消，原节目仍保留。",
      ),
      saved ? "ok" : "info",
    );
    task.status = saved ? "ready" : "cancelled";
  } catch (e) {
    task.status = "failed";
    task.error = e.message;
    notice(e.message);
  } finally {
    b.disabled = false;
    persistTasks();
  }
};
async function poll() {
  if (state.polling) return;
  state.polling = true;
  const version = state.libraryVersion;
  try {
    const data = await api("/api/shows");
    if (version !== state.libraryVersion) return;
    if (
      tr(state.notice?.message) ===
      tr("暂时无法更新任务状态。输入与已有节目已保留，正在尝试重新连接。")
    )
      state.notice = null;
    const before = JSON.stringify(
      (currentShow()?.episodes || []).map((e) => [
        e.id,
        e.status,
        e.phase,
        e.interpretation,
      ]),
    );
    state.shows = data.shows;
    reconcilePlayback();
    const after = JSON.stringify(
      (currentShow()?.episodes || []).map((e) => [
        e.id,
        e.status,
        e.phase,
        e.interpretation,
      ]),
    );
    if (before !== after) renderEpisodes();
    if (
      state.tasks.some((t) => t.kind === "bgm" && t.status === "generating")
    ) {
      const jobs = await api("/api/bgm/jobs");
      state.tasks
        .filter((t) => t.kind === "bgm" && t.status === "generating")
        .forEach((t) => {
          if (t.pending) return;
          const job = jobs.jobs[t.job_key || t.style];
          if (job?.phase) t.phase = job.phase;
          if (job && job.status !== "running") {
            t.status = job.status;
            t.error = job.error || "";
            bgmCache.delete(t.input_key || t.style);
          } else if (!job) {
            t.status = "unknown";
            t.error = tr("服务已重启，底乐任务状态未知。可再次试听本地结果。");
          }
        });
      persistTasks();
    }
    renderSidebar();
    if (isPhone() && state.phoneLibrary && state.view === "studio" && !state.creating) paintLibraryRows();
    renderStatus();
  } catch (e) {
    if (!state.notice)
      notice(
        tr("暂时无法更新任务状态。输入与已有节目已保留，正在尝试重新连接。"),
        "warn",
      );
  } finally {
    state.polling = false;
  }
}
const sharingUI = globalThis.DIYFM_SHARE_UI?.({
  runtime, tr, escapeHtml, saveDownload, addTask, persistTasks, currentShow,
  onImported: async result => {
    state.libraryVersion++;
    state.shows = (await api("/api/shows")).shows;
    openShow(result.showId || state.current);
    notice(tr(result.duplicate ? "相同内容已在本地，已打开已有频道。" : "已保存到本地，可以离线收听。"), "ok");
  },
});
Promise.all([api("/api/presets"), api("/api/shows"), api("/api/settings")])
  .then(([presets, shows, settings]) => {
    state.presets = presets;
    state.shows = shows.shows;
    state.settings = settings;
    const saved = readLocal("current", null);
    state.current = state.shows.some((s) => s.id === saved) ? saved : null;
    paintSettings(settings);
    renderSidebar();
    renderStudio();
    renderStatus();
    const restored = nativeClient?.info.state;
    if (restored?.id && !restored.ended) {
      const owner = state.shows.find((show) =>
        (show.episodes || []).some((ep) => ep.id === restored.id),
      );
      const episode = owner?.episodes.find((ep) => ep.id === restored.id);
      if (episode?.url) {
        audio.setContext({ episodeId: episode.id, title: episode.title });
        audio._src = episode.url;
        audio.loaded = true;
        audio._rate = Number(restored.rate) || 1;
        $("playback-speed").value = String(audio._rate);
        playback.episodeId = episode.id;
        $("player").hidden = false;
        audio.hidden = false;
        $("player-title").textContent = episode.title;
        audio.apply(restored);
      }
    }
    setInterval(poll, 4000);
  })
  .catch((e) => notice(e.message));

{
  const updatesApi = globalThis.DIYFM_UPDATES;
  const appVersion =
    nativeClient?.info?.version || updatesApi?.APP_VERSION || "";
  const versionLine = document.createElement("p");
  versionLine.className = "hint";
  versionLine.id = "app-version";
  versionLine.textContent = nativeClient
    ? `DIYFM ${appVersion} · ${nativeClient.info.platform}`
    : `DIYFM ${appVersion}`;
  $("settings-view").append(versionLine);

  if (nativeClient) {
    document.documentElement.classList.add("native-client");
    const updateStatus = document.createElement("p");
    updateStatus.className = "hint";
    updateStatus.id = "client-update-status";
    const updateButton = document.createElement("button");
    updateButton.type = "button";
    updateButton.className = "quiet";
    updateButton.textContent = tr("下载客户端更新");
    let updateState = {
      status: "idle",
      openURL: updatesApi?.RELEASES_PAGE || "",
    };
    const paintUpdate = () => {
      if (updateState.status === "checking") {
        updateStatus.textContent = tr("正在检查更新");
        updateButton.textContent = tr("下载客户端更新");
        updateButton.disabled = true;
        return;
      }
      updateButton.disabled = false;
      if (updateState.status === "available") {
        updateStatus.textContent = tr("有可用更新：{0}", [updateState.latest]);
        updateButton.textContent = tr("下载更新 {0}", [updateState.latest]);
        return;
      }
      if (updateState.status === "current") {
        updateStatus.textContent = tr("已是最新版本");
        updateButton.textContent = tr("下载客户端更新");
        return;
      }
      if (updateState.status === "error") {
        updateStatus.textContent = tr(
          updateState.message || "无法检查更新，请稍后重试。",
        );
        updateButton.textContent = tr("下载客户端更新");
        return;
      }
      updateStatus.textContent = "";
      updateButton.textContent = tr("下载客户端更新");
    };
    const openUpdate = () => {
      const url = updateState.openURL;
      const safe =
        url && updatesApi?.isAllowedUpdateURL?.(url)
          ? url
          : updatesApi?.RELEASES_PAGE;
      return nativeClient
        .updates(safe)
        .catch(() => notice(tr("客户端操作未完成，原节目仍保留。请重试。")));
    };
    const runUpdateCheck = async ({ announce } = {}) => {
      if (!updatesApi?.checkClientUpdate) return;
      updateState = { status: "checking", openURL: updatesApi.RELEASES_PAGE };
      paintUpdate();
      try {
        const result = await updatesApi.checkClientUpdate({
          currentVersion: nativeClient.info.version,
          platform: nativeClient.info.platform,
        });
        updateState = {
          status: result.status,
          latest: result.latest,
          openURL: result.openURL,
          asset: result.asset,
        };
        paintUpdate();
        if (announce && result.status === "available") {
          notice(
            tr("发现新版本 {0}。打开下载页安装；本机节目库不会自动改写。", [
              result.latest,
            ]),
            "ok",
          );
        }
      } catch (e) {
        updateState = {
          status: "error",
          message: e.message || "无法检查更新，请稍后重试。",
          openURL: updatesApi.RELEASES_PAGE,
        };
        paintUpdate();
      }
    };
    updateButton.onclick = () => {
      if (updateState.status === "available") openUpdate();
      else if (updateState.status === "error" || updateState.status === "idle")
        runUpdateCheck({ announce: true });
      else openUpdate();
    };
    $("settings-view").append(updateStatus, updateButton);
    runUpdateCheck({ announce: true });
    setInterval(() => {
      audio.poll();
      nativeClient.setBusy(runtime.isBusy() || sharingUI?.isBusy());
    }, 750);
    window.addEventListener("focus", () => audio.poll());
    window.addEventListener("diyfm:locale", () => {
      audio.paint();
      paintUpdate();
    });
  }
}
