// The fight, worked out in full before it is shown: a list of exchanges (a blow and its answer) that fight-view.js plays back one at a time.
import { rng } from '../sprites/sim.js';
import { FIGHT as F, SPECIES } from './data.js';

export const maxHp = (stats) => Math.round(F.hp[0] + F.hp[1] * stats[2]);
export const RANGED = new Set(['cobra']);
export function fight(units, seed) {   // units: [{ id, side, kind, stats, edge }]
  const r = rng(seed), U = units.map((u) => ({ ...u, hp: maxHp(u.stats), max: maxHp(u.stats), n: 0, order: r(), ven: [] })), log = [];
  const alive = (s) => U.filter((u) => u.side === s && u.hp > 0), jig = () => 1 + (r() * 2 - 1) * F.spread;
  const quick = (u, f) => 1 + Math.max(0, u.stats[1] - f.stats[1]) / 100 * F.quick;
  const plain = (u, f) => (F.dmg[0] + F.dmg[1] * u.stats[0]) * u.edge * quick(u, f), sigDmg = (u, f) => (F.sig.base + F.sig.power * u.stats[0] + F.sig.instinct * u.stats[3]) * u.edge * quick(u, f);
  function hit(u, f, d, out, tag) { d = Math.max(1, Math.round(d)); f.hp = Math.max(0, f.hp - d); out.push({ at: f.id, dmg: d, hp: f.hp, ko: f.hp <= 0, tag }); }
  function target(u) {
    const foes = alive(1 - u.side); if (!foes.length) return null; const can = foes.filter((f) => plain(u, f) >= f.hp);   // finish someone off if it can, otherwise whoever
    if (can.length) return can.sort((a, b) => b.stats[0] - a.stats[0])[0]; return foes[Math.floor(r() * foes.length)];
  }
  function venom(u, out) { if (!u.ven.length) return true; const d = u.ven.reduce((n, v) => n + v.d, 0), by = u.ven[0].by; u.ven = u.ven.map((v) => ({ ...v, n: v.n - 1 })).filter((v) => v.n > 0); u.hp = Math.max(0, u.hp - Math.round(d)); out.push({ at: u.id, dmg: Math.round(d), hp: u.hp, ko: u.hp <= 0, by }); return u.hp > 0; }
  function act(u, f) {   // one blow or signature move
    u.done = true; u.n++; const sig = u.n % F.every === 0, S = F.sig, kind = SPECIES[u.kind].sig.kind, hits = []; let heal = 0;
    if (!sig) hit(u, f, plain(u, f) * jig(), hits);
    else if (kind === 'big') hit(u, f, sigDmg(u, f) * S.big * jig(), hits);
    else if (kind === 'flurry') { for (let i = 0; i < S.flurry[0]; i++) if (f.hp > 0) hit(u, f, sigDmg(u, f) * S.flurry[1] * jig(), hits); }
    else if (kind === 'sweep') { for (const e of [f, ...alive(1 - u.side).filter((x) => x !== f)]) hit(u, e, sigDmg(u, e) * S.sweep * jig(), hits); }
    else if (kind === 'drain') { const was = f.hp; hit(u, f, sigDmg(u, f) * S.drain[0] * jig(), hits); heal = Math.min(u.max - u.hp, Math.round((was - f.hp) * S.drain[1])); u.hp += heal; }
    else if (kind === 'venom') { hit(u, f, sigDmg(u, f) * S.venom[0] * jig(), hits); if (f.hp > 0) f.ven.push({ by: u.id, n: S.venom[1], d: sigDmg(u, f) * S.venom[2] }); }
    return { by: u.id, at: f.id, sig, kind: sig ? kind : null, hits, heal, hp: u.hp };
  }
  let round = 0;
  while (alive(0).length && alive(1).length && round < F.rounds) {
    round++; for (const u of U) u.done = false; const order = U.filter((u) => u.hp > 0).sort((a, b) => b.stats[1] - a.stats[1] || a.order - b.order);
    for (const u of order) {
      if (u.hp <= 0 || u.done) continue; const f = target(u); if (!f) break;
      const ex = { round, pre: [], queue: order.filter((x) => x.hp > 0 && !x.done).map((x) => x.id) }; if (!venom(u, ex.pre)) { log.push(ex); continue; }
      ex.blow = act(u, f);
      if (f.hp > 0 && !f.done && alive(u.side).includes(u) && (!RANGED.has(u.kind) || RANGED.has(f.kind))) { ex.mid = []; if (venom(f, ex.mid)) ex.answer = act(f, u); }
      log.push(ex);
    }
  }
  const h = [0, 1].map((s) => alive(s).reduce((n, u) => n + u.hp / u.max, 0));
  return { log, winner: h[0] > h[1] ? 0 : 1, rounds: round, blows: log.reduce((n, e) => n + !!e.blow + !!e.answer, 0), units: U.map((u) => ({ id: u.id, side: u.side, hp: u.hp, max: u.max })) };
}
