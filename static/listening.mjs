// Phone listening surfaces share the existing web/native audio session.
export function clockTime(seconds) {
  const n = Number(seconds), value = Number.isFinite(n) ? Math.max(0, Math.floor(n)) : 0;
  return `${Math.floor(value / 60)}:${String(value % 60).padStart(2, "0")}`;
}
export function channelTone(id = "") {
  return [...String(id)].reduce((sum, c) => (sum * 31 + c.charCodeAt(0)) >>> 0, 0) % 4;
}
export function queueNeighbour(shows, id, direction) {
  const show = shows.find(s => s.episodes?.some(ep => ep.id === id));
  const queue = (show?.episodes || []).filter(ep => ep.status === "ready" && ep.url);
  const index = queue.findIndex(ep => ep.id === id);
  return index < 0 || queue.length < 2 ? null : queue[(index + direction + queue.length) % queue.length];
}
export function artwork(show, { h, icon, large = false }) {
  return `<div class="channel-art tone-${channelTone(show?.id)} ${large ? "art-large" : ""}" aria-hidden="true"><span class="art-orbit"></span><span class="art-orbit second"></span><span class="art-symbol">${icon("letter")}</span><span class="art-language">${show?.language === "ja" ? "JP" : "EN"}</span></div>`;
}
export function libraryCards(shows, { h, tr, icon, generating, query = "" }) {
  const rows = shows.filter(show => show.title.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()));
  if (!rows.length) return `<div class="library-empty"><span aria-hidden="true">${icon("letter")}</span><h2>${h(tr(shows.length ? "没有找到这个栏目" : "把喜欢的故事放进来"))}</h2><p>${h(tr(shows.length ? "换个关键词试试。" : "从精选加入一个栏目，或开始制作自己的来信。"))}</p>${shows.length ? "" : `<button type="button" class="primary" data-library-discover>${h(tr("去精选看看"))}</button>`}</div>`;
  return rows.map(show => `<button type="button" class="library-channel" data-library-channel="${h(show.id)}">${artwork(show, { h, icon })}<span class="library-channel-copy"><strong>${h(show.title)}</strong><span>${h(tr(show.language === "ja" ? "日语" : "英语"))} · ${h(tr("{0} 集可听", [(show.episodes || []).filter(ep => ep.status === "ready").length]))}</span>${generating(show) ? `<em>${h(tr("制作中"))}</em>` : ""}</span><span class="row-chevron" aria-hidden="true">›</span></button>`).join("");
}
export function createListeningUI({ document, tr, h, icon, audio, getPlayback, findEpisode, loadTranscript,
  readerMarkup, bindReaders, renderEpisodeTranscript, creditMarkup, onPlay, onSeek, onNeighbour, onDownload, onDelete, onError, onMode, onSpeed, getMode, getSpeed }) {
  const $ = id => document.getElementById(id);
  const player = document.createElement("dialog"), detail = document.createElement("dialog");
  player.id = "listening-player"; player.className = "listening-dialog"; player.setAttribute("aria-labelledby", "listening-title");
  detail.id = "episode-detail-dialog"; detail.className = "episode-detail-dialog"; detail.setAttribute("aria-labelledby", "episode-detail-title");
  document.body.append(player, detail);
  let detailId = null, playerId = null, transcriptTab = false, transcriptEpoch = 0, dragging = false, returnFocus = null;
  const focusBack = () => {
    const target = returnFocus?.isConnected && returnFocus.getClientRects().length ? returnFocus : $("expand-player");
    if (target?.getClientRects().length) target.focus();
  };
  function closePlayer() {
    if (!player.open) return;
    transcriptEpoch++; player.close(); player.innerHTML = ""; playerId = null; transcriptTab = false; focusBack();
  }
  function closeDetail() {
    if (!detail.open) return;
    detail.close(); detail.innerHTML = ""; detailId = null; focusBack();
  }
  player.addEventListener("cancel", e => { e.preventDefault(); closePlayer(); });
  detail.addEventListener("cancel", e => { e.preventDefault(); closeDetail(); });
  player.addEventListener("click", e => { if (e.target === player) closePlayer(); });
  detail.addEventListener("click", e => { if (e.target === detail) closeDetail(); });
  const controlIcon = paused => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">${paused ? '<path d="m8 4 12 8-12 8Z"/>' : '<path d="M6 4h4v16H6zm8 0h4v16h-4z"/>'}</svg>`;
  const toggle = () => { if (audio.paused) audio.play().catch(e => onError(e.message)); else audio.pause(); paint(); };
  function renderPlayer() {
    const playing = getPlayback(), found = findEpisode(playing.episodeId), ep = found?.ep;
    const neighbours = (found?.show?.episodes || []).filter(e => e.status === "ready" && e.url).length > 1;
    playerId = playing.episodeId || "preview";
    transcriptTab = false; transcriptEpoch++; dragging = false;
    player.innerHTML = `<header class="listen-modal-head"><button type="button" class="icon-button" id="collapse-player" aria-label="${h(tr("收起播放器"))}"><span aria-hidden="true">⌄</span></button><span>${h(tr("正在收听"))}</span><button type="button" class="icon-button" id="full-stop" aria-label="${h(tr("停止播放"))}">×</button></header>
      <div class="listening-content"><div id="listening-artwork-view">${artwork(found?.show || ep, { h, icon, large: true })}<div class="listening-title-block"><p>${h(found?.show?.title || tr("底乐与声线试听"))}</p><h1 id="listening-title">${h(ep?.title || $("player-title").textContent)}</h1></div></div><div id="listening-transcript-view" hidden><h2>${h(ep?.title || "")}</h2><div id="listening-reader"></div></div></div>
      <footer class="listening-deck"><div class="listening-progress"><input type="range" id="listening-seek" min="0" max="0" value="0" step="0.1" aria-label="${h(tr("播放进度"))}" disabled><div class="listening-times"><span id="listening-elapsed">0:00</span><span id="listening-duration">0:00</span></div></div><div class="transport-controls"><button type="button" class="skip-button" id="listen-backward" aria-label="${h(tr("后退 15 秒"))}"><span aria-hidden="true">↶</span><small>15</small></button><button type="button" class="transport-play" id="listening-toggle" aria-label="${h(tr("播放"))}">${controlIcon(true)}</button><button type="button" class="skip-button" id="listen-forward" aria-label="${h(tr("前进 15 秒"))}"><span aria-hidden="true">↷</span><small>15</small></button></div><div class="listening-secondary"><button type="button" class="listen-tool" id="listening-prev" ${neighbours ? "" : "disabled"}>${h(tr("上一集"))}</button><button type="button" class="listen-tool" id="listening-transcript" aria-pressed="false" ${ep?.has_script || ep?.script ? "" : "disabled"}>${h(tr("台本"))}</button><button type="button" class="listen-tool" id="listening-settings" aria-expanded="false">${h(tr("播放设置"))}</button><button type="button" class="listen-tool" id="listening-next" ${neighbours ? "" : "disabled"}>${h(tr("下一集"))}</button></div><div class="listening-options" id="listening-options" hidden><label>${h(tr("播放模式"))}<select id="listen-mode"><option value="single">${h(tr("单曲循环"))}</option><option value="channel">${h(tr("频道内连播"))}</option></select></label><label>${h(tr("播放速度"))}<select id="listen-speed">${[.75,.9,1,1.25,1.5].map(n=>`<option value="${n}">${n}×</option>`).join("")}</select></label></div></footer>`;
    $("collapse-player").onclick = closePlayer;
    $("full-stop").onclick = () => $("stop-player").click();
    $("listening-toggle").onclick = toggle;
    $("listen-backward").onclick = () => onSeek(Number(audio.currentTime) - 15);
    $("listen-forward").onclick = () => onSeek(Number(audio.currentTime) + 15);
    $("listening-prev").onclick = () => onNeighbour(-1);
    $("listening-next").onclick = () => onNeighbour(1);
    const seek = $("listening-seek");
    seek.oninput = () => { dragging = true; $("listening-elapsed").textContent = clockTime(seek.value); };
    seek.onchange = () => { const value = Number(seek.value); dragging = false; onSeek(value); };
    seek.onpointercancel = () => { dragging = false; paint(); };
    $("listen-mode").value = getMode(); $("listen-speed").value = getSpeed();
    $("listen-mode").onchange = e => onMode(e.target.value);
    $("listen-speed").onchange = e => onSpeed(e.target.value);
    $("listening-settings").onclick = () => {
      const panel = $("listening-options"); panel.hidden = !panel.hidden;
      $("listening-settings").setAttribute("aria-expanded", String(!panel.hidden));
    };
    $("listening-transcript").onclick = async () => {
      transcriptTab = !transcriptTab; const epoch = ++transcriptEpoch;
      $("listening-transcript").setAttribute("aria-pressed", String(transcriptTab));
      $("listening-artwork-view").hidden = transcriptTab; $("listening-transcript-view").hidden = !transcriptTab;
      if (!transcriptTab) return;
      $("listening-reader").textContent = tr("正在载入台本…");
      try {
        const data = await loadTranscript(ep.id);
        if (!player.open || epoch !== transcriptEpoch) return;
        $("listening-reader").innerHTML = readerMarkup(ep.id, data); bindReaders();
      } catch (e) { if (player.open && epoch === transcriptEpoch) $("listening-reader").textContent = e.message; }
    };
  }
  function openPlayer() {
    if (!audio.hasAttribute("src")) return;
    returnFocus = document.activeElement;
    closeDetail(); renderPlayer(); player.showModal(); paint();
  }
  async function openEpisode(id) {
    const found = findEpisode(id); if (!found) return;
    closePlayer(); closeDetail(); returnFocus = document.activeElement;
    detailId = id;
    const { show, ep } = found;
    detail.innerHTML = `<header class="listen-modal-head"><button type="button" class="icon-button" id="episode-detail-back" aria-label="${h(tr("返回节目"))}"><span aria-hidden="true">‹</span></button><span>${h(tr("单集详情"))}</span><span class="head-spacer"></span></header><div class="episode-detail-body">${artwork(show,{h,icon})}<p class="detail-series">${h(show?.title || tr("收听样例"))}</p><h1 id="episode-detail-title">${h(ep.title)}</h1><p class="detail-meta">${h(tr((ep.language || show?.language) === "ja" ? "日语" : "英语"))} · ${clockTime(ep.duration_seconds)}</p><button type="button" class="primary detail-play" id="episode-detail-play">${h(tr("播放这一集"))}</button><p class="detail-description">${h(ep.interpretation || ep.summary || "")}</p><details class="detail-transcript"><summary>${h(tr("台本与本期信息"))}</summary><div id="transcript-${h(id)}"></div></details>${ep.provenance || show?.provenance ? `<details class="detail-transcript"><summary>${h(tr("来源与使用条款"))}</summary>${creditMarkup(ep.provenance || show.provenance)}</details>` : ""}<div class="detail-actions">${show ? `<button type="button" class="quiet" id="episode-detail-download">${h(tr("下载 MP3"))}</button>` : ""}${show ? `<button type="button" class="text-btn danger" id="episode-detail-delete">${h(tr("删除本集"))}</button>` : ""}</div></div>`;
    $("episode-detail-back").onclick = closeDetail;
    $("episode-detail-play").onclick = () => { closeDetail(); onPlay(id, true); };
    if ($("episode-detail-download")) $("episode-detail-download").onclick = e => onDownload(id, e.currentTarget);
    if ($("episode-detail-delete")) $("episode-detail-delete").onclick = async () => {
      await onDelete(id, show.id); if (!findEpisode(id)) closeDetail();
    };
    const transcript = detail.querySelector("details");
    transcript.ontoggle = () => { if (transcript.open) renderEpisodeTranscript(id); };
    detail.showModal();
  }
  function paint() {
    const playing = getPlayback(), active = audio.hasAttribute("src") || playing.waiting;
    if (!active) { closePlayer(); return; }
    const paused = audio.paused, waiting = playing.waiting || audio.waiting;
    $("mini-title").textContent = $("player-title").textContent;
    $("mini-context").textContent = waiting ? tr("正在准备…") : findEpisode(playing.episodeId)?.show?.title || tr("正在收听");
    $("mini-stop").hidden = !playing.waiting;
    $("expand-player").disabled = !!playing.waiting;
    const mini = $("mini-toggle"); mini.innerHTML = waiting ? '<span class="spinner" aria-hidden="true"></span>' : controlIcon(paused);
    mini.setAttribute("aria-label",tr(waiting ? "正在准备…" : paused ? "播放" : "暂停")); mini.disabled = !!waiting;
    const duration = Number(audio.duration) || 0, time = Number(audio.currentTime) || 0;
    $("mini-progress").style.width = `${duration > 0 ? Math.min(100,time/duration*100) : 0}%`;
    if (!player.open) return;
    if (playerId !== (playing.episodeId || "preview")) renderPlayer();
    $("listening-toggle").innerHTML = waiting ? '<span class="spinner" aria-hidden="true"></span>' : controlIcon(paused);
    $("listening-toggle").setAttribute("aria-label",tr(waiting ? "正在准备…" : paused ? "播放" : "暂停"));
    $("listening-toggle").disabled = !!waiting;
    const seek = $("listening-seek"); seek.max = String(duration); seek.disabled = duration <= 0 || !!waiting;
    for (const id of ["listen-backward","listen-forward"]) $(id).disabled = seek.disabled;
    if (!dragging) { seek.value = String(time); $("listening-elapsed").textContent = clockTime(time); }
    $("listening-duration").textContent = clockTime(duration);
  }
  $("expand-player").onclick = openPlayer; $("mini-toggle").onclick = toggle;
  $("mini-stop").onclick = () => $("stop-player").click();
  for (const event of ["timeupdate","durationchange","loadedmetadata","play","pause","waiting","canplay","error"]) audio.addEventListener(event,paint);
  return { openPlayer, openEpisode, paint, closePlayer, closeDetail, isExpanded: () => player.open,
    back: () => { if (player.open) { closePlayer(); return true; } if (detail.open) { closeDetail(); return true; } return false; },
    reconcile: () => { if (detailId && !findEpisode(detailId)) closeDetail(); paint(); },
    repaint: () => { if (player.open) renderPlayer(); if (detail.open && detailId) openEpisode(detailId); paint(); } };
}
