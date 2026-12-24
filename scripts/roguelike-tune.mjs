// A quick look while tuning: node scripts/roguelike-tune.mjs [runs] [GAME.path:value ...]
import { GAME as D } from '../src/roguelike/data.js';
import { SKILL, playRun } from '../src/roguelike/players.js';
const N = +process.argv[2] || 40; for (const a of process.argv.slice(3)) { const [p, v] = a.split(':'), k = p.split('.'), l = k.pop(); let o = D; for (const x of k) o = o[x]; o[l] = +v; }
const pc = (x) => Math.round(100 * x) + '%', avg = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0), hs = D.order;
for (const sk of ['flawless', 'perfect', 'good', 'twothirds']) {
  const R = hs.flatMap((h) => Array.from({ length: N }, (_, i) => playRun(D, h, i + 1, SKILL[sk]))), F = R.flatMap((r) => r.fights);
  const sum = (k) => F.reduce((a, f) => a + f.t[k], 0); console.log(`${sk}: act1 ${pc(avg(R.map((r) => +(r.acts >= 1))))} act2 ${pc(avg(R.map((r) => +(r.acts >= 2))))} all ${pc(avg(R.map((r) => +r.won)))} | by start ${hs.map((h, i) => `${h} ${pc(avg(R.slice(i * N, i * N + N).map((r) => +(r.acts >= 1))))}/${pc(avg(R.slice(i * N, i * N + N).map((r) => +r.won)))}`).join(' ')} | could spend ${pc(sum('could') / sum('turnsF'))} spent ${pc(sum('spent') / sum('turnsF'))}`);
  if (sk !== 'twothirds') for (const act of [0, 1, 2]) console.log('  act', act + 1, Object.keys(D.acts[act].fights).map((y) => { const f = F.filter((x) => x.act === act && x.y === +y && x.kind !== 'event'); const g = (k) => f.filter((x) => (k ? x.kind === 'elite' : x.kind !== 'elite')); return [0, 1].map((k) => { const q = g(k); return q.length ? `${k ? 'E' : ''}${+y}: win ${pc(avg(q.map((x) => +(x.over === 'win'))))} lost ${pc(avg(q.map((x) => x.before - x.after)))} turns ${avg(q.map((x) => x.t.heroTurns)).toFixed(1)} foe ${avg(q.map((x) => x.t.attacks)).toFixed(1)}` : ''; }).filter(Boolean).join(' '); }).join(' | '));
}
