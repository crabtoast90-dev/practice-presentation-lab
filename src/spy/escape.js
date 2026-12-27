// Getting out: rules only. Five junctions, a lead in seconds, and the headlights in the middle.
import { ESCAPE, WINDOW } from './data.js';
// c: { locks, exposure, shot, way, room, time, burned, margLevel }
export function startGap(c) { const E = ESCAPE, parts = [['base', E.base], ['shot', c.shot === 'clean' ? E.clean : c.shot === 'close' ? E.closeShot : E.miss], ['way', WINDOW.ways[c.way].gap], ['exposure', Math.round(E.exposure * c.exposure)]]; if (!c.room) parts.push(['room', E.noRoom]); if (c.burned) parts.push(['burn', E.burn + E.burnPerLevel * c.margLevel]); return { parts, gap: Math.max(12, Math.min(E.max, parts.reduce((a, p) => a + p[1], 0))) }; }
export function begin(c, r) {
  const g = startGap(c); return { c, gap: g.gap, from: g.gap, parts: g.parts, n: 0, over: null, log: [], light: null, scouted: !!c.locks.carpark, darks: r() < .5 ? ESCAPE.breath.darks : [ESCAPE.breath.darks[2], ESCAPE.breath.darks[0], ...ESCAPE.breath.darks.slice(1, 2), ...ESCAPE.breath.darks.slice(3)],
    trouble: ESCAPE.junctions.map((j) => Object.fromEntries(j.routes.map((x) => [x.id, r() * 100 < x.r]))) };
}
export const routes = (s) => ESCAPE.junctions[s.n].routes.filter((x) => !x.needs || s.c.locks[x.needs]).map((x) => ({ ...x, trouble: s.scouted ? s.trouble[s.n][x.id] : null }));
const pay = (s, n) => { s.gap = Math.min(ESCAPE.max, s.gap - n); if (s.gap <= 0) { s.gap = 0; s.over = 'taken'; } };
export const atLights = (s) => !s.over && s.n === ESCAPE.breath.after + 1 && !s.light;
export function take(s, id) {   // id null: she did not choose in time and takes the first way she sees
  if (s.over || atLights(s)) return null; const j = s.n, x = routes(s).find((o) => o.id === id) ?? routes(s)[0], dither = id === null, bad = s.trouble[j][x.id], cost = x.t + (bad ? ESCAPE.loss : 0) + (dither ? ESCAPE.dither : 0);
  s.log.push({ j, id: x.id, bad, cost, dither }); s.n++; pay(s, cost); if (!s.over && s.n >= ESCAPE.junctions.length) s.over = 'out'; return { ...x, bad, cost, dither };
}
// The headlights: dark, light, dark, light... Crossing takes `cross` seconds and has to fit inside one dark.
export function lightAt(s, sec) { let t = 0; for (let i = 0; i < s.darks.length; i++) { t += ESCAPE.breath.lit; if (sec < t) return { lit: true, i, left: t - sec }; t += s.darks[i]; if (sec < t) return { lit: false, i, left: t - sec }; } return { lit: false, i: s.darks.length, left: 9 }; }
export function cross(s, sec) { if (!atLights(s)) return null; const l = lightAt(s, sec), ok = !l.lit && l.left >= ESCAPE.breath.cross, cost = Math.round(sec * ESCAPE.breath.wait) + (ok ? 0 : ESCAPE.breath.caught); s.light = { ok, sec, cost, i: l.i }; pay(s, cost); return s.light; }
export const result = (s) => ({ ok: s.over === 'out', gap: s.gap, from: s.from, parts: s.parts, light: s.light, log: s.log, second: s.log.some((l) => l.id === 'second'), trouble: s.log.filter((l) => l.bad).length });
