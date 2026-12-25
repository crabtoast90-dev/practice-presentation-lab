// Finds good judgement for the rivals: five variants of MIND (src/galaxy4/brain.js) play whole games against each other, and what did well pulls the middle its way.
//   node tools/galaxy4/tune.mjs --out=/tmp/mind.json [--workers=3] [--minutes=60] [--games=36]     goes on from the file if it is there
import { isMainThread, Worker, parentPort, workerData } from 'node:worker_threads'; import { existsSync, readFileSync, writeFileSync } from 'node:fs';
const S = '../../src/galaxy4/', R = await import(S + 'game.js'), B = await import(S + 'brain.js'), D = await import(S + 'data.js'), EL = Object.keys(D.KINDS), RS = Object.keys(D.RES);
const KEYS = [['energy', 0, .4], ['energy', 1, .4], ['food', 0, .4], ['food', 1, .4], ['science', 0, .4], ['science', 1, .4], ['prestige', 0, .3], ['prestige', 1, .4], ['might', 0, .3], ['might', 1, .4], ['dare', .04, .02, .4], ['kin', .3, 1.25, 3], ['wait', 1.5, 1, 14], ['swap', .02, 0, .3], ['cheap', .12, .3, 1.3], ['prey', .3, .2, 5], ['far', 1.2, .5, 15]]; // name, then for a pair: which, step; for one number: step, least, most
const pair = (k) => Array.isArray(B.MIND[k[0]]), step = (k) => (pair(k) ? k[2] : k[1]);
const mind = (v) => { const m = structuredClone(B.MIND); KEYS.forEach((k, i) => { if (pair(k)) m[k[0]][k[1]] = v[i]; else m[k[0]] = Math.min(k[3], Math.max(k[2], v[i])); }); return m; }, vec = (m) => KEYS.map((k) => (pair(k) ? m[k[0]][k[1]] : m[k[0]]));
if (!isMainThread) parentPort.on('message', ({ seed, mu }) => {
  let a = seed * 48271 % 2147483647; const rnd = () => (a = a * 16807 % 2147483647) / 2147483647, nor = () => Math.sqrt(-2 * Math.log(rnd() + 1e-9)) * Math.cos(6.283 * rnd());
  const G = R.newGame({ seed: seed * 13 + 1, fair: true, foes: 'even', auto: true, builds: [0, 1, 2, 3, 4].map((i) => ({ el: EL[(i * 2 + seed) % 5], res: RS[(i + seed) % 4] })) }), eps = G.sys.map(() => KEYS.map(nor)), br = G.sys.map((s, i) => B.makeBrain(i, { mind: mind(mu.map((m, j) => m + eps[i][j] * step(KEYS[j]))) }));
  while (!G.over) { R.tick(G, .05); for (const b of br) B.think(G, b); G.news.length = 0; } const f = R.final(G), avg = f.reduce((x, y) => x + y.score, 0) / 5; parentPort.postMessage(f.map((x) => ({ e: eps[x.side], f: Math.max(-1.5, Math.log((x.score + 1) / avg)) + (x === f[0] ? .5 : 0) })));
});
else {
  const A = process.argv.slice(2), arg = (k, d) => A.find((x) => x.startsWith(`--${k}=`))?.slice(k.length + 3) ?? d, out = arg('out', 'mind.json'), end = Date.now() + arg('minutes', 60) * 6e4, per = +arg('games', 36); let st = existsSync(out) ? JSON.parse(readFileSync(out)) : { mu: vec(B.MIND), n: 0, seed: 1, drift: KEYS.map(() => 0) };
  const W = Array.from({ length: +arg('workers', 3) }, () => new Worker(new URL(import.meta.url), { workerData }));
  while (Date.now() < end) { let left = per; const got = []; await Promise.all(W.map((w) => new Promise((ok) => { const go = () => (left-- > 0 ? w.postMessage({ seed: st.seed++, mu: st.mu }) : (w.off('message', on), ok())), on = (m) => { got.push(...m); go(); }; w.on('message', on); go(); })));
    const m = got.reduce((a, x) => a + x.f, 0) / got.length; KEYS.forEach((k, j) => { const g = got.reduce((a, x) => a + (x.f - m) * x.e[j], 0) / got.length; st.drift[j] = .6 * st.drift[j] + .4 * g; st.mu[j] += Math.max(-.5, Math.min(.5, st.drift[j] * 4)) * step(k); if (!pair(k)) st.mu[j] = Math.min(k[3], Math.max(k[2], st.mu[j])); }); st.n++; st.mind = mind(st.mu); writeFileSync(out, JSON.stringify(st)); console.log(st.n, JSON.stringify(st.mind)); }
  for (const w of W) w.terminate();
}
