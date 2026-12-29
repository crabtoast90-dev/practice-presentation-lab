// How the other side chooses. It plays fair: it sees the natures of the cards you hold, as you see its own, and knows by name only what Lantern has seen you play.
import { MIND, FOES, circle } from './cards.js';
import { outcome, natureOf, fork, play, ahead, again as act, nameNature, dice, shuffle } from './engine.js';
import { LENT, GIFTS } from './cards.js';
import { reader } from './players.js';

const foeKnows = (N, c) => N.E.id === 'reyes' ? false : N.seen.has(c);
// How likely the other side thinks its card f beats yours, c: exact if it knows c, by the circle if it does not.
const beats = (N, f, c, first) => { if (foeKnows(N, c)) return outcome(N, c, f, first).win ? 0 : 1; if (f === 'breath' && N.E.me >= 2 && !N.E.shut) return 1; const r = circle(natureOf(f), natureOf(c)); return r > 0 ? .92 : r < 0 ? .08 : .5; };
function able(N) { const E = N.E, ok = E.ban ? E.foes.filter((f) => natureOf(f) !== E.ban) : E.foes; return ok.length ? ok : E.foes; }
// What a card is worth keeping, and what it does beyond winning.
const extra = (N, f, p) => { const E = N.E; let v = 0; if (E.shut) return v; if (FOES[f].noScore) v += (1 - p) * .9; if (FOES[f].two) v += p * .8; if (f === 'hquick' && E.foes.length > 1) v += (1 - p) * .5; if (f === 'hush') v += .2; if (FOES[f].sees) v += p * .3; if (f === 'breath' && E.me < 2 && E.foes.length > 1) v -= MIND.keepLast; return v; };
function pick(N, list, value) { const v = list.map((f) => value(f) / MIND.heat), top = Math.max(...v), w = v.map((x) => Math.exp(x - top)); let r = N.rnd() * w.reduce((a, b) => a + b, 0); for (let i = 0; i < list.length; i++) if ((r -= w[i]) <= 0) return list[i]; return list.at(-1); }

// Thinking ahead: play every choice out a few times against a sensible spy, then lean on the habits.
const guess = (N, r) => { const E = N.E, unknown = E.hand.filter((c) => !foeKnows(N, c) && GIFTS[c]), pool = shuffle(LENT.filter((c) => !E.hand.includes(c) || unknown.includes(c)), r).filter((c) => !N.seen.has(c)); return E.hand.map((c) => { if (!unknown.includes(c) || GIFTS[c].own) return c; const i = pool.findIndex((g) => natureOf(g) === natureOf(c)); return i < 0 ? c : pool.splice(i, 1)[0]; }); };
export function finishIt(S, r) { const E = S.E; let k = 0; for (;;) { while (E.pending) { if (E.pending === 'ahead') ahead(S, reader.ahead(S)); else if (E.pending === 'again') act(S, reader.again(S)); else nameNature(S, reader.name(S)); } if (E.end || k++ > 12) break; const [c, o] = reader.pick(S, r); play(S, c, o); } return E.end === 'win' ? 0 : 1; }
// The whole picture of one exchange: for each card of theirs against each of yours, how often they win from there.
export function table(N, rows, begin, n) {
  const E = N.E, seed = Math.floor(N.rnd() * 1e9), hands = Array.from({ length: n }, (_, i) => guess(N, dice(seed + i)));
  return rows.map((f) => E.hand.map((_, j) => { let s = 0; for (let i = 0; i < n; i++) { const r = dice(seed + i * 31 + j), S = fork(N, r, hands[i]); begin(S, f, j); s += finishIt(S, r); } return s / n; }));
}
// Two minds guessing at each other: the mix of choices neither can be punished for (both sides learn against the other for a few hundred rounds).
export function mixed(M) {
  const R = M.length, C = M[0].length, rs = Array(R).fill(0), cs = Array(C).fill(0), rc = Array(R).fill(0), cc = Array(C).fill(0); let r = 0;
  for (let t = 0; t < 400; t++) { rc[r]++; for (let j = 0; j < C; j++) cs[j] += M[r][j]; let c = 0; for (let j = 1; j < C; j++) if (cs[j] < cs[c]) c = j; cc[c]++; for (let i = 0; i < R; i++) rs[i] += M[i][c]; r = 0; for (let i = 1; i < R; i++) if (rs[i] > rs[r]) r = i; }
  return { rows: rc.map((x) => x / 400), cols: cc.map((x) => x / 400), value: Math.max(...rs) / 400 };
}
const draw = (list, w, r) => { let t = r * w.reduce((a, b) => a + b, 0); for (let i = 0; i < list.length; i++) if ((t -= w[i]) <= 0) return list[i]; return list.at(-1); };
const best = (N, list, v) => { const top = Math.max(...v); return draw(list, v.map((x) => Math.exp((x - top) / MIND.nerve)), N.rnd()); };
export function commit(N) {
  const E = N.E; if (N.sim) return E.first === 'foe' ? lead(N) : { card: secret(N) };
  const list = able(N), n = N.depth ?? MIND.think, times = N.opened.filter((o) => o === 'force').length, open = E.count === 0;
  // Lantern looks first: true two times in three, less for each time you have opened with Force.
  const eyes = list.filter((f) => natureOf(f) === 'sight'); if (open && E.first === null && E.def.lantern && eyes.length && N.rnd() < (E.id === 'hollis' ? MIND.hollisLooks : MIND.looks) - MIND.warier * times) return { card: eyes[Math.floor(N.rnd() * eyes.length)] };
  // Habits: held on to, but less each time you have been seen to punish them.
  const habit = (f) => (f === 'breath' && E.me < 2 && list.length > 1 ? -MIND.habit : 0) + (E.id === 'reyes' ? (f === 'moved' && open ? MIND.habit : f === 'ana' && E.foes.length > 1 ? -MIND.habit / 2 : 0) : 0);
  if (E.first !== 'foe') { if (list.length === 1) return { card: list[0] }; const M = table(N, list, (S, f, j) => { S.E.foeCard = f; play(S, S.E.hand[j], []); }, n).map((row, i) => row.map((x) => x + habit(list[i]))); return { card: draw(list, mixed(M).rows, N.rnd()) }; }
  const M = table(N, list, (S, f, j) => { S.E.foeCard = f; S.E.foeShown = [f]; play(S, S.E.hand[j], []); }, n).map((row, i) => row.map((x) => x + habit(list[i])));
  if (N.shows === 1 || E.exact || E.foes.length < 2) return { card: best(N, list, M.map((row) => Math.min(...row))), shown: [E.foes[0]] };
  if (list.length < 2) return { card: list[0], shown: shuffle([list[0], E.foes.find((f) => f !== list[0])], N.rnd) };
  const pairs = list.flatMap((a, i) => list.slice(i + 1).map((b, k) => [i, i + 1 + k])), sol = pairs.map(([i, j]) => mixed([M[i], M[j]])), k = best(N, pairs.map((_, q) => q), sol.map((q) => q.value)), [i, j] = pairs[k];
  return { card: draw([list[i], list[j]], sol[k].rows, N.rnd()), shown: shuffle([list[i], list[j]], N.rnd) };
}
function secret(N) {
  const E = N.E, times = (n) => (E.def.lantern ? N.opened.filter((o) => o === n).length : 0), w = E.hand.map((c) => 1 + (E.count === 0 ? MIND.expect * times(natureOf(c)) : 0)), sum = w.reduce((a, b) => a + b, 0);
  return pick(N, able(N), (f) => { const p = E.hand.reduce((s, c, i) => s + w[i] * beats(N, f, c, null), 0) / sum; let v = 2 * p - 1 + extra(N, f, p);
    if (E.count === 0 && E.def.lantern && natureOf(f) === 'sight') v += Math.max(0, MIND.looksFirst - MIND.wary * times('force'));   // the habit, held less firmly the more it has been punished
    if (E.id === 'reyes') { if (f === 'moved' && E.count === 0) v += .8; if (f === 'ana' && E.foes.length > 1) v -= .5; }
    return v; });
}
// Going first: assume you will answer well with what you hold.
function lead(N) {
  const E = N.E, list = able(N), chance = (f) => E.hand.reduce((s, c) => s * beats(N, f, c, 'foe'), 1);
  if (N.shows === 1 || E.exact || list.length < 2) return { card: pick(N, list, (f) => { const p = chance(f) ** .5; return 2 * p - 1 + extra(N, f, p); }), shown: null, ...(N.shows === 1 || E.exact ? {} : { shown: [list[0]] }) };
  const pairs = []; for (const a of list) for (const b of list) if (a !== b) pairs.push([a, b]);
  const best = pick(N, pairs, ([a, b]) => { const worst = Math.min(...E.hand.map((c) => (beats(N, a, c, 'foe') + beats(N, b, c, 'foe')) / 2)), p = (worst + beatsMean(N, a)) / 2; return 2 * p - 1 + extra(N, a, p); });
  return { card: best[0], shown: N.rnd() < .5 ? best : [best[1], best[0]] };
}
const beatsMean = (N, f) => N.E.hand.reduce((s, c) => s + beats(N, f, c, 'foe'), 0) / N.E.hand.length;
// Answering cards it has been shown.
export function answer(N, shown) {
  if (N.forced) { const f = N.forced; N.forced = null; return f; }
  if (N.sim) return quickAnswer(N, shown); const list = able(N); if (list.length === 1) return list[0];
  const n = N.depth ?? MIND.think, seed = Math.floor(N.rnd() * 1e9);
  return best(N, list, list.map((f) => { let t = 0; for (let i = 0; i < n; i++) { const r = dice(seed + i), S = fork(N, r, guess(N, r)); S.forced = f; const c = shown[Math.floor(r() * shown.length)]; if (!S.E.hand.includes(c)) S.E.hand.push(c); play(S, c, shown.filter((o) => o !== c)); t += finishIt(S, r); } return t / n - (f === 'breath' && N.E.me < 2 ? MIND.habit / 2 : 0); }));
}
function quickAnswer(N, shown) { return pick(N, able(N), (f) => { const p = shown.reduce((s, c) => s + (outcome(N, c, f, 'me').win ? 0 : 1), 0) / shown.length; return 2 * p - 1 + extra(N, f, p) - (p > .5 ? MIND.spend * (f === 'hskin' ? 1 : 0) : 0); }); }
// Quick: a second card at once, against a card in plain sight.
export function again(N, mine) { const E = N.E, list = E.foes; return pick(N, list, (f) => (outcome(N, mine, f, E.x.first).win ? -1 : 1) + (f === 'breath' && E.me < 2 ? -.6 : 0) + (f === 'hskin' ? .5 : 0)); }
