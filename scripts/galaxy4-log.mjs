// Proof that the log of the fourth open galaxy is true and harmless: a game played with the log and without it ends the same; every moment in it is the game as it stood; and the first, a middle and the last moment play on to year 90.
//   node scripts/galaxy4-log.mjs [--game=0,1,2] [--out=folder] (game: Large Fierce, Standard Calm, Large Even; about half a minute each; out: keeps the logs)
import { writeFileSync } from 'node:fs'; import { fileURLToPath } from 'node:url';
import * as R from '../src/galaxy4/game.js'; import { copy, worldOf } from '../src/galaxy4/core.js'; import { seeded } from '../src/galaxy4/map.js'; import { might } from '../src/galaxy4/strength.js'; import { makeBrain, think, wits } from '../src/galaxy4/brain.js'; import { VERSION } from '../src/galaxy4/version.js'; import { diff, entries, fileOf, gameAt, headOf, makeLog, plain, plainOf } from '../src/galaxy4/log.js';
import { LADDER, RUNG, SCALE } from '../src/galaxy4/ladder.js'; const ONE = Math.exp(SCALE.by * RUNG / LADDER.length) - 1 + .001; // what one trial fight that falls the other way changes in the Strength shown
const arg = (k, d) => process.argv.find((x) => x.startsWith(`--${k}=`))?.slice(k.length + 3) ?? d;
// One whole game played by the computer, its first player too. log: listen to it.
export function whole({ seed = 1, size = 'large', foes = 'fierce', log = true, dt = .05, from = null, spy } = {}) {
  const G = from?.G ?? R.newGame({ seed, size, foes, auto: true, keen: [0, 1, 2, 3, 4].map((i) => i > 0 && foes !== 'calm') }), rules = wits(foes), brains = from?.brains ?? G.sys.map((s) => (s.side ? makeBrain(s.side, rules ? { rules } : {}) : makeBrain(0, { mix: true }))), lines = [], L = log ? makeLog(G, { brains, write: (x) => lines.push(x) }) : null;
  if (from && !brains.some((b) => b.side === 0)) brains.unshift(makeBrain(0, { mix: true }));
  G.auto = true; /* fights settle at once */ R.listen(L); L?.start('start', { version: VERSION });
  while (!G.over) { R.tick(G, dt); if (!G.over) for (const b of brains) think(G, b); G.news.length = 0; spy?.(G, lines, brains); }
  R.listen(null); return { G, lines, brains };
}
export const headFor = (G, o = {}) => headOf(G, { hooks: {}, date: new Date().toISOString().slice(0, 10), on: 'computer player', name: 'The computer', ...o });
// The first, a middle and the last moment of a log: built again from the file, compared with the plain numbers beside it, and played on to the end.
// The log keeps times rounded: a planet that lights up again in the very instant of a moment can be lit in one and dark in the other, and a sum can round the other way. Known since 2026-12-28 (about one moment in a hundred, also before the thirty worlds); nothing else may differ.
// A step larger than one rung: does the number the browser wrote come out here as well, once the Strike and Health of the planets are off in their last digits? Then it is a trial fight on a knife's edge and no fault of the log.
const edgy = (s, want) => { const rnd = seeded(7); for (let n = 0; n < 40; n++) { const c = copy(s); c.rings = c.rings.map((p) => { const w = p && worldOf(p); return p && { ...p, w: { ...w, hull: w.hull * (1 + (rnd() - .5) * 2e-14), war: { ...w.war, pow: w.war.pow * (1 + (rnd() - .5) * 2e-14) } } }; }); if (Math.abs(might(c) - want) <= want * .002) return true; } return false; };
const rounding = (a, b, sys = null) => { const same = (x, y) => diff({ x }, { x: y }) === undefined; if (!same({ ...a, sys: 0 }, { ...b, sys: 0 })) return false; return Object.keys(b.sys).every((i) => { const p = a.sys[i], q = b.sys[i], lit = !same(p.planets.map((x) => !!x?.dark), q.planets.map((x) => !!x?.dark)); return Object.keys({ ...p, ...q }).every((k) => same(p[k], q[k]) || (k === 'planets' ? same(p[k].map((x) => x && { ...x, dark: 0 }), q[k].map((x) => x && { ...x, dark: 0 })) : ((k === 'strength' || k === 'health' || k === 'left') && lit) || (k === 'strength' && (Math.abs(p[k] - q[k]) <= q[k] * ONE || (sys && edgy(sys[i], q[k])))) /* a browser and Node work out powers with another last digit, so one trial fight on a knife's edge can fall the other way: one rung of a tenth on one of the four ladders, about 3% at most. Of 260 systems 7 differ, at rules 15 as at 16, by up to 2.2% (2026-12-31) */ || (typeof p[k] === 'number' && Math.abs(p[k] - q[k]) <= (Number.isInteger(p[k]) && Number.isInteger(q[k]) ? 1 : .00015) /* the last of the four digits kept */))); }); };
export function tryMoments(log) {
  const good = [], out = []; for (const e of entries(log)) { if (e.k === 'gap') out.push([false, `entries are missing before number ${e.n}`]); if (e.at) good.push(e.n); } if (good.length < 3) return [[false, `only ${good.length} moments`]]; const pick = [good[0], good[good.length >> 1], good.at(-1)];
  let edge = 0, tipped = 0; const wrong = [], bare = (P) => ({ ...P, sys: Object.fromEntries(Object.entries(P.sys).map(([i, q]) => [i, { ...q, strength: 0 }])) }); /* tipped: only the measured Strength differs. With five systems in a moment and 7 systems of 260 on the edge that is about one moment in eight; the page can have measured them in Chrome and this in Node */ for (const e of entries(log)) if (e.at) { const now = gameAt(e.at).G, P = plain(plainOf(now)); if (diff(P, e.at.P) !== undefined) { if (rounding(P, e.at.P, now.sys)) { if (diff(bare(P), bare(e.at.P)) === undefined) tipped++; else edge++; } else wrong.push(`${e.n}: ${JSON.stringify(diff(P, e.at.P)).slice(0, 200)} and not ${JSON.stringify(diff(e.at.P, P)).slice(0, 200)}`); } } out.push([!wrong.length && edge <= Math.max(6, good.length * .05) && tipped <= Math.max(6, good.length * .2), `all ${good.length} moments built again: ${wrong.length} wrong${wrong.length ? ` (${wrong.slice(0, 3).join('; ')})` : ''}, ${edge} differ by the known rounding, ${tipped} by one trial fight of the Strength`]);
  for (const e of entries(log)) if (pick.includes(e.n)) { const g = gameAt(e.at), P = plain(plainOf(g.G)); out.push([diff(P, e.at.P) === undefined || rounding(P, e.at.P, g.G.sys), `the numbers of moment ${e.n} (year ${e.t}, ${e.k}) are the same when the game is built again`]); const end = whole({ log: false, foes: g.G.foes, from: g }); out.push([end.G.over && end.G.t >= 90, `played on from year ${e.t} to ${end.G.t.toFixed(1)}`]); }
  return out;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  let bad = 0; const say = (ok, t) => { if (!ok) bad++; console.log(ok ? 'ok ' : 'BAD', t); };
  for (const k of arg('game', '0').split(',').map(Number)) {
    const o = [{ seed: 11, size: 'large', foes: 'fierce' }, { seed: 7, size: 'standard', foes: 'calm' }, { seed: 5, size: 'large', foes: 'even' }][k % 3], t0 = Date.now(), a = whole({ ...o, log: false }), t1 = Date.now(), b = whole(o), t2 = Date.now(), name = `${o.size} ${o.foes} seed ${o.seed}`;
    const eq = (x) => JSON.stringify(plain(JSON.parse(R.pack(x))));
    say(eq(a.G) === eq(b.G), `${name}: the same game with and without the log`);
    const text = fileOf(headFor(b.G), b.lines), log = JSON.parse(text).log; console.log(`   ${b.lines.length} entries, ${(text.length / 1e6).toFixed(2)} MB; the game took ${t1 - t0} ms without and ${t2 - t1} ms with it`); const by = {}; for (const e of log) { const c = by[e.k] ??= [0, 0]; c[0]++; c[1] += JSON.stringify(e).length; } console.log('   ' + Object.entries(by).map(([q, c]) => `${q} ${c[0]} (${Math.round(c[1] / 1e3)}k)`).join(', '));
    for (const [ok, t] of tryMoments(log)) say(ok, `${name}: ${t}`);
    if (arg('out')) writeFileSync(`${arg('out')}/${o.size}-${o.foes}-${o.seed}.txt`, text);
  }
  if (bad) process.exit(1);
}
