// What a system DOES in a game of the fourth open galaxy, not what it owns (Brian, 2026-12-31: "extract learnings from the 5000 games per night that aren't specific to the tuning of individual combat or resource types"). Written down for each of the five systems of every game of the night, and made into two tables of the night's file: "What winners do", and the same from night to night.
// The watcher only looks: it listens as the log does (listen in game.js) and works with copies; that a game with it is the same game as without is proved by
//   node scripts/galaxy4-does.mjs [--n=4]
// No world, building, technology, element or resource is named in here: those are in the tables of worth.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'; import { fileURLToPath } from 'node:url';
import * as R from '../src/galaxy4/game.js'; import * as C from '../src/galaxy4/core.js'; import { byId } from '../src/galaxy4/worlds.js'; import { SIZES, TIME } from '../src/galaxy4/data.js';
import { earns, levels, lit as strength, SETS, standing } from './galaxy4-record.mjs'; import { mean } from './galaxy4-tables.mjs';
export const YEARS = [30, 50, 70], EARLY = 40, NEAR = 3, IDLE = [40, 80]; // when Energy and Strength are read; before which year a fight is an early one; within how many years of flight a stronger system is "within reach"; the years over which lying Energy is averaged

// ---- What is written down. show: how a number is shown (times: kept as a logarithm, because it grows so steeply that a few giants would make the average; what is shown is the typical one and how many times as much); at: the year whose standing it is held against (see like below); get: from what the watcher kept of one system (null: does not apply to it).
const pct = (x) => `${Math.round(x * 100)}%`, year = (x) => x.toFixed(1), n1 = (x) => x.toFixed(1), n2 = (x) => x.toFixed(2), whole = (x) => `${Math.round(x)}`, had = (v) => (d) => +(v(d) != null), times = (x) => Math.exp(x).toFixed(2);
export const ROWS = [
  ...YEARS.map((y) => ({ k: `idle${y}`, group: 'Energy', name: `Energy lying unspent in year ${y}, as a share of all it had earned by then`, show: pct, at: y, get: (d) => d.y[y][0] / Math.max(1, d.y[y][1]) })),
  { k: 'idle', group: 'Energy', name: `The same, on the average of years ${IDLE[0]} to ${IDLE[1]}`, show: pct, at: 50, get: (d) => d.idle },
  ...YEARS.map((y) => ({ k: `arms${y}`, group: 'Strength', name: `Strength for each 1 it earned a year, year ${y}`, show: times, at: y, get: (d) => Math.log(Math.max(.01, d.y[y][2] / Math.max(1, d.y[y][3]))) })),
  { k: 'seen', group: 'Building up', name: 'Worlds it had revealed by year 30', show: n1, at: 30, get: (d) => d.y[30][4] },
  { k: 'full', group: 'Building up', name: 'Year all six rings were full, of those who got there', show: year, at: 30, get: (d) => d.full },
  { k: 'swaps', group: 'Building up', name: 'Planets it gave up for a better one', show: n1, at: 50, get: (d) => d.swaps },
  { k: 'leg1', group: 'Building up', name: 'Year of its first legendary world, of those who took one', show: year, at: 30, get: (d) => d.leg[0] ?? null },
  { k: 'leg2had', group: 'Building up', name: 'Took a second legendary world', show: pct, at: 50, get: had((d) => d.leg[1]) },
  { k: 'leg2', group: 'Building up', name: 'Year of the second, of those who took two', show: year, at: 50, get: (d) => d.leg[1] ?? null },
  { k: 'two', group: 'Building up', name: 'Year of its first set of two', show: year, at: 30, get: (d) => d.sets[0][0] ?? null },
  { k: 'fourhad', group: 'Building up', name: 'Had a set of four', show: pct, at: 50, get: had((d) => d.sets[1][0]) },
  { k: 'four', group: 'Building up', name: 'Year of its first set of four, of those who had one', show: year, at: 30, get: (d) => d.sets[1][0] ?? null },
  { k: 'sixhad', group: 'Building up', name: 'Had a set of six', show: pct, at: 50, get: had((d) => d.sets[2][0]) },
  { k: 'six', group: 'Building up', name: 'Year of its first set of six, of those who had one', show: year, at: 50, get: (d) => d.sets[2][0] ?? null },
  { k: 'begun', group: 'Fights with systems', name: 'Fights it began', show: n2, at: 50, get: (d) => d.begun },
  { k: 'early', group: 'Fights with systems', name: `Fights it began before year ${EARLY}`, show: n2, at: 30, get: (d) => d.early },
  { k: 'weaker', group: 'Fights with systems', name: 'Began against a weaker system, by the forecast when it set out', show: n2, at: 50, get: (d) => d.weaker },
  { k: 'stronger', group: 'Fights with systems', name: 'Began against a stronger system, by the forecast when it set out', show: n2, at: 50, get: (d) => d.stronger },
  { k: 'leader', group: 'Fights with systems', name: 'Began against whoever led in Prestige', show: n2, at: 50, get: (d) => d.leader },
  { k: 'idlechase', group: 'Fights with systems', name: 'Chases that never became a fight', show: n2, at: 50, get: (d) => Math.max(0, d.chases - d.begun) },
  { k: 'attacked', group: 'Fights with systems', name: 'Fights others began against it', show: n2, at: 50, get: (d) => d.attacked },
  { k: 'won', group: 'Fights with systems', name: 'Fights won, whoever began', show: n2, at: 50, get: (d) => d.won },
  { k: 'lost', group: 'Fights with systems', name: 'Fights lost, whoever began', show: n2, at: 50, get: (d) => d.lost },
  { k: 'spoils', group: 'Fights with systems', name: 'Share of its final Prestige that came out of won fights', show: pct, at: 50, get: (d) => d.spoils / Math.max(1, d.score) },
  { k: 'raiders', group: 'On the map', name: 'Raiders beaten', show: n1, at: 50, get: (d) => d.raiders },
  { k: 'flying', group: 'On the map', name: 'Years spent flying', show: n1, at: 50, get: (d) => d.flying },
  { k: 'danger', group: 'On the map', name: `Years with a system it would lose to within ${NEAR} years of flight`, show: n1, at: 50, get: (d) => d.danger },
  { k: 'heart', group: 'The Heart', name: 'Went to the Heart after the gate could open, while it was still there', show: pct, at: 50, get: had((d) => d.heart) },
  { k: 'heartat', group: 'The Heart', name: 'Year it got there, of those who went', show: year, at: 50, get: (d) => d.heart },
  { k: 'hearttook', group: 'The Heart', name: 'Took the Heart', show: pct, at: 50, get: (d) => d.took },
];

// ---- Watching one game. step() after every step of the clock, when everybody has thought; done() at the end.
export function watchDoing(G, clock = null) { // clock: { ms }, for the proof: the time spent in here
  const timed = (f) => (!clock ? f : (...a) => { const t = performance.now(); try { return f(...a); } finally { clock.ms += performance.now() - t; } });
  const S = G.sys.map((s) => ({ y: {}, idle: 0, full: null, swaps: 0, leg: [], sets: [[], [], []], begun: 0, early: 0, weaker: 0, stronger: 0, leader: 0, chases: 0, attacked: 0, met: 0, won: 0, lost: 0, spoils: 0, raiders: 0, flying: 0, danger: 0, heart: null, took: 0, score: 0, stand: {} })), at = (t) => +t.toFixed(1);
  const purse = G.sys.map((s) => s.energy), earned = G.sys.map(() => 0), shape = G.sys.map(() => ''), lv = G.sys.map(() => SETS.map(() => 0)), plan = G.sys.map(() => ({})), idle = G.sys.map(() => []); let last = G.t, yr = Math.floor(G.t);
  const sets = () => G.sys.forEach((s, i) => { const k = s.rings.map((p) => (p ? p.id + (p.moon ?? '') : '-')).join() + s.tech.length + (s.call?.lv ?? 0); if (k === shape[i]) return; shape[i] = k; const L = levels(s); SETS.forEach((_, q) => { while (lv[i][q] < L[q]) S[i].sets[lv[i][q]++].push(at(G.t)); }); if (S[i].full == null && !R.free(s)) S[i].full = at(G.t); });
  // Who is in danger: another system that it may have to fight, that it would lose to as both stand now, and that could be where it is (or where it lands next) within NEAR years. blind: a stand-in that looks at nobody on its way, so that asking changes nothing in the game.
  const danger = () => { const hot = G.sys.map(() => false); for (const a of G.sys) for (const b of G.sys) { if (b.side <= a.side || R.calm(a, b) > 0 || C.out(a) || C.out(b)) continue; const way = (u, v) => R.years(G, { ...u, blind: true, hunt: null }, v.at ?? v.leg.b) ?? 99, ab = way(a, b), ba = way(b, a); if (ab > NEAR && ba > NEAR) continue; const m = C.trial(a, b).margin; if (m < 0 && ba <= NEAR) hot[a.side] = true; if (m > 0 && ab <= NEAR) hot[b.side] = true; } hot.forEach((h, i) => { if (h) S[i].danger++; }); };
  R.listen({ G, act: (k, a, run) => run(),
    year: timed(() => { G.sys.forEach((s, i) => { earned[i] += Math.max(0, s.energy - purse[i]); }); }), // after the clock has moved and before anybody thinks: what came in, and nothing spent yet
    fight: timed((a, b) => { if (a.raider || b.raider) return; const top = Math.max(...G.sys.map((s) => s.score)), one = (x, y) => { const d = S[x.side]; if (x.hunt !== y.side) return false; d.begun++; S[y.side].attacked++; if (G.t < EARLY) d.early++; if (y.score >= top) d.leader++; const m = plan[x.side][y.side]; if (m != null) d[m > 0 ? 'weaker' : 'stronger']++; return true; }, A = one(a, b), B = one(b, a); if (!A && !B) { S[a.side].met++; S[b.side].met++; } }),
    news: timed((e) => {
      if (e.k === 'hunt' && typeof e.on === 'number') { S[e.side].chases++; plan[e.side][e.on] = C.trial(G.sys[e.side], G.sys[e.on]).margin; }
      else if (e.k === 'fightEnd') { const { a, b } = e.f, W = e.win ? b : a, L = e.win ? a : b; if (!W.raider && !L.raider) { S[W.side].won++; S[L.side].lost++; S[W.side].spoils += e.pays.prestige; } else if (!W.raider) S[W.side].raiders++; }
      else if (e.k === 'took') { const d = S[e.side]; if (e.id === R.HEART) d.took = 1; else if (byId[e.id].rarity === 'legendary') d.leg.push(at(e.t)); }
    }) });
  let held = G.sys.map((s) => s.rings.map((p) => p?.id)); sets();
  return {
    step: timed(() => {
      const dt = G.t - last; last = G.t; G.sys.forEach((s, i) => { purse[i] = s.energy; if (s.leg || s.path.length) S[i].flying += dt; if (S[i].heart == null && G.heart && s.at === 0 && R.heartHere(G)) S[i].heart = at(G.t); });
      if (G.news.some((e) => e.k === 'took')) { const now = G.sys.map((s) => s.rings.map((p) => p?.id)); now.forEach((r, i) => { S[i].swaps += held[i].filter((id) => id && !r.includes(id)).length; }); held = now; } sets();
      const y = Math.floor(G.t + 1e-6); if (y === yr) return; yr = y; danger(); G.sys.forEach((s, i) => { if (y >= IDLE[0] && y <= IDLE[1]) idle[i].push(s.energy / Math.max(1, earned[i])); });
      if (YEARS.includes(y)) { const M = G.sys.map(strength), [st, pr] = standing(M, G.sys.map((s) => s.score)); G.sys.forEach((s, i) => { S[i].y[y] = [Math.round(s.energy), Math.round(earned[i]), Math.round(M[i]), +earns(s).reduce((a, v, q) => a + v * (1 + R.boost(G, s, ['energy', 'food', 'science', 'prestige'][q])), 0).toFixed(1), G.nodes.filter((n) => n.known[i]).length]; S[i].stand[y] = `${st[i]}${pr[i]}`; }); }
    }),
    done() { R.listen(null); return S.map((d, i) => ({ ...d, idle: +mean(idle[i]).toFixed(4), flying: +d.flying.toFixed(1), score: Math.floor(G.sys[i].score) })); },
  };
}

// ---- The tables
// One measure over many games: w, o: the average of winners and of the others; d: winner less the average of the others of the same game, m: how far chance alone moves that in 95 of 100 cases; gap: how far apart the systems of one game usually are; l, lm: the same difference between systems that stood alike in Strength and in Prestige in the year `at`, the first system (which has no bonus) only against itself.
export function measure(recs, row) {
  let w = 0, o = 0, no = 0; const D = [], G = [], cells = {}; let var_ = 0, nv = 0;
  for (const r of recs) { const x = r.do.map((d) => row.get(d)), v = x[r.win], R = x.filter((a, i) => i !== r.win && a != null); if (v != null && R.length) { D.push(v - mean(R)); w += v; o += R.reduce((a, b) => a + b, 0); no += R.length; } const ok = x.filter((a) => a != null); if (ok.length > 1) { const m = mean(ok); var_ += ok.reduce((a, b) => a + (b - m) ** 2, 0); nv += ok.length - 1; }
    G.push(x.map((a, i) => { if (a == null) return null; const k = `${+!i}${r.do[i].stand[row.at]}`, c = (cells[k] ??= [0, 0, 0]), win = +(r.win === i); c[0]++; c[1] += a; c[2] += win; return [k, a, win]; }).filter(Boolean)); }
  if (D.length < 2) return null; const d = mean(D), m = 1.96 * Math.sqrt(D.reduce((a, b) => a + (b - d) ** 2, 0) / (D.length - 1) / D.length); let xy = 0, yy = 0; const Z = G.map((g) => g.map(([k, a, win]) => { const c = cells[k], x = a - c[1] / c[0], y = win - c[2] / c[0]; xy += x * y; yy += y * y; return [x, y]; }));
  const l = yy ? xy / yy : 0, lm = yy ? 1.96 * Math.sqrt(Z.reduce((a, g) => a + g.reduce((q, [x, y]) => q + y * (x - l * y), 0) ** 2, 0)) / yy : 0, f = (x) => +x.toPrecision(5); return { w: f(w / D.length), o: f(o / no), d: f(d), m: f(m), gap: f(Math.sqrt(var_ / Math.max(1, nv))), l: f(l), lm: f(lm), n: D.length };
}
export const BIG = .1, NUMBERS = 3, FEW = 100; // a difference smaller than this share of the usual gap is called small, however sure; in how many numbers of the rules it has to hold before it is trusted; below so many games nothing is called sure (LINE: so many games in which the line applied)
const sure = (d, m) => Math.abs(d) > m, sgn = (row, x) => { if (row.show === times) return `${times(x)}×`; const t = row.show(Math.abs(x)); return /[1-9]/.test(t) ? (x > 0 ? '+' : '-') + t : t; }, pad = (row, d, m) => row.show === times ? `${times(d)} times (${times(d - m)} to ${times(d + m)})` : `${sgn(row, d)} ±${row.show(m)}`.replaceAll('%', '') + (row.show === pct ? ' points' : '');
const LINE = 30, word = (v, d, m, few) => (few || v.n < LINE ? 'too few' : !sure(d, m) ? 'no' : Math.abs(d) < BIG * v.gap ? 'yes, but small' : 'yes');
export const HEAD = '## What winners do', HEAD_2 = '### The same from night to night', HEAD_3 = '### Brian\'s stand-in against Fierce';
const CAUSE = '**These numbers show what goes with winning among automatic players; they prove nothing about cause.**';
export function winners(all) { // all: { size: records of tonight without the stand-in }
  const L = [HEAD, '', CAUSE, '', 'What each of the five systems did in a game, whatever it owned: the winner beside the other four of the same game. How to read it stands below the tables.'], out = {};
  for (const [s, recs] of Object.entries(all)) { const few = recs.length < FEW, M = (out[s] = {}); L.push('', `### ${SIZES[s].name} map, ${recs.length} games${few ? '. **Too few games to read: these numbers can be chance**' : ''}`); let group = null; for (const row of ROWS) { const v = (M[row.k] = measure(recs, row)); if (row.group !== group) { group = row.group; L.push('', `| ${group} | The winner | The others | Difference | Sure | Against systems that stood alike | Sure |\n|---|---|---|---|---|---|---|`); } L.push(v ? `| ${row.name} | ${row.show(v.w)} | ${row.show(v.o)} | ${pad(row, v.d, v.m)} | ${word(v, v.d, v.m, few)} | ${pad(row, v.l, v.lm)} | ${word(v, v.l, v.lm, few)} |` : `| ${row.name} | - | - | - | too few | - | too few |`); } }
  return { text: L.join('\n'), out };
}
export const HISTORY = 'hero/galaxy4/nightly/what-winners-do.json';
export const readHistory = () => (existsSync(HISTORY) ? JSON.parse(readFileSync(HISTORY, 'utf8')) : { nights: [] });
export const saveHistory = (h) => writeFileSync(HISTORY, `{"nights":[\n${h.nights.map((n) => JSON.stringify(n)).join(',\n')}\n]}\n`);
// Several nights under one number of the rules, put together by how sure each is.
const pool = (L, d, m) => { let a = 0, b = 0; for (const v of L) { const w = 1 / Math.max(1e-12, v[m] ** 2); a += w * v[d]; b += w; } return [a / b, Math.sqrt(1 / b)]; };
// In how many numbers of the rules a difference was there on both maps, and in which direction: +1 or -1 if sure on both and the same way, else 0.
export function stays(h, k, d = 'd', m = 'm') { const by = {}; for (const n of h.nights) (by[n.rules] ??= []).push(n); const signs = Object.values(by).map((N) => { const q = Object.keys(SIZES).map((s) => { const L = N.filter((n) => n.games >= FEW).map((n) => n.maps[s]?.[k]).filter((v) => v?.n >= LINE); if (!L.length) return 0; const [v, e] = pool(L, d, m); return Math.abs(v) > e && Math.abs(v) >= BIG * L.at(-1).gap ? Math.sign(v) : 0; }); return q.every((x) => x && x === q[0]) ? q[0] : 0; }), up = signs.filter((x) => x > 0).length, down = signs.filter((x) => x < 0).length; return { of: signs.length, n: Math.max(up, down), way: up >= down ? 1 : -1, turned: up > 0 && down > 0 }; }
const verdict = (q) => (q.turned ? `turns round (${q.n} of ${q.of})` : !q.n ? `no (0 of ${q.of})` : `${q.n} of ${q.of}${q.of >= NUMBERS && q.n === q.of ? ', **stays**' : ''}`);
const SHOWN = 6; // how many nights stand side by side; all of them count in the last two columns
export function nights(h) {
  const N = h.nights.slice(-SHOWN), K = Object.keys(SIZES), L = [HEAD_2, '', CAUSE, '', `How much more the winner did than the others of its game, each night Standard / Large; a number in brackets could be chance or is small. ${h.nights.length > N.length ? `The last ${N.length} of ${h.nights.length} nights are shown, all of them count in the last two columns. ` : ''}"Stays" says in how many numbers of the rules the difference was sure, not small and the same way on both maps, first as it is, then against systems that stood alike. It is called one that **stays** from ${NUMBERS} numbers of the rules on, if it held in every one.`, '', `| The winner beside the others | ${N.map((n) => `${n.date.slice(5)}, rules ${n.rules}`).join(' | ')} | Stays | Stays among those who stood alike |\n|---|${N.map(() => '---|').join('')}---|---|`];
  for (const row of ROWS) L.push(`| ${row.name} | ${N.map((n) => K.map((s) => { const v = n.maps[s]?.[row.k]; if (!v) return '-'; const t = sgn(row, v.d); return n.games >= FEW && v.n >= LINE && sure(v.d, v.m) && Math.abs(v.d) >= BIG * v.gap ? t : `(${t})`; }).join(' / ')).join(' | ')} | ${verdict(stays(h, row.k))} | ${verdict(stays(h, row.k, 'l', 'lm'))} |`);
  return L.join('\n');
}
// How often the stand-in for Brian wins, beside his target.
export const TARGET = .4; const rate = (w, n) => { const z = 1.96, p = w / n, c = (p + z * z / 2 / n) / (1 + z * z / n), e = z * Math.sqrt(p * (1 - p) / n + z * z / 4 / n / n) / (1 + z * z / n); return `${pct(p)} (${pct(c - e)} to ${pct(c + e)}, ${n} games)`; };
export function standIn(h, mine, rest) { // mine, rest: { size: tonight's games with it as the first system, and without }
  const L = [HEAD_3, ''], N = h.nights.filter((n) => n.standin), K = Object.keys(SIZES); if (!N.length) return [...L, 'The player that plays as Brian does is not in the night yet. Its place is ready: `standin` in `NIGHT`, at the top of `scripts/galaxy4-night.mjs`.'].join('\n');
  L.push(`An automatic player that plays as Brian's answers and logs do, in the first system and without any bonus, against four Fierce rivals. **Brian's target: he wins about ${pct(TARGET)}.** A fifth would be even. In brackets where the true number lies in 95 of 100 cases. Its games are left out of every other table of this file.`, '', `| Night | Rules | Stand-in | ${K.map((s) => SIZES[s].name).join(' | ')} | The target |\n|---|---|---|${K.map(() => '---|').join('')}---|`);
  for (const n of N.slice(-14)) L.push(`| ${n.date} | ${n.rules} | ${n.standin.kind} | ${K.map((s) => { const q = n.standin.won[s]; return q ? rate(...q) : '-'; }).join(' | ')} | ${pct(TARGET)} |`);
  if (Object.values(mine).some((r) => r.length)) { L.push('', `What it did tonight beside a Fierce rival in the games without it, on the average:`, '', `| | ${K.flatMap((s) => [`Stand-in, ${SIZES[s].name}`, `Rival, ${SIZES[s].name}`]).join(' | ')} |\n|---|${K.map(() => '---|---|').join('')}`); const avg = (row, recs, f) => { const v = recs.flatMap((r) => r.do.filter((_, i) => f(i)).map(row.get)).filter((x) => x != null); return v.length ? row.show(mean(v)) : '-'; }; for (const row of ROWS) L.push(`| ${row.name} | ${K.flatMap((s) => [avg(row, mine[s], (i) => !i), avg(row, rest[s], (i) => i)]).join(' | ')} |`); }
  return L.join('\n');
}
// Whoever is ahead in year 60 should win about half the time (Brian). Since rules number 47 ahead means the most Strength, before that it meant the most Prestige; nights before have no line here.
export const AIM = .5, HEAD_4 = '### Who is ahead in year 60, and wins';
export const year60 = (recs) => { const L = recs.filter((r) => r.ahead); return [L.filter((r) => r.ahead[0] === r.win).length, L.filter((r) => r.ahead[1] === r.win).length, L.length]; };
export function ahead(h) {
  const N = h.nights.filter((n) => n.year60), K = Object.keys(SIZES), L = [HEAD_4, '', `**Brian's target: whoever is ahead in year 60 wins about ${pct(AIM)}.** A fifth would be even. Since rules number 47 ahead means **the most Strength** (Brian, 2027-01-01), as the game measures it, with every planet lit and at full Health; at a tie the one with more Prestige counts, then the system that comes first. Figures up to rules number 46 (the balance runs, older reports) went by Prestige: the second pair of columns goes on with that, so that they can still be read. In brackets where the true number lies in 95 of 100 cases.`, '', `| Night | Rules | ${K.map((s) => `The strongest wins, ${SIZES[s].name}`).join(' | ')} | ${K.map((s) => `The leader in Prestige wins, ${SIZES[s].name}`).join(' | ')} |\n|---|---|${K.map(() => '---|---|').join('')}`];
  if (!N.length) return ''; for (const n of N.slice(-14)) L.push(`| ${n.date} | ${n.rules} | ${[0, 1].flatMap((i) => K.map((s) => { const q = n.year60[s]; return q?.[2] ? rate(q[i], q[2]) : '-'; })).join(' | ')} |`); return L.join('\n');
}
const HOW = () => ['How the numbers were reached:', `- **Difference:** the winner less the average of the other four of the same game, then the average over all games. Where a line says "of those who", only they count. The margin (±) is what chance alone does in 95 of 100 cases; with ${ROWS.length} lines, one or two fall outside it by luck. "Small": less than a tenth of what usually lies between the systems of one game.`, '- **Against systems that stood alike:** a system that is ahead can do things others cannot, so much of the plain difference is a result of winning and not a way to it. Here a winner is held only against systems that stood at the same place in Strength and in Prestige in year 30, 50 or 70 (the year of the line; year 30 for what happens early, 50 for what is counted over the whole game). What is left is nearer to a way of playing. Sets, worlds and fights that came before that year are part of how it stood.', '- **The first system** plays like the rivals but has no bonus, so it wins less often; in the plain difference it counts like everybody, in the other one only against itself.', `- **Energy lying unspent:** of all Energy that ever came in, fights and comets too. **Strength for each 1 it earned a year:** Strength as the game measures it, over Energy, Food, Science and Prestige of a year added up, with the bonus of the difficulty and every planet awake. It grows steeply, so the typical system is shown, not the average, and the difference as how many times as much.`, '- **Sets:** the Heart counts for many sets at once, so whoever takes it has a set of six easily; read those lines together with the one on the Heart.', `- **Fights:** "began" means that it was after the other one; when both were, both began. Two systems that only ran into each other count under won and lost alone. The forecast is the trial fight at the moment it set out, because at the moment they meet a forecast is the result.`, `- **Years in danger:** counted once a year: another system that it may have to fight, that would beat it as both stand, and that could be there within ${NEAR} years.`].join('\n');
// Everything for the night's file. add: this night, for the history, which is changed here and saved by whoever called.
export function report(h, p, all, mine) { const { text, out } = winners(all); const night = { date: p.date, rules: p.rules, games: Math.min(...Object.values(all).map((r) => r.length)), maps: out, ...(Object.values(all).every((r) => year60(r)[2]) ? { year60: Object.fromEntries(Object.entries(all).map(([s, r]) => [s, year60(r)])) } : {}), ...(Object.values(mine).some((r) => r.length) ? { standin: { kind: p.standin, won: Object.fromEntries(Object.entries(mine).map(([s, r]) => [s, [r.filter((x) => x.win === 0).length, r.length]])) } } : {}) }; h.nights = [...h.nights.filter((n) => n.date !== p.date || n.rules !== p.rules), night]; return [text, nights(h), HOW(), ahead(h), standIn(h, mine, all)].filter(Boolean).join('\n\n') + '\n'; }

// ---- Proof that watching changes nothing, and what it costs: the same games with and without it
if (process.argv[1] === fileURLToPath(import.meta.url)) (async () => { // not waited for up here, because galaxy4-play.mjs brings this file in itself
  const { play } = await import('./galaxy4-play.mjs'), A = (k, d) => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3) ?? d, n = +A('n', 1), from = +A('from', 901), clock = { ms: 0 }; let bad = 0, all = 0, games = 0;
  for (let i = 0; i < n; i++) for (const size of A('size', Object.keys(SIZES).join()).split(',')) { const o = [false, clock].map((does) => { const t = performance.now(); if (!does) games++; const q = play(from + i, 'std', { size, foes: 'fierce', does, print: true }); if (!does) all += performance.now() - t; return q; }), D = o[1].rec.do, F = (f) => D.reduce((a, d) => a + d[f], 0); delete o[1].rec.do; const same = JSON.stringify(o[0]) === JSON.stringify(o[1]), right = F('won') === F('lost') && F('won') === o[1].bigs && F('weaker') + F('stronger') === F('begun') && F('begun') >= F('won') - F('met') / 2 && o[1].score.every((x, k) => Math.floor(x) === D[k].score); if (!same || !right) bad++; console.log(`${size} ${from + i}: ${same ? 'the same game' : 'ANOTHER GAME'}, ${o[1].bigs} fights between systems${right ? '' : ', AND THEY DO NOT ADD UP'}`); }
  console.log(`a game takes ${(all / 1e3 / games).toFixed(1)} s, watching it ${(clock.ms / 1e3 / games).toFixed(2)} s more: ${(clock.ms / all * 100).toFixed(1)}%`); process.exit(bad ? 1 : 0);
})();
