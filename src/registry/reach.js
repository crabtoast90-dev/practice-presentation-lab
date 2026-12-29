// Reaching him: rules only, in real time. The view (or a scripted player) calls step(s, dt, input) and answers s.ask with a grade.
import { REACH as D, SPIES } from './data.js'; import { mods, has, prep, own, expose, note } from './night.js';
export const W = D.map[0].length, H = D.map.length;
const at = (x, y) => D.map[Math.floor(y)]?.[Math.floor(x)] ?? '#';
export const open = (x, y) => '.,DR'.includes(at(x, y));
export const lockAt = [24, 4]; // the crew room's door, shut without a pass
const locked = (s, x, y) => !s.pass && Math.floor(x) === 24 && Math.floor(y) === 4;
const seeThrough = (x, y) => !'#T'.includes(at(x, y));
export const clear = (ax, ay, bx, by) => { const d = Math.hypot(bx - ax, by - ay), k = Math.ceil(d / .2); for (let i = 1; i < k; i++) if (!seeThrough(ax + ((bx - ax) * i) / k, ay + ((by - ay) * i) / k)) return false; return true; };
export const light = (x, y) => { let l = 0; for (const [a, b, r] of D.lamps) { const d = Math.hypot(a - x, b - y); if (d < r && clear(a, b, x, y)) l = Math.max(l, 1 - d / r); } return Math.min(1, l * 1.7); };
const fits = (x, y, r = D.body) => open(x - r, y - r) && open(x + r, y - r) && open(x - r, y + r) && open(x + r, y + r);
const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
// shortest way, square by square; cost(x, y) may make squares dear
export function route(ax, ay, bx, by, cost = null) {
  const S = [Math.floor(ax), Math.floor(ay)], G = [Math.floor(bx), Math.floor(by)]; if (!open(G[0] + .5, G[1] + .5)) { let best = null; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (open(x + .5, y + .5)) { const d = Math.hypot(x + .5 - bx, y + .5 - by); if (!best || d < best[0]) best = [d, x, y]; } G[0] = best[1]; G[1] = best[2]; }
  const key = (x, y) => y * W + x, dist = new Float64Array(W * H).fill(1e9), from = new Int32Array(W * H).fill(-1), todo = [[0, S[0], S[1]]]; dist[key(...S)] = 0;
  while (todo.length) {
    let m = 0; for (let i = 1; i < todo.length; i++) if (todo[i][0] < todo[m][0]) m = i; const [, x, y] = todo.splice(m, 1)[0]; if (x === G[0] && y === G[1]) break;
    for (const [dx, dy] of DIRS) { const nx = x + dx, ny = y + dy; if (!open(nx + .5, ny + .5) || (dx && dy && (!open(x + dx + .5, y + .5) || !open(x + .5, y + dy + .5)))) continue; const c = dist[key(x, y)] + Math.hypot(dx, dy) + (cost ? cost(nx, ny) : 0); if (c < dist[key(nx, ny)] - 1e-9) { dist[key(nx, ny)] = c; from[key(nx, ny)] = key(x, y); todo.push([c + Math.hypot(nx - G[0], ny - G[1]), nx, ny]); } }
  }
  if (dist[key(...G)] > 1e8) return []; const p = []; let k = key(...G); while (k !== key(...S) && k >= 0) { p.unshift([(k % W) + .5, Math.floor(k / W) + .5]); k = from[k]; } return p;
}
export function begin(n, approach, r) {
  const m = mods(n), a = { dark: 1, mine: 1, press: 1, ...D.approach[approach] }, mine = SPIES[n.spy].approach === approach, [x, y] = D.start[approach];
  const s = { n, m, r, approach, a, mine, t: 0, me: { x, y, a: 0, v: 0, run: false, path: [] }, cover: approach === 'face' ? 1 : 0, coins: D.coins, noticed: 0, downed: 0, over: null, ask: null, news: [], rings: [], luck: has(n, 'luck'), face: has(n, 'face') ? 1 : 0, faceT: 0, cuts: own(n) === 'cut' ? 2 : 0, radio: false, pass: false, passAt: r.pick(Object.values(D.passes).filter(([a, b]) => Math.hypot(a - x, b - y) > D.passFar)), taking: 0, seeR: D.see * (prep(n, 'fog') ? D.fogPrep : 1), blend: 0,
    ws: D.watchers.map((w, i) => ({ i, ...w, x: w.path[0][0], y: w.path[0][1], a: 0, k: 1 % w.path.length, wait: (i * .7) % 1.5, eye: 0, mode: 'patrol', way: [], marked: !w.plain || has(n, 'faces'), down: null })) };
  if (approach === 'straight') s.ws[0].path = [[3.5, 6], [3.5, 10.5]]; // the gate man stands further off
  if (prep(n, 'fog')) note(n, 'fog', 'reach'); return s;
}
const turn = (a, b, k) => { let d = ((b - a + Math.PI * 3) % (Math.PI * 2)) - Math.PI; return a + Math.max(-k, Math.min(k, d)); };
function go(w, sp, dt, tx, ty) { const d = Math.hypot(tx - w.x, ty - w.y); if (d < .06) return true; const k = Math.min(d, sp * dt); w.x += ((tx - w.x) / d) * k; w.y += ((ty - w.y) / d) * k; w.a = turn(w.a, Math.atan2(ty - w.y, tx - w.x), 5 * dt); return d - k < .06; }
const follow = (w, sp, dt) => { while (w.way.length) { if (!go(w, sp, dt, ...w.way[0])) return false; w.way.shift(); return false; } return true; };
const news = (s, id, x = {}) => s.news.push({ id, t: s.t, ...x });
export const dead = (s, w) => w.down !== null;
export function sees(s, w, x = s.me.x, y = s.me.y) { const dx = x - w.x, dy = y - w.y, d = Math.hypot(dx, dy); if (dead(s, w) || d > s.seeR) return 0; let a = Math.abs(((Math.atan2(dy, dx) - w.a + Math.PI * 3) % (Math.PI * 2)) - Math.PI); if (d > .8 && a > D.half) return 0; if (!clear(w.x, w.y, x, y)) return 0; return 1.2 - d / s.seeR; }
function hear(s, x, y, reach, why) { for (const w of s.ws) if (!dead(s, w) && w.mode !== 'chase' && Math.hypot(w.x - x, w.y - y) < reach) { w.mode = 'look'; w.way = route(w.x, w.y, x, y).slice(0, why === 'coin' ? 99 : 4); w.wait = 2.4; w.at = [x, y]; } }
function notice(s, w) {
  w.eye = 0; if (s.luck) { s.luck = false; note(s.n, 'luck', 'used'); news(s, 'luck', { w }); w.mode = 'patrol'; w.away = D.luckFor; w.a += Math.PI / 2; return; }
  s.noticed++; expose(s.n, Math.round(D.notice * (s.radio ? .5 : 1)), 'noticed'); w.mode = 'chase'; w.lost = 0; w.last = [s.me.x, s.me.y]; w.way = []; s.cover = 0; s.faceT = 0; news(s, 'noticed', { w }); if (s.noticed >= D.alarm) { s.over = 'alarm'; news(s, s.ask0 === 'slip' ? 'alarmslip' : 'alarm'); }
}
// the nearest watcher she could take down now
export function target(s) { let b = null; for (const w of s.ws) { if (dead(s, w) || w.stun > 0) continue; const d = Math.hypot(w.x - s.me.x, w.y - s.me.y); if (d < D.strike && clear(s.me.x, s.me.y, w.x, w.y) && (!b || d < b.d) && (w.marked || w.eye > .1 || d < 1.1)) b = { w, d }; } return b?.w ?? null; }
export const front = (s, w) => sees(s, w) > 0;
export function strike(s) { const w = target(s); if (!w || s.ask) return false; const f = front(s, w); s.ask = { kind: 'strike', w, by: s.a.press * (s.approach === 'straight' && s.mine ? 1.15 : 1) * (f && s.approach !== 'straight' ? .7 : 1) }; return true; }
export function answer(s, g) {
  const { kind, w } = s.ask, far = Math.hypot(w.x - s.me.x, w.y - s.me.y); s.ask = null; w.eye = 0;
  if (g === 'miss') { if (kind === 'grab') { expose(s.n, D.grab, 'grab'); news(s, 'held', { w }); w.stun = 2.6; w.mode = 'look'; w.wait = 3; w.at = [w.x, w.y]; } else { news(s, 'slipped', { w }); w.stun = .9; s.ask0 = 'slip'; notice(s, w); s.ask0 = null; if (w.mode === 'chase') w.stun = .9; } s.cover = 0; return; }
  s.downed++; const cut = s.cuts > 0 && kind === 'strike' && g === 'clean'; if (cut) { s.cuts--; note(s.n, 'cut', 'reach'); }
  w.down = { t: s.t, cut, seen: cut }; w.mode = 'down'; if (w.carries && !s.pass) { s.pass = true; if (has(s.n, 'faces')) note(s.n, 'faces', 'pass'); news(s, 'pass', { w }); } if (w.radio) { s.radio = true; news(s, 'radio', { w }); if (has(s.n, 'faces')) note(s.n, 'faces', 'radio'); }
  if (g === 'close') { expose(s.n, D.loud, 'loud'); hear(s, w.x, w.y, 5, 'loud'); s.rings.push({ x: w.x, y: w.y, r: 5, t: s.t }); } news(s, cut ? 'cut' : g === 'clean' ? 'down' : 'loud', { w });
}
export function coin(s, x, y) { if (s.coins < 1 || Math.hypot(x - s.me.x, y - s.me.y) > 8) return false; s.coins--; s.rings.push({ x, y, r: D.coinEar, t: s.t }); hear(s, x, y, D.coinEar, 'coin'); news(s, 'coin'); return true; }
export function wearFace(s) { if (!s.face || s.over) return false; s.face = 0; s.faceT = D.faceFor; for (const w of s.ws) { w.eye = 0; if (w.mode === 'chase') { w.mode = 'look'; w.wait = 1; w.at = [w.x, w.y]; } } note(s.n, 'face', 'used'); news(s, 'face'); return true; }
// input: { dx, dy, to: [x, y] | null, run }
export function step(s, dt, inp = {}) {
  if (s.over || s.ask) return; s.t += dt; const me = s.me; let mx = inp.dx || 0, my = inp.dy || 0; me.run = !!inp.run; if (s.faceT > 0) s.faceT = Math.max(0, s.faceT - dt);
  if (inp.to) me.path = route(me.x, me.y, ...inp.to); if (mx || my) me.path = []; else if (me.path.length) { const [tx, ty] = me.path[0]; mx = tx - me.x; my = ty - me.y; if (Math.hypot(mx, my) < .12) { me.path.shift(); if (!me.path.length) mx = my = 0; } }
  const L = Math.hypot(mx, my), sp = (me.run ? D.run : D.walk) * (1 + .1 * s.m.move); me.v = 0;
  if (L > .001) { const k = Math.min(sp * dt, me.path.length === 1 ? L : 9), vx = (mx / L) * k, vy = (my / L) * k, ox = me.x, oy = me.y; if (fits(me.x + vx, me.y)) me.x += vx; if (fits(me.x, me.y + vy) && !locked(s, me.x, me.y + vy - D.body)) me.y += vy; me.v = Math.hypot(me.x - ox, me.y - oy) / dt; me.a = turn(me.a, Math.atan2(vy, vx), 11 * dt); }
  if (me.run && me.v > 3 && s.t - (s.step ?? -9) > .8) { s.step = s.t; s.rings.push({ x: me.x, y: me.y, r: D.noise, t: s.t }); hear(s, me.x, me.y, D.noise * (s.m.hide < 1 ? .85 : 1), 'steps'); }
  s.rings = s.rings.filter((q) => s.t - q.t < 1.1); s.lit = light(me.x, me.y);
  s.blend = 0; if (s.cover > 0) for (const [x, y] of D.spots) if (Math.hypot(x - me.x, y - me.y) < 1.05 && me.v < .1) { s.blend = 1; s.cover = Math.min(1, s.cover + D.cover.rest * dt); }
  if (!s.pass) { const near = Math.hypot(s.passAt[0] - me.x, s.passAt[1] - me.y) < 1; s.taking = near ? s.taking + dt : 0; if (s.taking > D.passFor) { s.pass = true; news(s, 'pass'); } }
  let looked = 0;
  for (const w of s.ws) {
    if (dead(s, w)) { if (!w.down.seen) for (const o of s.ws) if (o !== w && !dead(s, o) && o.mode !== 'chase' && sees(s, o, w.x, w.y)) { w.down.seen = true; expose(s.n, D.found, 'found'); news(s, 'found', { w: o }); o.mode = 'look'; o.way = route(o.x, o.y, w.x, w.y); o.wait = 3.5; o.at = [w.x, w.y]; break; } continue; }
    if (w.stun > 0) { w.stun -= dt; continue; } if (w.away > 0) w.away -= dt;
    if (w.mode === 'patrol') { if (w.wait > 0) { w.wait -= dt; w.a += Math.sin(s.t * 1.7 + w.i) * .7 * dt; } else if (go(w, D.stroll, dt, ...(w.way[0] ?? w.path[w.k]))) { if (w.way.length) w.way.shift(); else { w.k = (w.k + 1) % w.path.length; w.wait = w.wait0 ?? D.watchers[w.i].wait ?? 1; } } }
    else if (w.mode === 'look') { if (follow(w, D.stroll * 1.6, dt)) { w.wait -= dt; w.a = turn(w.a, Math.atan2(w.at[1] - w.y, w.at[0] - w.x) + Math.sin(s.t * 2.2) * .8, 3 * dt); if (w.wait <= 0) { w.mode = 'patrol'; w.wait = 0; w.way = route(w.x, w.y, ...w.path[w.k]); } } }
    const v = w.away > 0 ? 0 : sees(s, w); w.v = v;
    if (w.mode === 'chase') {
      if (v) { w.last = [me.x, me.y]; w.lost = 0; } else w.lost += dt; w.re = (w.re ?? 0) - dt; if (w.re <= 0) { w.re = .3; w.way = route(w.x, w.y, ...w.last); } follow(w, D.chase, dt);
      if (Math.hypot(w.x - me.x, w.y - me.y) < .75) { s.ask = { kind: 'grab', w, by: s.a.press * (s.m.slip ? 1.4 : 1) }; if (s.m.slip) note(s.n, 'self', 'slip'); news(s, 'grab', { w }); return; } if (w.lost > D.lose) { w.mode = 'look'; w.wait = 2; w.at = w.last; news(s, 'lost'); }
    } else if (v) {
      const d = Math.hypot(w.x - me.x, w.y - me.y); if (s.faceT > 0) { w.eye = 0; continue; }
      if (s.cover > 0) { looked++; if (!s.blend) s.cover = Math.max(0, s.cover - dt * D.cover.drain * v * (d < D.cover.near ? 2.4 : 1) * (me.run ? D.cover.run : 1) * (s.mine ? s.a.mine : 1) * s.m.hide); if (s.cover <= 0) news(s, 'blown', { w }); }
      else { const dk = s.lit < .2 ? D.dark * s.a.dark : .6 + .4 * s.lit; w.eye += dt * D.fill * v * dk * (d < D.near ? 1.8 : 1) * (s.mine && s.approach === 'unseen' ? s.a.mine : 1) * s.m.hide * (w.mode === 'look' ? 1.25 : 1); if (s.m.hide < 1) note(s.n, 'face', 'hid', dt * .2); if (w.eye >= 1) { notice(s, w); if (s.over) return; } }
    } else w.eye = Math.max(0, w.eye - D.fade * dt);
  }
  s.looked = looked; if (at(me.x, me.y) === 'D' && me.x > 23.9 && me.y < 5 || at(me.x, me.y) === 'R' || (me.x > 23 && me.y < 3.9)) { s.over = 'in'; news(s, 'in'); }
}
export const result = (s) => ({ won: s.over === 'in', how: s.over, approach: s.approach, noticed: s.noticed, downed: s.downed, sec: Math.round(s.t) });
