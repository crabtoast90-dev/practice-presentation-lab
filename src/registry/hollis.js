// The clash with Evelyn Hollis: rules only. Each beat she shows what she is about to do; you answer with one gift, then one press.
import { HOLLIS as D, NATURES, BEATS, GIFTS, SPIES } from './data.js'; import { mods, has, prep, own, width, note } from './night.js';
export const natureOf = (n, id) => (id === 'weapon' ? null : GIFTS[id]?.nature ?? SPIES[n.spy].nature);
export function begin(n, r) {
  const m = mods(n), rest = r.shuffle(D.order.slice(1)), all = [...D.order, D.last], known = prep(n, 'watch') ? watched(n) : [];
  const hearts = D.hearts + m.tough - (n.yard && !n.yard.won ? D.wounded : 0); if (m.tough) note(n, 'skin', 'heart');
  return { n, m, r, hp: D.hp, hearts, max: hearts, beat: 0, order: [D.order[0], ...rest], all, known, met: [], left: [own(n), ...n.gifts], spent: [], shut: [], landed: 0, now: null, reach: null, over: null, log: [], again: 0 };
}
// which two of her five the watch brings back: the same two all night
export const watched = (n) => { const a = ['ear', 'quick', 'skin', 'hush', 'breath'], k = n.seed % 5; return [a[k], a[(k + 2) % 5]]; };
export function next(s) { // what she does now
  if (s.over) return null; if (s.hp <= D.lastAt) s.end = (s.end ?? 0) + 1; let g = s.hp <= D.lastAt && s.end % 2 ? D.last : s.order[s.beat % s.order.length]; if (s.now?.g === g && g !== D.last) g = s.order[(s.beat + 1) % s.order.length]; s.beat++;
  s.reach = g === 'hush' ? [...s.left].sort((a, b) => match(s, b, g) - match(s, a, g))[0] ?? null : null; if (!s.left.length) refill(s); s.now = { g, nature: D.gifts[g] }; return s.now;
}
function refill(s) { s.left = s.spent.filter((x) => !s.shut.includes(x)); s.spent = []; s.round = (s.round ?? 1) + 1; }
const match = (s, id, g) => { const a = natureOf(s.n, id), b = D.gifts[g]; return !a ? -1 : BEATS[a] === b ? 2 : BEATS[b] === a ? 0 : 1; };
export const outcome = (s, id) => (id === 'weapon' ? 'plain' : ['lose', 'even', 'win'][match(s, id, s.now.g)]);
// her own weapon is always there, but never twice running while a gift can answer
export const choices = (s) => { const o = s.left.filter((g) => g !== s.reach); return o.length && s.log.at(-1)?.id === 'weapon' ? o : [...o, 'weapon']; };
export const isKnown = (s, g = s.now.g) => s.known.includes(g) || s.met.includes(g);
export function press(s, id) { // how the press will be: width, speed, whether the ring fades, whether it is needed
  const o = D.match[outcome(s, id)] ?? D.plain; let w = width(s.n, o.window) * (s.known.includes(s.now.g) ? D.known : 1); if (s.known.includes(s.now.g)) note(s.n, 'watch', 'press', 0); const breath = s.now.g === 'breath';
  return { w, speed: Math.min(D.fastest, 1 + D.faster * s.log.length) * (breath ? 1 / D.breathFast : 1), fade: s.now.g === 'ear' && outcome(s, id) !== 'win' ? D.fadeAt : null, rings: s.now.g === 'quick' ? 2 : 1, sure: id === 'hands', steady: s.m.steady };
}
export function land(s, id, grades) { // grades: one, or two against Quick; the worse one counts for what it costs her, the better for the blow
  const rank = { miss: 0, close: 1, clean: 2 }, sorted = [...grades].sort((a, b) => rank[a] - rank[b]), worst = sorted[0], best = sorted[sorted.length - 1], how = outcome(s, id), o = D.match[how] ?? D.plain, g = s.now.g;
  const grade = grades.length > 1 && worst !== best ? 'close' : worst; let dmg = grade === 'clean' ? o.clean : grade === 'close' ? o.close : 0, hurt = grade === 'miss' ? o.hurt : grade === 'close' ? o.hurtClose : 0;
  if (dmg && s.m.blow && grade === 'clean') { dmg += s.m.blow; note(s.n, 'heavy', 'blow'); } if (id === 'heavy' && dmg) { dmg += D.heavy; note(s.n, 'heavy', 'used'); } if (dmg && own(s.n) === 'edge' && s.landed) { const x = Math.floor(s.landed * D.edge); dmg += x; if (x) note(s.n, 'edge', 'hollis', x); }
  if (g === 'skin' && dmg && how !== 'win') dmg = Math.max(grade === 'clean' ? 1 : 0, dmg - D.skinTakes); if (g === 'breath' && hurt) hurt = D.breathHurt; if (id === 'skin') { if (hurt) note(s.n, 'skin', 'used'); hurt = 0; }
  if (id === 'hands') note(s.n, 'hands', 'used'); let shut = null; if (g === 'hush' && grade !== 'clean' && s.reach) { shut = s.reach; s.shut.push(shut); s.left = s.left.filter((x) => x !== shut); }
  if (id !== 'weapon') { s.left = s.left.filter((x) => x !== id); s.spent.push(id); } if (dmg) s.landed++; if (s.end) dmg += D.bleeds; s.hp = Math.max(0, s.hp - dmg); s.hearts = Math.max(0, s.hearts - hurt); if (!s.met.includes(g)) s.met.push(g);
  const e = { g, id, how, grade, dmg, hurt, shut, again: id === 'quick' && s.hp > 0 && s.hearts > 0 }; s.log.push(e); if (s.known.includes(g)) note(s.n, 'watch', 'press'); if (s.hp <= 0) s.over = 'won'; else if (s.hearts <= 0) s.over = 'lost'; return e;
}
export function second(s, grade) { const dmg = grade === 'clean' ? D.again : grade === 'close' ? 1 : 0; s.hp = Math.max(0, s.hp - dmg); if (dmg) s.landed++; note(s.n, 'quick', 'used'); note(s.n, 'quick', 'dmg', dmg); if (s.hp <= 0) s.over = 'won'; return dmg; }
export const result = (s) => ({ won: s.over === 'won', beats: s.log.length, hearts: s.hearts, max: s.max, log: s.log });
export { NATURES };
