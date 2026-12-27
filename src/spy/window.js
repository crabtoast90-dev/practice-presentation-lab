// The window: rules only. Pick the way, pick the minute, then one press while a ring closes on a mark.
import { WINDOW } from './data.js';
// c: { locks, seen (day 2), warned, door, time } ; r shuffles which minute is the good one
export function begin(c, r) { const deal = () => r.shuffle(['best', 'fair', 'poor']); return { c, deal: { terrace: deal(), corridor: deal(), suite: deal() }, way: null, minute: null, err: null, grade: null }; }
export function ways(s) {
  const { locks, warned, door } = s.c; return [
    { id: 'terrace', open: !!locks.rifle && !warned, why: warned ? 'warned' : locks.rifle ? null : 'rifle' }, { id: 'corridor', open: true, why: null },
    door ? { id: 'suite', open: true, why: null } : { id: 'burn', open: true, why: 'price' } ];
}
export const known = (s, way) => !!s.c.locks.evening;
export const minutes = (s, way) => WINDOW.ways[way].at.map((t, i) => ({ t, q: s.deal[way === 'burn' ? 'suite' : way][i], known: known(s, way) }));
export function width(s, way, i) { const W = WINDOW, m = minutes(s, way)[i].q; let w = W.ways[way].clean * W.minute[m]; if (s.c.seen) w *= W.guard; if (s.c.warned) w *= W.warned; if (way === 'suite' && !s.c.time) w *= W.minute.fair; return w; }
// the ring's place after `sec` seconds: 1 is exactly on the mark. level 1 to 3 is Steady
export function ringAt(sec, level) { const { ring, slowFrom, steady } = WINDOW, a = ring * slowFrom; return sec <= a ? sec / ring : slowFrom + (sec - a) / ring * steady[level - 1]; }
export const secondsTo = (p, level) => { const { ring, slowFrom, steady } = WINDOW; return p <= slowFrom ? p * ring : ring * slowFrom + (p - slowFrom) * ring / steady[level - 1]; };
export const grade = (p, w) => { const e = Math.abs(p - 1); return e <= w ? 'clean' : e <= w * WINDOW.close ? 'close' : 'miss'; };
export function shoot(s, way, i, p) { s.way = way; s.minute = i; s.err = p - 1; s.width = width(s, way, i); s.grade = grade(p, s.width); return s.grade; }
export const result = (s) => ({ way: s.way, minute: minutes(s, s.way)[s.minute], grade: s.grade, err: s.err, width: s.width, burned: s.way === 'burn' });
