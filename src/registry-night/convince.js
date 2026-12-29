// Convincing him: rules only. He says something that holds him back, you answer in one of four ways, and you decide when to ask.
import { CONVINCE as C, SPIES } from './data.js'; import { mods, has, prep, note } from './night.js';
export function begin(n, r) {
  const rest = r.shuffle(['alone', 'ten', 'door', 'after']).slice(0, 2), mid = r.shuffle(['burned', 'ana', ...rest]);
  return { n, m: mods(n), order: ['who', ...mid], i: 0, trust: 0, patience: n.exposure >= C.tired ? C.tiredPatience : C.patience, looks: C.looks + mods(n).looks, seen: [], strong: {}, last: null, streak: 0, by: {}, said: [], over: null, word: has(n, 'word') ? 1 : 0, ear: has(n, 'ear') ? 1 : 0, heard: false, file: prep(n, 'file') };
}
export const knows = (s) => s.file || s.heard;
export const mood = (s) => (s.trust >= C.need ? 3 : s.trust >= C.need - C.gap ? 2 : s.trust >= 2.5 ? 1 : 0); // shut, listening, wavering, ready
export const objection = (s) => s.order[s.i];
export const ways = (s) => C.ways.map((id) => ({ id, guess: id === 'truth' && !knows(s), wrong: id === SPIES[s.n.spy].bad && !has(s.n, 'word') }));
// what she saw in his room helps only where that answer is a good one
export const helped = (s, way) => !!s.strong[way] && C.fit[objection(s)][way] >= 2;
export function worth(s, way, believed = false) {
  const spy = SPIES[s.n.spy]; let f = C.fit[objection(s)][way]; if (believed) return 2.5;
  if (way === 'truth' && !knows(s)) return -1; if (way === spy.bad && !has(s.n, 'word')) return -1; if (!f) return 0;
  if (way === spy.way || (way === 'seduce' && has(s.n, 'word'))) f += .5; if (helped(s, way)) f += .6; if (s.last === way) f += C.commit * .5; return f + s.m.charm * .15;
}
export function look(s, spot) { if (s.looks < 1 || s.seen.includes(spot) || s.over) return false; s.looks--; s.seen.push(spot); const w = C.spots[spot]; if (w) s.strong[w] = true; else s.patience++; if (s.m.looks && s.seen.length > C.looks) note(s.n, 'ear', 'look'); return true; }
export function listen(s) { if (!s.ear) return false; s.ear = 0; s.heard = true; note(s.n, 'ear', 'used'); return true; }
export function say(s, way, believed = false) {
  if (s.over) return null; if (believed) { if (!s.word) return null; s.word = 0; note(s.n, 'word', 'used'); }
  const v = worth(s, way, believed), id = objection(s), saw = !believed && helped(s, way); if (v <= 0) { s.patience--; s.trust = Math.max(0, s.trust + v); } else { s.trust += v; s.by[way] = (s.by[way] ?? 0) + v; if (s.m.charm) note(s.n, 'word', 'charm', .15); if (way === 'truth' && s.file) note(s.n, 'file', 'truth'); if (way === 'truth' && s.heard && !s.file) note(s.n, 'ear', 'truth'); }
  s.said.push({ id, way, v, believed }); s.last = way; s.i++; if (s.patience <= 0) s.over = 'shut'; else if (s.i >= s.order.length) s.lastChance = true; return { id, way, v, believed, saw, mood: mood(s) };
}
export const canAsk = (s) => !s.over && s.i >= C.askFrom;
export function ask(s) { if (!canAsk(s)) return null; if (s.trust >= C.need) { s.over = 'yes'; return true; } s.patience--; s.asked = (s.asked ?? 0) + 1; if (s.patience <= 0 || s.lastChance) s.over = 'shut'; return false; }
export function result(s) { const top = [...s.said].filter((x) => x.v >= 1.9).sort((a, b) => b.v - a.v), ways = [...new Set(top.map((x) => x.way))], way = ways[0] ?? Object.entries(s.by).sort((a, b) => b[1] - a[1])[0]?.[0] ?? null; return { won: s.over === 'yes', way, ways, late: Math.max(0, s.i - C.late), said: s.said, looks: s.seen, trust: s.trust }; }
