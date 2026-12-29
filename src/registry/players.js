// Scripted players for the quick check. They know only what a person at the screen knows.
import * as R from './engine.js';
import { circle, SPIES, LENT, PREPS } from './cards.js';
const any = (l, r) => l[Math.floor(r() * l.length)];

export const randomPlayer = { pick(N, r) { const E = N.E, card = any(E.hand, r), k = R.showsNeeded(N, card); return [card, R.shuffle(E.hand.filter((c) => c !== card), r).slice(0, k)]; }, ahead: (N, r) => (r() < .5 ? any(N.E.hand.filter((c) => c !== N.E.x.mine), r) : null), again: (N, r) => any(N.E.hand.filter((c) => c !== 'quick'), r), name: (N, r) => any(['sight', 'guile', 'force'], r) };

// Reads: looks up every card it has seen, goes by the circle for the rest, uses habits once told, and keeps in mind what it will need later.
const p = (N, m, f, first) => (N.known.has(f) ? (R.outcome(N, m, f, first).win ? 1 : 0) : (() => { const c = circle(R.natureOf(m), R.natureOf(f)); if (!N.E.hush && ((m === 'steady' && first === 'foe') || (m === 'red' && N.E.me >= 1))) return .95; return c > 0 ? .9 : c < 0 ? .1 : m === 'hands' ? .95 : .5; })());
const plus = (N, m, w) => { if (N.E.hush) return 0; return { heavy: w * .8, skin: (1 - w) * .8, quick: (1 - w) * .7, ear: .35, way: .2, sweet: .35, luck: .25, second: (1 - w) * .3, tireless: N.E.played.length ? .3 : -.1, quiet: w * .35, steady: N.E.first === 'foe' ? 0 : -.4, red: N.E.me >= 1 ? 0 : -.4, faces: .3 }[m] ?? 0; };
function weights(N) { const E = N.E; return E.foes.map((f) => { let w = 1; const n = R.natureOf(f), known = N.known.has(f); if (E.ban === n && E.foes.some((g) => R.natureOf(g) !== E.ban)) return 0; if (E.count === 0 && E.def.lantern && N.habits.has('look') && n === 'sight') w *= 3 / (1 + N.opened.filter((o) => o === 'force').length); if (E.id === 'reyes' && N.habits.has('angry')) { if (E.count === 0 && n === 'force') w *= 4; if (n === 'guile' && E.foes.length > 1) w *= .4; } if (known && f === 'breath' && E.me < 2) w *= .3; return w; }); }
function later(N, m) { const E = N.E, rest = E.foes; return rest.length ? rest.reduce((s, f) => s + p(N, m, f, null), 0) / rest.length : 0; }
export const reader = {
  pick(N, r) {
    const E = N.E; let best = null;
    for (const m of E.hand) { let w;
      if (E.first === 'foe') w = E.foeShown.reduce((s, f) => s + p(N, m, f, 'foe'), 0) / E.foeShown.length;
      else if (E.first === 'me') { const vs = (c) => { const v = E.foes.map((f) => p(N, c, f, 'me')); return Math.min(...v) * .8 + v.reduce((a, b) => a + b, 0) / v.length * .2; }; w = m === 'borrowed' && !E.hush ? .75 : vs(m); if (N.shows === 2 && !E.exact) { const v = E.foes.map((f) => p(N, m, f, 'me')); w = (w + v.reduce((a, b) => a + b, 0) / v.length) / 2; } }
      else { const ws = weights(N), sum = ws.reduce((a, b) => a + b, 0); w = E.foes.reduce((s, f, i) => s + ws[i] * p(N, m, f, null), 0) / sum; }
      const v = 2 * w - 1 + plus(N, m, w) - .35 * later(N, m) + r() * (N.sim ? .9 : .3); if (!best || v > best.v) best = { m, v }; }
    const k = R.showsNeeded(N, best.m), rest = E.hand.filter((c) => c !== best.m), want = best.m === 'borrowed' ? 'sight' : { sight: 'force', force: 'guile', guile: 'sight' }[R.natureOf(best.m)];
    return [best.m, [...rest].sort((a, b) => (R.natureOf(b) === want) - (R.natureOf(a) === want)).slice(0, k)];
  },
  ahead(N) { const E = N.E, ok = E.hand.filter((c) => c !== E.x.mine && R.outcome(N, c, E.x.foe, E.x.first).win); return ok.sort((a, b) => later(N, a) - later(N, b))[0] ?? null; },
  again(N) { const E = N.E, l = E.hand.filter((c) => c !== 'quick'); return l.sort((a, b) => (R.outcome(N, b, E.x.foe, E.x.first).win - R.outcome(N, a, E.x.foe, E.x.first).win) || later(N, a) - later(N, b))[0]; },
  name(N) { const E = N.E, cnt = (n) => E.foes.filter((f) => R.natureOf(f) === n).length; const mine = {}; E.hand.forEach((c) => { mine[R.natureOf(c)] = (mine[R.natureOf(c)] ?? 0) + 1; }); return ['sight', 'guile', 'force'].filter(cnt).sort((a, b) => ({ sight: mine.guile ?? 0, guile: mine.force ?? 0, force: mine.sight ?? 0 }[b] - { sight: mine.guile ?? 0, guile: mine.force ?? 0, force: mine.sight ?? 0 }[a]))[0] ?? 'force'; },
};
export function playEncounter(N, who, r) { const E = R.startEncounter(N); while (!E.end) { const [c, s] = who.pick(N, r); R.play(N, c, s); while (E.pending) { if (E.pending === 'ahead') R.ahead(N, who.ahead(N, r)); else if (E.pending === 'again') R.again(N, who.again(N, r)); else R.nameNature(N, who.name(N, r)); } } return E; }
export function playNight(setup, who) { const N = R.newNight(setup), r = R.dice(setup.seed + 7777); while (!N.over) playEncounter(N, who, r); return N; }
export function randomSetup(seed, shows) { const r = R.dice(seed + 31); return { seed, shows, spy: any(Object.keys(SPIES), r), lent: R.shuffle(LENT, r).slice(0, 4), preps: R.shuffle(Object.keys(PREPS), r).slice(0, 2) }; }


// Thinks ahead: the same picture of the exchange that Hollis draws, from the other chair, with only what a person could know. An upper bound, not a person.
import { finishIt, mixed } from './brain.js';
export const thinker = { ...reader, pick(N, r) {
  const E = N.E, n = N.think ?? 12, seed = Math.floor(r() * 1e9), ok = E.foes.filter((f) => E.ban !== R.natureOf(f)), theirs = E.first === 'foe' ? E.foeShown : E.first === 'me' ? [null] : ok.length ? ok : E.foes;
  const mine = E.hand.flatMap((c) => { const k = R.showsNeeded(N, c), rest = E.hand.filter((h) => h !== c); return !k ? [[c, []]] : c === 'borrowed' ? [[c, rest.sort((a, b) => (R.natureOf(b) === 'sight') - (R.natureOf(a) === 'sight')).slice(0, k)]] : rest.map((h) => [c, [h]]); });
  const M = theirs.map((f) => mine.map(([c, o], j) => { let s = 0; for (let i = 0; i < n; i++) { const q = R.dice(seed + i * 17 + j), S = R.fork(N, q); if (f) S.E.foeCard = f; R.play(S, c, o); s += finishIt(S, q); } return s / n; }));
  let t = r(); if (!theirs[0]) { let b = 0; M[0].forEach((x, j) => { if (x < M[0][b]) b = j; }); return mine[b]; } const w = mixed(M).cols; for (let j = 0; j < w.length; j++) if ((t -= w[j]) <= 0) return mine[j]; return mine.at(-1);
} };
