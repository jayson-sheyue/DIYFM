// Controlled races for the shared player; no browser/service calls.
const test = require("node:test");
const assert = require("node:assert/strict");
const vm = require("node:vm");
const fs = require("node:fs");
function setup(initialStorage = {}, translation, backend) {
  const elements = new Map(),
    storage = new Map(Object.entries(initialStorage));
  const element = (id) => {
    if (!elements.has(id))
      elements.set(id, {
        id,
        value: id === "playback-speed" ? "1" : "Kore",
        dataset: {},
        hidden: false,
        innerHTML: "",
        textContent: "",
        paused: true,
        addEventListener() {},
        setAttribute(k, v) {
          this[k] = v;
        },
        removeAttribute(k) {
          delete this[k];
        },
        hasAttribute(k) {
          return k in this;
        },
        querySelectorAll() {
          return [];
        },
        querySelector() {
          return null;
        },
        load() {},
        pause() {
          this.paused = true;
        },
        play() {
          this.paused = false;
          return Promise.resolve();
        },
        classList: { toggle() {} },
        append() {},
        appendChild() {},
      });
    return elements.get(id);
  };
  const ctx = {
    DIYFM_I18N: translation,
    DIYFM: backend,
    document: {
      body: { dataset: {}, classList: { toggle() {} } },
      documentElement: { lang: "en" },
      getElementById: element,
      createElement: (tag) => ({
        tagName: String(tag).toUpperCase(),
        className: "",
        id: "",
        type: "",
        textContent: "",
        disabled: false,
        hidden: false,
        onclick: null,
        classList: { toggle() {} },
        setAttribute() {},
        append() {},
        appendChild() {},
      }),
      querySelector: () => null,
      querySelectorAll: () => [],
      addEventListener() {},
    },
    localStorage: {
      getItem: (k) => storage.get(k),
      setItem: (k, v) => storage.set(k, v),
      removeItem: (k) => storage.delete(k),
    },
    fetch: () => new Promise(() => {}),
    AbortController,
    Blob,
    URL: {
      createObjectURL: () => `blob:${Math.random()}`,
      revokeObjectURL() {},
    },
    crypto: { randomUUID: () => `req_${Math.random()}` },
    confirm: () => true,
    window: { matchMedia: () => ({ matches: false }), scrollTo() {} },
    setTimeout: () => 0,
    clearTimeout() {},
    setInterval: () => 1,
    console,
  };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync("static/app.js", "utf8"), ctx);
  vm.runInContext(
    "state.shows=[{id:'channel',language:'en',episodes:[]}];state.current='channel';state.settings={settings:{tts_model:'model'},effective_project_id:'project'}",
    ctx,
  );
  return { ctx, elements, storage, run: (s) => vm.runInContext(s, ctx) };
}
const deferred = () => {
  let resolve, reject;
  const promise = new Promise((a, b) => {
    resolve = a;
    reject = b;
  });
  return { promise, resolve, reject };
};
const response = () => ({
  ok: true,
  headers: { get: () => new Date().toISOString() },
  blob: async () => new Blob(["audio"]),
});
test("A → B, with A last to finish, only B may set the audio source", async () => {
  const { ctx, run } = setup(),
    a = deferred(),
    b = deferred();
  let count = 0;
  ctx.fetch = () => (++count === 1 ? a.promise : b.promise);
  const first = run("previewVoice('host',false)"),
    second = run("previewVoice('guest',false)");
  b.resolve(response());
  await second;
  const owner = run("audio.src");
  a.resolve(response());
  await first;
  assert.equal(run("audio.src"), owner);
  assert.equal(run("state.tasks.filter(t=>t.status==='ready').length"), 2);
});
test("switching away while a preview waits preserves result but never starts playback", async () => {
  const { ctx, run } = setup(),
    a = deferred();
  ctx.fetch = () => a.promise;
  const request = run("previewVoice('host',false)");
  run("stopPlayback()");
  a.resolve(response());
  await request;
  assert.equal(run("audio.paused"), true);
  assert.equal(run('audio.hasAttribute("src")'), false);
  assert.equal(run("voiceCache.size"), 1);
});
test("A → B → A reuses A in flight while retaining the final playback intent", async () => {
  const { ctx, run } = setup(),
    a = deferred(),
    b = deferred();
  let calls = 0;
  ctx.fetch = () => (++calls === 1 ? a.promise : b.promise);
  const first = run("previewVoice('host',false)"),
    second = run("previewVoice('guest',false)"),
    last = run("previewVoice('host',false)");
  a.resolve(response());
  await Promise.all([first, last]);
  const owner = run("audio.src");
  b.resolve(response());
  await second;
  assert.equal(calls, 2);
  assert.equal(run("audio.src"), owner);
  await run("previewVoice('host',false)");
  assert.equal(calls, 2);
});
test("a late failure from A cannot replace B status or resume the old audio", async () => {
  const { ctx, run } = setup(),
    a = deferred(),
    b = deferred();
  let count = 0;
  ctx.fetch = () => (++count === 1 ? a.promise : b.promise);
  const first = run("previewVoice('host',false)"),
    second = run("previewVoice('guest',false)");
  b.resolve(response());
  await second;
  const src = run("audio.src");
  a.reject(new Error("old failure"));
  await first;
  assert.equal(run("audio.src"), src);
  assert.equal(run("state.notice"), null);
});
test("repeated regenerate clicks while pending share one new generation", async () => {
  const { ctx, run } = setup(),
    a = deferred();
  let calls = 0;
  ctx.fetch = () => {
    calls++;
    return a.promise;
  };
  const first = run("previewVoice('host',true)"),
    second = run("previewVoice('host',true)");
  a.resolve(response());
  await Promise.all([first, second]);
  assert.equal(calls, 1);
});
test("task history sorts local-offset and UTC timestamps by actual time", () => {
  const { run } = setup();
  run(
    "state.shows=[{id:'channel',episodes:[{id:'episode',created_at:'2026-11-05T11:10:00+08:00'}]}];state.tasks=[{id:'backup',created_at:'2026-11-05T03:19:00.000Z'}]",
  );
  assert.equal(run("inboxRows()[0].id"), "backup");
});
test("new channel draft retains sound choices and exposes them before first generation", () => {
  const { run, elements } = setup();
  run(
    "state.current=null;state.presets={languages:[{id:'en',label:'英语'}],difficulties:[{id:'basic',label:'基础'}],lengths:[{id:'SHORT',label:'5分钟'}],voices:[{id:'Zephyr',label:'Zephyr'},{id:'Charon',label:'Charon'}],music:[{id:'night_drive',label:'夜间'}]};writeLocal('draft:new',{language:'en',difficulty:'basic',title:'室友趣事电台',theme_id:'custom',custom_theme:'室友趣事，轻松好笑一点',description:'室友趣事，轻松好笑一点',wish:'室友趣事，轻松好笑一点',host_voice:'Zephyr',guest_voice:'Charon',music_style:'night_drive'});renderStudio()",
  );
  const studio = elements.get("studio").innerHTML;
  assert.match(studio, /series-hero-title/);
  assert.match(studio, /title-line/);
  assert.doesNotMatch(studio, /&lt;br&gt;|<br>/);
  assert.match(studio, /series-options/);
  assert.match(studio, /开设栏目并制作第一期|Create series/);
  assert.match(studio, /id="first-sound"/);
  assert.match(elements.get("studio").innerHTML, /value="Zephyr" selected/);
  assert.match(elements.get("studio").innerHTML, /value="Charon" selected/);
  assert.match(
    elements.get("studio").innerHTML,
    /value="night_drive" selected/,
  );
  assert.equal(run("state.current"), null);
  for (const [id, value] of Object.entries({
    host: "Zephyr",
    guest: "Charon",
    music: "night_drive",
  }))
    elements.get(id).value = value;
  run("captureDraft()");
  assert.equal(run("loadDraft(null).host_voice"), "Zephyr");
  assert.equal(run("formValues().music_style"), "night_drive");
});
test("failed attempts stay in messages and never render as channel episodes", () => {
  const { run, elements } = setup();
  run(
    "state.shows[0].episodes=[{id:'failed',status:'failed',title:'old failure',error:'HTTP 429',created_at:'2026-11-05T10:00:00'},{id:'ready',status:'ready',title:'finished letter',created_at:'2026-11-05T11:00:00'},{id:'active',status:'generating',title:'current production',created_at:'2026-11-05T12:00:00'}];renderEpisodes()",
  );
  const main = elements.get("episode-mount").innerHTML;
  assert.match(main, /finished letter/);
  assert.match(main, /current production/);
  assert.doesNotMatch(main, /old failure|HTTP 429|重试本期/);
  run("state.inboxTask='failed';renderInbox()");
  assert.match(elements.get("inbox-list").innerHTML, /old failure/);
  assert.match(elements.get("inbox-list").innerHTML, /HTTP 429/);
  assert.match(
    elements.get("inbox-list").innerHTML,
    /data-retry-task="failed"/,
  );
  assert.equal(run("state.shows[0].episodes.length"), 3);
});
test("message retry targets its own channel without changing the channel being viewed", async () => {
  const { run, ctx } = setup();
  run(
    "state.shows.push({id:'other',revision:7,language:'ja',episodes:[{id:'failed_other',status:'failed'}]})",
  );
  const calls = [];
  ctx.fetch = async (path, config) => {
    calls.push({ path, body: JSON.parse(config.body) });
    return {
      ok: true,
      json: async () => ({
        episode: { status: "generating" },
        show: {
          id: "other",
          revision: 7,
          language: "ja",
          episodes: [{ id: "retry_job", status: "generating" }],
        },
      }),
    };
  };
  await run("makeEpisode('failed_other','other')");
  assert.equal(calls.length, 1);
  assert.equal(calls[0].path, "/api/shows/other/episodes");
  assert.equal(calls[0].body.retry_episode_id, "failed_other");
  assert.equal(calls[0].body.revision, 7);
  assert.equal(run("state.current"), "channel");
});
test("voice preview works before a channel exists and uses the selected language", async () => {
  const { ctx, run, elements } = setup();
  run("state.current=null;writeLocal('draft:new',{language:'ja'})");
  elements.set("language", { value: "ja" });
  elements.set("host", { value: "Zephyr" });
  let request;
  ctx.fetch = async (path, config) => {
    request = { path, body: JSON.parse(config.body) };
    return response();
  };
  await run("previewVoice('host',false)");
  assert.equal(request.path, "/api/voices/preview");
  assert.equal(request.body.language, "ja");
  assert.equal(request.body.voice, "Zephyr");
  assert.equal(run("state.current"), null);
});

test("deleting a playing episode clears audio, its messages and transcript while retaining preferences", async () => {
  const { ctx, run, elements } = setup();
  run(
    "state.shows[0].revision=0;state.shows[0].wish='keep wish';state.shows[0].episodes=[{id:'one',title:'first letter',status:'ready'},{id:'two',title:'second letter',status:'ready'}];state.tasks=[{id:'download_one',kind:'download',episodeId:'one',showId:'channel'},{id:'download_two',kind:'download',episodeId:'two',showId:'channel'}];state.transcripts.set('one','cached script');state.opened.add('one');playback.episodeId='one';audio.src='/api/episodes/one/audio';audio.paused=false",
  );
  run("$('wish-form').dataset.revision='0'");
  ctx.fetch = async () => ({
    ok: true,
    json: async () => ({
      show: {
        id: "channel",
        revision: 1,
        wish: "keep wish",
        episodes: [{ id: "two", status: "ready", title: "second letter" }],
      },
    }),
  });
  await run("deleteEpisode('one')");
  assert.equal(run("audio.hasAttribute('src')"), false);
  assert.equal(run("state.transcripts.has('one')"), false);
  assert.equal(run("state.opened.has('one')"), false);
  assert.equal(run("state.tasks.length"), 1);
  assert.equal(run("state.tasks[0].episodeId"), "two");
  assert.equal(run("currentShow().wish"), "keep wish");
  assert.equal(run("loadDraft(currentShow()).revision"), 1);
  assert.doesNotMatch(elements.get("episode-mount").innerHTML, /first letter/);
  assert.match(elements.get("episode-mount").innerHTML, /second letter/);
});
test("cancelled or rejected deletion preserves the library and playing result", async () => {
  const { ctx, run } = setup();
  let requests = 0;
  run(
    "state.shows[0].episodes=[{id:'one',title:'letter',status:'ready'}];playback.episodeId='one';audio.src='saved.wav'",
  );
  ctx.fetch = async () => {
    requests++;
    return {
      ok: false,
      status: 409,
      json: async () => ({ message: "制作完成后可以删除" }),
    };
  };
  ctx.confirm = () => false;
  await run("deleteEpisode('one')");
  assert.equal(requests, 0);
  ctx.confirm = () => true;
  await run("deleteEpisode('one')");
  assert.equal(run("currentShow().episodes.length"), 1);
  assert.equal(run("audio.src"), "saved.wav");
  assert.equal(run("state.deleting.size"), 0);
  assert.match(run("state.notice.message"), /制作完成/);
});
test("late polling cannot resurrect a channel deleted while the user changed channels", async () => {
  const { ctx, run } = setup(),
    snapshot = deferred(),
    deletion = deferred();
  run(
    "state.shows.push({id:'other',episodes:[]});writeLocal('draft:channel',{wish:'remove this draft'});writeLocal('pending:channel',{request_id:'old'});state.tasks=[{id:'preview',showId:'channel',kind:'voice'},{id:'music',showId:'channel',kind:'bgm',status:'generating',style:'shared'}]",
  );
  ctx.fetch = (path, config) =>
    config?.method === "DELETE" ? deletion.promise : snapshot.promise;
  const polling = run("poll()"),
    removing = run("deleteChannel()");
  // Navigation is permitted while deletion is pending, without losing the new page.
  run("state.current='other'");
  deletion.resolve({ ok: true, json: async () => ({ ok: true }) });
  await removing;
  snapshot.resolve({
    ok: true,
    json: async () => ({
      shows: [
        { id: "channel", episodes: [] },
        { id: "other", episodes: [] },
      ],
    }),
  });
  await polling;
  assert.equal(run("state.shows.some(s=>s.id==='channel')"), false);
  assert.equal(run("state.current"), "other");
  assert.equal(run("readLocal('draft:channel',null)"), null);
  assert.equal(run("readLocal('pending:channel',null)"), null);
  assert.equal(run("state.tasks.length"), 1);
  assert.equal(run("state.tasks[0].showId"), null);
  assert.equal(run("state.tasks[0].kind"), "bgm");
});
test("deleting the selected channel does not recreate its saved draft during navigation", async () => {
  const { ctx, run } = setup();
  run(
    "state.presets={languages:[],difficulties:[],lengths:[],voices:[],music:[]};writeLocal('draft:channel',{wish:'old draft'})",
  );
  ctx.fetch = async () => ({ ok: true, json: async () => ({ ok: true }) });
  await run("deleteChannel()");
  assert.equal(run("state.current"), null);
  assert.equal(run("readLocal('draft:channel',null)"), null);
  assert.equal(run("state.shows.length"), 0);
});

function playlist(run) {
  run(
    "state.shows=[{id:'channel',episodes:[{id:'new',status:'ready',title:'New letter',url:'/new.wav'},{id:'failed',status:'failed',title:'Failed'},{id:'pending',status:'generating',title:'Pending'},{id:'old',status:'ready',title:'Old letter',url:'/old.wav'}]},{id:'other',episodes:[{id:'elsewhere',status:'ready',url:'/other.wav'}]}];state.current='channel'",
  );
}
test("channel playback follows ready list order and wraps within its own channel", async () => {
  const { run } = setup();
  playlist(run);
  await run("playSource('/new.wav','New letter',claimPlayback(),'new')");
  run("audio.ended=true");
  await run("audio.onended()");
  assert.equal(run("playback.episodeId"), "old");
  assert.equal(run("audio.src"), "/old.wav");
  run("audio.ended=true");
  await run("audio.onended()");
  assert.equal(run("playback.episodeId"), "new");
  assert.equal(run("audio.loop"), false);
});
test("single looping applies immediately without changing source, time, speed or pause state", async () => {
  const { run } = setup();
  playlist(run);
  await run("playSource('/new.wav','New letter',claimPlayback(),'new')");
  run(
    "audio.currentTime=12;audio.playbackRate=.75;audio.pause();setPlaybackMode('single')",
  );
  assert.equal(run("audio.loop"), true);
  assert.equal(run("audio.src"), "/new.wav");
  assert.equal(run("audio.currentTime"), 12);
  assert.equal(run("audio.playbackRate"), 0.75);
  assert.equal(run("audio.paused"), true);
  run('setPlaybackMode("channel")');
  assert.equal(run("audio.loop"), false);
  assert.equal(run("audio.paused"), true);
});
test("one ready episode repeats in channel mode and preserves the selected speed", async () => {
  const { run } = setup();
  run(
    "state.shows[0].episodes=[{id:'only',status:'ready',title:'Only letter',url:'/only.wav'}];$('playback-speed').value='0.75'",
  );
  await run("playSource('/only.wav','Only letter',claimPlayback(),'only')");
  run("audio.ended=true");
  await run("audio.onended()");
  assert.equal(run("playback.episodeId"), "only");
  assert.equal(run("audio.playbackRate"), 0.75);
});
test("preview audio never loops or enters the channel queue", async () => {
  const { run } = setup();
  playlist(run);
  run("setPlaybackMode('single')");
  await run(
    "playSource(new Blob(['preview']),'Voice preview',claimPlayback())",
  );
  assert.equal(run("audio.loop"), false);
  const token = run("playback.token");
  run("audio.ended=true");
  await run("audio.onended()");
  assert.equal(run("playback.token"), token);
  assert.equal(run("playback.episodeId"), null);
});
test("stale ended events and pauses cannot replace a new intent or restart stopped playback", async () => {
  const { ctx, run } = setup();
  playlist(run);
  await run(
    "playSource('/new.wav','New letter',claimPlayback(),'new');savedEnd=audio.onended",
  );
  await run("playSource('/old.wav','Old letter',claimPlayback(),'old')");
  run("audio.ended=true");
  await run("savedEnd()");
  assert.equal(run("playback.episodeId"), "old");
  run("audio.ended=false;audio.pause()");
  await run("audio.onended()");
  assert.equal(run("audio.paused"), true);
  run("stopPlayback();audio.ended=true");
  await run("savedEnd()");
  assert.equal(run("playback.episodeId"), null);
  assert.equal(run("audio.onended"), null);
});
test("removed playing episode stops looping and a removed next episode is skipped", async () => {
  const { run } = setup();
  playlist(run);
  await run("playSource('/new.wav','New letter',claimPlayback(),'new')");
  run(
    "state.shows[0].episodes=state.shows[0].episodes.filter(e=>e.id!=='old');audio.ended=true",
  );
  await run("audio.onended()");
  assert.equal(run("playback.episodeId"), "new");
  run(
    "setPlaybackMode('single');state.shows[0].episodes=[];reconcilePlayback()",
  );
  assert.equal(run("audio.loop"), false);
  assert.equal(run('audio.hasAttribute("src")'), false);
});
test("playback mode is restored after reload with a safe default for invalid saved values", () => {
  const { run, storage } = setup();
  run("setPlaybackMode('single')");
  assert.equal(storage.get("diyfm:playback-mode"), '"single"');
  const restored = setup(Object.fromEntries(storage));
  assert.equal(restored.run("state.playbackMode"), "single");
  assert.equal(
    setup({ "diyfm:playback-mode": '"unexpected"' }).run("state.playbackMode"),
    "channel",
  );
});
test("changing interface language preserves playback, Key, job state, drafts and unsaved models", async () => {
  const { createI18n } = await import("../static/i18n.mjs");
  const { newVault, DEFAULT_MODELS } = await import("../static/gemini.mjs");
  const { PRESETS } = await import("../static/presets.mjs");
  const vault = newVault();
  vault.set("AQ." + "synthetic-test-only-key".repeat(3));
  let cleared = 0;
  const ui = createI18n();
  const { ctx, run, elements } = setup({}, ui, {
    fetch: () => new Promise(() => {}),
    clearKey: () => {
      cleared++;
      vault.clear();
    },
  });
  ctx.testPresets = PRESETS;
  ctx.document.querySelector = (sel) =>
    sel === "[name='series-theme']:checked" ? { value: "custom" } : null;
  run(`state.presets=testPresets; state.shows[0].title='保留原文'; state.shows[0].language='ja'; state.shows[0].theme_id='custom'; state.settingsDirty=true; state.submitting=true;
    writeLocal('draft:channel',{language:'ja',theme_id:'custom',custom_theme:'  My wish 原文を保つ  ',wish:'  My wish 原文を保つ  ',description:'  My wish 原文を保つ  ',revision:0});
    $('language').value='ja'; $('custom-theme').value='  My wish 原文を保つ  '; $('channel-title').value='保留原文'; $('difficulty').value='basic'; $('length').value='SHORT'; $('set-llm').value='gemini-unsaved'; $('host').value='Kore'; $('guest').value='Puck'; $('music').value='none';
    audio.src='blob:saved'; audio.currentTime=9; audio.playbackRate=1.25; audio.paused=false; playback.episodeId='episode'; playback.token=7;`);
  const beforeKey = vault.snapshot(DEFAULT_MODELS).key;
  run("setInterfaceLanguage('ja')");
  assert.equal(ctx.document.documentElement.lang, "ja");
  assert.equal(run("audio.src"), "blob:saved");
  assert.equal(run("audio.currentTime"), 9);
  assert.equal(run("audio.playbackRate"), 1.25);
  assert.equal(run("audio.paused"), false);
  assert.equal(run("playback.token"), 7);
  assert.equal(run("state.submitting"), true);
  assert.equal(run("state.settingsDirty"), true);
  assert.equal(elements.get("set-llm").value, "gemini-unsaved");
  assert.equal(elements.get("language").value, "ja");
  assert.equal(run("readLocal('draft:channel',{}).wish"), "My wish 原文を保つ");
  assert.equal(run("readLocal('draft:channel',{}).theme_id"), "custom");
  assert.equal(run("state.shows[0].title"), "保留原文");
  assert.equal(cleared, 0);
  assert.equal(vault.snapshot(DEFAULT_MODELS).key, beforeKey);
});
test("localized transcript rendering preserves escaped original script and input", async () => {
  const {createI18n}=await import('../static/i18n.mjs');
  const ui=createI18n(); ui.setLocale('ja');
  const {ctx,run,elements}=setup({},ui);
  ctx.transcriptFixture={script:'Host: <script>alert(1)</script>\nGuest: 日本語。',expressions:['<em>'],sources:[],input:{wish:'原文 <b>keep</b>'}};
  run("state.transcripts.set('original',Promise.resolve(transcriptFixture))");
  await run("loadTranscript('original')");
  const markup=elements.get('transcript-original').innerHTML;
  assert.match(markup,/Host: &lt;script&gt;alert\(1\)&lt;\/script&gt;\nGuest: 日本語。/);
  assert.match(markup,/原文 &lt;b&gt;keep&lt;\/b&gt;/);
  assert.match(markup,/習得を示すものではありません/);
  assert.doesNotMatch(markup,/<script>|<b>keep/);
});

test("saving outside the composer uses the retained draft instead of empty defaults", () => {
  const { ctx, run } = setup();
  run("Object.assign(state.shows[0],{language:'ja',wish:'saved preference',host_voice:'Zephyr',length:'LONG',revision:7});writeLocal('draft:channel',{language:'ja',wish:'unsaved preference',difficulty:'advanced',length:'MEDIUM',host_voice:'Charon',guest_voice:'Puck',music_style:'none',revision:7})");
  const original = ctx.document.getElementById;
  ctx.document.getElementById = id => id === 'wish-form' ? null : original(id);
  const values = run("formValues()");
  assert.equal(values.wish, 'unsaved preference');
  assert.equal(values.language, 'ja');
  assert.equal(values.host_voice, 'Charon');
  assert.equal(values.music_style, 'none');
  assert.equal(values.revision, 7);
});

test("episode changes refresh the listening header count without replacing the editor", () => {
  const { run, elements } = setup();
  run("state.shows[0].episodes=[{id:'one',status:'ready',title:'First'},{id:'two',status:'ready',title:'Second'}];renderEpisodes()");
  assert.match(elements.get('channel-meta').textContent,/2/);
  run("state.shows[0].episodes.splice(0,1);renderEpisodes()");
  assert.match(elements.get('channel-meta').textContent,/1/);
});

test('leaving the homepage while a sample loads cancels playback intent and keeps the result reusable', async () => {
  const pending = deferred();
  let loads = 0;
  const backend = { fetch: () => new Promise(() => {}), featured: () => { loads++; return pending.promise; } };
  const f = setup({}, undefined, backend);
  f.run('state.current=null; state.creating=false; renderStudio()');
  assert.match(f.elements.get('studio').innerHTML, /play-featured/);
  const playing = f.elements.get('play-featured').onclick();
  f.run('stopPlayback(); state.view="settings"');
  pending.resolve({ id: 'featured_en', title: 'Sample', script: 'Host: Hello.', summary: 'A sample.', language: 'en', difficulty: 'beginner', duration_seconds: 5, url: 'blob:sample' });
  await playing;
  assert.equal(loads, 1);
  assert.equal(f.elements.get('shared-audio').src, undefined);
  assert.equal(f.run('playback.episodeId'), null);
  f.run('state.view="studio"; renderStudio()');
  assert.match(f.elements.get('studio').innerHTML, /data-play="featured_en"/);
  assert.equal(loads, 1);
});

test('homepage playback supplies a native queue and keeps samples out of library looping', async () => {
  const f = setup();
  let context, allowed;
  f.elements.get('shared-audio').setContext = value => { context = value; };
  f.elements.get('shared-audio').reconcile = value => { allowed = value; };
  f.run('state.featured.set("ja", {id:"featured_ja",url:"blob:ja"}); state.playbackMode="single"');
  await f.run('playSource("blob:ja", "Sample", claimPlayback(), "featured_ja")');
  assert.equal(context.sample, true);
  assert.equal(context.queue.length, 1);
  assert.equal(context.queue[0].id, 'featured_ja');
  assert.ok(allowed.includes('featured_ja'));
  assert.equal(f.elements.get('shared-audio').loop, false);
});

test("custom music previews keep the newest playback intent and cache distinct keyword/model inputs", async () => {
  const { ctx, run } = setup();
  ctx.DIYFM_MUSIC = await import("../static/music.mjs");
  const pending = [deferred(), deferred(), deferred()];
  let calls = 0;
  ctx.fetch = () => pending[calls++].promise;
  run("$('music').value='custom';$('music-keywords').value='心碎'");
  const a = run("previewMusic()");
  run("$('music-keywords').value='史诗般宏大'");
  const b = run("previewMusic()");
  pending[1].resolve(response()); await b;
  const source = run("audio.src");
  pending[0].resolve(response()); await a;
  assert.equal(run("audio.src"), source);
  assert.equal(run("bgmCache.size"), 2);
  run("$('music-keywords').value='心碎'"); await run("previewMusic()");
  assert.equal(calls, 2);
  run("state.settings.settings.lyria_model='changed-model'");
  const c = run("previewMusic()");
  assert.equal(calls, 3);
  pending[2].resolve(response()); await c;
});

test("make next on an imported channel opens setup before Key or generation checks", async()=>{
  const {PRESETS}=await import('../static/presets.mjs');
  const {ctx,run,elements}=setup({},undefined,{hasKey:()=>false});ctx.testPresets=PRESETS;
  run("state.presets=testPresets;state.shows[0]={id:'channel',title:'Imported',language:'en',difficulty:'basic',length:'SHORT',host_voice:'Kore',guest_voice:'Puck',music_style:'none',wish:'',setup_required:true,episodes:[]};state.tab='listen'");
  await run('makeEpisode()');
  assert.equal(run('state.tab'),'compose');
  assert.match(elements.get('studio').innerHTML,/id="wish-form"/);
  assert.match(elements.get('studio').innerHTML,/补全一次/);
  assert.equal(elements.get('make').textContent,'保存栏目设定');
  assert.equal(run('state.submitting'),false);
});

test('phone navigation preserves finished audio and its intent while leaving a preview stops it',()=>{
  const {ctx,run}=setup();ctx.window.matchMedia=()=>({matches:true});
  run("playback.episodeId='saved';playback.token=11;audio.src='blob:saved';audio.paused=false;audio.currentTime=23;setView('settings')");
  assert.equal(run('audio.src'),'blob:saved');assert.equal(run('audio.currentTime'),23);assert.equal(run('playback.token'),11);assert.equal(run('audio.paused'),false);
  run("playback.episodeId=null;playback.waiting=true;setView('resources')");
  assert.equal(run('audio.hasAttribute(\"src\")'),false);assert.equal(run('playback.waiting'),false);assert.equal(run('playback.token'),12);
});
test('phone system back returns from settings without losing saved playback and backgrounds only at library root',()=>{
  const {ctx,run}=setup();ctx.window.matchMedia=()=>({matches:true});
  run("state.view='settings';state.phoneLibrary=true;playback.episodeId='saved';audio.src='blob:saved';audio.paused=false");
  assert.equal(run('phoneBack()'),true);assert.equal(run('state.view'),'studio');assert.equal(run('audio.paused'),false);
  assert.equal(run('phoneBack()'),false);
});

test("the same transcript highlights independently in the page and full player", () => {
  const { ctx, run } = setup();
  ctx.DIYFM_TRANSCRIPT = { cueAt: () => 0 };
  run(`
    playback.episodeId='shared';audio.paused=true;
    state.readers.set('shared',{cues:[{}],following:true,active:-1});
    globalThis.readerCopies=Array.from({length:2},()=>{
      const sentence={on:false,classList:{add(){sentence.on=true},remove(){sentence.on=false}},setAttribute(){},removeAttribute(){}};
      return {dataset:{reader:'shared'},sentence,querySelectorAll(){return sentence.on?[sentence]:[]},querySelector(selector){return selector==='[data-cue="0"]'?sentence:null}};
    });
    document.querySelectorAll=selector=>selector==='[data-reader]'?readerCopies:[];
    updateTranscriptHighlight();
  `);
  assert.deepEqual(Array.from(ctx.readerCopies, r => r.sentence.on), [true, true]);
  run("playback.episodeId='other';updateTranscriptHighlight()");
  assert.deepEqual(Array.from(ctx.readerCopies, r => r.sentence.on), [false, false]);
});

test('failed attempts do not consume episode ordinals, including retry success', () => {
  const { ctx, run } = setup();
  ctx.ordinalShow = { episodes: [
    { id: 'second', status: 'ready', created_at: '2026-12-08T04:00:00Z' },
    { id: 'first', status: 'ready', created_at: '2026-12-08T03:00:00Z', retry_of: 'failed-one' },
    { id: 'failed-two', status: 'failed', created_at: '2026-12-08T02:00:00Z' },
    { id: 'failed-one', status: 'failed', created_at: '2026-12-08T01:00:00Z' },
  ] };
  assert.equal(run("episodeOrdinal(ordinalShow, 'first')"), 1);
  assert.equal(run("episodeOrdinal(ordinalShow, 'second')"), 2);
  assert.equal(run("episodeOrdinal(ordinalShow, 'failed-one')"), 0);
  ctx.ordinalShow.episodes.unshift({ id: 'pending', status: 'generating' });
  assert.equal(run("episodeOrdinal(ordinalShow, 'pending')"), 3);
});

test('reading a draft before audio completes does not cache its missing duration', async () => {
  const { ctx, run, elements } = setup();
  let reads = 0;
  ctx.fetch = async () => ({ ok: true, json: async () => ++reads === 1
    ? { script: 'Host: Hello.', status: 'generating' }
    : { script: 'Host: Hello.', status: 'ready', duration_seconds: 5, language: 'en' } });
  ctx.DIYFM_TRANSCRIPT = { transcriptCues: (_script, duration) => duration > 0 ? [{ speaker: 'Host', text: 'Hello.', start: 0, end: duration }] : [] };
  elements.set('transcript-draft', { textContent: '', innerHTML: '' });
  await run("loadTranscript('draft')");
  assert.match(elements.get('transcript-draft').innerHTML, /<pre>/);
  await run("loadTranscript('draft')");
  assert.equal(reads, 2);
  assert.match(elements.get('transcript-draft').innerHTML, /data-cue="0"/);
  await run("listeningTranscript('draft')");
  assert.equal(reads, 2, 'completed transcript remains reusable across readers');
});

test('a legacy transcript uses current episode duration without borrowing another track duration', () => {
  const { ctx, run } = setup();
  ctx.DIYFM_TRANSCRIPT = { transcriptCues: (_script, duration) => duration > 0 ? [{ speaker: 'Host', text: 'Hello.', start: 0, end: duration }] : [] };
  run("state.shows[0].episodes=[{id:'legacy',status:'ready',duration_seconds:7}];audio.duration=100;playback.episodeId='other'");
  assert.match(run("readerMarkup('legacy',{script:'Host: Hello.'})"), /data-cue="0"/);
  assert.equal(run("state.readers.get('legacy').duration"), 7);
  assert.match(run("readerMarkup('unknown',{script:'Host: Hello.'})"), /<pre>/);
});

test('legacy readers opened before playback both gain cues when their own media duration arrives', async () => {
  const { transcriptCues, cueAt } = await import('../static/transcript.mjs');
  const { ctx, run } = setup();
  ctx.DIYFM_TRANSCRIPT = { transcriptCues, cueAt };
  run(`
    readerMarkup('old',{script:'Host: Hello. Welcome back!',language:'en'});
    globalThis.oldReaders=Array.from({length:2},()=>({
      dataset:{reader:'old'},innerHTML:'',
      querySelectorAll(){return []},querySelector(){return null}
    }));
    document.querySelectorAll=selector=>selector==='[data-reader]'?oldReaders:[];
    playback.episodeId='other';audio.duration=50;audio.paused=true;
    updateTranscriptHighlight();
  `);
  assert.equal(run("state.readers.get('old').cues.length"), 0);
  run("playback.episodeId='old';audio.duration=10;updateTranscriptHighlight()");
  assert.equal(run("state.readers.get('old').cues.length"), 2);
  for (const reader of ctx.oldReaders) assert.match(reader.innerHTML, /data-cue="1"/);
  assert.equal(run("state.readers.get('old').cues[1].end"), 10);
});

test('generation draft → finished audio → page and player share a refreshed timed transcript', async () => {
  const { indexedDB } = await import('fake-indexeddb');
  const { Library } = await import('../static/library.mjs');
  const { createBrowserAPI } = await import('../static/browser-api.mjs');
  const { transcriptCues, cueAt } = await import('../static/transcript.mjs');
  const speaking = deferred(), release = deferred();
  const backend = createBrowserAPI({
    library: new Library({ indexedDB, name: 'reader-job-' + crypto.randomUUID() }),
    editor: async () => ({ title: 'A letter', summary: 'A small story', script: 'Host: Hello.\nGuest: Welcome.',
      turns: [{ speaker: 'Host', text: 'Hello.' }, { speaker: 'Guest', text: 'Welcome.' }], review: { passed: true } }),
    synthesize: async () => { speaking.resolve(); await release.promise; return [{ mime: 'audio/L16;rate=24000', data: Buffer.alloc(24000).toString('base64') }]; },
  });
  try {
    await backend.ready;
    await backend.setKey('unit-test-only-key-' + 'a'.repeat(30));
    const request = async (path, body) => (await backend.fetch(path, body ? { method: 'POST', body: JSON.stringify(body) } : undefined)).json();
    const { show } = await request('/api/shows', { title: 'Campus Radio', theme_id: 'custom', wish: 'Warm stories about campus life', language: 'en', music_style: 'none' });
    const { episode } = await request(`/api/shows/${show.id}/episodes`, { request_id: 'reader-job-01' });
    await speaking.promise;
    const { ctx, run, elements } = setup({}, undefined, { fetch: (path, options) => path.endsWith('/transcript') ? backend.fetch(path, options) : new Promise(() => {}) });
    ctx.DIYFM_TRANSCRIPT = { transcriptCues, cueAt };
    ctx.testEpisodeId = episode.id;
    elements.set('transcript-' + episode.id, { innerHTML: '', textContent: '' });
    await run('loadTranscript(testEpisodeId)');
    assert.match(elements.get('transcript-' + episode.id).innerHTML, /<pre>/);
    release.resolve();
    const deadline = Date.now() + 3000;
    let saved;
    do {
      saved = (await request('/api/shows')).shows[0].episodes[0];
      if (saved.status !== 'generating') break;
      await new Promise(resolve => setTimeout(resolve, 5));
    } while (Date.now() < deadline);
    assert.equal(saved.status, 'ready');
    await run('loadTranscript(testEpisodeId)');
    const data = await run('listeningTranscript(testEpisodeId)');
    assert.equal(data.status, 'ready');
    assert.deepEqual(data.transcript_timing.durations, [.5, .5]);
    assert.match(elements.get('transcript-' + episode.id).innerHTML, /data-cue="1"/);
    assert.equal(run('state.readers.get(testEpisodeId).cues.length'), 2);
    const { readWav } = await import('../static/audio.mjs');
    const audio = readWav(await (await fetch(saved.url)).arrayBuffer());
    assert.ok(Math.abs(audio.pcm.length / audio.rate - data.duration_seconds) < .001);
  } finally { release.resolve(); backend.dispose(); }
});
