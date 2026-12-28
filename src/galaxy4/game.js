// The rules of the fourth open galaxy: places, travel, probes, taking worlds, moons, building, technologies, people, fights, raiders, the Heart, the hunt. No picture in here. Years pass in small steps of tick(G); a fight of the first player stops them (G.fight) and is played with fightStep(G, seconds). What the page should show is pushed to G.news.
import { CALL, CALLINGS, COMET, FIGHT, FOES, HULL, KINDS, LOOSE, LOOT, MAP, MEET, ONES, POP, PRICE, PROBES, RAID, RIVALS, ROAMERS, SIDES, SIX, SIZES, TECH, TIME, TRAVEL } from './data.js';
import { byId, HEART, WORLDS } from './worlds.js';
import { copy, square, thicken, fight1, fresh, leftOf, live, live1, might, out, planet, read, ready, trial, worldOf } from './core.js';
import { TECHS, techBy } from './tech.js';
import { makeMap, seeded, stale, ways } from './map.js';

const each = (v) => Array(SIDES).fill(v);
// Three worlds to choose your first from: different elements, different resources.
export function firsts(seed, seen = []) { const rnd = seeded(seed * 17 + 3), L = WORLDS.filter((w) => w.rarity === 'common').map((w) => [rnd() + stale(seen, w.id), w]).sort((a, b) => a[0] - b[0]).map((x) => x[1]), o = []; for (const w of L) if (!o.some((x) => x.kinds[0] === w.kinds[0] || x.res[0] === w.res[0])) o.push(w); return o.slice(0, 3).map((w) => w.id); }
// builds: what each side sets out to do, { el, res }. auto: every fight is settled at once, for the balance runs.
export function newGame({ seed = 1, size = 'standard', builds = null, first = null, fair = false, foes = 'even', probe = 'path', auto = false, seen = [], keen = [], old = false } = {}) {
  const rnd = seeded(seed * 31 + 5), mixUp = (a) => a.map((x) => [rnd(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]), els = mixUp(Object.keys(KINDS)), res = mixUp(['energy', 'food', 'science', 'prestige']), want = each(0).map((_, i) => builds?.[i] ?? { el: els[i % 5], res: res[i % 4] }); /* keen: rivals that never open on a Prestige planet (Brian's rule) */ want.forEach((b, i) => { if (keen[i] && b.res === 'prestige') want[i] = { ...b, res: ['energy', 'food', 'science'][(seed + i) % 3] }; });
  const homes = []; for (let i = 0; i < SIDES; i++) { if (!i && first) { homes.push(first); continue; } const L = mixUp(WORLDS.filter((w) => w.rarity === 'common' && !homes.includes(w.id) && w.id !== first)).sort((a, b) => stale(seen, a.id) - stale(seen, b.id)), b = want[i]; homes.push((L.find((w) => w.kinds[0] === b.el && w.res[0] === b.res && !stale(seen, w.id)) ?? L.find((w) => w.kinds[0] === b.el && !stale(seen, w.id)) ?? L[0]).id); }
  const map = makeMap(seed, homes, seen, size);
  const G = { seed, size, seenWorlds: seen, fair, foes, old, auto, homes, map, nodes: map.nodes, t: 0, news: [], rnd, sys: [], raiders: [], fight: null, raid: RAID.from, over: false, nextRaid: 1, heart: false, comet: COMET.from, rumours: map.rumoured.map((id) => ({ id, clue: 0 })), stats: { fights: [] } };
  G.nodes.forEach((n) => { n.known = each(false); n.seen = each(false); n.taken = -1; });
  for (let k = 0; k < SIDES; k++) { const D = mixUp(Object.keys(LOOT)); for (const n of G.nodes) if (n.type === 'camp' && (n.id - 1) % SIDES === k) n.loot = D.shift() ?? Object.keys(LOOT)[Math.floor(rnd() * 6)]; } // the camps of a sector each hold something else, as far as there are enough kinds
  for (let i = 0; i < SIDES; i++) { const h = G.nodes[1 + i], w = byId[homes[i]], s = { side: i, name: i ? RIVALS[i - 1].name : 'You', build: want[i], rings: Array(6).fill(null), hub: { pop: 1, food: 0 }, tech: [], offer: null, science: 0, energy: PRICE.start, score: 0, fav: null, dirty: true, year: 0, aged: 0, at: h.id, home: h.id, last: h.id, path: [], leg: null, x: h.x, y: h.y, moons: [], probes: Array.from({ length: (!i && PROBES[probe].count) || TRAVEL.probes }, (_, n) => ({ n, at: h.id, path: [], queue: [], goal: null, auto: !i && !!PROBES[probe].auto, x: h.x, y: h.y })), probe: i ? 'path' : probe, call: null, queue: [], goal: null, dare: null, shun: null, truce: 0, calm: each(0), hunt: null, gifts: {}, won: 0, lost: 0, ease: 1 };
    s.rings[{ hot: 1, mild: 2, cold: 4 }[w.climate]] = planet(w.id); s.gifts[w.id] = 1; fresh(s); G.sys.push(s); see(G, i, h.id, TRAVEL.see); }
  return G;
}
export const tell = (G, k, o = {}) => { const e = { k, t: G.t, ...o }; G.news.push(e); if (ear?.G === G) ear.news(e); };
export const known = (G, i, id) => G.nodes[id].known[i];
export function see(G, i, id, jumps) { let q = [id]; const got = new Set(q); G.nodes[id].seen[i] = true; for (let j = 0; j < jumps; j++) { const next = []; for (const a of q) for (const b of G.nodes[a].to) if (!got.has(b)) { got.add(b); G.nodes[b].seen[i] = true; next.push(b); } q = next; } }
export const near = (G, id, jumps) => { const d = new Map([[id, 0]]), q = [id]; for (const a of q) if (d.get(a) < jumps) for (const b of G.nodes[a].to) if (!d.has(b)) { d.set(b, d.get(a) + 1); q.push(b); } return d; };

// ---- Travel. A thing on the lanes has at (a place) or leg { a, b, d }, and path: the places still to come.
export const sizeOf = (G) => SIZES[G.size ?? 'standard'];
const paceOf = (G, u) => (u.raider ? RAID.speed : TRAVEL.speed * (sizeOf(G).speed ?? 1) * (read(u).T.speed ?? 1) * (read(u).rule.storm ? 1.5 : 1));
export const prey = (G, h) => (h == null ? null : typeof h === 'number' ? G.sys[h] : G.raiders.find((r) => r.id === h) ?? null); // whom a chase is after: a side, or the name of a band of raiders
const speedOf = (G, u) => { const f = u.raider ? null : prey(G, u.hunt); return f ? Math.max(paceOf(G, u), paceOf(G, f)) * FIGHT.chase : paceOf(G, u); }; // a chase always gains on whoever it follows, however fast they are
export const probeSpeed = (s) => TRAVEL.probe * PROBES[s.probe].speed;
// Raiders on the way (Brian, 2026-12-25): the first player's system flies straight through those a trial fight says it beats, and goes round those it would lose to. The rivals still go round all they know of.
// All camps of one kind are alike, so one stand-in for each serves until the real guards are made; it is as strong as this year asks for. Answers are kept for about a year, or until something about the system changes.
const casts = new WeakMap(), odds = new WeakMap();
export function guardOf(G, n) { const real = G.raiders.find((r) => r.guard === n.id); if (real) return real; const K = n.guardK ?? RAID.camp, big = K > 1 ? 1 : 0, key = `${n.id === 0 ? 'heart' : (n.id * 7 + G.seed) % 5}|${K}`; let c = casts.get(G.map); if (!c || c.t > G.t) casts.set(G.map, c = { t: G.t, of: {} }); const had = c.of[key]; c.t = G.t; if (had && G.t < had.till) return had.r; const r = raider({ ...G, raiders: [], rnd: () => .5 }, n.id, K, n.id, big, G.sys[0]); c.of[key] = { r, till: G.t + 1 + (key.charCodeAt(0) % 5) * .15 }; return r; } // they run out at different moments, so that no single one has to make them all
const shape = (s) => s.rings.map((p) => (p ? `${p.id}${p.b}${p.great}${p.moon}${!!p.dark}` : '-')).join() + (s.tech?.length ?? 0) + (s.call?.lv ?? 0) + Math.round(leftOf(s) * 10);
export function beats(G, s, id) { if (out(s)) return false; const g = guardOf(G, G.nodes[id]), k = shape(s); let o = odds.get(s); if (!o || o.k !== k || o.t > G.t) odds.set(s, o = { k, of: new Map() }); o.t = G.t; /* asked again when anything about it changes, or it is hurt or healed; else about once a year for each, never all at once */ let q = o.of.get(g); if (!q || G.t > q.till) o.of.set(g, q = { win: trial(s, g).margin > 0, till: G.t + 1 + (id % 7) / 7 }); return q.win; }
// The guards of a legendary world nobody has shown you are not told of: flying there can be an ambush (Brian, 2026-12-25).
const held = (G, i, id) => { const n = G.nodes[id]; return !n.done && ((n.type === 'camp' || (i === 0 && n.guardK && !n.heart && n.known[0])) && n.seen[i] || n.heart); };
const danger = (G, i) => (id) => i >= 0 && held(G, i, id) && !(i === 0 && (!G.nodes[id].heart || G.nodes[id].guardK) && beats(G, G.sys[0], id));
export const through = (G, u, to) => { const r = route(G, u, to); return r ? r.path.filter((id) => id !== to && id !== u.at && held(G, 0, id) && (!G.nodes[id].heart || G.nodes[id].guardK)) : []; }; // raiders it would fight on its way
// While a rival thinks, nothing on the map changes, so what it goes round is looked up once for all the places it weighs up, instead of once for each (that made late games stutter).
let once = null; export const thinking = (on) => { once = on ? new Map() : null; };
function calmly(G, i, from, to, shy) { if (!once || i < 1) return ways(G.map, from, (id) => id !== to && shy(id)); let o = once.get(i); if (!o) once.set(i, o = { bad: new Set(G.nodes.filter((n) => shy(n.id)).map((n) => n.id)), from: new Map() }); if (o.bad.has(to)) return ways(G.map, from, (id) => id !== to && o.bad.has(id)); let w = o.from.get(from); if (!w) o.from.set(from, w = ways(G.map, from, (id) => o.bad.has(id))); return w; }
export function route(G, u, to, i = u.side) { return i < 0 || (once && i > 0) || u.hunt != null ? plainWay(G, u, to, i) : around(G, u, to, i); } // where it would go and how far. While a rival thinks, the rough answer does, and wary() looks again as soon as it flies. A chase takes the straight way, whoever stands beside it
function plainWay(G, u, to, i) { // from where it stands, or from either end of the lane it is on
  const shy = danger(G, i), pick = (from) => { const w = calmly(G, i, from, to, shy); return w.path(to) ? w : ways(G.map, from); }; /* shut in by guards on every side: then it flies past them, rather than nowhere */ return ends(G, u, to, pick)[0] ?? null;
}
// The ways there, the shorter first: one from a place, two from a lane, because it can turn round.
function ends(G, u, to, pick) {
  if (u.at != null) { const w = pick(u.at), p = w.path(to); return p ? [{ path: p.slice(1), d: length(G, p) }] : []; }
  const { a, b, d } = u.leg, L = G.map.lane(a, b), A = pick(a).path(to), B = pick(b).path(to), o = []; if (B) o.push({ path: B, d: L - d + length(G, B) }); if (A) o.push({ path: A, d: d + length(G, A), back: true }); return o.length > 1 && o[1].d < o[0].d ? o.reverse() : o;
}
// ---- Two systems in range of each other always fight (Brian, 2026-12-28), so everybody looks ahead: where the others are and where their way leads is on the map for all to see.
const comes = (u) => (u.leg ? [u.leg.b, ...u.path] : u.path), lights = (s) => (out(s) ? Math.min(99, ...s.rings.filter((p) => p?.dark).map((p) => p.dark)) : 0);
// Its way as pieces of straight flight, in years from now: [from, until, x, y, speed along x, along y]. After the last place it stays there.
function course(G, u, stops = comes(u)) { const v = speedOf(G, u), o = []; let { x, y } = u, t = 0; for (const id of stops) { const n = G.nodes[id], d = Math.hypot(n.x - x, n.y - y), T = d / v; if (d > 1e-9) o.push([t, t + T, x, y, (n.x - x) / T, (n.y - y) / T, id]); t += T; x = n.x; y = n.y; } o.push([t, 1e9, x, y, 0, 0, stops.at(-1) ?? u.at]); return o; }
// The first moment from `from` until `till` at which two such ways are within range of each other.
function touchAt(A, B, from, till) { for (let i = 0, j = 0; i < A.length && j < B.length;) { const a = A[i], b = B[j], t0 = Math.max(a[0], b[0], from), t1 = Math.min(a[1], b[1], till); if (t0 <= t1) { const x = a[2] + a[4] * (t0 - a[0]) - b[2] - b[4] * (t0 - b[0]), y = a[3] + a[5] * (t0 - a[0]) - b[3] - b[5] * (t0 - b[0]), vx = a[4] - b[4], vy = a[5] - b[5], c = x * x + y * y - FIGHT.near ** 2; if (c < 0) return t0; const q = vx * vx + vy * vy, h = x * vx + y * vy, D = h * h - q * c; if (q > 1e-12 && h < 0 && D > 0) { const t = t0 + (-h - Math.sqrt(D)) / q; if (t <= t1) return t; } } if (a[1] < b[1]) i++; else j++; if (Math.max(a[0], b[0]) > till) break; } return null; }
// Whom a system will meet and fight if everybody keeps to the way they are on, the soonest first: { foe, t: years from now, at the place it wants to go to or before (there), the place it is flying to at that moment (node) and the one before (last) }. Leaves out whoever it is chasing. stops: another way than the one it is on. rest: also after it has arrived. s.pre: { s, stops }: a system as it will stand after those stops, for orders given one after another.
export function meets(G, s, stops = comes(s), { rest = false } = {}) {
  const pre = s.pre, me = pre?.s ?? s, mine = course(G, me, pre ? [...pre.stops, ...stops] : stops), end = mine.at(-1), till = rest ? 99 : end[0] + .02, o = [], from = pre ? course(G, me, pre.stops).at(-1)[0] : 0; for (const f of G.sys) { if (f === me || f.side === s.hunt) continue; const t = touchAt(mine, course(G, f), Math.max(from, calm(s, f), lights(s), lights(f)), till); if (t == null) continue; const k = mine.findIndex((p) => t <= p[1]), p = mine[k], x = p[2] + p[4] * (t - p[0]), y = p[3] + p[5] * (t - p[0]); o.push({ foe: f, t, there: Math.hypot(x - end[2], y - end[3]) < FIGHT.near, node: p[6], last: k ? mine[k - 1][6] : null }); }
  return o.sort((a, b) => a.t - b.t);
}
// Whether it would lose to that system: a trial fight, the same with which rivals judge whom to chase. Kept for a while, and asked again when either has changed.
// Somebody whose planets are all dark is taken as it will be when they light again.
export const lit = (s) => { if (!out(s)) return s; const c = fresh(copy(s)); for (const p of c.rings) if (p) p.hp *= FIGHT.back; c.dirty = true; return c; };
const views = new WeakMap(), made = (s) => s.rings.map((p) => (p ? `${p.id}${p.b}${p.great}${p.moon}` : '-')).join() + (s.tech?.length ?? 0) + (s.call?.lv ?? 0) + (out(s) ? 'x' : '');
export function opinion(G, s, f, peek = false) { s = s.pre?.s ?? s; let o = views.get(s); if (!o) views.set(s, o = {}); const q = o[f.side], had = q && q.t <= G.t, mine = made(s) + (out(f) ? 'x' : ''), k = had && G.t - q.t < MEET.till ? shape(s) + shape(f) : ''; if (had && q.mine === mine && (G.t - q.t < MEET.again || q.k === k)) return peek ? null : q.m; if (peek) return true; const m = trial(lit(s), lit(f), s.side ? { dt: .16 } : {}).margin; o[f.side] = { t: G.t, k: shape(s) + shape(f), mine, m }; return m; } // peek: only whether a new trial fight would be needed
export const loses = (G, s, f) => opinion(G, s, f) <= 0;
// Round whoever it would lose to, as it goes round raiders it would lose to; not when they are where it wants to go, and not when there is no way round. What it went round is told: round, a list of sides.
function around(G, u, to, i) {
  const r0 = plainWay(G, u, to, i); if (!r0 || !FIGHT.meet) return r0; const bad = (r) => meets(G, u, r.path).find((m) => !m.there && loses(G, u, m.foe)), stop = (m) => (m.node !== to ? m.node : m.last), m0 = bad(r0); if (!m0) return r0;
  const shy = danger(G, i), ban = new Set(), round = new Set(); let m = m0; for (let k = 0; k < MEET.tries && m; k++) { const id = stop(m); round.add(m.foe.side); if (id == null || id === u.at || ban.has(id)) break; ban.add(id); m = null; for (const r of ends(G, u, to, (from) => ways(G.map, from, (id) => id !== to && (ban.has(id) || shy(id))))) { const b = bad(r); if (!b) { r.round = [...round]; return r; } m ??= b; } } return { ...r0, stuck: true };
}
// Whether somebody it would lose to is at that place, or on the way to stay there. For the rivals: they do not go where they would only be beaten.
export const crowded = (G, s, id) => !!FIGHT.meet && G.sys.some((f) => { if (f === s) return false; const n = G.nodes[comes(f).at(-1) ?? f.at], h = G.nodes[id]; return Math.hypot(n.x - h.x, n.y - h.y) < FIGHT.near && Math.max(calm(s, f), lights(f)) < (Math.hypot(s.x - h.x, s.y - h.y) / speedOf(G, s)) + 1 && loses(G, s, f); });
// Beaten, and still beside whoever did it when the truce runs out: time to go. Where to: the nearest place out of everybody's range who would beat it. Null when there is no need.
export function retreat(G, s) { if (!FIGHT.meet || s.at == null || s.path.length) return null; const m = meets(G, s, [], { rest: true }).find((m) => calm(s, m.foe) > 0 && m.t < MEET.leave && loses(G, s, m.foe)); if (!m) return null; let best = null; for (const [id, k] of near(G, s.at, 3)) { if (!k || guarded(G, id)) continue; const n = G.nodes[id]; if (Math.hypot(n.x - m.foe.x, n.y - m.foe.y) < FIGHT.near * 1.7 || crowded(G, s, id)) continue; const r = route(G, s, id); if (r && (!best || r.d < best.d) && !meets(G, s, r.path).some((m) => loses(G, s, m.foe))) best = { id, d: r.d }; } return best?.id ?? null; }
// On its way it looks ahead every so often. Somebody stronger in the way: round them, if there is a way round. A rival whose goal has been taken over by somebody stronger stops and thinks again.
function wary(G, s) {
  if (!FIGHT.meet || s.hunt != null || (!s.path.length && !s.leg) || G.t < (s.look ?? 0)) return; s.look = G.t + MEET.look; const to = comes(s).at(-1), m = meets(G, s).find((m) => (s.side || !m.there) && m.foe.hunt !== s.side && loses(G, s, m.foe)); if (!m) return; /* nobody dodges whoever is chasing it: two that keep turning on the same lane would never meet, and a chase is how a faster one catches one that keeps away */
  if (m.there) { if (s.path.length) s.path = []; else if (s.leg && s.leg.d < G.map.lane(s.leg.a, s.leg.b) / 2) { const { a, b, d } = s.leg; s.leg = { a: b, b: a, d: G.map.lane(a, b) - d }; } return; }
  const r = route(G, s, to); if (!r?.round) return; const d0 = lengthOf(G, s), on = s.leg?.b; steer(G, s, to); if (s.leg && s.leg.b !== on) s.look = G.t + MEET.turn; tell(G, 'round', { side: s.side, on: m.foe.side, more: Math.max(0, (r.d - d0) / speedOf(G, s)) });
}
// What the first player is told before an order: whom it goes round, how many years that takes, and whom it meets. more: the place comes after those it is already flying to.
export function ahead(G, to, more = false) {
  const s = G.sys[0], hunt = s.hunt, o = { who: [], extra: 0, stuck: false, meets: [] }; if (!FIGHT.meet) return o; s.hunt = null; const tell1 = (u, id) => { const r = route(G, u, id), r0 = r && plainWay(G, u, id, 0); if (r) Object.assign(o, { who: (r.round ?? []).map((j) => G.sys[j]), extra: Math.max(0, (r.d - r0.d) / speedOf(G, s)), stuck: !!r.stuck, meets: meets(G, u, r.path) }); return r; };
  if (more && (s.path.length || s.leg)) { const stops = comes(s).slice(); for (const q of [...s.queue, to]) { const at = stops.at(-1), n = G.nodes[at]; if (at === q) continue; const r = tell1({ ...s, at, leg: null, path: [], x: n.x, y: n.y, pre: { s, stops: stops.slice() } }, q); if (r) stops.push(...r.path); } }
  else tell1(s, to); s.hunt = hunt; return o;
}
// Whom it would meet on the way to somebody it might chase, before it has caught them, as things stand.
export function onChase(G, j) {
  const s = G.sys[0], f = prey(G, j); if (!FIGHT.meet || noHunt(G, 0, j)) return []; const { hunt, path, leg, plot } = s; s.hunt = j; s.plot = 0; follow(G, s); const T = touchAt(course(G, s), course(G, f), 0, 99) ?? 99, M = meets(G, s).filter((m) => m.t < T); Object.assign(s, { hunt, path, leg, plot }); return M;
}
const lengthOf = (G, s) => (s.leg ? G.map.lane(s.leg.a, s.leg.b) - s.leg.d + length(G, [s.leg.b, ...s.path]) : length(G, [s.at, ...s.path]));
const length = (G, p) => { let d = 0; for (let i = 1; i < p.length; i++) d += G.map.lane(p[i - 1], p[i]); return d; };
export const detour = (G, u, to) => { const a = plainWay(G, u, to, u.side), b = route(G, u, to, -1); return a && b ? (a.d - b.d) / speedOf(G, u) : 0; }; // years lost by going round raiders
export const years = (G, u, to) => { const r = route(G, u, to); return r ? r.d / speedOf(G, u) : null; };
// An order to the system. more: it goes on the end of the list instead of replacing it. Flying to a place under guard means that you want that fight.
export function send(G, i, to, { more = false, keep = false } = {}) { const s = G.sys[i]; if (G.fight || G.over) return false; if (more && (s.path.length || s.leg)) { if ((s.queue.at(-1) ?? s.path.at(-1) ?? s.leg?.b) !== to) s.queue.push(to); return true; } if (!keep) { s.queue = []; s.goal = null; } s.hunt = null; if (!steer(G, s, to)) return false; s.dare = to != null && guarded(G, to) ? to : null; return true; }
export let engage = (G, i) => { const s = G.sys[i]; if (G.fight || s.at == null || !guarded(G, s.at) || out(s)) return false; s.dare = s.at; s.shun = null; return true; }; // standing among guards you once lost to: attack them now
// As near as it can get to any spot on the map, seen or not. It looks again wherever it arrives, because it sees further from there.
export function seek(G, i, u, x, y, first = true) { const s = G.sys[i], far = (n) => Math.hypot(n.x - x, n.y - y), fly = !u.rings && PROBES[s.probe].straight; let best = null; for (const n of G.nodes) if ((fly || n.seen[i]) && (!best || far(n) < far(best))) best = n; if (first) { u.queue = []; u.goal = { x, y, d: 1e9 }; } if (!best || far(best) > u.goal.d - .01) { u.goal = null; return false; } u.goal.d = far(best); if (best.id === u.at) { u.goal = null; return first; } const ok = u.rings ? send(G, i, best.id, { keep: true }) : sendProbe(G, i, u.n, best.id, { keep: true }); if (!ok) u.goal = null; return ok; }
const onward = (G, i, u) => { if (u.goal) return seek(G, i, u, u.goal.x, u.goal.y, false); while (u.queue.length) { const to = u.queue.shift(); if (to !== u.at && (u.rings ? send(G, i, to, { keep: true }) : sendProbe(G, i, u.n, to, { keep: true }))) return true; } return false; };
function steer(G, s, to) { if (to == null) { s.path = []; return true; } const r = route(G, s, to); if (!r) return false; if (r.back) { const { a, b, d } = s.leg; s.leg = { a: b, b: a, d: G.map.lane(a, b) - d }; r.path = r.path.slice(1); } else if (s.at == null) r.path = r.path.slice(1); s.path = r.path; return true; }
// truce: raiders leave it alone. calm[j]: it and side j leave each other alone, because those two just fought. Nobody else is bound by it.
export const calm = (a, b) => (a.raider || b.raider ? (a.raider ? b : a).truce : Math.max(a.calm[b.side], b.calm[a.side]));
// Why a chase cannot start, or null: 'calm' you two just fought, 'dark' they have no planet lit, 'self' you have none.
export const noHunt = (G, i, j) => { const s = G.sys[i], f = prey(G, j); return !f || G.fight ? 'gone' : !f.raider && calm(s, f) > 0 ? 'calm' : out(f) ? 'dark' : out(s) ? 'self' : null; };
export function hunt(G, i, j) { const s = G.sys[i]; if (noHunt(G, i, j)) return false; const was = s.hunt; s.hunt = j; s.queue = []; s.goal = null; s.dare = null; s.plot = 0; if (!follow(G, s)) { s.hunt = null; return false; } if (was !== j) tell(G, 'hunt', { side: i, on: j }); return true; }
// Where to meet it: along the lane it is on, else the first place on its way that the hunter reaches no later, else right behind it. It is always the faster one, so it always arrives.
function follow(G, s) {
  const f = prey(G, s.hunt), no = noHunt(G, s.side, s.hunt); if (no) { const on = s.hunt; s.hunt = null; s.path = []; tell(G, 'lost', { side: s.side, on, why: no }); return false; }
  if (f.at != null && !f.path.length) { if (s.at === f.at) { s.path = []; return true; } if (s.path.at(-1) === f.at || (!s.path.length && s.leg?.b === f.at)) return true; return steer(G, s, f.at); }
  if (f.leg && s.leg && ((s.leg.a === f.leg.a && s.leg.b === f.leg.b) || (s.leg.a === f.leg.b && s.leg.b === f.leg.a))) { const mine = s.leg.d, L = G.map.lane(s.leg.a, s.leg.b), his = s.leg.a === f.leg.a ? f.leg.d : L - f.leg.d; if (his < mine) { s.leg = { a: s.leg.b, b: s.leg.a, d: L - mine }; } s.path = []; return true; }
  if (f.leg && s.at != null && (s.at === f.leg.a || s.at === f.leg.b)) return steer(G, s, s.at === f.leg.a ? f.leg.b : f.leg.a);
  if (s.leg && G.t < (s.plot ?? 0)) return true; s.plot = G.t + .4; // between two places it does not change its mind at every step
  const v = speedOf(G, f), stops = f.leg ? [f.leg.b, ...f.path] : f.path.slice(); let d = f.leg ? G.map.lane(f.leg.a, f.leg.b) - f.leg.d : G.map.lane(f.at, stops[0]), to = stops[0];
  for (let k = 0; k < stops.length; k++) { if (k) d += G.map.lane(stops[k - 1], stops[k]); if ((years(G, s, stops[k]) ?? 99) <= d / v) { to = stops[k]; break; } }
  if (s.at === to) { s.path = []; return true; } return steer(G, s, to);
}
export function sendProbe(G, i, n, to, { more = false, keep = false } = {}) {
  const s = G.sys[i], p = s.probes[n]; if (G.over) return false; if (more && (p.path.length || p.leg)) { if ((p.queue.at(-1) ?? p.path.at(-1) ?? p.leg?.b) !== to) p.queue.push(to); return true; } if (!keep) { p.queue = []; p.goal = null; }
  if (PROBES[s.probe].straight) { if (p.at === to) p.path = []; else if (p.at != null) p.path = [to]; else { p.leg = { a: p.leg.a, f: { x: p.x, y: p.y }, b: to, d: 0 }; p.path = []; } p.to = to; return true; }
  const from = p.at ?? (p.leg.d > G.map.lane(p.leg.a, p.leg.b) / 2 ? p.leg.b : p.leg.a), w = ways(G.map, from).path(to); if (!w) return false; if (p.at != null) p.path = w.slice(1); else if (from === p.leg.b) p.path = w.slice(1); else { p.leg = { a: p.leg.b, b: p.leg.a, d: G.map.lane(p.leg.a, p.leg.b) - p.leg.d }; p.path = w.slice(1); } p.to = to; return true;
}
export const probeYears = (G, p, to, s = G.sys[0]) => { if (PROBES[s.probe].straight) return Math.hypot(p.x - G.nodes[to].x, p.y - G.nodes[to].y) / probeSpeed(s); const from = p.at ?? p.leg.b, w = ways(G.map, from).d[to], x = p.at != null ? 0 : legLen(G, p) - p.leg.d; return (w + x) / probeSpeed(s); };
// What a probe with nothing to do would look at next: the nearest unknown light, a comet it can still catch, an old beacon, or the edge of what is known. like: an element it would rather have.
export function scout(G, i, p, like = null) {
  const s = G.sys[i], others = s.probes.filter((q) => q !== p), taken = (id) => others.some((q) => q.to === id || q.queue.includes(id)); let best = null; const add = (n, v) => { if (!best || v < best.v) best = { v, n }; };
  for (const n of G.nodes) { if (n.id === p.at || taken(n.id)) continue; if (n.world && n.taken < 0 && n.seen[i] && !n.known[i] && !n.found?.[i] && (!n.heart || G.heart)) add(n, probeYears(G, p, n.id, s) / (like && byId[n.world].kinds[0] === like ? 1.6 : 1)); if (n.comet && (i || n.seen[i])) { const y = probeYears(G, p, n.id, s); if (y <= n.comet.till - G.t - .3 && y <= 5) add(n, y * 1.1); } if (!i && n.type === 'beacon' && n.seen[i] && !n.read?.[i]) add(n, probeYears(G, p, n.id, s) * 1.1); if (!i && n.seen[i] && !n.comet && n.to.some((q) => !G.nodes[q].seen[i])) add(n, 6 + probeYears(G, p, n.id, s) * 1.5); }
  return best ? sendProbe(G, i, p.n, best.n.id) : false;
}
const legLen = (G, u) => (u.leg.f ? Math.hypot(u.leg.f.x - G.nodes[u.leg.b].x, u.leg.f.y - G.nodes[u.leg.b].y) : G.map.lane(u.leg.a, u.leg.b));
// Moves it; returns the places it reached.
function move(G, u, step) { const got = []; while (step > 0) { if (u.at != null) { if (!u.path.length) break; u.leg = { a: u.at, b: u.path.shift(), d: 0 }; u.last = u.at; u.at = null; } const L = legLen(G, u), go = Math.min(step, L - u.leg.d); u.leg.d += go; step -= go; if (L - u.leg.d < 1e-6) { u.at = u.leg.b; u.leg = null; got.push(u.at); if (u.raider || u.rings) break; } } if (u.at != null) { u.x = G.nodes[u.at].x; u.y = G.nodes[u.at].y; } else { const a = u.leg.f ?? G.nodes[u.leg.a], b = G.nodes[u.leg.b], k = u.leg.d / Math.max(1e-6, legLen(G, u)); u.x = a.x + (b.x - a.x) * k; u.y = a.y + (b.y - a.y) * k; } return got; }

// ---- Worlds
export const wildPop = (G) => 1 + Math.floor(G.t / POP.wild);   // how many people a world nobody took has by now
export const planets = (s) => live(s).length;
export const free = (s) => planets(s) < 6;
export const owned = (s) => live(s).reduce((a, x) => a + 1 + (x.p.b ? 1 : 0) + (x.p.great ? 1 : 0), 0);
const thrift = (s) => { const n = read(s).sets.energy; return n > 2 ? SIX.cost[1] : n > 1 ? SIX.cost[0] : 1; };
export const costOf = (s, base) => cost(s, base);
const cost = (s, base) => Math.round(base * (s.ease ?? 1) * Math.pow(PRICE.more, Math.max(0, owned(s) - 1)) * thrift(s));
export const priceOf = (id, s) => cost(s, PRICE[byId[id].rarity]);
export const buildPrice = (s, great = false) => cost(s, (great ? PRICE.great : PRICE.build) * (1 - (read(s).T.cheap ?? 0)));
export function survey(G, i, id) { const n = G.nodes[id], s = G.sys[i]; if (n.known[i] || !n.world || !(n.found?.[i] || s.at === id || s.probes.some((p) => p.at === id))) return {}; return reveal(G, i, n); }
function reveal(G, i, n) { const s = G.sys[i], pay = PROBES[s.probe].pay, got = {}; n.known[i] = true; if (read(s).T.survey) { got.science = Math.round(6 + G.t * .5); s.science += got.science; } if (pay && s.at !== n.id) { got.energy = Math.round(pay[0] + pay[1] * G.t); s.energy += got.energy; } return got; }
export const canSurvey = (G, i, id) => { const n = G.nodes[id]; return !!n.world && n.taken < 0 && !n.known[i] && (!n.heart || G.heart) && (G.sys[i].at === id || G.sys[i].probes.some((p) => p.at === id) || !!n.found?.[i]); };
export const guarded = (G, id) => { const n = G.nodes[id]; return (!!n.guardK && !n.done) || G.raiders.some((r) => r.guard === id); };
export const takeable = (G, i, id) => { const n = G.nodes[id]; return !!n?.world && n.taken < 0 && n.known[i] && !guarded(G, id) && (!n.heart || G.heart) && !(n.hold?.[i] > G.t) && (n.world !== HEART || (n.gate?.side === i && n.gate.open)); };
// The planet as it would arrive: with the people it has, and with whatever the one it replaces leaves it.
export function arrival(G, s, id, gone = null) { const n = G.nodes.find((x) => x.world === id && x.taken < 0), p = planet(id, { took: G.t, pop: (n?.left ?? (n?.heart ? 6 : wildPop(G))) + (read(s).T.settle ?? 0) }); if (gone) { p.b = gone.b; p.great = gone.great; p.moon = gone.moon; p.pop = Math.max(p.pop, gone.pop); p.food = gone.food; } return p; }
export const shift = (rings, ring) => { const o = [0, 1, 2, 3, 4, 5].filter((r) => !rings[r]).sort((a, b) => Math.abs(a - ring) - Math.abs(b - ring))[0]; rings[o] = rings[ring]; rings[ring] = null; };
// Takes the world where the system stands. ring: where it goes. With six planets, the one on that ring is left behind; otherwise it moves to the nearest free ring.
export function capture(G, i, ring) {
  const s = G.sys[i], id = s.at, n = G.nodes[id]; if (id == null || G.fight || !takeable(G, i, id)) return false; const gone = free(s) ? null : s.rings[ring]; if (!free(s) && !gone) return false;
  const c = priceOf(n.world, s); if (s.energy < c) return false; s.energy -= c; const w = byId[n.world], p = arrival(G, s, n.world, gone); if (gone) s.rings[ring] = null; else if (s.rings[ring]) shift(s.rings, ring);
  s.rings[ring] = p; s.dirty = true; p.hp = read(s).at[ring].wall; n.taken = i; tell(G, 'took', { side: i, id: w.id, node: id }); const g = w.eco.gift; if (g && !s.gifts[w.id]) for (const [k, v] of Object.entries(g)) give(s, k, v); s.gifts[w.id] = 1;
  if (gone) { n.world = gone.id; n.taken = -1; n.known[i] = true; (n.hold ??= each(0))[i] = G.t + 3; n.left = 1; if (s.fav === gone.id) s.fav = w.id; } return true;
}
export function give(s, k, v) { if (k === 'energy') s.energy += v; if (k === 'science') s.science += v; if (k === 'prestige') s.score += v; if (k === 'food') { const q = [s.hub, ...live(s).map((x) => x.p)]; for (const p of q) p.food += v / q.length; } }
export function build(G, i, ring, b) { const s = G.sys[i], p = s.rings[ring]; if (!p || p.b || p.dark || G.fight) return false; const c = buildPrice(s); if (s.energy < c) return false; s.energy -= c; keepShare(s, ring, () => { p.b = b; }); return true; }
export function makeGreat(G, i, ring) { const s = G.sys[i], p = s.rings[ring]; if (!p?.b || p.great || p.dark || G.fight) return false; const c = buildPrice(s, true); if (s.energy < c) return false; s.energy -= c; keepShare(s, ring, () => { p.great = true; }); tell(G, 'great', { side: i, id: p.id, b: p.b }); return true; }
export function raze(G, i, ring) { const s = G.sys[i], p = s.rings[ring]; if (!p?.b || p.dark || G.fight) return false; keepShare(s, ring, () => { p.b = null; p.great = false; }); return true; }
const keepShare = (s, ring, f) => { const L = read(s).L.map((x) => [x.p, x.p.hp / x.wall]); f(); s.dirty = true; const I = read(s); for (const [p, k] of L) { const x = I.L.find((y) => y.p === p); if (x) p.hp = Math.min(1, k) * x.wall; } void ring; };
export function setMoon(G, i, ring, k) { const s = G.sys[i], p = s.rings[ring], j = s.moons.indexOf(k); if (!p || j < 0 || G.fight) return false; s.moons.splice(j, 1); if (p.moon) s.moons.push(p.moon); keepShare(s, ring, () => { p.moon = k; }); return true; }
export function order(G, i, rings) { const s = G.sys[i]; if (G.fight || rings.length !== 6 || rings.filter(Boolean).length !== planets(s) || rings.some((p) => p && !s.rings.includes(p))) return false; keepShare(s, 0, () => { s.rings = rings.slice(); }); return true; }
// The calling of the capital: chosen once, from year CALL.from on, then raised, level by level.
export const callPrice = (s) => Math.round((CALL.cost[s.call ? s.call.lv : 0] ?? 0) * (s.ease ?? 1) * thrift(s));
export function setCall(G, i, k) { const s = G.sys[i]; if (s.call || G.t < CALL.from || !CALLINGS[k] || G.fight) return false; keepShare(s, 0, () => { s.call = { k, lv: 1 }; }); tell(G, 'called', { side: i, call: k, lv: 1 }); return true; }
export function raiseCall(G, i) { const s = G.sys[i]; if (!s.call || s.call.lv >= CALL.cost.length || G.fight) return false; const c = callPrice(s); if (s.energy < c) return false; s.energy -= c; keepShare(s, 0, () => { s.call = { ...s.call, lv: s.call.lv + 1 }; }); tell(G, 'called', { side: i, call: s.call.k, lv: s.call.lv }); return true; }
export function favour(G, i, who) { G.sys[i].fav = who; return true; } // null, 'hub' or the id of a planet

// ---- Technologies
export const techPrice = (s) => Math.round(TECH.first * Math.pow(TECH.more, s.tech.length));
export function offerFor(G, s) { // the more of a trait you carry, the likelier its technologies; never two of the same trait
  const I = read(s), n = I.sets.science > 1 ? 4 : 3, late = s.tech.length >= TECH.tier, L = TECHS.filter((t) => !s.tech.includes(t.id) && (t.tier === 1 || late)), o = []; const weight = (t) => (t.tag ? .25 + 1.6 * Math.pow(I.n[t.tag], 1.4) : 1.1) * (t.tier === 2 ? 1.5 : 1);
  while (o.length < n) { const P = L.filter((t) => !o.includes(t) && !(t.tag && o.some((x) => x.tag === t.tag)) && !(t.war && o.some((x) => x.war))); if (!P.length) break; let r = G.rnd() * P.reduce((a, t) => a + weight(t), 0); o.push(P.find((t) => (r -= weight(t)) <= 0) ?? P.at(-1)); } return o.map((t) => t.id);
}
export function learn(G, i, id) { const s = G.sys[i]; if (!s.offer?.includes(id)) return false; const rest = s.offer.filter((t) => t !== id), two = read(s).sets.science > 2 && rest.length ? rest[Math.floor(G.rnd() * rest.length)] : null; s.offer = null; keepShare(s, 0, () => { s.tech = [...s.tech, id, ...(two ? [two] : [])]; }); tell(G, 'learned', { side: i, id }); if (two) tell(G, 'learned', { side: i, id: two, extra: true }); return true; }

// ---- Raiders: small systems of hollow worlds
// How strong they are for whoever they will meet: trial fights find where it would be even, and they get a share of the way there. Growing strong still pays, but never makes them harmless.
function toughen(G, r, prey, share) { const W = r.rings.filter(Boolean).map((p) => p.w), at = W.map((w) => [w.war.pow, w.hull]), put = (k) => { W.forEach((w, i) => { w.war.pow = at[i][0] * k; w.hull = at[i][1] * k; }); r.dirty = true; fresh(r); }, me = copy(prey); for (const p of me.rings) if (p) p.dark = 0; fresh(me); let lo = 1, hi = 1; while (hi < 4000 && trial(me, r, { dt: .16 }).margin > 0) { lo = hi; hi *= 2.2; put(hi); } if (hi === 1) return; for (let i = 0; i < 4; i++) { const m = Math.sqrt(lo * hi); put(m); if (trial(me, r, { dt: .16 }).margin > 0) lo = m; else hi = m; } put(Math.max(1, Math.pow(lo, RAID.match.keep) * share)); }
const RAW = { heat: 'Cinders', cold: 'Shards', shadow: 'Husks', light: 'Lamps', water: 'Bloom' };
const middle = (G) => G.sys.slice().sort((a, b) => might(a) - might(b))[Math.floor(SIDES / 2)];
export function raider(G, node, mul = 1, guard = null, extra = 0, prey = null) { // measured against the middle one of all systems, so being weak is dangerous and being strong is safe
  if (prey) prey = middle(G);
  const k = Object.keys(RAW)[guard != null ? (guard * 7 + G.seed) % 5 : Math.floor(G.rnd() * 5)], t = extra ? Math.max(G.t, RAID.old) : G.t, n = Math.min(6, RAID.size[0] + Math.floor(t / RAID.size[1]) + extra), rings = Array(6).fill(null), id = 'r' + G.nextRaid++; for (let i = 0; i < n; i++) { const w = { id: `${id}-${i}`, name: RAW[k], rarity: 'common', climate: null, kinds: [k], res: [], rules: [], eco: null, war: { el: [k], pow: (RAID.power[0] + RAID.power[1] * t) * mul }, hull: (RAID.hull[0] + RAID.hull[1] * t) * mul, traits: [], look: (Math.floor(G.rnd() * 3)) }; rings[5 - i] = { ...planet(w.id), w }; }
  const N = G.nodes[node], r = { raider: true, id, side: 9, name: RAW[k], kind: k, rings, dirty: true, at: node, path: [], leg: null, x: N.x, y: N.y, guard, born: t, truce: 0, last: node, loose: guard == null ? ROAMERS[Math.floor(G.rnd() * ROAMERS.length)] : null }; fresh(r); if (prey && G.t > 3) toughen(G, r, prey, guard == null ? RAID.match.roam[0] + G.rnd() * RAID.match.roam[1] : RAID.match[node === 0 ? 'heart' : extra ? 'legend' : 'camp']); G.raiders.push(r); return r;
}
function raids(G) {
  for (const n of G.nodes) if (!n.guardMade && ((n.type === 'camp') || (n.world && !n.heart && G.map.legends.includes(n.id)))) { n.guardMade = true; n.guardK = n.type === 'camp' ? RAID.camp : RAID.legend; }
  if (G.t >= G.raid) { const first = G.raid === RAID.from; G.raid += sizeOf(G).raid ?? RAID.every; for (let k = 0; k < SIDES; k++) { const camps = G.nodes.filter((n) => n.type === 'camp' && !n.done && (n.id - 1) % SIDES === k); if (!camps.length || G.raiders.filter((r) => !r.guard).length >= (sizeOf(G).bands ?? 2 * SIDES)) continue; const at = camps[Math.floor(G.rnd() * camps.length)], prey = G.sys.slice().sort((a, b) => between(a, at) - between(b, at))[0], r = raider(G, at.id, 1, null, 0, prey); r.roam = 0; r.eager = first; } }
}
// Guards are made when somebody comes near, as strong as the year asks for.
function guards(G, s) { if (s.at == null && !s.leg) return; const ids = s.at != null ? near(G, s.at, 1).keys() : [s.leg.b]; for (const id of ids) { const n = G.nodes[id]; if (n.guardK && !n.done && !G.raiders.some((r) => r.guard === id)) raider(G, id, n.guardK, id, n.guardK > 1 ? 1 : 0, s); } }

// The gate of the Heart (Brian, 2026-12-25: "so other players have some time to react and try and contest you taking it"). Once the guards are beaten, one system at a time can open it, by staying there for TIME.gate years; everyone is told. Leaving, or losing a fight there, throws the count away, and who lost has to leave before trying again.
export const gateLeft = (G) => { const g = G.nodes[0].gate; return g ? Math.max(0, TIME.gate - g.t) : null; };
function gate(G, dt) { const n = G.nodes[0]; for (const s of G.sys) if (s.barred && s.at !== 0) s.barred = false; if (!G.heart || n.world !== HEART || n.taken >= 0 || guarded(G, 0)) return; const stays = (s) => s.at === 0 && !s.path.length && !s.barred && !out(s);
  if (n.gate && !stays(G.sys[n.gate.side])) shutGate(G); if (!n.gate) { const s = G.sys.filter(stays).sort((a, b) => might(b) - might(a))[0]; if (!s) return; n.gate = { side: s.side, t: 0, open: false }; tell(G, 'gate', { side: s.side }); }
  n.gate.t += dt; if (!n.gate.open && n.gate.t >= TIME.gate) { n.gate.open = true; tell(G, 'gateOpen', { side: n.gate.side }); } }
function shutGate(G) { const g = G.nodes[0].gate; if (!g) return; G.nodes[0].gate = null; tell(G, 'gateLost', { side: g.side }); }

// What a camp holds, for whoever beats it.
export const lootOf = (G, n) => { const [a, b] = LOOT[n.loot] ?? [0, 0]; return Math.round(a + b * G.t); };
function loot(G, s, n, kind, pays) { const k = n.loot, v = lootOf(G, n), i = s.side; pays.loot = k; if (k === 'moon') { s.moons.push(kind); pays.moon = kind; } else if (k === 'people') { s.hub.pop += v; s.dirty = true; pays.people = v; } else if (k === 'maps') { const L = G.nodes.filter((q) => q.world && q.taken < 0 && !q.known[i] && !q.found?.[i] && !q.heart).sort((a, b) => between(a, s) - between(b, s)).slice(0, v); pays.maps = L.map((q) => q.id); for (const q of L) { q.seen[i] = true; (q.found ??= each(false))[i] = true; } } else { give(s, k, v); pays[k] = (pays[k] ?? 0) + v; } }

// ---- One step of time
const RANGE = FIGHT.reach; export const between = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
// A fight. Years stand still while it lasts. One without the first player is settled at once.
export function startFight(G, a, b) { const f = { a, b, t: 0, id: `${a.id ?? a.side}-${b.id ?? b.side}`, mine: a.side === 0 || b.side === 0 }; if (ear?.G === G) ear.fight(a, b); a.took = b.took = a.paid = b.paid = 0; a.hunted = b.hunted = false; square(a, b); ready(a); ready(b); a.fight = b.fight = f; if (f.mine && !G.auto) { G.fight = f; tell(G, 'fight', { f }); return f; } tell(G, 'fight', { f }); while (!step(G, f, .1)); return f; }
function step(G, f, dt) { const { a, b } = f; fight1(a, dt, b, a.acts, f.t); fight1(b, dt, a, b.acts, f.t); f.t += dt; const A = out(a), B = out(b); if (A || B) { endFight(G, f, A && B ? (a.took >= b.took ? 0 : 1) : A ? 1 : 0); return true; } if (f.t >= FIGHT.longest) { endFight(G, f, leftOf(a) >= leftOf(b) ? 0 : 1, 'time'); return true; } return false; }
export const fightStep = (G, dt) => { while (dt > 1e-6 && G.fight) { const d = Math.min(.05, dt); dt -= d; if (step(G, G.fight, d)) break; } };
function endFight(G, f, win, how = null) {
  const [A, B] = [f.a, f.b], pays = { energy: 0, prestige: 0 }, W = win ? B : A, L = win ? A : B; G.fight = null; for (const s of [A, B]) { thicken(s, 1); s.fight = null; for (const x of read(s).L) { const p = x.p; p.burn = p.charge = p.armour = p.over = 0; if (p.dark > 90) { p.dark = s === W ? FIGHT.won : FIGHT.dark; s.dirty = true; } } }
  W.won = (W.won ?? 0) + 1; L.lost = (L.lost ?? 0) + 1;
  if (!W.raider) { if (L.raider) { { const v = Math.round(RAID.prize[0] + RAID.prize[1] * G.t + (L.guard != null ? 10 : 0)); pays.energy = v; W.energy += v; } G.raiders.splice(G.raiders.indexOf(L), 1); if (L.guard != null) { const n = G.nodes[L.guard]; n.done = true; if (n.type === 'camp') loot(G, W, n, L.kind, pays); } else if (L.loose) { const v = Math.round(LOOSE[0] + LOOSE[1] * G.t); give(W, L.loose, v); pays[L.loose] = (pays[L.loose] ?? 0) + v; } } else { pays.energy = FIGHT.spoils + FIGHT.each * W.took; W.energy += pays.energy; pays.prestige = Math.round(L.score * stake(G, L)); L.score -= pays.prestige; W.score += pays.prestige; } if (W.paid) { pays.energy += W.paid; W.energy += W.paid; } if (read(W).T.herald) { pays.herald = Math.round(10 + G.t); W.score += pays.herald; } for (const x of read(W).on) for (const [k, v] of Object.entries(x.w.eco?.win ?? {})) { const q = Math.round(v * (1 + (x.p.pop - 1) * read(W).each)); give(W, k, q); pays[k] = (pays[k] ?? 0) + q; } if (!FIGHT.hold) W.hunt = null; else if (W.hunt === (L.raider ? L.id : L.side)) { W.hunt = null; W.path = []; } /* a chase ends with the fight it was for, not with one on the way there: until 2026-12-28 it did, and the system flew on to where they had been */ W.dare = null; if (!L.raider) W.calm[L.side] = L.calm[W.side] = FIGHT.truce; }
  else { pays.energy = Math.round(L.energy * RAID.theft); L.energy -= pays.energy; if (W.guard == null) W.roam = G.t + 8; fresh(W); }
  if (!L.raider) { if (L.at === 0) { L.barred = true; if (G.nodes[0].gate?.side === L.side) shutGate(G); } if (W.raider) { L.truce = Math.max(L.truce, FIGHT.truce * .7); L.shun = L.at; } if (FIGHT.hold && L.hunt != null && L.hunt !== (W.raider ? W.id : W.side)) tell(G, 'lost', { side: L.side, on: L.hunt, why: 'beaten' }); L.hunt = null; L.dare = null; L.path = []; L.queue = []; L.goal = null; }
  G.stats.fights.push({ t: G.t, a: A.side, b: B.side, win: W.side, len: f.t }); tell(G, 'fightEnd', { f, win, how, pays });
}
function arrive(G, s, id) { const i = s.side, n = G.nodes[id]; if (i === 0 && s.hunt == null && s.path.length && s.path.slice(0, -1).some(danger(G, 0))) steer(G, s, s.path.at(-1)); /* weaker than when it left: it looks for another way */ if (s.shun !== id) s.shun = null; see(G, i, id, TRAVEL.see); touch(G, i, id, s); if (!s.path.length && s.hunt == null) { const held = guarded(G, id); if (held || !onward(G, i, s)) tell(G, 'arrived', { side: i, node: id }); } if (n.type === 'camp' || n.guardK) guards(G, s); }
// A world your system waits at without the Energy for it: the player asked to be told. Gone as soon as the system leaves or the world does.
export function wish(G, id) { const s = G.sys[0]; s.wish = s.wish === id || s.at !== id ? null : id; return s.wish != null; }
export function granted(G) { const s = G.sys[0], n = s.wish != null && G.nodes[s.wish]; if (!n) return null; if (s.at !== s.wish || !n.world || n.taken >= 0) { s.wish = null; return null; } if (s.energy < priceOf(n.world, s) || !takeable(G, 0, n.id)) return null; const id = s.wish; s.wish = null; return id; }
function touch(G, i, id, s) { // s: the system itself, or null for a probe
  // whatever lies there and can be had by coming by
  const n = G.nodes[id]; if (n.world && n.taken < 0 && !n.known[i] && (!n.heart || G.heart)) { (n.found ??= each(false))[i] = true; tell(G, 'found', { side: i, node: id }); }
  if (n.comet) { const { res } = n.comet; n.comet = null; const [a, b] = COMET.gives[res], v = Math.round((a + b * G.t) * (s ? 1 : PROBES[G.sys[i].probe].comet)); give(G.sys[i], res, v); tell(G, 'comet', { side: i, node: id, res, n: v }); }
  if (n.type === 'beacon' && !(n.read ??= each(false))[i]) { n.read[i] = true; if (i === 0) { const d = near(G, id, 99), to = [n.legend, ...G.map.rumoured.slice().sort((a, b) => d.get(a) - d.get(b))].find((q) => { const r = G.rumours.find((x) => x.id === q); return r && r.clue < 3 && !solved(G, q) && !G.nodes[q].dust; }); if (to != null) clue(G, to); else { const v = Math.round(10 + G.t); G.sys[0].science += v; tell(G, 'oldnews', { n: v }); } } }
  if (s && !n.done) { if (n.type === 'moon') { n.done = true; s.moons.push(n.moon); tell(G, 'moon', { side: i, node: id, moon: n.moon }); } if (n.type === 'wreck') { n.done = true; const g = Math.round(n.gift * (1 + G.t / 30)); s.energy += g; tell(G, 'wreck', { side: i, node: id, n: g }); } }
}
// A legendary world you have already found, or that somebody took, needs no more clues.
// Nobody speaks of a world while a dust cloud hides it: it cannot be found or taken before the cloud clears, so a clue would only waste a journey (Brian, 2026-12-27; only a Large map has such worlds).
// The world at a place, also while a dust cloud still hides it.
export const worldAt = (G, id) => G.nodes[id].world ?? G.nodes[id].hid;
export const solved = (G, id) => { const n = G.nodes[id]; return n.known[0] || !!n.found?.[0] || n.taken >= 0; };
export function clue(G, legend) { if (solved(G, legend) || G.nodes[legend].dust) return; const r = G.rumours.find((x) => x.id === legend); if (!r || r.clue >= 3) return; r.clue++; if (!r.spot) { const n = G.nodes[legend], a = G.rnd() * 6.28; r.spot = [n.x + Math.cos(a) * 14, n.y + Math.sin(a) * 14]; const b = G.rnd() * 6.28; r.spot2 = [n.x + Math.cos(b) * 6, n.y + Math.sin(b) * 6]; } if (r.clue === 3) G.nodes[legend].seen[0] = true; tell(G, 'clue', { r }); }
export const ring = (r) => (r.clue === 1 ? { x: r.spot[0], y: r.spot[1], r: 36 } : r.clue === 2 ? { x: r.spot2[0], y: r.spot2[1], r: 17 } : null);

export const hard = (G) => (G.old && FOES[G.foes].was) || sizeOf(G).foes?.[G.foes] || FOES[G.foes]; // the numbers of this difficulty; old: the game as it was scored, with the rivals of then and what they earned
export const boost = (G, s) => (s.hand ?? (s.side && !G.fair ? hard(G).boost[0] + (hard(G).boost[1] - hard(G).boost[0]) * Math.min(1, G.t / 60) : 0)); // how much more a rival earns than you would
export const stake = (G, s) => { const o = G.sys.filter((x) => x !== s), a = Math.max(1, o.reduce((n, x) => n + x.score, 0) / o.length); return Math.min(FIGHT.top, FIGHT.share + FIGHT.more * Math.max(0, s.score / a - 1)); }; // what share of its Prestige it loses with a fight: the further ahead, the more

export const second = (G, i = 0) => Math.max(1, ...G.sys.filter((s) => s.side !== i).map((s) => s.score));

export function tick(G, dt = TIME.tick) {
  if (G.over || G.fight) return; G.t += dt; raids(G); for (const s of G.sys) s.ease = s.side && !G.fair ? hard(G).ease : 1; /* how dearly it pays: the difficulty, nothing else */
  if (!G.calls && G.t >= CALL.from) { G.calls = true; tell(G, 'calling', { side: 0 }); }
  if (!G.pact && G.t >= 58) { G.pact = 1; if (G.sys[0].score > second(G)) tell(G, 'pact'); }
  if (!G.heart && G.t >= TIME.heart) { G.heart = true; const n = G.nodes[0]; n.guardK = RAID.heart; n.guardMade = true; tell(G, 'heart'); for (const s of G.sys) if (s.at === 0) touch(G, s.side, 0, s); }
  { const L = G.nodes.filter((n) => n.dust && n.dust <= G.t); if (L.length) { for (const n of L) { n.world = n.hid; n.type = 'planet'; delete n.hid; delete n.dust; for (const s of G.sys) { if (n.to.some((q) => G.nodes[q].seen[s.side])) n.seen[s.side] = true; if (s.at === n.id) touch(G, s.side, n.id, s); else if (s.probes.some((p) => p.at === n.id)) touch(G, s.side, n.id, null); } } const lit = L.filter((n) => n.seen[0]).map((n) => n.id); tell(G, 'dust', { n: lit.length, ids: lit }); } }
  if (G.t >= G.comet) { G.comet += sizeOf(G).comet ?? COMET.every; for (const n of G.nodes) if (n.comet && n.comet.till < G.t) n.comet = null; if (G.nodes.filter((n) => n.comet).length < (sizeOf(G).comets ?? COMET.most)) { const L = G.nodes.filter((n) => !n.comet && !n.world && !n.heart && n.type !== 'dust' && !(n.type === 'camp' && !n.done) && !G.sys.some((s) => s.at === n.id || s.probes.some((p) => p.at === n.id))); if (L.length) { const n = L[Math.floor(G.rnd() * L.length)], K = Object.keys(COMET.gives); n.comet = { res: K[Math.floor(G.rnd() * K.length)], till: G.t + COMET.life }; tell(G, 'sighted', { node: n.id }); } } }
  // Rumours that come by themselves. One that could only be about a world in dust waits until a cloud clears (G.owed).
  if ([2, 16, 30].some((y) => G.t >= y && G.t - dt < y) || G.owed) { const left = G.rumours.filter((x) => !x.clue && !solved(G, x.id)), open = left.filter((x) => !G.nodes[x.id].dust), due = [2, 16, 30].some((y) => G.t >= y && G.t - dt < y); if (open.length) { const d = near(G, G.sys[0].home, 99); clue(G, open.sort((a, b) => d.get(a.id) - d.get(b.id))[0].id); if (!due) G.owed--; } else if (due && left.length) G.owed = (G.owed ?? 0) + 1; }
  for (const s of G.sys) {
    s.truce = Math.max(0, (s.truce ?? 0) - dt); for (let j = 0; j < SIDES; j++) s.calm[j] = Math.max(0, s.calm[j] - dt); live1(s, dt, G.t, (T, d) => { const k = d * (1 + boost(G, s)); s.energy += T.energy * k; s.score += T.prestige * k; s.science += T.science * k; }, (q) => { if (read(s).rule.bloom) { s.score += ONES.bloom; s.science += ONES.bloom; } tell(G, 'born', { side: s.side, q }); });
    if (!s.offer && s.science >= techPrice(s) && s.tech.length < TECHS.length - 3) { s.science -= techPrice(s); s.offer = offerFor(G, s); tell(G, 'tech', { side: s.side }); }
    for (const p of s.probes) if (p.path.length || p.leg) for (const id of move(G, p, probeSpeed(s) * dt)) { see(G, s.side, id, PROBES[s.probe].see); if (!p.path.length || G.nodes[id].type === 'beacon' || G.nodes[id].comet) touch(G, s.side, id, null); if (!p.path.length) { p.to = null; if (!onward(G, s.side, p)) tell(G, 'probe', { side: s.side, n: p.n, node: id }); } }
    for (const p of s.probes) if (p.auto && p.at != null && !p.path.length && !p.queue.length && !p.goal && G.t >= (p.next ?? 0) && !scout(G, s.side, p)) p.next = G.t + .5;
    if (s.hunt != null) follow(G, s); else if (s.at != null && !s.path.length && (s.queue.length || s.goal) && !guarded(G, s.at)) onward(G, s.side, s); wary(G, s); if (s.path.length || s.leg) { for (const id of move(G, s, speedOf(G, s) * dt)) arrive(G, s, id); } guards(G, s);
  }
  for (const r of G.raiders) { if (r.guard != null) continue; r.roam = Math.max(r.roam, 0);
    if (r.at != null && !r.path.length && G.t > r.roam) { const prey = G.sys.filter((s) => s.truce <= 0 && (r.eager || between(s, r) < RAID.eyes)).sort((a, b) => between(a, r) - between(b, r))[0], N = G.nodes[r.at], to = prey ? N.to.slice().sort((a, b) => dist(G, a, prey) - dist(G, b, prey))[0] : N.to[Math.floor(G.rnd() * N.to.length)]; if (prey && prey.at === r.at) { /* already here */ } else if (to && !G.nodes[to].heart) r.path = [to]; }
    if (r.path.length || r.leg) move(G, r, RAID.speed * dt); for (const x of read(r).L) x.p.lap = (x.p.lap + .9 * dt) % 1;
  }
  gate(G, dt);
  // Who meets whom
  for (const s of G.sys) { if (out(s) || G.fight) continue; const f = s.hunt == null ? null : prey(G, s.hunt);
    if (f && !noHunt(G, s.side, s.hunt) && between(s, f) < FIGHT.near) { startFight(G, s, f); continue; } // whoever is after somebody gets the fight as soon as they are near, wherever that is
    if (FIGHT.meet) { let o = null; for (const q of G.sys) if (q !== s && calm(s, q) <= 0 && !out(q) && between(s, q) < FIGHT.near && (!o || between(s, q) < between(s, o))) o = q; if (o) { if (o.hunt === s.side) startFight(G, o, s); else startFight(G, s, o); continue; } } // and any two systems that come as near as that fight, chase or no chase; while the first player's fight runs the others wait for its end
    const r = G.raiders.find((r) => !out(r) && (r.guard != null ? s.at === r.guard && (s.dare === r.guard || (s.truce <= 0 && s.shun !== r.guard)) : s.truce <= 0 && G.t >= (r.roam ?? 0) && between(s, r) < RANGE)); if (r) startFight(G, s, r); } // raiders come at anyone, except for a while at somebody they have beaten; what you attack yourself always fights back
  if (G.t >= TIME.years && !G.fight) { G.over = true; tell(G, 'over'); }
}
const dist = (G, id, u) => Math.hypot(G.nodes[id].x - u.x, G.nodes[id].y - u.y);
export const final = (G) => G.sys.map((s) => ({ side: s.side, score: Math.floor(s.score) + Math.floor(s.energy / 4) })).sort((a, b) => b.score - a.score);
// How a fight would go, in words. Tried three times: as things stand, and with either side hitting a third harder, because both keep changing until they meet. Only a fight that comes out the same each time is called certain.
export function forecast(a, b) {
  if (out(a)) return { m: -1, word: 'You have no planet to fight with', sure: true, why: '', good: 0 }; const r = trial(a, b), m = r.margin, up = trial(a, b, { edge: [1.33, 1] }).margin, down = trial(a, b, { edge: [1, 1.33] }).margin, sure = m > 0 ? down > 0 : up < 0;
  const word = !sure ? `It could go either way${m > .1 ? ', and you look a little stronger' : m < -.1 ? ', and they look a little stronger' : ''}` : m > .5 ? 'You should win easily' : m > 0 ? 'You should win' : m > -.3 ? 'You would probably lose' : 'You would lose badly'; return { m, r, word, sure, why: m < .15 || !sure ? why(a, b) : '', good: !sure ? 1 : m > 0 ? 2 : 0 };
}
// What about them hurts you most, and what answers it.
function why(a, b) { const A = read(a), B = read(b), wa = A.on.reduce((q, x) => q + x.wall, 0), wb = B.on.reduce((q, x) => q + x.wall, 0), hit = (I) => I.on.reduce((q, x) => q + x.strike * x.rate, 0); if (B.n.cold && B.n.cold >= B.on.length / 2) return A.n.heat ? 'Their armour stops much of what you throw. Your Burn goes through it: more Fire would help.' : 'Their armour stops much of what you throw. Burn goes through it, and you have no Fire.'; if (B.n.water && B.n.water >= B.on.length / 2) return 'They mend almost as fast as you hit. A few big blows beat many small ones.'; if (B.on.length > A.on.length) return `They have ${B.on.length} planets against your ${A.on.length}.`; if (hit(B) > hit(A) * 1.2) return 'They strike harder than you. A Bastion or an Ice planet on the outside would buy you time.'; if (wb > wa * 1.2) return 'They have more Health than you. You need stronger strikes.'; return ''; }
export { copy, might, worldOf, HEART, HULL, techBy };
// ---- Saving. A game is plain facts, except the map (made again from its seed) and what is only worked out from the rest.
const DROP = new Set(['info', 'fight', 'acts', 'dirty', 'burnt']);
export const pack = (G) => JSON.stringify({ ...G, map: undefined, rnd: undefined, news: [], stats: { fights: [] } }, (k, v) => (DROP.has(k) ? undefined : v));
export function unpack(text) { const o = JSON.parse(text), G = newGame({ seed: o.seed, size: o.size, foes: o.foes, first: o.homes[0], seen: o.seenWorlds ?? [] }), map = makeMap(o.seed, o.homes, o.seenWorlds ?? [], o.size); G.map = map; const nodes = map.nodes; o.nodes.forEach((n, i) => { for (const k of Object.keys(nodes[i])) if (!(k in n)) delete nodes[i][k]; Object.assign(nodes[i], n); }); /* what the saved game no longer has must not come back: cleared dust once brought a second copy of a world */ delete o.nodes; for (const k of Object.keys(o)) G[k] = o[k]; G.nodes = nodes; G.fight = null; G.rnd = seeded(G.seed + Math.floor(G.t * 1000)); for (const s of [...G.sys, ...G.raiders]) { s.dirty = true; read(s); } return G; }
// ---- The log (log.js) may listen to one game: it hears the decisions of the first player as they are made, not what the rules then do with them (deep). It never changes anything, and scripts/galaxy4-same.mjs proves it.
let ear = null, deep = 0; export const listen = (l) => { ear = l; };
const alone = (f) => { deep++; try { return f(); } finally { deep--; } }, heard = (k, f) => (G, i, ...a) => (ear?.G !== G || i !== 0 || deep ? f(G, i, ...a) : alone(() => ear.act(k, a, () => f(G, i, ...a))));
send = heard('send', send); sendProbe = heard('sendProbe', sendProbe); seek = heard('seek', seek); hunt = heard('hunt', hunt); engage = heard('engage', engage); survey = heard('survey', survey); capture = heard('capture', capture); build = heard('build', build); makeGreat = heard('makeGreat', makeGreat); raze = heard('raze', raze); setMoon = heard('setMoon', setMoon); order = heard('order', order); setCall = heard('setCall', setCall); raiseCall = heard('raiseCall', raiseCall); favour = heard('favour', favour); learn = heard('learn', learn);
{ const f = wish; wish = (G, id) => (ear?.G !== G || deep ? f(G, id) : alone(() => { let r; ear.act('wish', [id], () => { r = f(G, id); return true; }); return r; })); }
{ const f = tick; tick = (G, dt) => { if (ear?.G !== G) return f(G, dt); alone(() => f(G, dt)); ear.year(); }; }
