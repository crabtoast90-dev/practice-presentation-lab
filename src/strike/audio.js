// Strike test sound. One audio clock runs everything: the band (four parts that always start together), hits and notes.
// "Heard time": a sound asked for at audio time x is heard later by the machine's output delay. toHeard / toAudio convert
// between the page clock (ms) and audio time so that what you HEAR lines up with what you see and when you press.
// Silent mode (?test): nothing plays; every sound is written to the log with its time, so the check can read the score.
const PARTS = ['drums', 'bass', 'guitar', 'melody'], OWN = ['e_verse', 'e_drop', 'r_verse', 'r_drop'], LAYERS = ['v_drums', 'v_bass', 'v_music', 'd_drums', 'd_bass', 'd_music', 'x_hat', 'x_arp', 'x_choir'], LONG = ['f_song', 'f_long', 'k_low', 'k_lift']; // the battle track; version D's song in two arrangements, version F's long song
const SFX = { palm: 'palm_strike', sword: 'sword_strike', swing: 'swing', flinch: 'flinch', windup: 'spell_windup', cast: 'spell_cast', spellhit: 'spell_hit', ko: 'knockout', win: 'win', loss: 'loss', button: 'button', beam: 'beam' };

export function createAudio(D, { silent, clock, P = { on: () => false, changed() {} } }) {
  const S = D.sound, beat = D.beatMs / 1000, bar = beat * D.beatsPerBar;
  const buf = {}, log = [], last = {};
  let ac = null, lim, hallIn, master, sfxBus, musicBus, duckG, meta = null, muted = false, K = null, loaded = false;
  const gains = {}, filters = {}, target = { ...S.full }; const packs = {}, got = new Set();
  let song = null;            // { t0: audio time of loop position 0, srcs }
  let pending = [];           // notes scheduled for a combo, so a miss can take back the ones not yet heard
  const live = new Set();

  if (!silent) {
    ac = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' });
    lim = ac.createDynamicsCompressor(); lim.threshold.value = -4; lim.knee.value = 2; lim.ratio.value = 14; lim.attack.value = 0.002; lim.release.value = 0.12;
    master = ac.createGain(); master.gain.value = S.master; master.connect(lim); lim.connect(ac.destination);
    sfxBus = ac.createGain(); sfxBus.connect(master);
    // a small hall for the tuned notes, so they sit in the same room as the band
    const hall = ac.createConvolver(), n = Math.floor(ac.sampleRate * 1.3), ir = ac.createBuffer(2, n, ac.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); let y = 0; for (let i = 0; i < n; i++) { y += 0.35 * (Math.random() * 2 - 1 - y); d[i] = y * Math.exp((-5.5 * i) / n) * Math.min(1, i / 400); } }
    hall.buffer = ir; hallIn = ac.createGain(); hallIn.gain.value = S.hall; hallIn.connect(hall); hall.connect(master);
    // the low thump under every hit: a tone falling fast from high to low
    const tn = Math.floor(ac.sampleRate * 0.26), th = ac.createBuffer(1, tn, ac.sampleRate), td = th.getChannelData(0); let ph = 0;
    for (let i = 0; i < tn; i++) { const t = i / ac.sampleRate; ph += (6.2832 * (55 + 190 * Math.exp(-t / 0.028))) / ac.sampleRate; td[i] = Math.tanh(1.6 * Math.sin(ph)) * Math.exp(-t / 0.075) * Math.min(1, i / 40); }
    buf.thump = { b: th, off: 0 };
    musicBus = ac.createGain(); musicBus.gain.value = S.music; duckG = ac.createGain(); musicBus.connect(duckG); duckG.connect(master);
    for (const p of PARTS) { gains[p] = ac.createGain(); gains[p].connect(musicBus); }
    const lp = filters.drums = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 20000; lp.Q.value = 0.5; gains.drums.disconnect(); gains.drums.connect(lp); lp.connect(musicBus);
    const hp = filters.own = ac.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 20; hp.Q.value = 0.7; hp.connect(musicBus); // the build of version D thins the low end out
    for (const p of [...OWN, ...LAYERS, ...LONG]) { gains[p] = ac.createGain(); gains[p].gain.value = 0; gains[p].connect(hp); }
  }
  // version G: the song answers a hit by itself. air = it brightens for a moment, throwG = a short echo of it rings out
  let air, throwG; if (!silent) {
    air = ac.createBiquadFilter(); air.type = 'highshelf'; air.frequency.value = 2500; gains.f_long.disconnect(); gains.f_long.connect(air); air.connect(filters.own);
    throwG = ac.createGain(); throwG.gain.value = 0; const hp2 = ac.createBiquadFilter(), dl = ac.createDelay(1), fb = ac.createGain(); hp2.type = 'highpass'; hp2.frequency.value = 500; dl.delayTime.value = beat * 0.75; fb.gain.value = 0.42;
    gains.f_long.connect(throwG); throwG.connect(hp2); hp2.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(musicBus);
  }
  // version H, "Instant press": the limiter holds every sound back 6 ms to look ahead. Your own hits go round it, straight to a soft
  // ceiling that adds no delay, and the rest is asked for that much earlier, so the song you hear and the squares you see agree.
  let own, ceil, limLag = 0; const tight = () => !silent && P.on('tight');
  if (!silent) {
    own = ac.createGain(); own.gain.value = S.master * D.polish.tight.makeup; const half = ac.createGain(); half.gain.value = 0.5; ceil = ac.createWaveShaper();
    const N = 8193, cv = new Float32Array(N), knee = 0.86; for (let i = 0; i < N; i++) { const x = ((i / (N - 1)) * 2 - 1) * 2, a = Math.abs(x); cv[i] = Math.sign(x) * (a < knee ? a : knee + (0.98 - knee) * Math.tanh((a - knee) / (0.98 - knee))); }
    ceil.curve = cv; own.connect(half); half.connect(ceil); let routed = false;
    P.changed(() => { const w = tight(); if (w === routed) return; routed = w; lim.disconnect(); if (w) { lim.connect(half); ceil.connect(ac.destination); } else { ceil.disconnect(); lim.connect(ac.destination); } readings.length = 0; });
    (async () => { const o = new OfflineAudioContext(1, 4800, 48000), l = o.createDynamicsCompressor(), s = o.createConstantSource(), g = o.createGain(); for (const p of ['threshold', 'knee', 'ratio', 'attack', 'release']) l[p].value = lim[p].value; g.gain.value = 0.05; s.connect(g); g.connect(l); l.connect(o.destination); s.start(); const d = (await o.startRendering()).getChannelData(0), i = d.findIndex((x) => x > 0.01); if (i > 0 && i < 1000) limLag = i / 48000; })().catch(() => {}); // measured, in case a browser differs
  }
  let shelf = 0; function shine(db, at = 0) { if (db === shelf) return; shelf = db; if (!silent) air.gain.setTargetAtTime(db, Math.max(at, aNow()), 0.02); } // version H: how bright the song is between hits
  function plain() { if (!shelf) return; shelf = 0; if (!silent) { const t = aNow(); air.gain.cancelScheduledValues(t); air.gain.setTargetAtTime(0, t, 0.02); } } // a new fight: no brightness left over from the last one
  function answer({ air: up, ms, echo, echoMs }, at = 0) {
    const t = Math.max(at, aNow()); log.push({ name: 'answer', t: +t.toFixed(4), ms: +(t * 1000 - (K ?? 0) * 1000).toFixed(1), echo }); if (silent) return;
    air.gain.cancelScheduledValues(t); air.gain.setTargetAtTime(up + shelf * 0.5, t, 0.004); air.gain.setTargetAtTime(shelf, t + ms / 1000, 0.08);
    throwG.gain.cancelScheduledValues(t); throwG.gain.setTargetAtTime(echo, t, 0.004); throwG.gain.setTargetAtTime(0, t + echoMs / 1000, 0.012);
  }
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch { /* older phones: the ring switch still mutes the page */ }
  const aNow = () => (silent ? clock() / 1000 : ac.currentTime);

  // ---- which moment is being heard right now
  const readings = [];
  function sync() {
    if (silent) { K = 0; return; }
    if (ac.state !== 'running') return;
    const p = performance.now();
    let k = ac.currentTime - p / 1000 - (ac.outputLatency || ac.baseLatency || 0.01);
    const o = ac.getOutputTimestamp?.();
    if (o && o.contextTime > 0 && o.performanceTime > 0) {
      const k2 = o.contextTime - o.performanceTime / 1000, lag = ac.currentTime - p / 1000 - k2;
      if (lag > -0.005 && lag < 0.6) k = k2;
    }
    readings.push(k); if (readings.length > 60) readings.shift();
    K = [...readings].sort((a, b) => a - b)[readings.length >> 1] + (performance.now() - clock()) / 1000 - (tight() ? limLag : 0); // the middle reading: steady against jumps
  }
  const toAudio = (ms) => ms / 1000 + K;
  const toHeard = (t) => (t - K) * 1000;
  const lagMs = () => (silent || K === null ? 0 : Math.max(0, (aNow() - toAudio(clock())) * 1000));

  async function grab(url) { for (let i = 0; ; i++) { try { const r = await fetch(url); if (r.ok) return r; if (i) return r; } catch (e) { if (i) throw e; } await new Promise((r) => setTimeout(r, 500)); } } // one hiccup of the network is not a failure
  async function load(progress = () => {}) {
    if (silent) { loaded = true; return; }
    meta = await (await grab('strike/audio/sounds.json')).json();
    const sfx = await (await grab('audio/sfx.json')).json();
    const jobs = Object.keys(meta.files).filter((n) => !PARTS.includes(n)).map((n) => [n, `strike/audio/${n}.mp3`, true]);
    for (const [n, id] of Object.entries(SFX)) sfx[id].forEach((t, i) => jobs.push([`${n}_${i}`, t.file, false]));
    let done = 0;
    await Promise.all(jobs.map(async ([n, url, marked]) => {
      const r = await grab(url); if (!r.ok) throw new Error(`sound failed to load: ${url} (${r.status})`);
      const b = await ac.decodeAudioData(await r.arrayBuffer());
      buf[n] = { b, off: marked ? start(b) : lead(b), midi: meta.files[n]?.midi };
      progress(++done / jobs.length);
    }));
    loaded = true;
  }
  // the battle track is 2 MB that only versions A to C play: fetched when one of them is picked, or once everything else is in
  const loadBand = () => (packs.band ??= (async () => {
    if (!silent) { await Promise.all(PARTS.map(async (n) => { const r = await fetch(`strike/audio/${n}.mp3`); if (!r.ok) throw new Error(`sound failed to load: ${n} (${r.status})`); const b = await ac.decodeAudioData(await r.arrayBuffer()); buf[n] = { b, off: start(b), midi: meta.files[n]?.midi }; })); chorusLoop(); }
    got.add('band');
  })().catch((e) => { packs.band = null; throw e; }));
  // her electronic sounds come after the page is ready, so they cost the first load nothing: the hits, then the song a version needs
  const packOf = (v) => ({ F: 'song', G: 'long', H: 'long', I: 'long', J: 'long', K: 'long', L: 'long' })[v] || 'stems';
  let songIn = 0; // how much of the long song has arrived, 0 to 1
  async function counted(r) { const all = +r.headers.get('content-length') || 0, rd = r.body?.getReader(); if (!rd) return r.arrayBuffer(); const parts = []; let n = 0; for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); n += value.length; if (all) songIn = Math.min(1, n / all); } songIn = 1; const o = new Uint8Array(n); let i = 0; for (const p of parts) { o.set(p, i); i += p.length; } return o.buffer; }
  const loadPack = (pack) => (packs[pack] ??= (async () => {
    if (!silent) { const m = await (await grab('strike/audio/sounds2.json')).json(), kind = (f) => f.pack || (f.loop ? 'stems' : 'hit');
      await Promise.all(Object.keys(m.files).filter((n) => kind(m.files[n]) === pack).map(async (n) => { const r = await grab(`strike/audio/${n}.mp3`); if (!r.ok) throw new Error(`sound failed to load: ${n} (${r.status})`); const b = await ac.decodeAudioData(await (n === 'f_long' ? counted(r) : r.arrayBuffer())); buf[n] = { b, off: start(b), midi: m.files[n].midi, loop: m.files[n].loop }; })); }
    got.add(pack);
  })().catch((e) => { packs[pack] = null; throw e; }));
  const loadOwn = (v) => 'ABC'.includes(v) ? loadBand() : Promise.all([loadPack('hit'), loadPack(packOf(v)), ...('HIJKL'.includes(v) ? [loadPack('polish')] : []), ...('KL'.includes(v) ? [loadPack('two')] : [])]);
  // round 2's battle loop: only the two chorus sections, joined end to end, so strings and brass are always there to bring out
  function chorusLoop() {
    for (const p of PARTS) { const { b, off } = buf[p], r = b.sampleRate, n = Math.round(8 * bar * r), f = Math.round(0.01 * r), o = ac.createBuffer(b.numberOfChannels, 2 * n + f, r), from = S.chorusBars.map((k) => Math.round((off + k * bar) * r));
      for (let c = 0; c < b.numberOfChannels; c++) { const x = b.getChannelData(c), y = o.getChannelData(c); for (let s = 0; s < 2; s++) { const a = from[s], z = from[1 - s]; for (let i = 0; i < n; i++) { const w = Math.max(0, i - (n - f)) / f; y[s * n + i] = x[a + i] * (1 - w) + (w ? x[z - n + i] * w : 0); } } y.copyWithin(2 * n, 0, f); }
      buf['c_' + p] = { b: o, off: 0, loop: (2 * n) / r }; }
  }
  function start(b) { // find the marker click, then the content a fixed step after it
    const d = b.getChannelData(0), n = Math.floor(0.12 * b.sampleRate); let k = 0;
    for (let i = 0; i < Math.min(n, d.length); i++) if (Math.abs(d[i]) > Math.abs(d[k])) k = i;
    if (k / b.sampleRate > 0.09) k = 0.03 * b.sampleRate; // no click found: trust the file's own timing
    return k / b.sampleRate + meta.content - meta.click;
  }
  function lead(b) { const d = b.getChannelData(0); for (let i = 0; i < Math.min(8192, d.length); i++) if (Math.abs(d[i]) > 1e-3) return Math.max(0, i - 8) / b.sampleRate; return 0; }

  // ---- one sound. when = audio time (default now). midi = play it at that note. group = can be taken back by cancel().
  function play(name, { when = 0, gain = 1, midi = null, dur = 0, from = 0, pan = 0, group = null, tag = null, vary = true, own: mine = false } = {}) {
    const t = Math.max(when, aNow());
    let key = name;
    if (SFX[name]) { let i = Math.floor(Math.random() * 3); if (i === last[name]) i = (i + 1) % 3; last[name] = i; key = `${name}_${i}`; }
    const e = { name, t: +t.toFixed(4), ms: +(t * 1000 - (K ?? 0) * 1000).toFixed(1), midi, gain: +gain.toFixed(2), group, tag, asked: +clock().toFixed(1) };
    log.push(e); if (log.length > 4000) log.splice(0, 1000);
    if (group) pending.push(e);
    if (silent || ac.state !== 'running' || !buf[key]) return e;
    const { b, off, midi: base } = buf[key], src = ac.createBufferSource(), g = ac.createGain();
    src.buffer = b; src.playbackRate.value = midi !== null && base ? 2 ** ((midi - base) / 12) : SFX[name] && vary ? 2 ** (((Math.random() * 2 - 1) * 0.6) / 12) : 1;
    const to = mine && tight() ? own : sfxBus; g.gain.value = gain; src.connect(g);
    if (pan && ac.createStereoPanner) { const p = ac.createStereoPanner(); p.pan.value = pan; g.connect(p); p.connect(to); } else g.connect(to);
    if (midi !== null) g.connect(hallIn);
    src.start(t, off + from);
    if (dur) { g.gain.setValueAtTime(gain, t + dur); g.gain.setTargetAtTime(0, t + dur, 0.05); src.stop(t + dur + 0.35); }
    e.src = src; e.g = g; live.add(src); src.onended = () => { live.delete(src); e.src = null; };
    return e;
  }
  // version L: Ysolde's wind-up. A thin blade of tone with a breath of air under it, climbing an octave to `midi`, loudest at the press and gone just after.
  let gust = null; const YSOLDE = { climb: 2, tone: 0.3, breath: 0.5, open: [900, 5200], hiss: [900, 4200] };
  function riser(ctx, dest, t0, T, midi, gain) {
    const o = ctx.createOscillator(), o2 = ctx.createOscillator(), n = ctx.createBufferSource(), lp = ctx.createBiquadFilter(), bp = ctx.createBiquadFilter(), tg = ctx.createGain(), ng = ctx.createGain(), out = ctx.createGain(), f = 440 * 2 ** ((midi - 69) / 12), V = YSOLDE;
    if (!gust) { gust = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = gust.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    o.type = 'sawtooth'; o2.type = 'triangle'; o2.detune.value = 1206; n.buffer = gust; n.loop = true; lp.type = 'lowpass'; lp.Q.value = 2; bp.type = 'bandpass'; bp.Q.value = 1.4; tg.gain.value = V.tone; ng.gain.value = V.breath;
    const ramp = (q, a, b) => { q.setValueAtTime(a, t0); q.exponentialRampToValueAtTime(b, T); }; ramp(o.frequency, f / V.climb, f); ramp(o2.frequency, f / V.climb, f); ramp(lp.frequency, ...V.open); ramp(bp.frequency, ...V.hiss); ramp(out.gain, gain * 0.03, gain); out.gain.linearRampToValueAtTime(0.0001, T + 0.02);
    o.connect(tg); o2.connect(tg); tg.connect(lp); lp.connect(out); n.connect(bp); bp.connect(ng); ng.connect(out); out.connect(dest); for (const x of [o, o2, n]) { x.start(t0); x.stop(T + 0.04); } return out;
  }
  function windup(fromMs, toMs, midi, gain) { // page clock in, like the presses; returns a way to stop it at once
    const T = toAudio(toMs), t0 = Math.max(aNow() + 0.004, toAudio(fromMs)), e = { name: 'windup', t: +t0.toFixed(4), ms: +fromMs.toFixed(1), endMs: +toMs.toFixed(1), midi, gain, tag: 'windup', asked: +clock().toFixed(1) }; if (T - t0 < 0.05) return () => {};
    log.push(e); if (log.length > 4000) log.splice(0, 1000); if (silent || ac.state !== 'running') return () => { e.stopped = clock(); };
    const out = riser(ac, sfxBus, t0, T, midi, gain); return () => { e.stopped = clock(); const t = aNow(); out.gain.cancelScheduledValues(t); out.gain.setTargetAtTime(0, t, 0.006); };
  }
  // for the check: draw one wind-up off line and say when it was loudest, in ms after it began
  async function windupPeak(ms, midi) { const sr = 44100, ctx = new OfflineAudioContext(1, Math.ceil(sr * (ms + 300) / 1000), sr); riser(ctx, ctx.destination, 0.01, 0.01 + ms / 1000, midi, 1); const d = (await ctx.startRendering()).getChannelData(0), w = Math.round(sr * 0.012); let best = 0, at = 0; for (let i = 0; i < d.length - w; i += 64) { let e = 0; for (let j = 0; j < w; j += 2) e += d[i + j] ** 2; if (e > best) { best = e; at = i + w; } } return (at / sr) * 1000 - 10; }
  function cancel() { // take back every combo note not yet started; let sounding ones go quickly
    const now = aNow();
    for (const e of pending) {
      if (e.t > now + 0.004) { e.cancelled = true; try { e.src?.stop(0); } catch { /* not started */ } }
      else if (e.src && (e.tag === 'motif' || e.tag === 'riser')) { e.g.gain.cancelScheduledValues(now); e.g.gain.setTargetAtTime(0, now, 0.04); }
    }
    pending = [];
  }
  const VOICES = { horn: ['horn_b', 'horn_e'], brass: ['brass_e', 'brass_a'], str: ['str_b', 'str_e'], bell: ['bell_b', 'bell_e'], choir: ['choir_e'], saw: ['e_saw_lo', 'e_saw_hi'], pluck: ['e_pluck'] };
  const BASE = { horn_b: 59, horn_e: 64, brass_e: 64, brass_a: 69, str_b: 71, str_e: 76, bell_b: 83, bell_e: 88, choir_e: 64, e_saw_lo: 57, e_saw_hi: 69, e_pluck: 76 };
  function note(voice, midi, opts = {}) { // the recorded pitch nearest to the note wanted
    const n = VOICES[voice].reduce((a, c) => (Math.abs(BASE[c] - midi) < Math.abs(BASE[a] - midi) ? c : a));
    return play(n, { ...opts, midi });
  }

  // ---- the band
  // every music source still sounding, so a second change of song before the first has happened leaves nothing behind
  const music = new Set();
  function track(s) { music.add(s); s.src.onended = () => music.delete(s); return s; }
  function retire(t, fade) { for (const s of music) if (!(s.until <= t)) { s.until = t; s.g.gain.cancelScheduledValues(t); fade(s); } }
  function songAt(t) { return song ? (t - song.t0) / beat : 0; }                 // beats since the loop's start (not wrapped)
  function nextBar(t, beats = D.beatsPerBar) { const u = beats * beat; return song ? song.t0 + Math.ceil((t - song.t0) / u - 1e-6) * u : t; } // or the next beat
  function playFrom(barNo, at, quick = 0.012, set = 'band') { // all four parts start together at audio time `at`, on loop bar `barNo`
    if (!at) at = aNow(); // 0 = now
    const t = Math.max(at, aNow() + (silent ? 0 : 0.002)), late = t - at; // asked for late: join the bar where it should be by now
    const old = song; song = { set, t0: at - barNo * bar, srcs: [], at: t };
    log.push({ name: 'section', t: +t.toFixed(4), ms: +(t * 1000 - (K ?? 0) * 1000).toFixed(1), bar: barNo, set, late: +late.toFixed(4) });
    if (silent) return;
    retire(t, (s) => { s.g.gain.setValueAtTime(s.g.gain.value || 1, t); s.g.gain.linearRampToValueAtTime(0, t + quick); s.src.stop(t + quick + 0.01); });
    for (const p of set === 'own' ? OWN : set === 'layers' ? LAYERS : PARTS) {
      const { b, off, loop = meta.loopSeconds } = buf[set === 'chorus' ? 'c_' + p : p], src = ac.createBufferSource(), g = ac.createGain();
      src.buffer = b; src.loop = true; src.loopStart = off; src.loopEnd = off + loop;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + (old ? quick * 0.5 : 0.004)); src.connect(g); g.connect(gains[p]);
      src.start(t, off + ((barNo * bar + late) % loop)); song.srcs.push(track({ src, g }));
    }
  }
  // version F: skip to a block of the long song. It begins at audio time `at`; asked for late (or with `from`), it joins where it should be by then.
  function jump(m, at, { gain = 1, from = 0, tail = 0.004, name = '', look } = {}) {
    const t = Math.max(at + from, aNow() + (silent ? 0 : 0.002)), late = t - at; song = { set: 'long', t0: at - m.bar * bar, srcs: [], at: t };
    log.push({ name: 'section', t: +t.toFixed(4), ms: +(t * 1000 - (K ?? 0) * 1000).toFixed(1), block: name, bar: m.bar, set: 'long', late: +late.toFixed(4), gain: +gain.toFixed(3), look });
    if (silent) return;
    retire(t, (s) => { s.g.gain.setTargetAtTime(0, t, tail); s.src.stop(t + tail * 6); });
    const key = m.file || 'f_song', { b, off } = buf[key], src = ac.createBufferSource(), g = ac.createGain(), z = off + m.bar * bar, len = m.bars * bar; src.buffer = b;
    if (m.loop) { src.loop = true; src.loopStart = z; src.loopEnd = z + len; }
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + 0.006); src.connect(g); g.connect(gains[key]);
    src.start(t, z + (m.loop ? late % len : late)); if (!m.loop) src.stop(at + len + 0.02); song.srcs.push(track({ src, g }));
    for (const k of m.beside || []) { const w = buf[k], q = ac.createBufferSource(), h = ac.createGain(); q.buffer = w.b; h.gain.setValueAtTime(0, t); h.gain.linearRampToValueAtTime(gain, t + 0.006); q.connect(h); h.connect(gains[k]); q.start(t, w.off + m.bar * bar + late); q.stop(at + len + 0.02); song.srcs.push(track({ src: q, g: h })); } // version K: the same song's quiet and big parts run along, silent until they are faded in
  }
  // the song winds down like a record whose motor is cut: slower and lower until it stands still
  function windDown(secs) {
    const t = aNow(); log.push({ name: 'winddown', t: +t.toFixed(4), ms: +(t * 1000 - (K ?? 0) * 1000).toFixed(1), secs }); song = null; if (silent) return;
    retire(t, (s) => { s.src.playbackRate.setValueAtTime(1, t); s.src.playbackRate.linearRampToValueAtTime(0.02, t + secs); s.g.gain.setTargetAtTime(0, t + secs * 0.7, secs * 0.12); s.src.stop(t + secs * 1.4); });
  }
  const drop = (es, t) => { for (const e of es) if (e.t > t) { e.cancelled = true; try { e.src?.stop(0); } catch { /* not started */ } } }; // take back booked sounds later than t
  function stopSong() { if (!song) return; const t = aNow(); retire(t, (s) => { s.g.gain.setTargetAtTime(0, t, 0.05); s.src.stop(t + 0.4); }); song = null; }
  function mix(level, at = 0, tau = 0.012) {
    const t = Math.max(at, aNow());
    log.push({ name: 'mix', t: +t.toFixed(4), ms: +(t * 1000 - (K ?? 0) * 1000).toFixed(1), level: { ...level } });
    Object.assign(target, level); if (silent) return;
    for (const p of [...PARTS, ...OWN, ...LAYERS, ...LONG]) if (level[p] !== undefined) { gains[p].gain.cancelScheduledValues(t); gains[p].gain.setTargetAtTime(level[p], t, tau); }
    if (level.lowpass) { filters.drums.frequency.cancelScheduledValues(t); filters.drums.frequency.setTargetAtTime(level.lowpass, t, tau); }
    if (level.high) { filters.own.frequency.cancelScheduledValues(t); filters.own.frequency.setTargetAtTime(level.high, t, level.high > 30 ? Math.max(tau, 0.15) : tau); }
  }
  function duck({ to, holdMs, backMs }, at = 0) {
    const t = Math.max(at, aNow());
    log.push({ name: 'duck', t: +t.toFixed(4), ms: +(t * 1000 - (K ?? 0) * 1000).toFixed(1), to }); if (silent) return;
    duckG.gain.cancelScheduledValues(t); duckG.gain.setTargetAtTime(to, t, 0.006); duckG.gain.setTargetAtTime(1, t + holdMs / 1000, backMs / 3000);
  }
  function unduck(at = 0) { const t = Math.max(at, aNow()); log.push({ name: 'unduck', t: +t.toFixed(4), ms: +(t * 1000 - (K ?? 0) * 1000).toFixed(1) }); if (silent) return; duckG.gain.cancelScheduledValues(t); duckG.gain.setTargetAtTime(1, t, 0.004); }
  return {
    fresh() { readings.length = 0; }, get live() { return silent || ac.state === 'running'; }, get songIn() { return songIn; }, load, loadOwn, unduck, shine, plain, windDown, drop, answer, jump, ownReady: (v) => silent || ('ABC'.includes(v) ? got.has('band') : got.has('hit') && got.has(packOf(v)) && (!'HIJKL'.includes(v) || got.has('polish')) && (!'KL'.includes(v) || got.has('two'))), sync, play, note, windup, windupPeak, cancel, songAt, nextBar, playFrom, stopSong, mix, duck, toAudio, toHeard, lagMs, log, bar, beat,
    now: aNow,
    async unlock() { if (!silent && ac.state !== 'running') await ac.resume(); },
    pause() { if (!silent) ac.suspend(); }, resume() { readings.length = 0; if (!silent) ac.resume(); },
    setMuted(m) { muted = m; if (silent) return; master.gain.setTargetAtTime(m ? 0 : S.master, ac.currentTime, 0.01); own.gain.setTargetAtTime(m ? 0 : S.master * D.polish.tight.makeup, ac.currentTime, 0.01); },
    get muted() { return muted; }, get ctx() { return ac; }, get out() { return tight() ? ceil : lim; }, get loaded() { return loaded; }, get ready() { return silent || (loaded && ac.state === 'running' && K !== null); },
    state: () => ({ running: silent ? 'silent' : ac.state, K, lagMs: +lagMs().toFixed(1), base: ac?.baseLatency, output: ac?.outputLatency, song: song ? +songAt(aNow()).toFixed(2) : null, mix: { ...target }, voices: live.size, music: music.size }),
  };
}
