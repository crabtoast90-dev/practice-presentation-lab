// Two ways of thinking against each other in the fourth open galaxy: two rivals of one kind and three of the other in every game, seats and builds going round. Even is 40%.
//   node scripts/galaxy4-rivals.mjs --a=all [--b=old] [--n=200] [--from=0] [--foes=fair|even|fierce] [--heart=B] [--json=file]
// xa, xb (with --foes=even|fierce): each side's share of the bonuses that level had in the scored game (FOES.*.was): --xa=.25 --xb=1 plays the new ones on a quarter of them against the old ones on all of them. Without them both sides get today's.
// a, b: old (today's thinking), all, or a list of rules with + between (commons+swap). five: --b= the same as --a= measures a game of only that kind.
import { isMainThread, Worker, workerData, parentPort } from 'node:worker_threads'; import { writeFileSync } from 'node:fs'; import * as D from '../src/galaxy4/data.js';
const A = process.argv.slice(2), arg = (k, d) => A.find((x) => x.startsWith(`--${k}=`))?.slice(k.length + 3) ?? d;
const EL = Object.keys(D.KINDS), RS = Object.keys(D.RES), PAIRS = [[0, 1], [2, 3], [4, 0], [1, 2], [3, 4], [0, 2], [1, 3], [2, 4], [3, 0], [4, 1]];
if (!isMainThread) {
  const R = await import('../src/galaxy4/game.js'), C = await import('../src/galaxy4/core.js'), B = await import('../src/galaxy4/brain.js'), { byId } = await import('../src/galaxy4/worlds.js');
  const styleOf = (x) => { if (x === 'old') return {}; const o = {}, on = x === 'all' ? B.ALL : x.split('+'); for (const k of on) { const [r, v] = k.split('~'); o[r] = v ? +v : true; } return { rules: o, ...(workerData.heart ? { heart: workerData.heart } : {}) }; };
  const play = (n) => {
    const seed = n * 13 + 1, pair = PAIRS[n % 10], kind = [0, 1, 2, 3, 4].map((i) => (pair.includes(i) ? 'a' : 'b')), st = { a: styleOf(workerData.a), b: styleOf(workerData.b) }, turn = Math.floor(n / 10);
    const el = EL.map((_, i) => EL[(i + turn) % 5]), rs = RS.map((_, i) => RS[(i + turn * 3 + n) % 4]), builds = [0, 1, 2, 3, 4].map((i) => ({ el: el[i * 2 % 5], res: rs[i % 4] })), fair = workerData.foes === 'fair', keen = kind.map((k) => !!st[k].rules?.early);
    const G = R.newGame({ seed, fair: true, auto: true, builds, keen }), br = G.sys.map((s) => B.makeBrain(s.side, st[kind[s.side]])), o = { n, kind, energy: [], commons: [], legends: [], goers: [], heart: null }, F = D.FOES[workerData.foes], share = (v) => (v == null ? F : { boost: F.was.boost.map((q) => q * v), ease: 1 - (1 - F.was.ease) * v }), pay = { a: share(workerData.xa), b: share(workerData.xb) }; let y = 0;
    while (!G.over) {
      if (!fair) for (const s of G.sys) { const x = pay[kind[s.side]]; s.hand = x.boost[0] + (x.boost[1] - x.boost[0]) * Math.min(1, G.t / 60); }
      R.tick(G, .05); if (!fair) for (const s of G.sys) s.ease = pay[kind[s.side]].ease; for (const b of br) B.think(G, b);
      for (const e of G.news) { if (e.k === 'took' && e.id === 'cynosure' && !o.heart) o.heart = { side: e.side, t: e.t }; } G.news.length = 0;
      if (G.t >= 50 && G.t < 70 && G.nodes[0].taken < 0) for (const s of G.sys) if ((s.at === 0 || s.path.at(-1) === 0 || (s.leg?.b === 0 && !s.path.length)) && !o.goers.includes(s.side)) o.goers.push(s.side);
      if (y === 0 && G.t >= 56) { y = 1; o.might = G.sys.map((s) => C.might(s)); }
      if (y === 1 && G.t >= 60) { y = 2; o.at60 = G.sys.map((s) => s.score); o.commons = G.sys.map((s) => C.live(s).filter((x) => byId[x.p.id].rarity === 'common').length); o.legends = G.sys.map((s) => C.live(s).filter((x) => byId[x.p.id].rarity === 'legendary').length); o.e60 = G.sys.map((s) => s.energy); }
    }
    o.win = R.final(G)[0].side; o.score = G.sys.map((s) => Math.round(s.score)); o.energy = G.sys.map((s) => Math.round(s.energy)); o.m90 = G.sys.map((s) => C.might(s)); o.won = G.sys.map((s) => s.won); o.lost = G.sys.map((s) => s.lost); o.commons90 = G.sys.map((s) => C.live(s).filter((x) => byId[x.p.id].rarity === 'common').length); return o;
  };
  parentPort.on('message', (n) => parentPort.postMessage(play(n))); parentPort.postMessage(null);
} else {
  const pcs = (x) => Math.round(x * 100) + '%', n = +arg('n', 200), from = +arg('from', 0), a = arg('a', 'all'), b = arg('b', 'old'), foes = arg('foes', 'fair'), num = (k) => (arg(k) == null ? null : +arg(k)), t0 = Date.now(), all = []; let next = from;
  await Promise.all(Array.from({ length: +arg('w', 4) }, () => new Promise((ok, no) => { const w = new Worker(new URL(import.meta.url), { argv: A, workerData: { a, b, foes, xa: num('xa'), xb: num('xb'), heart: arg('heart', '') } }); w.on('error', no); w.on('message', (o) => { if (o) all.push(o); if (next < from + n) w.postMessage(next++); else { w.terminate(); ok(); } }); })));
  if (arg('json')) writeFileSync(arg('json'), JSON.stringify(all));
  const mean = (l) => (l.length ? l.reduce((x, y) => x + y, 0) / l.length : NaN), of = (k, f) => all.flatMap((o) => o.kind.map((q, i) => (q === k ? f(o, i) : null)).filter((v) => v != null)), pc = (x) => (x * 100).toFixed(1) + '%';
  const win = mean(all.map((o) => +(o.kind[o.win] === 'a'))), close = all.filter((o) => { const m = o.might.slice().sort((x, y) => y - x); return m[0] < 1.5 * m[1]; });
  console.log(`${a} against ${b}, ${n} games from ${from}, ${foes}${['a', 'b'].filter((k) => num('x' + k) != null).map((k) => `, ${k} with ${pcs(num('x' + k))} of the old bonuses`).join('')}: wins ${pc(win)} (chance ±${(Math.sqrt(.24 / n) * 100).toFixed(1)})`);
  for (const k of a === b ? ['a'] : ['a', 'b']) { const w = a === b ? (f) => all.flatMap((o) => o.kind.map((_, i) => f(o, i))) : (f) => of(k, f); console.log(`  ${k}: Prestige ${mean(w((o, i) => o.score[i])).toFixed(0)}, Energy left ${mean(w((o, i) => o.energy[i])).toFixed(0)}, commons at 60 ${mean(w((o, i) => o.commons[i])).toFixed(2)} and at 90 ${mean(w((o, i) => o.commons90[i])).toFixed(2)}, legendary at 60 ${mean(w((o, i) => o.legends[i])).toFixed(2)}, log Strength at 90 ${mean(w((o, i) => Math.log10(1 + o.m90[i]))).toFixed(2)}, fights won ${mean(w((o, i) => o.won[i])).toFixed(1)} lost ${mean(w((o, i) => o.lost[i])).toFixed(1)}, has the Heart ${pc(mean(w((o, i) => +(o.heart?.side === i))))}`); }
  console.log(`  Heart taken ${pc(mean(all.map((o) => +!!o.heart)))}, year ${mean(all.filter((o) => o.heart).map((o) => o.heart.t)).toFixed(0)}; close games ${close.length}, somebody of sides 1 to 4 goes in ${pc(mean(close.map((o) => +o.goers.some((g) => g > 0))))}, goers ${mean(close.map((o) => o.goers.length)).toFixed(1)}; leader at 60 wins ${pc(mean(all.map((o) => +(o.at60.indexOf(Math.max(...o.at60)) === o.win))))}; ${((Date.now() - t0) / 1000).toFixed(0)} s`);
}
