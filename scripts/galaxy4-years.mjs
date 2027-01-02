// In how many years does an earning building (Gardens, Observatory, Foundry, plain or Great) pay for itself? Brian's rule (2027-01-01): never more than 15. Counted in whole games by node scripts/galaxy4-works.mjs --games (kickoff 83): this file is the watcher, which only looks, and the table.
// What it adds: the same system is read with and without the building, by the rules, so every bonus is in it: people, sets, technologies, traits. For a Great one: Great against plain. All four resources count alike, one for one with the Energy paid. What rivals of a difficulty earn on top (boost in game.js) is left out, so every system counts as a player's would. More people through more Food are not counted for the building.
// Two counts: `years` is the price by what it adds in the year it is bought; `took` follows it from year to year, a dark planet adding nothing, until it has given back what it cost (null: it had not by the end of the game or until it was torn down).
import * as C from '../src/galaxy4/core.js'; import * as R from '../src/galaxy4/game.js'; import { ADDS, TIME, WORK } from '../src/galaxy4/data.js'; import { bought, stood } from './galaxy4-record.mjs'; import { countWorks, newWorks, works } from './galaxy4-learned.mjs';
export const RULE = 15, EARN = ['foundry', ...Object.keys(ADDS)];
const sum = (T) => T.energy + T.food + T.science + T.prestige, given = (s, r, b, great) => { const put = (o) => { const c = C.copy(s); Object.assign(c.rings[r], o); return sum(C.read(c).tot); }; return put({ b, great }) - put(great ? { b, great: false } : { b: null, great: false }); };
export function watchYears(G) {
  const was = G.sys.map(stood), worth = G.sys.map((s) => [s.works ?? 0, s.built ?? 0]), all = [], open = [], none = [G.sys.map(() => 0), G.sys.map(() => 0)];
  return {
    step() {
      const o = { works: [] }; bought(o, G.sys, G.t, none, was);
      for (const [b, great, side, , , , id] of o.works) { const s = G.sys[side], q = worth[side], cost = R.workPrice({ ...s, works: q[0], built: q[1] }, !!great), r = s.rings.findIndex((p) => p?.id === id), n = q[1]; q[0] += WORK.first * (great ? R.greatOf(s) : 1); q[1]++; if (!EARN.includes(b)) continue; const e = { b, great, side, t: +G.t.toFixed(1), n, cost, adds: given(s, r, b, !!great), took: null }; all.push(e); open.push({ e, id, back: 0, next: G.t, at: G.t }); }
      G.sys.forEach((s, i) => { worth[i] = [s.works ?? 0, s.built ?? 0]; });
      for (let i = open.length - 1; i >= 0; i--) { const q = open[i], { e } = q; if (G.t < q.next) continue; const s = G.sys[e.side], ok = (p) => p?.b === e.b && (!e.great || p.great); let r = s.rings.findIndex((p) => p?.id === q.id); if (r < 0) { r = s.rings.findIndex((p) => ok(p) && !open.some((x) => x !== q && x.e.side === e.side && x.id === p.id && x.e.great === e.great)); /* it moved with the planet that replaced its own */ if (r >= 0) q.id = s.rings[r].id; } if (r < 0 || !ok(s.rings[r])) { open.splice(i, 1); continue; }
        const v = given(s, r, e.b, !!e.great); if (q.back + v >= e.cost) { e.took = +(q.next - q.at + (e.cost - q.back) / v).toFixed(1); open.splice(i, 1); } else { q.back += v; q.next += 1; } }
    },
    done: () => all.map((e) => ({ ...e, adds: +e.adds.toFixed(1), years: +Math.min(999, e.cost / Math.max(.01, e.adds)).toFixed(1) })),
  };
}
const qu = (L, q) => L.slice().sort((a, b) => a - b)[Math.floor((L.length - 1) * q)], pc = (v) => `${Math.round(v * 100)}%`, mean = (L) => L.reduce((a, b) => a + b, 0) / (L.length || 1), NAME = { foundry: 'Foundry', gardens: 'Gardens', observatory: 'Observatory' };
export const STEP = [[0, 0], [1, 2], [3, 5], [6, 8], [9, 99]], span = ([a, b]) => (a === b ? `${a || 'none'}` : b > 90 ? `${a} or more` : `${a} to ${b}`);
// L: the games of one state on one map, as galaxy4-works.mjs hands them over
export function table(L) {
  const E = L.flatMap((o) => o.years), out = [], yr = (Q) => (Q.length < 5 ? (Q.length ? `(${Q.length})` : '-') : `${Math.round(qu(Q.map((e) => e.years), .5))}`);
  const rows = EARN.flatMap((b) => [0, 1].map((g) => [`${g ? 'Great ' : ''}${NAME[b]}`, E.filter((e) => e.b === b && !!e.great === !!g)]));
  out.push('', `| Earning building | Bought in a game, by all five | Energy paid | Adds a year | Years to pay for itself: the middle one | Half of them between | Within ${RULE} years | Followed: really paid back within ${RULE} years | The first player's: the middle one |`, `|${'---|'.repeat(9)}`);
  for (const [name, Q] of rows) { const F = Q.filter((e) => e.t <= TIME.years - RULE), mine = Q.filter((e) => !e.side); out.push(Q.length ? `| ${name} | ${(Q.length / L.length).toFixed(1)} | ${Math.round(qu(Q.map((e) => e.cost), .5))} | ${qu(Q.map((e) => e.adds), .5).toFixed(1)} | ${yr(Q)} | ${Math.round(qu(Q.map((e) => e.years), .25))} and ${Math.round(qu(Q.map((e) => e.years), .75))} | ${pc(mean(Q.map((e) => +(e.years <= RULE))))} | ${F.length ? pc(mean(F.map((e) => +(e.took != null && e.took <= RULE)))) : '-'} | ${mine.length ? `${yr(mine)}${mine.length < 5 ? '' : ` (${mine.length} bought)`}` : '-'} |` : `| ${name} | 0 |${' - |'.repeat(7)}`); }
  out.push('', `Years, the middle one, by how many buildings the system had bought before (a Great step counts as one; in brackets: too few to say, and how many):`, '', `| Earning building | ${STEP.map(span).join(' | ')} |`, `|${'---|'.repeat(STEP.length + 1)}`);
  for (const [name, Q] of rows) out.push(`| ${name} | ${STEP.map(([a, b]) => yr(Q.filter((e) => e.n >= a && e.n <= b))).join(' | ')} |`);
  const part = { works: newWorks(), maps: { [L[0].size]: [] } }; for (const o of L) countWorks(part.works, o.rec); out.push('', works(part, { pile: false }).split('\nHow the numbers')[0]); return out.join('\n');
}
