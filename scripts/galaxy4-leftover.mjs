// What a quarter of the Energy left at the end did to the standing of the fourth open galaxy, until Brian took it out on 2026-12-30 (final in game.js): whole games by the computer, each counted both ways. The rule only ever acted after the last year, so one game shows both results.
//   node scripts/galaxy4-leftover.mjs --out=file.jsonl [--n=200] [--from=1] [--sizes=standard,large] [--foes=fierce] [--w=4]        (plays what is missing in the file, then counts; --table only counts)
import { isMainThread, parentPort, Worker } from 'node:worker_threads'; import { appendFileSync, existsSync, readFileSync } from 'node:fs';
const arg = (k, d) => process.argv.find((x) => x.startsWith(`--${k}=`))?.slice(k.length + 3) ?? d;
if (!isMainThread) {
  const R = await import('../src/galaxy4/game.js'), B = await import('../src/galaxy4/brain.js');
  parentPort.on('message', ({ size, foes, seed }) => {
    const G = R.newGame({ seed: seed * 19 + 4, size, foes, keen: [0, 1, 2, 3, 4].map((i) => i > 0), auto: true }), br = G.sys.map((s) => B.makeBrain(s.side, s.side ? { rules: foes === 'calm' ? null : B.wits(foes) } : { rules: B.wits(foes) })); const hand = seed % 2 ? 1.4 : 0; G.sys[0].hand = hand; // every other game a strong first player, as in galaxy4-late.mjs
    while (!G.over) { R.tick(G, .05); for (const b of br) B.think(G, b); G.news.length = 0; }
    parentPort.postMessage({ size, foes, seed, hand, score: G.sys.map((s) => Math.floor(s.score)), energy: G.sys.map((s) => Math.floor(s.energy)) });
  }); parentPort.postMessage(null);
} else {
  const file = arg('out'), key = (o) => [o.size, o.foes, o.seed].join(), all = existsSync(file) ? readFileSync(file, 'utf8').trim().split('\n').filter(Boolean).map((l) => JSON.parse(l)) : [], done = new Set(all.map(key)), jobs = [], sizes = arg('sizes', 'standard,large').split(','), from = +arg('from', 1);
  for (let seed = from; seed < from + +arg('n', 200); seed++) for (const size of sizes) for (const foes of arg('foes', 'fierce').split(',')) if (!done.has(key({ size, foes, seed }))) jobs.push({ size, foes, seed });
  if (jobs.length && !process.argv.includes('--table')) await Promise.all(Array.from({ length: Math.min(+arg('w', 4), jobs.length) }, () => new Promise((ok, no) => { const w = new Worker(new URL(import.meta.url)); w.on('error', no); w.on('message', (o) => { if (o) { all.push(o); appendFileSync(file, JSON.stringify(o) + '\n'); } const j = jobs.shift(); if (j) w.postMessage(j); else { w.terminate(); ok(); } }); })));
  const order = (v) => v.map((_, i) => i).sort((a, b) => v[b] - v[a]), mean = (l) => l.reduce((a, b) => a + b, 0) / l.length, pct = (x) => `${(100 * x).toFixed(1)}%`;
  console.log('| Map, rivals | Games | Another winner | Another place for anybody | Another place for the first player | Prestige it added to the winner | ... as a share of the winner\'s own | Energy the winner had left |\n| --- | --- | --- | --- | --- | --- | --- | --- |');
  for (const size of sizes) for (const foes of [...new Set(all.map((o) => o.foes))]) for (const [hand, who] of [[null, 'all'], [0, 'a level first player'], [1.4, 'a strong first player']]) {
    const S = all.filter((o) => o.size === size && o.foes === foes && (hand == null || o.hand === hand)); if (!S.length) continue; const T = S.map((o) => { const was = o.score.map((s, i) => s + Math.floor(o.energy[i] / 4)), a = order(was), b = order(o.score), w = a[0]; return { win: a[0] !== b[0], any: a.some((x, k) => x !== b[k]), me: a.indexOf(0) !== b.indexOf(0), add: Math.floor(o.energy[w] / 4), part: Math.floor(o.energy[w] / 4) / o.score[w], left: o.energy[w] }; });
    console.log(`| ${size}, ${foes}, ${who} | ${S.length} | ${pct(mean(T.map((x) => +x.win)))} | ${pct(mean(T.map((x) => +x.any)))} | ${pct(mean(T.map((x) => +x.me)))} | ${mean(T.map((x) => x.add)).toFixed(0)} | ${pct(mean(T.map((x) => x.part)))} | ${mean(T.map((x) => x.left)).toFixed(0)} |`);
  }
}
