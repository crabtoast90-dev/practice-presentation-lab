// Builds the endings of the end screen test (end-look.html) from logs of played games, as finished games the open galaxy can open at its last screen: <out>/<id>.json. Run once; tools/end-look/freeze.mjs then takes today's screen from each.
//   node tools/end-look/cases.mjs <folder with r3, r6, r7, r15 ...: the game as it was at each number of its rules> <out>
// What a log does not hold is worked out here with the very rules the game was played with: what each planet earned in Prestige, from the moment nearest to each new year. Everything else stands in the log.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'; import { resolve } from 'node:path'; import { pathToFileURL } from 'node:url';
import * as R from '../../src/galaxy4/game.js'; import { byId } from '../../src/galaxy4/worlds.js'; import { apply } from '../../src/galaxy4/log.js';
const HERE = new URL('../../', import.meta.url), [, , OLD, OUT] = process.argv; mkdirSync(OUT, { recursive: true });
export const CASES = [
  { id: 'won', log: 'BRIAN_2026-12-31_Large_Fierce_1st' }, { id: 'last', log: 'BRIAN_2026-12-28_Standard_Fierce_5th' }, { id: 'close', log: 'BRIAN_2026-12-28_Large_Fierce_1st' }, { id: 'kelly', log: 'Kelly_2026-12-29_Standard_Tough_1st' }, { id: 'hard', log: 'BRIAN_2026-12-30_Large_Fierce_4th', made: true },
];
for (const c of CASES) {
  const { head, log } = JSON.parse(readFileSync(new URL(`hero/galaxy4/logs/open-galaxy-4_${c.log}.txt`, HERE), 'utf8')), at = (f) => import(pathToFileURL(resolve(OLD, `r${head.version.rules}/src/galaxy4/${f}.js`)));
  const O = await at('log'), C = await at('core'); const moments = []; let s = null;
  for (const e of log) { if (e.f) s = structuredClone(e.f); else if (e.d && s) apply(s, structuredClone(e.d)); if (e.f || e.d) moments.push({ t: e.t, m: structuredClone(s) }); }
  const G0 = O.gameAt(moments.at(-1).m).G, side = (n) => (n === 'you' ? 0 : G0.sys.findIndex((x) => x.name === n));
  const stats = { took: [], seen: [], tech: [], fights: 0, big: 0, won: 0, moves: 0, great: 0, built: {}, clues: 0, comets: 0, line: [], turns: [], by: { hub: 0 } };
  for (const e of log) if (e.k === 'year') stats.line[Math.round(e.t)] = e.all.map((x) => x[0]); stats.line[90] = G0.sys.map((x) => head.standing.find((q) => q[0] === (x.side ? x.name : 'You'))[1]);
  for (let y = 0; y <= 90; y++) if (!stats.line[y]) throw new Error(`${c.id}: no year ${y}`);
  const top = (t) => Math.max(1, ...stats.line[Math.min(90, Math.floor(t))]);
  for (const e of log) {
    if (e.k === 'capture') { stats.took.push(e.world); if (e.world === 'cynosure') stats.turns.push({ t: e.t, k: 'heart', a: 0, w: .5 }); else if (byId[e.world].rarity === 'legendary') stats.turns.push({ t: e.t, k: 'legend', a: 0, id: e.world, w: .16 }); }
    if (e.k === 'rival took') { const a = side(e.who); if (e.world === 'cynosure') stats.turns.push({ t: e.t, k: 'heart', a, w: .5 }); else if (byId[e.world].rarity === 'legendary') stats.turns.push({ t: e.t, k: 'legend', a, id: e.world, w: .05 }); }
    if (e.k === 'survey') stats.seen.push(e.world); if (e.k === 'technology') stats.tech.push(e.id); if (e.k === 'fight') stats.fights++; if (e.k === 'found' && e.what === 'comet') stats.comets++;
    if (e.k === 'fight over') { if (e.won === 'you') stats.won++; if (e.won !== 'raiders' && e.lost !== 'raiders') stats.turns.push({ t: e.t, k: 'fight', a: side(e.won), b: side(e.lost), v: e.prestige, w: e.prestige / top(e.t) }); }
  }
  for (let y = 0; y <= 90; y++) { const m = moments.reduce((a, b) => (Math.abs(b.t - y) < Math.abs(a.t - y) ? b : a)), { G } = O.gameAt(m.m); const I = C.read(G.sys[0]); for (const x of I.on) stats.by[x.p.id] = (stats.by[x.p.id] ?? 0) + (x.earn.prestige ?? 0); stats.by.hub += I.hub?.earn.prestige ?? 0; }
  const { G } = O.gameAt(moments.at(-1).m); if (c.made) make(G, stats); const score = c.made ? stats.line[90] : G.sys.map((x) => stats.line[90][x.side]); G.sys.forEach((x) => { x.score = score[x.side]; for (const p of x.rings) if (p) { p.dark = false; } x.dirty = true; }); G.t = 90; G.over = true; if (c.id !== 'hard') G.raiders = G.raiders ?? [];
  writeFileSync(resolve(OUT, `${c.id}.json`), JSON.stringify({ game: { G: R.pack(G), brains: [], stats, year: 90, score: G.sys[0].score } })); const sum = Object.values(stats.by).reduce((a, x) => a + x, 0);
  console.log(c.id, 'rules', head.version.rules, 'last moment', moments.at(-1).t, 'score', score.join(' '), 'planets and capital', Math.round(sum), G.sys[0].rings.map((p) => p && byId[p.id]?.name).join(', '), 'fights', stats.won, stats.fights);
}
// The hardest case for a layout: made up, from the last moment of one of Brian's games. The longest names there are, four legendary worlds of six, six figures of Prestige, a rival with the longest name ahead.
function make(G, stats) {
  const ids = ['proserpine', 'tarantelle', 'celestine', 'zephyrine', 'perenna', 'aurelune'].map((n) => Object.values(byId).find((w) => w.name.toLowerCase() === n).id), me = G.sys[0], b = ['observatory', 'foundry', 'bastion', 'gardens', 'arsenal', 'relay'], was = me.rings.find(Boolean);
  for (const n of G.nodes) if (ids.includes(n.world)) n.taken = 0; for (const s of G.sys.slice(1)) s.rings = s.rings.map((p) => (p && ids.includes(p.id) ? { ...p, id: s.side === 1 ? 'magnolia' : 'glasswing' } : p));
  me.rings = ids.map((id, i) => ({ ...structuredClone(was), id, pop: 18 + i * 4, b: b[i], great: true, moon: i % 2 ? 'light' : 'shadow' })); me.call.lv = 5; const F = [0, 101985, 88210, 104870], last = stats.line[90];
  const order = G.sys.map((s) => s.name), nine = order.indexOf('The Ninefold'); const want = order.map((_, i) => (i === 0 ? 118426 : i === nine ? 128643 : F[i] ?? 90000)); stats.line = stats.line.map((l) => l.map((v, i) => Math.round(v / last[i] * want[i]))); stats.turns.forEach((x) => { if (x.v) { x.v *= 5; } }); stats.took = [...new Set([...stats.took, ...ids])]; stats.by = Object.fromEntries([['hub', 18420], ...ids.map((id, i) => [id, 21950 - i * 2870])]); stats.fights = 148; stats.won = 119; stats.comets = 37;
}
