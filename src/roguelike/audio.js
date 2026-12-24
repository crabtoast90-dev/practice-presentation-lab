// The sound: hits, stings, a quiet background track, and the riser that climbs to every press. No song drives anything. Silent in ?test, where it only keeps a log.
const OWN = ['bounce', 'armour', 'slash', 'stab', 'knives', 'fire', 'meteor', 'stun', 'heal', 'level', 'ready', 'guard', 'sting-knight', 'sting-rogue', 'sting-mage'];
const ACT = ['wind-knight', 'wind-rogue', 'wind-mage', 'wind-foe', 'counter', 'crit', 'break', 'spend', 'gain', 'coin', 'chest', 'relic', 'camp', 'step'];
const NEW = ['wind-hunter', 'wind-paladin', 'wind-priest', 'bow', 'arrow', 'hammer', 'light', 'ice', 'smoke', 'bolt', 'drink', 'rage', 'charge', 'sting-hunter', 'sting-paladin', 'sting-priest'];
const OLD = { swing: 'swing', flinch: 'flinch', block: 'guard_block', windup: 'spell_windup', cast: 'spell_cast', spell: 'spell_hit', ko: 'knockout', win: 'win', loss: 'loss', button: 'button' };
const LATER = /sting|meteor|^win$|loss|ko|chest|relic|camp|coin|step|rage|bolt|ice|smoke|drink|charge/;
export function createAudio(D, silent) {
  const buf = {}, last = {}, log = []; let ac, master, bus, music, duckG, src = null, muted = false, want = null, on = true;
  if (!silent) {
    ac = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' });
    const lim = ac.createDynamicsCompressor(); lim.threshold.value = -5; lim.ratio.value = 12; lim.attack.value = 0.002; lim.release.value = 0.12;
    master = ac.createGain(); master.gain.value = D.sound.master; master.connect(lim); lim.connect(ac.destination); bus = ac.createGain(); bus.connect(master);
    music = ac.createGain(); music.gain.value = D.sound.music; duckG = ac.createGain(); music.connect(duckG); duckG.connect(master);
    const n = Math.floor(ac.sampleRate * 0.26), b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); let ph = 0; // the low thump under every blow
    for (let i = 0; i < n; i++) { const t = i / ac.sampleRate; ph += (6.2832 * (52 + 190 * Math.exp(-t / 0.028))) / ac.sampleRate; d[i] = Math.tanh(1.6 * Math.sin(ph)) * Math.exp(-t / 0.075) * Math.min(1, i / 40); } buf.thump = [{ b, off: 0 }];
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch { /* older phones */ }
  }
  const lead = (b) => { const d = b.getChannelData(0); for (let i = 0; i < Math.min(8192, d.length); i++) if (Math.abs(d[i]) > 2e-3) return Math.max(0, i - 8) / b.sampleRate; return 0; };
  const get = async (url) => { for (let i = 0; ; i++) { try { const r = await fetch(url); if (r.ok) return ac.decodeAudioData(await r.arrayBuffer()); throw new Error(`${url} ${r.status}`); } catch (e) { if (i > 1) throw e; await new Promise((r) => setTimeout(r, 400)); } } };
  const names = [...OWN, ...ACT, ...NEW, ...Object.keys(OLD)], url = (n, i) => (OLD[n] ? `audio/sfx/${OLD[n]}-${i}.mp3` : `${NEW.includes(n) ? 'roguelike' : ACT.includes(n) ? 'act' : 'party'}/sound/${n}-${i}.mp3`); let peaks = {};
  const fetchAll = (list, tick) => Promise.all(list.flatMap((n) => [1, 2, 3].map(async (i) => { const b = await get(url(n, i)); (buf[n] ??= [])[i - 1] = { b, off: lead(b) }; tick?.(); })));
  const load = async (tick) => { if (silent) return; for (const d of ['act', 'roguelike']) Object.assign(peaks, await fetch(`${d}/sound/peaks.json`).then((r) => r.json())); await fetchAll(names.filter((n) => !LATER.test(n)), tick); };
  const loadRest = async () => { if (silent) return; await fetchAll(names.filter((n) => LATER.test(n))); if (want) song(want); };
  const songs = {}; const songLoad = (f) => (songs[f] ??= get(`audio/music/${f}.mp3`).then((b) => { buf['m:' + f] = [{ b }]; }));
  function play(name, gain = 1, { rate = 1, vary = true, pan = 0 } = {}) {
    log.push(name); if (log.length > 500) log.shift(); if (silent || ac.state !== 'running' || !buf[name]?.length) return;
    let i = Math.floor(Math.random() * buf[name].length); if (i === last[name] && buf[name].length > 1) i = (i + 1) % buf[name].length; last[name] = i; const s = buf[name][i]; if (!s) return;
    const n = ac.createBufferSource(), g = ac.createGain(); n.buffer = s.b; n.playbackRate.value = rate * (vary ? 1 + (Math.random() - 0.5) * 0.06 : 1); g.gain.value = gain; n.connect(g);
    if (pan && ac.createStereoPanner) { const p = ac.createStereoPanner(); p.pan.value = pan; g.connect(p); p.connect(bus); } else g.connect(bus); n.start(0, s.off);
  }
  // ---- the riser: starts as the body coils, climbs, and is cut off exactly on the press. late = it hangs, then snaps up. Returns a way to stop it.
  // who gives its voice; step = which press of the string, so a string climbs like a scale; ms = how far off the press is
  const VOICE = { knight: ['sawtooth', 98, 2.6, 500, 260, 1500, 0.2, 0.5], rogue: ['triangle', 330, 2.4, 6000, 1800, 6500, 0.24, 0.42], mage: ['sine', 196, 3, 5000, 500, 3200, 0.34, 0.3], hunter: ['triangle', 147, 2.7, 2600, 700, 3600, 0.3, 0.4], paladin: ['square', 73, 2.8, 420, 180, 1300, 0.16, 0.52], priest: ['sine', 294, 2.6, 7000, 1500, 7000, 0.3, 0.26], foe: ['sawtooth', 62, 3, 420, 160, 1100, 0.34, 0.5] };
  function riserOn(ctx, dest, noise, who, t0, T, late, step, vol) {
    const [type, f0, climb, lp, n0, n1, og, ng] = VOICE[who], up = 2 ** ((step * 2) / 12), out = ctx.createGain(), o = ctx.createOscillator(), o2 = ctx.createOscillator(), f = ctx.createBiquadFilter(), og1 = ctx.createGain(), n = ctx.createBufferSource(), bp = ctx.createBiquadFilter(), ng1 = ctx.createGain(), d = T - t0, snap = Math.min(d * 0.5, D.press.lateSnapMs / 1000);
    o.type = type; o2.type = type; f.type = 'lowpass'; f.Q.value = 2; bp.type = 'bandpass'; bp.Q.value = 1.6; n.buffer = noise; n.loop = true; og1.gain.value = og; ng1.gain.value = ng;
    const ramp = (q, a, b) => { q.setValueAtTime(a, t0); if (late) { const mid = a * (b / a) ** 0.45; q.exponentialRampToValueAtTime(mid, t0 + (d - snap) * 0.5); q.setValueAtTime(mid, T - snap); } q.exponentialRampToValueAtTime(b, T); };
    ramp(o.frequency, f0 * up, f0 * up * climb); ramp(o2.frequency, f0 * up * 1.5, f0 * up * 1.5 * climb); ramp(bp.frequency, n0, n1); ramp(f.frequency, lp, Math.min(15000, lp * 5)); ramp(out.gain, 0.02 * vol, vol); out.gain.linearRampToValueAtTime(0.0001, T + 0.022);
    if (late) { const w = ctx.createOscillator(), wg = ctx.createGain(); w.frequency.value = 11; wg.gain.value = 0.05 * vol; w.connect(wg); wg.connect(out.gain); w.start(t0 + (d - snap) * 0.4); w.stop(T - snap); }
    o.connect(og1); o2.connect(og1); og1.connect(f); f.connect(out); n.connect(bp); bp.connect(ng1); ng1.connect(out); out.connect(dest); for (const x of [o, o2, n]) { x.start(t0); x.stop(T + 0.04); } return out;
  }
  const noiseOf = (ctx) => { const b = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return b; };
  let hiss = null;
  function cue(who, startMs, endMs, { late = false, step = 0, vol = 1 } = {}) {
    if (silent || ac.state !== 'running' || endMs < 60) return () => {}; hiss ??= noiseOf(ac); const lag = (ac.outputLatency || ac.baseLatency || 0), c = ac.currentTime, T = c + Math.max(0.05, endMs / 1000 - lag), t0 = Math.min(T - 0.05, c + Math.max(0.005, startMs / 1000 - lag)), out = riserOn(ac, bus, hiss, who, t0, T, late, step, D.cue.volume * vol), live = [];
    const nm = 'wind-' + who, i = Math.floor(Math.random() * 3), w = buf[nm]?.[i]; if (w) { const pk = (peaks[`${nm}-${i + 1}`] || 100) / 1000, n = ac.createBufferSource(), g = ac.createGain(); n.buffer = w.b; const at = T - pk - 0.01; g.gain.value = D.cue.whoosh * vol; n.connect(g); g.connect(bus); n.start(Math.max(c, at), w.off + Math.max(0, c - at)); live.push(g); }
    return () => { const t = ac.currentTime; for (const g of [out, ...live]) { g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(0, t, 0.006); } };
  }
  // for the check: draw one riser off line and say when it was loudest
  async function cuePeak(who, ms, late, step) { const sr = 44100, ctx = new OfflineAudioContext(1, Math.ceil((sr * (ms + 300)) / 1000), sr); riserOn(ctx, ctx.destination, noiseOf(ctx), who, 0.01, ms / 1000, late, step, 1); const d = (await ctx.startRendering()).getChannelData(0), w = Math.round(sr * 0.012); let best = 0, at = 0; for (let i = 0; i < d.length - w; i += 64) { let e = 0; for (let j = 0; j < w; j += 2) e += d[i + j] ** 2; if (e > best) { best = e; at = i + w; } } return (at / sr) * 1000; }
  // go = the file's name; it is fetched the first time it is wanted
  function song(go) { want = go || null; if (silent) return; if (want && !buf['m:' + want]) { songLoad(want).then(() => { if (want === go) song(go); }).catch((e) => console.error(e.message)); } if (src && src.k !== want) { const o = src; o.g.gain.cancelScheduledValues(ac.currentTime); o.g.gain.setTargetAtTime(0, ac.currentTime, 0.35); setTimeout(() => o.n.stop(), 2500); src = null; } if (!want || src || !buf['m:' + want]) return; const n = ac.createBufferSource(), g = ac.createGain(); n.buffer = buf['m:' + want][0].b; n.loop = true; g.gain.value = 0; g.gain.setTargetAtTime(want.startsWith('menu') ? 0.8 : 1, ac.currentTime + 0.2, 0.8); n.connect(g); g.connect(music); n.start(); src = { n, g, k: want }; }
  const duck = (ms) => { if (silent) return; const t = ac.currentTime; duckG.gain.cancelScheduledValues(t); duckG.gain.setTargetAtTime(D.sound.duck / D.sound.music, t, 0.05); duckG.gain.setTargetAtTime(1, t + ms / 1000, 0.5); };
  return { load, loadRest, count: names.filter((n) => !LATER.test(n)).length * 3, play, song, duck, cue, cuePeak, log, unlock: () => (silent ? null : ac.resume()), pause: () => !silent && ac.suspend(), resume: () => !silent && ac.resume(),
    get muted() { return muted; }, setMuted(m) { muted = m; if (!silent) master.gain.setTargetAtTime(m ? 0 : D.sound.master, ac.currentTime, 0.01); },
    get musicOn() { return on; }, setMusic(v) { on = v; if (!silent) music.gain.setTargetAtTime(v ? D.sound.music : 0, ac.currentTime, 0.1); },
    get lagMs() { return silent ? 0 : 1000 * (ac.outputLatency || ac.baseLatency || 0); } };
}
