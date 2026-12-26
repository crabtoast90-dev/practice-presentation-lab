// Proof that the Standard map of the fourth open galaxy has not changed: plays games of the same seeds with the rules here and with the rules of another copy of the repository, and compares everything in the game every five years.
//   node scripts/galaxy4-same.mjs --old=/path/to/an/older/copy [--n=8] [--maps=400]
import { createHash } from 'node:crypto'; import { isMainThread, Worker, workerData, parentPort } from 'node:worker_threads'; import { resolve } from 'node:path'; import { pathToFileURL } from 'node:url';
const arg = (k, d) => process.argv.find((x) => x.startsWith(`--${k}=`))?.slice(k.length + 3) ?? d, sum = (x) => createHash('sha1').update(x).digest('hex').slice(0, 12);
if (!isMainThread) {
  const { root, seeds, maps } = workerData, at = (f) => import(pathToFileURL(resolve(root, 'src/galaxy4', f)).href), R = await at('game.js'), B = await at('brain.js'), M = await at('map.js'), W = (await at('worlds.js')).WORLDS.map((w) => w.id), out = [];
  for (const s of maps) out.push(['map ' + s, sum(JSON.stringify(M.makeMap(s, W.slice(s % 60, s % 60 + 5), W.slice(0, s % 90))))]);
  for (const s of seeds) { const foes = ['even', 'fierce', 'calm', 'even'][s % 4], probe = ['path', 'leap', 'mine'][s % 3], calm = foes === 'calm', G = R.newGame({ seed: s, foes, probe, auto: true, keen: [0, 1, 2, 3, 4].map((i) => i > 0 && !calm) }), br = G.sys.map((q) => B.makeBrain(q.side, calm ? {} : { rules: B.wits(foes) })); let y = 5; while (!G.over) { R.tick(G, .05); for (const b of br) B.think(G, b); G.news.length = 0; if (G.t >= y || G.over) { y += 5; const o = JSON.parse(R.pack(G)); delete o.size; out.push([`seed ${s} ${foes} ${probe} year ${G.t.toFixed(0)}`, sum(JSON.stringify(o))]); } } out.push([`seed ${s} result`, JSON.stringify(R.final(G))]); }
  parentPort.postMessage(out);
} else {
  const n = +arg('n', 8), m = +arg('maps', 400), W = 2, go = (root, w) => new Promise((ok, no) => { const q = new Worker(new URL(import.meta.url), { workerData: { root, seeds: Array.from({ length: n }, (_, i) => i + 1).filter((i) => i % W === w), maps: Array.from({ length: m }, (_, i) => i + 1).filter((i) => i % W === w) } }); q.on('message', ok); q.on('error', no); });
  const [a0, a1, b0, b1] = await Promise.all([go('.', 0), go('.', 1), go(arg('old'), 0), go(arg('old'), 1)]), a = [...a0, ...a1], b = [...b0, ...b1], bad = a.filter((x, i) => x[1] !== b[i]?.[1]);
  for (const x of a.filter((x) => /result|year (30|60|90)/.test(x[0])).slice(0, 8)) console.log(...x); console.log(`${a.length} comparisons (${m} maps, ${n} whole games every five years): ${bad.length || a.length !== b.length ? 'DIFFERENT: ' + bad.slice(0, 5).map((x) => x[0]).join(', ') : 'all the same'}`); if (bad.length) process.exit(1);
}
