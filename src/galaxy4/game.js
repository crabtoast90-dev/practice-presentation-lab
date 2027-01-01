// The rules of the fourth open galaxy: places, travel, probes, taking worlds, moons, building, technologies, people, fights, raiders, the Heart, the hunt. No picture in here. Years pass in small steps of tick(G); a fight of the first player stops them (G.fight) and is played with fightStep(G, seconds). What the page should show is pushed to G.news.
import { CALL, CALLINGS, COMET, EARN, ELITE, FASTER, fasterStep, FIGHT, FOES, HEAR, HINT, HULL, KINDS, LOOSE, LOOT, MAP, ONES, POP, PRICE, PROBE, RAID, RES, RIVALS, ROAMERS, SIDES, SITE, SIX, SIZES, swift, TECH, TIME, TRAVEL } from './data.js';
import { byId, HEART, WORLDS } from './worlds.js';
import { copy, lift, square, thicken, fresh, leftOf, live, live1, moment, out, planet, read, ready, release, settled, trial, worldOf } from './core.js';
import { lately, latelyRun, might, mightRun } from './strength.js';
import { grows, MORE, TECHS, techBy } from './tech.js';
import { makeMap, seeded, stale, ways } from './map.js';
import { time, timed, whole } from './pace.js';

const each = (v) => Array(SIDES).fill(v);
// Three worlds to choose your first from: different elements, different resources.
export function firsts(seed, seen = []) { const rnd = seeded(seed * 17 + 3), L = WORLDS.filter((w) => w.rarity === 'common').map((w) => [rnd() + stale(seen, w.id), w]).sort((a, b) => a[0] - b[0]).map((x) => x[1]), o = []; for (const w of L) if (!o.some((x) => x.kinds[0] === w.kinds[0] || x.res[0] === w.res[0])) o.push(w); return o.slice(0, 3).map((w) => w.id); }
// builds: what each side sets out to do, { el, res }. auto: every fight is settled at once, for the balance runs.
export function newGame({ seed = 1, size = 'standard', builds = null, first = null, fair = false, foes = 'even', auto = false, seen = [], keen = [], old = false } = {}) {
  const rnd = seeded(seed * 31 + 5), mixUp = (a) => a.map((x) => [rnd(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]), els = mixUp(Object.keys(KINDS)), res = mixUp(['energy', 'food', 'science', 'prestige']), want = each(0).map((_, i) => builds?.[i] ?? { el: els[i % 5], res: res[i % 4] }); /* keen: rivals that never open on a Prestige planet (Brian's rule) */ want.forEach((b, i) => { if (keen[i] && b.res === 'prestige') want[i] = { ...b, res: ['energy', 'food', 'science'][(seed + i) % 3] }; });
  const homes = []; for (let i = 0; i < SIDES; i++) { if (!i && first) { homes.push(first); continue; } const L = mixUp(WORLDS.filter((w) => w.rarity === 'common' && !homes.includes(w.id) && w.id !== first)).sort((a, b) => stale(seen, a.id) - stale(seen, b.id)), b = want[i]; homes.push((L.find((w) => w.kinds[0] === b.el && w.res[0] === b.res && !stale(seen, w.id)) ?? L.find((w) => w.kinds[0] === b.el && !stale(seen, w.id)) ?? L[0]).id); }
  const map = makeMap(seed, homes, seen, size);
  const G = { seed, size, seenWorlds: seen, fair, foes, old, auto, homes, map, nodes: map.nodes, t: 0, news: [], rnd, sys: [], raiders: [], fight: null, raid: RAID.from, over: false, nextRaid: 1, heart: false, comet: COMET.from, hear: hearing(seed), rumours: map.rumoured.map((id) => ({ id, clue: 0 })), stats: { fights: [] } };
  G.nodes.forEach((n) => { n.known = each(false); n.seen = each(false); n.taken = -1; });
  for (let k = 0; k < SIDES; k++) { const D = mixUp(Object.keys(LOOT)); for (const n of G.nodes) if (n.type === 'camp' && (n.id - 1) % SIDES === k) n.loot = D.shift() ?? Object.keys(LOOT)[Math.floor(rnd() * 6)]; } // the camps of a sector each hold something else, as far as there are enough kinds
  if (ELITE.on) G.elites = corners(G);
  for (let i = 0; i < SIDES; i++) { const h = G.nodes[1 + i], w = byId[homes[i]], s = { side: i, name: i ? RIVALS[i - 1].name : 'You', build: want[i], rings: Array(6).fill(null), hub: { pop: 1, food: 0 }, tech: [], offer: null, science: 0, energy: PRICE.start, score: 0, dirty: true, year: 0, aged: 0, at: h.id, home: h.id, last: h.id, path: [], leg: null, x: h.x, y: h.y, moons: [], probes: Array.from({ length: i ? TRAVEL.probes : PROBE.yours }, (_, n) => ({ n, at: h.id, path: [], queue: [], goal: null, auto: !i, x: h.x, y: h.y })), call: null, queue: [], goal: null, dare: null, shun: null, truce: 0, calm: each(0), hunt: null, gifts: {}, won: 0, lost: 0, ease: 1, spent: 0 };
    s.rings[{ hot: 1, mild: 2, cold: 4 }[w.climate]] = planet(w.id); s.gifts[w.id] = 1; fresh(s); G.sys.push(s); see(G, i, h.id, TRAVEL.see); }
  return G;
}
// ---- Strong raiders (Brian, 2026-12-30: "A legendary that you cannot reveal until you can defeat the raiders. And the raiders are set up in corners of the map and start spawning after turn 50."). Where and when they come is settled at the start, from a chance of its own, so that no other chance in a game moves: the empty places farthest from the Heart, one in each sector, in an order drawn for each game. G.elites: { node, at, world, by }; world: what lies behind them, drawn when they appear; by: who beat them. It is kept there and not at the place, so that nobody can know it before they are beaten.
const eliteOf = (G) => ({ ...ELITE, ...sizeOf(G).elite });
export function corners(G) {
  const E = eliteOf(G), rnd = seeded(G.seed * 57 + 23), jumps = Array.from({ length: SIDES }, (_, i) => near(G, 1 + i, 99)), rows = Array.from({ length: SIDES }, (_, k) => G.nodes.filter((n) => n.type === 'empty' && n.id > SIDES && (n.id - 1) % SIDES === k).map((n) => ({ id: n.id, far: Math.min(...jumps.map((d) => d.get(n.id) ?? 99)) >= 3, r: Math.hypot(n.x, n.y) })).sort((a, b) => b.far - a.far || b.r - a.r)), out = [];
  for (let o = 0; out.length < E.count && o < 9; o++) out.push(...rows.filter((L) => L[o]).map((L) => [rnd(), L[o].id]).sort((a, b) => a[0] - b[0]).map((x) => x[1])); return out.slice(0, E.count).map((node, k) => ({ node, at: E.from + k * E.every }));
}
// The years of the rumours that come by themselves, drawn for each game from a chance of their own (Brian, 2026-12-31).
export const hearing = (seed) => { const rnd = seeded(seed * 53 + 29); return HEAR.map(([a, b]) => Math.round((a + rnd() * (b - a)) * 10) / 10); };
const corner = (G, id) => G.elites?.find((e) => e.node === id);
function* appear(G, e, k) {
  e.up = true; const E = eliteOf(G), n = G.nodes[e.node], gone = new Set([HEART, ...G.nodes.flatMap((q) => [q.world, q.hid]), ...G.sys.flatMap((s) => s.rings.map((p) => p?.id)), ...G.elites.map((q) => q.world)]), rnd = seeded(G.seed * 91 + k * 389 + 7), L = WORLDS.filter((w) => w.rarity === 'legendary' && !gone.has(w.id)).map((w) => [stale(G.seenWorlds, w.id) + rnd(), w.id]).sort((a, b) => a[0] - b[0]); if (!L.length) return; // those of your last games come last
  e.world = L[0][1]; const r = yield* timed('made', raiderRun(G, n.id, 1, n.id, E.planets, null, E.share)); r.elite = true; n.type = 'elite'; for (const s of G.sys) n.seen[s.side] = true; tell(G, 'elite', { node: n.id });
}
// Beaten: the place becomes a world like any other. Who beat them has found it, and has it to reveal.
function freed(G, n, W) { const e = corner(G, n.id), E = eliteOf(G); e.by = W.side; e.when = G.t; n.type = 'planet'; n.world = e.world; (n.found ??= each(false))[W.side] = true; if (E.keep) { n.hold ??= each(0); for (const s of G.sys) if (s !== W) n.hold[s.side] = G.t + E.keep; } if (E.free) W.freed = e.world; tell(G, 'freed', { side: W.side, node: n.id }); }
export const tell = (G, k, o = {}) => { const e = { k, t: G.t, ...o }; G.news.push(e); if (ear?.G === G) ear.news(e); };
export const known = (G, i, id) => G.nodes[id].known[i];
export function see(G, i, id, jumps) { let q = [id]; const got = new Set(q); G.nodes[id].seen[i] = true; for (let j = 0; j < jumps; j++) { const next = []; for (const a of q) for (const b of G.nodes[a].to) if (!got.has(b)) { got.add(b); G.nodes[b].seen[i] = true; next.push(b); } q = next; } }
export const near = (G, id, jumps) => { const d = new Map([[id, 0]]), q = [id]; for (const a of q) if (d.get(a) < jumps) for (const b of G.nodes[a].to) if (!d.has(b)) { d.set(b, d.get(a) + 1); q.push(b); } return d; };

// ---- Travel. A thing on the lanes has at (a place) or leg { a, b, d }, and path: the places still to come.
export const sizeOf = (G) => SIZES[G.size ?? 'standard'];
const paceOf = (G, u) => (u.raider ? RAID.speed : TRAVEL.speed * swift(G.t) * (sizeOf(G).speed ?? 1) * (read(u).T.speed ?? 1) * (read(u).rule.prism ? 1 + ONES.rush : 1));
export const prey = (G, h) => (h == null ? null : typeof h === 'number' ? G.sys[h] : G.raiders.find((r) => r.id === h) ?? null); // whom a chase is after: a side, or the name of a band of raiders
const speedOf = (G, u) => { const f = u.raider ? null : prey(G, u.hunt); return f && close(G, u, f) ? Math.max(paceOf(G, u), paceOf(G, f)) * FIGHT.chase : paceOf(G, u); }; // near its prey a chaser gains on it, however fast it is; farther off it flies at its ordinary speed (Brian, 2026-12-28: nobody should chase just to travel faster)
// Years of flight are not distance over speed when a system flies into a year in which all systems get faster (FASTER in data.js). In both, x is years at the speed of today, and wait how many years from now it sets out.
// flown: how far it has come after t years, told in years at today's speed; lasts: how long a flight of x such years really takes.
const flown = (G, t) => { if (!FASTER.on) return t; const v = swift(G.t); let d = 0, a = 0; for (let k = fasterStep(G.t); k < FASTER.most; k++) { const b = FASTER.from + k * FASTER.every - G.t; if (b >= t) break; if (b <= a) continue; d += (b - a) * swift(G.t + a) / v; a = b; } return a ? d + (t - a) * swift(G.t + a) / v : t; };
const lasts = (G, x, wait = 0) => { if (!FASTER.on) return x; const v = swift(G.t); let t = 0, at = G.t + wait; for (let k = fasterStep(at); k < FASTER.most; k++) { const b = FASTER.from + k * FASTER.every - at, w = swift(at) / v; if (b * w >= x) break; x -= b * w; t += b; at = FASTER.from + k * FASTER.every; } return t + x / (swift(at) / v); };
// Places from one to the other along the lanes. Something between two places counts as standing at the end of its lane that is nearer to the other one.
export const places = (G, a, b) => { const ends = (u) => (u.at != null ? [u.at] : [u.leg.a, u.leg.b]), M = (G.map.hops ??= new Map()); let n = 99; for (const x of ends(a)) { let d = M.get(x); if (!d) M.set(x, d = near(G, x, 99)); for (const y of ends(b)) n = Math.min(n, d.get(y) ?? 99); } return n; };
export const close = (G, a, b) => FIGHT.gain > 90 || places(G, a, b) <= FIGHT.gain;
export const probeSpeed = () => TRAVEL.probe;
// Raiders on the way (Brian, 2026-12-25): the first player's system flies straight through those a trial fight says it beats, and goes round those it would lose to. The rivals still go round all they know of.
// All camps of one kind are alike, so one stand-in for each serves until the real guards are made; it is as strong as this year asks for. Answers are kept for about a year, or until something about the system changes.
const casts = new WeakMap(), odds = new WeakMap();
export const guardOf = (G, n) => whole(guardRun(G, n));
export function* guardRun(G, n, ahead = 0) { const real = G.raiders.find((r) => r.guard === n.id); if (real) return real; const K = n.guardK ?? RAID.camp, big = K > 1 ? 1 : 0, key = `${n.id === 0 ? 'heart' : (n.id * 7 + G.seed) % 5}|${K}`; let c = casts.get(G.map); if (!c || c.t > G.t) casts.set(G.map, c = { t: G.t, of: {} }); const had = c.of[key]; c.t = G.t; if (had && G.t + ahead < had.till) return had.r; const r = yield* timed('made', raiderRun({ ...G, raiders: [], rnd: () => .5 }, n.id, K, n.id, big, G.sys[0])); c.of[key] = { r, n, till: G.t + 1 + (key.charCodeAt(0) % 5) * .15 }; return r; } // they run out at different moments, so that no single one has to make them all
// For the page: those that have run out are made anew in pieces (pace.js) while the first player flies, before the page or the coming step asks about the way. ahead: how long that step is.
export function* standIns(G, ahead = 0) { const c = casts.get(G.map); if (c) for (const q of Object.values(c.of)) if (G.t + ahead >= q.till) yield* guardRun(G, q.n, ahead); }
const shape = (s) => s.rings.map((p) => (p ? `${p.id}${p.b}${p.great}${p.moon}${!!p.dark}` : '-')).join() + (s.tech?.length ?? 0) + (s.call?.lv ?? 0) + Math.round(leftOf(s) * 10);
export function beats(G, s, id) { if (out(s)) return false; const g = guardOf(G, G.nodes[id]), k = shape(s); let o = odds.get(s); if (!o || o.k !== k || o.t > G.t) odds.set(s, o = { k, of: new Map() }); o.t = G.t; /* asked again when anything about it changes, or it is hurt or healed; else about once a year for each, never all at once */ let q = o.of.get(g); if (!q || G.t > q.till) o.of.set(g, q = { win: trial(s, g).margin > 0, till: G.t + 1 + (id % 7) / 7 }); return q.win; }
// The guards of a legendary world nobody has shown you are not told of: flying there can be an ambush (Brian, 2026-12-25).
const held = (G, i, id) => { const n = G.nodes[id]; return !n.done && ((n.type === 'camp' || (i === 0 && n.guardK && !n.heart && n.known[0])) && n.seen[i] || n.heart); };
// Asked for many places at the same moment, often several times each: every place is judged once.
const danger = (G, i) => { const M = []; return (id) => (M[id] ??= i >= 0 && held(G, i, id) && !(i === 0 && (!G.nodes[id].heart || G.nodes[id].guardK) && beats(G, G.sys[0], id))); };
export const through = (G, u, to) => { const r = route(G, u, to); return r ? r.path.filter((id) => id !== to && id !== u.at && held(G, 0, id) && (!G.nodes[id].heart || G.nodes[id].guardK)) : []; }; // raiders it would fight on its way
// While a rival thinks, nothing on the map changes, so what it goes round is looked up once for all the places it weighs up, instead of once for each (that made late games stutter).
let once = null; export const thinking = (on, was = null) => { const k = once; once = on ? was ?? new Map() : null; return k; };
function calmly(G, i, from, to, shy, lanes) { if (!once || i < 1) return ways(G.map, from, (id) => id !== to && shy(id), lanes); let o = once.get(i); if (!o) once.set(i, o = { bad: new Set(G.nodes.filter((n) => shy(n.id)).map((n) => n.id)), from: new Map() }); if (o.bad.has(to)) return ways(G.map, from, (id) => id !== to && o.bad.has(id), lanes); let w = o.from.get(from); if (!w) o.from.set(from, w = ways(G.map, from, (id) => o.bad.has(id), lanes)); return w; }
export function route(G, u, to, i = u.side) { // where it would go and how far: from where it stands, or from either end of the lane it is on
  if (u.blind) return lead(G, u, to, -1); if (i < 0 || u.raider || !FIGHT.meet) return lead(G, u, to, i); if (own(G, i) && u.hunt == null) return round(G, u, to); const F = scare(G, u); return once && i && F.dest.has(to) ? null : lead(G, u, to, i, F);
}
// fear: what else to go round, see zone().
function lead(G, u, to, i, fear = null) {
  const bad = danger(G, i), shy = fear ? (id) => bad(id) || fear.nodes.has(id) : bad, pick = (from) => { const w = calmly(G, i, from, to, shy, fear?.lanes); return w.path(to) ? w : ways(G.map, from); }; /* shut in by guards on every side: then it flies past them, rather than nowhere */ if (u.at != null) { const w = pick(u.at), p = w.path(to); return p && { path: p.slice(1), d: length(G, p) }; }
  const { a, b, d } = u.leg, L = G.map.lane(a, b), A = pick(a).path(to), B = pick(b).path(to), la = A ? d + length(G, A) : 1e9, lb = B ? L - d + length(G, B) : 1e9; if (la > 1e8 && lb > 1e8) return null; if (FIGHT.meet && B && u.hunt != null && G.t < (u.turned ?? -9) + 1.5) return { path: B, d: lb }; /* a chaser that has just turned round does not turn again at once for somebody else near its way */ const cost = (id, p, n) => (!p ? 1e9 : n + (fear?.on.length ? (grazes(fear.on, u, G.nodes[id]) ? 300 : 0) + p.reduce((q, x, k) => q + (k && fear.lanes.has(p[k - 1] + ',' + x) ? 300 : 0) + (x !== to && fear.nodes.has(x) ? 300 : 0), 0) : 0)); return cost(a, A, la) < cost(b, B, lb) ? { path: A, d: la, back: true } : { path: B, d: lb };
}
// ---- Systems on the way (Brian, 2026-12-28: two systems in range of each other always fight, unless one of them may not). Everybody goes round those they would lose to and flies past those they would beat. The first player's system minds only the ones it can see; a rival judges as it judges whom to chase (s.nerve, set by its mind).
const own = (G, i) => i === 0 && !G.auto; // played by a person, not by a mind
export const inSight = (G, u) => (u.at != null ? G.nodes[u.at].seen[0] : G.nodes[u.leg.a].seen[0] || G.nodes[u.leg.b].seen[0]);
// How a fight between two systems would go, by trial, remembered for a year or until something about either changes. No more than one is tried again in each step of the clock: until its turn comes, the last answer serves (never for the first player, whose card has to be right while the years stand still).
const edges = new WeakMap(), tried = new WeakMap();
// A meeting comes when both have light again, so the first player's chances are judged as if a system that is all dark now had its planets lit.
const lit = (s) => (out(s) ? fresh(copy(s)) : s); export const chances = (a, b) => forecast(lit(a), lit(b));
function edge(G, s, o) { const mine = own(G, s.side); if (!mine && out(s)) return -1; if (!mine && out(o)) return 1; const k = shape(s) + '/' + shape(o); let M = edges.get(s); if (!M) edges.set(s, M = new Map()); const q = M.get(o.side), was = q && q.o === o && q.t <= G.t; if (was && q.k === k && G.t < q.t + 1) return q.m; if (was && !own(G, s.side) && G.t < q.t + 2 && tried.get(G) === G.t) return q.m; tried.set(G, G.t); const m = mine ? trial(lit(s), lit(o)).margin : trial(s, o).margin; M.set(o.side, { o, k, t: G.t, m }); return m; }
export function fears(G, s, o) { if (o === prey(G, s.hunt)) return false; if (own(G, s.side)) return inSight(G, o) && edge(G, s, o) <= 0; if (out(o)) return false; const top = o.score === Math.max(...G.sys.map((q) => q.score)), m = edge(G, s, o) + (top && G.t > 58 ? .1 : 0); return !(m > (s.nerve ?? .12) - (top ? .06 : 0)); }
const near2 = (c, a, b) => { const x = b.x - a.x, y = b.y - a.y, k = Math.max(0, Math.min(1, ((c.x - a.x) * x + (c.y - a.y) * y) / (x * x + y * y || 1))); return Math.hypot(a.x + x * k - c.x, a.y + y * k - c.y); }, grazes = (on, a, b) => on.some((c) => near2(c, a, b) < c.r);
// The places and lanes that lie within range of some spots.
// Most of the map is far from any spot, which two numbers tell: no lane reaches farther from its first place than the longest one is.
function zone(G, on) { const nodes = new Set(), lanes = new Set(); if (on.length) { const most = (G.map.most ??= Math.max(...G.nodes.flatMap((n) => n.to.map((b) => between(n, G.nodes[b]))))) + 1; for (const c of on) for (const n of G.nodes) { const x = n.x - c.x, y = n.y - c.y, R = c.r + most; if (x > R || x < -R || y > R || y < -R) continue; if (Math.hypot(x, y) < c.r) nodes.add(n.id); for (const b of n.to) if (b > n.id && near2(c, n, G.nodes[b]) < c.r) { lanes.add(n.id + ',' + b); lanes.add(b + ',' + n.id); } } } lanes.key = [...lanes].join('.'); return { on, nodes, lanes }; }
// Where the systems it fears are and where they are going. dest: no place to go to; the rest: no place to pass, unless their truce still holds for a while.
const scares = new WeakMap();
function scare(G, s) { let q = scares.get(s); if (q && q.G === G && q.t === G.t && q.hunt === s.hunt) return q; const all = [], on = []; for (const o of G.sys) { if (o === s || !fears(G, s, o)) continue; const end = o.path.length ? G.nodes[o.path.at(-1)] : null, L = [o, end].filter(Boolean).map((p) => ({ x: p.x, y: p.y, r: FIGHT.near + .5 })); all.push(...L); if (calm(s, o) < 3) on.push(...L); } q = { G, t: G.t, hunt: s.hunt, ...zone(G, on), dest: zone(G, all).nodes }; scares.set(s, q); return q; }
// Where something is after so much of its way.
const line = (G, u, path) => [{ x: u.x, y: u.y }, ...path.map((id) => G.nodes[id])]; export const wayOf = (u) => (u.leg ? [u.leg.b, ...u.path] : u.path);
function along(P) { const at = [0]; for (let i = 1; i < P.length; i++) at.push(at[i - 1] + Math.hypot(P[i].x - P[i - 1].x, P[i].y - P[i - 1].y)); let k = 1; return { d: at.at(-1), at: (d) => { if (d >= at.at(-1)) return P.at(-1); while (k > 1 && at[k - 1] > d) k--; while (at[k] < d) k++; const f = (d - at[k - 1]) / Math.max(1e-6, at[k] - at[k - 1]); return { x: P[k - 1].x + (P[k].x - P[k - 1].x) * f, y: P[k - 1].y + (P[k].y - P[k - 1].y) * f }; } }; }
const lights = (s) => (out(s) ? Math.min(99, ...s.rings.filter((p) => p?.dark).map((p) => p.dark)) : 0);
// Whom it comes within range of on its way (path: places), if everybody keeps to where they are going now: when, and where they are then. wait: years until it sets out; tail: how long after its arrival still counts.
export function ahead(G, u, path, { wait = 0, tail = .3, till = null } = {}) {
  const P = along(line(G, u, path)), v = speedOf(G, u), T = till ?? wait + lasts(G, P.d / v, wait) + tail, gone = flown(G, wait), L = [];
  for (const o of G.sys) { if (o.side === u.side || o === prey(G, u.hunt)) continue; const from = Math.max(wait, calm(u, o), lights(u), lights(o)); if (from > T) continue; const Q = along(line(G, o, wayOf(o))), w = speedOf(G, o); for (let t = from; ; t += .06) { const f = flown(G, t), a = P.at(Math.max(0, f - gone) * v), b = Q.at(f * w); if (Math.hypot(a.x - b.x, a.y - b.y) < FIGHT.near + .15) { L.push({ o, t, x: b.x, y: b.y }); break; } if (t >= T) break; } }
  return L.sort((a, b) => a.t - b.t);
}
// The way round everybody it would lose to: the soonest way on which it never comes within their range, each of them flying on as they do now. Straight there if there is no such way. keep: do not turn round on this lane.
function round(G, u, to, wait = 0, keep = false) { const r = lead(G, u, to, u.side); if (!r) return r; if (!(keep && r.back) && !ahead(G, u, r.path, { wait }).some((x) => fears(G, u, x.o))) return r; return dodge(G, u, to, wait, keep) ?? r; }
const STEP = .06;
function dodge(G, u, to, wait, keep) {
  const v = speedOf(G, u), bad = danger(G, u.side), foes = G.sys.filter((o) => o.side !== u.side && o !== prey(G, u.hunt) && fears(G, u, o)).map((o) => ({ from: Math.max(wait, calm(u, o), lights(u), lights(o)), P: along(line(G, o, wayOf(o))), v: speedOf(G, o), at: [] }));
  const spot = (f, k) => { while (f.at.length <= k) f.at.push(f.P.at(flown(G, f.at.length * STEP) * f.v)); return f.at[k]; }; // in order, as along() wants it
  const clear = (a, b, t0, t1) => { const f0 = flown(G, t0), f1 = flown(G, t1); for (const f of foes) for (let k = Math.ceil(Math.max(t0, f.from) / STEP); k * STEP <= t1; k++) { const q = (flown(G, k * STEP) - f0) / (f1 - f0), p = spot(f, k); if (Math.hypot(a.x + (b.x - a.x) * q - p.x, a.y + (b.y - a.y) * q - p.y) < FIGHT.near + .2) return false; } return true; };
  // Each place at its soonest safe arrival. (Trying every place again for later years found nothing more in 1,464 trips.)
  const been = new Set(), queue = [], put = (id, t, from) => { if (t > wait + 45 || (id !== to && bad(id))) return; if (been.has(id)) return; const b = Math.floor((t - wait) * 8); (queue[b] ??= []).push({ id, t, from }); };
  const start = (id, d) => { const t = wait + lasts(G, d / v, wait); if (clear(u, G.nodes[id], wait, t)) put(id, t, null); }; if (u.at != null) put(u.at, wait, null); else { start(u.leg.b, G.map.lane(u.leg.a, u.leg.b) - u.leg.d); if (!keep) start(u.leg.a, u.leg.d); }
  for (let b = 0; b < queue.length; b++) if (queue[b]) for (const x of queue[b].sort((p, q) => p.t - q.t)) {
    if (been.has(x.id)) continue; been.add(x.id); if (x.id === to) { if (!clear(G.nodes[to], G.nodes[to], x.t, x.t + .3)) continue; const p = []; for (let q = x; q; q = q.from) p.unshift(q.id); const d = (flown(G, x.t) - flown(G, wait)) * v; return u.at != null ? { path: p.slice(1), d } : { path: p, d, back: p[0] === u.leg.a }; }
    for (const c of G.nodes[x.id].to) { const t = x.t + lasts(G, G.map.lane(x.id, c) / v, x.t); if (!been.has(c) && clear(G.nodes[x.id], G.nodes[c], x.t, t)) put(c, t, x); }
  }
  return null;
}
// A trip of the first player's, before it is confirmed: whom it meets, whom it goes round and what that costs in years. more: after everything already ordered.
export function trip(G, to, { more = false } = {}) {
  const s = G.sys[0]; if (!FIGHT.meet) return { meets: [], around: [] }; let u = s.hunt == null ? s : { ...s, hunt: null }, wait = 0; if (more && (s.path.length || s.leg)) { const stops = [...wayOf(s)]; let d = along(line(G, s, stops)).d, at = stops.at(-1); for (const q of s.queue) { d += ways(G.map, at).d[q]; at = q; } wait = lasts(G, d / speedOf(G, s)); u = { ...s, hunt: null, at, leg: null, path: [], queue: [], x: G.nodes[at].x, y: G.nodes[at].y }; }
  if (to == null || to === u.at) return { meets: [], around: [] }; const r = round(G, u, to, wait), b = lead(G, u, to, -1); if (!r) return { meets: [], around: [] }; const see = (p) => ahead(G, u, p, { wait }).filter((x) => inSight(G, x.o)), meets = see(r.path), around = see(b.path).filter((x) => fears(G, u, x.o) && !meets.some((q) => q.o === x.o)).map((x) => x.o); return { meets, around, years: lasts(G, r.d / speedOf(G, u), wait) };
}
// Every few months a system that is not chasing anybody looks where it is going. A rival that has just fought somebody it would lose to leaves their range before the truce ends.
// Only a meeting that is near changes the way: what others will do in years to come is a guess, and following every guess sent systems to and fro between two places for years. Having turned round, it does not turn again for three years.
function mind(G, s) {
  if (s.hunt != null || G.t < (s.look ?? 0)) return; s.look = G.t + .35; const bad = (path, till) => ahead(G, s, path).some((x) => x.t < till && fears(G, s, x.o));
  if (s.path.length || s.leg) {
    const way = wayOf(s); if (!bad(way, 2.5)) return; const keep = G.t < (s.turned ?? -9) + 3, from = s.leg?.a, r = round(G, s, way.at(-1), 0, keep);
    if (r && !(keep && r.back) && !bad(r.path, 99)) take(G, s, r); else if (!keep && !own(G, s.side)) flee(G, s); if (s.leg && s.leg.a !== from) s.turned = G.t;
  } else if (!own(G, s.side) && heartGate(G)?.side !== s.side && G.sys.some((o) => o !== s && calm(s, o) > 0 && between(s, o) < FIGHT.near * 1.25 && fears(G, s, o))) flee(G, s);
}
// To the nearest place well out of range of everybody it fears.
function flee(G, s) { const from = G.sys.filter((o) => o !== s && fears(G, s, o)).flatMap((o) => [o, ...(o.path.length ? [G.nodes[o.path.at(-1)]] : [])]), W = s.at != null ? [[0, ways(G.map, s.at)]] : [[s.leg.d, ways(G.map, s.leg.a)], [G.map.lane(s.leg.a, s.leg.b) - s.leg.d, ways(G.map, s.leg.b)]], shy = danger(G, s.side); let best = null; for (const n of G.nodes) { if (!n.seen[s.side] || n.id === s.at || shy(n.id) || from.some((o) => Math.hypot(o.x - n.x, o.y - n.y) < FIGHT.near * 1.5)) continue; const d = Math.min(...W.map(([a, w]) => a + w.d[n.id])); if (!best || d < best.d) best = { d, id: n.id }; } if (best) { s.queue = []; s.goal = null; s.dare = null; steer(G, s, best.id); } }

const length = (G, p) => { let d = 0; for (let i = 1; i < p.length; i++) d += G.map.lane(p[i - 1], p[i]); return d; };
export const detour = (G, u, to) => { const a = route(G, u, to), b = route(G, u, to, -1); return a && b ? lasts(G, a.d / speedOf(G, u)) - lasts(G, b.d / speedOf(G, u)) : 0; }; // years lost by going round raiders
export const years = (G, u, to) => { const r = route(G, u, to); return r ? lasts(G, r.d / speedOf(G, u)) : null; };
// An order to the system. more: it goes on the end of the list instead of replacing it. Flying to a place under guard means that you want that fight.
export function send(G, i, to, { more = false, keep = false } = {}) { const s = G.sys[i]; if (G.fight || G.over) return false; if (more && (s.path.length || s.leg)) { if ((s.queue.at(-1) ?? s.path.at(-1) ?? s.leg?.b) !== to) s.queue.push(to); return true; } if (!keep) { s.queue = []; s.goal = null; } s.hunt = null; delete s.through; if (!steer(G, s, to)) return false; s.dare = to != null && guarded(G, to) ? to : null; return true; }
export let engage = (G, i) => { const s = G.sys[i]; if (G.fight || s.at == null || !guarded(G, s.at) || out(s)) return false; s.dare = s.at; s.shun = null; return true; }; // standing among guards you once lost to: attack them now
// As near as it can get to any spot on the map, seen or not. It looks again wherever it arrives, because it sees further from there.
export const nearest = (G, i, x, y) => { let b = null; for (const n of G.nodes) if (n.seen[i]) { const d = Math.hypot(n.x - x, n.y - y); if (!b || d < b.d) b = { d, id: n.id }; } return b?.id; };
export function seek(G, i, u, x, y, first = true) { const far = (n) => Math.hypot(n.x - x, n.y - y); let best = null; for (const n of G.nodes) if (n.seen[i] && (!best || far(n) < far(best))) best = n; if (first) { u.queue = []; u.goal = { x, y, d: 1e9 }; } if (!best || far(best) > u.goal.d - .01) { u.goal = null; return false; } u.goal.d = far(best); if (best.id === u.at) { u.goal = null; return first; } const ok = u.rings ? send(G, i, best.id, { keep: true }) : sendProbe(G, i, u.n, best.id, { keep: true }); if (!ok) u.goal = null; return ok; }
const onward = (G, i, u) => { if (u.goal) return seek(G, i, u, u.goal.x, u.goal.y, false); while (u.queue.length) { const to = u.queue.shift(); if (to !== u.at && (u.rings ? send(G, i, to, { keep: true }) : sendProbe(G, i, u.n, to, { keep: true }))) return true; } return false; };
function steer(G, s, to) { if (to == null) { s.path = []; return true; } const r = route(G, s, to); if (r?.back && FIGHT.meet && s.hunt == null && !own(G, s.side) && to === (s.path.at(-1) ?? s.leg.b)) return true; /* a rival that decides once more for the place it is flying to does not turn round for it: mind() does, when somebody comes near */ return r ? take(G, s, r) : false; }
function take(G, s, r) { if (r.back) { if (FIGHT.meet && s.hunt != null) s.turned = G.t; const { a, b, d } = s.leg; s.leg = { a: b, b: a, d: G.map.lane(a, b) - d }; r.path = r.path.slice(1); } else if (s.at == null) r.path = r.path.slice(1); s.path = r.path; return true; }
// truce: raiders leave it alone. calm[j]: it and side j leave each other alone, because those two just fought. Nobody else is bound by it.
export const calm = (a, b) => (a.raider || b.raider ? (a.raider ? b : a).truce : Math.max(a.calm[b.side], b.calm[a.side]));
// Why a chase cannot start, or null: 'calm' you two just fought, 'dark' they have no planet lit, 'self' you have none.
export const noHunt = (G, i, j) => { const s = G.sys[i], f = prey(G, j); return !f || G.fight ? 'gone' : !f.raider && calm(s, f) > 0 ? 'calm' : out(f) ? 'dark' : out(s) ? 'self' : null; };
export function hunt(G, i, j) { const s = G.sys[i]; if (noHunt(G, i, j)) return false; const was = s.hunt; s.hunt = j; s.queue = []; s.goal = null; s.dare = null; s.plot = 0; delete s.through; if (!follow(G, s)) { s.hunt = null; return false; } if (was !== j) tell(G, 'hunt', { side: i, on: j }); return true; }
// ---- The straight chase (Brian, 2026-12-29): the shortest way to where its prey is now. It leaves the way it is on only when another has become clearly shorter (CLEAR), so it does not swing to and fro. Until then a chase aimed at where its prey was going to be, and flew away from somebody one lane off (year 78 of Kelly's game).
const CLEAR = { share: .12, least: 3 };
// blunt: past everybody, guards and systems alike. Gives the way on and the way back or round, each with its length (d) and what it is weighed at (w: what is to be gone round makes it dear).
function straight(G, s, f, blunt = false) {
  const i = blunt || s.blind || s.through ? -1 : s.side, bad = danger(G, i), F = i >= 0 && FIGHT.meet ? scare(G, s) : null, L = G.map.lane, ends = f.leg ? [[f.leg.a, f.leg.d, f.leg.b], [f.leg.b, L(f.leg.a, f.leg.b) - f.leg.d, f.leg.a]] : [[f.at, 0, null]], goal = new Set(ends.map((e) => e[0])), shy = F ? (id) => bad(id) || F.nodes.has(id) : bad;
  const from = (n) => { let b = null; for (const [to, d, next] of ends) { const w = calmly(G, i, n, to, shy, F?.lanes), p = w.path(to); if (p && (!b || w.d[to] + d < b.w)) b = { w: w.d[to] + d, d: length(G, p) + d, path: next == null ? p : [...p, next] }; } return b; };
  const toll = (a, b) => (!goal.has(b) && shy(b) ? 300 : 0) + (F?.lanes.has(a + ',' + b) ? 300 : 0), via = (n, d, x, o) => { const b = from(n); return b && { ...o, w: b.w + d + x, d: b.d + d, path: b.path }; };
  if (s.at != null) { const best = via(s.at, 0, 0, {}), n = s.path[0], on = n == null ? null : via(n, L(s.at, n), toll(s.at, n), {}); return { best: best && { ...best, path: best.path.slice(1) }, on }; }
  const { a, b, d } = s.leg, graze = (id) => (F?.on.length && grazes(F.on, s, G.nodes[id]) ? 300 : 0) + (!goal.has(id) && shy(id) ? 300 : 0), on = via(b, L(a, b) - d, graze(b), {}), back = via(a, d, graze(a), { back: true }); return { on, best: !on || (back && back.w < on.w) ? back : on };
}
function after(G, s, f) {
  if (f.leg && s.leg && ((s.leg.a === f.leg.a && s.leg.b === f.leg.b) || (s.leg.a === f.leg.b && s.leg.b === f.leg.a))) { const mine = s.leg.d, L = G.map.lane(s.leg.a, s.leg.b), his = s.leg.a === f.leg.a ? f.leg.d : L - f.leg.d; if (his < mine) s.leg = { a: s.leg.b, b: s.leg.a, d: L - mine }; s.path = []; return true; }
  if (f.at != null && s.at === f.at) { s.path = []; return true; }
  if (s.leg && G.t < (s.plot ?? 0)) return true; const first = !s.plot; s.plot = G.t + .1; const { best, on } = straight(G, s, f); if (!best) return false;
  return take(G, s, !first && on && !(best.w < on.w * (1 - CLEAR.share) && best.w < on.w - CLEAR.least) ? on : best);
}
// What a chase goes round on purpose, for the page: the raiders and systems on the straight way that it would lose to, and how much longer its way is, in years. Null when it goes straight.
export function around(G, i = 0) {
  const s = G.sys[i], f = s.hunt == null || G.fight ? null : prey(G, s.hunt); if (!f || !FIGHT.direct || noHunt(G, i, s.hunt) || s.through) return null; const a = straight(G, s, f), b = straight(G, s, f, true).best, way = a.on ?? a.best; if (!way || !b || way.d < b.d + .5) return null;
  const F = FIGHT.meet ? scare(G, s) : null, bad = danger(G, i), P = [{ x: s.x, y: s.y }, ...b.path.map((id) => G.nodes[id])], by = b.path.filter((id) => bad(id)).map((id) => ({ node: id })); if (F) for (const o of G.sys) if (o !== s && calm(s, o) < 3 && fears(G, s, o)) { const c = [{ x: o.x, y: o.y, r: FIGHT.near + .5 }, ...(o.path.length ? [{ ...G.nodes[o.path.at(-1)], r: FIGHT.near + .5 }] : [])]; if (P.some((p, k) => k && grazes(c, P[k - 1], p))) by.push({ side: o.side }); }
  return by.length ? { by, years: lasts(G, way.d / speedOf(G, s)) - lasts(G, b.d / speedOf(G, s)) } : null;
}
export let straightOn = (G, i = 0) => { const s = G.sys[i]; if (s.hunt == null) return false; s.through = true; s.plot = 0; return follow(G, s); }; // through whatever lies on the way
// The older chase, kept for FIGHT.direct: 0. Where to meet it: along the lane it is on, else the first place on its way that the hunter reaches no later, else right behind it. Near its prey it is the faster one; from farther off it may never catch somebody who keeps moving.
function follow(G, s) {
  const f = prey(G, s.hunt), no = noHunt(G, s.side, s.hunt); if (no) { const on = s.hunt; s.hunt = null; s.path = []; tell(G, 'lost', { side: s.side, on, why: no }); return false; }
  if (FIGHT.direct > (G.auto || s.side ? 1 : 0)) return after(G, s, f);
  if (f.at != null && !f.path.length) { if (s.at === f.at) { s.path = []; return true; } if (s.path.at(-1) === f.at || (!s.path.length && s.leg?.b === f.at)) return true; return steer(G, s, f.at); }
  if (f.leg && s.leg && ((s.leg.a === f.leg.a && s.leg.b === f.leg.b) || (s.leg.a === f.leg.b && s.leg.b === f.leg.a))) { const mine = s.leg.d, L = G.map.lane(s.leg.a, s.leg.b), his = s.leg.a === f.leg.a ? f.leg.d : L - f.leg.d; if (his < mine) { s.leg = { a: s.leg.b, b: s.leg.a, d: L - mine }; } s.path = []; return true; }
  if (f.leg && s.at != null && (s.at === f.leg.a || s.at === f.leg.b)) return steer(G, s, s.at === f.leg.a ? f.leg.b : f.leg.a);
  const goes = f.path.at(-1) ?? f.leg?.b ?? f.at; if (s.leg && G.t < (s.plot ?? 0) && (!FIGHT.hold || s.goes === goes)) return true; s.plot = G.t + .4; if (FIGHT.hold) s.goes = goes; // between two places it does not change its mind at every step, but at once when its prey turns elsewhere
  const v = speedOf(G, f), stops = f.leg ? [f.leg.b, ...f.path] : f.path.slice(); let d = f.leg ? G.map.lane(f.leg.a, f.leg.b) - f.leg.d : G.map.lane(f.at, stops[0]), to = stops[0];
  for (let k = 0; k < stops.length; k++) { if (k) d += G.map.lane(stops[k - 1], stops[k]); if ((years(G, s, stops[k]) ?? 99) <= (f.raider ? d / v : lasts(G, d / v))) { to = stops[k]; break; } }
  if (s.at === to) { s.path = []; return true; } return steer(G, s, to);
}
// How a chase would go if they hold their course and then stay where it ends: years until the fight (null: not within 25), how many places away they are, and whether they could keep away for ever by moving on. Played through on stand-ins; raiders and other systems on the way are left out.
export function chaseTime(G, i, j) {
  const s = G.sys[i], f = prey(G, j), stand = (u, o) => ({ ...u, path: u.path.slice(), leg: u.leg && { ...u.leg }, queue: [], goal: null, blind: true, ...o }), S = stand(s, { hunt: j, plot: 0 }), F = stand(f, { hunt: null }), g = { ...G, fight: null, news: [], sys: G.sys.map((x) => (x === s ? S : x === f ? F : x)), raiders: G.raiders.map((x) => (x === f ? F : x)) }, n = places(G, s, f), v = paceOf(G, f), o = { places: n, near: close(G, s, f), slow: paceOf(G, s) <= v * 1.001, moving: !!(f.leg || f.path.length), years: null };
  for (const t0 = G.t; g.t - t0 < 25; g.t += .1) { if (between(S, F) < FIGHT.near) { o.years = g.t - t0; break; } if (!follow(g, S)) break; if (S.path.length || S.leg) move(g, S, speedOf(g, S) * .1); if (F.path.length || F.leg) move(g, F, paceOf(g, f) * .1); } return o;
}
// Years a rival reckons with for a chase, or null for one it should not begin: it gives up after nine years (huntTill), so it wants to be there well before. Until 2026-12-28 every chase was the faster one, and it only looked at the distance d.
// any: late in the game it may be however long, if it still gets there before the end (Brian, 2026-12-28; wits.js says from when, and whether it is worth it).
export const LONG = 7;
export const reach = (G, i, j, d, any = false) => { if (FIGHT.gain > 90) return d / 9; const c = chaseTime(G, i, j); return c.years == null || (c.years > LONG && !(any && G.t + c.years < TIME.years - .5)) ? null : c.years; };
export function sendProbe(G, i, n, to, { more = false, keep = false } = {}) {
  const s = G.sys[i], p = s.probes[n]; if (G.over) return false; if (more && (p.path.length || p.leg)) { if ((p.queue.at(-1) ?? p.path.at(-1) ?? p.leg?.b) !== to) p.queue.push(to); return true; } if (!keep) { p.queue = []; p.goal = null; }
  const from = p.at ?? (p.leg.d > G.map.lane(p.leg.a, p.leg.b) / 2 ? p.leg.b : p.leg.a), w = ways(G.map, from).path(to); if (!w) return false; if (p.at != null) p.path = w.slice(1); else if (from === p.leg.b) p.path = w.slice(1); else { p.leg = { a: p.leg.b, b: p.leg.a, d: G.map.lane(p.leg.a, p.leg.b) - p.leg.d }; p.path = w.slice(1); } p.to = to; return true;
}
export const probeYears = (G, p, to) => { const from = p.at ?? p.leg.b, w = ways(G.map, from).d[to], x = p.at != null ? 0 : G.map.lane(p.leg.a, p.leg.b) - p.leg.d; return (w + x) / probeSpeed(); };
// What a probe with nothing to do would look at next: the nearest unknown light, an old beacon, or the edge of what is known. like: an element it would rather have. wide: it also flies into the dark, as yours always do; the probes of a rival only since 2026-12-31 (`look` in wits.js): before, they flew to lights their system had seen, and three quarters of the time a rival knew of no free legendary world at all.
export function scout(G, i, p, like = null, wide = !i) {
  const s = G.sys[i], others = s.probes.filter((q) => q !== p), taken = (id) => others.some((q) => q.to === id || q.queue.includes(id)); let best = null; const add = (n, v) => { if (!best || v < best.v) best = { v, n }; };
  for (const n of G.nodes) { if (n.id === p.at || taken(n.id)) continue; if (n.world && n.taken < 0 && n.seen[i] && !n.known[i] && !n.found?.[i] && (!n.heart || G.heart)) add(n, probeYears(G, p, n.id, s) / (like && byId[n.world].kinds[0] === like ? 1.6 : 1)); if (COMET.probes && n.comet && n.seen[i]) { const y = probeYears(G, p, n.id, s); if (y <= n.comet.till - G.t - .3 && y <= 5) add(n, y * 1.1); } if (!i && n.type === 'beacon' && n.seen[i] && !n.read?.[i]) add(n, probeYears(G, p, n.id, s) * 1.1); if (wide && n.seen[i] && !(COMET.probes && n.comet) && n.to.some((q) => !G.nodes[q].seen[i])) add(n, 6 + probeYears(G, p, n.id, s) * 1.5); }
  return best ? sendProbe(G, i, p.n, best.n.id) : false;
}
// Moves it; returns the places it reached.
function move(G, u, step) { const got = []; while (step > 0) { if (u.at != null) { if (!u.path.length) break; u.leg = { a: u.at, b: u.path.shift(), d: 0 }; u.last = u.at; u.at = null; } const L = G.map.lane(u.leg.a, u.leg.b), go = Math.min(step, L - u.leg.d); u.leg.d += go; step -= go; if (L - u.leg.d < 1e-6) { u.at = u.leg.b; u.leg = null; got.push(u.at); if (u.raider || u.rings) break; } } if (u.at != null) { u.x = G.nodes[u.at].x; u.y = G.nodes[u.at].y; } else { const a = G.nodes[u.leg.a], b = G.nodes[u.leg.b], k = u.leg.d / Math.max(1e-6, G.map.lane(u.leg.a, u.leg.b)); u.x = a.x + (b.x - a.x) * k; u.y = a.y + (b.y - a.y) * k; } return got; }

// ---- Worlds
export const wildPop = (G) => 1 + Math.floor(G.t / POP.wild);   // how many people a world nobody took has by now
export const planets = (s) => live(s).length;
export const free = (s) => planets(s) < 6;
export const owned = (s) => live(s).reduce((a, x) => a + 1 + (x.p.b ? 1 : 0) + (x.p.great ? 1 : 0), 0);
export const thrift = (s) => { const n = read(s).sets.energy; return n > 2 ? SIX.cost[1] : n > 1 ? SIX.cost[0] : 1; };
const cost = (s, base, times) => Math.round(base * (s.ease ?? 1) * times * thrift(s)), older = (s) => Math.pow(PRICE.more, Math.max(0, owned(s) - 1));
// Worlds grow dearer with the worlds you have taken, buildings with nothing (Brian, 2026-12-30). s.spent: what every world taken in this game costs in the price list, added up.
export const climbOf = (s, more = 0) => (PRICE.climb ? 1 + PRICE.climb * ((s.spent ?? 0) + more) / 100 : older(s));   // how many times the list price a world costs. more: as if that much more had been taken
export const priceOf = (id, s, more = 0) => (s.freed && s.freed === id ? 0 : cost(s, PRICE[byId[id].rarity], climbOf(s, more)));
export const listPrice = (s, rarity) => cost(s, PRICE[rarity], climbOf(s));
// p: the planet it stands on
export const buildPrice = (s, p, great = false) => sitePrice(s, worldOf(p).rarity, great);
export const sitePrice = (s, rarity, great = false) => cost(s, (SITE.on ? SITE[rarity][+great] : great ? PRICE.great : PRICE.build) * (1 - (read(s).T.cheap ?? 0)), SITE.on ? 1 : older(s));
export function survey(G, i, id) { const n = G.nodes[id], s = G.sys[i]; if (n.known[i] || !n.world || !(n.found?.[i] || s.at === id || s.probes.some((p) => p.at === id))) return {}; return reveal(G, i, n); }
function reveal(G, i, n) { const s = G.sys[i], got = {}; n.known[i] = true; if (read(s).T.survey) { got.science = get(s, 'science', Math.round(6 + G.t * .5)); } if (read(s).T.prospect) got.energy = get(s, 'energy', grows(MORE.prospect, G.t)); return got; }
export const canSurvey = (G, i, id) => { const n = G.nodes[id]; return !!n.world && n.taken < 0 && !n.known[i] && (!n.heart || G.heart) && (G.sys[i].at === id || G.sys[i].probes.some((p) => p.at === id) || !!n.found?.[i]); };
export const guarded = (G, id) => { const n = G.nodes[id]; return (!!n.guardK && !n.done) || G.raiders.some((r) => r.guard === id); };
export const takeable = (G, i, id) => { const n = G.nodes[id]; return !!n?.world && n.taken < 0 && n.known[i] && !guarded(G, id) && (!n.heart || G.heart) && !(n.hold?.[i] > G.t) && (!gated(n) || (n.gate?.side === i && n.gate.open)); };
// The planet as it would arrive: with the people it has, and with the people and the moon of the one it replaces. The building of that one is lost. No planet carries a moon of an element it has itself, where it would do nothing (Brian, 2026-12-31: "let's just kick off that moon from cynosure since it does nothing", then "we should also kick off any moon that overlaps with the planet that already has that moon type"): it goes back to the spare ones. Cynosure has every element, so it never carries one.
export const takesMoon = (id, k) => !byId[id].kinds.includes(k);
export function arrival(G, s, id, gone = null) { const n = G.nodes.find((x) => x.world === id && x.taken < 0), p = planet(id, { took: G.t, pop: (n?.left ?? (n?.heart ? 6 : wildPop(G))) + (read(s).T.settle ?? 0) }); if (gone) { if (!SITE.lost) { p.b = gone.b; p.great = gone.great; } p.moon = takesMoon(id, gone.moon) ? gone.moon : null; p.pop = Math.max(p.pop, gone.pop); p.food = gone.food; } return p; }
export const shift = (rings, ring) => { const o = [0, 1, 2, 3, 4, 5].filter((r) => !rings[r]).sort((a, b) => Math.abs(a - ring) - Math.abs(b - ring))[0]; rings[o] = rings[ring]; rings[ring] = null; };
// Takes the world where the system stands. ring: where it goes. With six planets, the one on that ring is left behind; otherwise it moves to the nearest free ring.
export function capture(G, i, ring) {
  const s = G.sys[i], id = s.at, n = G.nodes[id]; if (id == null || G.fight || !takeable(G, i, id)) return false; const gone = free(s) ? null : s.rings[ring]; if (!free(s) && !gone) return false;
  const c = priceOf(n.world, s); if (s.energy < c) return false; s.energy -= c; const w = byId[n.world]; s.spent = (s.spent ?? 0) + PRICE[w.rarity]; const p = arrival(G, s, n.world, gone); if (gone) s.rings[ring] = null; else if (s.rings[ring]) shift(s.rings, ring);
  s.rings[ring] = p; s.dirty = true; p.hp = read(s).at[ring].wall; n.taken = i; tell(G, 'took', { side: i, id: w.id, node: id }); const g = w.eco.gift; if (g && !s.gifts[w.id]) for (const [k, v] of Object.entries(g)) get(s, k, v); s.gifts[w.id] = 1;
  if (gone?.moon && !p.moon) { s.moons.push(gone.moon); tell(G, 'moonOff', { side: i, id: gone.id, on: p.id, moon: gone.moon }); }
  if (gone) { n.world = gone.id; n.taken = -1; n.known[i] = true; n.left = 1; } return true;
}
// Whatever a system gets at once comes through get: raised by its technologies and its sets like all it earns (EARN in data.js), and Energy counts for The Long Loan. v: before that; by: how many times as much, where it was worked out earlier. Returns what it got.
export const gets = (s, k, v, by = lift(s, k)) => (EARN.all ? Math.round(v * by) : v), loanOf = (s, v) => (EARN.all ? Math.round(v * (read(s).T.bank ?? 0)) : 0); // what it would get; the Prestige the loan adds to so much Energy, which nothing raises again
export function get(s, k, v, by) { const n = gets(s, k, v, by); give(s, k, n); if (k === 'energy') s.score += loanOf(s, n); return n; }
export function give(s, k, v) { if (k === 'energy') s.energy += v; if (k === 'science') s.science += v; if (k === 'prestige') s.score += v; if (k === 'food') { const q = [s.hub, ...(EARN.all ? read(s).on : live(s)).map((x) => x.p)]; /* evenly, to every place with light, as each year's Food */ for (const p of q) p.food += v / q.length; } }
export function build(G, i, ring, b) { const s = G.sys[i], p = s.rings[ring]; if (!p || p.b || p.dark || G.fight) return false; const c = buildPrice(s, p); if (s.energy < c) return false; s.energy -= c; keepShare(s, ring, () => { p.b = b; }); return true; }
export function makeGreat(G, i, ring) { const s = G.sys[i], p = s.rings[ring]; if (!p?.b || p.great || p.dark || G.fight) return false; const c = buildPrice(s, p, true); if (s.energy < c) return false; s.energy -= c; keepShare(s, ring, () => { p.great = true; }); tell(G, 'great', { side: i, id: p.id, b: p.b }); return true; }
export function raze(G, i, ring) { const s = G.sys[i], p = s.rings[ring]; if (!p?.b || p.dark || G.fight) return false; keepShare(s, ring, () => { p.b = null; p.great = false; }); return true; }
const keepShare = (s, ring, f) => { const L = read(s).L.map((x) => [x.p, x.p.hp / x.wall]); f(); s.dirty = true; const I = read(s); for (const [p, k] of L) { const x = I.L.find((y) => y.p === p); if (x) p.hp = Math.min(1, k) * x.wall; } void ring; };
export function setMoon(G, i, ring, k) { const s = G.sys[i], p = s.rings[ring], j = s.moons.indexOf(k); if (!p || j < 0 || G.fight || !takesMoon(p.id, k)) return false; s.moons.splice(j, 1); if (p.moon) s.moons.push(p.moon); keepShare(s, ring, () => { p.moon = k; }); return true; }
export function order(G, i, rings) { const s = G.sys[i]; if (G.fight || rings.length !== 6 || rings.filter(Boolean).length !== planets(s) || rings.some((p) => p && !s.rings.includes(p))) return false; keepShare(s, 0, () => { s.rings = rings.slice(); }); return true; }
// The calling of the capital: chosen once, from year CALL.from on, then raised, level by level.
export const callPrice = (s) => Math.round((CALL.cost[s.call ? s.call.lv : 0] ?? 0) * (s.ease ?? 1) * thrift(s));
export function setCall(G, i, k) { const s = G.sys[i]; if (s.call || G.t < CALL.from || !CALLINGS[k] || G.fight) return false; keepShare(s, 0, () => { s.call = { k, lv: 1 }; }); tell(G, 'called', { side: i, call: k, lv: 1 }); return true; }
export function raiseCall(G, i) { const s = G.sys[i]; if (!s.call || s.call.lv >= CALL.cost.length || G.fight) return false; const c = callPrice(s); if (s.energy < c) return false; s.energy -= c; keepShare(s, 0, () => { s.call = { ...s.call, lv: s.call.lv + 1 }; }); tell(G, 'called', { side: i, call: s.call.k, lv: s.call.lv }); return true; }

// ---- Technologies
// With Breakthrough every fifth one is free: the fifth, the tenth and so on, also when six Science bring two at a time and the count steps over it.
export const freeNext = (s) => { const I = read(s), n = s.tech.length; return !!I.T.free && Math.floor((n + (I.sets.science > 2 ? 2 : 1)) / MORE.free) > Math.floor(n / MORE.free); };
export const techPrice = (s) => (freeNext(s) ? 0 : Math.round(TECH.first * Math.pow(TECH.more, s.tech.length)));
// What a comet brings this system before anything raises it: twice as much with Comet Catchers.
export const cometFor = (s, res, t) => cometGives(res, t) * (read(s).T.comets ? MORE.comets : 1);
export function offerFor(G, s) { // the more of a trait you carry, the likelier its technologies; never two of the same trait
  const I = read(s), n = I.sets.science > 1 ? 4 : 3, late = s.tech.length >= TECH.tier, L = TECHS.filter((t) => !s.tech.includes(t.id) && (t.tier === 1 || late)), o = []; const weight = (t) => (t.tag ? .25 + 1.6 * Math.pow(I.n[t.tag], 1.4) : 1.1) * (t.tier === 2 ? 1.5 : 1);
  while (o.length < n) { const P = L.filter((t) => !o.includes(t) && !(t.tag && o.some((x) => x.tag === t.tag)) && !(t.war && o.some((x) => x.war))); if (!P.length) break; let r = G.rnd() * P.reduce((a, t) => a + weight(t), 0); o.push(P.find((t) => (r -= weight(t)) <= 0) ?? P.at(-1)); } return o.map((t) => t.id);
}
export function learn(G, i, id) { const s = G.sys[i]; if (!s.offer?.includes(id)) return false; const rest = s.offer.filter((t) => t !== id), two = read(s).sets.science > 2 && rest.length ? rest[Math.floor(G.rnd() * rest.length)] : null; s.offer = null; keepShare(s, 0, () => { s.tech = [...s.tech, id, ...(two ? [two] : [])]; }); tell(G, 'learned', { side: i, id }); if (two) tell(G, 'learned', { side: i, id: two, extra: true }); return true; }

// ---- Raiders: small systems of hollow worlds
// How strong they are for whoever they will meet: trial fights find where it would be even, and they get a share of the way there. Growing strong still pays, but never makes them harmless.
function* toughen(G, r, prey, share) { const W = r.rings.filter(Boolean).map((p) => p.w), at = W.map((w) => [w.war.pow, w.hull]), put = (k) => { W.forEach((w, i) => { w.war.pow = at[i][0] * k; w.hull = at[i][1] * k; }); r.dirty = true; fresh(r); }, me = copy(prey); for (const p of me.rings) if (p) p.dark = 0; fresh(me); let lo = 1, hi = 1; while (hi < 4000 && trial(me, r).margin > 0) { yield; lo = hi; hi *= 2.2; put(hi); } if (hi === 1) return; for (let i = 0; i < 4; i++) { yield; const m = Math.sqrt(lo * hi); put(m); if (trial(me, r).margin > 0) lo = m; else hi = m; } put(Math.max(1, Math.pow(lo, RAID.match.keep) * share)); }
// Strong raiders are sized by the number everybody sees: their Strength is this share of the middle one of the five systems, each counted with all its planets lit. A trial fight against one system alone would make them easy or hard by the luck of its elements.
function* level(G, r, share) {
  const all = []; for (const s of G.sys) { const c = copy(s); for (const p of c.rings) if (p) p.dark = 0; c.dirty = true; all.push(yield* mightRun(c)); } const want = Math.max(20, all.sort((a, b) => a - b)[Math.floor(SIDES / 2)] * share), W = r.rings.filter(Boolean).map((p) => p.w), at = W.map((w) => [w.war.pow, w.hull]), put = (k) => { W.forEach((w, i) => { w.war.pow = at[i][0] * k; w.hull = at[i][1] * k; }); r.dirty = true; fresh(r); return mightRun(r); };
  let k = 1, m = yield* put(1), by = 1.5; for (let i = 0; i < 5 && Math.abs(m / want - 1) > .03; i++) { const q = k * Math.min(20, Math.max(.05, Math.pow(want / m, 1 / by))), n = yield* put(q); if (Math.abs(Math.log(q / k)) > .02 && n !== m) by = Math.min(4, Math.max(.6, Math.log(n / m) / Math.log(q / k))); k = q; m = n; } r.power = Math.round(m);
}
const RAW = { heat: 'Cinders', cold: 'Shards', shadow: 'Husks', light: 'Lamps', water: 'Bloom' };
const middle = (G) => G.sys.slice().sort((a, b) => lately(G, a) - lately(G, b))[Math.floor(SIDES / 2)];
export const raider = (...a) => time('made', () => whole(raiderRun(...a)));
function* raiderRun(G, node, mul = 1, guard = null, extra = 0, prey = null, even = null) { // measured against the middle one of all systems, so being weak is dangerous and being strong is safe
  if (prey) { for (const s of G.sys) yield* latelyRun(G, s); prey = middle(G); }
  const k = Object.keys(RAW)[guard != null ? (guard * 7 + G.seed) % 5 : Math.floor(G.rnd() * 5)], t = extra ? Math.max(G.t, RAID.old) : G.t, n = Math.min(6, RAID.size[0] + Math.floor(t / RAID.size[1]) + extra), rings = Array(6).fill(null), id = 'r' + G.nextRaid++; for (let i = 0; i < n; i++) { const w = { id: `${id}-${i}`, name: RAW[k], rarity: 'common', climate: null, kinds: [k], res: [], rules: [], eco: null, war: { el: [k], pow: (RAID.power[0] + RAID.power[1] * t) * mul }, hull: (RAID.hull[0] + RAID.hull[1] * t) * mul, traits: [], look: (Math.floor(G.rnd() * 3)) }; rings[5 - i] = { ...planet(w.id), w }; }
  const N = G.nodes[node], r = { raider: true, id, side: 9, name: RAW[k], kind: k, rings, dirty: true, at: node, path: [], leg: null, x: N.x, y: N.y, guard, born: t, truce: 0, last: node, loose: guard == null ? ROAMERS[Math.floor(G.rnd() * ROAMERS.length)] : null }; fresh(r); if (even != null) yield* level(G, r, even); else if (prey && G.t > 3) yield* toughen(G, r, prey, guard == null ? RAID.match.roam[0] + G.rnd() * RAID.match.roam[1] : RAID.match[node === 0 ? 'heart' : extra ? 'legend' : 'camp']); G.raiders.push(r); return r;
}
function* raids(G) {
  for (const n of G.nodes) if (!n.guardMade && ((n.type === 'camp') || (n.world && !n.heart && G.map.legends.includes(n.id)))) { n.guardMade = true; n.guardK = n.type === 'camp' ? RAID.camp : RAID.legend; }
  if (G.t >= G.raid) { const first = G.raid === RAID.from; G.raid += sizeOf(G).raid ?? RAID.every; for (let k = 0; k < SIDES; k++) { const camps = G.nodes.filter((n) => n.type === 'camp' && !n.done && (n.id - 1) % SIDES === k); if (!camps.length || G.raiders.filter((r) => !r.guard).length >= (sizeOf(G).bands ?? 2 * SIDES)) continue; const at = camps[Math.floor(G.rnd() * camps.length)], prey = G.sys.slice().sort((a, b) => between(a, at) - between(b, at))[0], r = yield* timed('made', raiderRun(G, at.id, 1, null, 0, prey)); r.roam = 0; r.eager = first; } }
}
// Guards are made when somebody comes near, as strong as the year asks for.
function* guards(G, s) { if (s.at == null && !s.leg) return; const ids = s.at != null ? near(G, s.at, 1).keys() : [s.leg.b]; for (const id of ids) { const n = G.nodes[id]; if (n.guardK && !n.done && !G.raiders.some((r) => r.guard === id)) yield* timed('made', raiderRun(G, id, n.guardK, id, n.guardK > 1 ? 1 : 0, s)); } }

// The gate of the Heart (Brian, 2026-12-25: "so other players have some time to react and try and contest you taking it"). Once the guards are beaten, one system at a time can open it, by staying there for TIME.gate years; everyone is told. Leaving, or losing a fight there, throws the count away, and who lost has to leave before trying again.
// Whether the Heart still lies in the middle. Once somebody has taken it, the planet left in its place is a world like any other, and the gate that was opened for the Heart means nothing any more.
// Only the middle has a gate: Cynosure left behind anywhere else is taken like any world (Brian, 2027-01-01).
export const gated = (n) => !!n.heart && n.world === HEART;
export const heartHere = (G) => G.nodes[0].world === HEART && G.nodes[0].taken < 0, heartGate = (G) => (heartHere(G) ? G.nodes[0].gate : null);
export const gateLeft = (G) => { const g = G.nodes[0].gate; return g ? Math.max(0, TIME.gate - g.t) : null; };
function gate(G, dt) { const n = G.nodes[0]; for (const s of G.sys) if (s.barred && s.at !== 0) s.barred = false; if (!G.heart || n.world !== HEART || n.taken >= 0 || guarded(G, 0)) return; const stays = (s) => s.at === 0 && !s.path.length && !s.barred && !out(s);
  if (n.gate && !stays(G.sys[n.gate.side])) shutGate(G); if (!n.gate) { const s = G.sys.filter(stays).sort((a, b) => might(b) - might(a))[0]; if (!s) return; n.gate = { side: s.side, t: 0, open: false }; tell(G, 'gate', { side: s.side }); }
  n.gate.t += dt; if (!n.gate.open && n.gate.t >= TIME.gate) { n.gate.open = true; tell(G, 'gateOpen', { side: n.gate.side }); } }
function shutGate(G) { const g = G.nodes[0].gate; if (!g) return; G.nodes[0].gate = null; tell(G, 'gateLost', { side: g.side }); }

// What beating raiders pays in Energy, before anything raises it. winsOf: what a world pays for a won fight, by the people on it.
export const prizeOf = (G, guard) => Math.round(RAID.prize[0] + RAID.prize[1] * G.t + (guard ? 10 : 0)), winsOf = (s, x) => Object.entries(x.w.eco?.win ?? {}).map(([k, v]) => [k, Math.round(v * (1 + (x.p.pop - 1) * read(s).each))]);
// What a camp holds, for whoever beats it.
// What a wreck holds and what a camp holds besides its loot, and how many times as much of all of it a system gets (for the rivals, which weigh a camp as a whole).
export const giftOf = (G, n) => Math.round(n.gift * (1 + G.t / 30)), campLift = (G, s, n) => { if (!EARN.all) return 1; const e = prizeOf(G, true), res = n.loot in RES, l = res ? lootOf(G, n) : e; return (e * lift(s, 'energy') + l * (res ? lift(s, n.loot) : 1)) / (e + l); };
export const lootOf = (G, n) => { const [a, b] = LOOT[n.loot] ?? [0, 0]; return Math.round(a + b * G.t); };
function loot(G, s, n, kind, pays, pay) { const k = n.loot, v = lootOf(G, n), i = s.side; pays.loot = k; if (k === 'moon') { s.moons.push(kind); pays.moon = kind; } else if (k === 'people') { s.hub.pop += v; s.dirty = true; pays.people = v; } else if (k === 'maps') { const L = G.nodes.filter((q) => q.world && q.taken < 0 && !q.known[i] && !q.found?.[i] && !q.heart).sort((a, b) => between(a, s) - between(b, s)).slice(0, v); pays.maps = L.map((q) => q.id); for (const q of L) { q.seen[i] = true; (q.found ??= each(false))[i] = true; } } else pay(k, v); }

// ---- One step of time
const RANGE = FIGHT.reach; export const between = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
// A fight. Years stand still while it lasts. One without the first player is settled at once.
export function startFight(G, a, b) { const f = { a, b, t: 0, id: `${a.id ?? a.side}-${b.id ?? b.side}`, mine: a.side === 0 || b.side === 0, ...(!a.raider && !b.raider && a.hunt !== b.side && b.hunt !== a.side ? { met: true } : {}) }; if (ear?.G === G) ear.fight(a, b); a.took = b.took = a.paid = b.paid = 0; a.hunted = b.hunted = false; square(a, b); ready(a); ready(b); a.fight = b.fight = f; if (f.mine && !G.auto) { G.fight = f; tell(G, 'fight', { f }); return f; } tell(G, 'fight', { f }); time('fights', () => { while (!step(G, f, FIGHT.step)); }); return f; }
function step(G, f, dt) { const { a, b } = f; moment(a, b, dt, f.t, a.acts, b.acts); f.t += dt; if (out(a) || out(b)) { endFight(G, f, settled(a, b)); return true; } if (f.t >= FIGHT.longest) { endFight(G, f, leftOf(a) >= leftOf(b) ? 0 : 1, 'time'); return true; } return false; }
// Always in whole steps, however fast the device draws: rest is the part of a step still to come (view.js draws the planets that far on). Otherwise the same fight could end differently on another device, and from what the forecast said.
export const fightStep = (G, dt) => time('fights', () => { const f = G.fight; if (!f) return; f.rest = (f.rest ?? 0) + dt; while (f.rest > FIGHT.step - 1e-6) { f.rest -= FIGHT.step; if (step(G, f, FIGHT.step)) break; } });
function endFight(G, f, win, how = null) {
  const [A, B] = [f.a, f.b], pays = { energy: 0, prestige: 0 }, W = win ? B : A, L = win ? A : B, by = {}; let ended = null; if (!W.raider) for (const k of ['energy', 'food', 'science', 'prestige']) by[k] = lift(W, k); /* what raises its earnings is that of the system that went in: a planet that went dark on the way takes no set with it */ const pay = (k, v, as = k) => { const n = get(W, k, v, by[k]); pays[as] = (pays[as] ?? 0) + n; if (k === 'energy' && loanOf(W, n)) pays.loan = (pays.loan ?? 0) + loanOf(W, n); }; G.fight = null; const left = leftOf(W); for (const s of [A, B]) { release(s); thicken(s, 1); s.fight = null; for (const x of read(s).L) { const p = x.p; p.burn = p.charge = p.armour = p.over = 0; if (p.dark > 90) { p.dark = FIGHT.dark; s.dirty = true; } } }
  const cut = !W.raider && W.hunt != null && W.hunt !== (L.raider ? L.id : L.side); /* it was after somebody else */ W.won = (W.won ?? 0) + 1; L.lost = (L.lost ?? 0) + 1;
  if (!W.raider) { if (L.raider) { pay('energy', prizeOf(G, L.guard != null)); G.raiders.splice(G.raiders.indexOf(L), 1); if (L.guard != null) { const n = G.nodes[L.guard]; if (L.elite) freed(G, n, W); else n.done = true; if (n.type === 'camp') loot(G, W, n, L.kind, pays, pay); } else if (L.loose) { pay(L.loose, Math.round(LOOSE[0] + LOOSE[1] * G.t)); } } else { pay('energy', FIGHT.spoils + FIGHT.each * W.took); pays.lost = Math.round(L.score * stake(G, L)); L.score -= pays.lost; pays.rise = Math.min(FIGHT.most, by.prestige); pays.topped = by.prestige > FIGHT.most; pays.prestige += get(W, 'prestige', pays.lost, pays.rise); } /* the loser loses what he always did, the winner gets it raised, up to FIGHT.most times */ if (W.paid) pay('energy', W.paid); if (read(W).T.herald) pay('prestige', Math.round(10 + G.t), 'herald'); if (read(W).T.field) pay('science', grows(MORE.field, G.t), 'field'); if (L.raider && read(W).T.salvage) pay('energy', grows(MORE.salvage, G.t), 'salvage'); for (const x of read(W).on) for (const [k, v] of winsOf(W, x)) pay(k, v); if (!FIGHT.hold || W.hunt === (L.raider ? L.id : L.side)) W.hunt = null; W.dare = null; if (!L.raider) W.calm[L.side] = L.calm[W.side] = FIGHT.truce; }
  else { pays.energy = Math.round(L.energy * RAID.theft); L.energy -= pays.energy; if (W.guard == null) W.roam = G.t + RAID.rest; fresh(W); }
  if (!L.raider) { if (L.at === 0) { L.barred = true; if (G.nodes[0].gate?.side === L.side) shutGate(G); } if (W.raider) { L.truce = Math.max(L.truce, RAID.rest); L.shun = L.at; } const on = L.hunt; if (FIGHT.hold && on != null && on !== (W.raider ? W.id : W.side)) ended = { side: L.side, on, why: 'beaten' }; L.hunt = null; L.dare = null; L.path = []; L.queue = []; L.goal = null; }
  G.stats.fights.push({ t: G.t, a: A.side, b: B.side, win: W.side, len: f.t, left, ...(f.met ? { met: 1 } : {}), ...(cut ? { cut: 1 } : {}) }); tell(G, 'fightEnd', { f, win, how, pays }); if (ended) tell(G, 'lost', ended);
}
function arrive(G, s, id) { const i = s.side, n = G.nodes[id]; if (i === 0 && s.hunt == null && s.path.length && s.path.slice(0, -1).some(danger(G, 0))) steer(G, s, s.path.at(-1)); /* weaker than when it left: it looks for another way */ if (s.shun !== id) s.shun = null; see(G, i, id, TRAVEL.see); touch(G, i, id, s); if (!s.path.length && s.hunt == null) { const held = guarded(G, id); if (held || !onward(G, i, s)) tell(G, 'arrived', { side: i, node: id }); } if (n.type === 'camp' || n.guardK) guards(G, s); }
// A world your system waits at without the Energy for it: the player asked to be told. Gone as soon as the system leaves or the world does.
export function wish(G, id) { const s = G.sys[0]; s.wish = s.wish === id || s.at !== id ? null : id; return s.wish != null; }
export function granted(G) { const s = G.sys[0], n = s.wish != null && G.nodes[s.wish]; if (!n) return null; if (s.at !== s.wish || !n.world || n.taken >= 0) { s.wish = null; return null; } if (s.energy < priceOf(n.world, s) || !takeable(G, 0, n.id)) return null; const id = s.wish; s.wish = null; return id; }
export function touch(G, i, id, s) { // s: the system itself, or null for a probe
  // whatever lies there and can be had by coming by
  const n = G.nodes[id]; if (n.world && n.taken < 0 && !n.known[i] && (!n.heart || G.heart)) { (n.found ??= each(false))[i] = true; tell(G, 'found', { side: i, node: id }); }
  if (n.comet && (s || COMET.probes)) { const { res } = n.comet, S = G.sys[i], v = get(S, res, cometFor(S, res, G.t)), loan = res === 'energy' ? loanOf(S, v) : 0; n.comet = null; tell(G, 'comet', { side: i, node: id, res, n: v, ...(loan ? { loan } : {}) }); }
  if (n.type === 'beacon' && !(n.read ??= each(false))[i]) { n.read[i] = true; if (i === 0) { const d = near(G, id, 99), soon = tooSoon(G) != null, had = (q) => (HINT.spread ? G.rumours.find((x) => x.id === q)?.clue ?? 9 : 0), to = soon ? null : (HINT.far < 1 ? G.map.rumoured.filter((q) => inReach(G, q)).sort((a, b) => had(a) - had(b) || fromHome(G, a) - fromHome(G, b)) : [n.legend, ...G.map.rumoured.slice().sort((a, b) => d.get(a) - d.get(b))]).find((q) => { const r = G.rumours.find((x) => x.id === q); return r && r.clue < 3 && !solved(G, q) && !G.nodes[q].dust; }); if (to != null) clue(G, to); else tell(G, 'oldnews', { n: get(G.sys[0], 'science', archive(G)), ...(soon ? { soon: G.told } : {}) }); } }
  if (s && !n.done) { if (n.type === 'moon') { n.done = true; s.moons.push(n.moon); tell(G, 'moon', { side: i, node: id, moon: n.moon }); } if (n.type === 'wreck') { n.done = true; const g = get(s, 'energy', giftOf(G, n)); tell(G, 'wreck', { side: i, node: id, n: g }); } }
}
// A legendary world you have already found, or that somebody took, needs no more clues.
// Nobody speaks of a world while a dust cloud hides it: it cannot be found or taken before the cloud clears, so a clue would only waste a journey (Brian, 2026-12-27; only a Large map has such worlds).
// The world at a place, also while a dust cloud still hides it.
export const worldAt = (G, id) => G.nodes[id].world ?? G.nodes[id].hid;
// Clues speak only of legendary worlds within HINT.far of the way across the map, in a straight line from where the first player started.
export const spanOf = (G) => (G.map.span ??= Math.max(...G.nodes.map((a) => Math.max(...G.nodes.map((b) => between(a, b)))))), fromHome = (G, id) => between(G.nodes[G.sys[0].home], G.nodes[id]), inReach = (G, id) => HINT.far >= 1 || fromHome(G, id) <= HINT.far * spanOf(G);
// Until which year a beacon read now has no clue, because the last one is too fresh; null if it has one (Brian, 2026-12-31: fewer clues early on). G.told: the year of the last clue. archive: the Science a beacon without a clue brings, before what raises it.
export const tooSoon = (G, t = G.t) => { const till = HINT.gap > 0 && G.told != null ? Math.min(HINT.early, G.told + HINT.gap) : 0; return t < till ? till : null; }, archive = (G) => Math.round(10 + G.t);
export const cometGives = (res, t) => Math.round(COMET.gives[res][0] + COMET.gives[res][1] * t);
export const solved = (G, id) => { const n = G.nodes[id]; return n.known[0] || !!n.found?.[0] || n.taken >= 0; };
export function clue(G, legend) { if (solved(G, legend) || G.nodes[legend].dust) return; const r = G.rumours.find((x) => x.id === legend); if (!r || r.clue >= 3) return; r.clue++; if (HINT.gap > 0) G.told = G.t; if (!r.spot) { const n = G.nodes[legend], a = G.rnd() * 6.28; r.spot = [n.x + Math.cos(a) * 14, n.y + Math.sin(a) * 14]; const b = G.rnd() * 6.28; r.spot2 = [n.x + Math.cos(b) * 6, n.y + Math.sin(b) * 6]; } if (r.clue === 3) G.nodes[legend].seen[0] = true; tell(G, 'clue', { r }); }
export const ring = (r) => (r.clue === 1 ? { x: r.spot[0], y: r.spot[1], r: 36 } : r.clue === 2 ? { x: r.spot2[0], y: r.spot2[1], r: 17 } : null);

export const hard = (G) => (G.old && FOES[G.foes].was) || sizeOf(G).foes?.[G.foes] || FOES[G.foes]; // the numbers of this difficulty; old: the game as it was scored, with the rivals of then and what they earned
// How much more a rival earns than you would, by resource: the same for all four, but for Energy, which also stands for what its lower prices used to save it (Brian, 2026-12-31).
export const boost = (G, s, k = 'prestige') => { if (s.hand != null) return k === 'food' ? 0 : s.hand; if (!s.side || G.fair) return 0; const H = hard(G), [a, b] = (k === 'energy' && H.energy) || H.boost; return G.old && k === 'food' ? 0 : a + (b - a) * Math.min(1, G.t / 60); };
export const fading = (t, [from, to, least] = FIGHT.fade) => 1 - (1 - least) * Math.min(1, Math.max(0, (t - from) / (to - from))); // the share at stake shrinks with the years, because what raises Prestige grows with them
export const rise = (s) => Math.min(FIGHT.most, lift(s, 'prestige')), topped = (s) => lift(s, 'prestige') > FIGHT.most; // how many times what the loser loses a winner gets, and whether the limit cuts it
export const stake = (G, s) => { const o = G.sys.filter((x) => x !== s), a = Math.max(1, o.reduce((n, x) => n + x.score, 0) / o.length); return Math.min(FIGHT.top, FIGHT.share + FIGHT.more * Math.max(0, s.score / a - 1)) * fading(G.t); }; // what share of its Prestige it loses with a fight: the further ahead, the more

export const second = (G, i = 0) => Math.max(1, ...G.sys.filter((s) => s.side !== i).map((s) => s.score));

export const tick = (G, dt) => whole(tickRun(G, dt));
// The same step, stopping wherever raiders are made as strong as they have to be, which is what takes long (pace.js).
export function* tickRun(G, dt = TIME.tick) { if (ear?.G !== G) return yield* ticks(G, dt); const run = ticks(G, dt); while (!alone(() => run.next()).done) yield; ear.year(); }
function* ticks(G, dt) {
  if (G.over || G.fight) return; G.t += dt; yield* raids(G); for (const s of G.sys) s.ease = s.side && !G.fair ? hard(G).ease ?? 1 : 1; /* everybody pays the same (Brian, 2026-12-31); only the rivals of the scored game still paid less */
  if (!G.calls && G.t >= CALL.from) { G.calls = true; tell(G, 'calling', { side: 0 }); }
  if (!G.pact && G.t >= 58) { G.pact = 1; if (G.sys[0].score > second(G)) tell(G, 'pact'); }
  if (!G.heart && G.t >= TIME.heart) { G.heart = true; const n = G.nodes[0]; n.guardK = RAID.heart; n.guardMade = true; tell(G, 'heart'); for (const s of G.sys) if (s.at === 0) touch(G, s.side, 0, s); }
  { const L = G.nodes.filter((n) => n.dust && n.dust <= G.t); if (L.length) { for (const n of L) { n.world = n.hid; n.type = 'planet'; delete n.hid; delete n.dust; for (const s of G.sys) { if (n.to.some((q) => G.nodes[q].seen[s.side])) n.seen[s.side] = true; if (s.at === n.id) touch(G, s.side, n.id, s); else if (s.probes.some((p) => p.at === n.id)) touch(G, s.side, n.id, null); } } const lit = L.filter((n) => n.seen[0]).map((n) => n.id); tell(G, 'dust', { n: lit.length, ids: lit }); } }
  if (G.t >= G.comet) { G.comet += sizeOf(G).comet ?? COMET.every; for (const n of G.nodes) if (COMET.life && n.comet && n.comet.till < G.t) n.comet = null; /* only for playing the old rule again: COMET.life is 0, a comet stays */ if (G.nodes.filter((n) => n.comet).length < (sizeOf(G).comets ?? COMET.most)) { const L = G.nodes.filter((n) => !n.comet && !n.world && !n.heart && n.type !== 'dust' && !(n.type === 'camp' && !n.done) && !corner(G, n.id) && !G.sys.some((s) => s.at === n.id || (COMET.probes && s.probes.some((p) => p.at === n.id)))); if (L.length) { const n = L[Math.floor(G.rnd() * L.length)], K = Object.keys(COMET.gives); n.comet = { res: K[Math.floor(G.rnd() * K.length)], from: G.t, ...(COMET.life ? { till: G.t + COMET.life } : {}) }; tell(G, 'sighted', { node: n.id }); } } }
  if (MORE.on && Math.floor(G.t / MORE.jubilee.every + 1e-9) > Math.floor((G.t - dt) / MORE.jubilee.every + 1e-9) && G.t < TIME.years - .5) for (const s of G.sys) if (read(s).T.jubilee && live(s).length) { const L = live(s); keepShare(s, 0, () => { for (const x of L) x.p.pop += MORE.jubilee.people; }); tell(G, 'jubilee', { side: s.side, n: L.length }); }
  if (fasterStep(G.t) > (G.faster ?? 0)) { G.faster = fasterStep(G.t); tell(G, 'faster', { step: G.faster }); }
  if (G.elites) for (const [k, e] of G.elites.entries()) if (!e.up && G.t >= e.at) yield* appear(G, e, k);
  // Rumours that come by themselves. One that could only be about a world in dust waits until a cloud clears (G.owed).
  const news1 = (G.hear ?? [2, 16, 30]).some((y) => G.t >= y && G.t - dt < y); if (news1 || G.owed) { const left = G.rumours.filter((x) => !x.clue && !solved(G, x.id) && inReach(G, x.id)), open = left.filter((x) => !G.nodes[x.id].dust), due = news1; if (open.length) { const d = near(G, G.sys[0].home, 99); clue(G, open.sort((a, b) => d.get(a.id) - d.get(b.id))[0].id); if (!due) G.owed--; } else if (due && left.length) G.owed = (G.owed ?? 0) + 1; }
  for (const s of G.sys) {
    s.truce = Math.max(0, (s.truce ?? 0) - dt); for (let j = 0; j < SIDES; j++) s.calm[j] = Math.max(0, s.calm[j] - dt); live1(s, dt, G.t, (T, d) => { const k = d * (1 + boost(G, s)); s.energy += T.energy * d * (1 + boost(G, s, 'energy')); s.score += T.prestige * k; s.science += T.science * k; }, (q) => { if (read(s).rule.bloom) { get(s, 'prestige', ONES.bloom); get(s, 'science', ONES.bloom); } if (read(s).T.census) get(s, 'science', grows(MORE.census, G.t)); tell(G, 'born', { side: s.side, q }); }, 1 + boost(G, s, 'food'));
    if (!s.offer && s.science >= techPrice(s) && s.tech.length < TECHS.length - 3) { s.science -= techPrice(s); s.offer = offerFor(G, s); tell(G, 'tech', { side: s.side }); }
    for (const p of s.probes) if (p.path.length || p.leg) for (const id of move(G, p, probeSpeed() * dt)) { see(G, s.side, id, PROBE.see); if (!p.path.length || G.nodes[id].type === 'beacon' || (COMET.probes && G.nodes[id].comet)) touch(G, s.side, id, null); if (!p.path.length) { p.to = null; if (!onward(G, s.side, p)) tell(G, 'probe', { side: s.side, n: p.n, node: id }); } }
    for (const p of s.probes) if (p.auto && p.at != null && !p.path.length && !p.queue.length && !p.goal && G.t >= (p.next ?? 0) && !scout(G, s.side, p)) p.next = G.t + .5;
    if (FIGHT.meet) mind(G, s); if (s.hunt != null) follow(G, s); else if (s.at != null && !s.path.length && (s.queue.length || s.goal) && !guarded(G, s.at)) onward(G, s.side, s); if (s.path.length || s.leg) { for (const id of move(G, s, speedOf(G, s) * dt)) arrive(G, s, id); } yield* guards(G, s);
  }
  time('raiders', () => { for (const r of G.raiders) { if (r.guard != null) continue; r.roam = Math.max(r.roam, 0);
    if (r.at != null && !r.path.length && G.t > r.roam) { const prey = G.sys.filter((s) => s.truce <= 0 && (r.eager || between(s, r) < RAID.eyes)).sort((a, b) => between(a, r) - between(b, r))[0], N = G.nodes[r.at], to = prey ? N.to.slice().sort((a, b) => dist(G, a, prey) - dist(G, b, prey))[0] : N.to[Math.floor(G.rnd() * N.to.length)]; if (prey && prey.at === r.at) { /* already here */ } else if (to && !G.nodes[to].heart) r.path = [to]; }
    if (r.path.length || r.leg) move(G, r, RAID.speed * dt); for (const x of read(r).L) x.p.lap = (x.p.lap + .9 * dt) % 1;
  } });
  gate(G, dt);
  // Who meets whom. Any two systems in range of each other fight, whoever they are, unless they just fought or one of them has no planet lit. While a fight of the first player runs the years stand still, so theirs begins when it is over.
  if (FIGHT.meet) for (const a of G.sys) for (const b of G.sys) { if (b.side <= a.side || G.fight || out(a) || out(b) || calm(a, b) > 0 || between(a, b) >= FIGHT.near) continue; if (b.hunt === a.side && a.hunt !== b.side) startFight(G, b, a); else startFight(G, a, b); }
  for (const s of G.sys) { if (out(s) || G.fight) continue; const f = s.hunt == null ? null : prey(G, s.hunt);
    if (f && !noHunt(G, s.side, s.hunt) && between(s, f) < FIGHT.near) { startFight(G, s, f); continue; } // whoever is after somebody gets the fight as soon as they are near, wherever that is
    const r = time('raiders', () => G.raiders.find((r) => !out(r) && (r.guard != null ? s.at === r.guard && (s.dare === r.guard || (!r.elite && s.truce <= 0 && s.shun !== r.guard)) : s.truce <= 0 && G.t >= (r.roam ?? 0) && between(s, r) < RANGE))); if (r) startFight(G, s, r); } // raiders come at anyone, except for a while at somebody they have beaten; what you attack yourself always fights back
  if (G.t >= TIME.years && !G.fight) { G.over = true; tell(G, 'over'); }
}
const dist = (G, id, u) => Math.hypot(G.nodes[id].x - u.x, G.nodes[id].y - u.y);
// The final standing: Prestige and nothing else. Until 2026-12-30 every 4 Energy left counted as 1 Prestige (Brian: "Let's remove that"); what that did: scripts/galaxy4-leftover.mjs.
export const final = (G) => G.sys.map((s) => ({ side: s.side, score: Math.floor(s.score) })).sort((a, b) => b.score - a.score);
// How a fight would go, in words. Tried three times: as things stand, and with either side hitting a third harder, because both keep changing until they meet. Only a fight that comes out the same each time is called certain.
const met = (a, b, [x, y] = [1, 1]) => { if (b.hunt == null || b.hunt !== a.side || a.hunt === b.side) return trial(a, b, { edge: [x, y] }); const t = trial(b, a, { edge: [y, x] }); return { ...t, win: 1 - t.win, left: [t.left[1], t.left[0]], margin: -t.margin }; }; // whoever is after the other starts the fight, and moves first in every step of it
export function forecast(a, b) {
  if (out(a)) return { m: -1, word: 'You have no planet to fight with', sure: true, why: '', good: 0 }; const r = met(a, b), m = r.margin, up = met(a, b, [1.33, 1]).margin, down = met(a, b, [1, 1.33]).margin, sure = m > 0 ? down > 0 : up < 0;
  const word = !sure ? `It could go either way${m > .1 ? ', and you look a little stronger' : m < -.1 ? ', and they look a little stronger' : ''}` : m > .5 ? 'You should win easily' : m > 0 ? 'You should win' : m > -.3 ? 'You would probably lose' : 'You would lose badly'; return { m, r, word, sure, why: m < .15 || !sure ? why(a, b) : '', good: !sure ? 1 : m > 0 ? 2 : 0 };
}
// What about them hurts you most, and what answers it.
function why(a, b) { const A = read(a), B = read(b), wa = A.on.reduce((q, x) => q + x.wall, 0), wb = B.on.reduce((q, x) => q + x.wall, 0), hit = (I) => I.on.reduce((q, x) => q + x.strike * x.rate, 0); if (B.n.cold && B.n.cold >= B.on.length / 2) return A.n.heat ? 'Their armour stops much of what you throw. Your Burn goes through it: more Fire would help.' : 'Their armour stops much of what you throw. Burn goes through it, and you have no Fire.'; if (B.n.water && B.n.water >= B.on.length / 2) return 'They mend almost as fast as you hit. A few big blows beat many small ones.'; if (B.on.length > A.on.length) return `They have ${B.on.length} planets against your ${A.on.length}.`; if (hit(B) > hit(A) * 1.2) return 'They strike harder than you. A Bastion or an Ice planet on the outside would buy you time.'; if (wb > wa * 1.2) return 'They have more Health than you. You need stronger strikes.'; return ''; }
export { copy, lift, might, worldOf, HEART, HULL, techBy };
// ---- Saving. A game is plain facts, except the map (made again from its seed) and what is only worked out from the rest.
const DROP = new Set(['info', 'fight', 'acts', 'dirty', 'burnt', 'held', 'fire']);
export const pack = (G) => JSON.stringify({ ...G, map: undefined, rnd: undefined, news: [], stats: { fights: [] } }, (k, v) => (DROP.has(k) ? undefined : v));
export function unpack(text) { const o = JSON.parse(text), G = newGame({ seed: o.seed, size: o.size, foes: o.foes, first: o.homes[0], seen: o.seenWorlds ?? [] }), map = makeMap(o.seed, o.homes, o.seenWorlds ?? [], o.size); G.map = map; const nodes = map.nodes; o.nodes.forEach((n, i) => { for (const k of Object.keys(nodes[i])) if (!(k in n)) delete nodes[i][k]; Object.assign(nodes[i], n); }); /* what the saved game no longer has must not come back: cleared dust once brought a second copy of a world */ delete o.nodes; if (!o.elites) delete G.elites; for (const k of Object.keys(o)) G[k] = o[k]; G.nodes = nodes; for (const n of G.nodes) if (n.loot && !(n.loot in LOOT)) n.loot = EARN.all ? 'food' : 'people'; /* a game kept from before camps gave Food */ { /* told from the places as they were kept, because a game from before rules number 24 stands on a map made another way */ const far = new Set((G.elites ?? []).map((e) => e.node)); map.legends = nodes.filter((n) => !n.heart && !far.has(n.id) && byId[n.world ?? n.hid]?.rarity === 'legendary').map((n) => n.id); map.rumoured = G.rumours.map((x) => x.id); } G.fight = null; G.rnd = seeded(G.seed + Math.floor(G.t * 1000)); /* a game kept from before 2026-12-30 did not count what its worlds cost: those it holds count, but for the one it began with */ for (const s of G.sys) s.spent ??= live(s).reduce((a, x) => a + (x.p.id === G.homes[s.side] ? 0 : PRICE[byId[x.p.id].rarity]), 0); for (const s of [...G.sys, ...G.raiders]) { delete s.fav; /* a place that got half of all Food, until 2026-12-30: shared evenly now */ s.dirty = true; read(s); } for (const s of G.sys) { for (const x of live(s)) if (x.p.moon && !takesMoon(x.p.id, x.p.moon)) { s.moons.push(x.p.moon); x.p.moon = null; s.dirty = true; } /* a game kept from before 2026-12-31 may have a moon where it does nothing */ delete s.probe; if (!s.side) oneKind(G, s); } return G; }
// A game kept from before there was one kind of probe goes on with these: as many as anybody has, and they explore by themselves. One that was flying off the lanes goes on from the nearest place.
function oneKind(G, s) { s.probes.length = Math.min(s.probes.length, PROBE.yours); for (const p of s.probes) { if (!p.auto && (p.leg || p.path.length)) { const n = G.nodes.reduce((a, b) => (between(p, b) < between(p, a) ? b : a)); Object.assign(p, { at: n.id, x: n.x, y: n.y, leg: null, path: [], to: null }); } p.auto = true; p.queue = []; p.goal = null; } }
// ---- The log (log.js) may listen to one game: it hears the decisions of the first player as they are made, not what the rules then do with them (deep). It never changes anything, and scripts/galaxy4-same.mjs proves it.
let ear = null, deep = 0; export const listen = (l) => { ear = l; };
const alone = (f) => { deep++; try { return f(); } finally { deep--; } }, heard = (k, f) => (G, i, ...a) => (ear?.G !== G || i !== 0 || deep ? f(G, i, ...a) : alone(() => ear.act(k, a, () => f(G, i, ...a))));
send = heard('send', send); sendProbe = heard('sendProbe', sendProbe); seek = heard('seek', seek); hunt = heard('hunt', hunt); engage = heard('engage', engage); straightOn = heard('straightOn', straightOn); survey = heard('survey', survey); capture = heard('capture', capture); build = heard('build', build); makeGreat = heard('makeGreat', makeGreat); raze = heard('raze', raze); setMoon = heard('setMoon', setMoon); order = heard('order', order); setCall = heard('setCall', setCall); raiseCall = heard('raiseCall', raiseCall); learn = heard('learn', learn);
{ const f = wish; wish = (G, id) => (ear?.G !== G || deep ? f(G, id) : alone(() => { let r; ear.act('wish', [id], () => { r = f(G, id); return true; }); return r; })); }
