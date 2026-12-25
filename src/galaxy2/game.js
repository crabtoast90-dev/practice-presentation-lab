// The rules of the second open galaxy: places, travel, probes, taking worlds, moons, building, technologies, people, fights, raiders, the Heart, the hunt. No picture in here. Years pass in small steps of tick(G); a fight of the first player stops them (G.fight) and is played with fightStep(G, seconds). What the page should show is pushed to G.news.
import { EASE, TIME, PRICE, TRAVEL, FIGHT, RAID, RIVALS, KINDS, MAP, POP, TECH, HULL } from './data.js';
import { byId, HEART, WORLDS } from './worlds.js';
import { copy, square, thicken, fight1, fresh, leftOf, live, live1, might, out, planet, read, ready, trial, worldOf } from './core.js';
import { TECHS, techBy } from './tech.js';
import { makeMap, seeded, ways } from './map.js';

// Three worlds to choose your first from: different elements, different resources.
export function firsts(seed) { const rnd = seeded(seed * 17 + 3), L = WORLDS.filter((w) => w.rarity === 'common').sort(() => rnd() - .5), o = []; for (const w of L) if (!o.some((x) => x.kinds[0] === w.kinds[0] || x.res[0] === w.res[0])) o.push(w); return o.slice(0, 3).map((w) => w.id); }
// builds: what each side sets out to do, { el, res }. auto: every fight is settled at once, for the balance runs.
export function newGame({ seed = 1, builds = null, first = null, fair = false, foes = 'even', auto = false } = {}) {
  const rnd = seeded(seed * 31 + 5), mixUp = (a) => a.map((x) => [rnd(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]), els = mixUp(Object.keys(KINDS)), res = mixUp(['energy', 'food', 'science', 'prestige']), want = [0, 1, 2].map((i) => builds?.[i] ?? { el: els[i], res: res[i] });
  const homes = []; for (let i = 0; i < 3; i++) { if (!i && first) { homes.push(first); continue; } const L = mixUp(WORLDS.filter((w) => w.rarity === 'common' && !homes.includes(w.id) && w.id !== first)), b = want[i]; homes.push((L.find((w) => w.kinds[0] === b.el && w.res[0] === b.res) ?? L.find((w) => w.kinds[0] === b.el) ?? L[0]).id); }
  const map = makeMap(seed, homes);
  const G = { seed, fair, foes, auto, homes, map, nodes: map.nodes, t: 0, news: [], rnd, sys: [], raiders: [], fight: null, raid: RAID.from, over: false, nextRaid: 1, heart: false, rumours: map.rumoured.map((id) => ({ id, clue: 0 })), stats: { fights: [] } };
  G.nodes.forEach((n) => { n.known = [false, false, false]; n.seen = [false, false, false]; n.taken = -1; });
  for (let i = 0; i < 3; i++) { const h = G.nodes[1 + i], w = byId[homes[i]], s = { side: i, name: i ? RIVALS[i - 1].name : 'You', build: want[i], rings: Array(6).fill(null), hub: { pop: 1, food: 0 }, tech: [], offer: null, science: 0, energy: PRICE.start, score: 0, fav: null, dirty: true, year: 0, aged: 0, at: h.id, home: h.id, last: h.id, path: [], leg: null, x: h.x, y: h.y, moons: [], probes: Array.from({ length: TRAVEL.probes }, (_, n) => ({ n, at: h.id, path: [], x: h.x, y: h.y })), truce: 0, hunt: null, gifts: {}, won: 0, lost: 0, ease: 1 };
    s.rings[{ hot: 1, mild: 2, cold: 4 }[w.climate]] = planet(w.id); s.gifts[w.id] = 1; fresh(s); G.sys.push(s); see(G, i, h.id, TRAVEL.see); }
  return G;
}
export const tell = (G, k, o = {}) => G.news.push({ k, t: G.t, ...o });
export const known = (G, i, id) => G.nodes[id].known[i];
export function see(G, i, id, jumps) { let q = [id]; const got = new Set(q); G.nodes[id].seen[i] = true; for (let j = 0; j < jumps; j++) { const next = []; for (const a of q) for (const b of G.nodes[a].to) if (!got.has(b)) { got.add(b); G.nodes[b].seen[i] = true; next.push(b); } q = next; } }
export const near = (G, id, jumps) => { const d = new Map([[id, 0]]), q = [id]; for (const a of q) if (d.get(a) < jumps) for (const b of G.nodes[a].to) if (!d.has(b)) { d.set(b, d.get(a) + 1); q.push(b); } return d; };

// ---- Travel. A thing on the lanes has at (a place) or leg { a, b, d }, and path: the places still to come.
const speedOf = (G, u) => (u.raider ? RAID.speed : TRAVEL.speed * (read(u).T.speed ?? 1) * (read(u).rule.storm ? 1.5 : 1));
export const probeSpeed = () => TRAVEL.probe;
const danger = (G, i) => (id) => { if (i < 0) return false; const n = G.nodes[id]; return (n.type === 'camp' && !n.done && n.seen[i]) || (n.heart && !n.done); };
export function route(G, u, to, i = u.side) { // where it would go and how far: from where it stands, or from either end of the lane it is on
  const shy = danger(G, i), pick = (from) => ways(G.map, from, (id) => id !== to && shy(id)); if (u.at != null) { const w = pick(u.at), p = w.path(to); return p && { path: p.slice(1), d: length(G, p) }; }
  const { a, b, d } = u.leg, L = G.map.lane(a, b), A = pick(a).path(to), B = pick(b).path(to), la = A ? d + length(G, A) : 1e9, lb = B ? L - d + length(G, B) : 1e9; if (la > 1e8 && lb > 1e8) return null; return la < lb ? { path: A, d: la, back: true } : { path: B, d: lb };
}
const length = (G, p) => { let d = 0; for (let i = 1; i < p.length; i++) d += G.map.lane(p[i - 1], p[i]); return d; };
export const detour = (G, u, to) => { const a = route(G, u, to), b = route(G, u, to, -1); return a && b ? (a.d - b.d) / speedOf(G, u) : 0; }; // years lost by going round raiders
export const years = (G, u, to) => { const r = route(G, u, to); return r ? r.d / speedOf(G, u) : null; };
export function send(G, i, to) { const s = G.sys[i]; if (G.fight || G.over) return false; s.hunt = null; return steer(G, s, to); }
function steer(G, s, to) { if (to == null) { s.path = []; return true; } const r = route(G, s, to); if (!r) return false; if (r.back) { const { a, b, d } = s.leg; s.leg = { a: b, b: a, d: G.map.lane(a, b) - d }; r.path = r.path.slice(1); } else if (s.at == null) r.path = r.path.slice(1); s.path = r.path; return true; }
export function hunt(G, i, j) { const s = G.sys[i]; if (G.fight || G.sys[j].truce > 0 || s.truce > 0) return false; if (s.hunt !== j) tell(G, 'hunt', { side: i, on: j }); s.hunt = j; follow(G, s); return true; }
const place = (u) => u.at ?? (u.leg.d > 0 ? u.leg.b : u.leg.a);
function follow(G, s) { const f = G.sys[s.hunt]; if (!f || f.truce > 0 || f.out) { s.hunt = null; return; } if (s.at != null && f.at == null && (s.at === f.leg.a || s.at === f.leg.b)) { steer(G, s, s.at === f.leg.a ? f.leg.b : f.leg.a); return; } steer(G, s, f.at ?? f.leg.b); }
export function sendProbe(G, i, n, to) { const p = G.sys[i].probes[n]; if (G.over) return false; const from = p.at ?? (p.leg.d > G.map.lane(p.leg.a, p.leg.b) / 2 ? p.leg.b : p.leg.a), w = ways(G.map, from).path(to); if (!w) return false; if (p.at != null) p.path = w.slice(1); else if (from === p.leg.b) p.path = w.slice(1); else { p.leg = { a: p.leg.b, b: p.leg.a, d: G.map.lane(p.leg.a, p.leg.b) - p.leg.d }; p.path = w.slice(1); } p.to = to; return true; }
export const probeYears = (G, p, to) => { const from = p.at ?? p.leg.b, w = ways(G.map, from).d[to], x = p.at != null ? 0 : G.map.lane(p.leg.a, p.leg.b) - p.leg.d; return (w + x) / TRAVEL.probe; };
// Moves it; returns the places it reached.
function move(G, u, step) { const got = []; while (step > 0) { if (u.at != null) { if (!u.path.length) break; u.leg = { a: u.at, b: u.path.shift(), d: 0 }; u.last = u.at; u.at = null; } const L = G.map.lane(u.leg.a, u.leg.b), go = Math.min(step, L - u.leg.d); u.leg.d += go; step -= go; if (L - u.leg.d < 1e-6) { u.at = u.leg.b; u.leg = null; got.push(u.at); if (u.raider || u.rings) break; } } if (u.at != null) { u.x = G.nodes[u.at].x; u.y = G.nodes[u.at].y; } else { const a = G.nodes[u.leg.a], b = G.nodes[u.leg.b], k = u.leg.d / G.map.lane(u.leg.a, u.leg.b); u.x = a.x + (b.x - a.x) * k; u.y = a.y + (b.y - a.y) * k; } return got; }

// ---- Worlds
export const wildPop = (G) => 1 + Math.floor(G.t / POP.wild);   // how many people a world nobody took has by now
export const planets = (s) => live(s).length;
export const free = (s) => planets(s) < 6;
export const owned = (s) => live(s).reduce((a, x) => a + 1 + (x.p.b ? 1 : 0) + (x.p.great ? 1 : 0), 0);
const cost = (s, base) => Math.round(base * (s.ease ?? 1) * Math.pow(PRICE.more, Math.max(0, owned(s) - 1)) * (read(s).sets.energy > 1 ? .85 : 1));
export const priceOf = (id, s) => cost(s, PRICE[byId[id].rarity]);
export const buildPrice = (s, great = false) => cost(s, (great ? PRICE.great : PRICE.build) * (1 - (read(s).T.cheap ?? 0)));
export function survey(G, i, id) { const n = G.nodes[id], s = G.sys[i]; if (n.known[i] || !n.world || !(n.found?.[i] || s.at === id || s.probes.some((p) => p.at === id))) return 0; return reveal(G, i, n); }
function reveal(G, i, n) { const s = G.sys[i]; n.known[i] = true; if (!read(s).T.survey) return 0; const v = Math.round(6 + G.t * .5); s.science += v; return v; }
export const canSurvey = (G, i, id) => { const n = G.nodes[id]; return !!n.world && n.taken < 0 && !n.known[i] && (!n.heart || G.heart) && (G.sys[i].at === id || G.sys[i].probes.some((p) => p.at === id) || !!n.found?.[i]); };
export const guarded = (G, id) => { const n = G.nodes[id]; return (!!n.guardK && !n.done) || G.raiders.some((r) => r.guard === id); };
export const takeable = (G, i, id) => { const n = G.nodes[id]; return !!n?.world && n.taken < 0 && n.known[i] && !guarded(G, id) && (!n.heart || G.heart) && !(n.hold?.[i] > G.t); };
// The planet as it would arrive: with the people it has, and with whatever the one it replaces leaves it.
export function arrival(G, s, id, gone = null) { const n = G.nodes.find((x) => x.world === id && x.taken < 0), p = planet(id, { took: G.t, pop: (n?.left ?? (n?.heart ? 6 : wildPop(G))) + (read(s).T.settle ?? 0) }); if (gone) { p.b = gone.b; p.great = gone.great; p.moon = gone.moon; p.pop = Math.max(p.pop, gone.pop); p.food = gone.food; } return p; }
export const shift = (rings, ring) => { const o = [0, 1, 2, 3, 4, 5].filter((r) => !rings[r]).sort((a, b) => Math.abs(a - ring) - Math.abs(b - ring))[0]; rings[o] = rings[ring]; rings[ring] = null; };
// Takes the world where the system stands. ring: where it goes. With six planets, the one on that ring is left behind; otherwise it moves to the nearest free ring.
export function capture(G, i, ring) {
  const s = G.sys[i], id = s.at, n = G.nodes[id]; if (id == null || G.fight || !takeable(G, i, id)) return false; const gone = free(s) ? null : s.rings[ring]; if (!free(s) && (!gone || gone.dark)) return false;
  const c = priceOf(n.world, s); if (s.energy < c) return false; s.energy -= c; const w = byId[n.world], p = arrival(G, s, n.world, gone); if (gone) s.rings[ring] = null; else if (s.rings[ring]) shift(s.rings, ring);
  s.rings[ring] = p; s.dirty = true; p.hp = read(s).at[ring].wall; n.taken = i; tell(G, 'took', { side: i, id: w.id, node: id }); const g = w.eco.gift; if (g && !s.gifts[w.id]) for (const [k, v] of Object.entries(g)) give(s, k, v); s.gifts[w.id] = 1;
  if (gone) { n.world = gone.id; n.taken = -1; n.known[i] = true; (n.hold ??= [0, 0, 0])[i] = G.t + 3; n.left = 1; if (s.fav === gone.id) s.fav = w.id; } return true;
}
export function give(s, k, v) { if (k === 'energy') s.energy += v; if (k === 'science') s.science += v; if (k === 'prestige') s.score += v; if (k === 'food') { const q = [s.hub, ...live(s).map((x) => x.p)]; for (const p of q) p.food += v / q.length; } }
export function build(G, i, ring, b) { const s = G.sys[i], p = s.rings[ring]; if (!p || p.b || p.dark || G.fight) return false; const c = buildPrice(s); if (s.energy < c) return false; s.energy -= c; keepShare(s, ring, () => { p.b = b; }); return true; }
export function makeGreat(G, i, ring) { const s = G.sys[i], p = s.rings[ring]; if (!p?.b || p.great || p.dark || G.fight) return false; const c = buildPrice(s, true); if (s.energy < c) return false; s.energy -= c; keepShare(s, ring, () => { p.great = true; }); tell(G, 'great', { side: i, id: p.id, b: p.b }); return true; }
export function raze(G, i, ring) { const s = G.sys[i], p = s.rings[ring]; if (!p?.b || p.dark || G.fight) return false; keepShare(s, ring, () => { p.b = null; p.great = false; }); return true; }
const keepShare = (s, ring, f) => { const L = read(s).L.map((x) => [x.p, x.p.hp / x.wall]); f(); s.dirty = true; const I = read(s); for (const [p, k] of L) { const x = I.L.find((y) => y.p === p); if (x) p.hp = Math.min(1, k) * x.wall; } void ring; };
export function setMoon(G, i, ring, k) { const s = G.sys[i], p = s.rings[ring], j = s.moons.indexOf(k); if (!p || j < 0 || G.fight) return false; s.moons.splice(j, 1); if (p.moon) s.moons.push(p.moon); keepShare(s, ring, () => { p.moon = k; }); return true; }
export function order(G, i, rings) { const s = G.sys[i]; if (G.fight || rings.length !== 6 || rings.filter(Boolean).length !== planets(s) || rings.some((p) => p && !s.rings.includes(p))) return false; keepShare(s, 0, () => { s.rings = rings.slice(); }); return true; }
export function favour(G, i, who) { G.sys[i].fav = who; return true; } // null, 'hub' or the id of a planet

// ---- Technologies
export const techPrice = (s) => Math.round(TECH.first * Math.pow(TECH.more, s.tech.length));
export function offerFor(G, s) { // the more of a trait you carry, the likelier its technologies; never two of the same trait
  const I = read(s), n = I.sets.science > 1 ? 4 : 3, late = s.tech.length >= TECH.tier, L = TECHS.filter((t) => !s.tech.includes(t.id) && (t.tier === 1 || late)), o = []; const weight = (t) => (t.tag ? .25 + 1.6 * Math.pow(I.n[t.tag], 1.4) : 1.1) * (t.tier === 2 ? 1.5 : 1);
  while (o.length < n) { const P = L.filter((t) => !o.includes(t) && !(t.tag && o.some((x) => x.tag === t.tag)) && !(t.war && o.some((x) => x.war))); if (!P.length) break; let r = G.rnd() * P.reduce((a, t) => a + weight(t), 0); o.push(P.find((t) => (r -= weight(t)) <= 0) ?? P.at(-1)); } return o.map((t) => t.id);
}
export function learn(G, i, id) { const s = G.sys[i]; if (!s.offer?.includes(id)) return false; s.offer = null; keepShare(s, 0, () => { s.tech = [...s.tech, id]; }); tell(G, 'learned', { side: i, id }); return true; }

// ---- Raiders: small systems of hollow worlds
// How strong they are for whoever they will meet: trial fights find where it would be even, and they get a share of the way there. Growing strong still pays, but never makes them harmless.
function toughen(G, r, prey, share) { const W = r.rings.filter(Boolean).map((p) => p.w), at = W.map((w) => [w.war.pow, w.hull]), put = (k) => { W.forEach((w, i) => { w.war.pow = at[i][0] * k; w.hull = at[i][1] * k; }); r.dirty = true; fresh(r); }, me = copy(prey); for (const p of me.rings) if (p) p.dark = 0; fresh(me); let lo = 1, hi = 1; while (hi < 4000 && trial(me, r, { dt: .16 }).margin > 0) { lo = hi; hi *= 2.2; put(hi); } if (hi === 1) return; for (let i = 0; i < 4; i++) { const m = Math.sqrt(lo * hi); put(m); if (trial(me, r, { dt: .16 }).margin > 0) lo = m; else hi = m; } put(Math.max(1, Math.pow(lo, RAID.match.keep) * share)); }
const RAW = { heat: 'Cinders', cold: 'Shards', shadow: 'Husks', light: 'Lamps', water: 'Bloom' };
const middle = (G) => G.sys.slice().sort((a, b) => might(a) - might(b))[1];
export function raider(G, node, mul = 1, guard = null, extra = 0, prey = null) { // measured against the middle one of the three systems, so being weak is dangerous and being strong is safe
  if (prey) prey = middle(G);
  const k = Object.keys(RAW)[guard != null ? (guard * 7 + G.seed) % 5 : Math.floor(G.rnd() * 5)], t = extra ? Math.max(G.t, RAID.old) : G.t, n = Math.min(6, RAID.size[0] + Math.floor(t / RAID.size[1]) + extra), rings = Array(6).fill(null), id = 'r' + G.nextRaid++; for (let i = 0; i < n; i++) { const w = { id: `${id}-${i}`, name: RAW[k], rarity: 'common', climate: null, kinds: [k], res: [], rules: [], eco: null, war: { el: [k], pow: (RAID.power[0] + RAID.power[1] * t) * mul }, hull: (RAID.hull[0] + RAID.hull[1] * t) * mul, traits: [], look: (Math.floor(G.rnd() * 3)) }; rings[5 - i] = { ...planet(w.id), w }; }
  const N = G.nodes[node], r = { raider: true, id, side: 9, name: RAW[k], kind: k, rings, dirty: true, at: node, path: [], leg: null, x: N.x, y: N.y, guard, born: t, truce: 0, last: node }; fresh(r); if (prey && G.t > 3) toughen(G, r, prey, guard == null ? RAID.match.roam[0] + G.rnd() * RAID.match.roam[1] : RAID.match[node === 0 ? 'heart' : extra ? 'legend' : 'camp']); G.raiders.push(r); return r;
}
function raids(G) {
  for (const n of G.nodes) if (!n.guardMade && ((n.type === 'camp') || G.map.legends.includes(n.id))) { n.guardMade = true; n.guardK = n.type === 'camp' ? RAID.camp : RAID.legend; }
  if (G.t >= G.raid) { const first = G.raid === RAID.from; G.raid += RAID.every; for (let k = 0; k < 3; k++) { const camps = G.nodes.filter((n) => n.type === 'camp' && !n.done && (n.id - 1) % 3 === k); if (!camps.length || G.raiders.filter((r) => !r.guard).length >= 6) continue; const at = camps[Math.floor(G.rnd() * camps.length)], prey = G.sys.slice().sort((a, b) => between(a, at) - between(b, at))[0], r = raider(G, at.id, 1, null, 0, prey); r.roam = 0; r.eager = first; } }
}
// Guards are made when somebody comes near, as strong as the year asks for.
function guards(G, s) { if (s.at == null && !s.leg) return; const ids = s.at != null ? near(G, s.at, 1).keys() : [s.leg.b]; for (const id of ids) { const n = G.nodes[id]; if (n.guardK && !n.done && !G.raiders.some((r) => r.guard === id)) raider(G, id, n.guardK, id, n.guardK > 1 ? 1 : 0, s); } }

// ---- One step of time
const RANGE = FIGHT.reach; export const between = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
// A fight. Years stand still while it lasts. One without the first player is settled at once.
export function startFight(G, a, b) { const f = { a, b, t: 0, id: `${a.id ?? a.side}-${b.id ?? b.side}`, mine: a.side === 0 || b.side === 0 }; a.took = b.took = a.paid = b.paid = 0; a.hunted = b.hunted = false; square(a, b); ready(a); ready(b); a.fight = b.fight = f; if (f.mine && !G.auto) { G.fight = f; tell(G, 'fight', { f }); return f; } tell(G, 'fight', { f }); while (!step(G, f, .1)); return f; }
function step(G, f, dt) { const { a, b } = f; fight1(a, dt, b, a.acts, f.t); fight1(b, dt, a, b.acts, f.t); f.t += dt; const A = out(a), B = out(b); if (A || B) { endFight(G, f, A && B ? (a.took >= b.took ? 0 : 1) : A ? 1 : 0); return true; } if (f.t >= FIGHT.longest) { endFight(G, f, leftOf(a) >= leftOf(b) ? 0 : 1, 'time'); return true; } return false; }
export const fightStep = (G, dt) => { while (dt > 1e-6 && G.fight) { const d = Math.min(.05, dt); dt -= d; if (step(G, G.fight, d)) break; } };
export function leave(G, i) { const f = G.fight; if (!f || f.t < 1) return false; endFight(G, f, f.a.side === i ? 1 : 0, 'broke'); return true; }
function endFight(G, f, win, how = null) {
  const [A, B] = [f.a, f.b], pays = { energy: 0, prestige: 0 }, broke = how === 'broke', W = win ? B : A, L = win ? A : B; G.fight = null; for (const s of [A, B]) { thicken(s, 1); s.fight = null; for (const x of read(s).L) { const p = x.p; p.burn = p.charge = p.armour = p.over = 0; if (p.dark > 90) { p.dark = s === W ? FIGHT.won : FIGHT.dark; s.dirty = true; } } }
  W.won = (W.won ?? 0) + 1; L.lost = (L.lost ?? 0) + 1;
  if (!W.raider) { if (L.raider) { pays.energy = Math.round(RAID.prize[0] + RAID.prize[1] * G.t + (L.guard != null ? 10 : 0)); G.raiders.splice(G.raiders.indexOf(L), 1); if (L.guard != null) { const n = G.nodes[L.guard]; n.done = true; if (n.type === 'camp') { W.moons.push(L.kind); pays.moon = L.kind; } } } else { pays.energy = broke ? 0 : FIGHT.spoils + FIGHT.each * W.took; pays.prestige = Math.round(L.score * (broke ? FIGHT.leave : FIGHT.share)); L.score -= pays.prestige; } pays.energy += W.paid ?? 0; W.energy += pays.energy; W.score += pays.prestige; if (read(W).T.herald) { pays.herald = Math.round(10 + G.t); W.score += pays.herald; } for (const x of read(W).on) for (const [k, v] of Object.entries(x.w.eco?.win ?? {})) { const q = Math.round(v * (1 + (x.p.pop - 1) * read(W).each)); give(W, k, q); pays[k] = (pays[k] ?? 0) + q; } W.hunt = null; W.truce = Math.max(W.truce ?? 0, 1.5); }
  else { pays.energy = Math.round(L.energy * RAID.theft); L.energy -= pays.energy; if (W.guard == null) W.roam = G.t + 8; fresh(W); }
  if (!L.raider) { L.truce = FIGHT.truce * (W.raider ? .7 : 1); L.hunt = null; if (broke) for (const x of read(L).L) x.p.dark = Math.min(x.p.dark, 1.5); }
  G.stats.fights.push({ t: G.t, a: A.side, b: B.side, win: W.side, len: f.t }); tell(G, 'fightEnd', { f, win, how, pays });
}
function arrive(G, s, id) { const i = s.side, n = G.nodes[id]; see(G, i, id, TRAVEL.see); touch(G, i, id, s); if (!s.path.length && s.hunt == null) tell(G, 'arrived', { side: i, node: id }); if (n.type === 'camp' || n.guardK) guards(G, s); }
function touch(G, i, id, s) { // whatever lies there and can be had by coming by
  const n = G.nodes[id]; if (n.world && n.taken < 0 && !n.known[i] && (!n.heart || G.heart)) { (n.found ??= [false, false, false])[i] = true; tell(G, 'found', { side: i, node: id }); }
  if (n.type === 'beacon' && !(n.read ??= [false, false, false])[i]) { n.read[i] = true; if (i === 0) clue(G, n.legend); }
  if (s && !n.done) { if (n.type === 'moon') { n.done = true; s.moons.push(n.moon); tell(G, 'moon', { side: i, node: id, moon: n.moon }); } if (n.type === 'wreck') { n.done = true; const g = Math.round(n.gift * (1 + G.t / 30)); s.energy += g; tell(G, 'wreck', { side: i, node: id, n: g }); } }
}
export function clue(G, legend, quiet) { const r = G.rumours.find((x) => x.id === legend); if (!r || r.clue >= 3) return; r.clue++; if (!r.spot) { const n = G.nodes[legend], a = G.rnd() * 6.28; r.spot = [n.x + Math.cos(a) * 14, n.y + Math.sin(a) * 14]; const b = G.rnd() * 6.28; r.spot2 = [n.x + Math.cos(b) * 6, n.y + Math.sin(b) * 6]; } if (r.clue === 3) G.nodes[legend].seen[0] = true; tell(G, 'clue', { r }); }
export const ring = (r) => (r.clue === 1 ? { x: r.spot[0], y: r.spot[1], r: 36 } : r.clue === 2 ? { x: r.spot2[0], y: r.spot2[1], r: 17 } : null);

export function tick(G, dt = TIME.tick) {
  if (G.over || G.fight) return; G.t += dt; raids(G); { const top = Math.max(...G.sys.map((s) => s.score)); for (const s of G.sys) s.ease = (s.side && !G.fair ? EASE.rival[G.foes] : 1) * (G.t < EASE.from || top < 40 ? 1 : 1 - EASE.most * (1 - s.score / top)); }
  if (!G.heart && G.t >= TIME.heart) { G.heart = true; const n = G.nodes[0]; n.guardK = RAID.heart; n.guardMade = true; tell(G, 'heart'); for (const s of G.sys) if (s.at === 0) touch(G, s.side, 0, s); }
  for (const [y, k] of [[2, 0], [16, 1], [30, 2]]) if (G.t >= y && G.t - dt < y) { const d = near(G, G.sys[0].home, 99), L = G.map.rumoured.slice().sort((a, b) => d.get(a) - d.get(b)), r = G.rumours.find((x) => x.id === L[k]); if (r && !r.clue && G.nodes[r.id].taken < 0) clue(G, r.id); }
  for (const s of G.sys) {
    s.truce = Math.max(0, (s.truce ?? 0) - dt); live1(s, dt, G.t, (T, d) => { s.energy += T.energy * d; s.score += T.prestige * d; s.science += T.science * d; }, (q) => tell(G, 'born', { side: s.side, q }));
    if (!s.offer && s.science >= techPrice(s) && s.tech.length < TECHS.length - 3) { s.science -= techPrice(s); s.offer = offerFor(G, s); tell(G, 'tech', { side: s.side }); }
    for (const p of s.probes) if (p.path.length || p.leg) for (const id of move(G, p, TRAVEL.probe * dt)) { see(G, s.side, id, 1); if (!p.path.length || G.nodes[id].type === 'beacon') touch(G, s.side, id, null); if (!p.path.length) { p.to = null; tell(G, 'probe', { side: s.side, n: p.n, node: id }); } }
    if (s.hunt != null && s.at != null) follow(G, s); if (s.path.length || s.leg) { for (const id of move(G, s, speedOf(G, s) * dt)) arrive(G, s, id); } guards(G, s);
  }
  for (const r of G.raiders) { if (r.guard != null) continue; r.roam = Math.max(r.roam, 0);
    if (r.at != null && !r.path.length && G.t > r.roam) { const prey = G.sys.filter((s) => s.truce <= 0 && (r.eager || between(s, r) < RAID.eyes)).sort((a, b) => between(a, r) - between(b, r))[0], N = G.nodes[r.at], to = prey ? N.to.slice().sort((a, b) => dist(G, a, prey) - dist(G, b, prey))[0] : N.to[Math.floor(G.rnd() * N.to.length)]; if (prey && prey.at === r.at) { /* already here */ } else if (to && !G.nodes[to].heart) r.path = [to]; }
    if (r.path.length || r.leg) move(G, r, RAID.speed * dt); for (const x of read(r).L) x.p.lap = (x.p.lap + .9 * dt) % 1;
  }
  // Who meets whom
  for (const s of G.sys) { if (s.truce > 0 || out(s) || G.fight) continue;
    for (const r of G.raiders) if (!out(r) && G.t >= (r.roam ?? 0) && between(s, r) < (r.guard != null ? 1.2 : RANGE) && (r.guard == null || s.at === r.guard)) { startFight(G, s, r); break; } if (G.fight || s.truce > 0) continue;
    if (s.hunt != null) { const f = G.sys[s.hunt]; if (f && f.truce <= 0 && !out(f) && between(s, f) < RANGE) startFight(G, s, f); } }
  if (G.t >= TIME.years && !G.fight) { G.over = true; tell(G, 'over'); }
}
const dist = (G, id, u) => Math.hypot(G.nodes[id].x - u.x, G.nodes[id].y - u.y);
export const final = (G) => G.sys.map((s) => ({ side: s.side, score: Math.floor(s.score) + Math.floor(s.energy / 4) })).sort((a, b) => b.score - a.score);
// How a fight would go, in words. Tried three times: as things stand, and with either side hitting a third harder, because both keep changing until they meet. Only a fight that comes out the same each time is called certain.
export function forecast(a, b) {
  if (out(a)) return { m: -1, word: 'You have no planet to fight with', sure: true, why: '', good: 0 }; const r = trial(a, b), m = r.margin, up = trial(a, b, { edge: [1.33, 1] }).margin, down = trial(a, b, { edge: [1, 1.33] }).margin, sure = m > 0 ? down > 0 : up < 0;
  const word = !sure ? `It could go either way${m > .1 ? ', and you are ahead' : m < -.1 ? ', and they are ahead' : ''}` : m > .5 ? 'You should win easily' : m > 0 ? 'You should win' : m > -.3 ? 'You would probably lose' : 'You would lose badly'; return { m, r, word, sure, why: m < .15 || !sure ? why(a, b) : '', good: !sure ? 1 : m > 0 ? 2 : 0 };
}
// What about them hurts you most, and what answers it.
function why(a, b) { const A = read(a), B = read(b), wa = A.on.reduce((q, x) => q + x.wall, 0), wb = B.on.reduce((q, x) => q + x.wall, 0), hit = (I) => I.on.reduce((q, x) => q + x.strike * x.rate, 0); if (B.n.cold && B.n.cold >= B.on.length / 2) return A.n.heat ? 'Their armour stops much of what you throw. Your Burn goes through it: more Fire would help.' : 'Their armour stops much of what you throw. Burn goes through it, and you have no Fire.'; if (B.n.water && B.n.water >= B.on.length / 2) return 'They mend almost as fast as you hit. A few big blows beat many small ones.'; if (B.on.length > A.on.length) return `They have ${B.on.length} planets against your ${A.on.length}.`; if (hit(B) > hit(A) * 1.2) return 'They strike harder than you. A Bastion or an Ice planet on the outside would buy you time.'; if (wb > wa * 1.2) return 'Their walls are thicker than yours. You need stronger strikes.'; return ''; }
export { copy, might, worldOf, HEART, HULL, techBy };
// ---- Saving. A game is plain facts, except the map (made again from its seed) and what is only worked out from the rest.
const DROP = new Set(['info', 'fight', 'acts', 'dirty', 'burnt']);
export const pack = (G) => JSON.stringify({ ...G, map: undefined, rnd: undefined, news: [], stats: { fights: [] } }, (k, v) => (DROP.has(k) ? undefined : v));
export function unpack(text) { const o = JSON.parse(text), G = newGame({ seed: o.seed, foes: o.foes }), map = makeMap(o.seed, o.homes); G.map = map; const nodes = map.nodes; o.nodes.forEach((n, i) => Object.assign(nodes[i], n)); delete o.nodes; for (const k of Object.keys(o)) G[k] = o[k]; G.nodes = nodes; G.fight = null; G.rnd = seeded(G.seed + Math.floor(G.t * 1000)); for (const s of [...G.sys, ...G.raiders]) { s.dirty = true; read(s); } return G; }
