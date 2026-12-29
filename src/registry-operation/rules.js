// The night as squad combat, no picture in it. Pure and seeded: the same orders are always the same night. With S.rec on, every function notes what
// happened in S.ev, in order, for the picture to play back. The timeline, points, facing and reach follow the castle's 3D fight (royal-squad-dynasty).
//   const S = create({ seed, gifts: { sayo: [..2], ... }, prep: [..2] })
//   run(S)        time and Lantern, until one of yours is to act (returns them) or it is over
//   order(S, o)   ['m',x,y] walk  ['f',x,y] turn  ['s',id,x,y] weapon or gift  ['w'] keep watch  ['e'] end the turn  ['leave'] close the door behind Reyes
import { G, SPIES, REYES, WEAPONS, GIFTS, FOES, INTENTS, HOLLIS } from './data.js';
import { W, H, tile, floor, inside, START, REYES_AT, GATE, WATCH, VAN, VAN_EAST, HOLLIS_AT } from './map.js';
export const key = (x, y) => y * 64 + x;
const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]], D4 = DIRS.slice(0, 4);
const roll = (S) => { let a = (S.rng = (S.rng + 0x6d2b79f5) | 0), t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
export const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
export const walk = (S, x, y) => floor(tile(x, y)) || (tile(x, y) === '+' && S.gate);
export const unit = (S, uid) => S.units.find((u) => u.uid === uid);
export const up = (u) => u.hp > 0 && !u.home && !u.waits;                          // on the board and able to act
export const alive = (S, side) => S.units.filter((u) => up(u) && (!side || u.side === side));
export const at = (S, x, y) => S.units.find((u) => up(u) && u.x === x && u.y === y);
export const spies = (S) => S.units.filter((u) => u.side === 'us' && SPIES[u.kind]);
export const reyes = (S) => S.units.find((u) => u.kind === 'reyes');
export const hollis = (S) => S.units.find((u) => u.kind === 'hollis');
export const thing = (id) => WEAPONS[id] ?? GIFTS[id];
export const has = (u, id) => !!u.gifts?.includes(id) && !(u.hushed?.id === id);

// ---------------------------------------------------------------- setting up
export function create(o, rec = false) {
  const S = { rng: (Math.imul(o.seed ?? 1, 7919) + 13) | 0, rec, ev: [], gate: o.prep.includes('yard'), fog: o.prep.includes('fog'), prep: [...o.prep], clock: 0, units: [], marks: [], next: 1, actor: 0, ap: 0, alarm: false, alarmAt: 0, alarmBy: null, joined: 0, over: null, known: o.prep.includes('hollis') ? ['iron', 'hush'] : [], bodies: [], last: null,
    stats: { turns: 0, foeTurns: 0, gun: 0, blade: 0, ambush: 0, quiet: 0, uses: {}, answered: 0, taken: 0, downed: 0, shots: 0, met: 0 } };
  for (const [i, id] of Object.keys(SPIES).entries()) {
    const K = SPIES[id], g = o.gifts[id], step = K.step - (g.includes('way') ? 1 : 0), max = K.hp + (g.includes('iron') ? 25 : 0);
    S.units.push({ uid: S.next++, side: 'us', kind: id, name: K.name, x: START[i][0], y: START[i][1], fx: 0, fy: -1, hp: max, max, step, aim: K.aim + (g.includes('still') ? 10 : 0), crit: G.crit + (g.includes('luck') ? 15 : 0), dodge: g.includes('second') ? 15 : 0, init: i * 5, gifts: [K.own, ...g], rest: {}, still: true, edge: 0, blows: 0, iron: 0, slip: 0, taken: null });
  }
  const R = REYES; S.units.push({ uid: S.next++, side: 'us', kind: 'reyes', name: R.name, x: REYES_AT[0], y: REYES_AT[1], fx: 0, fy: 1, hp: R.hp, max: R.hp, step: o.prep.includes('file') ? R.fast : R.step, aim: 0, crit: 0, dodge: 0, init: 0, waits: true, gifts: [], rest: {}, ahead: true });
  WATCH.forEach((w, i) => { const u = foe(S, 'watcher', w.at[0], w.at[1], 12 + i * 7); u.route = w.route; u.leg = w.route.length > 1 ? 1 : 0; u.looks = w.looks ?? null; const d = w.route.length > 1 ? w.route[1] : [w.at[0] + w.looks[0][0], w.at[1] + w.looks[0][1]]; turnTo(u, d[0], d[1]); u.calm = true; });
  return S;
}
function foe(S, kind, x, y, init) { const K = FOES[kind], u = { uid: S.next++, side: 'them', kind, name: K.name, x, y, fx: 0, fy: 1, hp: K.hp, max: K.hp, aim: K.aim, crit: 5, dodge: 0, init, calm: false, alert: null, known: 0, marked: 0, sweet: 0 }; S.units.push(u); return u; }
export const clone = (S) => ({ ...S, avg: true, rec: false, ev: [], units: S.units.map((u) => ({ ...u, rest: { ...u.rest } })), marks: S.marks.map((m) => ({ ...m })), stats: { ...S.stats, uses: { ...S.stats.uses } }, bodies: S.bodies.map((b) => ({ ...b })) });
const SHOWN = ['uid', 'x', 'y', 'fx', 'fy', 'hp', 'max', 'init', 'calm', 'alert', 'home', 'waits', 'edge', 'iron', 'slip', 'borrowed', 'known', 'marked', 'sweet', 'watch', 'hushed', 'intent', 'hard', 'ahead', 'down', 'gone', 'sure', 'hits', 'ghost', 'hold', 'risen'];
export const snap = (S) => ({ clock: S.clock, actor: S.actor, ap: S.ap, alarm: S.alarm, joined: S.joined, known: S.known, bodies: S.bodies.slice(), units: S.units.map((u) => { const o = {}; for (const k of SHOWN) if (u[k] !== undefined) o[k] = u[k]; return o; }), marks: S.marks.map((m) => ({ ...m })) });
const note = (S, t, o = {}) => { if (S.rec) S.ev.push({ t, ...o, snap: snap(S) }); };

// ---------------------------------------------------------------- ground and sight
export const kept = (S, u, x, y) => tile(x, y) === 'D' && u.side === 'us' && u.kind !== 'reyes' && !reyes(S).home; // the door is for Reyes first: nobody stands in it before he is through
export function reach(S, u, budget, step = stepOf(u), diag = step * G.diag) { // the cheapest way to every tile within budget. Friends can be walked through, not stopped on
  const best = new Map([[key(u.x, u.y), { x: u.x, y: u.y, c: 0, from: null }]]), open = [best.get(key(u.x, u.y))], block = new Map(); for (const v of S.units) if ((up(v) || v.waits) && v !== u) block.set(key(v.x, v.y), v.side);
  while (open.length) {
    let bi = 0; for (let i = 1; i < open.length; i++) if (open[i].c < open[bi].c) bi = i; const n = open[bi]; open[bi] = open[open.length - 1]; open.pop(); if (n.done) continue; n.done = true;
    for (const [dx, dy] of DIRS) {
      const x = n.x + dx, y = n.y + dy; if (!walk(S, x, y)) continue; const k = key(x, y), b = block.get(k); if (b && b !== u.side) continue; if (dx && dy && !(walk(S, x, n.y) && walk(S, n.x, y))) continue;
      const c = n.c + (dx && dy ? diag : step); if (c > budget + 1e-6) continue; const o = best.get(k); if (!o || c < o.c - 1e-6) { const m = { x, y, c, from: n }; best.set(k, m); open.push(m); }
    }
  }
  const out = new Map(); for (const [k, n] of best) if (n.c > 0 && !block.has(k) && !kept(S, u, n.x, n.y)) out.set(k, n); return out;
}
export const stepOf = (u) => (u.step ?? 1) * (u.way ? 0.5 : 1);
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
  const b = { x, y }, d = dist(w, b), out = !inside(w.x, w.y) || !inside(x, y), fog = S.fog && out ? G.sight.fog : 0; if (who?.borrowed) return false; if (d <= G.sight.near) return clear(w, b);
  if (S.alarm || w.kind !== 'watcher') return d <= (out ? G.sight.huntOut - fog : G.sight.hunt) + 1e-6 && sight(w, b);
  const r = (out ? G.sight.outside - fog : G.sight.inside) - (who && has(who, 'borrowed') ? 2 : 0); if (d > r + 1e-6 || !clear(w, b)) return false;
  const cos = ((x - w.x) * w.fx + (y - w.y) * w.fy) / (d * Math.hypot(w.fx, w.fy)); if (cos < Math.cos((G.sight.half * Math.PI) / 180)) return false; return !(d > G.sight.hide && cover(w, b) >= 1);
}
export const watchers = (S) => S.units.filter((u) => up(u) && u.side === 'them' && !u.stalled);
export const seers = (S, x, y, who) => watchers(S).filter((w) => sees(S, w, x, y, who));
// nobody knows where she is
export const hidden = (S, u) => (u.borrowed ? true : S.alarm ? !u.shown && !seers(S, u.x, u.y, u).length : !S.units.some((w) => up(w) && w.alert?.uid === u.uid));
export const ambushes = (S, u, v) => u.side === 'us' && v.side === 'them' && (u.borrowed || u.ghost ? true : S.alarm ? hidden(S, u) : v.alert?.uid !== u.uid && !(v.kind === 'hollis' && sees(S, v, u.x, u.y, u)));

// ---------------------------------------------------------------- noticing, and the alarm
function notice(S, w, u, why = 'seen') { // a calm one has noticed something: they call it in on their next turn
  if (S.alarm || !up(w) || w.alert || w.known || w.kind === 'image') return; w.alert = { uid: u?.uid ?? 0, why }; w.calm = false; w.init = Math.min(w.init, G.notice); { const l = spies(S).filter((q) => up(q) && q.uid !== S.actor).map((q) => q.init); if (l.length && !(S.actor && unit(S, S.actor).side === 'us')) w.init = Math.max(w.init, Math.min(...l) + 1); } if (S.actor === w.uid) w.wait = true; if (u) turnTo(w, u.x, u.y); note(S, 'notice', { uid: w.uid, of: u?.uid ?? 0, why });
}
function lookAt(S, u) { // she stands on this tile: who sees her?
  if (S.alarm || u.side !== 'us' || u.waits || u.home) return; for (const w of watchers(S)) if (!w.alert && sees(S, w, u.x, u.y, u)) { if (u.kind === 'image') lure(S, w, u); else if (w.kind === 'hollis') alarm(S, w); else notice(S, w, u); }
}
function lure(S, w, u) { if (w.lure === u.uid || w.known) return; w.lure = u.uid; turnTo(w, u.x, u.y); note(S, 'lure', { uid: w.uid, of: u.uid }); }
function lookOut(S, w) { // and the other way round: a calm one looks up
  if (S.alarm || !up(w) || w.alert) return; const l = S.units.filter((u) => up(u) && u.side === 'us' && sees(S, w, u.x, u.y, u)).sort((a, b) => dist(w, a) - dist(w, b)); const i = l.find((u) => u.kind === 'image'); if (i) { lure(S, w, i); return; }
  if (l[0]) { if (w.kind === 'hollis') alarm(S, w); else notice(S, w, l[0]); return; } const b = S.bodies.find((q) => !q.found && sees(S, w, q.x, q.y)); if (b && w.kind === 'watcher') { b.found = true; notice(S, w, null, 'body'); }
}
export const thud = (w, v) => dist(w, v) <= G.sight.thud && clear(w, v); // whoever stands this close hears it, whichever way they look
function witness(S, by, l, loud) { // an attack: who sees it, and who hears it
  if (S.alarm) return; for (const w of watchers(S)) if (!w.alert && w.kind === 'watcher') { if (l.some((v) => v !== w && (sees(S, w, v.x, v.y) || thud(w, v))) || (!by.borrowed && sees(S, w, by.x, by.y, by))) notice(S, w, by); else if (loud && dist(w, by) <= G.sight.loud) notice(S, w, by, 'heard'); }
}
export function alarm(S, by) {
  if (S.alarm) return; S.alarm = true; S.alarmAt = S.clock; S.alarmBy = by?.uid ?? 0; for (const u of S.units) if (u.side === 'them') { u.calm = false; u.alert = null; u.lure = 0; }
  G.vans.forEach(([t, n], i) => S.marks.push({ id: 'van' + i, kind: 'van', init: t, n })); due(S, G.hollis.alarm); note(S, 'alarm', { uid: by?.uid ?? 0 });
}
function due(S, t) { if (hollis(S) || S.marks.some((m) => m.kind === 'hollis')) return; S.marks.push({ id: 'hollis', kind: 'hollis', init: t }); note(S, 'due', { in: t }); }

// ---------------------------------------------------------------- what a blow does
const NAT = (u) => (u.kind === 'hollis' ? INTENTS[u.intent?.id]?.nature ?? null : FOES[u.kind]?.nature ?? null);
export const natureOf = NAT;
export const beats = (a, b) => !!a && !!b && G.beats[a] === b;
// k: a weapon, a gift, or an enemy's { reach, hit }. Returns { pc: chance 0..1, each, critHit, crit: chance, n, arc, cover, ambush, nature }
export function forecast(S, by, to, id, pos = by) {
  const us = by.side === 'us', k = typeof id === 'string' ? thing(id) : id, gun = k.kind === 'gun' || k.gun, melee = !gun, p = { ...by, x: pos.x, y: pos.y }, nat = k.nature ?? (us && by.sure ? 'sight' : us && by.ghost ? 'guile' : null);
  let a = id === 'quietcut' ? 'back' : arc(pos, to); if (!us && has(to, 'ear')) a = 'front'; const moved = pos.x !== by.x || pos.y !== by.y, still = by.still && !moved, amb = us && (S.alarm && moved && !by.borrowed && !by.ghost ? !by.shown && !seers(S, pos.x, pos.y, by).length : ambushes(S, p, to));
  let n = k.hit * (a === 'back' ? G.arc.backX : a === 'side' ? G.arc.sideX : 1); const c = melee ? 0 : cover(pos, to), d = dist(pos, to); const brace = !melee && cover(to, pos) > 0; // she rests the gun on what she stands behind
  if (us) {
    if (amb) n *= G.ambush; if (k.flank && a !== 'front') n *= k.flank; if (k.still && still) n *= k.still.x ?? k.still; if (melee && by.kind === 'akane') n *= 1 + G.edge.each * by.edge; if (k.blade || k.kind === 'blade') { if (has(by, 'heavy')) n *= 1.25; }
    if (to.known) n *= 1 + GIFTS.faces.more / 100; const w = NAT(to); if (nat && w) n *= G.beats[nat] === w ? G.natureX : G.beats[w] === nat ? G.natureLow : 1; if (id === 'heavy' && to.kind !== 'hollis') n = 999; if (to.hard) n *= 1 - INTENTS.iron.less;
  } else if (to.marked && by.kind === 'hollis') n *= 1.5;
  const sure = melee || k.sure || id === 'steady' || amb || by.sure || (us && to.heard); let pc = 100; if (!sure) pc = by.aim + (brace ? G.cover.brace : 0) + (k.still?.aim && still ? k.still.aim : 0) - (c === 2 ? G.cover.high : c ? G.cover.low : 0) - Math.max(0, d - G.far.from) * G.far.each - (k.less ?? 0) - to.dodge - (to.low ? 35 : 0);
  if (to.dodge && sure && !us) pc = 100 - to.dodge; pc = Math.max(5, Math.min(sure && us ? 100 : 97, pc)) / 100; if (S.lucky) pc = us ? 1 - (1 - pc) ** 2 : pc * pc;
  const crit = by.sure ? 1 : Math.min(1, (by.crit + (a === 'back' ? 15 : 0)) / 100); return { pc, each: Math.max(1, Math.round(n)), critHit: Math.max(1, Math.round(n * G.critX)), crit: id === 'heavy' && to.kind !== 'hollis' ? 0 : crit, n: k.n ?? 1, arc: a, cover: sure ? 0 : c, brace: !sure && brace, ambush: amb, nature: nat, beats: beats(nat, NAT(to)), blocks: to.hold || to.iron || to.slip || (to.ahead && to.kind === 'reyes' ? 1 : 0) };
}
export const expected = (f) => f.pc * (f.each * (1 - f.crit) + f.critHit * f.crit) * f.n;
function hurt(S, by, to, id, f = forecast(S, by, to, id)) { // one attack on one body
  const hits = []; let sum = 0; for (let i = 0; i < f.n && to.hp > 0; i++) {
    let v, miss = false, crit = false, why = ''; if (S.avg) v = f.pc * (f.each * (1 - f.crit) + f.critHit * f.crit); else { miss = roll(S) >= f.pc; crit = !miss && roll(S) < f.crit; v = miss ? 0 : crit ? f.critHit : f.each; }
    if (!miss && v > 0) { if (to.kind === 'image') { to.hits--; v = 0; why = 'image'; if (to.hits <= 0) to.hp = 0; } else if (to.kind === 'reyes' && to.ahead) { to.ahead = false; v = 0; why = 'ahead'; } else if (to.hold) { v = 0; why = 'hold'; } else if (to.slip) { to.slip = 0; v = 0; why = 'slip'; } else if (to.iron > 0) { to.iron--; v = 0; why = 'iron'; } }
    const was = to.hp; if (v) { to.hp -= v; if (to.hp < 0.5) to.hp = 0; if (to.kind === 'hollis' && !to.risen && to.hp <= to.max * HOLLIS.last) { to.hp = to.max * HOLLIS.last; to.hold = true; } } const took = to.kind === 'image' ? 0 : was - to.hp; sum += v; if (by.side === 'us') S.stats[thing(id)?.kind === 'gun' || thing(id)?.gun ? 'gun' : 'blade'] += took; else if (to.side === 'us') S.stats.taken += took; hits.push({ v: Math.round(v), miss, crit, why, hp: to.hp });
  }
  if (by.side === 'us') by.dealt = (by.dealt ?? 0) + sum; if (to.side === 'us' && by.kind === 'hollis' && to.marked) to.marked = 0; return { to: to.uid, arc: f.arc, ambush: f.ambush, cover: f.cover, hits, sum: Math.round(sum), dead: to.hp <= 0 };
}
function fell(S, by, v, quiet = false) {
  S.marks = S.marks.filter((m) => m.by !== v.uid); v.down = true; if (v.kind === 'image') { note(S, 'down', { uid: v.uid, by: by?.uid ?? 0 }); return; }
  if (v.side === 'them') { S.stats.downed++; if (by) by.felled = (by.felled ?? 0) + 1; if (!S.alarm && !quiet) S.bodies.push({ x: v.x, y: v.y, uid: v.uid }); } note(S, 'down', { uid: v.uid, by: by?.uid ?? 0 }); check(S);
}
// her second wind: no turn of yours, however good, takes her past this mark; she gathers Last Breath at once, and nothing hurts her until she has let it go
function rise(S) { const h = hollis(S); if (!h || !h.hold || h.risen || S.over) return; const v = near(S, h); if (!v) return; h.risen = true; h.broken = false; h.stalled = 0; { const l = spies(S).filter((u) => up(u) && u.uid !== S.actor).map((u) => u.init).sort((a, b) => a - b); h.init = Math.min(45, Math.max(HOLLIS.rise, (l[0] ?? 0) + 2)); } turnTo(h, v.x, v.y); learn(S, 'breath'); h.intent = { id: 'breath', to: 0, at: [h.x, h.y], tiles: breathTiles(S, h, [v.x, v.y]) }; note(S, 'rise', { uid: h.uid }); }
const later = (S, u, n) => { const was = u.init; u.init = Math.min(G.line.max, u.init + n); note(S, 'push', { uid: u.uid, from: was, to: u.init }); };
function check(S) {
  if (S.over) return; const R = reyes(S), l = spies(S).filter(up); if (R.hp <= 0) S.over = 'lost'; else if (R.home) { if (!l.length) S.over = 'won'; else if (!alive(S, 'them').length) { for (const u of l) { u.home = true; u.left = true; } S.over = 'won'; } } else if (!l.length) S.over = 'lost'; if (S.over) note(S, 'over', { over: S.over, why: R.hp <= 0 ? 'reyes' : S.over === 'lost' ? 'squad' : 'home' });
}

// ---------------------------------------------------------------- time
export function advance(S) {
  while (!S.over && !S.actor) {
    let nx = null, bp = 9; const see = (o, p) => { if (!nx || o.init < nx.init - 1e-9 || (Math.abs(o.init - nx.init) < 1e-9 && p < bp)) { nx = o; bp = p; } }; for (const m of S.marks) see(m, 0); for (const u of S.units) if (up(u) && u.kind !== 'image') see(u, u.side === 'us' ? 1 : 2);
    if (!nx) return null; const dt = Math.max(0, nx.init); S.clock += dt; for (const m of S.marks) m.init -= dt; for (const u of S.units) if (up(u)) u.init = Math.max(0, u.init - dt);
    if (nx.kind === 'van' || (nx.kind === 'hollis' && nx.id === 'hollis')) { S.marks = S.marks.filter((m) => m !== nx); if (nx.kind === 'van') van(S, nx); else arrive(S); continue; }
    S.actor = nx.uid; nx.watch = null; S.last = null;
    if (nx.side === 'us') { S.ap = G.ap; S.stats.turns++; nx.turns = (nx.turns ?? 0) + 1; nx.still = true; nx.low = false; nx.borrowed = false; nx.shown = false; nx.struck = false; nx.way = !!nx.wayNext; nx.wayNext = false; nx.sure = false; if (nx.kind === 'reyes') nx.ahead = true; for (const k in nx.rest) if (nx.rest[k] > 0) nx.rest[k]--; if (nx.hushed && --nx.hushed.n <= 0) nx.hushed = null; if (S.lucky === nx.uid) S.lucky = 0; for (const v of S.units) { if (v.heard === nx.uid) v.heard = 0; if (v.kind === 'image' && v.of === nx.uid && up(v) && (v.life = (v.life ?? 2) - 1) <= 0) { v.hp = 0; v.down = true; note(S, 'fade', { uid: v.uid }); } } } else S.stats.foeTurns++;
    note(S, 'turn', { uid: nx.uid }); if (nx.side === 'us') lookAt(S, nx);
  }
  return unit(S, S.actor);
}
const room = (S, x, y) => { if (!at(S, x, y) && walk(S, x, y)) return [x, y]; const r = [...reach(S, { x, y, side: 'none' }, 9, 1, 1.4).values()].filter((n) => !at(S, n.x, n.y)).sort((a, b) => a.c - b.c)[0]; return r ? [r.x, r.y] : null; };
function van(S, m) { const l = [], east = m.id !== 'van0', spots = east ? VAN_EAST : VAN; for (let i = 0; i < m.n && alive(S, 'them').length < G.most; i++) { const far = spots.map((q) => room(S, ...q)).filter(Boolean).map((q) => [q, Math.min(3, ...alive(S, 'us').map((u) => dist(u, { x: q[0], y: q[1] })))]).sort((a, b) => b[1] - a[1])[0], p = far?.[0]; if (!p) break; const u = foe(S, 'soldier', p[0], p[1], 14 + i * 7); const n = near(S, u); if (n) turnTo(u, n.x, n.y); l.push(u.uid); } note(S, 'van', { uids: l, east }); }
function arrive(S) {
  const l = alive(S, 'us').filter((u) => u.kind !== 'image'), far = (p) => Math.min(...l.map((u) => dist(u, { x: p[0], y: p[1] }))), p = HOLLIS_AT.map((q) => [Math.abs(far(q) - 9), q]).sort((a, b) => a[0] - b[0])[0][1], q = room(S, ...p), u = foe(S, 'hollis', q[0], q[1], 20); S.stats.met = S.clock; const n = near(S, u); if (n) turnTo(u, n.x, n.y); u.intent = { id: 'ear', at: [u.x, u.y] }; u.did = []; note(S, 'hollis', { uid: u.uid });
}
const near = (S, u) => alive(S, 'us').sort((a, b) => dist(u, a) - dist(u, b))[0];

// ---------------------------------------------------------------- one of yours acts
export const landing = (ap, u) => Math.max(5, (ap >= G.line.half ? G.line.half : G.line.max) - (u && has(u, 'quick') ? 8 : 0));
export const costOf = (id) => thing(id).ap;
export const listOf = (u) => (SPIES[u.kind] ? [...SPIES[u.kind].weapons, ...u.gifts] : u.kind === 'reyes' ? ['duck'] : []);
GIFTS.duck = { name: 'Keep low', ap: 20, rest: 0, aim: 'self', text: 'Until his next turn shots at him are 35% less likely to hit.', bonus: '' };
export const usable = (S, u, id) => S.actor === u.uid && listOf(u).includes(id) && S.ap >= thing(id).ap && !(u.rest[id] > 0) && u.hushed?.id !== id && (id !== 'tire' || (!!S.last && S.last.id !== 'tire'));
export const restOf = (u, id) => Math.max(0, (GIFTS[id]?.rest ?? 0) - (GIFTS[id]?.rest && has(u, 'tire') ? 1 : 0));
// where she comes out behind somebody
export const behind = (S, u, v) => { const bx = v.x - v.fx, by = v.y - v.fy; return DIRS.map(([dx, dy]) => ({ x: v.x + dx, y: v.y + dy, d: Math.hypot(v.x + dx - bx, v.y + dy - by) + (dx && dy ? 0.1 : 0) })).filter((p) => walk(S, p.x, p.y) && (!at(S, p.x, p.y) || at(S, p.x, p.y) === u) && !(dist(p, v) > 1 && !(walk(S, p.x, v.y) || walk(S, v.x, p.y)))).sort((a, b) => a.d - b.d)[0] ?? null; };
const touch = (a, b) => dist(a, b) < 1.5 && (a.x === b.x || a.y === b.y || walk(S0, a.x, b.y) || walk(S0, b.x, a.y)), S0 = { gate: true };
// what using something on (x, y) from pos would touch, or null: { aim, tos: [uid], land }
export function aimed(S, u, id, x, y, pos = u) {
  const k = thing(id), v = at(S, x, y), e = v && v.side === 'them' ? v : null; if (id === 'tire') return S.last ? { aim: [u.x, u.y], tos: [] } : null;
  if (k.kind === 'gun' || k.gun) return e && dist(pos, e) <= k.reach + 1e-6 && sight(pos, e) ? { aim: [x, y], tos: [e.uid] } : null;
  if (id === 'quietcut') { if (!e || dist(pos, e) > k.reach + 1e-6 || !sight(pos, e)) return null; const l = behind(S, u, e); return l ? { aim: [x, y], tos: [e.uid], land: l } : null; }
  if (k.kind === 'blade' || id === 'heavy') return e && touch(pos, e) ? { aim: [x, y], tos: [e.uid] } : null;
  if (k.aim === 'round') return { aim: [pos.x, pos.y], tos: alive(S, 'them').filter((q) => touch(pos, q)).map((q) => q.uid) };
  if (k.aim === 'around') return { aim: [pos.x, pos.y], tos: alive(S, 'them').filter((q) => dist(pos, q) <= k.reach).map((q) => q.uid) };
  if (k.aim === 'foe') return e && dist(pos, e) <= k.reach + 1e-6 && sight(pos, e) ? { aim: [x, y], tos: [e.uid] } : null;
  if (k.aim === 'tile') return walk(S, x, y) && !kept(S, u, x, y) && !at(S, x, y) && !(x === pos.x && y === pos.y) && dist(pos, { x, y }) <= k.reach + 1e-6 && sight(pos, { x, y }) && !S.units.some((q) => q.waits && q.x === x && q.y === y) ? { aim: [x, y], tos: [] } : null;
  return { aim: [pos.x, pos.y], tos: [] };
}
export function aims(S, u, id, pos = u) { const k = thing(id); if (['self', 'team', 'again'].includes(k.aim)) return [aimed(S, u, id, pos.x, pos.y, pos)].filter(Boolean); if (['round', 'around'].includes(k.aim)) { const a = aimed(S, u, id, pos.x, pos.y, pos); return a.tos.length ? [a] : []; } if (k.aim === 'tile') return []; return alive(S, 'them').map((v) => aimed(S, u, id, v.x, v.y, pos)).filter(Boolean); }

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
  if (u.seenBy) for (const id of u.seenBy) { const w = unit(S, id); if (w.kind === 'hollis') alarm(S, w); else notice(S, w, u); } u.seenBy = null; join(S, u); door(S, u); return true;
}
// a gun waits at close quarters: whoever walks up to one of the tactical team, or to Hollis, is fired at once as she arrives
export const waiting = (S, u, from, to) => (!S.alarm || u.ghost || u.borrowed ? [] : S.units.filter((w) => up(w) && (w.kind === 'soldier' || w.kind === 'hollis') && !w.sweet && !w.spent && touch(w, to) && !touch(w, from)));
export const gunOf = (w) => ({ kind: 'gun', reach: FOES[w.kind].reach, hit: FOES[w.kind].hit });
function pointBlank(S, u, from) { for (const w of waiting(S, u, from, u)) { w.spent = true; turnTo(w, u.x, u.y); const t = hurt(S, w, u, gunOf(w)); note(S, 'act', { uid: w.uid, skill: 'rifle', tos: [t], point: true }); if (u.hp <= 0) { fell(S, w, u); return false; } } return true; }
function join(S, u) { const R = reyes(S); if (!R.waits || !SPIES[u.kind] || !touch(u, R)) return; R.waits = false; R.init = S.prep.includes('file') ? 0 : 20; S.joined = S.clock || 1; turnTo(R, u.x, u.y); note(S, 'join', { uid: R.uid, by: u.uid }); due(S, G.hollis.reached); lookAt(S, R); }
const door = (S, u) => { if (tile(u.x, u.y) !== 'D' || (u.kind !== 'reyes' && !reyes(S).home && !S.joined)) return; if (u.kind !== 'reyes' && !reyes(S).home) return; u.home = true; note(S, 'home', { uid: u.uid }); if (u.kind === 'reyes') for (const v of spies(S)) if (up(v) && tile(v.x, v.y) === 'D') { v.home = true; note(S, 'home', { uid: v.uid }); } check(S); };
export const canLeave = (S) => !S.over && !!reyes(S).home;
export function face(S, x, y) { const u = unit(S, S.actor); if (!u || (x === u.x && y === u.y)) return false; turnTo(u, x, y); note(S, 'face', { uid: u.uid }); return true; }
export function use(S, id, x, y, free = false) {
  const u = unit(S, S.actor), k = thing(id); if (!u || (!free && !usable(S, u, id))) return false; const a = aimed(S, u, id, x, y); if (!a || ((['foe', 'round', 'around'].includes(k.aim) || k.kind) && !a.tos.length)) return false;
  if (id === 'tire') { const l = S.last; S.ap -= k.ap; u.rest.tire = restOf(u, 'tire'); S.stats.uses.tire = (S.stats.uses.tire ?? 0) + 1; note(S, 'gift', { uid: u.uid, skill: id }); let aim = l.aim; const q = thing(l.id); if ((q.kind || ['foe'].includes(q.aim)) && !aimed(S, u, l.id, ...aim)) aim = aims(S, u, l.id).sort((p, r) => dist(u, unit(S, p.tos[0])) - dist(u, unit(S, r.tos[0])))[0]?.aim; if (q.aim === 'round' || q.aim === 'around') aim = [u.x, u.y]; if (aim) use(S, l.id, ...aim, true); S.last = null; return true; }
  if (!free) { S.ap -= k.ap; if (S.ap < 1e-6) S.ap = 0; const r = restOf(u, id); if (r) u.rest[id] = r; } S.stats.uses[id] = (S.stats.uses[id] ?? 0) + 1; const l = a.tos.map((q) => unit(S, q)); S.last = { id, aim: a.aim };
  if (k.kind || k.hit) return strike(S, u, id, k, a, l);
  if (id === 'windstep') { const from = [u.x, u.y]; u.x = x; u.y = y; u.ghost = true; u.slip = 1; u.shown = false; for (const w of S.units) if (w.alert?.uid === u.uid && !sees(S, w, x, y, u)) w.alert.uid = -1; note(S, 'gift', { uid: u.uid, skill: id, from, to: [x, y] }); join(S, u); lookAt(S, u); door(S, u); return true; }
  if (id === 'second') { const o = { uid: S.next++, side: 'us', kind: 'image', of: u.uid, name: u.name + '\'s image', like: u.kind, x, y, fx: u.fx, fy: u.fy, hp: 1, max: 1, hits: k.hits, init: 999, dodge: 0, gifts: [], rest: {} }; S.units.push(o); note(S, 'gift', { uid: u.uid, skill: id, made: o.uid }); lookAt(S, o); return true; }
  if (id === 'way') { for (const v of S.units) if (up(v) && v.side === 'us' && v.kind !== 'image') { if (v === u) v.way = true; else v.wayNext = true; } }
  if (id === 'borrowed') { u.borrowed = true; for (const w of S.units) if (w.alert?.uid === u.uid) w.alert.uid = -1; } if (id === 'luck') S.lucky = u.uid; if (id === 'iron') u.iron = k.hits; if (id === 'quick') S.ap += k.gain; if (id === 'still') u.sure = true; if (id === 'duck') u.low = true; if (id === 'ear') for (const v of l) v.heard = u.uid;
  if (id === 'faces') { l[0].known = 1; if (l[0].alert) { l[0].alert = null; l[0].calm = true; } } if (id === 'sweet') { if (S.alarm && l[0].kind !== 'hollis') l[0].sweet = 1; else if (l[0].kind !== 'hollis') { l[0].alert = null; l[0].calm = true; l[0].sweet = 1; } }
  if (l[0] && k.aim === 'foe') turnTo(u, x, y); note(S, 'gift', { uid: u.uid, skill: id, tos: a.tos }); if (k.aim === 'foe' && l[0].kind === 'hollis') { answer(S, u, l[0], k.nature); if (id === 'sweet') later(S, l[0], k.stall); } return true;
}
function answer(S, u, h, nature) { if (!h.intent || !beats(nature, INTENTS[h.intent.id].nature) || h.hp <= 0) return; const id = h.intent.id; learn(S, id); h.intent = null; h.broken = true; h.hold = false; S.stats.answered++; const read = S.prep.includes('hollis') && HOLLIS.read.includes(id); if (read) h.hp = Math.max(h.max * (h.risen ? 0 : HOLLIS.last) + 1, h.hp - HOLLIS.hurt); note(S, 'broken', { uid: h.uid, by: u.uid, id, read }); later(S, h, HOLLIS.broken * (read ? 2 : 1)); }
const learn = (S, id) => { if (!S.known.includes(id)) S.known = [...S.known, id]; };
function strike(S, u, id, k, a, l) {
  const from = a.land ? [u.x, u.y] : null, fs = l.map((v) => forecast(S, a.land ? { ...u, x: a.land.x, y: a.land.y, still: u.still } : u, v, id)); if (a.land) { u.x = a.land.x; u.y = a.land.y; } if (k.aim !== 'round') turnTo(u, ...a.aim);
  const amb = fs.some((f) => f.ambush), nat = fs[0].nature, tos = l.map((v, i) => hurt(S, u, v, id, fs[i])); if (amb) S.stats.ambush++; if (k.kind === 'gun' || k.gun) S.stats.shots++; const blade = k.kind === 'blade' || k.blade, landed = tos.filter((t) => t.hits.some((h) => !h.miss)).length; if (blade && landed && u.kind === 'akane') { u.edge = Math.min(G.edge.most, u.edge + landed); u.struck = true; } u.sure = false; u.ghost = false; const was = u.borrowed; u.borrowed = false;
  note(S, 'act', { uid: u.uid, skill: id, tos, ...(from ? { from, to: [u.x, u.y] } : {}) }); const quiet = id === 'quietcut'; if (S.alarm && !quiet) u.shown = true;
  if (!quiet) { u.borrowed = was; witness(S, u, l, k.loud); u.borrowed = false; } for (const v of l) { if (v.hp <= 0) { fell(S, u, v, quiet); if (S.over) return true; } else { if (!S.alarm && v.kind === 'watcher' && !quiet) notice(S, v, u); if (!S.alarm && v.kind === 'hollis') alarm(S, v); if (k.stall) later(S, v, v.kind === 'hollis' ? k.stall / 2 : k.stall); if (v.kind === 'hollis') answer(S, u, v, nat); } }
  if (from) lookAt(S, u); return true;
}
export function watch(S) { const u = unit(S, S.actor), id = SPIES[u?.kind]?.weapons.filter((w) => WEAPONS[w].kind === 'gun').at(-1); if (!id || S.ap < WEAPONS[id].ap) return false; u.watch = id; S.ap -= WEAPONS[id].ap; note(S, 'watch', { uid: u.uid }); end(S); return true; }
export function end(S) { const u = unit(S, S.actor); if (!u) return; const to = landing(S.ap, u); u.init = to; if (u.kind === 'akane' && !u.struck && u.edge) u.edge--; u.sure = false; u.way = false; S.actor = 0; note(S, 'end', { uid: u.uid, to, left: Math.round(S.ap) }); S.ap = 0; S.last = null; }
export function order(S, o) {
  const u = unit(S, S.actor); if (!u || u.side !== 'us') return false; const ok = o[0] === 'm' ? move(S, o[1], o[2]) : o[0] === 'f' ? face(S, o[1], o[2]) : o[0] === 's' ? use(S, o[1], o[2] ?? u.x, o[3] ?? u.y) : o[0] === 'w' ? watch(S) : o[0] === 'leave' ? leave(S) : o[0] === 'clear' ? walkOut(S) : (end(S), true); rise(S); if (S.actor === u.uid && !up(u)) { S.actor = 0; S.ap = 0; } return ok;
}
// nobody of Lantern's left, and nobody on the way: everyone simply walks out
export const clearWay = (S) => !S.over && !!S.joined && S.alarm && !alive(S, 'them').length && !S.marks.some((m) => m.kind === 'van' || m.kind === 'hollis') && !!hollis(S);
function walkOut(S) { if (!clearWay(S)) return false; for (const u of [reyes(S), ...spies(S)]) if (up(u)) { u.home = true; u.left = true; } S.over = 'won'; note(S, 'over', { over: 'won', why: 'clear' }); return true; }
// closing the door: whoever Lantern has nobody near slips away on her own; the others are taken
export const cornered = (S) => spies(S).filter((u) => up(u) && alive(S, 'them').some((w) => dist(w, u) <= HOLLIS.near));
function leave(S) { if (!canLeave(S)) return false; const l = cornered(S); for (const u of spies(S)) if (up(u)) { if (l.includes(u)) u.hp = 0; else u.home = true; u.left = true; } S.over = 'won'; note(S, 'over', { over: 'won', why: 'left' }); return true; }
export function run(S) { let g = 0; while (!S.over && g++ < 900) { const u = advance(S); if (!u || S.over) break; if (u.side === 'us') return u; foeTurn(S); } return null; }

// ---------------------------------------------------------------- Lantern's turn
// where a calm one walks next: up to `n` steps along their route
export function patrol(S, w, n = FOES.watcher.walk) { if (!w.route || w.route.length < 2) return []; const all = reach(S, { ...w, side: 'none', uid: w.uid, x: w.x, y: w.y }, 99, 1, 1.4); let t = all.get(key(...w.route[w.leg])); if (!t) return []; const p = pathTo(t); return p.slice(0, n + 1); }
export function foeTurn(S) {
  const u = unit(S, S.actor), done = (to) => { if (S.actor === u.uid) { u.init = up(u) ? to : 0; S.actor = 0; note(S, 'end', { uid: u.uid, to }); } }; u.wait = false; u.spent = false; if (u.kind === 'hollis') { ace(S, u); done(u.back ?? FOES.hollis.back); return; } const K = FOES[u.kind];
  if (!S.alarm) {
    if (u.alert) { alarm(S, u); done(K.back); return; } u.calm = true;
    if (u.sweet) { u.sweet = 0; done(K.back); return; } const im = u.lure && unit(S, u.lure);
    if (im && up(im)) { const all = reach(S, u, 99, 1, 1.4); let n = null; for (const [dx, dy] of DIRS) { const m = all.get(key(im.x + dx, im.y + dy)); if (m && (!n || m.c < n.c)) n = m; } if (touch(u, im)) { im.hp = 0; im.down = true; note(S, 'fade', { uid: im.uid, by: u.uid }); u.lure = 0; } else if (n) go(S, u, n, K.walk + 1); lookOut(S, u); done(K.back); return; } u.lure = 0;
    if (u.route.length > 1) { let p = patrol(S, u, K.walk); if (p.length < 2 || (u.x === u.route[u.leg][0] && u.y === u.route[u.leg][1])) { u.leg = (u.leg + 1) % u.route.length; p = patrol(S, u, K.walk); } p = trim(S, u, p); if (p.length > 1) { const q = steps(S, u, p); note(S, 'move', { uid: u.uid, path: q }); if (react(S, u)) { S.actor = 0; return; } } if (u.x === u.route[u.leg][0] && u.y === u.route[u.leg][1]) { u.leg = (u.leg + 1) % u.route.length; const n = patrol(S, u, 1)[1]; if (n) turnTo(u, ...n); } } else if (u.looks) { u.look = ((u.look ?? 0) + 1) % u.looks.length; const d = u.looks[u.look]; u.fx = d[0]; u.fy = d[1]; }
    note(S, 'face', { uid: u.uid }); lookOut(S, u); done(u.alert ? Math.max(G.notice, Math.min(60, ...spies(S).filter(up).map((q) => q.init + 1))) : K.back); return;
  }
  hunt(S, u, K); done(K.back);
}
const trim = (S, u, p) => { while (p.length > 1 && S.units.some((v) => v !== u && (up(v) || v.waits) && v.x === p.at(-1)[0] && v.y === p.at(-1)[1])) p.pop(); return p; };
function go(S, u, n, budget) { let p = pathTo(n), c = 0, i = 1; for (; i < p.length; i++) { c += p[i][0] !== p[i - 1][0] && p[i][1] !== p[i - 1][1] ? 1.4 : 1; if (c > budget + 1e-6) break; } p = trim(S, u, p.slice(0, i)); if (p.length < 2) return false; const q = steps(S, u, p); note(S, 'move', { uid: u.uid, path: q }); return react(S, u); }
const worth = (S, v) => (v.kind === 'image' ? 4 : v.kind === 'reyes' ? 0.8 : 1) * (has(v, 'sweet') ? 0.6 : 1) * (v.iron ? 0.5 : 1);
export const prey = (S, u) => alive(S, 'us').filter((v) => !v.borrowed && sees(S, u, v.x, v.y, v));
function hunt(S, u, K) { // the alarm is up: get into cover with a line on somebody, and fire
  const sweet = u.sweet, foes = () => (sweet ? alive(S, 'them').filter((v) => v !== u) : alive(S, 'us').filter((v) => !v.borrowed)), gun = { kind: 'gun', reach: K.reach, hit: K.hit }; u.sweet = 0; const L = foes(); if (!L.length) return; const known = sweet ? L : L.filter((v) => alive(S, 'them').some((w) => sees(S, w, v.x, v.y, v)));
  const shot = (p) => { let b = null; for (const v of known) { if (dist(p, v) > K.reach || !sight(p, v)) continue; const f = forecast(S, u, v, gun, p), s = f.pc * f.each * (sweet ? 1 : worth(S, v)) * (v.hp <= f.each ? 1.5 : 1); if (!b || s > b.s) b = { v, s }; } return b; };
  const opt = [{ x: u.x, y: u.y, c: 0 }, ...reach(S, u, K.move, 1, 1.4).values()]; let best = null; for (const n of opt) { const b = shot(n), safe = L.reduce((a, v) => Math.min(a, dist(n, v) < 9 ? cover(v, n) : 2), 2); const s = (b ? b.s * 1.6 : 0) + safe * 7 - n.c * 0.4; if (b && (!best || s > best.s)) best = { n, s }; }
  if (best) { if (best.n.c && go(S, u, best.n, K.move)) return; if (S.over || !up(u)) return; } else { const want = (q) => dist(u, q) - (q.kind === 'reyes' && S.joined ? 6 : 0), t = L.sort((a, b) => want(a) - want(b))[0], all = reach(S, u, 99, 1, 1.4); let n = null; for (const m of all.values()) { const d = dist(m, t); if (d < 6 && sight(m, t) && (!n || m.c + d * 0.3 < n.w)) n = { m, w: m.c + d * 0.3 }; } if (!n) for (const m of all.values()) if (!n || dist(m, t) < n.w) n = { m, w: dist(m, t) }; if (n && go(S, u, n.m, K.move)) return; }
  const b = shot(u); if (!b) return; turnTo(u, b.v.x, b.v.y); const t = hurt(S, u, b.v, gun); note(S, 'act', { uid: u.uid, skill: 'rifle', tos: [t], sweet: !!sweet }); if (b.v.hp <= 0) fell(S, sweet ? null : u, b.v);
}

// ---------------------------------------------------------------- Hollis: she does what she showed, comes closer, and shows the next thing
export function breathTiles(S, h, to) { const l = Math.hypot(to[0] - h.x, to[1] - h.y) || 1, dx = (to[0] - h.x) / l, dy = (to[1] - h.y) / l, out = []; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const a = (x - h.x) * dx + (y - h.y) * dy, b = Math.abs((x - h.x) * dy - (y - h.y) * dx); if (a > 0.4 && a <= INTENTS.breath.reach + 0.3 && b <= 0.6 + a * 0.32 && walk(S, x, y) && clear(h, { x, y })) out.push([x, y]); } return out; }
function ace(S, h) {
  const K = FOES.hollis, it = h.intent; h.hard = false; h.broken = false; h.hold = false;
  if (it) {
    const v = it.to ? unit(S, it.to) : null, I = INTENTS[it.id]; if (I.nature) learn(S, it.id); const hit = (t, k) => { turnTo(h, t.x, t.y); return hurt(S, h, t, k); }, fin = (tos, extra = {}) => { note(S, 'ace', { uid: h.uid, id: it.id, tos, ...extra }); for (const t of tos) { const q = unit(S, t.to); if (q.hp <= 0 && !q.down) fell(S, h, q); } };
    if (it.id === 'ear') { const l = alive(S, 'us').filter((u) => u.kind !== 'image' && dist(h, u) <= I.reach); for (const u of l) { u.marked = 1; u.shown = true; u.borrowed = false; u.ghost = false; } note(S, 'ace', { uid: h.uid, id: 'ear', tos: [], found: l.map((u) => u.uid) }); if (l.length) alarm(S, h); }
    else if (it.id === 'iron') { h.hard = true; const t = best(S, h, K.reach); fin(t ? [hit(t, { kind: 'gun', reach: K.reach, hit: K.hit })] : []); }
    else if (it.id === 'shot') { const t = v && up(v) && dist(h, v) <= K.reach && sight(h, v) && !v.borrowed ? v : best(S, h, K.reach); fin(t ? [hit(t, { kind: 'gun', reach: K.reach, hit: K.hit, n: 2 })] : []); }
    else if (it.id === 'hush') { const ok = v && up(v) && dist(h, v) <= I.reach + 1e-6 && sight(h, v) && !v.borrowed; if (ok) { const t = hit(v, { reach: 9, hit: I.hit, sure: true }); if (v.gifts.length && v.kind !== 'reyes') { v.hushed = { id: v.gifts[0], n: I.turns }; } fin([t]); } else fin([], { missed: true }); }
    else if (it.id === 'quick') { const n = v && up(v) && !v.borrowed ? beside(S, h, v) : null; if (n && (n.c <= I.reach + 1e-6)) { if (n.c > 0) { const p = pathTo(n); h.x = n.x; h.y = n.y; note(S, 'dash', { uid: h.uid, path: p }); } fin([hit(v, { reach: 1, hit: I.hit, n: 2 })]); } else fin([], { missed: true }); }
    else if (it.id === 'breath') { const l = it.tiles.map(([x, y]) => at(S, x, y)).filter((q) => q && q.side === 'us'), n = I.hit + I.more * (1 - h.hp / h.max); fin(l.map((q) => hurt(S, h, q, { reach: 9, hit: n, sure: true })), { tiles: it.tiles }); }
    h.did.push(it.id); h.intent = null; if (S.over) return;
  }
  // come closer, then choose
  const us = alive(S, 'us').filter((u) => !u.borrowed); if (!us.length) return; const see = us.filter((u) => sees(S, h, u.x, u.y, u)), pick = see.length ? see.map((u) => [dist(h, u) + (u.kind === 'reyes' ? 0 : 0) + (u.kind === 'image' ? -6 : 0) + (has(u, 'sweet') ? 3 : 0) + (u.hp / u.max) * 2 + (u.init > K.back ? 2.5 : 0), u]).sort((a, b) => a[0] - b[0])[0][1] : us.sort((a, b) => dist(h, a) - dist(h, b) - (a.kind === 'reyes' && S.joined ? 8 : 0) + (b.kind === 'reyes' && S.joined ? 8 : 0))[0];
  const all = reach(S, h, 99, 1, 1.4), want = h.hp < h.max * HOLLIS.last ? 3 : 4; let n = null; if (!see.length || dist(h, pick) > want + 1) for (const m of all.values()) { const d = dist(m, pick), s = m.c + Math.abs(d - want) * 1.5 + (sight(m, pick) ? 0 : 6) - (cover(pick, m) ? 1 : 0); if (!n || s < n.s) n = { m, s }; } if (n && go(S, h, n.m, K.move)) return; if (S.over || !up(h)) return; lookOut(S, h); turnTo(h, pick.x, pick.y);
  const last = h.did.at(-1), low = h.hp < h.max * HOLLIS.last, seen = sees(S, h, pick.x, pick.y, pick), o = []; const put = (id, w) => { if (id !== last && w > 0) o.push([id, w]); };
  if (!S.alarm || !seen) { put('ear', 5); if (last === 'ear') put(S.alarm ? 'iron' : 'shot', 1); } else { const d = dist(h, pick); put('quick', d <= 8 ? 3 : 1); if (pick.gifts?.length && pick.kind !== 'reyes' && !pick.hushed) put('hush', d <= 6 ? 3 : 0.5); put('iron', h.did.slice(-3).includes('iron') ? 0 : 2); put('shot', 2); put('ear', h.did.slice(-5).includes('ear') ? 0 : 1); if (low) put('breath', 9); }
  if (!o.length) put('shot', 1), o.length || o.push(['shot', 1]); const sum = o.reduce((a, q) => a + q[1], 0); let r = roll(S) * sum, id = o[0][0]; for (const [q, w] of o) { if (r < w) { id = q; break; } r -= w; }
  h.intent = { id, to: ['ear', 'iron', 'breath'].includes(id) ? 0 : pick.uid, at: [h.x, h.y], ...(id === 'breath' ? { tiles: breathTiles(S, h, [pick.x, pick.y]) } : {}) }; note(S, 'intent', { uid: h.uid, id, to: h.intent.to });
}
const best = (S, h, r) => prey(S, h).filter((v) => dist(h, v) <= r && sight(h, v)).sort((a, b) => dist(h, a) - dist(h, b))[0] ?? null;
export function beside(S, h, v) { if (touch(h, v)) return { x: h.x, y: h.y, c: 0, from: null }; const all = reach(S, h, 99, 1, 1.4); let n = null; for (const [dx, dy] of DIRS) { const m = all.get(key(v.x + dx, v.y + dy)); if (m && touch(m, v) && (!n || m.c < n.c)) n = m; } return n; }
export const digest = (S) => JSON.stringify([Math.round(S.clock * 10), S.over, S.alarm, S.units.map((u) => [u.uid, u.x, u.y, Math.round(u.hp)])]);
