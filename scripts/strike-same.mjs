// Is version G still exactly what Brian scored? Plays the same fights in a build from before version H and in this build, and compares
// them sample by sample and frame by frame. Then plays H with every switch off: it must be the same again.
//   node scripts/strike-same.mjs --old=<dist of the old build> [--new=dist]
import { record, serve, launch } from './strike-lab.mjs';
import { mkdirSync, readFileSync } from 'node:fs'; import { join } from 'node:path';
const arg = (n, d) => process.argv.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3) ?? d, out = 'check-output/same'; mkdirSync(out, { recursive: true });
// the browser's own rounding differs by one step in 65,536 from run to run, so two such steps are allowed
const same = (p, q) => { if (p.length !== q.length) return false; const u = new Int16Array(p.buffer.slice(p.byteOffset + 44, p.byteOffset + p.length)), v = new Int16Array(q.buffer.slice(q.byteOffset + 44, q.byteOffset + q.length)); for (let i = 0; i < u.length; i++) if (Math.abs(u[i] - v[i]) > 2) return false; return true; };
const a = await serve(arg('old')), b = await serve(arg('new', 'dist')), br = await launch(); let bad = 0;
for (const [player, seed] of [['good', 3], ['sloppy', 5]]) {
  const o = { out, player, seed, max: 200 }; await Promise.all([record(br, a.base, { ...o, name: 'old', v: 'G' }), record(br, b.base, { ...o, name: 'new', v: 'G' }), record(br, b.base, { ...o, name: 'off', v: 'H', query: '&off=all' })]);
  const read = (n) => { const j = JSON.parse(readFileSync(join(out, `${n}.json`))); return { wav: readFileSync(join(out, `${n}.wav`)), frames: JSON.stringify(j.frames), n: j.frames.length, errs: j.errs }; }, x = read('old');
  for (const n of ['new', 'off']) { const y = read(n), s = same(x.wav, y.wav), f = x.frames === y.frames; if (!s || !f || y.errs.length) bad++; console.log(`${player}: ${n === 'new' ? 'version G now' : 'H, all switches off'} against the scored G: sound ${s ? 'identical' : 'DIFFERENT'} (${x.wav.length} bytes), picture ${f ? 'identical' : 'DIFFERENT'} (${x.n} frames) ${y.errs}`); }
}
await br.close(); process.exit(bad ? 1 : 0);
