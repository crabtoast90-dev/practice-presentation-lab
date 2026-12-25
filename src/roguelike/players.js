// Automatic players: they choose, press, guard, and walk the maps. Used by npm run roguelike-sim and the check.
import { actor, alive, armoured, attackOf, bloodOf, boost, canUse, copy, costOf, endAttack, foeBlow, foeEnd, foeStart, healOf, landPress, missPress, optionsOf, pay, powerOf, pressDamage, totalOn, quickFocus, rand, unit, useSupply, windowOf, winding } from './sim.js';
import { apply, arrive, buy, canPay, choose, equip, gain, healAll, heroOf, hollow, join, maxOf, newRun, nextAct, nextNodes, node, pouchOf, practise, rankIn, slotsOf, specOf, startFight, sumOf, trainUp, wonFight } from './run.js';
// land = chance a press lands; half of the landed ones are perfect (all of them for flawless). guard = chance to guard in time
export const SKILL = { flawless: { land: 1, guard: 1, sharp: 1 }, perfect: { land: 1, guard: 1 }, good: { land: 0.88, guard: 0.82 }, twothirds: { land: 0.67, guard: 0.62 }, half: { land: 0.5, guard: 0.45 } };
// a tighter window costs a player who is not certain: misses grow as the window shrinks
const chance = (p, w) => (p >= 1 ? 1 : 1 - (1 - p) / w ** 1.6);
export const pressMs = (s, p, w, sharp = 0.5) => (rand(s) < chance(p, w) ? (rand(s) < sharp ? 10 : 60 * w) * (rand(s) < 0.5 ? -1 : 1) : null);

export function doHero(D, s, uid, id, target, skill, t) {
  const u = unit(s, uid), a = attackOf(D, u, id), fin = id === 'finisher'; let full = true, done = 0; pay(D, s, uid, id, target);
  for (let k = 0; k < a.at.length; k++) { const w = windowOf(D, s, a.at, k, a.hold), ms = pressMs(s, skill.land, w, skill.sharp); if (t) { t.presses++; t.landed += ms !== null; } if (ms !== null) { done++; landPress(D, s, uid, id, target, k, Math.abs(ms) <= D.press.perfectMs * w * s.R.sharp ? 'perfect' : 'good'); } else if (missPress(D, s, uid)) { done++; landPress(D, s, uid, id, target, k, 'good'); } else { full = false; if (!fin) { if (t) t.act += a.at[k]; break; } } if (k === a.at.length - 1 && t) t.act += a.at[k]; }
  const r = endAttack(D, s, uid, id, target, full, done); if (t) { t.watch += D.pace.settle; t.think += D.pace.think; t.heroTurns++; t.full += full; } return r;
}
export function doFoe(D, s, uid, skill, t) {
  const x = foeStart(D, s, uid); if (t) { t.foeTurns++; t.watch += D.pace.enemy; } if (!x.plan) { if (t && x.stunned) t.stunned++; return; } const p = x.plan, before = alive(s, 'hero').reduce((a, h) => a + h.hp, 0), at = p.at || [0]; let perfects = 0;
  if (p.dmg) { if (t) { t.blows += p.blows; t.attacks++; t.guard += D.foes[unit(s, uid).id].windMs + at.at(-1); } for (let k = 0; k < p.blows; k++) { const w = windowOf(D, s, at, k), r = foeBlow(D, s, uid, p, k, pressMs(s, skill.guard, w, skill.sharp), w); if (r.verdict === 'perfect') perfects++; if (s.over || (!p.all && !(unit(s, p.target).hp > 0))) break; } }
  if (t) t.lost += before - alive(s, 'hero').reduce((a, h) => a + h.hp, 0); if (!s.over) foeEnd(D, s, uid, p, perfects);
}
const targets = (D, s, u, id) => { const a = attackOf(D, u, id); return a.all || a.heal ? [null] : alive(s, 'foe').map((f) => f.uid); };
export const choices = (D, s, u) => optionsOf(D, s, u).filter((id) => canUse(D, u, id)).flatMap((id) => targets(D, s, u, id).map((t) => [id, t]));

// how dangerous an enemy's next move is, in health
const threat = (D, f) => { const F = D.foes[f.id], p = f.plan, m = p.raise ? { dmg: 40 } : p.charge ? F.moves[p.charge] : p.heal ? { dmg: 26 } : p; return (m.dmg || 0) * (m.at?.length || 1) * (m.all ? 1.7 : 1) * f.power; };
// a sensible player: expected damage for the time it costs, kills and broken wind-ups first
export function sensible(D, s, u, skill, weigh = null) {
  let best = null, top = -1e9; const p = chance(skill.land, s.w), pf = skill.sharp || 0.5, foes = alive(s, 'foe'), us = alive(s, 'hero'), act = s.act || 0, unitV = 1 + act * 0.55, heavyD = 380 * unitV;
  const healV = (h, n) => Math.min(h.max - h.hp, n) * (h.hp < h.max * 0.35 ? 5 : h.hp < h.max * 0.6 ? 3 : 1.5) * unitV;
  for (const [id, t] of choices(D, s, u)) {
    const a = attackOf(D, u, id), fin = id === 'finisher', n = a.at.length, full = p ** n; let v = 0, sum = 0; const mean = 1 + pf * ((a.crit || D.perfectBonus) * (1 + s.R.perfect) - 1), landedN = a.at.reduce((x, _, k) => x + p ** (k + 1), 0), P = powerOf(D, u, id, s.R.drill);
    if (a.heal) for (const x of us) v += healV(x, a.dmg.reduce((y, _, k) => y + healOf(D, s, u, id, k) * p ** (k + 1), 0));
    else for (const f of a.all ? foes : [unit(s, t)]) {
      let d = 0; for (let k = 0; k < n; k++) d += pressDamage(D, s, u, id, f, k) * (fin ? p : p ** (k + 1)) * mean; if (a.encore) d += full * a.encore * pressDamage(D, s, u, id, f, n - 1); if (a.flock) d += full * Math.min(D.mech.markMax, f.prey + 1) * a.flock * pressDamage(D, s, u, id, f, n - 1); if (a.choir) d += full * a.choir * (us.length > 1 ? us.filter((h) => h !== u).reduce((x, h) => { const q = h.slots.find((y) => D.attacks[y]?.kind === 'quick' && !D.attacks[y].heal); return x + (q ? totalOn(D, s, h, q, f) : 0); }, 0) : pressDamage(D, s, u, id, f, n - 1)); if (a.jump && foes.length < 2) d += full * a.jump * D.jumpBy * pressDamage(D, s, u, id, f, n - 1); sum += d; const real = Math.min(d, f.hp + 4), th = threat(D, f) * unitV, brk = !a.all && (a.stun || a.kind === 'heavy') || (a.all && a.kind === 'heavy');
      v += real + 25 * unitV * (1 - f.hp / f.max) + (d >= f.hp ? 60 * unitV + th * 1.6 : th * 0.35 * (real / f.max)); if (d < f.hp && ((a.stun && !f.steady) || (brk && winding(f)))) v += full * (winding(f) ? th * 1.5 : th * 0.8); if (d < f.hp && a.burn) v += full * a.burn * P * s.R.fire * 2.4; if (d < f.hp && a.ignite) v += p * pf * n * a.ignite * P * s.R.fire * 2.4; if (a.crack && !f.crack && d < f.hp) v += (1 - (1 - pf * p) ** n) * f.hp * (armoured(D, f) ? 0.6 : 0.2);
      if (u.id === 'hunter' && d < f.hp) v += Math.min(D.mech.markMax - f.prey, landedN * pf * (1 + (a.mark || 0))) * f.hp * 0.05; if ((a.bounty || a.killAgain) && d >= f.hp) v += 70 * unitV; if (a.slow) v += full * th * 0.2;
    }
    if (a.jump && foes.length > 1) v += full * a.jump * D.jumpBy * pressDamage(D, s, u, id, unit(s, t), n - 1) * 0.9; if (a.bounce) v += Math.min(a.bounce, foes.length - 1) * sum * D.bounceBy * 0.9;
    if (a.spread) for (const f of foes) if (f.uid !== t) v += full * Math.min(f.hp, sum * a.spread); if (a.again && !u.again) v += full * 110 * unitV; if (a.block) v += full * 34 * a.block * unitV; if (a.rally) v += full * 26 * a.rally * us.length * unitV; if (a.pay) v += full * a.pay * 0.7; if (a.embolden) v += full * us.length * a.embolden * heavyD * 0.45; if (a.grow) v += full * a.grow * heavyD * 0.6; if (a.lend) v += full * 28 * unitV; if (a.streaky) v += full * a.streaky * 0.025 * heavyD * 0.8; if (a.replay) v += full * sum * pf * a.replay * 0.8; if (a.dive) { const o = foes.filter((f) => f.uid !== t).sort((x, y) => x.hp - y.hp)[0]; if (o) v += full * Math.min(o.hp, sum); } if (a.stag) { const n = Math.min(D.mech.markMax, (unit(s, t)?.prey || 0) + 1); for (const h of us) v += full * healV(h, a.stag * n); } if (a.crackAll) for (const f of foes) if (!f.crack) v += full * f.hp * (armoured(D, f) ? 0.5 : 0.2); if (a.raise && s.units.some((h) => h.side === 'hero' && h.hp <= 0)) v += full * 260 * unitV; if (a.stars) v += sum * a.stars * pf;
    if (a.healWeak) { const w = us.reduce((x, h) => (h.hp / h.max < x.hp / x.max ? h : x)); v += healV(w, a.healWeak * P * landedN); } if (a.mercy) for (const h of us) v += healV(h, sum * a.mercy); if (a.leech) v += healV(u, sum * a.leech); if (a.haste) v += full * 40 * unitV;
    if (u.id === 'priest') v += Math.min(D.mech.blessMax, landedN * pf * D.mech.bless * (a.blessx || 1)) * heavyD * 0.5; if (u.id === 'mage' && a.late) v += a.late.length * p * (1 + (a.embers || 0)) * D.mech.ember * heavyD * 0.4 * (u.embers >= D.mech.emberMax ? 0 : 1); if (u.id === 'rogue') v += landedN * 6 * unitV;
    const blood = bloodOf(D, u, id); if (blood) v -= blood * (1 - 0.75 * full) * (u.hp - blood < u.max * 0.25 ? 5 : 1.6) * unitV; if (a.gift) for (const h of us) if (h !== u) v += full * healV(h, blood * a.gift); if (D.heroes[u.id].blood && a.kind === 'quick') v += full * healV(u, D.mech.oathQuick * u.max);
    const gainF = D.heroes[u.id].blood ? 0 : a.kind === 'quick' ? Math.min(D.focus.max - u.focus, a.at.reduce((x, _, k) => x + quickFocus(D, a, k) * p ** (k + 1), 0)) : a.refund ? pf * p * n : 0; v += (gainF - costOf(D, id, u) * (foes.length === 1 && foes[0].hp < 200 ? 0.5 : 1)) * 24 * unitV;
    v /= a.delay + 14; if (weigh) v *= weigh[id] ?? 1; if (v > top) { top = v; best = [id, t]; }
  }
  return best;
}
// when a sensible player reaches into the pouch
export function wantSupply(D, s, u, hard = true) {
  const us = alive(s, 'hero'), foes = alive(s, 'foe'), low = us.reduce((a, h) => a + h.hp / h.max, 0) / us.length, down = s.units.some((h) => h.side === 'hero' && h.hp <= 0), danger = foes.filter((f) => f.plan?.big && !f.stun && threat(D, f) > 45), i = (id) => s.supplies.indexOf(id);
  for (const [id, yes] of [['ash', down || (low < 0.35)], ['draught', low < 0.5], ['gong', danger.length && hard], ['smoke', danger.length > 0], ['salts', hard && us.every((h) => D.heroes[h.id].blood || h.focus < 2)], ['storm', hard && foes.length > 1], ['rally', hard && !u.wing], ['manual', true], ['pot', hard && foes.length > 2], ['oil', hard && u.focus >= 4 && !u.oil], ['paint', hard], ['acid', hard && foes.length > 1], ['echob', hard && u.focus >= 4 && !u.twice], ['chalk', hard && u.focus >= 4 && !u.sure], ['wing', hard && !u.wing]]) if (yes && i(id) >= 0) return i(id); return -1;
}
export function play(D, s, skill, pick = sensible, t = null, max = 400) {
  const hard = s.finishers || s.units.some((u) => D.foes[u.id]?.big);
  for (let i = 0; i < max && !s.over; i++) { const u = actor(s); if (u.side === 'foe') { doFoe(D, s, u.uid, skill, t); continue; } for (let k = 0; k < 3 && !s.over; k++) { const w = s.supplies.length ? wantSupply(D, s, u, hard) : -1; if (w < 0) break; useSupply(D, s, u.uid, w); if (t) t.supplies++; } if (s.over) break; const [id, q] = pick(D, s, u, skill); if (t) { t.used[id] = (t.used[id] || 0) + 1; const k = attackOf(D, u, id).kind; t.kinds[k] = (t.kinds[k] || 0) + 1; if (!D.heroes[u.id].blood) { t.turnsF++; t.could += optionsOf(D, s, u).some((x) => costOf(D, x, u) > 0 && canUse(D, u, x)); t.spent += costOf(D, id, u) > 0; } } doHero(D, s, u.uid, id, q, skill, t); }
  if (!s.over) s.over = 'loss'; return s;
}
const worth = (s) => { const h = s.units.filter((u) => u.side === 'hero'); return (s.over === 'win' ? 1 : 0) + 0.8 * h.reduce((a, u) => a + u.hp / u.max, 0) / h.length - 0.0005 * Math.min(...s.units.filter((u) => u.hp > 0).map((u) => u.next)); }; // health kept, then speed on the fight's own clock
// what is truly best here: try every choice, then play the rest of the fight out many times from each
export function rank(D, s, u, skill, n = 30) {
  return choices(D, s, u).map(([id, t]) => { let v = 0; for (let i = 0; i < n; i++) { const c = copy(s); c.rng = (i * 7717 + s.turns * 131) | 0; doHero(D, c, u.uid, id, t, skill); v += worth(c.over ? c : play(D, c, skill)); } return { id, t, v: v / n }; }).sort((a, b) => b.v - a.v);
}
export const tallyNew = () => ({ act: 0, guard: 0, watch: 0, think: 0, heroTurns: 0, foeTurns: 0, attacks: 0, blows: 0, stunned: 0, lost: 0, full: 0, used: {}, kinds: {}, presses: 0, landed: 0, supplies: 0, turnsF: 0, could: 0, spent: 0 });

// ---- walking the maps. taste: { luck: true } picks at random; prefer: 'attack' | 'relic'; want / never: one reward id always or never taken
const VALUE = { march: 7, bulwark: 5, ring: 6, banner: 4, clap: 6, answer: 5, king: 8, needle: 6, dance: 7, cut: 6, step: 7, vanish: 5, bounty: 5, storm: 8, spark: 6, flare: 7, rain: 6, kindle: 6, frost: 6, wick: 5, suns: 8, pin: 6, wolf: 8, black: 8, snare: 5, howl: 6, last: 6, chase: 6, leech: 7, brand: 6, gift: 5, stand: 8, temper: 6, shatter: 6, star: 8, bells: 6, verdict: 8, grace: 5, aegis: 5, dawn: 6, psalm: 7, mercy: 7, giant: 8, decree: 6, moth: 5, petals: 7, dragon: 8, nova: 7, stag: 5, falcon: 7, fist: 8, lion: 6, angel: 6, stars: 8, purse: 3, key: 4, feather: 7, glass: 3, razor: 3, dice: 3, ringm: 3, satchel: 4, thimble: 4, gum: 5, lantern: 6, apple: 6 };
const val = (id) => VALUE[id] || 5.5;
const health = (D, R) => R.party.reduce((a, p) => a + p.hp / maxOf(D, R, p.id), 0) / R.party.length;
export function best(D, R, offer, o) { if (o.want) { const w = offer.find((x) => x.id === o.want); if (w) return w; } offer = offer.filter((x) => x.id !== o.never); if (!offer.length) return null; if (o.luck) return offer[Math.floor(rand(R) * offer.length)]; const v = (x) => val(x.id) + (o.prefer === x.kind ? 6 : 0) + 2.5 * rand(R) - (x.kind === 'supply' ? 3 : 0); return offer.map((x) => [v(x), x]).sort((a, b) => b[0] - a[0])[0][1]; }
function settleIn(D, R, x) { const p = heroOf(R, x.hero || D.attacks[x.id].hero), V = (id) => (D.heroes[p.id].start.includes(id) ? 4 : val(id)) + rankIn(D, R, p, id) * 0.8 + (D.attacks[id].kind === 'quick' && p.slots.filter((y) => y && D.attacks[y].kind === 'quick').length < 2 ? 5 : 0), i = p.slots.map((id, k) => [V(id), k]).sort((a, b) => a[0] - b[0])[0]; if (V(x.id) > i[0]) equip(D, R, p.id, x.id, i[1]); }
function get(D, R, x) { if (!x) return; const r = gain(D, R, x); if (!r.placed && x.kind === 'attack') settleIn(D, R, x); }
function road(D, R, o) {
  const all = nextNodes(R), like = o.kinds && all.find((n) => o.kinds.includes(n.kind)); if (like) return like; if (o.luck) return all[Math.floor(rand(R) * all.length)]; const h = health(D, R);
  const v = (n) => ({ fight: 5, elite: h > 0.6 ? 8 : 1, shop: R.gold >= 70 ? 7 : R.gold > 50 ? 5 : 2, chest: 7.5, event: 5, camp: h < 0.7 ? 8 : 5, join: 5, boss: 5 })[n.kind] + 2 * rand(R); return all.map((n) => [v(n), n]).sort((a, b) => b[0] - a[0])[0][1];
}
export function playRun(D, hero, seed, skill, o = {}) {
  o = { skill, ...o }; const R = newRun(D, hero, seed, o.road); R.rng = (R.rng ^ (seed * 977)) | 0; const out = { won: false, acts: 0, fights: [], R, stops: 0, nodes: [] }; if (o.give) { { const [t, x] = o.give.includes(':') ? o.give.split(':') : [D.relics[o.give] ? 'relic' : 'attack', o.give]; gain(D, R, { kind: t, id: x, hero }); } }
  const battle = (n) => { const s = startFight(D, R), t = tallyNew(), before = health(D, R), sp = specOf(D, R); play(D, s, skill, o.pick || sensible, t); out.fights.push({ act: R.act, y: n.y, kind: sp.kind, foes: sp.foes, over: s.over, t, before, after: s.units.filter((u) => u.side === 'hero').reduce((a, u) => a + u.hp / u.max, 0) / R.party.length }); return s; };
  const after = (r) => { if (r.offer) get(D, R, best(D, R, r.offer, o)); };
  for (;;) {
    if (o.until && R.act * 100 + nextNodes(R)[0].y >= o.until) { if (R.stop) R.stop.done = true; return out; }
    const n = road(D, R, o), st = arrive(D, R, n.id); out.nodes.push(n.kind);
    if (['fight', 'elite', 'boss'].includes(n.kind)) {
      const s = battle(n); if (s.over !== 'win') return out; wonFight(D, R, s); if (st.relicOffer) get(D, R, best(D, R, st.relicOffer, o)); if (D.slow) { if (st.offer) get(D, R, best(D, R, st.offer, o)); if (st.both) practise(D, R); } else if (n.kind === 'fight') { const b = best(D, R, st.offer, o), few = b && heroOf(R, b.hero).own.length < slotsOf(D, R) + 1; if (b && (o.luck ? rand(R) < 0.5 : o.prefer === 'rank' ? false : o.prefer === 'attack' || few)) get(D, R, b); else practise(D, R); if (b && st.both) practise(D, R); } else if (st.offer) get(D, R, best(D, R, st.offer, o));
      if (n.kind === 'boss') { out.acts++; if (R.act === D.acts.length - 1 || o.acts === out.acts) { out.won = true; return out; } nextAct(D, R); } continue;
    }
    out.stops++;
    if (n.kind === 'chest') get(D, R, best(D, R, st.offer, o));
    if (n.kind === 'join') { const id = o.friends?.find((h) => st.heroes.includes(h)) || st.heroes[Math.floor(rand(R) * st.heroes.length)]; join(D, R, id); }
    if (n.kind === 'camp') { if (health(D, R) < 0.62 && !o.train) healAll(D, R, D.rest); else { const p = R.party[Math.floor(rand(R) * R.party.length)], a = p.slots.filter((x) => x && rankIn(D, R, p, x) < D.rank.max); if (a.length) trainUp(R, p.id, a[Math.floor(rand(R) * a.length)], 1 + sumOf(D, R).train); } }
    if (n.kind === 'event') {
      const E = D.events[st.event], c = E.choices.filter((x) => canPay(R, x) && !(D.slow && hollow(D, R, x))), h = health(D, R), w = (x) => { const e = x[2], f = (e.luck ? e.luck[0] : e); return (f.hp > 0 ? (h < 0.6 ? 6 : 1) : (f.hp || 0) * (h < 0.45 ? 30 : 6)) + (f.attack || f.mix ? 5 : 0) + (f.relic ? 5 : 0) + (f.risk ? (skill.land >= 1 ? 3 : 0) : 0) + (f.rank || f.rank2 ? 3 : 0) + (f.boon ? 3.5 : 0) + (f.master ? 5 : 0) + (f.gold || 0) / 18 + (f.max || 0) * 40 + (e.supply || 0) * 1.5 + (e.swap ? 4 : 0) + (e.trial ? 4 * skill.land ** 3 : 0) + (e.fight ? (h > 0.65 ? 5 : -3) : 0) + rand(R); };
      const pickd = o.luck ? c[Math.floor(rand(R) * c.length)] : c.map((x) => [w(x), x]).sort((a, b) => b[0] - a[0])[0][1], r = choose(D, R, pickd); after(r);
      if (r.trial) after(apply(D, R, rand(R) < skill.land ** 4 ? r.trial.win : r.trial.lose)); if (r.fight) { st.fight = r.fight; const s = battle(n); if (s.over !== 'win') return out; wonFight(D, R, s); st.fight = null; after(apply(D, R, r.fight.win)); }
    }
    if (n.kind === 'shop') for (let i = 0; i < 6; i++) { const can = st.goods.map((g, k) => [g, k]).filter(([g]) => !g.sold && g.price <= R.gold); if (!can.length) break; const heal = can.find(([g]) => g.kind === 'heal'); let g = heal && health(D, R) < 0.55 ? heal : null; if (!g) { const b = best(D, R, can.map(([x]) => x).filter((x) => x.kind !== 'heal' && x.kind !== 'lesson' && (x.kind !== 'supply' || R.supplies.length < pouchOf(D, R))), o); g = can.find(([x]) => x === b); } if (!g) break; const [x, k] = g; const r = buy(D, R, k); if (r && !r.placed && x.kind === 'attack') settleIn(D, R, x); if (!r) break; }
    if (n.kind === 'shop') { const k = st.goods.findIndex((g) => g.kind === 'lesson'); while (!st.goods[k].sold && R.gold >= st.goods[k].price && buy(D, R, k)) practise(D, R); }
  }
}
export { node, specOf };
