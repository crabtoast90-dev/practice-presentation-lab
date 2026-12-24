// The planets and buildings of the open galaxy against each other, without a map: every build gets the same planets, buildings and years.   node scripts/galaxy-duel.mjs [sets] [--set=GROW.act:.02]
import { isMainThread, parentPort, Worker, workerData } from 'node:worker_threads'; import * as D from '../src/galaxy/data.js';
const sets = process.argv.filter((a) => a.startsWith('--set=')).flatMap((a) => a.slice(6).split(',')); for (const s of sets) { const [k, v] = s.split(':'), path = k.split('.'); let o = D; while (path.length > 1) o = o[path.shift()]; if (!(path[0] in o)) throw new Error('no such number: ' + k); o[path[0]] = +v; }
const C = await import('../src/galaxy/core.js'), T = await import('../src/galaxy/think.js'), { WORLDS } = await import('../src/galaxy/worlds.js');
const NAMES = ['burn', 'armour', 'growth', 'charge', 'echo'], KIND = { burn: 'heat', armour: 'cold', growth: 'water', charge: 'light', echo: 'shadow' }, STAGES = [18, 45, 80];
const seeded = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
// One system grown over a whole game's years on a fixed allowance: a planet at years 0, 0, 8, 18, 32, 50, and a building every so often. pure: only its own kind; otherwise the best of what is on offer.
function raise(build, seed) {
  const rnd = seeded(seed * 7919 + 13 + NAMES.indexOf(build) * 101), kind = KIND[build], sys = { side: 0, rings: Array(6).fill(null), dirty: true }, used = new Set(), out = { stages: [], s: 0, p: 0, b: {}, inner: 0 }, arrive = [0, 0, 8, 18, 32, 50], rar = ['common', 'common', 'common', 'rare', 'common', 'rare'];
  let years = 0, n = 0, built = 0; const want = () => ({ s: years < 50 ? 1 : .5, p: years < 30 ? .7 : 1.2, war: 2.2, grow: years < 50 ? 1 : .4 });
  const put = (p) => { sys.rings[sys.rings.findIndex((x) => !x)] = p; sys.dirty = true; };
  for (; years < 81; ) {
    while (n < 6 && years >= arrive[n]) { const pool = WORLDS.filter((w) => !used.has(w.id) && w.rarity === rar[n] && (build === 'mix' || w.kinds.includes(kind))); let L = [...pool].sort(() => rnd() - .5).slice(0, 3); if (!L.length) L = WORLDS.filter((w) => !used.has(w.id) && w.kinds.includes(kind) && w.rarity !== 'legendary').slice(0, 1); if (!L.length) L = WORLDS.filter((w) => !used.has(w.id) && w.rarity === 'common').slice(0, 1);
      let best = null, top = -1e9; for (const w of L) { const c = C.copy(sys); c.rings[c.rings.findIndex((x) => !x)] = C.planet(w.id); const v = T.worth(c, want()); if (v > top) { top = v; best = w; } } used.add(best.id); const q = C.planet(best.id); put(q); q.hp = C.read(sys).L.find((x) => x.p === q).wall; n++; const a = T.arrange(sys, want(), 1, rnd); sys.rings = a.rings; sys.dirty = true; }
    if (years >= built * 4.6 + 3 && built < 16) { const L = T.buildings(sys, want()); if (L.length) { sys.rings[L[0].r].b.push(L[0].b); sys.dirty = true; out.b[L[0].b] = (out.b[L[0].b] ?? 0) + 1; } built++; if (built % 4 === 0) { sys.rings = T.arrange(sys, want(), 1, rnd).rings; sys.dirty = true; } }
    for (let i = 0; i < 20; i++) C.run(sys, .05, null, (s, p) => { out.s += s; out.p += p; }); years++;
    if (STAGES.includes(years)) { sys.rings = T.arrange(sys, { ...want(), war: 5 }, 1, rnd).rings; sys.dirty = true; out.stages.push({ sys: C.copy(sys), s: out.s, p: out.p }); }
  }
  return out;
}
if (!isMainThread) { const { from, to } = workerData, R = [];
  for (let seed = from; seed < to; seed++) { const sys = Object.fromEntries([...NAMES, 'mix'].map((b) => [b, raise(b, seed)])), row = { wins: {}, inc: {}, b: {}, t: [], inner: [] };
    for (const [n, r] of Object.entries(sys)) { row.inc[n] = r.stages.map((x) => [x.s, x.p]); for (const [k, v] of Object.entries(r.b)) row.b[k] = (row.b[k] ?? 0) + v; }
    for (const a of [...NAMES, 'mix']) for (const b of [...NAMES, 'mix']) if (a < b) row.wins[a + ' ' + b] = STAGES.map((_, i) => { const r = C.trial(sys[a].stages[i].sys, sys[b].stages[i].sys); row.t.push([i, r.t]); return r.margin > 0 ? 1 : 0; });
    for (const n of [...NAMES, 'mix']) { const st = sys[n].stages[1].sys; const rich = st.rings.map((p, r) => p && [C.worldOf(p).s + C.worldOf(p).p * 1.5, r]).filter(Boolean).sort((x, y) => y[0] - x[0])[0]; row.inner.push(rich[1] < 2 ? 1 : 0); }
    R.push(row); } parentPort.postMessage(R);
} else {
  const n = +(process.argv[2] ?? 60) || 60, W = 4, R = (await Promise.all(Array.from({ length: W }, (_, i) => new Promise((ok, no) => { const w = new Worker(new URL(import.meta.url), { argv: process.argv.slice(2), workerData: { from: Math.floor(i * n / W), to: Math.floor((i + 1) * n / W) } }); w.on('message', ok); w.on('error', no); })))).flat(), all = [...NAMES, 'mix'];
  const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length, pct = (x) => String(Math.round(x * 100)).padStart(4); const beat = (a, b, i) => mean(R.map((r) => (a < b ? r.wins[a + ' ' + b][i] : 1 - r.wins[b + ' ' + a][i])));
  for (const i of [0, 1, 2]) { console.log(`\nyear ${STAGES[i]}, row beats column`.padEnd(30), all.map((x) => x.slice(0, 5).padStart(6)).join(''), '   all'); for (const a of all) { const v = all.map((b) => (a === b ? null : beat(a, b, i))); console.log(a.padEnd(29), v.map((x) => (x == null ? '     -' : pct(x) + '  ')).join(''), pct(mean(v.filter((x) => x != null))), '  Supply', Math.round(mean(R.map((r) => r.inc[a][i][0]))), 'Prosperity', Math.round(mean(R.map((r) => r.inc[a][i][1])))); } }
  const b = {}; for (const r of R) for (const [k, v] of Object.entries(r.b)) b[k] = (b[k] ?? 0) + v; const s = Object.values(b).reduce((x, y) => x + y, 0); console.log('\nbuildings chosen:', Object.entries(b).map(([k, v]) => `${k} ${Math.round(v / s * 100)}%`).join(', ')); console.log('fight years by stage:', [0, 1, 2].map((i) => mean(R.flatMap((r) => r.t.filter((x) => x[0] === i).map((x) => x[1]))).toFixed(1)).join(' '), '  richest planet on a hot ring:', pct(mean(R.flatMap((r) => r.inner))) + '%');
}
