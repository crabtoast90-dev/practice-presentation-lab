// Crossing the yard: rules only, turn by turn. She moves with him one step behind, then the hunters do what the map said they would.
// Everything in s.g is plain data, so that his gift can take a turn back.
import { YARD as D } from './data.js'; import { mods, has, prep, own, expose, note } from './night.js';
export const W = D.map[0].length, H = D.map.length;
const tile = (x, y) => D.map[y]?.[x] ?? '#';
export const isUnder = (x, y) => tile(x, y) === '='; const lane = (x, y) => '.SX'.includes(tile(x, y));
const key = (x, y) => y * W + x, copy = (o) => JSON.parse(JSON.stringify(o)), N4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];
export const goal = [18, 5], start = [0, 5];
export const walkable = (s, x, y) => lane(x, y) && !(y === 10 && !s.under) || (isUnder(x, y) && s.under) || (y === 10 && tile(x, y) === '.' && s.under);
const seen0 = new Map(); export const clear = (ax, ay, bx, by) => { const k = (key(ax, ay) << 10) | key(bx, by); let v = seen0.get(k); if (v === undefined) seen0.set(k, (v = clear0(ax, ay, bx, by))); return v; };
const clear0 = (ax, ay, bx, by) => { const d = Math.max(Math.abs(bx - ax), Math.abs(by - ay)); for (let i = 1; i < d; i++) if (!lane(Math.round(ax + ((bx - ax) * i) / d), Math.round(ay + ((by - ay) * i) / d))) return false; return true; };
export function begin(n, r) {
  const m = mods(n), e = n.exposure, count = 3 + D.more.filter((x) => e >= x).length, will = !!n.convince?.won, late = n.convince?.late ?? 0;
  const s = { n, m, r, will, under: prep(n, 'yard'), sight: prep(n, 'fog') ? D.fogSee : D.see, steps: (will ? D.steps : D.unwilling) + (m.move ? 1 : 0), over: null, news: [], turns: 0,
    can: { ten: will, way: has(n, 'way'), self: has(n, 'self'), tireless: has(n, 'tireless'), shot: own(n) === 'steady' ? 2 : 1, alarm: D.alarms }, aheadT: 0,
    g: { me: [...start], he: [...start], clock: D.clock - Math.floor(e / D.perExposure) - late + (m.sooner ? 1 : 0), grips: D.grips, decoy: null, free: m.sooner ? 1 : 0, alarms: [], hs: [], car: null, spotted: 0 } };
  s.g.hs = D.hunters.slice(0, count).map((h, i) => ({ i, x: h.loop[0][0], y: h.loop[0][1], f: [0, 1], k: 1, mode: 'patrol', last: null, lost: 0, down: 0 })); s.g.car = { x: D.car.loop[0][0], y: D.car.loop[0][1], f: [-1, 0], k: 1, car: true, down: 0 };
  if (m.sooner) note(n, 'quick', 'yard'); if (m.move) note(n, 'way', 'step'); if (prep(n, 'fog')) note(n, 'fog', 'yard'); return s;
}
export function path(ax, ay, bx, by, ok = lane) { const from = new Map([[key(ax, ay), null]]), q = [[ax, ay]]; while (q.length) { const [x, y] = q.shift(); if (x === bx && y === by) break; for (const [dx, dy] of N4) { const a = x + dx, b = y + dy; if (!ok(a, b) || from.has(key(a, b))) continue; from.set(key(a, b), [x, y]); q.push([a, b]); } } if (!from.has(key(bx, by))) return null; const p = []; let c = [bx, by]; while (c && !(c[0] === ax && c[1] === ay)) { p.unshift(c); c = from.get(key(...c)); } return p; }
const dirTo = (a, b) => (a[0] === b[0] && a[1] === b[1] ? null : [Math.sign(b[0] - a[0]), Math.sign(b[1] - a[1])]);
// where a hunter will stand and look after his next move
export function next(g, h) {
  const o = { x: h.x, y: h.y, f: h.f, k: h.k, mode: h.mode, went: [] }; if (h.down > 0) return o; let steps = h.car ? D.carWalk : D.walk, target = null;
  if (!h.car && h.mode === 'chase') { target = h.last; steps = D.chase; } else if (!h.car && h.mode === 'alarm') { target = h.last; steps = D.walk + 1; }
  if (target) { const p = path(h.x, h.y, ...near(target)) ?? []; for (const q of p.slice(0, steps)) { o.f = dirTo([o.x, o.y], q) ?? o.f; [o.x, o.y] = q; o.went.push(q); } return o; }
  const L = (h.car ? D.car : D.hunters[h.i]).loop; for (let c = 0; c < steps; c++) { let t = L[o.k]; if (o.x === t[0] && o.y === t[1]) { o.k = (o.k + 1) % L.length; t = L[o.k]; } const p = path(o.x, o.y, ...t); if (!p?.length) break; o.f = dirTo([o.x, o.y], p[0]); [o.x, o.y] = p[0]; o.went.push(p[0]); }
  if (o.x === L[o.k][0] && o.y === L[o.k][1]) { const t = L[(o.k + 1) % L.length], p = path(o.x, o.y, ...t); if (p?.length) o.f = dirTo([o.x, o.y], p[0]); } // turns the corner: looks where he goes next
  return o;
}
const near = ([x, y]) => { if (lane(x, y)) return [x, y]; for (const [dx, dy] of N4) if (lane(x + dx, y + dy)) return [x + dx, y + dy]; return [x, Math.min(9, y)]; };
export function sight(s, h, R = null) { // squares that this one lights up
  const out = [], n = R ?? (h.car ? D.carSee - (s.sight < D.see ? 1 : 0) : s.sight), [fx, fy] = h.f; if (h.down > 0) return out;
  for (let f = 0; f <= n; f++) for (let l = -Math.ceil(f / (h.car ? 4 : 2)); l <= Math.ceil(f / (h.car ? 4 : 2)); l++) { const x = h.x + fx * f + (fx ? 0 : l), y = h.y + fy * f + (fy ? 0 : l); if (lane(x, y) && y < 10 && clear(h.x, h.y, x, y)) out.push([x, y]); } return out;
}
export const all = (s) => [...s.g.hs, s.g.car];
export const knownTo = (s, h) => s.m.spot || s.aheadT > 0 || Math.abs(h.x - s.g.me[0]) + Math.abs(h.y - s.g.me[1]) <= (h.car ? D.knownCar : D.known);
// how far she can go: every square within reach with its way there
export function reach(s) {
  const { me } = s.g, blocked = new Set(all(s).filter((h) => !h.down).map((h) => key(h.x, h.y))), got = new Map([[key(...me), { c: 0, p: [] }]]), q = [me];
  while (q.length) { const [x, y] = q.shift(), a = got.get(key(x, y)); for (const [dx, dy] of N4) { const nx = x + dx, ny = y + dy; if (!walkable(s, nx, ny) || blocked.has(key(nx, ny))) continue; if (ny === 10 && y === 9 && !(nx === 0 || nx >= 16 || nx === 8)) continue; if (y === 10 && ny === 9 && !(x === 0 || x >= 16 || x === 8)) continue; const c = a.c + (isUnder(nx, ny) ? D.under : 1); if (c > s.steps) continue; const o = got.get(key(nx, ny)); if (!o || c < o.c) { got.set(key(nx, ny), { c, p: [...a.p, [nx, ny]] }); q.push([nx, ny]); } } } return got;
}
export const cost = (p) => p.reduce((c, [x, y]) => c + (isUnder(x, y) ? D.under : 1), 0);
const heAfter = (s, p) => (p.length > 1 ? p[p.length - 2] : p.length ? s.g.me : s.g.he);
// what the lights cover now and after their next move, as far as she can know; then whether one move would be seen
export function lights(s) { const now = new Set(), then = new Set(); for (const h of all(s)) { if (!knownTo(s, h) || h.down) continue; for (const [x, y] of sight(s, h)) now.add(key(x, y)); const o = s.g.free ? h : { ...h, ...next(s.g, h.mode === 'chase' && s.g.decoy ? { ...h, last: s.g.decoy.at } : h) }; for (const [x, y] of sight(s, o)) then.add(key(x, y)); } return { now, then }; }
export function forecast(s, p, L = lights(s)) { const me = p.length ? p[p.length - 1] : s.g.me, he = heAfter(s, p), now = p.some((q) => L.now.has(key(...q))), then = L.then.has(key(...me)) || L.then.has(key(...he)); return { now, then, seen: now || then }; }
// who it is that would see her on that way (what the picture points at when a way turns red)
export function who(s, p) { const me = p.length ? p[p.length - 1] : s.g.me, he = heAfter(s, p), at = (l, [x, y]) => l.some(([a, b]) => a === x && b === y); return all(s).filter((h) => !h.down && knownTo(s, h) && (p.some((q) => at(sight(s, h), q)) || (() => { const o = s.g.free ? h : { ...h, ...next(s.g, h.mode === 'chase' && s.g.decoy ? { ...h, last: s.g.decoy.at } : h) }, l = sight(s, o); return at(l, me) || at(l, he); })())); }
export const hears = (s, x, y) => s.g.hs.filter((h) => !h.down && h.mode !== 'chase' && Math.abs(h.x - x) + Math.abs(h.y - y) <= D.alarmEar);
function spot(s, h) { for (const o of s.g.hs) if (!o.down && Math.abs(o.x - h.x) + Math.abs(o.y - h.y) < D.radio) { o.mode = 'chase'; o.last = [...s.g.me]; o.lost = 0; } } // one shout, and everyone near enough comes
const say = (s, id, x = {}) => s.news.push({ id, ...x });
// One turn. Returns what there is to show: her way, each hunter's way, who saw her, who holds her.
export function move(s, p, { free = false } = {}) {
  const g = s.g; s.back = copy(g); s.backExposure = s.n.exposure; s.turns++; const show = { me: [g.me, ...p], he: [g.he, ...(p.length ? [g.me, ...p.slice(0, -1)] : [])], hs: [], seen: [], grab: null, free: false }, seen = new Set();
  const lit = (h, [x, y]) => y < 10 && sight(s, h).some(([a, b]) => a === x && b === y); for (const h of all(s)) if (p.some((q) => lit(h, q))) seen.add(h.car ? 'car' : h.i);
  const he = heAfter(s, p); if (p.length) { g.me = [...p[p.length - 1]]; g.he = [...he]; }
  if (g.me[0] === goal[0] && g.me[1] === goal[1]) { s.over = 'in'; show.over = 'in'; return show; }
  if (free || g.free) { if (!free) g.free = 0; show.free = true; for (const h of all(s)) show.hs.push({ i: h.car ? 'car' : h.i, went: [] }); }
  else {
    for (const h of all(s)) { if (h.down > 0) { h.down--; show.hs.push({ i: h.car ? 'car' : h.i, went: [] }); continue; }
      const chasing = h.mode === 'chase' && g.decoy ? { ...h, last: g.decoy.at } : h, o = next(g, chasing); show.hs.push({ i: h.car ? 'car' : h.i, went: o.went }); Object.assign(h, { x: o.x, y: o.y, f: o.f, k: o.k });
      if (h.mode === 'alarm' && --h.lost <= 0) h.mode = 'patrol'; }
    if (g.decoy && --g.decoy.t <= 0) g.decoy = null; g.alarms = g.alarms.filter((a) => --a.t > 0); g.clock--; if (s.aheadT) s.aheadT--;
  }
  for (const h of all(s)) if (!h.down && (lit(h, g.me) || lit(h, g.he))) seen.add(h.car ? 'car' : h.i);
  for (const h of g.hs) if (h.mode === 'chase' && !seen.has(h.i) && !show.free) { if (++h.lost >= D.lost) { h.mode = 'patrol'; } }
  if (seen.size && g.decoy) { note(s.n, 'self', 'fooled'); seen.clear(); }
  if (seen.size) { g.spotted++; g.clock -= D.seenClock; expose(s.n, D.seen, 'yard'); for (const h of all(s)) if (seen.has(h.car ? 'car' : h.i)) spot(s, h); show.seen = [...seen]; say(s, 'seen'); }
  const by = g.hs.find((h) => !h.down && !g.decoy && h.mode === 'chase' && [g.me, g.he].some(([x, y]) => y < 10 && Math.abs(h.x - x) + Math.abs(h.y - y) <= 1)); if (by && !show.free) show.grab = by.i;
  if (g.clock <= 0 && !show.grab) { s.over = 'late'; show.over = 'late'; } return show;
}
export function held(s, i, grade) { const h = s.g.hs[i]; h.down = grade === 'miss' ? 1 : D.down; h.mode = 'patrol'; if (grade !== 'clean') { s.g.clock -= D.seenClock; s.g.grips--; expose(s.n, grade === 'miss' ? D.grab : 4, 'held'); } if (s.g.grips <= 0) s.over = 'taken'; else if (s.g.clock <= 0) s.over = 'late'; }
export const canBack = (s) => s.can.ten && !!s.back;
export function back(s) { if (!canBack(s)) return false; s.can.ten = false; s.g = s.back; s.back = null; const d = s.n.exposure - s.backExposure; if (d > 0) expose(s.n, -d, 'ten'); s.over = null; note(s.n, 'ten', 'used'); return true; }
// what else she can do before she moves
export function cars(s) { const [x, y] = s.g.me, o = []; for (let b = 0; b < H; b++) for (let a = 0; a < W; a++) if (tile(a, b) === 'C' && Math.abs(a - x) + Math.abs(b - y) <= D.alarmReach) o.push([a, b]); return o; }
export function alarm(s, x, y) { if (!s.can.alarm || !cars(s).some(([a, b]) => a === x && b === y)) return false; s.can.alarm--; s.g.alarms.push({ x, y, t: D.alarmFor + 1 }); for (const h of hears(s, x, y)) { h.mode = 'alarm'; h.last = near([x, y]); h.lost = D.alarmFor; } return true; }
export function targets(s) { if (!s.can.shot) return []; const [x, y] = s.g.me; if (y >= 10) return []; const line = s.n.spy === 'mikage'; return s.g.hs.filter((h) => !h.down && (line ? (h.x === x || h.y === y) && clear(x, y, h.x, h.y) && Math.abs(h.x - x) + Math.abs(h.y - y) <= D.shotReach : Math.abs(h.x - x) + Math.abs(h.y - y) <= 2 && clear(x, y, h.x, h.y))); }
export function shoot(s, i) { const t = targets(s).find((h) => h.i === i); if (!t) return false; s.can.shot--; const hit = s.n.spy === 'akane' ? targetsNear(s) : [t]; for (const h of [t, ...hit]) { h.down = s.n.spy === 'mikage' ? D.shotDown : 99; h.mode = 'patrol'; } if (s.n.spy === 'mikage') note(s.n, 'steady', 'yard'); if (s.n.spy === 'akane') { for (const h of s.g.hs) if (!h.down && Math.abs(h.x - t.x) + Math.abs(h.y - t.y) <= 5) { h.mode = 'alarm'; h.last = [t.x, t.y]; h.lost = 2; } } return true; }
const targetsNear = (s) => s.g.hs.filter((h) => !h.down && Math.abs(h.x - s.g.me[0]) + Math.abs(h.y - s.g.me[1]) <= 2);
export function decoy(s, x, y) { if (!s.can.self) return false; s.can.self = false; s.g.decoy = { at: near([x, y]), t: D.decoyFor }; for (const h of s.g.hs) if (!h.down && Math.abs(h.x - x) + Math.abs(h.y - y) <= 9) { h.mode = 'chase'; h.last = near([x, y]); h.lost = 0; } note(s.n, 'self', 'used'); return true; }
export function ahead(s) { if (!s.can.way) return false; s.can.way = false; s.aheadT = D.aheadFor; note(s.n, 'way', 'used'); return true; } // from here on she sees every light and the way through
export function again(s) { if (!s.can.tireless) return false; s.can.tireless = false; s.g.free = 1; note(s.n, 'tireless', 'used'); return true; }
// the way through: a route over the coming turns that no light touches, if there is one (used by the Wayfinder and by the scripted players)
export function through(s, depth = 5, know = true) {
  const S0 = { ...s, m: { ...s.m, spot: know ? 1 : s.m.spot }, aheadT: 0 }; let beam = [{ g: copy(s.g), first: null, all: [], bad: 0 }];
  for (let d = 0; d < depth; d++) { const out = new Map(); for (const b of beam) { const q = { ...S0, g: b.g, n: s.n }, L = lights(q); for (const [, { p }] of reach(q)) { const f = forecast(q, p, L), me = p.length ? p[p.length - 1] : b.g.me, g = copy(b.g), done = me[0] === goal[0] && me[1] === goal[1]; if (done && !f.now) return { first: b.first ?? p, all: [...b.all, p] }; if (f.seen) continue; g.he = [...heAfter(q, p)]; g.me = [...me]; if (g.free) g.free = 0; else for (const h of [...g.hs, g.car]) { const o = next(g, h); Object.assign(h, { x: o.x, y: o.y, f: o.f, k: o.k }); if (h.down) h.down--; } const k = key(...me), far = Math.abs(me[0] - goal[0]) + Math.abs(me[1] - goal[1]); const v = { g, first: b.first ?? p, all: [...b.all, p], far }; if (!out.has(k)) out.set(k, v); } } beam = [...out.values()].sort((a, b) => a.far - b.far).slice(0, 14); if (!beam.length) return null; }
  return { first: beam[0].first, all: beam[0].all };
}
export const result = (s) => ({ won: s.over === 'in', how: s.over, turns: s.turns, spotted: s.g.spotted, left: s.g.clock, grips: s.g.grips, tenLeft: s.can.ten });
