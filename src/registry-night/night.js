// The night as a whole: who goes, what she carries, exposure from game to game, and the list of what each thing changed. No picture in it.
import { SPIES, GIFTS, EXPOSURE, PRESS } from './data.js';
export function begin({ spy = 'sayo', gifts = [], preps = [], seed = 1 } = {}) {
  return { seed, spy, gifts: [...gifts], preps: [...preps], exposure: EXPOSURE.start, why: [{ id: 'start', by: EXPOSURE.start }], did: {}, reach: null, convince: null, yard: null, hollis: null, kept: null, holder: null };
}
export const has = (n, g) => n.gifts.includes(g);
export const prep = (n, p) => n.preps.includes(p);
export const own = (n) => SPIES[n.spy].own;
// what everything she carries adds up to
export function mods(n) {
  const m = { press: 1, move: 0, looks: 0, spot: 0, hide: 1, slip: 0, charm: 0, luck: 1, tough: 0, blow: 0, sooner: 0, rest: 0, steady: n.spy === 'mikage' };
  for (const g of n.gifts) for (const [k, v] of Object.entries(GIFTS[g].stand)) { if (['press', 'hide', 'luck'].includes(k)) m[k] *= v; else m[k] += v; }
  return m;
}
// did: what a gift or a preparation changed tonight. Counts up, and keeps the last detail.
export function note(n, id, key, by = 1) { const d = (n.did[id] ??= {}); d[key] = (d[key] ?? 0) + by; }
export function expose(n, by, id) {
  let x = by; if (by > 0 && has(n, 'luck')) { x = Math.round(by * mods(n).luck); note(n, 'luck', 'saved', by - x); }
  const was = n.exposure; n.exposure = Math.max(0, Math.min(EXPOSURE.max, was + x)); const d = n.exposure - was; if (d) n.why.push({ id, by: d }); return d;
}
// between two games
export function breathe(n) { const r = mods(n).rest; if (r) { const d = expose(n, -Math.min(r, n.exposure), 'tireless'); if (d) note(n, 'tireless', 'rested', -d); } }
// how wide a press is, and where the ring stands after so many seconds (1 is on the mark)
export function width(n, by = 1) { return PRESS.clean * by * mods(n).press * (1 - n.exposure / PRESS.exposure); }
export function ringAt(sec, { steady = false, speed = 1 } = {}) { const r = PRESS.ring / speed, a = r * PRESS.slowFrom; return !steady || sec <= a ? sec / r : PRESS.slowFrom + ((sec - a) / r) * PRESS.steady; }
export function secondsTo(p, { steady = false, speed = 1 } = {}) { const r = PRESS.ring / speed; return !steady || p <= PRESS.slowFrom ? p * r : PRESS.slowFrom * r + ((p - PRESS.slowFrom) * r) / PRESS.steady; }
export const grade = (p, w) => { const e = Math.abs(p - 1); return e <= w ? 'clean' : e <= w * PRESS.close ? 'close' : 'miss'; };
export function verdict(n) {
  const won = n.hollis?.won, home = won || n.yard?.won; // if they crossed the yard, he is through the door before Hollis comes
  return { won, home, lends: home && !!n.convince?.won };
}
