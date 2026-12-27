// Sound of the spy page: short effects, two quiet beds. Every file is optional; the page never waits for one.
const LOOP = { 'hotel': 66.5863, 'bar-bed': 51.2005, 'chase': 29.5387 }; // seconds of each bed's loop, written by tools/spy/sound-build.py
const store = {}; let ctx = null, master = null, bedNow = null;
const VOL = { tick: .25, open: .5, day: .4, step: .22, seen: .55, copy: .4, page: .35, glass: .4, shot: .75, loud: .8, door: .5, alarm: .5, car: .5, heart: .45, cable: .4, phone: .4, breath: .4 }, MANY = { step: 3 };
function wake() { if (!ctx) { const A = window.AudioContext ?? window.webkitAudioContext; if (!A) return false; ctx = new A({ latencyHint: 'interactive' }); master = ctx.createGain(); master.gain.value = audio.on ? .9 : 0; const k = ctx.createDynamicsCompressor(); k.threshold.value = -10; master.connect(k).connect(ctx.destination); } if (ctx.state !== 'running') ctx.resume().catch(() => {}); return true; }
const fetchOne = (n) => (store[n] ??= (async () => { try { const r = await fetch(`spy/sound/${n}.mp3`); if (!r.ok) return null; return await ctx.decodeAudioData(await r.arrayBuffer()); } catch { return null; } })());
export const audio = {
  on: true, ready: (names) => { if (wake()) names.forEach((n) => (MANY[n] ? Array.from({ length: MANY[n] }, (_, i) => fetchOne(`${n}-${i + 1}`)) : fetchOne(n))); },
  async play(n, vol = 1) { if (!VOL[n] || !wake()) return; const b = await fetchOne(MANY[n] ? `${n}-${1 + Math.floor(Math.random() * MANY[n])}` : n); if (!b) return; const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = b; s.playbackRate.value = .97 + Math.random() * .06; g.gain.value = (VOL[n] ?? .4) * vol; s.connect(g).connect(master); s.start(); },
  async bed(n) { if (bedNow?.n === n) return; const old = bedNow; bedNow = { n }; const me = bedNow; if (old?.g) { old.g.gain.setTargetAtTime(0, ctx.currentTime, .6); old.s.stop(ctx.currentTime + 3); } if (!n || !wake()) return; const b = await fetchOne(n); if (!b || bedNow !== me) return; const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = b; s.loop = true; s.loopStart = .1; s.loopEnd = .1 + LOOP[n]; g.gain.value = 0; g.gain.setTargetAtTime(.32, ctx.currentTime, 1.2); s.connect(g).connect(master); s.start(); Object.assign(me, { s, g }); },
  mute(off) { audio.on = !off; if (master) master.gain.setTargetAtTime(off ? 0 : .9, ctx.currentTime, .03); },
};
document.addEventListener('visibilitychange', () => { if (!ctx) return; if (document.hidden) ctx.suspend(); else ctx.resume().catch(() => {}); });
