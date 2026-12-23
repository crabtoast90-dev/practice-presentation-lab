// npm run zoo-sim: the automatic players play the zoo loop, and the tables go to BALANCE-zoo.md.   --runs=300  --quick (80 runs, nothing written)
import { writeFileSync } from 'node:fs';
import { PLAYERS, playRun } from '../src/zoo/players.js';
import { EDGE, GRADES, KINDS, RARITY, SPECIES, STATS } from '../src/zoo/data.js';
import { fight } from '../src/zoo/fight.js';
import { statsOf } from '../src/zoo/rules.js';

const quick = process.argv.includes('--quick'), N = +(process.argv.find((a) => a.startsWith('--runs='))?.slice(7) || (quick ? 80 : 300)), pc = (x) => `${Math.round(x * 100)}%`, avg = (a) => a.reduce((n, x) => n + x, 0) / Math.max(1, a.length);
const out = [`# Zoo loop: automatic players`, '', `Written by \`npm run zoo-sim\`. ${N} runs each, the same seeds for all, the same reward rule for all. "Cleared" means the last fight was won with a life left.`, '',
  '| Player | Cleared the run | Fights won of 8 | Species discovered of 30 | Average gene of a birth | Average rarity of a birth |', '|---|---|---|---|---|---|'];
const all = {};
for (const who of Object.keys(PLAYERS)) {
  const notes = Array.from({ length: N }, (_, i) => { const n = {}; playRun(who, i + 1, n); return n; }); all[who] = notes;
  const births = notes.flatMap((n) => n.births), g = avg(births.map((b) => avg(b.animal.genes)));
  out.push(`| ${PLAYERS[who].name} | **${pc(avg(notes.map((n) => +n.run.cleared)))}** | ${avg(notes.map((n) => n.fights.filter((f) => f.won).length)).toFixed(1)} | ${avg(notes.map((n) => n.run.discovered.size)).toFixed(1)} | ${g.toFixed(2)} (0 = C, 3 = S) | ${avg(births.map((b) => SPECIES[b.animal.kind].rarity)).toFixed(2)} (0 = common, 3 = epic) |`);
}
const W = all.weighs, hands = W.flatMap((n) => n.hands);
out.push('', '## Is the hand a decision? (the player that weighs everything)', '', `- Played a lower-grade card while holding a higher one: **${pc(avg(hands.map((h) => +h.weaker)))}** of hands.`, `- Its cards were as good as simply playing the five highest grades: ${pc(avg(hands.map((h) => +h.sameAsFive)))} of hands.`, `- It made the rarest animal that hand allowed: ${pc(avg(hands.map((h) => +h.rarest)))} of hands.`, `- More than one animal was possible when it committed: ${pc(avg(hands.map((h) => +(h.odds > 1))))} of hands. Cards played: ${avg(hands.map((h) => h.used)).toFixed(1)}.`);
out.push('', '## Fight by fight (the player that weighs everything)', '', '| Fight | Won | Blows | Births: common / uncommon / rare / epic |', '|---|---|---|---|');
for (let r = 0; r < 8; r++) { const f = W.flatMap((n) => n.fights.filter((x) => x.round === r)), b = W.flatMap((n) => n.births.filter((x) => x.round === r)); out.push(`| ${r + 1} | ${pc(avg(f.map((x) => +x.won)))} | ${avg(f.map((x) => x.blows)).toFixed(0)} | ${RARITY.map((_, q) => pc(avg(b.map((x) => +(SPECIES[x.animal.kind].rarity === q))))).join(' / ')} |`); }
const seen = {}; for (const n of W) for (const b of n.births) seen[b.animal.kind] = (seen[b.animal.kind] || 0) + 1; out.push('', `Born most often: ${Object.entries(seen).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([k, n]) => `${SPECIES[k].name} ${n}`).join(', ')}. Never born: ${KINDS.filter((k) => !seen[k]).map((k) => SPECIES[k].name).join(', ') || 'none'}.`);

// set pieces: five against five, 1,000 fights each
const team = (list, side, edge = 1) => list.map(([kind, genes], i) => ({ id: side * 10 + i, side, kind, name: kind, stats: statsOf(kind, genes), edge })), duel = (a, b, ea = 1, n = 1000) => { let w = 0, bl = 0; for (let s = 1; s <= n; s++) { const f = fight([...team(a, 0, ea), ...team(b, 1)], s * 31); w += f.winner === 0; bl += f.blows; } return [w / n, bl / n]; };
const five = (genes) => ['wolf', 'bear', 'owl', 'stag', 'scorpion'].map((k) => [k, genes]);
const A = team, well = five([2, 2, 2, 2]), poor = five([0, 1, 0, 1]); { let w = 0; for (let s = 1; s <= 1000; s++) w += fight([...A(well, 0), ...A(poor, 1, EDGE)], s * 17).winner === 0; out.push('', '## The thing to protect', '', `- Well bred (all A) with no counter against badly bred (C and B) with the counter, same species: the well-bred side wins **${pc(w / 1000)}**.`); }
out.push(`- The counter alone, equal animals: the side with it wins ${pc(duel(five([1, 1, 1, 1]), five([1, 1, 1, 1]), EDGE)[0])}.`, `- Uncommons bred to all A against rares fresh from the deck (B, B, C, B): ${pc(duel(well, ['lion', 'cheetah', 'rhino', 'crocodile', 'komodo'].map((k) => [k, [1, 1, 0, 1]]))[0])}.`);
out.push('', '## What one grade is worth', '', '| All five one grade higher in | Wins |', '|---|---|'); STATS.forEach((s, i) => { const g = [1, 1, 1, 1]; g[i] = 2; out.push(`| ${s.name} (B to ${GRADES[2]}) | ${pc(duel(five(g), five([1, 1, 1, 1]))[0])} |`); });
if (process.argv.includes('--species')) { out.push('', '| Species | wins as five of a kind against the mean of its rarity |', '|---|---|'); for (const k of KINDS) { const peers = KINDS.filter((x) => SPECIES[x].rarity === SPECIES[k].rarity && x !== k); out.push(`| ${SPECIES[k].name} | ${pc(avg(peers.map((p) => duel(Array(5).fill([k, [1, 1, 1, 1]]), Array(5).fill([p, [1, 1, 1, 1]]), 1, 60)[0])))} |`); } }
const text = out.join('\n') + '\n'; console.log(text); if (!quick) writeFileSync('BALANCE-zoo.md', text);
