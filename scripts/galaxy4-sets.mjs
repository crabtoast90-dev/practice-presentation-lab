// How often a system with each set bonus wins (Brian, 2026-12-29: "I want to know the winrates for each set bonus as well (2/4/6 of every type)"). A fifth section after the four of galaxy4-worth.mjs, from the games of one run, like the resources.
// What is written down of a game: `s` in galaxy4-record.mjs. A game recorded before that day has none and is left out.
import { KINDS, RES } from '../src/galaxy4/data.js'; import { VERSION } from '../src/galaxy4/version.js';
import { HEART, WORLDS } from '../src/galaxy4/worlds.js'; import { SETS, YEARS } from './galaxy4-record.mjs'; import { against, FEW, many, pc, pts } from './galaxy4-tables.mjs';
export const HEAD_SETS = '### How often each set bonus wins';
// Which resource the worlds of each element carry most and least often (Brian, 2026-12-29: "We should also keep this chart in mind when assessing tuning... Light is the weakest combat type, but I see now that part of that is that it has the most Prestige planets"). The same count as "Which pairs exist" in the planet library; the Heart is left out.
export const pairs = () => Object.keys(KINDS).map((e) => { const n = Object.keys(RES).map((r) => [RES[r].name, WORLDS.filter((w) => w.id !== HEART && w.kinds.includes(e) && w.res.includes(r)).length]).sort((a, b) => b[1] - a[1]); return `${KINDS[e].name} with ${n[0][0]} (${n[0][1]} worlds) and least with ${n.at(-1)[0]} (${n.at(-1)[1]})`; }).join(', ');
const NAME = (k) => (KINDS[k] ?? RES[k]).name, LAST = SETS.length;
// The systems of one year: [levels..., planets held, won].
const rows = (recs, y) => recs.filter((r) => r.s?.[y]).flatMap((r) => r.s[y].map((v, i) => [...v, +(r.win === i)]));
export function sets(recs, { who = 'the computer players' } = {}) {
  const L = [HEAD_SETS, ''], with_ = recs.filter((r) => r.s?.[YEARS[0]]); if (!with_.length) return [...L, 'No games with their set bonuses written down.'].join('\n');
  L.push(`From ${many(with_.length, 'game')}${with_[0].kind.startsWith('person') ? '' : `, rules number ${VERSION.rules}`}${with_.length < FEW.games ? '. **Too few games to read: these numbers can be chance**' : ''}. The games are played by ${who}. A fifth is even. Each cell: how often such a system won, then how much more often than systems holding as many planets, then how many systems that was.`);
  for (const y of YEARS) {
    const S = rows(recs, y), all = {}; for (const s of S) { const c = all[s[LAST]] ??= [0, 0]; c[0]++; c[1] += s[LAST + 1]; }
    const part = (i, lv) => { const q = S.filter((s) => s[i] === lv); if (!q.length) return '- (0)'; const cells = {}; let won = 0; for (const s of q) { cells[s[LAST]] = (cells[s[LAST]] ?? 0) + 1; won += s[LAST + 1]; } const { fair, m } = against(cells, all, q.length, won); return `${pc(won / q.length)} (${pts(fair)} ±${Math.max(1, Math.round(m * 100))}, ${q.length}${q.length < FEW.systems ? ', too few' : ''})`; };
    L.push('', `| In year ${y} | Without it | The bonus of two | Of four | Of six |\n|---|---|---|---|---|`, ...SETS.map((k, i) => `| ${NAME(k)} | ${[0, 1, 2, 3].map((lv) => part(i, lv)).join(' | ')} |`));
  }
  L.push('', 'How the numbers were reached:', '- **Which bonus:** the highest one a system had at the start of that year, as the game counts it, with every planet awake. A system with the bonus of six is not counted again under four or two, so a column shows what stopping there goes with.', '- **More often than systems holding as many planets:** a system that is ahead holds more planets and so reaches more bonuses, which flatters the plain number. This one holds each system against all systems with the same number of planets in that year: +5 means 5 games in a hundred more than those. It cannot allow for everything: who reaches six of a kind has often chosen its worlds well in other ways too.', `- **Elements carry resources:** the worlds of an element do not earn all resources equally often, so an element's numbers are partly those of its resources. Most often: ${pairs()}.`, '- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases. With 54 cells in a table, about 3 fall outside their margin by luck.');
  return L.join('\n');
}
