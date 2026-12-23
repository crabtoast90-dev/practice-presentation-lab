// Strike test sound. One audio clock runs everything: the band (four parts that always start together), hits and notes.
// "Heard time": a sound asked for at audio time x is heard later by the machine's output delay. toHeard / toAudio convert
// between the page clock (ms) and audio time so that what you HEAR lines up with what you see and when you press.
// Silent mode (?test): nothing plays; every sound is written to the log with its time, so the check can read the score.
const PARTS = ['drums', 'bass', 'guitar', 'melody'];
const SFX = { palm: 'palm_strike', sword: 'sword_strike', swing: 'swing', flinch: 'flinch', windup: 'spell_windup', cast: 'spell_cast', spellhit: 'spell_hit', ko: 'knockout', win: 'win', loss: 'loss', button: 'button', beam: 'beam' };

export function createAudio(D, { silent, clock }) {
  const S = D.sound, beat = D.beatMs / 1000, bar = beat * D.beatsPerBar;
  const buf = {}, log = [], last = {};
  let ac = null, lim, hallIn, master, sfxBus, musicBus, duckG, meta = null, muted = false, K = null, loaded = false;
  const gains = {}, filters = {}, target = { ...S.full };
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
    K = [...readings].sort((a, b) => a - b)[readings.length >> 1] + (performance.now() - clock()) / 1000; // the middle reading: steady against jumps
  }
  const toAudio = (ms) => ms / 1000 + K;
  const toHeard = (t) => (t - K) * 1000;
  const lagMs = () => (silent || K === null ? 0 : Math.max(0, (aNow() - toAudio(clock())) * 1000));

  async function load(progress = () => {}) {
    if (silent) { loaded = true; return; }
    meta = await (await fetch('strike/audio/sounds.json')).json();
    const sfx = await (await fetch('audio/sfx.json')).json();
    const jobs = Object.keys(meta.files).map((n) => [n, `strike/audio/${n}.mp3`, true]);
    for (const [n, id] of Object.entries(SFX)) sfx[id].forEach((t, i) => jobs.push([`${n}_${i}`, t.file, false]));
    let done = 0;
    await Promise.all(jobs.map(async ([n, url, marked]) => {
      const r = await fetch(url); if (!r.ok) throw new Error(`sound failed to load: ${url} (${r.status})`);
      const b = await ac.decodeAudioData(await r.arrayBuffer());
      buf[n] = { b, off: marked ? start(b) : lead(b), midi: meta.files[n]?.midi };
      progress(++done / jobs.length);
    }));
    loaded = true;
  }
  function start(b) { // find the marker click, then the content a fixed step after it
    const d = b.getChannelData(0), n = Math.floor(0.12 * b.sampleRate); let k = 0;
    for (let i = 0; i < Math.min(n, d.length); i++) if (Math.abs(d[i]) > Math.abs(d[k])) k = i;
    if (k / b.sampleRate > 0.09) k = 0.03 * b.sampleRate; // no click found: trust the file's own timing
    return k / b.sampleRate + meta.content - meta.click;
  }
  function lead(b) { const d = b.getChannelData(0); for (let i = 0; i < Math.min(8192, d.length); i++) if (Math.abs(d[i]) > 1e-3) return Math.max(0, i - 8) / b.sampleRate; return 0; }

  // ---- one sound. when = audio time (default now). midi = play it at that note. group = can be taken back by cancel().
  function play(name, { when = 0, gain = 1, midi = null, dur = 0, from = 0, pan = 0, group = null, tag = null, vary = true } = {}) {
    const t = Math.max(when, aNow());
    let key = name;
    if (SFX[name]) { let i = Math.floor(Math.random() * 3); if (i === last[name]) i = (i + 1) % 3; last[name] = i; key = `${name}_${i}`; }
    const e = { name, t: +t.toFixed(4), ms: +(t * 1000 - (K ?? 0) * 1000).toFixed(1), midi, gain: +gain.toFixed(2), group, tag, asked: +clock().toFixed(1) };
    log.push(e); if (log.length > 4000) log.splice(0, 1000);
    if (group) pending.push(e);
    if (silent || ac.state !== 'running' || !buf[key]) return e;
    const { b, off, midi: base } = buf[key], src = ac.createBufferSource(), g = ac.createGain();
    src.buffer = b; src.playbackRate.value = midi !== null && base ? 2 ** ((midi - base) / 12) : SFX[name] && vary ? 2 ** (((Math.random() * 2 - 1) * 0.6) / 12) : 1;
    g.gain.value = gain; src.connect(g);
    if (pan && ac.createStereoPanner) { const p = ac.createStereoPanner(); p.pan.value = pan; g.connect(p); p.connect(sfxBus); } else g.connect(sfxBus);
    if (midi !== null) g.connect(hallIn);
    src.start(t, off + from);
    if (dur) { g.gain.setValueAtTime(gain, t + dur); g.gain.setTargetAtTime(0, t + dur, 0.05); src.stop(t + dur + 0.35); }
    e.src = src; e.g = g; live.add(src); src.onended = () => { live.delete(src); e.src = null; };
    return e;
  }
  function cancel() { // take back every combo note not yet started; let sounding ones go quickly
    const now = aNow();
    for (const e of pending) {
      if (e.t > now + 0.004) { e.cancelled = true; try { e.src?.stop(0); } catch { /* not started */ } }
      else if (e.src && e.tag === 'motif') { e.g.gain.cancelScheduledValues(now); e.g.gain.setTargetAtTime(0, now, 0.04); }
    }
    pending = [];
  }
  const VOICES = { horn: ['horn_b', 'horn_e'], brass: ['brass_e', 'brass_a'], str: ['str_b', 'str_e'], bell: ['bell_b', 'bell_e'], choir: ['choir_e'] };
  const BASE = { horn_b: 59, horn_e: 64, brass_e: 64, brass_a: 69, str_b: 71, str_e: 76, bell_b: 83, bell_e: 88, choir_e: 64 };
  function note(voice, midi, opts = {}) { // the recorded pitch nearest to the note wanted
    const n = VOICES[voice].reduce((a, c) => (Math.abs(BASE[c] - midi) < Math.abs(BASE[a] - midi) ? c : a));
    return play(n, { ...opts, midi });
  }

  // ---- the band
  function songAt(t) { return song ? (t - song.t0) / beat : 0; }                 // beats since the loop's start (not wrapped)
  function nextBar(t, beats = D.beatsPerBar) { const u = beats * beat; return song ? song.t0 + Math.ceil((t - song.t0) / u - 1e-6) * u : t; } // or the next beat
  function playFrom(barNo, at, quick = 0.012) { // all four parts start together at audio time `at`, on loop bar `barNo`
    if (!at) at = aNow(); // 0 = now
    const t = Math.max(at, aNow() + (silent ? 0 : 0.002)), late = t - at; // asked for late: join the bar where it should be by now
    const old = song; song = { t0: at - barNo * bar, srcs: [], at: t };
    log.push({ name: 'section', t: +t.toFixed(4), ms: +(t * 1000 - (K ?? 0) * 1000).toFixed(1), bar: barNo, late: +late.toFixed(4) });
    if (silent) return;
    for (const s of old?.srcs || []) { s.g.gain.cancelScheduledValues(t); s.g.gain.setValueAtTime(1, t); s.g.gain.linearRampToValueAtTime(0, t + quick); s.src.stop(t + quick + 0.01); }
    for (const p of PARTS) {
      const { b, off } = buf[p], src = ac.createBufferSource(), g = ac.createGain();
      src.buffer = b; src.loop = true; src.loopStart = off; src.loopEnd = off + meta.loopSeconds;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + (old ? quick * 0.5 : 0.004)); src.connect(g); g.connect(gains[p]);
      src.start(t, off + ((barNo * bar + late) % meta.loopSeconds)); song.srcs.push({ src, g });
    }
  }
  function stopSong() { if (!song) return; const t = aNow(); for (const s of song.srcs) { s.g.gain.setTargetAtTime(0, t, 0.05); s.src.stop(t + 0.4); } song = null; }
  function mix(level, at = 0, tau = 0.012) {
    const t = Math.max(at, aNow());
    log.push({ name: 'mix', t: +t.toFixed(4), ms: +(t * 1000 - (K ?? 0) * 1000).toFixed(1), level: { ...level } });
    Object.assign(target, level); if (silent) return;
    for (const p of PARTS) { gains[p].gain.cancelScheduledValues(t); gains[p].gain.setTargetAtTime(level[p], t, tau); }
    filters.drums.frequency.cancelScheduledValues(t); filters.drums.frequency.setTargetAtTime(level.lowpass, t, tau);
  }
  function duck({ to, holdMs, backMs }, at = 0) {
    const t = Math.max(at, aNow());
    log.push({ name: 'duck', t: +t.toFixed(4), ms: +(t * 1000 - (K ?? 0) * 1000).toFixed(1), to }); if (silent) return;
    duckG.gain.cancelScheduledValues(t); duckG.gain.setTargetAtTime(to, t, 0.006); duckG.gain.setTargetAtTime(1, t + holdMs / 1000, backMs / 3000);
  }
  return {
    load, sync, play, note, cancel, songAt, nextBar, playFrom, stopSong, mix, duck, toAudio, toHeard, lagMs, log, bar, beat,
    now: aNow,
    async unlock() { if (!silent && ac.state !== 'running') await ac.resume(); },
    pause() { if (!silent) ac.suspend(); }, resume() { readings.length = 0; if (!silent) ac.resume(); },
    setMuted(m) { muted = m; if (!silent) master.gain.setTargetAtTime(m ? 0 : S.master, ac.currentTime, 0.01); },
    get muted() { return muted; }, get ctx() { return ac; }, get out() { return lim; }, get loaded() { return loaded; }, get ready() { return silent || (loaded && ac.state === 'running' && K !== null); },
    state: () => ({ running: silent ? 'silent' : ac.state, K, lagMs: +lagMs().toFixed(1), base: ac?.baseLatency, output: ac?.outputLatency, song: song ? +songAt(aNow()).toFixed(2) : null, mix: { ...target }, voices: live.size }),
  };
}
