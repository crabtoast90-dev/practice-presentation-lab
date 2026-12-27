// Getting in: rules only. One turn: Mikage steps or waits, then every guard takes one step, then the cones are read.
import { SNEAK } from './data.js';
export const W = SNEAK.map[0].length, H = SNEAK.map.length;
export const at = (x, y) => SNEAK.map[y]?.[x] ?? '#';
export const walk = (x, y) => !'#C'.includes(at(x, y));
const clear = (x, y) => !'#CD'.includes(at(x, y));      // a door can be walked through but not seen through
const find = (c) => { for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (at(x, y) === c) return { x, y }; };
export const START = find('S'), EXIT = find('X');
export function loopOf(g) { const c = g.loop.map((p) => p.split(',').map(Number)), out = []; c.forEach(([x, y], i) => { const [a, b] = c[(i + 1) % c.length]; while (x !== a || y !== b) { out.push({ x, y }); x += Math.sign(a - x); y += Math.sign(b - y); } }); return out; }
const LOOPS = Object.fromEntries(SNEAK.guards.map((g) => [g.id, loopOf(g)]));
function sees(gx, gy, x, y) { const n = Math.max(Math.abs(x - gx), Math.abs(y - gy)); for (let i = 1; i < n; i++) if (!clear(Math.round(gx + (x - gx) * i / n), Math.round(gy + (y - gy) * i / n))) return false; return walk(x, y); }
const CONES = {};
export function cone(g) { return (CONES[`${g.x},${g.y},${g.dx},${g.dy}`] ??= lit(g)); }
function lit(g) { const out = [{ x: g.x, y: g.y }]; for (let f = 1; f <= SNEAK.range; f++) for (let l = -(f >> 1); l <= f >> 1; l++) { const x = g.x + g.dx * f - g.dy * l, y = g.y + g.dy * f + g.dx * l; if (at(x, y) !== undefined && sees(g.x, g.y, x, y)) out.push({ x, y }); } return out; }
export function guardAt(g, i) { const L = LOOPS[g.id], n = L.length, k = ((i % n) + n) % n, a = L[k], b = L[(((k + g.way) % n) + n) % n]; return { id: g.id, way: g.way, i: k, x: a.x, y: a.y, dx: Math.sign(b.x - a.x), dy: Math.sign(b.y - a.y) }; }
export const step = (g) => guardAt(g, g.i + g.way);
export const routeOf = (id) => LOOPS[id];
export function begin(locks, r) {
  let s; do {
    s = { me: { ...START }, turn: 0, copied: 0, seen: 0, grace: 0, over: null, trail: [{ ...START }], plan: !!locks.plan, rota: !!locks.rota,
      guards: SNEAK.guards.filter((g) => !(g.rota && locks.rota)).map((g) => guardAt({ id: g.id, way: r() < .5 ? 1 : -1 }, Math.floor(r() * 99))) };
  } while (s.guards.some((g) => cone(g).some((c) => c.x === s.me.x && c.y === s.me.y)));
  s.known = Object.fromEntries(s.guards.map((g) => [g.id, new Set([g.i])]));   // where she has watched each guard walk
  return s;
}
export const watched = (s) => s.guards.flatMap(cone);
export const canGo = (s, x, y) => !s.over && Math.abs(x - s.me.x) + Math.abs(y - s.me.y) <= 1 && walk(x, y) && !(at(x, y) === 'X' && s.copied < SNEAK.copy);
export function act(s, x, y) {
  if (!canGo(s, x, y)) return null; const ev = { seenBy: null, copied: false, swap: false }, was = { ...s.me };
  s.me = { x, y }; s.trail.push({ x, y }); s.turn++;
  if (at(x, y) === 'O' && s.copied < SNEAK.copy && x === was.x && y === was.y) { s.copied++; ev.copied = true; }
  const before = s.guards; s.guards = before.map((g) => (g.hold ? { ...g, hold: 0 } : step(g))); for (const g of s.guards) s.known[g.id].add(g.i);
  if (at(x, y) === 'X') { s.over = 'out'; return ev; }
  if (s.grace) s.grace--; else {
    const i = s.guards.findIndex((g, k) => cone(g).some((c) => c.x === x && c.y === y) || (g.x === was.x && g.y === was.y && before[k].x === x && before[k].y === y));
    if (i >= 0) { s.seen++; s.grace = 2; s.guards[i] = { ...s.guards[i], hold: 1 }; ev.seenBy = s.guards[i].id; if (s.seen >= SNEAK.strikes) s.over = 'thrown'; }
  }
  if (!s.over && s.turn >= SNEAK.moves) s.over = 'late'; return ev;
}
export const result = (s) => ({ ok: s.over === 'out', how: s.over, seen: s.seen, turns: s.turn, copied: s.copied >= SNEAK.copy, guards: s.guards.length });
// The shortest unseen way from here, if the guards' routes are known. `look` limits how many turns ahead the guards are known (scripted players without the floor plan).
export function solve(s, look = 99, straight = false) {
  const ahead = [s.guards]; const guess = (g) => { if (!straight || s.known[g.id].has(g.i + g.way < 0 ? LOOPS[g.id].length - 1 : (g.i + g.way) % LOOPS[g.id].length)) return g.hold ? { ...g, hold: 0 } : step(g); const x = g.x + g.dx, y = g.y + g.dy; return walk(x, y) ? { ...g, x, y } : g; };
  const deep = SNEAK.moves - s.turn; for (let i = 1; i <= deep; i++) ahead.push(ahead[i - 1].map(guess));
  const danger = ahead.map((gs, i) => { const d = new Uint8Array(W * H); if (i <= look) for (const g of gs) for (const c of cone(g)) d[c.x + c.y * W] = 1; return d; });
  const key = (x, y, c, t) => ((t * 4 + c) * H + y) * W + x, seen = new Uint8Array((deep + 2) * 4 * W * H), q = [{ x: s.me.x, y: s.me.y, c: s.copied, t: 0, p: null }];
  for (let h = 0; h < q.length; h++) {
    const n = q[h]; if (at(n.x, n.y) === 'X' && n.t) { let a = n; while (a.p?.p) a = a.p; const path = []; for (let b = n; b.p; b = b.p) path.unshift({ x: b.x, y: b.y }); return { x: a.x, y: a.y, turns: n.t, path }; }
    if (n.t >= deep) continue;
    for (const [dx, dy] of [[1, 0], [0, 1], [-1, 0], [0, -1], [0, 0]]) {
      const x = n.x + dx, y = n.y + dy; if (!walk(x, y) || (at(x, y) === 'X' && n.c < SNEAK.copy)) continue; const t = n.t + 1, c = Math.min(SNEAK.copy, n.c + (!dx && !dy && at(x, y) === 'O' ? 1 : 0));
      const k = key(x, y, c, t); if (seen[k]) continue; const safe = at(x, y) === 'X' || t <= s.grace || (!danger[t][x + y * W] && !(t <= look && ahead[t].some((g, i) => g.x === n.x && g.y === n.y && ahead[t - 1][i].x === x && ahead[t - 1][i].y === y))); if (!safe) continue; seen[k] = 1; q.push({ x, y, c, t, p: n });
    }
  } return null;
}
