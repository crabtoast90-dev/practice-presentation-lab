// Plays a side: the two rivals, and the automatic players of the balance tests. One plan at a time, thought over a few times a year.
import { BUILD, BUILDS, KINDS, PRICE, RINGS, TIME } from './data.js';
import { byId } from './worlds.js';
import { copy, flow, planet, read, trial, wall } from './core.js';
import * as R from './game.js';

const NAMES = Object.keys(BUILD);
// style: { build, war, early, spice }. war: how much strength counts; mix: true takes whatever is best.
export function makeBrain(side, style) { return { side, next: .3 + side * .13, st: { war: .6, mix: false, kin: 1.4, dare: .12, still: null, ...style } }; }
const want = (G, st) => { const k = G.t / TIME.years; return { s: Math.max(.25, 1.8 - 1.8 * k), p: .75 + .9 * k, might: 1.05 * st.war * (1 + k), grow: 50 * (1 - k) }; };
export function value(sys, w) { const f = flow(sys); return f.s * w.s + f.p * w.p + f.might * w.might + f.grow * w.grow; }
const liking = (st, id) => (!st.build || st.mix ? 1 : byId[id].kinds.some((k) => BUILDS[st.build].kinds.includes(k)) ? st.kin : 1 / st.kin);
export function sort(sys, w) { // the best ring order found by swapping
  let rings = sys.rings.slice(), v = value({ side: 0, dirty: true, rings }, w); for (let go = true, n = 0; go && n < 5; n++) { go = false; for (let i = 0; i < 5; i++) for (let j = i + 1; j < 6; j++) { if (!rings[i] && !rings[j]) continue; const t = rings.slice(); [t[i], t[j]] = [t[j], t[i]]; const q = value({ side: 0, dirty: true, rings: t }, w); if (q > v * 1.001) { v = q; rings = t; go = true; } } } sys.dirty = true; return { rings, v };
}
export function bestRich(sys, w) { const base = value(sys, w); let best = null; for (const { p, r } of read(sys).L) if (p.b.length === 3 && !p.dark && !p.w) { p.rich++; sys.dirty = true; const v = value(sys, w) - base; p.rich--; sys.dirty = true; if (!best || v > best.v) best = { r, v }; } read(sys); return best; }
export function bestBuild(sys, w, supply, likes = []) { const base = value(sys, w); let best = null; for (const { p, r } of read(sys).L) if (p.b.length < 3 && !p.dark && !p.w) for (const b of NAMES) { const c = R.buildPrice(p.b.length, sys); p.b.push(b); sys.dirty = true; let v = value(sys, w) - base; if (p.b.length < 3 && p.b.every((x) => x === b)) v *= 1.12; p.b.pop(); sys.dirty = true; if (likes.includes(b)) v *= 1.12; const q = v / Math.pow(c, .7); if (!best || q > best.q) best = { r, b, c, v, q }; } read(sys); return best; }
export function gainOf(sys, id, w, st, room, wild = 0) { if (id === 'cynosure') wild = 0; // what taking a world would add, and which planet would be left behind for it
  const base = value(sys, w), full = !room; let best = null; const spots = full ? read(sys).L.filter((x) => !x.p.dark).map((x) => x.r) : [null];
  for (const drop of spots) { const c = { side: 0, dirty: true, rings: sys.rings.slice() }; const p = planet(id); p.hp = 1; p.wild = wild; if (drop != null) { p.b = [...R.moved(c.rings[drop]), ...p.b].slice(0, 3); p.moon = c.rings[drop].moon; p.rich = c.rings[drop].rich; p.grown = c.rings[drop].grown; c.rings[drop] = null; } const e = [0, 1, 2, 3, 4, 5].filter((r) => !c.rings[r]); let top = -1e9, at = e[0]; for (const r of e) { c.rings[r] = p; c.dirty = true; const v = value(c, w); if (v > top) { top = v; at = r; } c.rings[r] = null; } const v = top - base; if (!best || v > best.v) best = { v, drop, at }; }
  sys.dirty = true; read(sys); if (!best) return { v: 0, drop: null, at: 0 }; best.v *= liking(st, id); return best;
}
export function think(G, B) {
  if (G.over || G.t < B.next) return; B.next = G.t + .32; const i = B.side, s = G.sys[i], st = B.st, w = want(G, st); if (s.fight) { const f = s.fight; if (f.t > 1 && !s.foe.raider) { const r = trial(s, s.foe, { dt: .08 }); if (r.margin < -.45 && G.rnd() < .25) R.leave(G, i); } return; }
  const likes = st.build ? BUILDS[st.build].likes : [];
  // Probes go to the nearest unknown worlds; its own taste first.
  for (const p of s.probes) if (p.at != null && !p.path.length) { let best = null; for (const n of G.nodes) if (n.world && n.taken < 0 && n.seen[i] && !n.known[i] && !n.found?.[i] && (!n.heart || G.heart) && !s.probes.some((q) => q.to === n.id)) { const y = R.probeYears(G, p, n.id), v = y / (byId[n.world].kinds.some((k) => st.build && BUILDS[st.build].kinds.includes(k)) ? 1.6 : 1); if (!best || v < best.v) best = { v, n }; } if (best) R.sendProbe(G, i, p.n, best.n.id); }
  for (const n of G.nodes) if (n.found?.[i] && !n.known[i]) n.known[i] = true;
  for (const m of s.moons.slice()) { let best = null; const base = value(s, w); for (const { p, r } of read(s).L) { const old = p.moon; if (old) continue; p.moon = m; s.dirty = true; const v = value(s, w) - base; p.moon = null; s.dirty = true; if (!best || v > best.v) best = { v, r }; } if (best) R.setMoon(G, i, best.r, m); else break; }
  if (G.t > (B.sorted ?? 0)) { B.sorted = G.t + 4; if (st.still) st.still(s, w); else { const o = sort(s, w); R.order(G, i, o.rings); } }
  // Here is something worth taking?
  const n = s.at != null ? G.nodes[s.at] : null, takeable = n?.world && n.taken < 0 && n.known[i] && !R.guarded(G, n.id) && (!n.heart || G.heart) && !(n.hold?.[i] > G.t); let saving = 0;
  if (takeable) { const g = gainOf(s, n.world, w, st, R.free(s), R.wild(G)), c = R.priceOf(n.world, s); if (g.v > (g.drop != null ? base(s, w) * .03 : 0)) { if (s.supply >= c) { if (R.capture(G, i, g.at, g.drop)) { B.sorted = 0; B.goal = null; } } else if ((c - s.supply) / Math.max(1, flow(s).s) < 6) { saving = c; B.goal = { id: n.id, wait: true }; } else B.goal = null; } else if (B.goal?.id === n.id) B.goal = null; }
  const goal = B.goal && !B.goal.wait && G.nodes[B.goal.id]; if (goal?.world && goal.known[i] && goal.taken < 0) saving = Math.max(saving, R.free(s) ? R.priceOf(goal.world, s) : 0);
  if (!s.fight && s.supply >= R.richPrice(s) * 1.05 && !read(s).L.some(({ p }) => p.b.length < 3 && !p.dark && R.buildPrice(p.b.length, s) < R.richPrice(s) * 1.3) && !(saving > s.supply - R.richPrice(s))) { const x = bestRich(s, w); if (x) R.enrich(G, i, x.r); }
  const b = bestBuild(s, w, s.supply, likes); if (b && s.supply - b.c >= (saving && !B.goal?.wait ? Math.max(0, saving - flow(s).s * (R.years(G, s, B.goal.id) ?? 0)) : B.goal?.wait ? saving : 0)) R.build(G, i, b.r, b.b);
  if (B.goal?.wait && n?.id === B.goal.id) return;
  if (s.path.length || s.leg) { if (s.hunt == null && B.goal && (G.nodes[B.goal.id].taken >= 0 || G.nodes[B.goal.id].done)) B.goal = null; else if (s.hunt == null && G.rnd() > .15) return; if (s.hunt != null && G.t < (B.huntTill ?? 0)) return; }
  // Where next?
  const hurt = read(s).L.reduce((a, x) => a + x.p.hp, 0) / Math.max(1, read(s).L.reduce((a, x) => a + wall(x), 0)), f = flow(s), opts = []; if (hurt < .6 && G.t < TIME.years - 3) return void (s.path.length || R.send(G, i, null));
  for (const x of G.nodes) if (x.seen[i] && x.id !== s.at) { let v = 0, y = null; if (x.world && x.taken < 0 && (!x.heart || G.heart)) { y = R.years(G, s, x.id); if (y == null) continue; if (x.known[i]) { const g = gainOf(s, x.world, w, st, R.free(s), R.wild(G)); if (g.v <= base(s, w) * (g.drop != null ? .04 : .01)) continue; const c = R.priceOf(x.world, s), wait = Math.max(0, (c - s.supply) / Math.max(1, f.s)); v = g.v * Math.min(1, (TIME.years - G.t - y) / 12) * 9 / (4 + Math.max(y, wait)); } else v = base(s, w) * .22 * (R.free(s) ? 2 : 1) / (1.5 + y); if ((x.guardK && !x.done) || x.heart) { if (!beats(G, s, x, st)) continue; } }
    else if ((x.type === 'moon' || x.type === 'wreck') && !x.done) { y = R.years(G, s, x.id); if (y == null || y > 9) continue; v = (x.type === 'moon' ? base(s, w) * .1 * (read(s).L.some((q) => !q.p.moon) ? 1 : 0) : x.gift * .35) * 3 / (1.5 + y); } else if (x.type === 'camp' && !x.done && G.t > 6) { y = R.years(G, s, x.id); if (y == null || y > 7 || hurt < .85 || !beats(G, s, x, st)) continue; v = (14 + G.t * .25) * st.war / (2 + y); } else if (x.type === 'empty' || x.type === 'beacon' || x.done) { y = R.years(G, s, x.id); if (y == null || x.to.every((q) => G.nodes[q].seen[i])) continue; v = .5 / (1 + y); } if (v > 0) opts.push({ x, v: v * (.9 + G.rnd() * .2), y }); }
  // Or a fight
  if (G.t > 14 && hurt > .85 && s.truce <= 0) for (const o of G.sys) if (o !== s && o.truce <= 0 && !o.fight) { const d = R.between(s, o); if (d > 75) continue; const m = trial(s, o, { dt: .08 }).margin; const lead = Math.max(...G.sys.map((q) => q.score)); if (m > (o.score === lead ? st.dare - .1 : st.dare)) { const y = d / 9; opts.push({ hunt: o.side, v: (o.score * .12 * w.p / 3 + 12 + base(s, w) * .25) * (.6 + m) * st.war * (o.score === lead ? 1.5 : 1) / (1 + y * .5), y }); } }
  if (!opts.length) return; const o = opts.sort((a, b) => b.v - a.v)[0]; if (o.hunt != null) { if (R.hunt(G, i, o.hunt)) { B.huntTill = G.t + 9; B.goal = null; } } else { B.goal = { id: o.x.id }; R.send(G, i, o.x.id); }
}
const base = (s, w) => value(s, w);
function beats(G, s, x, st) { let r = G.raiders.find((q) => q.guard === x.id), made = false; if (!r) { r = R.raider(G, x.id, x.guardK ?? .85, x.id, (x.guardK ?? 0) > 1 ? 1 : 0, s); made = true; } const m = trial(s, r, { dt: .08 }).margin; if (made) G.raiders.splice(G.raiders.indexOf(r), 1); return m > .12; }
export { KINDS, PRICE, RINGS, copy };
