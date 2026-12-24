// How a computer side decides. It plays by the player's rules and knows only what it may know: signals like everyone, a world's worth once one of its own ships has seen it, and any system it can look at, as you can.
// Each turn: survey, capture, build, set its rings, then choose one goal for its system and one for each probe. It commits: what S.plan says is what it does when the turn ends.
import { GAME as G, RIVAL, byId } from './data.js';
import * as R from './rules.js';

const POWER = { common: 1, rare: 2, legendary: 3.2 }, clamp = (x, a, b) => Math.max(a, Math.min(b, x));
// What Supply is still worth, in Prosperity, this late in the game.
const purse = (left) => clamp(.25 + left * .05, .25, 1.05);
// What a world would be worth to side i from now on, in Prosperity.
export function worth(S, i, id, o = {}) {
  const w = byId[id], f = w.fx, left = G.turns - S.turn + 1, me = S.sides[i], su = purse(left), lit = me.list, count = (k) => lit.filter((p) => byId[p.id].family === k).length; let v;
  const lap = 2.4; if (w.job === 'prosper') v = (w.n + 1.3) * lap * left; else if (w.job === 'supply') v = (w.n + 1.3) * lap * left * su * .95;
  else { const need = { red: 1.25, blue: .95, green: .8 }[w.family] * Math.pow(.72, count(w.family)); v = POWER[w.rarity] * need * left * 5.4 * (o.war ?? 1); }
  v += left * 1.4; v += (f.p ?? 0) + (f.s ?? 0) * su + (f.built ? 9 : 0) + (f.tough ? left * .4 : 0) + (f.quick ? 3 : 0); if (f.speed) v += left * 2.2 * (f.speed - 1); if (f.feed) v += left * 3; if (f.loot) v += left * .8;
  return v * (o.taste && w.signal === o.taste ? o.love ?? 1 : 1) * (o.rare ? { common: 1, rare: 5, legendary: 9 }[w.rarity] : 1);
}
// What one planet already held is worth keeping: its world, its rings of buildings.
const keep = (S, i, p, o) => worth(S, i, p.id, o) - (byId[p.id].fx.p ?? 0) + R.up(p) * (G.turns - S.turn + 1) * 1.6;

const swap = (l, a, b) => { const m = [...l]; [m[a], m[b]] = [m[b], m[a]]; return m; };
// The best order of rings for a purpose, found by trying every swap until none helps.
export function bestOrder(list, score) { let best = list, top = score(list); for (let go = true, n = 0; go && n < 5; n++) { go = false; for (let a = 0; a < list.length; a++) for (let b = a + 1; b < list.length; b++) { const m = swap(best, a, b), v = score(m); if (v > top + 1e-9) { best = m; top = v; go = true; } } } return best; }
export const margin = (a, b) => { const f = R.simulate({ list: a }, { list: b }, { lean: true }); return (f.left[0] - f.left[1]) + (f.knocked ? (f.winner ? -.3 : .3) : 0); };
export const earning = (S, i, su) => (list) => { const g = R.income(S, i, list); return g.p + g.s * su; };

// The Vanth's own habit, simple enough to read: money inside, then weapons, a shield just behind the front, and the toughest fighter in front (a cannon if it has one). It does not look at your system to set its rings.
export function habit(list) { const hull = (p) => p.b.reduce((n, b) => n + (b && !b.ruin ? R.hullOf(p, b.k) : 0), 0), l = [...list], f = (p) => byId[p.id].family, war = l.filter((p) => f(p) !== 'gold' && !p.dark); const front = war.sort((a, b) => (byId[b.id].job === 'cannon' ? 8 : 0) + hull(b) - (f(b) === 'blue' ? 6 : 0) - ((byId[a.id].job === 'cannon' ? 8 : 0) + hull(a) - (f(a) === 'blue' ? 6 : 0)))[0]; const rank = (p) => (p === front ? 9 : p.dark ? -1 : { gold: 1, red: 2, green: 3, blue: 4 }[f(p)]); return l.sort((a, b) => rank(a) - rank(b) || R.up(b) - R.up(a)); }

// o: taste, love, like, dare, war, econ (0 all military .. 1 all economy), rings ('none' | 'smart' | 'earn' | 'habit'), rare (always the rarest), timid (never attacks), rnd, fickle
export function think(o = {}) {
  o = { like: RIVAL.taste, love: 1, dare: RIVAL.dare, war: RIVAL.war, econ: null, rings: 'smart', ...o };
  const o0 = o;
  return (S, i) => {
    const me = S.sides[i], foe = S.sides[1 - i], t = o.taste === 'state' ? S.taste : o.taste, left = G.turns - S.turn + 1, su = purse(left), v = R.speed(S, i), wv = (id) => worth(S, i, id, { ...o, taste: t }); let plan = null;
    // For a while after a lost fight it arms, and keeps away from the winner.
    const hurt = me.lostAt && S.turn - me.lostAt <= 6; if (hurt) o = { ...o0, war: o0.war * 1.35 }; else o = o0;
    for (const id of [me.at, ...me.probes.map((p) => p.at)]) if (id) R.survey(S, i, id);
    // Capture what it came for, giving up its least useful world if there is no room.
    const weakest = () => [...me.list].filter((p) => !byId[p.id].home && byId[p.id].home !== 0 || me.list.length > 4).sort((a, b) => keep(S, i, a, { ...o, taste: t }) - keep(S, i, b, { ...o, taste: t }))[0] ?? me.list[0];
    const gain = (id) => (R.full(S, i) ? wv(id) - keep(S, i, weakest(), { ...o, taste: t }) - 4 + (R.refund(weakest())) * su : wv(id)) - R.price(id) * su * .8;
    if (me.at && R.world(S, me.at)?.seen[i] && gain(me.at) > 0) R.capture(S, i, me.at, R.full(S, i) ? weakest().id : undefined);
    // Buildings: money first while there is time for it to pay back, arms when the other side would win a fight.
    const canMeet = !S.truce && R.dist(me, foe) < (R.speed(S, 0) + R.speed(S, 1)) * 1.6 + G.reach, m0 = margin(me.list, foe.list), saving = me.at && R.world(S, me.at) && R.world(S, me.at).seen[i] && R.world(S, me.at).taken < 0 && gain(me.at) > 0 ? R.price(me.at) : me.want && left > 6 ? R.price(me.want) * .75 : 0;
    for (let k = 0; k < 12; k++) {
      const list = me.list.flatMap((p) => { const c = R.canBuild(S, i, p.id) && R.buildPrice(p, R.openSlot(p)); if (!c || me.supply - c < saving && !(m0 < -.1 && canMeet)) return []; const w = byId[p.id], ring = me.list.indexOf(p), laps = G.laps[ring], gold = w.family === 'gold';
        const e = gold ? laps * (w.job === 'supply' ? su : 1) : G.econ.flat * su, a = (gold ? .5 : POWER[w.rarity] * .9 + laps * .35) * (m0 < 0 ? 1.5 : .9) * o.war, pick = o.econ === null ? (e >= a ? 'econ' : 'army') : o.econ === 1 ? 'econ' : o.econ === 0 ? 'army' : o.rnd() < o.econ ? 'econ' : 'army', b = pick === 'econ' ? e : a; return [{ p, pick, v: (b + G.pride) * left / c }]; }).sort((x, y) => y.v - x.v)[0];
      if (!list || list.v < .9 * Math.min(1, su)) break; R.build(S, i, list.p.id, list.pick);
    }
    // Rings: for the fight if one can happen, otherwise for income.
    if (o.rings === 'habit') R.arrange(S, i, habit(me.list).map((p) => p.id)); else if (o.rings !== 'none' && me.list.length > 1) { const fight = o.rings === 'smart' && canMeet, earn = earning(S, i, su), order = bestOrder(me.list, fight ? (l) => margin(l, foe.list) * 60 + earn(l) * .4 : (l) => earn(l) + (byId[l.at(-1).id].family === 'gold' ? 0 : .1)); R.arrange(S, i, order.map((p) => p.id)); }
    // One goal for the system: a world, or the other system.
    const m = margin(me.list, foe.list), power = clamp(m, -1, 1), reachable = (w) => R.turnsTo(me, w, v), goals = [];
    for (const w of S.worlds) { if (w.taken >= 0) continue; const d = reachable(w); if (d >= left) continue; const known = w.seen[i], c = R.price(w.id), wait = known ? Math.max(0, Math.ceil((c - me.supply) / Math.max(3, R.income(S, i).s)) - d) : 0; let g = known ? gain(w.id) : 26 * left / G.turns * (R.full(S, i) ? .35 : 1) * (byId[w.id].signal === t ? o.like : 1) * (w.x > 40 && w.x < 80 ? 1.25 : 1) - 4; if (g <= 0 || wait > 5) continue; if (o.rare && known) g += 200 * (POWER[byId[w.id].rarity] - 1);
      const close = Math.max(0, 1 - R.dist(w, foe) / 26); if (!S.truce) g *= Math.max(.1, 1 + close * power * (hurt ? 1.3 : .6)); if (foe.at === w.id && power < 0) g *= .4; goals.push({ k: 'world', id: w.id, d, wait, v: g / (d + wait + 1.2) * (known ? 1 : .7) * (me.want === w.id ? 1.25 : 1) * (1 + (o.rnd ? o.rnd() * (o.fickle ?? 0) : 0)) }); }
    if (!o.timid) { const d = Math.ceil(Math.max(0, R.dist(me, foe) - G.reach) / v), late = Math.max(0, S.truce - 1); if (m > o.dare && d + late < left) { const pot = (G.spoils.win + G.spoils.each * 6) * su + 14; goals.push({ k: 'attack', d, v: pot * (1 + m) * o.war / (Math.max(d, late) + 1.4) * (d > 3 ? .5 : 1) }); } }
    goals.sort((a, b) => b.v - a.v); const g = goals[0]; me.want = null;
    if (g?.k === 'attack') { R.sendSystem(S, i, 'foe'); plan = { k: 'attack', d: Math.max(1, g.d) }; } else if (g) { me.want = g.id; if (me.at === g.id) { me.to = null; plan = { k: 'save', id: g.id, wait: Math.max(1, g.wait) }; } else { R.sendSystem(S, i, g.id); plan = { k: 'go', id: g.id, d: g.d, liked: byId[g.id].signal === t }; } }
    else { me.to = null; const safe = R.dist(me, me.home) > 6 && m < -.1; if (safe) R.sendSystem(S, i, { ...me.home }); plan = { k: safe ? 'home' : 'rest' }; }
    // Probes: the signal they like best for the distance, never two for one.
    for (const p of me.probes) if (p.to && (R.world(S, p.to).taken >= 0 || R.world(S, p.to).seen[i])) p.to = null;
    for (const p of me.probes) { if (p.to) continue; const pv = R.probeSpeed(S, i), busy = [...me.probes.map((q) => q.to), me.to], to = S.worlds.filter((w) => w.taken < 0 && !w.seen[i] && !busy.includes(w.id)).map((w) => { const d = R.turnsTo(p, w, pv); return { w, d, v: (byId[w.id].signal === t ? o.like : 1) * (w.x > 40 && w.x < 80 ? 1.3 : 1) / (d + .7) / (1 + R.dist(me, w) / 60) * (1 + (o.rnd ? o.rnd() * (o.fickle ?? 0) : 0)) }; }).filter((x) => x.d < left).sort((a, b) => b.v - a.v)[0]; if (to) R.sendProbe(S, i, p.n, to.w.id); }
    if (i === 1) S.plan = plan; return plan;
  };
}
export const vanth = () => think({ taste: 'state', love: RIVAL.love, rings: 'habit' });
