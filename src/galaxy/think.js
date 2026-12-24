// Judging systems: which ring order, which building, which world. Used by the rivals, by the automatic players and by the page (its "likely win" lines). No picture in here.
import { BUILD, KINDS } from './data.js';
import { byId, WORLDS } from './worlds.js';
import { copy, fresh, planet, read, trial, wall, yearly } from './core.js';

// A plain opponent to measure against: size 1 to 6, stronger with level.
const dolls = {}; export function doll(n, level = 1) { const key = n + ':' + level.toFixed(1); return (dolls[key] ??= (() => { const rings = Array(6).fill(null), w = (i) => ({ id: 'doll' + i, name: 'Raider', rarity: 'common', kinds: [], power: 6 * level, s: 0, p: 0, fx: {}, hull: 185 * level, traits: [] }); for (let i = 0; i < n; i++) rings[5 - i] = { ...planet('hearth'), id: 'doll' + i, b: [], w: w(i) }; return fresh({ side: 9, rings }); })()); }
// Fighting strength as one number: how strong a plain opponent of the same size it can just beat. Found by halving.
export function might(sys) { const c = copy(sys), n = Math.max(1, read(c).L.length); fresh(c); let lo = .2, hi = 60; for (let i = 0; i < 7; i++) { const m = Math.sqrt(lo * hi), r = trial(c, doll(n, m), { dt: .06 }); if (r.margin > 0) lo = m; else hi = m; } return Math.sqrt(lo * hi) * Math.pow(n, .9); }
// worth: what a system is good for. want: { s, p, war } weights.
export function worth(sys, want) { const y = want.s || want.p ? yearly(sys, 5, .1) : { s: 0, p: 0, grow: 0 }; return (want.s ? y.s * want.s : 0) + (want.p ? y.p * want.p : 0) + y.grow * 60 * (want.grow ?? .5) + (want.war ? might(sys) * want.war : 0); }
// The best ring order for a set of planets, by trying swaps until none helps. starts: how many different beginnings.
export function arrange(sys, want, starts = 1, rnd = Math.random) {
  let best = null, top = -1e9; for (let s = 0; s < starts; s++) { let rings = sys.rings.slice(); if (s) for (let i = 5; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [rings[i], rings[j]] = [rings[j], rings[i]]; } let v = worth({ ...copy(sys), rings: rings.map((p) => p && { ...p }) }, want);
    for (let go = true, n = 0; go && n < 4; n++) { go = false; for (let i = 0; i < 5; i++) for (let j = i + 1; j < 6; j++) { if (!rings[i] && !rings[j]) continue; const t = rings.slice(); [t[i], t[j]] = [t[j], t[i]]; const q = worth({ side: 0, dirty: true, rings: t.map((p) => p && { ...p }) }, want); if (q > v * 1.002) { v = q; rings = t; go = true; } } }
    if (v > top) { top = v; best = rings; } } return { rings: best, v: top };
}
// Every building that could go up now, with what it would be worth.
export function buildings(sys, want, likes = [], cap = 99) { const base = worth(sys, want), L = []; for (const { p, r } of read(sys).L) if (p.b.length < 3) for (const b of Object.keys(BUILD)) { const c = copy(sys); c.rings[r].b = [...p.b, b]; const v = worth(c, want) - base; L.push({ r, b, v: v * (likes.includes(b) ? 1.15 : 1), n: p.b.length }); } return L.sort((a, b) => b.v - a.v).slice(0, cap); }
export const fits = (w, kinds) => w.kinds.some((k) => kinds.includes(k));
export { WORLDS, byId, KINDS, wall };
