// Automatic players. All three weigh a turn the same way (play it out in a copy, let the next hundred units of timeline happen, look at who is left); they differ only in what they are allowed to spend.
import { advance, ahead, alive, clone, end, face, foeTurn, forecast, key, move, near, reach, targets, unit, usable, use, walk, dist } from './rules.js';
const D4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const avg = (f, hp) => { const e = (1 - f.dodge) * (f.each * (1 - f.pc) + f.crit * f.pc) * f.n; return Math.min(hp, e); };
// Every sensible turn: [tile or null, list of skill uses], with what it costs.
function options(D, S, cap) {
  const u = unit(S, S.actor), K = D.kinds[u.kind], ids = K.skills.filter((i) => D.skills[i].kind === 'instant'), go = reach(D, S, u, cap), spots = [{ x: u.x, y: u.y, c: 0 }, ...go.values()], out = [];
  for (const p of spots) {
    const left = cap - p.c; let any = false;
    for (const v of S.units) { if (v.hp <= 0 || v.side === u.side) continue; for (const id of ids) { if (!targets(D, S, u, id, p).includes(v)) continue; any = true; const sk = D.skills[id], max = id === 'ram' ? (left >= sk.ap ? 1 : 0) : Math.floor((left + 1e-6) / sk.ap); for (let n = 1; n <= max; n++) { const f = forecast(D, u, v, sk, p); const gain = avg({ ...f, n: f.n * n }, v.hp) / D.kinds[v.kind].hp; out.push({ p, uses: Array(n).fill([id, v.uid]), q: gain * 10 + (gain * D.kinds[v.kind].hp >= v.hp - 1 ? 8 : 0) - p.c * 0.01 + (id === 'ram' ? 3 : 0) }); if (gain * D.kinds[v.kind].hp >= v.hp - 1) { const more = left - n * sk.ap; for (const w of S.units) if (w !== v && w.hp > 0 && w.side !== u.side) for (const i2 of ids) if (D.skills[i2].ap <= more && targets(D, S, u, i2, p).includes(w)) out.push({ p, uses: [...Array(n).fill([id, v.uid]), ...Array(Math.floor(more / D.skills[i2].ap)).fill([i2, w.uid])], q: gain * 10 + 14 - p.c * 0.01 }); break; } if (id === 'ram' && more30(D, left - sk.ap)) out.push({ p, uses: [['ram', v.uid], ...Array(Math.floor((left - 20) / 30)).fill(['thrust', v.uid])], q: gain * 10 + 7 - p.c * 0.01 }); } } }
    const danger = S.units.reduce((a, v) => (v.hp > 0 && v.side !== u.side ? a + Math.max(0, 7 - dist(p, v)) : a), 0); if (!any || p.c === 0) out.push({ p, uses: [], q: -danger * 0.35 - p.c * 0.02 });
    if (K.skills.includes('fall') && left >= D.skills.fall.ap) for (const d of D4) { const t = ahead({ x: p.x, y: p.y, fx: d[0], fy: d[1] }, 2); let q = 0; for (const v of S.units) if (v.hp > 0 && v.side !== u.side) { if (t.some(([x, y]) => x === v.x && y === v.y)) q += v.init > 30 ? 13 : 2; else if (Math.min(...t.map(([x, y]) => Math.abs(x - v.x) + Math.abs(y - v.y))) <= 4) q += 0.7; } if (q > 1.3) out.push({ p, uses: [['fall', d]], q: q - p.c * 0.01 }); }
  }
  return out;
}
const more30 = (D, l) => l >= D.skills.thrust.ap;
function run(D, S, o, cover) { const u = unit(S, S.actor); if (o.p.c > 0) move(D, S, o.p.x, o.p.y); if (cover && usable(D, S, u, 'cover')) use(D, S, 'cover'); for (const [id, a] of o.uses) { if (S.over || S.actor !== u.uid || u.hp <= 0) break; use(D, S, id, a); } if (S.actor === u.uid) { if (u.hp > 0 && !S.over) { const f = S.units.filter((v) => v.hp > 0 && v.side !== u.side).sort((a, b) => dist(u, a) - dist(u, b))[0]; if (f) face(D, S, f.x, f.y); } end(D, S); } }
const quick = (D, S) => options(D, S, D.ap - D.line.half).sort((a, b) => b.q - a.q)[0];
export function worth(D, S) {
  let v = 0; for (const u of S.units) { if (u.side === 'hero') v += u.hp > 0 ? 9 + 9 * (u.hp / u.max) : 0; else if (u.hp > 0) v -= 4 + 4 * (u.hp / u.max); } if (S.over === 'win') v += 30; if (S.over === 'lose') v -= 60; return v;
}
export function think(D, S0, mode, wide = 12, far = 105) {
  const caps = mode === 'never' ? [50] : mode === 'always' ? [100] : [50, 100], K = D.kinds[unit(S0, S0.actor).kind], covers = K.skills.includes('cover') ? [false, true] : [false], seen = []; for (const cap of caps) { let l = options(D, S0, cap); if (mode === 'always') { const spend = l.filter((o) => 100 - o.p.c - o.uses.reduce((a, [i]) => a + (D.skills[i].ap ?? 0), 0) < 50); if (spend.length) l = spend; } l.sort((a, b) => b.q - a.q); seen.push(...l.slice(0, wide)); const rest = l.filter((o) => !o.uses.length).slice(0, 4); seen.push(...rest); }
  let best = null; for (const o of seen) for (const c of covers) {
    const S = clone(S0); run(D, S, o, c); const stop = S.clock + far; let g = 0; while (!S.over && S.clock < stop && g++ < 40) { const a = advance(D, S); if (!a) break; if (S.clock >= stop) break; if (a.side === 'hero') run(D, S, quick(D, S), false); else foeTurn(D, S); }
    const v = worth(D, S) + o.q * 0.02; if (!best || v > best.v) best = { v, o, c }; }
  return best;
}
export function playTurn(D, S, mode, wide) { const b = think(D, S, mode, wide); run(D, S, b.o, b.c); return b; }
export function playFight(D, seed, mode, make, wide) { const S = make(D, seed); let g = 0; while (!S.over && g++ < 400) { const a = advance(D, S); if (!a) break; if (a.side === 'hero') playTurn(D, S, mode, wide); else foeTurn(D, S); } return S; }
