// Finds the five fights of the page that shows what single legendary planets do on the 3D stage (fight-legends.html). Made up from worlds of the game and settled by its rules.   node tools/fight-look-3d/legends.mjs   (writes hero/galaxy4/fight-look-3d/fights-legends.json; again after a change of the rules)
import { readFileSync, writeFileSync } from 'node:fs';
import { copy, fight1, leftOf, out, planet, read, ready, square } from '../../src/galaxy4/core.js';
import { FIGHT } from '../../src/galaxy4/data.js';
const was = JSON.parse(readFileSync('hero/galaxy4/fight-look/fight.json')), B = ['arsenal', 'bastion', 'relay', 'gardens', 'foundry', 'observatory'], FIRE = ['kindle', 'cinder', 'ashlar', 'brasier', 'pyrrha', 'helion'], MIX = ['ashlar', 'jove', 'magnolia', 'victrix', 'candela', 'umbriel'], ICE = ['halgrim', 'snowmere', 'victrix', 'kelda', 'isfell', 'pallas'], DEEP = ['nocturne', 'titan', 'umbriel', 'dusken', 'obsid', 'hush'];
// you: the rings from the inside out; good: what must be there to see, as a number to come near to
const WANT = {
  orpheon: { you: ['boreas', 'nocturne', 'orpheon', 'halgrim', 'lucerne', 'victrix'], foe: FIRE, good: (q) => q.dark[0] + Math.abs(q.t - 14) / 5 },
  ondine: { you: ['solenne', 'ondine', 'cinder', 'cataline', 'ashlar', 'cascada'], foe: ICE, good: (q) => Math.abs(q.dark[0] - 1) + Math.abs(q.t - 15) / 5 + 40 / (1 + q.steam) },
  phaedra: { you: ['helion', 'solenne', 'phaedra', 'candela', 'brasier', 'lucerne'], foe: DEEP, good: (q) => (q.rose == null ? 99 : Math.abs(q.rose - q.t * .45) / 2) + Math.abs(q.dark[0] - 1) + Math.abs(q.t - 14) / 5 },
  mirador: { you: ['aurelle', 'mirador', 'vernelle', 'boreas', 'isfell', 'halgrim'], foe: MIX, good: (q) => Math.abs(q.dark[0] - 1) + Math.abs(q.t - 14) / 5 + 20 / (1 + q.thorn) },
  argent: { you: ['zephyrine', 'candela', 'argent', 'lucerne', 'saffron', 'iridane'], foe: FIRE, good: (q) => Math.abs(q.dark[0] - 1) + Math.abs(q.t - 14) / 5 + 20 / (1 + q.chain) },
};
let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647, pick = (L) => L[Math.floor(rnd() * L.length)];
const side = (ids, n, from, pop) => { const y = { side: n, thick: 1, tech: from.tech, year: 78, hub: from.hub, call: null, won: 6, rings: ids.map((id) => planet(id, { b: pick(B), great: rnd() < .4, pop: pop + Math.floor(rnd() * 6), took: 30 + Math.floor(rnd() * 40), n: 0, fast: 1 })), dirty: true }; for (const x of read(y).L) x.p.hp = x.wall; delete y.info; return y; };
function play(f) { const a = copy(f.you), b = copy(f.rival), q = { steam: 0, thorn: 0, chain: 0, rose: null }; square(a, b); ready(a); ready(b); let t = 0, w = -1; while (w < 0) { const la = [], lb = []; fight1(a, FIGHT.step, b, la, t); fight1(b, FIGHT.step, a, lb, t); for (const e of la) { if (e.charged && e.charge.length) q.chain++; } for (const e of lb) if (e.hits.some((h) => h.side === 1)) q.thorn++; if (read(b).L.some((x) => x.p.burn > 1 && !x.p.dark)) q.steam++; if (a.risen && q.rose == null) q.rose = t; t += FIGHT.step; const A = out(a), Z = out(b); if (A || Z) w = A ? 1 : 0; else if (t > 39) w = 2; } return { ...q, w, t: +t.toFixed(2), left: leftOf([a, b][w] ?? a), dark: [a, b].map((q) => read(q).L.filter((x) => x.p.dark).length) }; }
const all = {}; for (const [k, W] of Object.entries(WANT)) {
  let best = null; for (let i = 0; i < 700; i++) { const f = { you: side(W.you, 0, was.rival, 5 + Math.floor(rnd() * 6)), rival: side(W.foe, 1, was.rival, 4 + Math.floor(rnd() * 12)) }, r = play(f); if (r.w !== 0) continue; const off = W.good(r); if (!best || off < best.off) best = { off, f, r }; }
  if (!best) { console.log(k, 'no fight found'); process.exitCode = 1; continue; } const { f, r } = best; for (const q of [f.you, f.rival]) { delete q.info; q.dirty = true; } all[k] = f; console.log(k, JSON.stringify(r));
}
writeFileSync('hero/galaxy4/fight-look-3d/fights-legends.json', JSON.stringify(all) + '\n');
