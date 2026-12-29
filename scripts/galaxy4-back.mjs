// A copy of the fourth open galaxy, in a temporary folder, with changes of 2026-12-28 put back as they were: for proving that nothing else changed (galaxy4-same.mjs --back=held,step,strength) and for playing the game with and without them (galaxy4-states.mjs).
//   cross: rivals begin no chase of more than seven years at any time   held: sets are counted anew when a planet falls, as before   step: real fights between rivals in steps of .1 second, rivals' trials in steps of .16   strength: the sum on paper everywhere
import { cpSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path'; import { fileURLToPath } from 'node:url';
const BACK = {
  cross: [['wits.js', '!!L.cross && G.t >= crossFrom(G, i)', 'false']],
  held: [['core.js', 'sys.held = { ...I.sets };', '']],
  step: [['core.js', '{ dt = FIGHT.step,', '{ dt = .16,'], ['game.js', 'while (!step(G, f, FIGHT.step));', 'while (!step(G, f, .1));'], ['game.js', 'trial(s, g)', 'trial(s, g, { dt: .1 })'], ['game.js', 'trial(lit(s), lit(o))', 'trial(lit(s), lit(o), { dt: .1 })']],
  strength: [['strength.js', 'export function might(sys) {', 'export function might(sys) { return paper(sys);'], ['strength.js', 'export function guess(sys) {', 'export function guess(sys) { return paper(sys);'], ['strength.js', 'export function lately(G, s) {', 'export function lately(G, s) { return paper(s);']],
};
export function back(list) {
  const root = mkdtempSync(join(tmpdir(), 'galaxy4-back-')), from = fileURLToPath(new URL('../src/', import.meta.url)); writeFileSync(join(root, 'package.json'), '{"type":"module"}');
  for (const d of ['galaxy4', 'galaxy', 'planets', 'space', 'system']) cpSync(from + d, join(root, 'src', d), { recursive: true, filter: (f) => !/\.(jpg|png|webp|mp3|mp4)$/.test(f) });
  for (const k of list) for (const [f, a, b] of BACK[k] ?? [[`no such change: ${k}`]]) { const p = join(root, 'src/galaxy4', f), t = readFileSync(p, 'utf8'); if (t.split(a).length !== 2) throw new Error(`galaxy4-back: ${f} no longer has "${a}" exactly once`); writeFileSync(p, t.replace(a, b)); }
  return root;
}
