// npm run rhythm-sim: thousands of fights by made-up players on the real chart, against the targets. Writes BALANCE-rhythm.md.
//   npm run rhythm-sim -- --try='{"bossBar":1.45}'   try other rule numbers without saving
import { readFileSync, writeFileSync } from 'node:fs';
import { RHYTHM } from '../src/rhythm/data.js';
import { makeNotes, play, player, rng, accuracy, resting } from '../src/rhythm/sim.js';
const chart = JSON.parse(readFileSync(new URL('../src/rhythm/chart.json', import.meta.url))), CH = [0, 1, 2].map((l) => makeNotes(chart, l)), N = 3000;
const tries = process.argv.find((a) => a.startsWith('--try='))?.slice(6), D = { ...RHYTHM, rules: { ...RHYTHM.rules, ...(tries ? JSON.parse(tries) : {}) } };
export function run(D, notes, skill, mode, n = N) {
  const o = { win: 0, fell: 0, standing: 0, acc: 0, tiers: [0, 0, 0], hp: 0 };
  for (let i = 0; i < n; i++) { const f = play(D, notes, mode, player(notes, skill, rng(i * 7919 + Math.round(skill * 1000)))); o[f.over]++; o.acc += accuracy(f) / n; if (f.over === 'win') o.hp += f.party / f.partyMax; for (const s of f.stages) if (s.tier !== null) o.tiers[s.tier]++; }
  o.hp /= Math.max(1, o.win); const T = o.tiers.reduce((a, b) => a + b, 0); o.tiers = o.tiers.map((t) => t / T); for (const k of ['win', 'fell', 'standing']) o[k] /= n; return o;
}
const pc = (x) => Math.round(x * 100) + '%';
const measure = (notes) => { const rows = []; for (const mode of ['even', 'over']) for (const s of [0.95, 0.9, 0.85, 0.8, 0.75, 0.7, 0.65, 0.6, 0.55, 0.45, 0.35]) rows.push([mode, s, run(D, notes, s, mode)]); const get = (m, s) => rows.find((r) => r[0] === m && r[1] === s)[2].win;
  return { notes, rows, targets: [['Even, hits 90%: wins nearly always', get('even', 0.9), 0.95, 1], ['Even, hits 75%: wins about half', get('even', 0.75), 0.4, 0.6], ['Even, hits 55%: loses nearly always', get('even', 0.55), 0, 0.05], ['Over-levelled, hits 55%: wins most of the time', get('over', 0.55), 0.65, 0.95]] }; };
// somebody hammering all four keys without looking, on the beat or faster, through the real press rules
import { createFight, judge, note, stray, drop } from '../src/rhythm/sim.js';
function mash(notes, every, off, mode) {
  const f = createFight(D, notes, mode), lanes = [0, 1, 2, 3].map((l) => notes.filter((q) => q.lane === l)), at = [0, 0, 0, 0]; let s = 0;
  for (let t = off; !f.over; t += every) { while (s < f.bars.length && t > (D.song.stages[s].drop - D.song.fromBar) * D.barMs) drop(D, f, s++); if (s >= f.bars.length) break;
    for (let l = 0; l < 4; l++) { const Q = lanes[l]; while (at[l] < Q.length && Q[at[l]].t < t - D.press.goodMs) note(D, f, Q[at[l]++], 'miss'); const q = Q[at[l]], v = q && judge(D, t - q.t); if (v) { note(D, f, q, v); at[l]++; } else if (!resting(D, t)) stray(D, f); } }
  return [accuracy(f), f.over]; }
const all = CH.map(measure), out = ['# Rhythm fight balance', '', `${N} simulated fights per row on the real chart. Made by \`npm run rhythm-sim\`.`, ''];
for (const [i, { notes, rows, targets }] of all.entries()) out.push(`## ${D.levels[i].name} (${notes.length} notes)`, '', '| Target | Result | Range | |', '|---|---|---|---|', ...targets.map(([t, v, a, b]) => `| ${t} | ${pc(v)} | ${pc(a)} to ${pc(b)} | ${v >= a && v <= b ? 'pass' : 'FAIL'} |`), '', '| Fight | Notes hit | Wins | Party fell | Boss still standing | Quick / team / burst payoffs | Party health left on a win |', '|---|---|---|---|---|---|---|',
  ...rows.map(([m, s, o]) => `| ${D.stats[m].name} | ${pc(s)} (${pc(o.acc)}) | ${pc(o.win)} | ${pc(o.fell)} | ${pc(o.standing)} | ${o.tiers.map(pc).join(' / ')} | ${pc(o.hp)} |`), '', 'Hammering all four keys without looking, over-levelled party: ' + [100, 130, 200, 300, 400].map((e) => [e, ...mash(notes, e, 0, 'over')]).map(([e, a, r]) => `every ${e} ms hits ${pc(a)}, ${r === 'win' ? 'WINS' : 'loses'}`).join('; ') + '.', '');
const text = out.join('\n'); console.log(text); if (!tries) writeFileSync(new URL('../BALANCE-rhythm.md', import.meta.url), text); process.exitCode = all.every((x) => x.targets.every(([, v, a, b]) => v >= a && v <= b)) ? 0 : 1;
