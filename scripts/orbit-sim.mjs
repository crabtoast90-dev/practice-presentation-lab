// Plays every arrangement of every matchup and writes BALANCE-orbit.md.   node scripts/orbit-sim.mjs
import { writeFileSync } from 'node:fs';
import { JOBS, MATCHUPS, WORLDS } from '../src/orbit/data.js';
import { permutations, simulate, worth } from '../src/orbit/sim.js';
const nm = (o) => o.map((i) => WORLDS[i].name).join(', '), pct = (a, q) => a.sort((x, y) => x - y)[Math.min(a.length - 1, Math.floor(a.length * q))];
let md = '# Orbit combat toy: balance\n\nEvery possible arrangement of your planets, played by the rules alone (`node scripts/orbit-sim.mjs`). Rings are listed inner to outer.\n';
for (const m of MATCHUPS) {
  const all = permutations(m.mine).map((mine) => simulate(m, { mine, theirs: m.theirs })), win = all.filter((r) => r.winner === 'mine'), T = all.map((r) => r.end), lazy = all.find((r) => r.order.mine.join() === m.mine.join());
  const left = (r) => r.acts.at(-1).score.mine - r.acts.at(-1).score.theirs;
  all.sort((a, b) => left(b) - left(a)); const best = all[0];
  const row = (r) => `${nm(r.order.mine)}: ${r.winner} in ${r.end.toFixed(0)} s, ${r.acts.at(-1).score.mine} to ${r.acts.at(-1).score.theirs} buildings; ${r.acts.length} actions; did most: ${r.planets.map((p) => [WORLDS[p.id].name, worth(p)]).sort((a, b) => b[1] - a[1]).slice(0, 3).map((x) => x.join(' ')).join(', ')}`;
  const where = m.mine.map((id) => `${WORLDS[id].name} (${JOBS[WORLDS[id].job].name}): ` + m.mine.map((_, k) => { const r = all.filter((x) => x.order.mine[k] === id); return `${r.filter((x) => x.winner === 'mine').length}/${r.length}`; }).join('  '));
  md += `\n## ${m.name}\n\n- Wins: ${win.length} of ${all.length} arrangements. Fight length ${Math.min(...T).toFixed(0)} to ${Math.max(...T).toFixed(0)} s, middle ${pct(T, .5).toFixed(0)} s; ${T.filter((t) => t < 45 || t > 75).length} outside 45 to 75 s.\n- Enemy: ${nm(m.theirs)}\n- Lazy start: ${row(lazy)}\n- Best: ${row(best)}\n- Second: ${row(all[1])}\n- Worst: ${row(all.at(-1))}\n- Wins by ring, inner to outer:\n${where.map((x) => '  - ' + x).join('\n')}\n`;
}
writeFileSync('BALANCE-orbit.md', md); console.log(md);
