// The rules of the open galaxy: places, travel, probes, taking worlds, moons, building, fights, raiders, the Heart, the hunt. No picture in here. Everything moves in small steps of tick(G); what the page should show is pushed to G.news.
import { EASE, WILD, TIME, PRICE, ROOM, TRAVEL, FIGHT, RAID, RIVALS, KINDS, MAP } from './data.js';
import { byId, HEART } from './worlds.js';
import { act, copy, flow, fresh, live, out, planet, read, run, trial, wall, worldOf } from './core.js';
import { makeMap, seeded, ways } from './map.js';

export function newGame({ seed = 1, builds = null, rivals = 2, first = null, fair = false } = {}) {
  const map = makeMap(seed), rnd = seeded(seed * 31 + 5), names = Object.keys(KINDS), all = ['burn', 'armour', 'growth', 'charge', 'echo']; const deck = all.slice().sort(() => rnd() - .5);
  const G = { seed, fair, map, nodes: map.nodes, t: 0, news: [], rnd, sys: [], raiders: [], fights: [], raid: RAID.from, left: 0, over: false, nextRaid: 1, heart: false, rumours: map.legends.map((id) => ({ id, clue: 0 })), stats: { fights: [], raids: 0 } };
  G.nodes.forEach((n) => { n.known = [false, false, false]; n.seen = [false, false, false]; n.taken = -1; });
  for (let i = 0; i <= rivals; i++) { const h = G.nodes[1 + i], s = { side: i, name: i ? RIVALS[i - 1].name : 'You', build: builds?.[i] ?? (i ? deck[i - 1] : null), rings: Array(6).fill(null), dirty: true, at: h.id, home: h.id, last: h.id, path: [], leg: null, x: h.x, y: h.y, supply: PRICE.start, score: 0, moons: [], probes: Array.from({ length: TRAVEL.probes }, (_, n) => ({ n, at: h.id, path: [], x: h.x, y: h.y })), truce: 0, hunt: null, gifts: {}, room: ROOM.start, won: 0, lost: 0, seenYear: 0 };
    const p = planet('hearth'); p.moon = i === 0 ? first : KIND_OF[s.build] ?? null; s.rings[2] = p; fresh(s); G.sys.push(s); see(G, i, h.id, TRAVEL.see); }
  return G;
}
export const KIND_OF = { burn: 'heat', armour: 'cold', growth: 'water', charge: 'light', echo: 'shadow' };
export const tell = (G, k, o = {}) => G.news.push({ k, t: G.t, ...o });
export const known = (G, i, id) => G.nodes[id].known[i];
export function see(G, i, id, jumps) { let q = [id]; const got = new Set(q); G.nodes[id].seen[i] = true; for (let j = 0; j < jumps; j++) { const next = []; for (const a of q) for (const b of G.nodes[a].to) if (!got.has(b)) { got.add(b); G.nodes[b].seen[i] = true; next.push(b); } q = next; } }
export const near = (G, id, jumps) => { const d = new Map([[id, 0]]), q = [id]; for (const a of q) if (d.get(a) < jumps) for (const b of G.nodes[a].to) if (!d.has(b)) { d.set(b, d.get(a) + 1); q.push(b); } return d; };

// ---- Travel. A thing on the lanes has at (a place) or leg { a, b, d }, and path: the places still to come.
const speedOf = (G, u) => (u.raider ? RAID.speed : TRAVEL.speed * (read(u).fx.speed ?? 1));
export const probeSpeed = () => TRAVEL.probe;
const danger = (G, i) => (id) => { if (i < 0) return false; const n = G.nodes[id]; return (n.type === 'camp' && !n.done && n.seen[i]) || (n.heart && !n.done); };
export function route(G, u, to, i = u.side) { // where it would go and how far: from where it stands, or from either end of the lane it is on
  const shy = danger(G, i), pick = (from) => ways(G.map, from, (id) => id !== to && shy(id)); if (u.at != null) { const w = pick(u.at), p = w.path(to); return p && { path: p.slice(1), d: length(G, p) }; }
  const { a, b, d } = u.leg, L = G.map.lane(a, b), A = pick(a).path(to), B = pick(b).path(to), la = A ? d + length(G, A) : 1e9, lb = B ? L - d + length(G, B) : 1e9; if (la > 1e8 && lb > 1e8) return null; return la < lb ? { path: A, d: la, back: true } : { path: B, d: lb };
}
const length = (G, p) => { let d = 0; for (let i = 1; i < p.length; i++) d += G.map.lane(p[i - 1], p[i]); return d; };
export const detour = (G, u, to) => { const a = route(G, u, to), b = route(G, u, to, -1); return a && b ? (a.d - b.d) / speedOf(G, u) : 0; }; // years lost by going round raiders
export const years = (G, u, to) => { const r = route(G, u, to); return r ? r.d / speedOf(G, u) : null; };
export function send(G, i, to) { const s = G.sys[i]; if (s.fight || G.over) return false; s.hunt = null; return steer(G, s, to); }
function steer(G, s, to) { if (to == null) { s.path = []; return true; } const r = route(G, s, to); if (!r) return false; if (r.back) { const { a, b, d } = s.leg; s.leg = { a: b, b: a, d: G.map.lane(a, b) - d }; r.path = r.path.slice(1); } else if (s.at == null) r.path = r.path.slice(1); s.path = r.path; return true; }
export function hunt(G, i, j) { const s = G.sys[i]; if (s.fight || G.sys[j].truce > 0 || s.truce > 0) return false; if (s.hunt !== j) tell(G, 'hunt', { side: i, on: j }); s.hunt = j; follow(G, s); return true; }
const place = (u) => u.at ?? (u.leg.d > 0 ? u.leg.b : u.leg.a);
function follow(G, s) { const f = G.sys[s.hunt]; if (!f || f.truce > 0 || f.out) { s.hunt = null; return; } if (s.at != null && f.at == null && (s.at === f.leg.a || s.at === f.leg.b)) { steer(G, s, s.at === f.leg.a ? f.leg.b : f.leg.a); return; } steer(G, s, f.at ?? f.leg.b); }
export function sendProbe(G, i, n, to) { const p = G.sys[i].probes[n]; if (G.over) return false; const from = p.at ?? (p.leg.d > G.map.lane(p.leg.a, p.leg.b) / 2 ? p.leg.b : p.leg.a), w = ways(G.map, from).path(to); if (!w) return false; if (p.at != null) p.path = w.slice(1); else if (from === p.leg.b) p.path = w.slice(1); else { p.leg = { a: p.leg.b, b: p.leg.a, d: G.map.lane(p.leg.a, p.leg.b) - p.leg.d }; p.path = w.slice(1); } p.to = to; return true; }
export const probeYears = (G, p, to) => { const from = p.at ?? p.leg.b, w = ways(G.map, from).d[to], x = p.at != null ? 0 : G.map.lane(p.leg.a, p.leg.b) - p.leg.d; return (w + x) / TRAVEL.probe; };
// Moves it; returns the places it reached.
function move(G, u, step) { const got = []; while (step > 0) { if (u.at != null) { if (!u.path.length) break; u.leg = { a: u.at, b: u.path.shift(), d: 0 }; u.last = u.at; u.at = null; } const L = G.map.lane(u.leg.a, u.leg.b), go = Math.min(step, L - u.leg.d); u.leg.d += go; step -= go; if (L - u.leg.d < 1e-6) { u.at = u.leg.b; u.leg = null; got.push(u.at); if (u.raider || u.rings) break; } } if (u.at != null) { u.x = G.nodes[u.at].x; u.y = G.nodes[u.at].y; } else { const a = G.nodes[u.leg.a], b = G.nodes[u.leg.b], k = u.leg.d / G.map.lane(u.leg.a, u.leg.b); u.x = a.x + (b.x - a.x) * k; u.y = a.y + (b.y - a.y) * k; } return got; }

// ---- Worlds
// A world left behind keeps only the building it came with. Everything you put on it, and its moon, comes along to the new one.
export const moved = (p) => { const own = byId[p.id].fx.built; if (!own) return p.b.slice(); const b = p.b.slice(), i = b.indexOf(own); if (i >= 0) b.splice(i, 1); return b; };
export const wild = (G) => Math.floor(G.t / WILD); // how often a world nobody took has been enriched by now
export const weight = (s, k = PRICE.more) => (s.ease ?? 1) * Math.pow(k, Math.max(0, builtOn(s) + planets(s) - 1));
export const priceOf = (id, s) => Math.round(byId[id].cost * weight(s, PRICE.world));
export const planets = (s) => live(s).length;
export const free = (s) => planets(s) < s.room;
export const builtOn = (s) => live(s).reduce((a, x) => a + x.p.b.length - (worldOf(x.p).fx.built ? 1 : 0), 0); export const buildPrice = (n, s) => Math.round(PRICE.build[n] * weight(s));
export function survey(G, i, id) { const n = G.nodes[id]; if (n.known[i] || !n.world || !(n.at?.[i] || G.sys[i].at === id || G.sys[i].probes.some((p) => p.at === id))) return false; n.known[i] = true; return true; }
export const canSurvey = (G, i, id) => { const n = G.nodes[id]; return !!n.world && n.taken < 0 && !n.known[i] && (!n.heart || G.heart) && (G.sys[i].at === id || G.sys[i].probes.some((p) => p.at === id) || !!n.found?.[i]); };
export const guarded = (G, id) => G.raiders.some((r) => r.guard === id);
// Takes the world where the system stands. ring: where it goes; a planet already there is left behind if the orbit is full, otherwise moves to the nearest free ring.
export function capture(G, i, ring, leave = null) {
  const s = G.sys[i], id = s.at, n = G.nodes[id]; if (id == null || !n?.world || n.taken >= 0 || !n.known[i] || s.fight || guarded(G, id) || (n.heart && !G.heart) || n.hold?.[i] > G.t) return false; const full = !free(s); if (full && (leave == null || !s.rings[leave])) return false;
  const gone = full ? s.rings[leave] : null, c = priceOf(n.world, s); if (s.supply < c || (gone && gone.dark)) return false; s.supply -= c; if (gone) s.rings[leave] = null;
  const w = byId[n.world], p = planet(n.world); p.wild = n.left || n.heart ? 0 : wild(G); /* one somebody carried starts over, or trading two worlds back and forth would pay */ if (gone) { p.b = [...moved(gone), ...p.b].slice(0, 3); p.moon = gone.moon; p.rich = gone.rich; p.grown = gone.grown; } if (s.rings[ring]) { const o = [0, 1, 2, 3, 4, 5].filter((r) => !s.rings[r]).sort((a, b) => Math.abs(a - ring) - Math.abs(b - ring))[0]; s.rings[o] = s.rings[ring]; } s.rings[ring] = p; s.dirty = true; p.hp = wall(read(s).at[ring]); n.taken = i; tell(G, 'took', { side: i, id: w.id, node: id });
  if (!s.gifts[w.id]) { s.gifts[w.id] = 1; s.supply += w.fx.gift ?? 0; s.score += w.fx.gp ?? 0; }
  if (gone) { if (gone.id !== 'hearth') { n.world = gone.id; n.taken = -1; n.known[i] = true; (n.hold ??= [0, 0, 0])[i] = G.t + 3; n.left = true; } } return true;
}
export function build(G, i, ring, b) { const s = G.sys[i], p = s.rings[ring]; if (!p || p.b.length >= 3 || p.dark || s.fight) return false; const c = buildPrice(p.b.length, s); if (s.supply < c) return false; s.supply -= c; const w = wall(read(s).at[ring]), full = p.hp / w; p.b.push(b); s.dirty = true; p.hp = wall(read(s).at[ring]) * full; if (p.b.length === 3 && p.b.every((x) => x === b)) tell(G, 'wonder', { side: i, id: p.id, b }); return true; }
// Takes a building down to make room for another. Nothing comes back.
export const richPrice = (s) => Math.round((s.ease ?? 1) * PRICE.rich * Math.pow(PRICE.richer, s.bought ?? 0));
export function enrich(G, i, ring) { const s = G.sys[i], p = s.rings[ring], c = richPrice(s); if (!p || p.b.length < 3 || p.dark || s.fight || s.supply < c) return false; s.supply -= c; p.rich = (p.rich ?? 0) + 1; s.bought = (s.bought ?? 0) + 1; s.dirty = true; return true; }
export function raze(G, i, ring, n) { const s = G.sys[i], p = s.rings[ring]; if (!p || s.fight || p.dark || p.b[n] == null) return false; const f = p.hp / wall(read(s).at[ring]); p.b.splice(n, 1); s.dirty = true; p.hp = wall(read(s).at[ring]) * f; return true; }
export function setMoon(G, i, ring, k) { const s = G.sys[i], p = s.rings[ring], j = s.moons.indexOf(k); if (!p || j < 0 || s.fight) return false; s.moons.splice(j, 1); if (p.moon) s.moons.push(p.moon); p.moon = k; s.dirty = true; return true; }
// A planet that changes rings loses its lap and half a lap more.
const MOVE = .5;
export function order(G, i, rings) { const s = G.sys[i]; if (s.fight || rings.length !== 6 || rings.filter(Boolean).length !== planets(s) || rings.some((p) => p && !s.rings.includes(p))) return false; const f = new Map(read(s).L.map((x) => [x.p, x.p.hp / wall(x)])); rings.forEach((p, r) => { if (p && s.rings[r] !== p) p.lap = Math.min(p.lap, -MOVE); }); s.rings = rings.slice(); s.dirty = true; for (const x of read(s).L) x.p.hp = Math.min(1, f.get(x.p)) * wall(x); return true; }

// ---- Raiders: small systems of hollow worlds
// How strong they are for whoever they will meet: trial fights find where it would be even, and they get a share of the way there. Growing strong still pays, but never makes them harmless.
function toughen(G, r, prey, share) { const W = r.rings.filter(Boolean).map((p) => p.w), at = W.map((w) => [w.power, w.hull]), put = (k) => { W.forEach((w, i) => { w.power = at[i][0] * k; w.hull = at[i][1] * k; }); r.dirty = true; fresh(r); }, me = copy(prey); for (const p of me.rings) if (p) p.dark = 0; fresh(me); let lo = 1, hi = 1; while (hi < 4000 && trial(me, r, { dt: .08 }).margin > 0) { lo = hi; hi *= 2.2; put(hi); } if (hi === 1) return; for (let i = 0; i < 4; i++) { const m = Math.sqrt(lo * hi); put(m); if (trial(me, r, { dt: .08 }).margin > 0) lo = m; else hi = m; } put(Math.max(1, Math.pow(lo, RAID.match.keep) * share)); }
const RAW = { heat: ['Cinders', 'Burn'], cold: ['Shards', 'Armour'], shadow: ['Husks', 'Echo'], light: ['Lamps', 'Charge'], water: ['Bloom', 'Growth'] };
export function raider(G, node, mul = 1, guard = null, extra = 0, prey = null) {
  const k = Object.keys(RAW)[guard != null ? (guard * 7 + G.seed) % 5 : Math.floor(G.rnd() * 5)], t = extra ? Math.max(G.t, RAID.old) : G.t, n = Math.min(6, RAID.size[0] + Math.floor(t / RAID.size[1]) + extra), rings = Array(6).fill(null), id = 'r' + G.nextRaid++; for (let i = 0; i < n; i++) { const w = { id: `${id}-${i}`, name: RAW[k][0], rarity: 'common', kinds: [k], power: (RAID.power[0] + RAID.power[1] * t) * mul, s: 0, p: 0, fx: {}, hull: (RAID.hull[0] + RAID.hull[1] * t) * mul, traits: [], look: (Math.floor(G.rnd() * 3)) }; rings[5 - i] = { ...planet('hearth'), id: w.id, b: [], w }; }
  const N = G.nodes[node], r = { raider: true, id, side: 9, name: RAW[k][0], kind: k, build: RAW[k][1], rings, dirty: true, at: node, path: [], leg: null, x: N.x, y: N.y, guard, born: t, truce: 0, last: node }; fresh(r); if (prey && G.t > 10) toughen(G, r, prey, guard == null ? RAID.match.roam[0] + G.rnd() * RAID.match.roam[1] : RAID.match[node === 0 ? 'heart' : extra ? 'legend' : 'camp']); G.raiders.push(r); return r;
}
function raids(G) {
  for (const n of G.nodes) if (!n.guardMade && ((n.type === 'camp') || G.map.legends.includes(n.id))) { n.guardMade = true; n.guardK = n.type === 'camp' ? RAID.camp : RAID.legend; }
  if (G.t >= G.raid) { const first = G.raid === RAID.from; G.raid += RAID.every; for (let k = 0; k < 3; k++) { const camps = G.nodes.filter((n) => n.type === 'camp' && !n.done && (n.id - 1) % 3 === k); if (!camps.length || G.raiders.filter((r) => !r.guard).length >= 6) continue; const at = camps[Math.floor(G.rnd() * camps.length)], prey = G.sys.slice().sort((a, b) => between(a, at) - between(b, at))[0], r = raider(G, at.id, 1, null, 0, prey); r.roam = 0; r.eager = first; } }
}
// Guards are made when somebody comes near, as strong as the year asks for.
function guards(G, s) { if (s.at == null && !s.leg) return; const ids = s.at != null ? near(G, s.at, 1).keys() : [s.leg.b]; for (const id of ids) { const n = G.nodes[id]; if (n.guardK && !n.done && !G.raiders.some((r) => r.guard === id)) raider(G, id, n.guardK, id, n.guardK > 1 ? 1 : 0, s); } }

// ---- One step of time
const RANGE = FIGHT.reach; export const between = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
export function startFight(G, a, b) { const f = { a, b, t: 0, id: `${a.id ?? a.side}-${b.id ?? b.side}`, from: G.t, sum: [0, 0], put: [0, 0], mine: a.side === 0 || b.side === 0 }; a.fight = b.fight = f; a.foe = b; b.foe = a; G.fights.push(f); tell(G, 'fight', { f }); return f; }
export function leave(G, i) { const s = G.sys[i], f = s.fight; if (!f || f.t < .4) return false; endFight(G, f, f.a === s ? 1 : 0, true); return true; }
function endFight(G, f, win, broke = false) {
  G.fights.splice(G.fights.indexOf(f), 1); const [A, B] = [f.a, f.b], pays = { s: 0, p: 0 }; for (const s of [A, B]) { s.fight = null; s.foe = null; for (const x of read(s).L) { x.p.burn = 0; x.p.charge = 0; } }
  if (win != null) { const W = win ? B : A, L = win ? A : B; W.won = (W.won ?? 0) + 1; L.lost = (L.lost ?? 0) + 1;
    if (L.raider && !broke) { pays.s = Math.round(RAID.prize[0] + RAID.prize[1] * G.t + (L.guard != null ? 8 : 0)); W.supply += pays.s; G.raiders.splice(G.raiders.indexOf(L), 1); if (L.guard != null) { const n = G.nodes[L.guard]; n.done = true; if (n.type === 'camp') { const k = L.kind; W.moons?.push(k); pays.moon = k; } } }
    else if (W.raider) { pays.s = Math.round(L.supply * RAID.theft); L.supply -= pays.s; L.truce = FIGHT.truce * .7; if (W.guard == null) W.roam = G.t + 8; }
    else { pays.s = broke ? 0 : FIGHT.spoils + FIGHT.each * f.put[win ? 1 : 0]; pays.p = Math.round(L.score * (broke ? FIGHT.leave : FIGHT.share)); L.score -= pays.p; W.score += pays.p; W.supply += pays.s; L.truce = FIGHT.truce; W.hunt = null; L.hunt = null; } }
  else { A.truce = Math.max(A.truce ?? 0, 3); B.truce = Math.max(B.truce ?? 0, 3); if (A.raider) A.roam = G.t + 8; if (B.raider) B.roam = G.t + 8; }
  G.stats.fights.push({ t: G.t, a: A.side, b: B.side, win: win == null ? null : win ? B.side : A.side, len: f.t }); tell(G, 'fightEnd', { f, win, broke, pays });
}
function arrive(G, s, id) {
  const i = s.side, n = G.nodes[id]; see(G, i, id, TRAVEL.see); touch(G, i, id, s); if (n.world && n.taken < 0 && n.known[i] && !s.path.length) tell(G, 'here', { side: i, node: id }); if (n.type === 'camp' || n.guardK) guards(G, s);
}
function touch(G, i, id, s) { // whatever lies there and can be had by coming by
  const n = G.nodes[id]; if (n.world && n.taken < 0 && !n.known[i] && (!n.heart || G.heart)) { (n.found ??= [false, false, false])[i] = true; tell(G, 'found', { side: i, node: id }); }
  if (n.type === 'beacon' && !(n.read ??= [false, false, false])[i]) { n.read[i] = true; if (i === 0) clue(G, n.legend); }
  if (s && !n.done) { if (n.type === 'moon') { n.done = true; s.moons.push(n.moon); tell(G, 'moon', { side: i, node: id, moon: n.moon }); } if (n.type === 'wreck') { n.done = true; const g = Math.round(n.gift * (1 + G.t / 60)); s.supply += g; tell(G, 'wreck', { side: i, node: id, s: g }); } }
}
export function clue(G, legend, quiet) { const r = G.rumours.find((x) => x.id === legend); if (!r || r.clue >= 3) return; r.clue++; if (!r.spot) { const n = G.nodes[legend], a = G.rnd() * 6.28; r.spot = [n.x + Math.cos(a) * 14, n.y + Math.sin(a) * 14]; const b = G.rnd() * 6.28; r.spot2 = [n.x + Math.cos(b) * 6, n.y + Math.sin(b) * 6]; } if (r.clue === 3) G.nodes[legend].seen[0] = true; tell(G, 'clue', { r }); }
export const ring = (r) => (r.clue === 1 ? { x: r.spot[0], y: r.spot[1], r: 36 } : r.clue === 2 ? { x: r.spot2[0], y: r.spot2[1], r: 17 } : null);

export function tick(G, dt = TIME.tick) {
  if (G.over) return; G.t += dt; raids(G); { const top = Math.max(...G.sys.map((s) => s.score)); for (const s of G.sys) s.ease = (s.side && !G.fair ? EASE.rival : 1) * (G.t < EASE.from || top < 40 ? 1 : 1 - EASE.most * (1 - s.score / top)); }
  if (!G.heart && G.t >= TIME.heart) { G.heart = true; const n = G.nodes[0]; n.guardK = RAID.heart; n.guardMade = true; n.type = 'planet'; tell(G, 'heart'); for (const s of G.sys) if (s.at === 0) touch(G, s.side, 0, s); }
  for (const [y, k] of [[2, 0], [16, 1], [30, 2]]) if (G.t >= y && G.t - dt < y) { const d = near(G, G.sys[0].home, 99), L = G.map.legends.slice().sort((a, b) => d.get(a) - d.get(b)), r = G.rumours.find((x) => x.id === L[k]); if (r && !r.clue && G.nodes[r.id].taken < 0) clue(G, r.id); }
  for (const s of G.sys) {
    const foe = s.fight ? s.foe : null; s.truce = Math.max(0, (s.truce ?? 0) - dt); s.log = foe ? s.log ?? [] : s.log;
    run(s, dt, foe, (a, b) => { s.supply += a; s.score += b; if (s.fight) { s.fight.sum[s.fight.a === s ? 0 : 1] += b; } }, s.acts ?? null, s.fight?.t);
    const room = ROOM.start + ROOM.marks.filter((m) => s.score >= m).length; if (room > s.room) { s.room = room; tell(G, 'room', { side: s.side, room }); }
    for (const p of s.probes) if (p.path.length || p.leg) for (const id of move(G, p, TRAVEL.probe * dt)) { see(G, s.side, id, 1); if (!p.path.length || G.nodes[id].type === 'beacon') touch(G, s.side, id, null); if (!p.path.length) p.to = null; }
    if (s.fight) continue; if (s.hunt != null && s.at != null) follow(G, s); if (s.path.length || s.leg) { for (const id of move(G, s, speedOf(G, s) * dt)) arrive(G, s, id); } guards(G, s);
  }
  for (const r of G.raiders) {
    if (r.fight) { run(r, dt, r.foe, () => {}, r.acts ?? null, r.fight.t); continue; } run(r, dt, null, () => {}, null); if (r.guard != null) continue; r.roam = Math.max(r.roam, 0);
    if (r.at != null && !r.path.length && G.t > r.roam) { const prey = G.sys.filter((s) => !s.fight && s.truce <= 0 && (r.eager || between(s, r) < RAID.eyes)).sort((a, b) => between(a, r) - between(b, r))[0], N = G.nodes[r.at], to = prey ? N.to.slice().sort((a, b) => dist(G, a, prey) - dist(G, b, prey))[0] : N.to[Math.floor(G.rnd() * N.to.length)]; if (prey && prey.at === r.at) { /* already here */ } else if (to && !G.nodes[to].heart) r.path = [to]; }
    if (r.path.length || r.leg) move(G, r, RAID.speed * dt);
  }
  // Who meets whom
  for (const s of G.sys) { if (s.fight || s.truce > 0 || out(s)) continue;
    for (const r of G.raiders) if (!r.fight && !out(r) && G.t >= (r.roam ?? 0) && between(s, r) < (r.guard != null ? 1.2 : RANGE) && (r.guard == null || s.at === r.guard)) { startFight(G, s, r); break; } if (s.fight) continue;
    if (s.hunt != null) { const f = G.sys[s.hunt]; if (f && !f.fight && f.truce <= 0 && !out(f) && between(s, f) < RANGE) startFight(G, s, f); } }
  for (const f of G.fights.slice()) { f.t += dt; const a = out(f.a), b = out(f.b); if (a || b) endFight(G, f, a && b ? null : a ? 1 : 0); else if (f.t > FIGHT.longest) endFight(G, f, null); }
  if (G.t >= TIME.years && !G.fights.some((f) => f.mine)) { G.over = true; tell(G, 'over'); }
}
const dist = (G, id, u) => Math.hypot(G.nodes[id].x - u.x, G.nodes[id].y - u.y);
export const final = (G) => G.sys.map((s) => ({ side: s.side, score: Math.floor(s.score) + Math.floor(s.supply / 4) })).sort((a, b) => b.score - a.score);
// How a fight would go, in words. Tried three times: as things stand, and with either side hitting a third harder, because both keep changing until they meet. Only a fight that comes out the same each time is called certain.
export function forecast(a, b) {
  const o = { dt: .05 }, r = trial(a, b, o), m = r.margin, up = trial(a, b, { ...o, edge: [1.33, 1] }).margin, down = trial(a, b, { ...o, edge: [1, 1.33] }).margin, sure = m > 0 ? down > 0 : up < 0;
  const word = r.win === null ? 'Nobody would win' : !sure ? `It could go either way${m > .1 ? ', and you are ahead' : m < -.1 ? ', and they are ahead' : ''}` : m > .55 ? 'You should win easily' : m > 0 ? 'You should win' : m > -.3 ? 'You would probably lose' : 'You would lose badly';
  return { m, r, word, sure, why: m < .2 || !sure ? why(a, b) : '', good: r.win === null || !sure ? 1 : m > 0 ? 2 : 0 };
}
// The one thing about them that hurts you most, and what answers it.
function why(a, b) { const A = flow(a), B = flow(b), burn = read(a).n.heat, stop = B.put / Math.max(1, A.hit), mend = B.mend / Math.max(1, A.hit); if (stop > .45 && stop >= mend) return burn ? 'Their armour stops most of what you throw. Your Burn goes through it, so more Heat would help.' : 'Their armour stops most of what you throw. Burn goes through it: you have no Heat planet.'; if (mend > .45) return 'They mend almost as fast as you hit. Hit harder in fewer blows, or bring Burn.'; if (B.hit > A.hit * 1.25) return 'They hit harder than you do. Armour or thicker walls on your outermost planet would buy you time.'; if (B.wall > A.wall * 1.25) return 'Their walls outlast yours. You need stronger hits.'; return ''; }
export { act, copy, HEART };
// ---- Saving. A game is plain facts, except the map (made again from its seed) and what is only worked out from the rest.
const DROP = new Set(['info', 'foe', 'fight', 'acts', 'log', 'dirty']);
export const pack = (G) => JSON.stringify({ ...G, map: undefined, rnd: undefined, news: [], fights: [], stats: { fights: [], raids: 0 } }, (k, v) => (DROP.has(k) ? undefined : v));
export function unpack(text) { const o = JSON.parse(text), G = newGame({ seed: o.seed, fair: o.fair }), nodes = G.nodes; o.nodes.forEach((n, i) => Object.assign(nodes[i], n)); delete o.nodes; for (const k of Object.keys(o)) G[k] = o[k]; G.nodes = nodes; G.rnd = seeded(G.seed + Math.floor(G.t * 1000)); for (const s of [...G.sys, ...G.raiders]) { s.dirty = true; read(s); } return G; }
