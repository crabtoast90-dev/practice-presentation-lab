// A copy of the fourth open galaxy, in a temporary folder, with changes of 2026-12-28 put back as they were: for proving that nothing else changed (galaxy4-same.mjs --back=held,step,strength) and for playing the game with and without them (galaxy4-states.mjs).
//   cross: rivals begin no chase of more than seven years at any time   held: sets are counted anew when a planet falls, as before   step: real fights between rivals in steps of .1 second, rivals' trials in steps of .16   strength: the sum on paper everywhere
//   Of 2026-12-29: relay: a Great Relay takes 18% of all the others and nothing more from the planets beside it   fit: the guess as an older copy (--old) has it. The straight chase and the piled Charges have switches: FIGHT.direct:0, PILE.most:0
import { cpSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path'; import { fileURLToPath } from 'node:url';
const BACK = {
  relay: [['core.js', 'BARE = { quick: true }', 'BARE = { quick: false }'], ['core.js', 'let lent = 0; for (const y of on) if (y !== x) lent += own[y.j] * (Math.abs(y.j - x.j) === 1 ? lends[0] : x.p.great ? lends[2] : 0)', 'const from = x.p.great ? on.filter((y) => y !== x) : [on[x.j - 1], on[x.j + 1]].filter(Boolean), lent = from.reduce((a, y) => a + own[y.j], 0) * [.3, .18][+!!x.p.great]']],
  fit: [],
  cross: [['wits.js', '!!L.cross && G.t >= crossFrom(G, i)', 'false']],
  held: [['core.js', 'sys.held = { ...I.sets };', '']],
  step: [['core.js', '{ dt = FIGHT.step,', '{ dt = .16,'], ['game.js', 'while (!step(G, f, FIGHT.step));', 'while (!step(G, f, .1));'], ['game.js', 'trial(s, g)', 'trial(s, g, { dt: .1 })'], ['game.js', 'trial(lit(s), lit(o))', 'trial(lit(s), lit(o), { dt: .1 })']],
  strength: [['strength.js', 'export function might(sys) {', 'export function might(sys) { return paper(sys);'], ['strength.js', 'export function guess(sys) {', 'export function guess(sys) { return paper(sys);'], ['strength.js', 'export function lately(G, s) {', 'export function lately(G, s) { return paper(s);']],
};
export function back(list, old = '.') {
  const root = mkdtempSync(join(tmpdir(), 'galaxy4-back-')), from = fileURLToPath(new URL('../src/', import.meta.url)); writeFileSync(join(root, 'package.json'), '{"type":"module"}');
  for (const d of ['galaxy4', 'galaxy', 'planets', 'space', 'system']) cpSync(from + d, join(root, 'src', d), { recursive: true, filter: (f) => !/\.(jpg|png|webp|mp3|mp4)$/.test(f) });
  for (const k of list) for (const [f, a, b] of BACK[k] ?? [[`no such change: ${k}`]]) { const p = join(root, 'src/galaxy4', f), t = readFileSync(p, 'utf8'); if (t.split(a).length !== 2) throw new Error(`galaxy4-back: ${f} no longer has "${a}" exactly once`); writeFileSync(p, t.replace(a, b)); }
  if (list.includes('fit')) cpSync(join(old, 'src/galaxy4/ladder.js'), join(root, 'src/galaxy4/ladder.js'));
  return root;
}
