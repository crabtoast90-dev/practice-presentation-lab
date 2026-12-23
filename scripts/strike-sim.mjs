// npm run sim: plays the strike fight 2,000 times per kind of player and writes BALANCE.md.
import { writeFileSync } from 'node:fs';
import { STRIKE } from '../src/strike/data.js';
import { createFight, resolveCombo, enemyTurn, rand, rulesFor } from '../src/strike/sim.js';
const PLAYERS = { perfect: [0, 0, 0], good: [0, 36, 0.02], sloppy: [20, 70, 0.08], mashing: [-200, 80, 0] };
const TARGET = { perfect: [100, 100], good: [80, 100], sloppy: [0, 45], mashing: [0, 5] };
const bell = (r) => Math.sqrt(-2 * Math.log(1 - rand(r))) * Math.cos(2 * Math.PI * rand(r));
let ok = true; const table = (D) => { const rows = [];
for (const [who, [bias, sd, skip]] of Object.entries(PLAYERS)) for (const id of ['three', 'five']) {
  const r = { rng: 11 }; let wins = 0, turns = 0, full = 0, combos = 0;
  for (let i = 0; i < 2000; i++) {
    let s = createFight(D, i + 1);
    while (!s.over) {
      const c = resolveCombo(D, s, id, D.combos[id].damage.map(() => (rand(r) < skip ? null : bias + sd * bell(r))));
      s = c.state; combos++; full += c.complete; turns++;
      if (!s.over) s = enemyTurn(D, s).state;
    }
    wins += s.over === 'win';
  }
  const w = wins / 20, [lo, hi] = TARGET[who], hit = w >= lo && w <= hi; ok &&= hit;
  rows.push(`| ${who} | ${D.combos[id].name} | ${w.toFixed(0)}% | ${lo} to ${hi}% ${hit ? 'yes' : 'NO'} | ${(turns / 2000).toFixed(1)} | ${(100 * full / combos).toFixed(0)}% |`);
}
return rows; };
const HEAD = '| Player | Uses only | Wins | Target, met | Turns a fight | Combos completed |\n| --- | --- | --- | --- | --- | --- |\n', AtoE = table(STRIKE), F = table(rulesFor(STRIKE, 'F'));
writeFileSync('BALANCE.md', `# Strike test balance\n\nWritten by \`npm run sim\` (2,000 fights a row). You win by emptying the enemy's health and lose when hers empties yours, which happens after about seven of her turns.\n\n## Versions A to E\n\n${HEAD}${AtoE.join('\n')}\n\n## Version F (energy gives power, tougher enemy)\n\n${HEAD}${F.join('\n')}\n`);
console.log([...AtoE, '', ...F].join('\n')); if (!ok) { console.log('a target is missed'); process.exitCode = 1; }
