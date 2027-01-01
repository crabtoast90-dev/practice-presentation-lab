// What fewer raiders, or rivals that think less often, would change in a game of the fourth open galaxy, and what the computer would save by it (Brian, 2026-12-31: the map lags on a phone). It only asks: nothing here is in the game. Whole games by the computer, Fierce rivals, the same maps in every state.
//   node scripts/galaxy4-bands.mjs [--n=8] [--sizes=standard,large] [--states=today,six,...] [--w=4]
import { isMainThread, parentPort, Worker, workerData } from 'node:worker_threads'; import { fileURLToPath } from 'node:url';
// bands: groups roaming at once; every: years between two waves; guards: a guard stands on the map only while a system is no more than one jump away, and is made anew for the next that comes; think: years between two thoughts of a rival (.32 today); heart: the guard of the Heart no longer counts as one of the roaming bands.
export const STATES = {
  today: { name: 'As today' }, six: { name: 'At most 6 bands', bands: 6 }, four: { name: 'At most 4 bands', bands: 4 }, apart: { name: 'Waves half as far apart again (9 and 7.5 years)', every: 1.5 }, twice: { name: 'Waves twice as far apart (12 and 10 years)', every: 2 }, guards: { name: 'Guards only while somebody is near', guards: true }, none: { name: 'No roaming bands at all', bands: 0 }, heart: { name: 'The Heart\'s guard not counted as roaming', heart: true }, think: { name: 'Rivals think half as often', think: .64 }, think3: { name: 'Rivals think a third less often', think: .48 },
};
if (!isMainThread && workerData === 'galaxy4-bands') {
  const D = await import('../src/galaxy4/data.js'), R = await import('../src/galaxy4/game.js'), B = await import('../src/galaxy4/brain.js'), P = await import('../src/galaxy4/pace.js');
  parentPort.on('message', ({ state, seed, size }) => {
    const S = STATES[state], Z = D.SIZES[size], was = { bands: Z.bands, raid: Z.raid }, next = (Z.raid ?? D.RAID.every) * (S.every ?? 1); if (S.bands != null) Z.bands = S.bands; if (S.every) Z.raid = next;
    const G = R.newGame({ seed: seed * 13 + 1, size, foes: 'fierce', auto: true, keen: [0, 1, 2, 3, 4].map((i) => i > 0) }), brains = G.sys.map((s) => B.makeBrain(s.side, { rules: B.wits('fierce') })), o = { state, seed, size, fights: 0, met: 0, lost: 0, energy: 0, stolen: 0, bands: 0, guards: 0, steps: 0, ms: {}, late: 0 }; P.take();
    while (!G.over) {
      const heart = S.heart && G.raiders.find((r) => r.guard === 0); if (heart) Z.bands = (was.bands ?? 2 * D.SIDES) + 1; else if (S.heart) Z.bands = was.bands; P.time('rules', () => R.tick(G, .05));
      if (S.guards) { const near = new Set(G.sys.flatMap((s) => [...(s.at != null ? R.near(G, s.at, 1).keys() : [s.leg.a, s.leg.b]), ...s.path.slice(0, 1)])); G.raiders = G.raiders.filter((r) => r.guard == null || r.elite || r.guard === 0 || near.has(r.guard)); }
      for (const b of brains) { const t = b.next; P.time('rivals', () => B.think(G, b)); if (S.think && b.next !== t && b.next > G.t + .3) b.next = G.t + S.think; }
      for (const e of G.news) { if (e.k !== 'fightEnd') continue; const { a, b } = e.f, r = a.raider ? a : b.raider ? b : null, beat = (e.win ? b : a) === r; if (!r) continue; o.fights++; if (r.guard == null) { o.met++; if (beat) o.lost++; } if (beat) o.stolen += e.pays.energy; else o.energy += e.pays.energy; } G.news.length = 0;
      o.steps++; o.bands += G.raiders.filter((r) => r.guard == null).length; o.guards += G.raiders.filter((r) => r.guard != null).length; if (G.t > 45) o.late++;
    }
    o.ms = P.take(); o.bands /= o.steps; o.guards /= o.steps; const f = R.final(G); o.score = f.map((x) => x.score); o.order = f.map((x) => x.side).join(''); Object.assign(Z, { bands: was.bands, raid: was.raid }); if (was.bands === undefined) delete Z.bands; if (was.raid === undefined) delete Z.raid; parentPort.postMessage(o);
  }); parentPort.postMessage(null);
} else if (isMainThread && process.argv[1] === fileURLToPath(import.meta.url)) {
  const arg = (k, d) => process.argv.find((x) => x.startsWith(`--${k}=`))?.slice(k.length + 3) ?? d, n = +arg('n', 8), names = arg('states', Object.keys(STATES).join()).split(','), sizes = arg('sizes', 'standard,large').split(','), jobs = [], all = []; for (const size of sizes) for (const state of names) for (let seed = 1; seed <= n; seed++) jobs.push({ state, seed, size });
  await Promise.all(Array.from({ length: +arg('w', 4) }, () => new Promise((ok, no) => { const w = new Worker(new URL(import.meta.url), { workerData: 'galaxy4-bands' }); w.on('error', no); w.on('message', (o) => { if (o) all.push(o); const j = jobs.shift(); if (j) w.postMessage(j); else { w.terminate(); ok(); } }); })));
  for (const size of sizes) {
    console.log(`\n${size}, ${n} games a state; per game, all five systems together\n\n| State | Bands roaming, guards standing (average) | Fights against raiders | of them with roaming bands (a system a game) | lost | Energy won from raiders, and lost to them | First place's Prestige | Computer, seconds a game: rivals, rules, making raiders, fights |\n|---|---|---|---|---|---|---|---|`);
    for (const s of names) { const L = all.filter((o) => o.state === s && o.size === size), m = (f) => L.reduce((a, o) => a + f(o), 0) / L.length, ms = (k) => (m((o) => o.ms[k] ?? 0) / 1000).toFixed(1); console.log(`| ${STATES[s].name} | ${m((o) => o.bands).toFixed(1)}, ${m((o) => o.guards).toFixed(1)} | ${m((o) => o.fights).toFixed(1)} | ${m((o) => o.met).toFixed(1)} (${(m((o) => o.met) / 5).toFixed(1)}) | ${m((o) => o.lost).toFixed(1)} | ${m((o) => o.energy).toFixed(0)}, ${m((o) => o.stolen).toFixed(0)} | ${m((o) => o.score[0]).toFixed(0)} | ${ms('rivals')}, ${ms('rules')}, ${ms('made')}, ${ms('fights')} |`); }
  } process.exit(0);
}
