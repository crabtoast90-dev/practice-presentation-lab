// Sound of the movie page. Everything a trailer needs is planned on the audio clock before it starts, so the music's hit always lands on the chosen cut.
import { TONES } from './data.js';
import { STING } from './rules.js';
const BASE = 'movie/', store = {}; let ctx = null, master = null, live = [], ear = null;
export const audio = { on: true, get ctx() { return ctx; }, level() { if (!master) return 0; if (!ear) { ear = ctx.createAnalyser(); ear.fftSize = 2048; master.connect(ear); } const a = new Float32Array(2048); ear.getFloatTimeDomainData(a); return Math.sqrt(a.reduce((s, x) => s + x * x, 0) / 2048); } };
export function wake() { if (!ctx) { const A = window.AudioContext ?? window.webkitAudioContext; if (!A) return null; ctx = new A({ latencyHint: 'interactive' }); const k = ctx.createDynamicsCompressor(); k.threshold.value = -9; k.ratio.value = 5; k.attack.value = .004; k.release.value = .18; master = ctx.createGain(); master.gain.value = audio.on ? .9 : 0; master.connect(k).connect(ctx.destination); } if (ctx.state !== 'running') ctx.resume().catch(() => {}); return ctx; }
export function mute(off) { audio.on = !off; if (master) master.gain.setTargetAtTime(off ? 0 : .9, ctx.currentTime, .02); }
export function load(name) { return store[name] ??= (async () => { try { const r = await fetch(`${BASE}${name}.mp3`); if (!r.ok) return null; const a = await r.arrayBuffer(); if (!ctx) wake(); const b = await ctx.decodeAudioData(a); store['#' + name] = b; return b; } catch { delete store[name]; return null; } })(); }
export const has = (name) => !!store['#' + name];
function start(name, when, gain, { from = 0, dur, fadeIn = .005, fadeOut = .08, group = live } = {}) {
  const b = store['#' + name]; if (!b || !ctx) return null; const s = ctx.createBufferSource(), g = ctx.createGain(), len = Math.min(dur ?? 99, b.duration - from); if (len <= 0) return null; s.buffer = b; s.connect(g).connect(master); g.gain.setValueAtTime(0, when); g.gain.linearRampToValueAtTime(gain, when + fadeIn); g.gain.setValueAtTime(gain, when + Math.max(fadeIn, len - fadeOut)); g.gain.linearRampToValueAtTime(0, when + len); s.start(when, from, len + .02); const h = { s, g }; group.push(h); s.onended = () => { const i = group.indexOf(h); if (i >= 0) group.splice(i, 1); }; return h;
}
const small = [];
export async function click(name, gain = .5) { if (!wake()) return; await load(`sfx/${name}`); start(`sfx/${name}`, ctx.currentTime + .005, gain, { group: small }); }
export function stop(fade = .15) { if (!ctx) return; for (const { s, g } of live.splice(0)) { try { g.gain.cancelScheduledValues(ctx.currentTime); g.gain.setTargetAtTime(0, ctx.currentTime, fade / 3); s.stop(ctx.currentTime + fade * 2); } catch { /* already over */ } } }
export const needs = (m) => [`music/${m.tone}`, `sfx/c-${m.tone}`, 'sfx/whoosh', 'sfx/sting', `sfx/e-${m.logo.emblem}`, ...m.cut.filter((p) => p.k === 'shot').map((p) => `sfx/x-${p.id}`)];
// Every sound of a trailer: [name, time, loudness, length, fade in, fade out, where to begin in the file]
export function plan(m, tl) {
  const T = TONES[m.tone], out = [['sfx/sting', .05, .55, 3.6], [`sfx/e-${m.logo.emblem}`, .6, .6, 2.4]], cr = tl.items.at(-1), begin = Math.max(STING - .25, tl.hit - T.drop);
  out.push([`music/${m.tone}`, begin, .8, tl.end - begin, .5, 3.4, Math.max(0, T.drop - (tl.hit - begin))]);
  for (const it of tl.items) { if (it.k === 'shot') out.push([`sfx/x-${it.id}`, it.t, it.t >= tl.hit ? .4 : .55, Math.min(4, it.d + .25), .03, .35]); if (it.k === 'card') { out.push(['sfx/whoosh', Math.max(0, it.t - .22), .22, 1]); out.push([`sfx/c-${m.tone}`, it.t, it.id === 'title' ? .75 : .32, 3]); } }
  out.push([`sfx/c-${m.tone}`, cr.t, .4, 3]); return out;
}
export function play(list, from = 0) {   // returns a clock: seconds into the trailer
  if (!wake()) { const z = performance.now() - from * 1000; return () => (performance.now() - z) / 1000; }
  stop(.05); const t0 = ctx.currentTime + .06 - from; for (const [name, t, gain, dur = 9, fi, fo, at = 0] of list) { const late = Math.max(0, from - t); if (late < dur) start(name, t0 + t + late, gain, { from: at + late, dur: dur - late, fadeIn: fi ?? .005, fadeOut: fo ?? .1 }); }
  const wall = performance.now(), z = ctx.currentTime; let lead = 0; return () => { const a = ctx.currentTime, w = z + (performance.now() - wall) / 1000 - lead; if (ctx.state !== 'running' || a === z) return Math.max(from, w - t0); if (Math.abs(a - w) > .08) lead = z + (performance.now() - wall) / 1000 - a; return Math.max(from, Math.max(a, z + (performance.now() - wall) / 1000 - lead) - t0 - Math.min(.12, ctx.outputLatency ?? 0)); };
}
