// Automatic players: they choose, press, guard, and walk the map. Used by npm run act-sim and the check.
import { actor, alive, armoured, attackOf, canUse, copy, costOf, endAttack, foeBlow, foeEnd, foeStart, landPress, optionsOf, pay, powerOf, pressDamage, rand, rankOf, unit, winding } from './sim.js';
import { arrive, buy, canPay, choose, equip, fitsSlot, gain, healAll, heroOf, join, newRun, nextNodes, node, specOf, startFight, trainUp, wonFight } from './run.js';
// land = chance a press lands; half of the landed ones are perfect (all of them for flawless). guard = chance to guard in time
export const SKILL = { flawless: { land: 1, guard: 1, sharp: 1 }, perfect: { land: 1, guard: 1 }, good: { land: 0.88, guard: 0.82 }, twothirds: { land: 0.67, guard: 0.62 }, half: { land: 0.5, guard: 0.45 } };
// a tighter window costs a player who is not certain: misses grow as the window shrinks
const chance = (p, w) => (p >= 1 ? 1 : 1 - (1 - p) / w ** 1.6);
const pressMs = (s, p, sharp = 0.5) => (rand(s) < chance(p, s.w) ? (rand(s) < sharp ? 10 : 55 * s.w) * (rand(s) < 0.5 ? -1 : 1) : null);

export function doHero(D, s, uid, id, target, skill, t) {
  const u = unit(s, uid), a = attackOf(D, u, id), fin = id === 'finisher'; let full = true, done = 0; pay(D, s, uid, id);
  for (let k = 0; k < a.at.length; k++) { const ms = pressMs(s, skill.land, skill.sharp); if (ms !== null) { done++; landPress(D, s, uid, id, target, k, Math.abs(ms) <= D.press.perfectMs * s.w ? 'perfect' : 'good'); if (s.over || (!fin && !a.all && !a.heal && unit(s, target).hp <= 0)) { if (t) t.act += a.at[k]; break; } } else { full = false; if (!fin) { if (t) t.act += a.at[k]; break; } } if (k === a.at.length - 1 && t) t.act += a.at[k]; }
  endAttack(D, s, uid, id, target, full, done); if (t) { t.watch += D.pace.settle; t.think += D.pace.think; t.heroTurns++; t.full += full; }
}
export function doFoe(D, s, uid, skill, t) {
  const x = foeStart(D, s, uid); if (t) { t.foeTurns++; t.watch += D.pace.enemy; } if (!x.plan) { if (t && x.stunned) t.stunned++; return; } const p = x.plan, before = alive(s, 'hero').reduce((a, h) => a + h.hp, 0); let perfects = 0;
  if (p.dmg) { if (t) { t.blows += p.blows; t.attacks++; t.guard += D.foes[unit(s, uid).id].windMs + (p.at?.at(-1) || 0); } for (let k = 0; k < p.blows; k++) { const r = foeBlow(D, s, uid, p, k, pressMs(s, skill.guard, skill.sharp)); if (r.verdict === 'perfect') perfects++; if (s.over || (!p.all && !(unit(s, p.target).hp > 0))) break; } }
  if (t) t.lost += before - alive(s, 'hero').reduce((a, h) => a + h.hp, 0); if (!s.over) foeEnd(D, s, uid, p, perfects);
}
const targets = (D, s, u, id) => { const a = attackOf(D, u, id); return a.all || a.heal ? [null] : alive(s, 'foe').map((f) => f.uid); };
export const choices = (D, s, u) => optionsOf(D, s, u).filter((id) => canUse(D, u, id)).flatMap((id) => targets(D, s, u, id).map((t) => [id, t]));

// how dangerous an enemy's next move is, in health
const threat = (D, f, foes = null) => { const F = D.foes[f.id], p = f.plan, m = p.charge ? F.moves[p.charge] : p.id === 'mend' ? { dmg: 26 } : p; return (m.dmg || 0) * (m.at?.length || 1) * (m.all ? 1.5 : 1) * f.power; };
// a sensible player: expected damage for the time it costs, kills and broken wind-ups first
export function sensible(D, s, u, skill, weigh = null) {
  let best = null, top = -1e9; const p = chance(skill.land, s.w), pf = 0.5, foes = alive(s, 'foe');
  for (const [id, t] of choices(D, s, u)) {
    const a = attackOf(D, u, id), fin = id === 'finisher', n = a.at.length, full = p ** n; let v = 0; const mean = 1 + pf * ((a.crit || D.perfectBonus) * (1 + s.R.perfect) - 1);
    if (a.heal) { const h = alive(s, 'hero'), each = a.dmg.reduce((x, d, k) => x + d * p ** (k + 1), 0) * powerOf(D, u, id); for (const x of h) v += Math.min(x.max - x.hp, each) * (x.hp < x.max * 0.35 ? 5 : x.hp < x.max * 0.6 ? 3 : 1.6); }
    else for (const f of a.all ? foes : [unit(s, t)]) {
      let d = 0; for (let k = 0; k < n; k++) d += pressDamage(D, s, u, id, f, k) * (fin ? p : p ** (k + 1)) * mean; const real = Math.min(d, f.hp + 4), th = threat(D, f);
      v += real + 25 * (1 - f.hp / f.max) + (d >= f.hp ? 60 + th * 1.6 : th * 0.35 * (real / f.max)); if (d < f.hp && (a.stun || (a.kind === 'heavy' && winding(f)))) v += full * (winding(f) ? th * 1.5 : f.steady ? 0 : th * 0.8); if (d < f.hp && a.burn) v += full * a.burn * 2.4; if (d < f.hp && a.ignite) v += p * a.ignite * 2.2; if (a.crack && !f.crack && d < f.hp) v += (1 - (1 - pf * p) ** n) * f.hp * (armoured(D, f) ? 0.6 : 0.2);
    }
    if (a.spread) for (const f of foes) if (f.uid !== t) v += full * Math.min(f.hp, a.dmg.reduce((x, y) => x + y) * 0.45); if (a.again && !u.again) v += full * 110; if (a.block) v += full * 34; if (a.rally) v += full * 26 * a.rally * alive(s, 'hero').length;
    const gainF = a.kind === 'quick' ? Math.min(D.focus.max - u.focus, a.at.reduce((x, _, k) => x + p ** (k + 1), 0)) : a.refund ? pf * p * n : 0; v += gainF * 26 - costOf(D, id) * 26 * (foes.length === 1 && foes[0].hp < 200 ? 0.5 : 1);
    v /= a.delay + 14; if (weigh) v *= weigh[id] ?? 1; if (v > top) { top = v; best = [id, t]; }
  }
  return best;
}
export function play(D, s, skill, pick = sensible, t = null, max = 300) {
  for (let i = 0; i < max && !s.over; i++) { const u = actor(s); if (u.side === 'foe') doFoe(D, s, u.uid, skill, t); else { const [id, q] = pick(D, s, u, skill); if (t) t.used[id] = (t.used[id] || 0) + 1; doHero(D, s, u.uid, id, q, skill, t); } }
  if (!s.over) s.over = 'loss'; return s;
}
const worth = (s) => { const h = s.units.filter((u) => u.side === 'hero'); return (s.over === 'win' ? 1 : 0) + 0.8 * h.reduce((a, u) => a + u.hp / u.max, 0) / h.length - 0.0005 * Math.min(...s.units.filter((u) => u.hp > 0).map((u) => u.next)); }; // health kept, then speed on the fight's own clock
// what is truly best here: try every choice, then play the rest of the fight out many times from each
export function rank(D, s, u, skill, n = 30) {
  return choices(D, s, u).map(([id, t]) => { let v = 0; for (let i = 0; i < n; i++) { const c = copy(s); c.rng = (i * 7717 + s.turns * 131) | 0; doHero(D, c, u.uid, id, t, skill); v += worth(c.over ? c : play(D, c, skill)); } return { id, t, v: v / n }; }).sort((a, b) => b.v - a.v);
}
export const tallyNew = () => ({ act: 0, guard: 0, watch: 0, think: 0, heroTurns: 0, foeTurns: 0, attacks: 0, blows: 0, stunned: 0, lost: 0, full: 0, used: {} });

// ---- walking the map. taste: { luck: true } picks at random; prefer: 'attack' | 'relic'; want / never: one reward id always or never taken
const VALUE = { march: 7, bulwark: 5, ring: 6, banner: 4, needle: 6, dance: 7, cut: 6, step: 7, spark: 6, flare: 7, rain: 6, kindle: 6, whet: 6, coal: 5, thimble: 5, bell: 5, thread: 6, purse: 2, vial: 6, drum: 5, key: 4, feather: 7, glass: 6, razor: 6 };
const health = (D, R) => R.party.reduce((a, p) => a + p.hp / D.heroes[p.id].hp, 0) / R.party.length;
function best(D, R, offer, o) { if (o.want) { const w = offer.find((x) => x.id === o.want); if (w) return w; } offer = offer.filter((x) => x.id !== o.never); if (!offer.length) return null; if (o.luck) return offer[Math.floor(rand(R) * offer.length)]; const v = (x) => VALUE[x.id] + (o.prefer === x.kind ? 6 : 0) + 2.5 * rand(R) - (D.relics[x.id]?.risk && o.skill.land < 1 ? 5 : 0); return offer.map((x) => [v(x), x]).sort((a, b) => b[0] - a[0])[0][1]; }
function get(D, R, x) { if (!x) return; const r = gain(D, R, x); if (!r.placed) { const p = heroOf(R, x.hero), k = D.attacks[x.id].kind, i = ['quick', 'heavy', 'special'].indexOf(k), V = (id) => (VALUE[id] || 4) + rankOf(D, p, id) * 0.8; const worst = V(p.slots[i]) <= V(p.slots[3]) ? i : 3; if (V(x.id) > V(p.slots[worst])) equip(D, R, p.id, x.id, worst); } }
function road(D, R, o) {
  const all = nextNodes(R), like = o.kinds && all.find((n) => o.kinds.includes(n.kind)); if (like) return like; if (o.luck) return all[Math.floor(rand(R) * all.length)]; const h = health(D, R);
  const v = (n) => ({ fight: 5, elite: h > 0.55 ? 8 : 1, shop: R.gold >= 70 ? 7 : R.gold > 50 ? 5 : 2, chest: 7.5, event: 5, camp: h < 0.7 ? 8 : 5, join: 5, boss: 5 })[n.kind] + 2 * rand(R); return all.map((n) => [v(n), n]).sort((a, b) => b[0] - a[0])[0][1];
}
export function playRun(D, hero, seed, skill, o = {}) {
  o = { skill, ...o }; const R = newRun(D, hero, seed); R.rng = (R.rng ^ (seed * 977)) | 0; const out = { won: false, fights: [], R, stops: 0, nodes: [] }; if (o.give) { if (D.relics[o.give]) R.relics.push(o.give); else gain(D, R, { kind: 'attack', id: o.give, hero }); }
  for (;;) {
    if (o.until && nextNodes(R)[0].y >= o.until) { R.stop.done = true; return out; }
    const n = road(D, R, o), st = arrive(D, R, n.id); out.nodes.push(n.kind);
    if (['fight', 'elite', 'boss'].includes(n.kind)) {
      const s = startFight(D, R), t = tallyNew(), before = health(D, R); play(D, s, skill, o.pick || sensible, t); out.fights.push({ y: n.y, kind: n.kind, foes: n.foes, over: s.over, t, before, after: s.units.filter((u) => u.side === 'hero').reduce((a, u) => a + u.hp / u.max, 0) / R.party.length }); if (s.over !== 'win') return out;
      wonFight(D, R, s); if (st.relicOffer) get(D, R, best(D, R, st.relicOffer, o)); if (n.kind === 'boss') { out.won = true; return out; } if (st.offer) get(D, R, best(D, R, st.offer, o)); continue;
    }
    out.stops++;
    if (n.kind === 'chest') get(D, R, best(D, R, st.offer, o));
    if (n.kind === 'join') join(D, R, o.friend || st.heroes[Math.floor(rand(R) * st.heroes.length)]);
    if (n.kind === 'camp') { if (health(D, R) < 0.62 && !o.train) healAll(D, R, D.rest); else { const p = R.party[Math.floor(rand(R) * R.party.length)], a = p.slots.filter((x) => x && rankOf(D, p, x) < D.rank.max); trainUp(R, p.id, a[Math.floor(rand(R) * a.length)]); } }
    if (n.kind === 'event') { const E = D.events[st.event], c = E.choices.filter((x) => canPay(R, x)), h = health(D, R); const w = (x) => (x[2].hp > 0 ? (h < 0.6 ? 6 : 1) : (x[2].hp || 0) * (h < 0.45 ? 30 : 6)) + (x[2].attack ? 5 : 0) + (x[2].relic ? 5 : 0) + (x[2].risk ? (skill.land >= 1 ? 5 : 1) : 0) + (x[2].rank ? 3 : 0) + (x[2].gold || 0) / 18 + rand(R); const pickd = o.luck ? c[Math.floor(rand(R) * c.length)] : c.map((x) => [w(x), x]).sort((a, b) => b[0] - a[0])[0][1]; const r = choose(D, R, pickd); if (r.offer) get(D, R, best(D, R, r.offer, o)); }
    if (n.kind === 'shop') for (let i = 0; i < 4; i++) { const can = st.goods.map((g, k) => [g, k]).filter(([g]) => !g.sold && g.price <= R.gold); if (!can.length) break; const heal = can.find(([g]) => g.kind === 'heal'); let g = heal && health(D, R) < 0.55 ? heal : null; if (!g) { const b = best(D, R, can.map(([x]) => x).filter((x) => x.kind !== 'heal'), o); g = can.find(([x]) => x === b); } if (!g) break; const [x, k] = g; if (x.kind === 'heal') buy(D, R, k); else { R.gold -= x.price; x.sold = true; get(D, R, x); } }
  }
}
export { fitsSlot, node, specOf };
