// The night as squad combat, no picture in it. Pure and seeded: the same orders are always the same night. With S.rec on, every function notes what
// happened in S.ev, in order, for the picture to play back. The timeline, points, facing and reach follow the castle's 3D fight (royal-squad-dynasty).
//   const S = create(setup): what the days in the city made of this night (op.js, setup)
//   run(S)        time and Lantern, until one of yours is to act (returns them) or it is over
//   order(S, o)   ['m',x,y] walk  ['f',x,y] turn  ['s',id,x,y] weapon or gift  ['w'] keep watch  ['e'] end the turn  ['leave'] whoever is not cornered slips away
//                 ['g',x,y] everybody walks there unseen  ['open'] force the door  ['carry',uid] lift a fallen spy  ['clear'] nobody left: walk out
import { G, SPIES, WARDS, WEAPONS, GIFTS, FOES, INTENTS, HOLLIS } from './data.js';
import { SECOND, W, H, tile, floor, inside, park, WAYS, WAY0, WARD_AT, WATCH, THIN, MORE, GUARDS, POSTS, CACHES, EXITS, VAN, VAN_EAST, HOLLIS_AT, ACE_POST } from './map.js';
export const key = (x, y) => y * 64 + x;
const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]], D4 = DIRS.slice(0, 4);
const roll = (S) => { let a = (S.rng = (S.rng + 0x6d2b79f5) | 0), t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
export const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
export const walk = (S, x, y) => floor(tile(x, y)) || (tile(x, y) === '+' && S.gate);
export const unit = (S, uid) => S.units.find((u) => u.uid === uid);
export const up = (u) => u.hp > 0 && !u.home && !u.waits && !u.taken;                          // on the board and able to act
export const alive = (S, side) => S.units.filter((u) => up(u) && (!side || u.side === side));
export const at = (S, x, y) => S.units.find((u) => up(u) && u.x === x && u.y === y);
export const spies = (S) => S.units.filter((u) => u.side === 'us' && SPIES[u.kind] && !u.ward);
export const ward = (S) => S.units.find((u) => u.ward);                          // the person the night is for. None on a hunt
export const fallen = (S) => spies(S).filter((u) => u.fallen && !u.taken && !u.home);
export const inDoor = (S, x, y) => !!S.doors.find((d) => d.x === x && d.y === y);
export const doorNear = (S, u) => S.doors.find((d) => d.shut && dist(d, u) < 1.5);
const tac = (u) => !!FOES[u.kind]?.tac;
export const hollis = (S) => S.units.find((u) => u.kind === 'hollis');
export const thing = (id) => WEAPONS[id] ?? GIFTS[id];
export const has = (u, id) => !!u.gifts?.includes(id) && !(u.hushed?.id === id);

// ---------------------------------------------------------------- setting up
export function create(o, rec = false) {
  const A = o.ace, back = o.kind === 'back', hunt = o.kind === 'hunt'; park(o.cars);
  const S = { kind: o.kind, o, rng: (Math.imul(o.seed ?? 1, 7919) + 13) | 0, rec, ev: [], gate: !!(o.entry || o.boat), fog: o.fog ?? 0, crowd: o.crowd ? 3 : 0, routes: o.walk > 0, posts: o.walk > 1, listen: !!o.listen, clock: 0, units: [], marks: [], doors: [], caches: [], next: 1, actor: 0, ap: 0, alarm: false, alarmAt: 0, alarmBy: null, joined: 0, over: null, known: [...(A?.known ?? [])], bodies: [], last: null, went: null,
    stats: { turns: 0, foeTurns: 0, gun: 0, blade: 0, ambush: 0, quiet: 0, uses: {}, answered: 0, taken: 0, downed: 0, shots: 0, met: 0, carried: 0, caches: 0, group: 0 } };
  const start = WAYS[o.from && (o.from !== 'west' || !(back || hunt)) ? o.from : back || hunt ? WAY0 : 'west']; for (const [i, id] of o.spies.entries()) {
    const K = SPIES[id], g = o.gifts[id] ?? [], step = K.step - (g.includes('way') ? 1 : 0), max = K.hp + (g.includes('iron') ? 25 : 0), hp = Math.round(max * (1 - 0.25 * (o.wound?.[id] ?? 0)));
    S.units.push({ uid: S.next++, side: 'us', kind: id, name: K.name, x: start[i][0], y: start[i][1], fx: 0, fy: -1, hp, max, step, aim: K.aim + (g.includes('still') ? 10 : 0), crit: G.crit + (g.includes('luck') ? 15 : 0), dodge: g.includes('second') ? 15 : 0, init: i * 5, gifts: [K.own, ...g], rest: {}, free: Object.fromEntries([K.own, ...g].filter((q) => o.trained?.[id + ':' + q]).map((q) => [q, o.trained[id + ':' + q]])), still: true, edge: 0, blows: 0, iron: 0, slip: 0, taken: null });
  }
  const who = o.lead ?? o.captive; if (who) { const R = WARDS[who] ?? { name: SPIES[who].name, hp: 100, step: 6 }, at0 = back ? WARD_AT.shed : WARD_AT[who], help = !back && o.trust && R.gift, hp = back ? Math.round(R.hp * 0.7) : R.hp; S.units.push({ uid: S.next++, side: 'us', ward: true, kind: who, name: R.name, x: at0[0], y: at0[1], fx: 0, fy: 1, hp, max: R.hp, step: o.trust ? R.step - 1 : R.step, aim: 88, crit: 0, dodge: 0, init: 0, waits: true, gifts: help ? [R.gift] : [], rest: {}, free: {}, ahead: who === 'reyes', trust: !!o.trust }); }
  // the watch: who stands where, less those who were thinned out, more if there is heat
  const list = back || hunt ? POSTS[o.kind].filter((w, i) => !(o.half && i % 2)) : WATCH.map((w, i) => ({ ...w, i })).filter((w) => !THIN.slice(0, Math.min(8, (o.thin ?? 0) + (o.light ?? 0) + (o.fewer ?? 0))).includes(w.i)), cut = back || hunt ? Math.min(list.length - 2, o.thin ?? 0) : 0; if (cut > 0) list.splice(list.length - cut, cut); if (!back && !hunt) list.push(...GUARDS.slice(0, o.guards ?? 0)); list.push(...MORE.slice(0, o.more ?? 0));
  list.forEach((w, i) => { if (w.route.length > 1 && roll(S) < 0.5) { const q = [w.route[0], ...w.route.slice(1).reverse()], at0 = w.route.length === 2 ? w.route[1] : q[0]; w = { ...w, at: at0, route: w.route.length === 2 ? [w.route[1], w.route[0]] : q }; } const u = foe(S, w.kind ?? (o.second && i % 4 === 1 ? 'caller' : 'watcher'), w.at[0], w.at[1], 20 + i * 6); post(u, w); });
  for (const w of S.units) if (w.side === 'them' && spies(S).some((v) => sees(S, w, v.x, v.y, v))) { w.fx = -w.fx; w.fy = -w.fy; }
  if (o.second) for (const w of SECOND[back || hunt ? 'pier' : 'yard']) post(foe(S, w.kind ?? 'watcher', w.at[0], w.at[1], 34), w); // the second night: they expect you, and nobody could thin these out
  if (A && (A.waiting || hunt)) { const w = hunt ? ACE_POST.hunt : ACE_POST.waiting, u = foe(S, 'hollis', w.at[0], w.at[1], 30); aceIn(S, u); post(u, w); }
  for (const e of EXITS(o)) for (const [x, y] of e.at) S.doors.push({ x, y, id: e.id, shut: !!e.shut }); for (const c of CACHES[back || hunt ? 'pier' : 'yard'].slice(0, o.cache ?? 0)) S.caches.push({ x: c[0], y: c[1] });
  return S;
}
function post(u, w) { u.post = true; u.calm = true; u.route = w.route; u.leg = w.route.length > 1 ? 1 : 0; u.looks = w.looks ?? null; const d = w.route.length > 1 ? w.route[1] : [w.at[0] + w.looks[0][0], w.at[1] + w.looks[0][1]]; turnTo(u, d[0], d[1]); }
function aceIn(S, u) { const A = S.o.ace; u.name = A.name; u.hp = u.max = A.hp; u.max = Math.max(A.hp, A.top ?? A.hp); u.ace = A.id; u.did = []; u.intent = null; }
function foe(S, kind, x, y, init) { const K = FOES[kind], u = { uid: S.next++, side: 'them', kind, name: K.name, x, y, fx: 0, fy: 1, hp: K.hp, max: K.hp, aim: K.aim, crit: 5, dodge: 0, init, calm: false, alert: null, known: 0, marked: 0, sweet: 0 }; S.units.push(u); return u; }
export const clone = (S) => ({ ...S, avg: true, rec: false, ev: [], units: S.units.map((u) => ({ ...u, rest: { ...u.rest }, free: { ...u.free } })), marks: S.marks.map((m) => ({ ...m })), doors: S.doors.map((d) => ({ ...d })), caches: S.caches.map((d) => ({ ...d })), stats: { ...S.stats, uses: { ...S.stats.uses } }, bodies: S.bodies.map((b) => ({ ...b })) });
const SHOWN = ['uid', 'x', 'y', 'fx', 'fy', 'hp', 'max', 'init', 'calm', 'alert', 'home', 'waits', 'edge', 'iron', 'slip', 'borrowed', 'known', 'marked', 'sweet', 'watch', 'hushed', 'intent', 'hard', 'ahead', 'down', 'gone', 'sure', 'hits', 'ghost', 'hold', 'risen', 'fallen', 'taken', 'carry', 'carried', 'aimed', 'free', 'rest'];
export const snap = (S) => ({ clock: S.clock, actor: S.actor, ap: S.ap, alarm: S.alarm, joined: S.joined, known: S.known, bodies: S.bodies.slice(), doors: S.doors.map((d) => ({ ...d })), caches: S.caches.map((d) => ({ ...d })), units: S.units.map((u) => { const o = {}; for (const k of SHOWN) if (u[k] !== undefined) o[k] = u[k]; return o; }), marks: S.marks.map((m) => ({ ...m })) });
const note = (S, t, o = {}) => { if (S.rec) S.ev.push({ t, ...o, snap: snap(S) }); };

// ---------------------------------------------------------------- ground and sight
export const kept = (S, u, x, y) => { if (!inDoor(S, x, y) || u.side !== 'us') return false; const w = ward(S); return S.doors.some((d) => d.x === x && d.y === y && d.shut) || (!u.ward && !!w && !w.home && !w.waits); }; // the door is for Reyes first: nobody stands in it before he is through
const R_ = { c: new Float64Array(W * H), f: new Array(W * H), d: new Uint8Array(W * H), b: new Uint8Array(W * H) };
export function reach(S, u, budget, step = stepOf(u), diag = step * G.diag, stop = null) { // the cheapest way to every tile within budget. Friends can be walked through, not stopped on
  const { c: C, f: F, d: DN, b: BL } = R_, open = [{ x: u.x, y: u.y, c: 0, from: null }], out = []; C.fill(1e9); DN.fill(0); BL.fill(0); C[u.y * W + u.x] = 0; for (const v of S.units) if ((up(v) || v.waits) && v !== u && !(u.blind && v.side === 'us') && v.y >= 0 && v.x >= 0 && v.x < W && v.y < H) BL[v.y * W + v.x] = v.side === u.side ? 1 : 2; const go = (x, y) => x >= 0 && y >= 0 && x < W && y < H && walk(S, x, y), WK = new Int8Array(W * H).fill(-1), wk = (x, y) => { if (x < 0 || y < 0 || x >= W || y >= H) return false; const i = y * W + x; return (WK[i] < 0 ? (WK[i] = go(x, y) ? 1 : 0) : WK[i]) === 1; };
  const lift = (n) => { let i = open.length; open.push(n); while (i > 0) { const p = (i - 1) >> 1; if (open[p].c <= n.c) break; open[i] = open[p]; i = p; } open[i] = n; }, take = () => { const t = open[0], n = open.pop(), l = open.length; if (l) { let i = 0; for (;;) { let k = 2 * i + 1; if (k >= l) break; if (k + 1 < l && open[k + 1].c < open[k].c) k++; if (open[k].c >= n.c) break; open[i] = open[k]; i = k; } open[i] = n; } return t; };
  while (open.length) { const n = take(), i = n.y * W + n.x; if (DN[i]) continue; DN[i] = 1; if (n.c > 0 && !BL[i]) out.push(n); if (stop && n.x === stop[0] && n.y === stop[1]) break;
    for (const [dx, dy] of DIRS) { const x = n.x + dx, y = n.y + dy; if (!wk(x, y)) continue; const j = y * W + x; if (BL[j] === 2 || DN[j]) continue; if (dx && dy && !(wk(x, n.y) && wk(n.x, y))) continue; const c = n.c + (dx && dy ? diag : step); if (c > budget + 1e-6 || c >= C[j] - 1e-6) continue; C[j] = c; lift({ x, y, c, from: n }); } }
  const res = new Map(); for (const n of out) if (!kept(S, u, n.x, n.y)) res.set(key(n.x, n.y), n); return res; void F;
}
export const stepOf = (u) => ((u.step ?? 1) + (u.carry ? G.carry.step : 0)) * (u.way ? 0.5 : 1);
export const pathTo = (n) => { const p = []; for (; n; n = n.from) p.unshift([n.x, n.y]); return p; };
const tall = (c) => c === '#' || c === 'V' || c === ' ', LOS = new Map();
const shut = (x, y) => tall(tile(x, y)) || tile(x, y) === '+';
export function clear(a, b) { // nothing tall between two tiles
  const k = key(a.x, a.y) * 4096 + key(b.x, b.y); let r = LOS.get(k); if (r !== undefined) return r; r = true; const n = Math.ceil(dist(a, b) * 6);
  for (let i = 1; i < n && r; i++) if (shut(Math.round(a.x + ((b.x - a.x) * i) / n), Math.round(a.y + ((b.y - a.y) * i) / n))) r = false; LOS.set(k, r); return r;
}
const peeks = (a, b) => { const l = [], dx = Math.sign(b.x - a.x), dy = Math.sign(b.y - a.y), side = (x, y) => { if (floor(tile(x, y))) l.push({ x, y }); }; if (dx && shut(a.x + dx, a.y)) { side(a.x, a.y - 1); side(a.x, a.y + 1); } if (dy && shut(a.x, a.y + dy)) { side(a.x - 1, a.y); side(a.x + 1, a.y); } return l; };
const LEAN = new Map();
export function sight(a, b) { // as above, and whoever stands right behind a wall can lean out round it, both ways
  const k = key(a.x, a.y) * 4096 + key(b.x, b.y); let r = LEAN.get(k); if (r === undefined) { r = clear(a, b) || peeks(a, b).some((p) => clear(p, b)) || peeks(b, a).some((p) => clear(a, p)); LEAN.set(k, r); } return r;
}
// 0 none, 1 low, 2 high: what stands beside b on the side a shoots from
export function cover(a, b) {
  const dx = a.x - b.x, dy = a.y - b.y, ax = Math.abs(dx), ay = Math.abs(dy); if (Math.max(ax, ay) <= 1) return 0; let c = 0; const see = (x, y) => { const t = tile(x, y); if (tall(t) || t === '+') c = Math.max(c, 2); else if (!floor(t) && t !== '~') c = Math.max(c, 1); };
  if (ax >= ay * 0.5 && dx) see(b.x + Math.sign(dx), b.y); if (ay >= ax * 0.5 && dy) see(b.x, b.y + Math.sign(dy)); return c;
}
export function arc(from, to) { const dx = from.x - to.x, dy = from.y - to.y, d = Math.hypot(dx, dy) * Math.hypot(to.fx, to.fy) || 1, a = (Math.acos(Math.max(-1, Math.min(1, (dx * to.fx + dy * to.fy) / d))) * 180) / Math.PI; return a >= G.arc.back ? 'back' : a >= G.arc.side ? 'side' : 'front'; }
function turnTo(u, x, y) { const dx = x - u.x, dy = y - u.y; if (!dx && !dy) return; const a = Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) * (Math.PI / 4); u.fx = Math.round(Math.cos(a)); u.fy = Math.round(Math.sin(a)); }
// can w see somebody standing on (x, y)? who: the spy, for what makes her harder to notice
export function sees(S, w, x, y, who = null) {
  const b = { x, y }, d = dist(w, b), out = !inside(w.x, w.y) || !inside(x, y), fog = out ? S.fog : S.crowd; if (who?.borrowed || who?.veil) return false; if (d <= G.sight.near) return clear(w, b);
  if (S.alarm || !w.post) return d <= (out ? G.sight.huntOut - fog : G.sight.hunt - fog) + 1e-6 && sight(w, b);
  const r = (out ? G.sight.outside - fog : G.sight.inside - fog) - (who && has(who, 'borrowed') ? 2 : 0); if (d > r + 1e-6 || !clear(w, b)) return false;
  const cos = ((x - w.x) * w.fx + (y - w.y) * w.fy) / (d * Math.hypot(w.fx, w.fy)); if (cos < Math.cos((G.sight.half * Math.PI) / 180)) return false; return !(d > G.sight.hide && cover(w, b) >= 1);
}
export const watchers = (S) => S.units.filter((u) => up(u) && u.side === 'them' && !u.stalled);
export const seers = (S, x, y, who) => watchers(S).filter((w) => sees(S, w, x, y, who));
// nobody knows where she is
export const hidden = (S, u) => (u.borrowed ? true : S.alarm ? !u.shown && !seers(S, u.x, u.y, u).length : !S.units.some((w) => up(w) && w.alert?.uid === u.uid));
export const ambushes = (S, u, v) => u.side === 'us' && v.side === 'them' && (u.borrowed || u.ghost ? true : S.alarm ? hidden(S, u) : v.alert?.uid !== u.uid && !(v.kind === 'hollis' && sees(S, v, u.x, u.y, u)));

// ---------------------------------------------------------------- noticing, and the alarm
function notice(S, w, u, why = 'seen') { // a calm one has noticed something: they call it in on their next turn
  if (S.alarm || !up(w) || w.alert || w.known || w.kind === 'image') return; w.alert = { uid: u?.uid ?? 0, why }; w.calm = false; w.init = Math.min(w.init, FOES[w.kind].quick ?? G.notice) + (S.listen ? 20 : 0); S.listen = false; { const l = spies(S).filter((q) => up(q) && q.uid !== S.actor).map((q) => q.init); if (l.length && !(S.actor && unit(S, S.actor).side === 'us')) w.init = Math.max(w.init, Math.min(...l) + 1); } if (S.actor === w.uid) w.wait = true; if (u) turnTo(w, u.x, u.y); note(S, 'notice', { uid: w.uid, of: u?.uid ?? 0, why });
}
function lookAt(S, u) { // she stands on this tile: who sees her?
  if (S.alarm || u.side !== 'us' || u.waits || u.home) return; for (const w of watchers(S)) if (!w.alert && sees(S, w, u.x, u.y, u)) { if (u.kind === 'image') lure(S, w, u); else if (w.kind === 'hollis') alarm(S, w); else notice(S, w, u); }
}
function lure(S, w, u) { if (w.lure === u.uid || w.known) return; w.lure = u.uid; turnTo(w, u.x, u.y); note(S, 'lure', { uid: w.uid, of: u.uid }); }
function lookOut(S, w) { // and the other way round: a calm one looks up
  if (S.alarm || !up(w) || w.alert) return; const l = S.units.filter((u) => up(u) && u.side === 'us' && sees(S, w, u.x, u.y, u)).sort((a, b) => dist(w, a) - dist(w, b)); const i = l.find((u) => u.kind === 'image'); if (i) { lure(S, w, i); return; }
  if (l[0]) { if (w.kind === 'hollis') alarm(S, w); else notice(S, w, l[0]); return; } const b = S.bodies.find((q) => !q.found && sees(S, w, q.x, q.y)); if (b) { b.found = true; notice(S, w, null, 'body'); }
}
export const thud = (w, v) => dist(w, v) <= G.sight.thud && clear(w, v); // whoever stands this close hears it, whichever way they look
function witness(S, by, l, loud) { // an attack: who sees it, and who hears it
  if (S.alarm) return; for (const w of watchers(S)) if (!w.alert && w.post && w.kind !== 'hollis') { if (l.some((v) => v !== w && (sees(S, w, v.x, v.y) || thud(w, v))) || (!by.borrowed && sees(S, w, by.x, by.y, by))) notice(S, w, by); else if (loud && dist(w, by) <= G.sight.loud) notice(S, w, by, 'heard'); }
}
export function alarm(S, by, why = '') {
  if (S.alarm) return; S.marks = S.marks.filter((m) => m.kind !== 'missed'); S.alarm = true; S.alarmAt = S.clock; S.alarmBy = by?.uid ?? 0; for (const u of S.units) if (u.side === 'them') { u.calm = false; u.alert = null; u.lure = 0; }
  if (!S.o.novans) G.vans.forEach(([t, n], i) => S.marks.push({ id: 'van' + i, kind: 'van', init: t + (S.o.van ?? 0), n })); const h = hollis(S); if (h) { if (!h.intent && by && by.side === 'us' && S.o.ace.gifts.includes('quick')) { h.intent = { id: 'quick', to: by.uid, at: [h.x, h.y] }; h.init = 1; for (const u of spies(S)) if (u.uid !== S.actor) u.init = Math.max(u.init, 2); note(S, 'intent', { uid: h.uid, id: 'quick', to: by.uid }); } else if (!h.intent) { h.intent = { id: 'ear', at: [h.x, h.y] }; h.init = Math.max(h.init, 14); } } else if (S.o.ace) due(S, S.o.ace.near || S.kind === 'back' ? G.hollis.near : G.hollis.alarm); note(S, 'alarm', { uid: by?.uid ?? 0, why });
}
function due(S, t) { if (!S.o.ace || hollis(S) || S.marks.some((m) => m.kind === 'hollis')) return; S.marks.push({ id: 'hollis', kind: 'hollis', init: t }); note(S, 'due', { in: t }); }

// ---------------------------------------------------------------- what a blow does
const NAT = (u) => (u.kind === 'hollis' ? INTENTS[u.intent?.id]?.nature ?? null : FOES[u.kind]?.nature ?? null);
export const natureOf = NAT;
export const beats = (a, b) => !!a && !!b && G.beats[a] === b;
// k: a weapon, a gift, or an enemy's { reach, hit }. Returns { pc: chance 0..1, each, critHit, crit: chance, n, arc, cover, ambush, nature }
export function forecast(S, by, to, id, pos = by) {
  const us = by.side === 'us', k = typeof id === 'string' ? thing(id) : id, gun = k.kind === 'gun' || k.gun, melee = !gun, p = { ...by, x: pos.x, y: pos.y }, nat = k.nature ?? (us && by.sure ? 'sight' : us && by.ghost ? 'guile' : null);
  let a = id === 'quietcut' ? 'back' : arc(pos, to); if (id === 'bank') a = 'back'; if (!us && has(to, 'ear')) a = 'front'; const moved = pos.x !== by.x || pos.y !== by.y, still = by.still && !moved, amb = us && (S.alarm && moved && !by.borrowed && !by.ghost ? !by.shown && !seers(S, pos.x, pos.y, by).length : ambushes(S, p, to));
  let n = k.hit * (a === 'back' ? G.arc.backX : a === 'side' ? G.arc.sideX : 1); const c = melee || id === 'bank' || k.round ? 0 : cover(pos, to), d = dist(pos, to); const brace = !melee && cover(to, pos) > 0; // she rests the gun on what she stands behind
  if (us) {
    if (amb) n *= to.wary ? G.wary : G.ambush; if (k.flank && a !== 'front') n *= k.flank; if (k.still && still) n *= k.still.x ?? k.still; if (melee && by.kind === 'akane') n *= 1 + G.edge.each * by.edge; if (k.blade || k.kind === 'blade') { if (has(by, 'heavy')) n *= 1.25; }
    if (to.known) n *= 1 + GIFTS.faces.more / 100; const w = NAT(to); if (nat && w) n *= G.beats[nat] === w ? G.natureX : G.beats[w] === nat ? G.natureLow : 1; if (id === 'heavy' && to.kind !== 'hollis') n = 999; if (id === 'breath') n = (k.hit + k.more * (1 - by.hp / by.max)) * (amb ? 1.5 : 1); if (FOES[to.kind]?.shield && a === 'front' && id !== 'breath' && id !== 'heavy') n *= FOES[to.kind].shield; if (to.hard) n *= 1 - INTENTS.iron.less;
  } else if (to.marked && by.kind === 'hollis') n *= 1.5;
  const sure = melee || k.sure || id === 'steady' || amb || by.sure || (us && to.heard); let pc = 100; if (!sure) pc = by.aim + (brace ? G.cover.brace : 0) + (k.still?.aim && still ? k.still.aim : 0) - (c === 2 ? G.cover.high : c ? G.cover.low : 0) - Math.max(0, d - G.far.from) * G.far.each - (k.less ?? 0) - to.dodge - (to.low ? 35 : 0);
  if (to.dodge && sure && !us) pc = 100 - to.dodge; pc = Math.max(5, Math.min(sure && us ? 100 : 97, pc)) / 100; if (S.lucky) pc = us ? 1 - (1 - pc) ** 2 : pc * pc;
  const crit = by.sure ? 1 : Math.min(1, (by.crit + (a === 'back' ? 15 : 0)) / 100); return { pc, each: Math.max(1, Math.round(n)), critHit: Math.max(1, Math.round(n * G.critX)), crit: id === 'heavy' && to.kind !== 'hollis' ? 0 : crit, n: k.n ?? 1, arc: a, cover: sure ? 0 : c, brace: !sure && brace, ambush: amb, nature: nat, beats: beats(nat, NAT(to)), blocks: to.hold || to.iron || to.slip || (to.ahead ? 1 : 0) };
}
export const expected = (f) => f.pc * (f.each * (1 - f.crit) + f.critHit * f.crit) * f.n;
function hurt(S, by, to, id, f = forecast(S, by, to, id)) { // one attack on one body
  const hits = []; let sum = 0; for (let i = 0; i < f.n && to.hp > 0; i++) {
    let v, miss = false, crit = false, why = ''; if (S.avg) v = f.pc * (f.each * (1 - f.crit) + f.critHit * f.crit); else { miss = roll(S) >= f.pc; crit = !miss && roll(S) < f.crit; v = miss ? 0 : crit ? f.critHit : f.each; }
    if (!miss && v > 0) { if (to.kind === 'image') { to.hits--; v = 0; why = 'image'; if (to.hits <= 0) to.hp = 0; } else if (to.ahead && to.ward) { to.ahead = false; v = 0; why = 'ahead'; } else if (to.hold) { v = 0; why = 'hold'; } else if (to.slip) { to.slip--; v = 0; why = 'slip'; } else if (to.iron > 0) { to.iron--; v = 0; why = 'iron'; } }
    const was = to.hp; if (v) { if (to.kind === 'hollis') to.wary = true; to.hp -= v; if (to.hp < 0.5) to.hp = 0; if (to.kind === 'hollis' && !to.risen && to.hp <= to.max * HOLLIS.last) { to.hp = to.max * HOLLIS.last; to.hold = true; } } const took = to.kind === 'image' ? 0 : was - to.hp; sum += v; if (by.side === 'us') S.stats[thing(id)?.kind === 'gun' || thing(id)?.gun ? 'gun' : 'blade'] += took; else if (to.side === 'us') S.stats.taken += took; hits.push({ v: Math.round(v), miss, crit, why, hp: to.hp });
  }
  if (by.side === 'us') by.dealt = (by.dealt ?? 0) + sum; if (to.side === 'us' && by.kind === 'hollis' && to.marked) to.marked = 0; return { to: to.uid, arc: f.arc, ambush: f.ambush, cover: f.cover, hits, sum: Math.round(sum), dead: to.hp <= 0 };
}
function fell(S, by, v, quiet = false) {
  S.marks = S.marks.filter((m) => m.by !== v.uid); v.down = true; if (v.kind === 'image') { note(S, 'down', { uid: v.uid, by: by?.uid ?? 0 }); return; }
  if (v.side === 'them') { S.stats.downed++; if (by) by.felled = (by.felled ?? 0) + 1; if (!S.alarm && !quiet) S.bodies.push({ x: v.x, y: v.y, uid: v.uid }); if (!S.alarm && v.kind !== 'hollis' && !S.marks.some((m) => m.kind === 'missed')) { const t = G.missed + (S.o.listen ? G.missedHeard : 0); S.marks.push({ id: 'missed', kind: 'missed', init: t }); note(S, 'owed', { in: t }); } } if (v.side === 'us' && !v.ward) { v.fallen = true; if (v.carry) { const q = unit(S, v.carry); v.carry = 0; q.carried = 0; lie(S, q, v); } lie(S, v, v); }
  note(S, 'down', { uid: v.uid, by: by?.uid ?? 0 }); check(S);
}
function lie(S, v, at0) { v.x = at0.x; v.y = at0.y; S.marks.push({ id: 'take' + v.uid, kind: 'take', init: G.carry.time, of: v.uid }); }
// her second wind: no turn of yours, however good, takes her past this mark; she gathers Last Breath at once, and nothing hurts her until she has let it go
function rise(S) { const h = hollis(S); if (!h || !h.hold || h.risen || S.over) return; const v = near(S, h); if (!v) return; h.risen = true; h.broken = false; h.stalled = 0; { const l = spies(S).filter((u) => up(u) && u.uid !== S.actor).map((u) => u.init).sort((a, b) => a - b); h.init = Math.min(45, Math.max(HOLLIS.rise, (l[0] ?? 0) + 2)); } turnTo(h, v.x, v.y); learn(S, 'breath'); h.intent = { id: 'breath', to: 0, at: [h.x, h.y], tiles: breathTiles(S, h, [v.x, v.y]) }; note(S, 'rise', { uid: h.uid }); }
const later = (S, u, n) => { const was = u.init; u.init = Math.min(G.line.max + 20, u.init + n); note(S, 'push', { uid: u.uid, from: was, to: u.init }); };
function check(S) {
  if (S.over) return; const R = ward(S), l = spies(S).filter(up), h = hollis(S); let why = '';
  if (R?.hp <= 0) { S.over = 'lost'; why = 'ward'; } else if (S.kind === 'hunt') { if (h && h.hp <= 0) { S.over = 'won'; why = 'ace'; slip(S, true); } else if (!l.length) { S.over = 'lost'; why = spies(S).some((u) => u.home) ? 'left' : 'squad'; } }
  else if (R.home) { if (!l.length) { S.over = 'won'; why = 'home'; } else if (!alive(S, 'them').length) { slip(S, true); S.over = 'won'; why = 'home'; } } else if (!l.length) { S.over = 'lost'; why = 'squad'; } if (S.over) { S.why = why; note(S, 'over', { over: S.over, why }); }
}
const slip = (S, all) => { for (const u of spies(S)) if (!u.taken && !u.home) { if (up(u) || all) { u.home = true; u.left = true; } } };

// ---------------------------------------------------------------- time
export function advance(S) {
  while (!S.over && !S.actor) {
    let nx = null, bp = 9; const see = (o, p) => { if (!nx || o.init < nx.init - 1e-9 || (Math.abs(o.init - nx.init) < 1e-9 && p < bp)) { nx = o; bp = p; } }; for (const m of S.marks) see(m, 0); for (const u of S.units) if (up(u) && u.kind !== 'image') see(u, u.side === 'us' ? 1 : 2);
    if (!nx) return null; const dt = Math.max(0, nx.init); S.clock += dt; for (const m of S.marks) m.init -= dt; for (const u of S.units) if (up(u)) u.init = Math.max(0, u.init - dt);
    if (nx.kind === 'missed') { S.marks = S.marks.filter((m) => m !== nx); alarm(S, null, 'missed'); continue; }
    if (nx.kind === 'take') { S.marks = S.marks.filter((m) => m !== nx); const v = unit(S, nx.of); v.taken = true; note(S, 'taken', { uid: v.uid }); check(S); continue; }
    if (nx.kind === 'van' || (nx.kind === 'hollis' && nx.id === 'hollis')) { S.marks = S.marks.filter((m) => m !== nx); if (nx.kind === 'van') van(S, nx); else arrive(S); continue; }
    S.actor = nx.uid; nx.watch = null; S.last = null;
    if (nx.side === 'us') { S.ap = G.ap; S.stats.turns++; nx.turns = (nx.turns ?? 0) + 1; nx.still = true; nx.low = false; nx.borrowed = false; nx.shown = false; nx.struck = false; nx.way = !!nx.wayNext; nx.wayNext = false; nx.sure = false; if (nx.kind === 'reyes' && nx.ward) nx.ahead = true; if (has(nx, 'mend') && !nx.ward) nx.hp = Math.min(nx.max, nx.hp + 8); for (const k in nx.rest) if (nx.rest[k] > 0) nx.rest[k]--; if (nx.hushed && --nx.hushed.n <= 0) nx.hushed = null; if (S.lucky === nx.uid) S.lucky = 0; for (const v of S.units) { if (v.heard === nx.uid) v.heard = 0; if (v.kind === 'image' && v.of === nx.uid && up(v) && (v.life = (v.life ?? 2) - 1) <= 0) { v.hp = 0; v.down = true; note(S, 'fade', { uid: v.uid }); } } } else S.stats.foeTurns++;
    note(S, 'turn', { uid: nx.uid }); if (nx.side === 'us') lookAt(S, nx);
  }
  return unit(S, S.actor);
}
const room = (S, x, y) => { if (!at(S, x, y) && walk(S, x, y)) return [x, y]; const r = [...reach(S, { x, y, side: 'none' }, 9, 1, 1.4).values()].filter((n) => !at(S, n.x, n.y)).sort((a, b) => a.c - b.c)[0]; return r ? [r.x, r.y] : null; };
function van(S, m) { const l = [], east = m.id !== 'van0', spots = east ? VAN_EAST : VAN; for (let i = 0; i < m.n && alive(S, 'them').length < G.most; i++) { const far = spots.map((q) => room(S, ...q)).filter(Boolean).map((q) => [q, Math.min(3, ...alive(S, 'us').map((u) => dist(u, { x: q[0], y: q[1] })))]).sort((a, b) => b[1] - a[1])[0], p = far?.[0]; if (!p) break; const u = foe(S, vanKind(S, m, i), p[0], p[1], 14 + i * 7); const n = near(S, u); if (n) turnTo(u, n.x, n.y); l.push(u.uid); } note(S, 'van', { uids: l, east }); }
const vanKind = (S, m, i) => (i === 1 && (m.id !== 'van0' || S.o.second) ? 'marksman' : i === 2 && S.o.second ? 'shield' : 'soldier');
function arrive(S) {
  const l = alive(S, 'us').filter((u) => u.kind !== 'image'), far = (p) => Math.min(...l.map((u) => dist(u, { x: p[0], y: p[1] }))), p = HOLLIS_AT.map((q) => [Math.abs(far(q) - 9), q]).sort((a, b) => a[0] - b[0])[0][1], q = room(S, ...p), u = foe(S, 'hollis', q[0], q[1], 20); aceIn(S, u); S.stats.met = S.clock; const n = near(S, u); if (n) turnTo(u, n.x, n.y); u.intent = { id: 'ear', at: [u.x, u.y] }; note(S, 'hollis', { uid: u.uid });
}
const near = (S, u) => alive(S, 'us').sort((a, b) => dist(u, a) - dist(u, b))[0];

// ---------------------------------------------------------------- one of yours acts
export const landing = (ap, u) => Math.max(5, (ap >= G.line.half ? G.line.half : G.line.max) - (u && has(u, 'quick') ? 8 : 0));
export const costOf = (id, u) => (u?.free?.[id] > 0 ? 0 : thing(id).ap);
export const listOf = (u) => (u.ward ? ['duck', ...u.gifts] : SPIES[u.kind] ? [...SPIES[u.kind].weapons, ...u.gifts].filter((id) => !u.carry || !(WEAPONS[id]?.kind === 'blade' || GIFTS[id]?.blade)) : []);
GIFTS.duck = { name: 'Keep low', ap: 20, rest: 0, aim: 'self', text: 'Until the next turn shots here are 35% less likely to hit.', bonus: '' };
export const usable = (S, u, id) => S.actor === u.uid && listOf(u).includes(id) && (u.free?.[id] > 0 || (S.ap >= thing(id).ap && !(u.rest[id] > 0))) && u.hushed?.id !== id && (id !== 'tire' || (!!S.last && S.last.id !== 'tire'));
export const restOf = (u, id) => Math.max(0, (GIFTS[id]?.rest ?? 0) - (GIFTS[id]?.rest && has(u, 'tire') ? 1 : 0));
// where she comes out behind somebody
export const behind = (S, u, v) => { const bx = v.x - v.fx, by = v.y - v.fy; return DIRS.map(([dx, dy]) => ({ x: v.x + dx, y: v.y + dy, d: Math.hypot(v.x + dx - bx, v.y + dy - by) + (dx && dy ? 0.1 : 0) })).filter((p) => walk(S, p.x, p.y) && (!at(S, p.x, p.y) || at(S, p.x, p.y) === u) && !(dist(p, v) > 1 && !(walk(S, p.x, v.y) || walk(S, v.x, p.y)))).sort((a, b) => a.d - b.d)[0] ?? null; };
const touch = (a, b) => dist(a, b) < 1.5 && (a.x === b.x || a.y === b.y || walk(S0, a.x, b.y) || walk(S0, b.x, a.y)), S0 = { gate: true };
// what using something on (x, y) from pos would touch, or null: { aim, tos: [uid], land }
export function aimed(S, u, id, x, y, pos = u) {
  const k = thing(id), v = at(S, x, y), e = v && v.side === 'them' ? v : null; if (id === 'tire') return S.last ? { aim: [u.x, u.y], tos: [] } : null;
  if (k.aim === 'friend') { const q = S.units.find((q) => q.side === 'us' && !q.home && !q.waits && !q.taken && !q.carried && q.kind !== 'image' && q.x === x && q.y === y && (up(q) ? q.hp < q.max : q.fallen)) ?? null; return q && dist(pos, q) <= k.reach + 1e-6 ? { aim: [x, y], tos: [q.uid] } : null; }
  if (k.aim === 'cone') { if (x === pos.x && y === pos.y) return null; const T = breathTiles(S, pos, [x, y], k.reach); return { aim: [x, y], tiles: T, tos: T.map(([a, b]) => at(S, a, b)).filter((q) => q?.side === 'them').map((q) => q.uid) }; }
  if (id === 'bank') return e && dist(pos, e) <= k.reach + 1e-6 && (sight(pos, e) || bounce(pos, e)) ? { aim: [x, y], tos: [e.uid] } : null;
  if (k.kind === 'gun' || k.gun) return e && dist(pos, e) <= k.reach + 1e-6 && sight(pos, e) ? { aim: [x, y], tos: [e.uid] } : null;
  if (id === 'quietcut') { if (!e || dist(pos, e) > k.reach + 1e-6 || !sight(pos, e)) return null; const l = behind(S, u, e); return l ? { aim: [x, y], tos: [e.uid], land: l } : null; }
  if (k.kind === 'blade' || id === 'heavy') return e && touch(pos, e) ? { aim: [x, y], tos: [e.uid] } : null;
  if (k.aim === 'round') return { aim: [pos.x, pos.y], tos: alive(S, 'them').filter((q) => touch(pos, q)).map((q) => q.uid) };
  if (k.aim === 'around') return { aim: [pos.x, pos.y], tos: alive(S, 'them').filter((q) => dist(pos, q) <= k.reach).map((q) => q.uid) };
  if (k.aim === 'foe') return e && dist(pos, e) <= k.reach + 1e-6 && sight(pos, e) ? { aim: [x, y], tos: [e.uid] } : null;
  if (k.aim === 'tile') return walk(S, x, y) && !kept(S, u, x, y) && !at(S, x, y) && !(x === pos.x && y === pos.y) && dist(pos, { x, y }) <= k.reach + 1e-6 && sight(pos, { x, y }) && !S.units.some((q) => q.waits && q.x === x && q.y === y) ? { aim: [x, y], tos: [] } : null;
  return { aim: [pos.x, pos.y], tos: [] };
}
const bounce = (a, b) => { for (let y = Math.min(a.y, b.y) - 2; y <= Math.max(a.y, b.y) + 2; y++) for (let x = Math.min(a.x, b.x) - 2; x <= Math.max(a.x, b.x) + 2; x++) if (floor(tile(x, y)) && clear(a, { x, y }) && clear({ x, y }, b)) return true; return false; };
export function aims(S, u, id, pos = u) { const k = thing(id); if (k.aim === 'friend') return S.units.filter((v) => v.side === 'us').map((v) => aimed(S, u, id, v.x, v.y, pos)).filter(Boolean); if (k.aim === 'cone') return alive(S, 'them').map((v) => aimed(S, u, id, v.x, v.y, pos)).filter((a) => a?.tos.length); if (['self', 'team', 'again'].includes(k.aim)) return [aimed(S, u, id, pos.x, pos.y, pos)].filter(Boolean); if (['round', 'around'].includes(k.aim)) { const a = aimed(S, u, id, pos.x, pos.y, pos); return a.tos.length ? [a] : []; } if (k.aim === 'tile') return []; return alive(S, 'them').map((v) => aimed(S, u, id, v.x, v.y, pos)).filter(Boolean); }

function react(S, u) { // somebody of yours keeps watch: the first of theirs to walk into view is shot at
  for (const w of S.units) if (up(w) && w.side === 'us' && w.watch && up(u) && !S.over) { const k = WEAPONS[w.watch]; if (dist(w, u) > k.reach || !sight(w, u)) continue; const id = w.watch; w.watch = null; turnTo(w, u.x, u.y); const f = forecast(S, w, u, id); if (w.kind !== 'mikage' && f.pc < 1) f.pc = Math.max(0.05, f.pc - 0.1); const t = hurt(S, w, u, id, f); if (S.alarm) w.shown = true; note(S, 'act', { uid: w.uid, skill: id, tos: [t], watch: true }); if (u.hp <= 0) { fell(S, w, u); return true; } if (!S.alarm) notice(S, u, w); } return u.hp <= 0;
}
function steps(S, u, path) { // walks; returns the part of the path that was walked
  const done = [path[0]]; for (let i = 1; i < path.length; i++) { const [x, y] = path[i], p = path[i - 1]; u.x = x; u.y = y; turnTo(u, x + (x - p[0]), y + (y - p[1])); done.push(path[i]); if (u.side === 'us') { if (!S.alarm) for (const w of watchers(S)) if (!w.alert && sees(S, w, x, y, u)) (u.seenBy ??= new Set()).add(w.uid); } else { if (S.alarm ? false : watchers(S).includes(u) && S.units.some((q) => up(q) && q.side === 'us' && sees(S, u, q.x, q.y, q))) return done; if (S.units.some((w) => up(w) && w.side === 'us' && w.watch && dist(w, u) <= WEAPONS[w.watch].reach && sight(w, u)) && !at2(S, u)) return done; } } return done;
}
const at2 = (S, u) => S.units.some((v) => v !== u && up(v) && v.x === u.x && v.y === u.y);
export function move(S, x, y) {
  const u = unit(S, S.actor), n = reach(S, u, S.ap).get(key(x, y)); if (!n) return false; const p = pathTo(n); S.ap -= n.c; if (S.ap < 1e-6) S.ap = 0; u.still = false; u.seenBy = null; steps(S, u, p); note(S, 'move', { uid: u.uid, path: p, cost: n.c });
  if (S.alarm && !pointBlank(S, u, { x: p[0][0], y: p[0][1] })) return true;
  if (u.seenBy) for (const id of u.seenBy) { const w = unit(S, id); if (w.kind === 'hollis') alarm(S, w); else notice(S, w, u); } u.seenBy = null; join(S, u); step2(S, u); door(S, u); return true;
}
function step2(S, u) { const c = SPIES[u.kind] && !u.ward && S.caches.find((q) => !q.used && q.x === u.x && q.y === u.y); if (c) { c.used = true; S.stats.caches++; const g = u.gifts[0]; u.free[g] = (u.free[g] ?? 0) + 1; u.rest[g] = 0; note(S, 'cache', { uid: u.uid, id: g }); } }
// a gun waits at close quarters: whoever walks up to one of the tactical team, or to Hollis, is fired at once as she arrives
export const waiting = (S, u, from, to) => (!S.alarm || u.ghost || u.borrowed ? [] : S.units.filter((w) => up(w) && (tac(w) || w.kind === 'hollis') && !w.sweet && !w.spent && touch(w, to) && !touch(w, from)));
export const gunOf = (w) => ({ kind: 'gun', reach: FOES[w.kind].reach, hit: FOES[w.kind].hit });
function pointBlank(S, u, from) { for (const w of waiting(S, u, from, u)) { w.spent = true; turnTo(w, u.x, u.y); const t = hurt(S, w, u, gunOf(w)); note(S, 'act', { uid: w.uid, skill: 'rifle', tos: [t], point: true }); if (u.hp <= 0) { fell(S, w, u); return false; } } return true; }
function join(S, u) { const R = ward(S); if (!R?.waits || u.ward || !SPIES[u.kind] || !touch(u, R)) return; R.waits = false; R.init = R.trust ? 1 : 20; S.joined = S.clock || 1; turnTo(R, u.x, u.y); note(S, 'join', { uid: R.uid, by: u.uid }); lookAt(S, R); }
const door = (S, u) => { if (!inDoor(S, u.x, u.y) || u.kind === 'image' || u.home) return; const w = ward(S); if (w && !u.ward && !w.home) return; out(S, u); if (u.ward) for (const v of spies(S)) if (up(v) && inDoor(S, v.x, v.y)) out(S, v); check(S); };
const out = (S, u) => { u.home = true; if (u.carry) { const q = unit(S, u.carry); q.home = true; q.carried = 0; } note(S, 'home', { uid: u.uid, of: u.carry || 0 }); };
export function force(S) { const u = unit(S, S.actor), d = u && doorNear(S, u); if (!d || S.ap < G.force) return false; S.ap -= G.force; for (const q of S.doors) if (q.id === d.id) q.shut = false; note(S, 'open', { uid: u.uid, x: d.x, y: d.y }); if (!S.alarm) for (const w of watchers(S)) if (!w.alert && w.kind !== 'hollis' && dist(w, u) <= 5) notice(S, w, u, 'heard'); return true; }
export const lifts = (S, u) => (!u || u.side !== 'us' || u.ward || u.carry || S.ap < G.carry.lift ? [] : fallen(S).filter((v) => !v.carried && dist(v, u) < 1.5));
export function lift(S, uid) { const u = unit(S, S.actor), v = lifts(S, u).find((q) => q.uid === uid); if (!v) return false; S.ap -= G.carry.lift; u.carry = v.uid; v.carried = u.uid; S.marks = S.marks.filter((m) => m.of !== v.uid); S.stats.carried++; note(S, 'lift', { uid: u.uid, of: v.uid }); return true; }
export const canLeave = (S) => !S.over && (!ward(S) || !!ward(S).home);
export function face(S, x, y) { const u = unit(S, S.actor); if (!u || (x === u.x && y === u.y)) return false; turnTo(u, x, y); note(S, 'face', { uid: u.uid }); return true; }
export function use(S, id, x, y, free = false) {
  const u = unit(S, S.actor), k = thing(id); if (!u || (!free && !usable(S, u, id))) return false; const a = aimed(S, u, id, x, y); if (!a || ((['foe', 'round', 'around'].includes(k.aim) || k.kind) && !a.tos.length)) return false;
  if (id === 'tire') { const l = S.last; S.ap -= k.ap; u.rest.tire = restOf(u, 'tire'); S.stats.uses.tire = (S.stats.uses.tire ?? 0) + 1; note(S, 'gift', { uid: u.uid, skill: id }); let aim = l.aim; const q = thing(l.id); if ((q.kind || ['foe'].includes(q.aim)) && !aimed(S, u, l.id, ...aim)) aim = aims(S, u, l.id).sort((p, r) => dist(u, unit(S, p.tos[0])) - dist(u, unit(S, r.tos[0])))[0]?.aim; if (q.aim === 'round' || q.aim === 'around') aim = [u.x, u.y]; if (aim) use(S, l.id, ...aim, true); S.last = null; return true; }
  if (!free) { if (u.free?.[id] > 0) u.free[id]--; else { S.ap -= k.ap; if (S.ap < 1e-6) S.ap = 0; const r = restOf(u, id); if (r) u.rest[id] = r; } } S.stats.uses[id] = (S.stats.uses[id] ?? 0) + 1; const l = a.tos.map((q) => unit(S, q)); S.last = { id, aim: a.aim };
  if (id === 'mend') { const v = l[0]; if (v.fallen) { v.fallen = false; v.down = false; v.hp = Math.min(v.max, k.heal); v.init = 25; S.marks = S.marks.filter((m) => m.of !== v.uid); const t = room(S, v.x, v.y); if (t) { v.x = t[0]; v.y = t[1]; } } else v.hp = Math.min(v.max, v.hp + k.heal); note(S, 'gift', { uid: u.uid, skill: id, tos: a.tos, heal: k.heal }); return true; }
  if (k.kind || k.hit) return strike(S, u, id, k, a, l);
  if (id === 'windstep') { const from = [u.x, u.y]; u.x = x; u.y = y; u.ghost = true; u.slip = 1; u.shown = false; for (const w of S.units) if (w.alert?.uid === u.uid && !sees(S, w, x, y, u)) w.alert.uid = -1; note(S, 'gift', { uid: u.uid, skill: id, from, to: [x, y] }); join(S, u); step2(S, u); lookAt(S, u); door(S, u); return true; }
  if (id === 'second') { const o = { uid: S.next++, side: 'us', kind: 'image', of: u.uid, name: u.name + '\'s image', like: u.kind, x, y, fx: u.fx, fy: u.fy, hp: 1, max: 1, hits: k.hits, init: 999, dodge: 0, gifts: [], rest: {} }; S.units.push(o); note(S, 'gift', { uid: u.uid, skill: id, made: o.uid }); lookAt(S, o); return true; }
  if (id === 'way') { for (const v of S.units) if (up(v) && v.side === 'us' && v.kind !== 'image') { if (v === u) v.way = true; else v.wayNext = true; } }
  if (id === 'borrowed') { u.borrowed = true; for (const w of S.units) if (w.alert?.uid === u.uid) w.alert.uid = -1; } if (id === 'luck') S.lucky = u.uid; if (id === 'ten') for (const v of S.units) if (up(v) && v.side === 'us' && v.kind !== 'image') v.slip = 1; if (id === 'hush') { l[0].aimed = 0; if (l[0].kind !== 'hollis') { l[0].alert = null; if (!S.alarm) l[0].calm = true; later(S, l[0], k.stall); } } if (id === 'iron') u.iron = k.hits; if (id === 'quick') S.ap += k.gain; if (id === 'still') u.sure = true; if (id === 'duck') u.low = true; if (id === 'ear') for (const v of l) v.heard = u.uid;
  if (id === 'faces') { l[0].known = 1; if (l[0].alert) { l[0].alert = null; l[0].calm = true; } } if (id === 'sweet') { if (S.alarm && l[0].kind !== 'hollis') l[0].sweet = 1; else if (l[0].kind !== 'hollis') { l[0].alert = null; l[0].calm = true; l[0].sweet = 1; } }
  if (l[0] && k.aim === 'foe') turnTo(u, x, y); note(S, 'gift', { uid: u.uid, skill: id, tos: a.tos }); if (k.aim === 'foe' && l[0].kind === 'hollis') { answer(S, u, l[0], id === 'hush' ? G2(l[0]) : k.nature); if (id === 'sweet') later(S, l[0], k.stall); } return true;
}
const G2 = (h) => ({ guile: 'sight', force: 'guile', sight: 'force' })[INTENTS[h.intent?.id]?.nature]; // Hush answers whatever she shows
function answer(S, u, h, nature) { if (!h.intent || !beats(nature, INTENTS[h.intent.id].nature) || h.hp <= 0) return; const id = h.intent.id; learn(S, id); h.intent = null; h.broken = true; h.hold = false; S.stats.answered++; const read = !!S.o.ace?.reads?.includes(id); if (read) h.hp = Math.max(h.max * (h.risen ? 0 : HOLLIS.last) + 1, h.hp - HOLLIS.hurt); note(S, 'broken', { uid: h.uid, by: u.uid, id, read }); later(S, h, HOLLIS.broken * (read ? 2 : 1)); }
const learn = (S, id) => { if (!S.known.includes(id)) S.known = [...S.known, id]; };
function strike(S, u, id, k, a, l) {
  const from = a.land ? [u.x, u.y] : null, fs = l.map((v) => forecast(S, a.land ? { ...u, x: a.land.x, y: a.land.y, still: u.still } : u, v, id)); if (a.land) { u.x = a.land.x; u.y = a.land.y; } if (k.aim !== 'round') turnTo(u, ...a.aim); if (!fs.length) return false;
  const amb = fs.some((f) => f.ambush), nat = fs[0].nature, tos = l.map((v, i) => hurt(S, u, v, id, fs[i])); if (amb) S.stats.ambush++; if (k.kind === 'gun' || k.gun) S.stats.shots++; const blade = k.kind === 'blade' || k.blade, landed = tos.filter((t) => t.hits.some((h) => !h.miss)).length; if (blade && landed && u.kind === 'akane') { u.edge = Math.min(G.edge.most, u.edge + landed); u.struck = true; } u.sure = false; u.ghost = false; const was = u.borrowed; u.borrowed = false;
  note(S, 'act', { uid: u.uid, skill: id, tos, ...(a.tiles ? { tiles: a.tiles } : {}), ...(from ? { from, to: [u.x, u.y] } : {}) }); const quiet = id === 'quietcut'; if (S.alarm && !quiet) u.shown = true;
  if (!quiet) { u.borrowed = was; witness(S, u, l, k.loud); u.borrowed = false; } for (const v of l) { if (v.hp <= 0) { fell(S, u, v, quiet); if (S.over) return true; } else { if (!S.alarm && v.post && v.kind !== 'hollis' && !quiet) notice(S, v, u); if (!S.alarm && v.kind === 'hollis') alarm(S, v); if (k.stall) later(S, v, v.kind === 'hollis' ? k.stall / 2 : k.stall); if (v.kind === 'hollis') answer(S, u, v, nat); } }
  if (from) lookAt(S, u); return true;
}
export function watch(S) { const u = unit(S, S.actor), id = !u || u.ward ? null : SPIES[u?.kind]?.weapons.filter((w) => WEAPONS[w].kind === 'gun').at(-1); if (!id || S.ap < WEAPONS[id].ap) return false; u.watch = id; S.ap -= WEAPONS[id].ap; note(S, 'watch', { uid: u.uid }); end(S); return true; }
export function end(S) { const u = unit(S, S.actor); if (!u) return; const to = landing(S.ap, u); u.init = to; if (u.kind === 'akane' && !u.struck && u.edge) u.edge--; u.sure = false; u.way = false; S.actor = 0; note(S, 'end', { uid: u.uid, to, left: Math.round(S.ap) }); S.ap = 0; S.last = null; }
export function order(S, o) {
  const u = unit(S, S.actor); if (!u || u.side !== 'us') return false; if (o[0] === 'g') return group(S, o[1], o[2]); const ok = o[0] === 'open' ? force(S) : o[0] === 'carry' ? lift(S, o[1]) : o[0] === 'm' ? move(S, o[1], o[2]) : o[0] === 'f' ? face(S, o[1], o[2]) : o[0] === 's' ? use(S, o[1], o[2] ?? u.x, o[3] ?? u.y) : o[0] === 'w' ? watch(S) : o[0] === 'leave' ? leave(S) : o[0] === 'clear' ? walkOut(S) : (end(S), true); rise(S); if (S.actor === u.uid && !up(u)) { S.actor = 0; S.ap = 0; } return ok;
}
// nobody of Lantern's left, and nobody on the way: everyone simply walks out
export const clearWay = (S) => !S.over && (!ward(S) || !!S.joined) && S.alarm && S.kind !== 'hunt' && !alive(S, 'them').length && !S.marks.some((m) => m.kind === 'van' || m.kind === 'hollis') && (!S.o.ace || !!hollis(S));
function walkOut(S) { if (!clearWay(S)) return false; const w = ward(S); if (w && up(w)) { w.home = true; w.left = true; } slip(S, true); S.over = 'won'; S.why = 'clear'; note(S, 'over', { over: 'won', why: 'clear' }); return true; }
// leaving: whoever Lantern has nobody near slips away on her own; the others are taken. Before the person is through, it means giving the night up
export const cornered = (S) => spies(S).filter((u) => up(u) && S.alarm && alive(S, 'them').some((w) => dist(w, u) <= HOLLIS.near));
function leave(S) { if (S.over) return false; const l = cornered(S), won = !!ward(S)?.home; for (const u of spies(S)) if (up(u)) { if (l.includes(u)) { u.taken = true; if (u.carry) unit(S, u.carry).taken = true; } else { u.home = true; if (u.carry) unit(S, u.carry).home = true; } u.left = true; } S.over = won ? 'won' : 'lost'; S.why = won ? 'home' : 'left'; note(S, 'over', { over: S.over, why: S.why }); return true; }
export const captured = (S) => spies(S).filter((u) => !u.home);

// ---------------------------------------------------------------- all together, unseen
export const quiet = (S) => !S.alarm && !S.over && !S.units.some((w) => up(w) && w.alert);
const plain = (S) => ({ ...clone(S), avg: false, tt: null });
function safe(S, u, n) { // if she stopped here, would anybody notice her before her next turn? Nothing is rolled before the alarm, so this is exact
  const C = plain(S), v = unit(C, u.uid); for (const q of C.units) if (q.side === 'us' && q !== v) q.veil = true; if (n && n.c) { v.x = n.x; v.y = n.y; if (seers(C, n.x, n.y, v).length) return false; C.ap -= n.c; } else if (seers(C, v.x, v.y, v).length) return false; end(C); let g = 0; while (g++ < 60) { const q = advance(C); if (!q || C.over) break; if (q.side === 'us') { if (q.uid === u.uid) return true; end(C); } else foeTurn(C); const w = C.units.find((x) => up(x) && x.alert); if (w || C.alarm) return false; } return true;
}
export function field(S, to, bad = null) { // steps from everywhere to a place
  const D = new Float64Array(W * H).fill(1e9), open = [[0, to.x, to.y]]; D[to.y * W + to.x] = 0; while (open.length) { let b = 0; for (let i = 1; i < open.length; i++) if (open[i][0] < open[b][0]) b = i; const [d, x, y] = open[b]; open[b] = open.at(-1); open.pop(); if (d > D[y * W + x]) continue; for (const [dx, dy] of DIRS) { const a = x + dx, c = y + dy; if (!walk(S, a, c) || (dx && dy && !(walk(S, a, y) && walk(S, x, c)))) continue; const n = d + (dx && dy ? 1.43 : 1) + (bad?.has(key(a, c)) ? 6 : 0); if (n < D[c * W + a] - 1e-6) { D[c * W + a] = n; open.push([n, a, c]); } } } return D;
}
const seenOn = (S, u, n, memo) => { for (let m = n; m; m = m.from) { const k = key(m.x, m.y); let r = memo.get(k); if (r === undefined) memo.set(k, (r = seers(S, m.x, m.y, u).length > 0)); if (r && m.from) return true; } return false; };
// ---- the crossing planned ahead. What Lantern's calm ones will do is known exactly, so their timetable is run through once, and she is sent only where a whole way on stays unseen
const SEEN = new Map(), N = W * H;
function eyes(S, w, who) { const k = [w.kind, w.x, w.y, w.fx, w.fy, S.fog, S.crowd, !!w.post, who].join(); let m = SEEN.get(k); if (m) return m; m = new Uint8Array(N); const d = Math.ceil(G.sight.inside) + 1, v = who ? { gifts: ['borrowed'] } : null; for (let y = Math.max(0, w.y - d); y <= Math.min(H - 1, w.y + d); y++) for (let x = Math.max(0, w.x - d); x <= Math.min(W - 1, w.x + d); x++) if (sees(S, w, x, y, v)) m[y * W + x] = 1; if (SEEN.size > 4000) SEEN.clear(); SEEN.set(k, m); return m; }
export function timetable(S, who, long) { // at[i]: { t, seen: everything looked at from this moment on, flash: what was looked at on the way, block }
  const C = plain(S); C.rec = true; for (const q of C.units) if (q.side === 'us') { q.veil = true; q.init = 1e9; } C.actor = 0; const from = C.clock, L = [], state = (flash) => { const seen = new Uint8Array(N), block = new Set(); for (const w of watchers(C)) { const m = eyes(C, w, who); for (let i = 0; i < N; i++) if (m[i]) seen[i] = 1; block.add(w.y * W + w.x); } L.push({ t: C.clock - from, seen, flash, block }); };
  state(null); let g = 0; while (g++ < 260 && C.clock - from < long) { const was = C.units.filter((q) => q.side === 'them').map((q) => [q.x, q.y]).join(); C.ev = []; const q = advance(C); if (!q || C.over || C.alarm || q.side === 'us' || C.clock - from > 1e6) break; const w = { ...q }; foeTurn(C); const fl = new Uint8Array(N), add = (o) => { const m = eyes(C, o, who); for (let i = 0; i < N; i++) if (m[i]) fl[i] = 1; }; const mv = C.ev.find((e) => e.t === 'move' && e.uid === q.uid); if (mv) for (let i = 1; i < mv.path.length; i++) { const a = mv.path[i - 1], b = mv.path[i]; add({ ...w, x: b[0], y: b[1], fx: Math.sign(b[0] - a[0]), fy: Math.sign(b[1] - a[1]) }); } if (C.units.some((x) => up(x) && x.alert)) break; void was; state(fl); }
  return { L, end: Math.min(long, C.clock - from) };
}
function shared(S, who, long) { // one run of the timetable serves everybody for a while, as long as Lantern's people really are where it says
  const k = who ? 1 : 0, c = (S.tt ??= [])[k]; if (c) { const off = S.clock - c.at; let i = 0; while (i + 1 < c.T.L.length && c.T.L[i + 1].t < off - 1e-6) i++; const b = watchers(S).filter((w) => w.init > 1e-6 || 1), l = c.T.L, fits = (q) => b.length === q.block.size && b.every((w) => q.block.has(w.y * W + w.x)); let j = -1; for (let z = Math.max(0, i - 4); z < Math.min(l.length, i + 6); z++) if (fits(l[z]) && Math.abs(l[z].t - off) < 60) { j = z; if (l[z].t >= off - 1e-6) break; } if (off < 160 && j >= 0 && c.n === watchers(S).length) { const L = l.slice(j).map((q, z) => ({ ...q, t: z ? q.t - off : 0 })); if (L.every((q, z) => !z || q.t >= -1e-6)) return { L, end: c.T.end - off }; } }
  const T = timetable(S, who, long); S.tt[k] = { at: S.clock, T, n: watchers(S).length }; return T;
}
export function plan(S, u, D, near) {
  const LONG = 700, half = Math.max(5, landing(G.line.half, u)), full = Math.max(5, landing(0, u)), step = stepOf(u), diag = step * G.diag, TT = shared(S, has(u, 'borrowed'), LONG), end = TT.end, at0 = (t) => { let i = 0; while (i + 1 < TT.L.length && TT.L[i + 1].t < t - 1e-6) i++; return i; };
  const ground = new Uint8Array(N); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (walk(S, x, y) && !(inDoor(S, x, y) && !S.toDoor && !ward(S)?.waits)) ground[y * W + x] = 1; for (const v of S.units) if (v.waits && !v.home) ground[v.y * W + v.x] = 0;
  const open = (t) => { const l = TT.L[at0(t)], m = new Uint8Array(N); for (let i = 0; i < N; i++) m[i] = ground[i] && !l.seen[i] && !l.block.has(i) ? 1 : 0; return m; }; // where she can be on her turn at t
  const still = (t, to) => { const m = new Uint8Array(N).fill(1); for (const l of TT.L) if (l.t >= t - 1e-6 && l.t < to - 1e-6 && l.flash) for (let i = 0; i < N; i++) if (l.flash[i] || l.seen[i]) m[i] = 0; return m; };
  const spread = (src, ok, budget) => { const c = new Float64Array(N).fill(1e9), par = new Int32Array(N).fill(-1), Q = Array.from({ length: Math.floor(budget) + 2 }, () => []); for (const i of src) { c[i] = 0; par[i] = i; Q[0].push(i); } for (let b = 0; b < Q.length; b++) for (let z = 0; z < Q[b].length; z++) { const i = Q[b][z]; if (Math.floor(c[i]) !== b) continue; const x = i % W, y = (i - x) / W; for (const [dx, dy] of DIRS) { const a = x + dx, e = y + dy; if (a < 0 || e < 0 || a >= W || e >= H) continue; const j = e * W + a; if (!ok[j] || (dx && dy && !(ground[y * W + a] && ground[e * W + x]))) continue; const n = c[i] + (dx && dy ? diag : step); if (n > budget + 1e-6 || n >= c[j] - 1e-6) continue; c[j] = n; par[j] = par[i]; Q[Math.floor(n)].push(j); } } return { c, par }; };
  const B = new Map(), good = (t) => { t = Math.round(t); if (t >= end) return null; if (B.has(t)) return B.get(t); const ok = open(t), m = new Uint8Array(N); for (const [len, bud] of [[half, G.ap - G.line.half], [full, G.ap]]) { const nx = good(t + len), st = still(t, Math.min(end, t + len)), src = []; for (let i = 0; i < N; i++) if (ok[i] && st[i] && (!nx || nx[i])) src.push(i); const r = spread(src, ok, bud); for (let i = 0; i < N; i++) if (r.c[i] < 1e9) m[i] = 1; } B.set(t, m); return m; };
  const me = u.y * W + u.x, real = reach(S, u, S.ap), T = new Map(), order = [], put = (t, i, from, n) => { t = Math.round(t); if (!T.has(t)) { T.set(t, new Map()); order.push(t); } const m = T.get(t); if (!m.has(i)) m.set(i, { t, i, from, n }); };
  { const ok = open(0), l = TT.L[0]; void l; const first = [{ x: u.x, y: u.y, c: 0, from: null }, ...real.values()]; for (const n of first) { let bad = false; for (let q = n; q && q.from; q = q.from) if (!ok[q.y * W + q.x]) { bad = true; break; } if (bad) continue; const len = Math.max(5, landing(S.ap - n.c, u)), i = n.y * W + n.x; if (!still(0, Math.min(end, len))[i]) continue; const g2 = good(len); if (g2 && !g2[i]) continue; put(len, i, null, n); } }
  let best = null; const cost = (q) => Math.max(near, D[q.i]) * 1000 + q.t; while (order.length) { order.sort((a, b) => a - b); const t = order.shift(), m = T.get(t); for (const q of m.values()) if (!best || cost(q) < cost(best)) best = q; if (best && D[best.i] <= near + 1e-6) break; if (t >= end - full) continue; const ok = open(t); for (const [len, bud] of [[half, G.ap - G.line.half], [full, G.ap]]) { const nx = good(t + len), st = still(t, Math.min(end, t + len)), r = spread([...m.keys()].filter((i) => ok[i]), ok, bud); for (let i = 0; i < N; i++) if (r.c[i] < 1e9 && st[i] && (!nx || nx[i])) put(t + len, i, m.get(r.par[i]), null); } }
  if (!best) return null; const gets = D[best.i]; let q = best; const way = []; while (q.from) { way.unshift([Math.round(S.clock + q.from.t), q.i % W, (q.i - (q.i % W)) / W]); q = q.from; } return { way, n: q.n, gets, at: best.t, here: D[me] };
}
// one unseen turn for u towards the field D, stopping at distance `near`. Returns false if nothing safe exists, not even staying
function creep(S, u, D, near = 0) {
  const memo = new Map(), here = D[u.y * W + u.x], stay = { x: u.x, y: u.y, c: 0, from: null }, val = (n) => Math.max(near, D[n.y * W + n.x]) + n.c * 0.002, l = [...reach(S, u, S.ap).values()].sort((a, b) => val(a) - val(b)), gone = [], ok = (n) => !(n.c && seenOn(S, u, n, memo)); let k = 0;
  const go1 = (n) => { move(S, n.x, n.y); return val(n) < Math.max(near, here) - 0.5 ? true : 'wait'; }; if (!ward(S) && !S.toDoor) for (let i = l.length - 1; i >= 0; i--) if (inDoor(S, l[i].x, l[i].y)) l.splice(i, 1); if (!ward(S)?.waits) for (const n of l) if (inDoor(S, n.x, n.y) && ok(n)) { move(S, n.x, n.y); return true; }
  { const w = u.path0, id = D[0] + D[N >> 1] + D[N - 1] + (S.toDoor ? 'd' : ''); if (w && w.id === id && w.way.length && Math.abs(w.way[0][0] - S.clock) < 1.5) { const [, x, y] = w.way.shift(), n = x === u.x && y === u.y ? stay : l.find((q) => q.x === x && q.y === y); if (n && (!n.c || ok(n)) && safe(S, u, n.c ? n : null)) { if (!w.way.length) u.path0 = null; return n.c ? (go1(n), true) : 'wait'; } } u.path0 = null;
    const p = plan(S, u, D, near); if (p) u.path0 = { id, way: p.way }; if (globalThis.TRACE) console.log(Math.round(S.clock), u.name, u.x + ',' + u.y, 'here', p?.here.toFixed(1), 'gets', p?.gets.toFixed(1), 'at', p?.at, p && [p.n.x, p.n.y, S.ap], p && safe(S, u, p.n.c ? p.n : null) !== false); u.hope = p ? p.here - Math.max(near, p.gets) : 0; if (p) { if (p.n.c && safe(S, u, p.n)) return go1(p.n) && true; if (!p.n.c && safe(S, u, null)) return 'wait'; } }
  // no whole way: the furthest on that is safe; if nothing ahead is, stay; if that is not safe either, whatever hides her
  for (const n of l) { if (val(n) >= Math.max(near, here) - 0.5 || k > 16) break; if (gone.some((g) => dist(g, n) < 1.5) || !ok(n)) continue; k++; if (safe(S, u, n)) return go1(n); if (k > 6) gone.push(n); } if (safe(S, u, stay)) return 'wait';
  k = 0; const W2 = watchers(S), far = (n) => Math.min(9, ...W2.map((w) => dist(w, n))); for (const n of l.filter(ok).sort((a, b) => far(b) - val(b) * 0.3 - far(a) + val(a) * 0.3)) { if (gone.some((g) => dist(g, n) < 1.5 && k > 12)) continue; if (k++ > 40) break; if (safe(S, u, n)) return go1(n); } return false;
}
export function escort(S, u) { // he keeps up by himself: near whoever is furthest on, through the door as soon as it is close
  const l = spies(S).filter(up); if (!l.length) return false; if (S.aim) return creep(S, u, S.aim.F, S.toDoor ? 0 : 2.5); const d0 = S.doors.filter((d) => !d.shut); let best = null; for (const d of d0) { const F = field(S, d), c = F[u.y * W + u.x]; if ((c < 12 || l.some((v) => F[v.y * W + v.x] < 4)) && (!best || c < best.c)) best = { F, c }; } let F = best?.F, near = 0; if (!F) { const v = l.find((q) => q.uid === S.went) ?? l.map((q) => [dist(q, u), q]).sort((a, b) => a[0] - b[0])[0][1]; F = field(S, v); near = 1.5; } return creep(S, u, F, near);
}
function group(S, x, y) { // everybody walks there by the ordinary rules, turn after turn, only where nobody is looking
  if (!quiet(S) || !walk(S, x, y)) return false; const from = S.actor; S.stats.group++; S.went = null; const J = S.joined, T = { x, y }, F0 = field(S, T), toDoor = inDoor(S, x, y) || S.doors.some((d) => !d.shut && dist(d, T) < 1.6); S.toDoor = toDoor; S.aim = { F: F0 }; const t0 = S.stats.turns; let mark = null, turns = 0, why = 'wait', any = false, low = 1e9, since = 0; const start = S.clock; note(S, 'group', { to: [x, y] });
  while (!S.over && turns++ < 130) {
    const u = S.actor ? unit(S, S.actor) : run(S, true); if (!u || S.over) break; if (!quiet(S)) { why = 'seen'; break; } if (S.joined !== J) { why = 'join'; break; }
    const l = spies(S).filter(up), rank = l.map((v) => [F0[v.y * W + v.x], v.uid]).sort((a, b) => a[0] - b[0]); const near = [0, 1.5, 1.5, 2.5][Math.max(0, rank.findIndex((r) => r[1] === u.uid))] ?? 0, there = F0[u.y * W + u.x] <= (toDoor ? 0 : near + 0.1);
    if (l.every((v, i) => F0[v.y * W + v.x] <= (toDoor && !ward(S)?.waits && (!ward(S) || ward(S).home) ? 0 : 3)) && (S.ap >= G.ap - 1e-6)) { const w = ward(S); if (!w || w.waits || w.home || dist(w, T) < 4.5) { why = 'there'; break; } }
    { const sum = rank.reduce((a, q) => a + q[0], 0) + (ward(S) && !ward(S).waits && !ward(S).home ? F0[ward(S).y * W + ward(S).x] : 0); if (sum < low - 1) { low = sum; since = 0; mark = { c: clone(S), n: S.ev.length }; } else if (++since > l.length * 2 && (since > 60 || !l.some((q) => (q.hope ?? 9) > 0.9))) { why = 'wait'; break; } }
    if (!there || !safe(S, u, null)) { let d = F0, n = near; const w = ward(S); if (w && !w.waits && !w.home && toDoor) n = Math.max(near, 1.5); else if (toDoor) n = 0; const r = creep(S, u, d, n); if (r === false) { why = 'closing'; break; } if (r === true) { any = true; S.went = u.uid; } } 
    if (!quiet(S)) { why = 'seen'; break; } if (S.joined !== J) { why = 'join'; break; } if (S.over ) { why = 'wait'; break; } if (S.actor === u.uid) { if (!up(u)) { S.actor = 0; S.ap = 0; } else end(S); }
  }
  const by = S.actor || from; if (why === 'seen') why = 'closing'; if (['wait', 'closing'].includes(why) && mark && (since > 0 || why === 'closing')) { const { avg, rec, ev } = S; ev.length = mark.n; Object.assign(S, mark.c, { avg, rec, ev, tt: null }); any = S.clock > start; } // nothing came of the last turns: they stand where they had got to, and no time is lost
  S.aim = null; S.gt = (S.gt ?? 0) + S.stats.turns - t0; note(S, 'groupEnd', { why, took: S.clock - start, uid: by }); S.groupWhy = why; return any || S.clock > start || why === 'there';
}
export function run(S) { let g = 0; while (!S.over && g++ < 900) { const u = advance(S); if (!u || S.over) break; if (u.side === 'us') { if (u.ward && quiet(S) && !doorHeld(S, u)) { escort(S, u); if (S.over) break; if (up(u) && !quiet(S)) return u; if (S.actor === u.uid) { if (up(u)) end(S); else { S.actor = 0; S.ap = 0; } } continue; } return u; } foeTurn(S); } return null; }
const doorHeld = () => false;

// ---------------------------------------------------------------- Lantern's turn
// where a calm one walks next: up to `n` steps along their route
export function patrol(S, w, n = FOES.watcher.walk) { if (!w.route || w.route.length < 2) return []; const all = reach(S, { ...w, side: 'none', blind: true, uid: w.uid, x: w.x, y: w.y }, 99, 1, 1.4, w.route[w.leg]); let t = all.get(key(...w.route[w.leg])); if (!t) return []; const p = pathTo(t); return p.slice(0, n + 1); }
export function foeTurn(S) {
  const u = unit(S, S.actor), done = (to) => { if (S.actor === u.uid) { u.init = up(u) ? to : 0; S.actor = 0; note(S, 'end', { uid: u.uid, to }); } }; u.wait = false; u.spent = false; if (u.kind === 'hollis' && (S.alarm || !u.post)) { ace(S, u); done(u.back ?? FOES.hollis.back); return; } const K = FOES[u.kind];
  if (!S.alarm) {
    if (u.alert) { alarm(S, u); done(K.back); return; } u.calm = true;
    if (u.sweet) { u.sweet = 0; done(K.back); return; } const im = u.lure && unit(S, u.lure);
    if (im && up(im)) { const all = reach(S, u, 99, 1, 1.4); let n = null; for (const [dx, dy] of DIRS) { const m = all.get(key(im.x + dx, im.y + dy)); if (m && (!n || m.c < n.c)) n = m; } if (touch(u, im)) { im.hp = 0; im.down = true; note(S, 'fade', { uid: im.uid, by: u.uid }); u.lure = 0; } else if (n) go(S, u, n, K.walk + 1); lookOut(S, u); done(K.back); return; } u.lure = 0;
    if (u.route.length > 1) { let p = patrol(S, u, K.walk); if (p.length < 2 || (u.x === u.route[u.leg][0] && u.y === u.route[u.leg][1])) { u.leg = (u.leg + 1) % u.route.length; p = patrol(S, u, K.walk); } p = trim(S, u, p); if (p.length > 1) { const q = steps(S, u, p); note(S, 'move', { uid: u.uid, path: q }); if (react(S, u)) { S.actor = 0; return; } } if (u.x === u.route[u.leg][0] && u.y === u.route[u.leg][1]) { u.leg = (u.leg + 1) % u.route.length; const n = patrol(S, u, 1)[1]; if (n) turnTo(u, ...n); } } else if (u.looks) { u.look = ((u.look ?? 0) + 1) % u.looks.length; const d = u.looks[u.look]; u.fx = d[0]; u.fy = d[1]; }
    note(S, 'face', { uid: u.uid }); lookOut(S, u); done(u.alert ? Math.max(G.notice, Math.min(60, ...spies(S).filter(up).map((q) => q.init + 1))) : K.back); return;
  }
  if (K.scope && !u.sweet) scope(S, u, K); else hunt(S, u, K); done(K.back);
}
function scope(S, u, K) { // the marksman shows the line first, and fires on the next turn if whoever it was is still in it
  const v = u.aimed && unit(S, u.aimed), gun = { kind: 'gun', reach: K.reach, hit: K.hit, sure: true }; u.aimed = 0; if (v && up(v) && !v.borrowed && dist(u, v) <= K.reach && sight(u, v)) { turnTo(u, v.x, v.y); const f = forecast(S, u, v, gun), t = hurt(S, u, v, gun, { ...f, pc: cover(u, v) === 2 ? 0.55 : f.pc }); note(S, 'act', { uid: u.uid, skill: 'rifle', tos: [t], scope: true }); if (v.hp <= 0) fell(S, u, v); return; }
  const see = (p) => alive(S, 'us').filter((q) => !q.borrowed && dist(p, q) <= K.reach && sight(p, q) && dist(p, q) > 2); let b = null; for (const n of [{ x: u.x, y: u.y, c: 0 }, ...reach(S, u, K.move, 1, 1.4).values()]) { const l = see(n); const s = (l.length ? 10 : 0) - n.c * 0.3 + Math.min(...alive(S, 'us').map((q) => dist(q, n)), 9) * 0.4 + (l.some((q) => cover(q, n)) ? 2 : 0); if (!b || s > b.s) b = { n, s }; } if (b.n.c && go(S, u, b.n, K.move)) return; const t = see(u).sort((p, q) => p.hp - q.hp)[0]; if (t) { u.aimed = t.uid; turnTo(u, t.x, t.y); note(S, 'aimed', { uid: u.uid, of: t.uid }); } else if (!see(u).length) hunt(S, u, FOES.soldier);
}
const trim = (S, u, p) => { while (p.length > 1 && S.units.some((v) => v !== u && (up(v) || v.waits) && v.x === p.at(-1)[0] && v.y === p.at(-1)[1])) p.pop(); return p; };
function go(S, u, n, budget) { let p = pathTo(n), c = 0, i = 1; for (; i < p.length; i++) { c += p[i][0] !== p[i - 1][0] && p[i][1] !== p[i - 1][1] ? 1.4 : 1; if (c > budget + 1e-6) break; } p = trim(S, u, p.slice(0, i)); if (p.length < 2) return false; const q = steps(S, u, p); note(S, 'move', { uid: u.uid, path: q }); return react(S, u); }
const worth = (S, v) => (v.kind === 'image' ? 4 : v.ward ? 0.8 : 1) * (has(v, 'sweet') ? 0.6 : 1) * (v.iron ? 0.5 : 1);
export const prey = (S, u) => alive(S, 'us').filter((v) => !v.borrowed && sees(S, u, v.x, v.y, v));
function hunt(S, u, K) { // the alarm is up: get into cover with a line on somebody, and fire
  const sweet = u.sweet, foes = () => (sweet ? alive(S, 'them').filter((v) => v !== u) : alive(S, 'us').filter((v) => !v.borrowed)), gun = { kind: 'gun', reach: K.reach, hit: K.hit }; u.sweet = 0; const L = foes(); if (!L.length) return; const known = sweet ? L : L.filter((v) => alive(S, 'them').some((w) => sees(S, w, v.x, v.y, v)));
  const shot = (p) => { let b = null; for (const v of known) { if (dist(p, v) > K.reach || !sight(p, v)) continue; const f = forecast(S, u, v, gun, p), s = f.pc * f.each * (sweet ? 1 : worth(S, v)) * (v.hp <= f.each ? 1.5 : 1); if (!b || s > b.s) b = { v, s }; } return b; };
  const opt = [{ x: u.x, y: u.y, c: 0 }, ...reach(S, u, K.move, 1, 1.4).values()]; let best = null; for (const n of opt) { const b = shot(n), safe = L.reduce((a, v) => Math.min(a, dist(n, v) < 9 ? cover(v, n) : 2), 2); const s = (b ? b.s * 1.6 : 0) + safe * 7 - n.c * 0.4; if (b && (!best || s > best.s)) best = { n, s }; }
  if (best) { if (best.n.c && go(S, u, best.n, K.move)) return; if (S.over || !up(u)) return; } else { const want = (q) => dist(u, q) - (q.ward && S.joined ? 6 : 0), t = L.sort((a, b) => want(a) - want(b))[0], all = reach(S, u, 99, 1, 1.4); let n = null; for (const m of all.values()) { const d = dist(m, t); if (d < 6 && sight(m, t) && (!n || m.c + d * 0.3 < n.w)) n = { m, w: m.c + d * 0.3 }; } if (!n) for (const m of all.values()) if (!n || dist(m, t) < n.w) n = { m, w: dist(m, t) }; if (n && go(S, u, n.m, K.move)) return; }
  const b = shot(u); if (!b) return; turnTo(u, b.v.x, b.v.y); const t = hurt(S, u, b.v, gun); note(S, 'act', { uid: u.uid, skill: 'rifle', tos: [t], sweet: !!sweet }); if (b.v.hp <= 0) fell(S, sweet ? null : u, b.v);
}

// ---------------------------------------------------------------- Hollis: she does what she showed, comes closer, and shows the next thing
export function breathTiles(S, h, to, far = INTENTS.breath.reach) { const l = Math.hypot(to[0] - h.x, to[1] - h.y) || 1, dx = (to[0] - h.x) / l, dy = (to[1] - h.y) / l, out = []; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const a = (x - h.x) * dx + (y - h.y) * dy, b = Math.abs((x - h.x) * dy - (y - h.y) * dx); if (a > 0.4 && a <= far + 0.3 && b <= 0.6 + a * 0.32 && walk(S, x, y) && clear(h, { x, y })) out.push([x, y]); } return out; }
function ace(S, h) {
  const K = FOES.hollis, it = h.intent; h.hard = false; h.broken = false; h.hold = false;
  if (it) {
    const v = it.to ? unit(S, it.to) : null, I = INTENTS[it.id]; if (I.nature) learn(S, it.id); const hit = (t, k) => { turnTo(h, t.x, t.y); return hurt(S, h, t, k); }, fin = (tos, extra = {}) => { note(S, 'ace', { uid: h.uid, id: it.id, tos, ...extra }); for (const t of tos) { const q = unit(S, t.to); if (q.hp <= 0 && !q.down) fell(S, h, q); } };
    if (it.id === 'ear') { const l = alive(S, 'us').filter((u) => u.kind !== 'image' && dist(h, u) <= I.reach); for (const u of l) { u.marked = 1; u.shown = true; u.borrowed = false; u.ghost = false; } note(S, 'ace', { uid: h.uid, id: 'ear', tos: [], found: l.map((u) => u.uid) }); if (l.length) alarm(S, h); }
    else if (it.id === 'iron') { h.hard = true; const t = best(S, h, K.reach); fin(t ? [hit(t, { kind: 'gun', reach: K.reach, hit: K.hit })] : []); }
    else if (it.id === 'shot') { const t = v && up(v) && dist(h, v) <= K.reach && sight(h, v) && !v.borrowed ? v : best(S, h, K.reach); fin(t ? [hit(t, { kind: 'gun', reach: K.reach, hit: K.hit, n: 2 })] : []); }
    else if (it.id === 'sightline') { const ok = v && up(v) && !v.borrowed && dist(h, v) <= I.reach && sight(h, v); if (ok) fin([hit(v, { kind: 'gun', reach: I.reach, hit: I.hit, sure: true, round: true })]); else fin([], { missed: true }); }
    else if (it.id === 'bank') { const ok = v && up(v) && !v.borrowed && dist(h, v) <= I.reach; if (ok) fin([hit(v, { kind: 'gun', reach: I.reach, hit: I.hit, sure: true, round: true })]); else fin([], { missed: true }); }
    else if (it.id === 'mend') { h.hp = Math.min(h.max * (h.risen ? HOLLIS.last : 1), h.hp + I.heal); fin([]); }
    else if (it.id === 'ten') { h.slip = I.hits; fin([]); }
    else if (it.id === 'hush') { const ok = v && up(v) && dist(h, v) <= I.reach + 1e-6 && sight(h, v) && !v.borrowed; if (ok) { const t = hit(v, { reach: 9, hit: I.hit, sure: true }); if (v.gifts.length && !v.ward) { v.hushed = { id: v.gifts[0], n: I.turns }; } fin([t]); } else fin([], { missed: true }); }
    else if (it.id === 'quick') { const n = v && up(v) && !v.borrowed ? beside(S, h, v) : null; if (n && (n.c <= I.reach + 1e-6)) { if (n.c > 0) { const p = pathTo(n); h.x = n.x; h.y = n.y; note(S, 'dash', { uid: h.uid, path: p }); } fin([hit(v, { reach: 1, hit: I.hit, n: 2 })]); } else fin([], { missed: true }); }
    else if (it.id === 'breath') { const l = it.tiles.map(([x, y]) => at(S, x, y)).filter((q) => q && q.side === 'us'), n = I.hit + I.more * (1 - h.hp / h.max); fin(l.map((q) => hurt(S, h, q, { reach: 9, hit: n, sure: true })), { tiles: it.tiles }); }
    h.did.push(it.id); h.intent = null; if (S.over) return;
  }
  // come closer, then choose
  const us = alive(S, 'us').filter((u) => !u.borrowed); if (!us.length) return; const see = us.filter((u) => sees(S, h, u.x, u.y, u)), pick = see.length ? see.map((u) => [dist(h, u) + (u.kind === 'image' ? -6 : 0) + (has(u, 'sweet') ? 3 : 0) + (u.hp / u.max) * 2 + (u.init > K.back ? 2.5 : 0), u]).sort((a, b) => a[0] - b[0])[0][1] : us.sort((a, b) => dist(h, a) - dist(h, b) - (a.ward && S.joined ? 8 : 0) + (b.ward && S.joined ? 8 : 0))[0];
  const all = reach(S, h, 99, 1, 1.4), want = h.hp < h.max * HOLLIS.last ? 3 : 4; let n = null; if (!see.length || dist(h, pick) > want + 1) for (const m of all.values()) { const d = dist(m, pick), s = m.c + Math.abs(d - want) * 1.5 + (sight(m, pick) ? 0 : 6) - (cover(pick, m) ? 1 : 0); if (!n || s < n.s) n = { m, s }; } if (n && go(S, h, n.m, K.move)) return; if (S.over || !up(h)) return; lookOut(S, h); turnTo(h, pick.x, pick.y);
  const last = h.did.at(-1), low = h.hp < h.max * HOLLIS.last, seen = sees(S, h, pick.x, pick.y, pick), o = []; const own = S.o.ace.gifts, put = (id, w) => { if (id !== last && w > 0 && (id === 'shot' || own.includes(id))) o.push([id, w]); };
  if (!S.alarm || !seen) { put('ear', 5); if (last === 'ear') put(S.alarm ? 'iron' : 'shot', 1); } else { const d = dist(h, pick); put('quick', d <= 8 ? 3 : 1); put('sightline', d >= 4 ? 4 : 1); put('bank', d <= 8 && cover(h, pick) ? 4 : 0.5); put('mend', h.hp < h.max * 0.7 && !h.did.slice(-4).includes('mend') ? 3 : 0); put('ten', h.did.slice(-4).includes('ten') ? 0 : 1.5); if (pick.gifts?.length && !pick.ward && !pick.hushed) put('hush', d <= 6 ? 3 : 0.5); put('iron', h.did.slice(-3).includes('iron') ? 0 : 2); put('shot', 2); put('ear', h.did.slice(-5).includes('ear') ? 0 : 1); if (low) put('breath', 9); }
  if (!o.length) put('shot', 1), o.length || o.push(['shot', 1]); const sum = o.reduce((a, q) => a + q[1], 0); let r = roll(S) * sum, id = o[0][0]; for (const [q, w] of o) { if (r < w) { id = q; break; } r -= w; }
  h.intent = { id, to: ['ear', 'iron', 'breath', 'mend', 'ten'].includes(id) ? 0 : pick.uid, at: [h.x, h.y], ...(id === 'breath' ? { tiles: breathTiles(S, h, [pick.x, pick.y]) } : {}) }; note(S, 'intent', { uid: h.uid, id, to: h.intent.to });
}
const best = (S, h, r) => prey(S, h).filter((v) => dist(h, v) <= r && sight(h, v)).sort((a, b) => dist(h, a) - dist(h, b))[0] ?? null;
export function beside(S, h, v) { if (touch(h, v)) return { x: h.x, y: h.y, c: 0, from: null }; const all = reach(S, h, 99, 1, 1.4); let n = null; for (const [dx, dy] of DIRS) { const m = all.get(key(v.x + dx, v.y + dy)); if (m && touch(m, v) && (!n || m.c < n.c)) n = m; } return n; }
export const digest = (S) => JSON.stringify([Math.round(S.clock * 10), S.over, S.alarm, S.units.map((u) => [u.uid, u.x, u.y, Math.round(u.hp)])]);
