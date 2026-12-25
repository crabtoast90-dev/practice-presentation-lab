// Automatic pairs: two players, each with their own skill, walking the maps. Used by npm run coop-sim, and the computer partner thinks with the same choices.
import { actor, alive, attackOf, endAttack, foeStart, landPress, missPress, pay, rand, unit, useSupply, windowOf, costOf } from '../roguelike/sim.js';
import { apply, buy, canPay, choose, heroOf, hollow, maxOf, nextAct, nextNodes, node, pouchOf, rankIn, startFight, sumOf, trainUp } from '../roguelike/run.js';
import { SKILL, best, pressMs, sensible, wantSupply } from '../roguelike/players.js';
import { asTodo, duoArrive, duoBlow, duoEnd, duoWon, landed, lend, newDuo, ownRanks, restOne, take } from './rules.js';
export { SKILL };
const word = (D, s, ms, w) => (ms === null ? null : Math.abs(ms) <= D.press.perfectMs * w * s.R.sharp ? 'perfect' : 'good');
export function duoHero(D, s, uid, id, target, me, mate, t) {
  const u = unit(s, uid), a = attackOf(D, u, id), n = a.at.length, fin = id === 'finisher', other = s.units.find((x) => x.side === 'hero' && x !== u); let full = true, done = 0, last = false; pay(D, s, uid, id, target); if (a.heal) s.atk.mended = 0;
  for (let k = 0; k < n; k++) { const w = windowOf(D, s, a.at, k, a.hold); let v = word(D, s, pressMs(s, me.land, w, me.sharp), w); last = false; if (!v && missPress(D, s, uid)) v = 'good'; if (v) { done++; last = true; const out = landPress(D, s, uid, id, target, k, v); if (a.heal) s.atk.mended += Math.max(0, ...out.map((o) => o.heal || 0)); } else { full = false; if (!fin) break; } }
  if (last && other) { const w = windowOf(D, s, a.at, n - 1), v = word(D, s, pressMs(s, mate.land, w, mate.sharp), w); if (t) { t.shared++; t.helped += !!v; } if (v) { const r = lend(D, s, other.uid, v); if (t) t.lent += r.hits.reduce((x, h) => x + h.dmg, 0); } }
  if (t) { t.dealt += s.atk.sum; t.turns++; t.full += full; t.by[u.id] = (t.by[u.id] || 0) + s.atk.sum; } return endAttack(D, s, uid, id, target, full, done);
}
export function duoFoe(D, s, uid, skill, t) {
  const x = foeStart(D, s, uid); if (!x.plan) return; const p = x.plan, at = p.at || [0], n = {}; let v = {}; const heroes = s.units.filter((u) => u.side === 'hero');
  if (p.dmg) { for (let k = 0; k < p.blows; k++) { const w = windowOf(D, s, at, k), ms = Object.fromEntries(heroes.map((h) => [h.uid, pressMs(s, skill[h.id].guard, w, skill[h.id].sharp)])), r = duoBlow(D, s, uid, p, k, ms, w); v = r.by; for (const [h, q] of Object.entries(v)) if (q === 'perfect') n[h] = (n[h] || 0) + 1; if (s.over || (!p.all && !(unit(s, p.target).hp > 0))) break; } if (t) t.foeTurns++; }
  if (s.over) return; const L = Object.entries(n).filter(([h]) => unit(s, h).hp > 0).map(([h, c]) => [h, c]);
  if (p.dmg && !p.all && landed(v[p.target]) && unit(s, p.target).hp > 0) { const o = heroes.find((h) => h.uid !== p.target), w = windowOf(D, s, at, p.blows - 1), q = o && word(D, s, pressMs(s, skill[o.id].guard, w, skill[o.id].sharp), w); if (q) L.push([o.uid, D.duo.strike[q], D.duo.strikeBy]); } duoEnd(D, s, uid, p, L);
}
export const tally = () => ({ turns: 0, foeTurns: 0, full: 0, shared: 0, helped: 0, lent: 0, dealt: 0, spent: 0, could: 0, by: {} });
export function duoPlay(D, s, skill, t = null, max = 500) {
  const hard = s.finishers || s.units.some((u) => D.foes[u.id]?.big);
  for (let i = 0; i < max && !s.over; i++) { const u = actor(s); if (u.side === 'foe') { duoFoe(D, s, u.uid, skill, t); continue; } for (let k = 0; k < 3 && !s.over; k++) { const w = s.supplies.length ? wantSupply(D, s, u, hard) : -1; if (w < 0) break; useSupply(D, s, u.uid, w); } if (s.over) break; const [id, q] = sensible(D, s, u, skill[u.id]); if (t && !D.heroes[u.id].blood) { t.could++; t.spent += costOf(D, id, u) > 0; } const other = s.units.find((x) => x.side === 'hero' && x !== u); duoHero(D, s, u.uid, id, q, skill[u.id], skill[other.id], t); }
  if (!s.over) s.over = 'loss'; return s;
}
// ---- choices between fights, for one hero of the pair. Also what the computer partner answers with
const health = (D, R, h) => { const p = heroOf(R, h); return p.hp / maxOf(D, R, h); }, low = (D, R) => R.party.reduce((a, p) => a + health(D, R, p.id), 0) / R.party.length;
export const likes = (D, R, list) => (list.length ? list.indexOf(best(D, R, list, {})) : -1);
export function road(D, R) { const h = low(D, R), v = (n) => ({ fight: n.teach ? 7 : 5, elite: h > 0.6 ? 8 : 1, shop: R.gold >= 70 ? 7 : 3, chest: 7.5, event: 5, camp: h < 0.7 ? 8 : 5, boss: 5 })[n.kind] + 2 * rand(R); return nextNodes(R).map((n) => [v(n), n]).sort((a, b) => b[0] - a[0])[0][1]; }
export function eventPick(D, R, land = 0.88) { const E = D.events[R.stop.event], h = low(D, R), ok = E.choices.filter((x) => canPay(R, x) && !hollow(D, R, x)); const w = (x) => { const e = x[2], f = e.luck ? e.luck[0] : e; return (f.hp > 0 ? (h < 0.6 ? 6 : 1) : (f.hp || 0) * (h < 0.45 ? 30 : 6)) + (f.attack || f.mix ? 5 : 0) + (f.relic ? 5 : 0) + (f.rank || f.rank2 ? 3 : 0) + (f.boon ? 3.5 : 0) + (f.master ? 5 : 0) + (f.gold || 0) / 18 + (f.max || 0) * 40 + (e.supply || 0) * 1.5 + (e.swap ? 4 : 0) + (e.trial ? 4 * land ** 3 : 0) + (e.fight ? (h > 0.65 ? 5 : -3) : 0); }; return E.choices.indexOf(ok.map((x) => [w(x), x]).sort((a, b) => b[0] - a[0])[0][1]); }
export function campPick(D, R, h) { const p = heroOf(R, h), a = p.slots.filter((x) => x && rankIn(D, R, p, x) < D.rank.max); return health(D, R, h) < 0.62 || !a.length ? 'rest' : a[Math.floor(rand(R) * a.length)]; }
export function shopPick(D, R) { const can = R.stop.goods.map((g, i) => [g, i]).filter(([g]) => !g.sold && g.price <= R.gold && !(g.kind === 'supply' && R.supplies.length >= pouchOf(D, R))); const heal = can.find(([g]) => g.kind === 'heal'); if (heal && low(D, R) < 0.55) return heal[1]; const l = can.filter(([g]) => g.kind !== 'heal' && g.kind !== 'lesson'); if (l.length) return l[likes(D, R, l.map(([g]) => g))]?.[1] ?? -1; return can.find(([g]) => g.kind === 'lesson')?.[1] ?? -1; }
export function duoRun(D, heroes, seed, skills, o = {}) {
  const R = newDuo(D, heroes, seed, o.road), skill = Object.fromEntries(heroes.map((h, i) => [h, skills[i]])), out = { won: false, acts: 0, fights: [], R, got: { attack: [0, 0, 0], relic: [0, 0, 0], rank: [0, 0, 0] }, stops: 0, t: tally() }; R.rng = (R.rng ^ (seed * 977)) | 0;
  const get = (x) => { if (!x) return; take(D, R, x); if (out.got[x.kind]) out.got[x.kind][R.act]++; }, settle = (L) => { for (const t of L) if (t.vote) get(t.vote[likes(D, R, t.vote)]); else for (const p of R.party) get(t.own[p.id][likes(D, R, t.own[p.id])]); };
  const battle = (n) => { const s = startFight(D, R), t = tally(), was = low(D, R); duoPlay(D, s, skill, t); out.fights.push({ act: R.act, y: n.y, kind: n.kind, over: s.over, turns: t.turns, foeTurns: t.foeTurns, before: was, after: s.units.filter((u) => u.side === 'hero').reduce((a, u) => a + u.hp / u.max, 0) / 2 }); for (const k of ['turns', 'foeTurns', 'full', 'shared', 'helped', 'lent', 'dealt', 'could', 'spent']) out.t[k] += t[k]; for (const [k, v] of Object.entries(t.by)) out.t.by[k] = (out.t.by[k] || 0) + v; return s.over === 'win' ? s : null; };
  for (;;) {
    if (o.until !== undefined && R.act * 100 + nextNodes(R)[0].y >= o.until) { if (R.stop) R.stop.done = true; return out; }
    const like = o.kinds && nextNodes(R).find((n) => o.kinds.includes(n.kind)), n = like || road(D, R), st = duoArrive(D, R, n.id); out.stops++;
    if (['fight', 'elite', 'boss'].includes(n.kind)) { const s = battle(n); if (!s) return out; duoWon(D, R, s); settle(st.todo); if (n.kind === 'boss') { out.acts++; if (R.act === D.acts.length - 1) { out.won = true; return out; } nextAct(D, R); } continue; }
    if (n.kind === 'chest') settle(st.todo);
    if (n.kind === 'camp') for (const h of heroes) { const v = campPick(D, R, h); if (v === 'rest') restOne(D, R, h); else { trainUp(R, h, v, 1 + sumOf(D, R).train); out.got.rank[R.act]++; } }
    if (n.kind === 'shop') for (let i = 0; i < 9; i++) { const k = shopPick(D, R); if (k < 0) break; const g = st.goods[k]; if (!buy(D, R, k)) break; if (g.kind === 'lesson') { const x = ownRanks(D, R, g.hero, 1)[0]; get(x); } else if (out.got[g.kind]) out.got[g.kind][R.act]++; }
    if (n.kind === 'event') { const land = (skills[0].land + skills[1].land) / 2, r = choose(D, R, D.events[st.event].choices[eventPick(D, R, land)]); settle(asTodo(D, R, r.offer)); if (r.trial) { const won = heroes.some((h) => rand(R) < skill[h].land ** 4); settle(asTodo(D, R, apply(D, R, won ? r.trial.win : r.trial.lose).offer)); } if (r.fight) { st.fight = r.fight; const s = battle(n); if (!s) return out; duoWon(D, R, s); st.fight = null; settle(asTodo(D, R, apply(D, R, r.fight.win).offer)); } }
  }
}
