// Rhythm fight sound. One audio clock runs the song and every hit. The clock handling and the hit recipe come from src/strike/audio.js and flow-straight.js:
// the drum plays the instant a key goes down; the note under it waits for the beat, and is always one the song is holding.
import NOTES1 from '../strike/song-notes.json';
import NOTES2 from './notes2.json';
import NOTES3 from './notes3.json';
const HELD = { one: NOTES1, two: NOTES2, three: NOTES3 };
const FILES = { punch: 'strike/audio/g_punch.mp3', clap: 'strike/audio/g_clap.mp3', slam: 'strike/audio/g_slam.mp3', pluck: 'strike/audio/e_pluck.mp3', saw: 'strike/audio/e_saw_hi.mp3', crash: 'strike/audio/crash.mp3', zap: 'strike/audio/e_zap3.mp3',
  sword0: 'audio/sfx/sword_strike-1.mp3', sword1: 'audio/sfx/sword_strike-2.mp3', spell0: 'audio/sfx/spell_hit-1.mp3', spell1: 'audio/sfx/spell_hit-2.mp3', cast: 'audio/sfx/spell_cast-1.mp3', hurt0: 'audio/sfx/flinch-1.mp3', hurt1: 'audio/sfx/flinch-2.mp3', stomp: 'audio/sfx/palm_strike-1.mp3', ko: 'audio/sfx/knockout-1.mp3', loss: 'audio/sfx/loss-1.mp3', crit: 'rhythm/crit.mp3', block: 'rhythm/block.mp3', charge: 'rhythm/charge.mp3', spit: 'rhythm/spit.mp3', fire: 'audio/sfx/spell_cast-2.mp3' };
const PITCH = { pluck: 76, saw: 69 }, MARKED = /strike\/audio|rhythm\/song/;
export function createAudio(D, { silent, clock }) {
  let S = D.sound; const buf = {}, log = []; let ac, master, sfx, music, hp, lp, duckG, K = silent ? 0 : null, t0 = null, src = null, muted = false; const readings = []; let clicks = [];
  if (!silent) {
    ac = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' });
    const lim = ac.createDynamicsCompressor(); lim.threshold.value = -4; lim.knee.value = 2; lim.ratio.value = 14; lim.attack.value = 0.002; lim.release.value = 0.12;
    master = ac.createGain(); master.gain.value = S.master; master.connect(lim); lim.connect(ac.destination); sfx = ac.createGain(); sfx.connect(master);
    music = ac.createGain(); music.gain.value = S.music; hp = ac.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 20; lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 20000; duckG = ac.createGain(); hp.connect(lp); lp.connect(duckG); duckG.connect(music); music.connect(master);
  }
  const aNow = () => (silent ? clock() / 1000 : ac.currentTime);
  function sync() { // which moment is being HEARD right now: the middle of the last 60 readings, steady against jumps
    if (silent || ac.state !== 'running') return; const p = performance.now(); let k = ac.currentTime - p / 1000 - (ac.outputLatency || ac.baseLatency || 0.01); const o = ac.getOutputTimestamp?.();
    if (o && o.contextTime > 0 && o.performanceTime > 0) { const k2 = o.contextTime - o.performanceTime / 1000, lag = ac.currentTime - p / 1000 - k2; if (lag > -0.005 && lag < 0.6) k = k2; }
    readings.push(k); if (readings.length > 60) readings.shift(); K = [...readings].sort((a, b) => a - b)[readings.length >> 1];
  }
  const toAudio = (ms) => ms / 1000 + K, heardT = (ms) => (toAudio(ms) - t0) * 1000; // page clock -> place in the song being heard
  const contentStart = (b) => { const d = b.getChannelData(0), n = Math.floor(0.12 * b.sampleRate); let k = 0; for (let i = 0; i < Math.min(n, d.length); i++) if (Math.abs(d[i]) > Math.abs(d[k])) k = i; if (k / b.sampleRate > 0.09) k = 0.03 * b.sampleRate; return k / b.sampleRate + 0.03; };
  const lead = (b) => { const d = b.getChannelData(0); for (let i = 0; i < Math.min(8192, d.length); i++) if (Math.abs(d[i]) > 1e-3) return Math.max(0, i - 8) / b.sampleRate; return 0; };
  async function load(progress = () => {}) {
    if (silent) return; const jobs = Object.entries({ ...FILES, ['song:' + D.id]: D.song.file }).filter(([n]) => !buf[n]); let done = 0;
    await Promise.all(jobs.map(async ([n, url]) => { const r = await fetch(url); if (!r.ok) throw new Error(`sound failed to load: ${url} (${r.status})`); const b = await ac.decodeAudioData(await r.arrayBuffer()); buf[n] = { b, off: MARKED.test(url) ? contentStart(b) : lead(b) }; progress(++done / jobs.length); }));
  }
  function play(name, { at = 0, gain = 1, midi = null, dur = 0, rate = 1, stamp = null } = {}) {
    const t = Math.max(at, aNow()); log.push({ name, t: +t.toFixed(4), midi, gain: +gain.toFixed(2), late: stamp === null ? null : +(clock() - stamp).toFixed(1) }); if (log.length > 6000) log.splice(0, 2000);
    if (silent || ac.state !== 'running' || !buf[name]) return; const { b, off } = buf[name], s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; s.playbackRate.value = midi === null ? rate * (name === 'punch' || name === 'slam' ? S.drumRate : 1) : 2 ** ((midi - PITCH[name]) / 12); g.gain.value = gain; s.connect(g); g.connect(sfx); s.start(t, off);
    if (dur) { g.gain.setValueAtTime(gain, t + dur); g.gain.setTargetAtTime(0, t + dur, 0.04); s.stop(t + dur + 0.3); }
  }
  const held = (T) => { const N = HELD[D.id]; return N[Math.max(0, Math.min(N.length - 1, Math.floor((D.song.fromBar - D.song.notesFrom + (T + 20) / D.barMs) * 2)))]; }, near = (pc, w) => { let m = w - 6; while (((m % 12) + 12) % 12 !== pc) m++; return m; };
  function hit(lane, verdict, q, T, stamp, did = {}) { // the drum now, the note on the beat (at once if the beat has gone)
    const g = verdict === 'perfect' ? 1 : 0.7, due = t0 + q.t / 1000; play('punch', { gain: S.punch * g, stamp }); if (verdict === 'perfect' && !did.crit) play('clap', { gain: S.clap });
    if (did.crit) play('crit', { gain: S.crit }); if (did.job === 'striker' && did.run > 3) play('sword' + (did.run % 2), { gain: S.streak * Math.min(1, did.run / 11), rate: 0.9 + 0.03 * Math.min(10, did.run) }); if (did.job === 'spark') play('charge', { gain: S.charge, rate: 0.9 + Math.min(0.5, did.charge * 1.6) });
    const pcs = held(q.t), m = near(pcs[lane % pcs.length], 65 + lane * 5); play('pluck', { at: due, gain: S.note * g * 1.3, midi: m + 12 }); play('saw', { at: due, gain: S.note * g, midi: m, dur: 0.12 });
  }
  function start(T, inMs = 120) { // the song from place T; before 0 it is quiet and starts by itself when 0 comes
    stop(); const now = aNow(); t0 = now + inMs / 1000 - T / 1000; log.push({ name: 'song', t: +t0.toFixed(4), T }); if (silent) return;
    const { b, off } = buf['song:' + D.id]; src = ac.createBufferSource(); src.buffer = b; const g = (src.g = ac.createGain()); src.connect(g); g.connect(hp); const from = Math.max(0, T) / 1000, when = Math.max(now, t0 + from); g.gain.setValueAtTime(0, when); g.gain.linearRampToValueAtTime(1, when + 0.01); src.start(when, off + from);
    for (const p of [hp.frequency, lp.frequency, duckG.gain]) p.cancelScheduledValues(0); hp.frequency.setValueAtTime(20, now); lp.frequency.setValueAtTime(20000, now); duckG.gain.setValueAtTime(1, now);
    for (const s of D.song.stages) { const d = t0 + ((s.drop - D.song.fromBar) * D.barMs) / 1000; for (const [beats, hz] of S.sweep) { const w = d - (beats * D.beatMs) / 1000; if (w > now) hp.frequency.setTargetAtTime(hz, w, 0.2); } if (d > now) hp.frequency.setTargetAtTime(20, d, 0.003); } // the low end thins out under a build and comes back on the drop
  }
  const fade = () => { if (!src) return; const s = src, t = aNow(); s.g.gain.setTargetAtTime(0, t, 0.6); s.stop(t + 3); src = null; }; // the song dies away under a defeat
  function stop() { for (const o of clicks) try { o.stop(); } catch { /* already over */ } clicks = []; if (src) { const s = src, t = aNow(); s.g.gain.cancelScheduledValues(t); s.g.gain.setTargetAtTime(0, t, 0.03); s.stop(t + 0.25); src = null; } }
  function muffle() { if (silent) return; const t = aNow(); lp.frequency.cancelScheduledValues(t); lp.frequency.setTargetAtTime(380, t, 0.25); duckG.gain.setTargetAtTime(0.5, t, 0.4); }
  function click(at, strong) { if (silent) return log.push({ name: 'click', t: at }); const o = ac.createOscillator(), g = ac.createGain(), t = Math.max(at, ac.currentTime); o.frequency.value = strong ? 1320 : 990; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.5, t + 0.001); g.gain.exponentialRampToValueAtTime(0.001, t + 0.07); o.connect(g); g.connect(sfx); o.start(t); o.stop(t + 0.08); clicks.push(o); o.onended = () => { clicks = clicks.filter((q) => q !== o); }; }
  return { use(d) { D = d; S = d.sound; }, has: (id) => silent || !!buf['song:' + id], fade, get clicks() { return clicks.length; }, load, sync, play, hit, start, stop, muffle, click, toAudio, heardT, log, now: aNow, get ready() { return silent || (ac.state === 'running' && K !== null); }, get t0() { return t0; },
    async unlock() { if (!silent && ac.state !== 'running') await ac.resume(); }, pause() { stop(); }, setMuted(m) { muted = m; if (!silent) master.gain.setTargetAtTime(m ? 0 : S.master, ac.currentTime, 0.01); }, get muted() { return muted; }, get ctx() { return ac; }, peak: () => master };
}
