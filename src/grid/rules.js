// The grid fight's rules, no picture in them. Every function changes the state and, when S.rec is on, notes what happened in S.ev for the picture to play back.
export const key = (x, y) => y * 64 + x;
export const mulberry = (a) => () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
export const cell = (D, x, y) => D.board[y]?.[x] ?? ' ';
export const walk = (D, x, y) => cell(D, x, y) === '.';
export const near = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
export const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
export const alive = (S, side) => S.units.filter((u) => u.hp > 0 && (!side || u.side === side));
export const unit = (S, uid) => S.units.find((u) => u.uid === uid);
export const at = (S, x, y) => S.units.find((u) => u.hp > 0 && u.x === x && u.y === y);

function make(D, S, kind, x, y, init) {
  const K = D.kinds[kind]; const u = { uid: S.next++, kind, side: K.side, x, y, fx: 0, fy: K.side === 'hero' ? -1 : 1, hp: K.hp, max: K.hp, init, cover: false, counter: !!K.counter, held: false, fresh: false, quarry: 0 };
  S.units.push(u); return u;
}
export function create(D, seed = 1, rec = false) {
  const r = mulberry(seed * 7919 + 13), S = { rnd: r, rec, ev: [], clock: 0, units: [], marks: [], next: 1, actor: 0, ap: 0, over: null, turns: { hero: 0, foe: 0 }, stats: { bursts: 0, interrupts: 0, falls: 0, fallHits: 0, pushes: 0, back: 0, side: 0, hits: 0 }, quarry: 0 };
  for (const [k, x, y] of D.heroes) make(D, S, k, x, y, D.kinds[k].start);
  for (const [k, x, y, i] of D.foes) make(D, S, k, x, y, i + Math.floor(r() * 4));
  D.waves.forEach((w, i) => S.marks.push({ id: 'w' + i, kind: 'tide', init: w.at, foes: w.foes, shown: w.at <= D.ahead }));
  return S;
}
// Copies for thinking ahead: no randomness (average results), no record.
export const clone = (S) => ({ ...S, rnd: null, rec: false, ev: [], units: S.units.map((u) => ({ ...u })), marks: S.marks.map((m) => ({ ...m })), turns: { ...S.turns }, stats: { ...S.stats } });
export const snap = (S) => ({ clock: S.clock, actor: S.actor, ap: S.ap, units: S.units.map((u) => ({ uid: u.uid, x: u.x, y: u.y, fx: u.fx, fy: u.fy, hp: u.hp, init: u.init, cover: u.cover, counter: u.counter })), marks: S.marks.filter((m) => m.shown !== false).map((m) => ({ id: m.id, kind: m.kind, init: m.init, tiles: m.tiles, by: m.by, foes: m.foes })) });
const note = (S, t, o) => { if (S.rec) S.ev.push({ t, ...o, snap: snap(S) }); };

// ---- ground ----
export function reach(D, S, u, budget, step = D.step, diag = D.diag) { // cheapest way to every tile within budget; friends can be walked through, not stopped on
  const best = new Map([[key(u.x, u.y), { x: u.x, y: u.y, c: 0, from: null }]]), open = [best.get(key(u.x, u.y))], block = new Map(); for (const v of S.units) if (v.hp > 0 && v !== u) block.set(key(v.x, v.y), v.side);
  while (open.length) {
    let bi = 0; for (let i = 1; i < open.length; i++) if (open[i].c < open[bi].c) bi = i; const n = open.splice(bi, 1)[0]; if (n.done) continue; n.done = true;
    for (const [dx, dy] of DIRS) { const x = n.x + dx, y = n.y + dy; if (!walk(D, x, y)) continue; const b = block.get(key(x, y)); if (b && b !== u.side) continue; if (dx && dy && !(walk(D, n.x + dx, n.y) && walk(D, n.x, n.y + dy))) continue; const c = n.c + (dx && dy ? diag : step); if (c > budget + 1e-6) continue; const k = key(x, y), o = best.get(k); if (!o || c < o.c - 1e-6) { const m = { x, y, c, from: n }; best.set(k, m); open.push(m); } }
  }
  const out = new Map(); for (const [k, n] of best) if (n.c > 0 && !block.has(k)) out.set(k, n); return out;
}
export const pathTo = (n) => { const p = []; for (; n; n = n.from) p.unshift([n.x, n.y]); return p; };
export function sight(D, a, b) { // a straight line between tile centres, stopped by stone
  const n = Math.ceil(dist(a, b) * 6); for (let i = 1; i < n; i++) { const x = Math.round(a.x + ((b.x - a.x) * i) / n), y = Math.round(a.y + ((b.y - a.y) * i) / n); if (cell(D, x, y) === '#') return false; } return true;
}
export function arc(D, from, to) { // which side of `to` a blow from `from` lands on
  const dx = from.x - to.x, dy = from.y - to.y, d = Math.hypot(dx, dy) * Math.hypot(to.fx, to.fy) || 1, a = (Math.acos(Math.max(-1, Math.min(1, (dx * to.fx + dy * to.fy) / d))) * 180) / Math.PI; return a >= D.arc.back ? 'back' : a >= D.arc.side ? 'side' : 'front';
}
const turnTo = (u, x, y) => { const dx = x - u.x, dy = y - u.y; if (!dx && !dy) return; const a = Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) * (Math.PI / 4); u.fx = Math.round(Math.cos(a)); u.fy = Math.round(Math.sin(a)); };
export const ahead = (u, n = 2) => Array.from({ length: n }, (_, i) => [u.x + u.fx * (i + 1), u.y + u.fy * (i + 1)]);

// ---- blows ----
export function forecast(D, by, to, sk, pos = by) { // what one use would do: per hit, how many, how likely
  const K = D.kinds[by.kind], T = D.kinds[to.kind], a = arc(D, pos, to), x = a === 'back' ? D.arc.backX : a === 'side' ? D.arc.sideX : 1, raw = (sk.base + (sk.k ?? 0) * K.dmg) * x, dodge = sk.always ? 0 : (T.dodge * (a === 'back' ? D.arc.backDodge : a === 'side' ? D.arc.sideDodge : 1)) / 100;
  return { arc: a, each: Math.max(D.minHit, Math.round(raw - T.arm)), crit: Math.max(D.minHit, Math.round(raw * K.critX - T.arm)), pc: K.crit / 100, dodge, n: sk.n ?? 1 };
}
function hurt(D, S, by, to, sk, why) {
  const f = forecast(D, by, to, sk), hits = []; let sum = 0;
  for (let i = 0; i < f.n && to.hp > 0; i++) {
    let v, miss = false, crit = false; if (S.rnd) { miss = S.rnd() < f.dodge; crit = !miss && S.rnd() < f.pc; v = miss ? 0 : crit ? f.crit : f.each; } else v = (1 - f.dodge) * (f.each * (1 - f.pc) + f.crit * f.pc);
    to.hp = Math.max(0, to.hp - v); if (to.hp < 0.5) to.hp = 0; sum += v; hits.push({ v: Math.round(v), miss, crit, hp: to.hp });
  }
  S.stats.hits++; if (f.arc !== 'front') S.stats[f.arc]++; note(S, 'blow', { by: by.uid, to: to.uid, skill: why, arc: f.arc, hits, sum: Math.round(sum), dead: to.hp <= 0 });
  if (to.hp <= 0) { S.marks = S.marks.filter((m) => m.by !== to.uid); note(S, 'down', { uid: to.uid, by: by.uid }); check(S); }
  return sum;
}
function push(D, S, u, n) { const K = D.kinds[u.kind]; if (u.hp <= 0) return; if (K.steady) { note(S, 'steady', { uid: u.uid }); return; } const was = u.init; u.init = Math.min(D.line.max, u.init + n); for (const m of S.marks) if (m.by === u.uid) m.init += n; S.stats.pushes++; note(S, 'push', { uid: u.uid, from: was, to: u.init, wind: S.marks.some((m) => m.by === u.uid) }); }
function check(S) { if (S.over) return; if (!S.units.some((u) => u.side === 'hero' && u.hp > 0)) S.over = 'lose'; else if (!S.units.some((u) => u.side === 'foe' && u.hp > 0) && !S.marks.some((m) => m.kind === 'tide')) S.over = 'win'; if (S.over) note(S, 'over', { over: S.over }); }
// A set covering shot stops the first enemy attack on somebody else in reach, and answers it.
function interrupted(D, S, foe, victims) {
  const sk = D.skills.cover, c = S.units.find((u) => u.hp > 0 && u.cover && victims.some((v) => v !== u) && dist(u, foe) <= sk.reach + 1e-6); if (!c) return false;
  c.cover = false; S.stats.interrupts++; turnTo(c, foe.x, foe.y); note(S, 'interrupt', { by: c.uid, foe: foe.uid, saved: victims.find((v) => v !== c).uid }); hurt(D, S, c, foe, sk, 'cover'); return true;
}

// ---- time ----
export function advance(D, S) { // move time on until somebody acts; markers land on the way
  while (!S.over && !S.actor) {
    if (!alive(S, 'foe').length) for (const m of S.marks) if (m.kind === 'tide') { m.init = Math.min(m.init, 15); break; }
    let nx = null, bp = 9; const see = (o, p) => { if (!nx || o.init < nx.init - 1e-9 || (Math.abs(o.init - nx.init) < 1e-9 && p < bp)) { nx = o; bp = p; } };
    for (const m of S.marks) see(m, 0); for (const u of S.units) if (u.hp > 0) see(u, u.side === 'hero' ? 1 : 2);
    const dt = Math.max(0, nx.init); S.clock += dt; for (const m of S.marks) m.init -= dt; for (const u of S.units) if (u.hp > 0) u.init = Math.max(0, u.init - dt);
    for (const m of S.marks) if (m.kind === 'tide' && !m.shown && m.init <= D.ahead) { m.shown = true; note(S, 'warn', { id: m.id, foes: m.foes }); }
    if (nx.kind === 'tide' || nx.kind === 'fall' || nx.kind === 'wind') { S.marks = S.marks.filter((m) => m !== nx); land(D, S, nx); check(S); continue; }
    S.actor = nx.uid; nx.held = false; nx.counter = !!D.kinds[nx.kind].counter; const lapse = nx.cover; nx.cover = false; S.turns[nx.side]++; if (nx.side === 'hero') S.ap = D.ap; note(S, 'turn', { uid: nx.uid, lapse });
  }
  return unit(S, S.actor);
}
function land(D, S, m) {
  if (m.kind === 'tide') { m.foes.forEach(([k, x, y], i) => { let p = [x, y]; if (at(S, x, y)) { const r = [...reach(D, S, { x, y, side: 'none' }, 60).values()].sort((a, b) => a.c - b.c)[0]; if (r) p = [r.x, r.y]; } const u = make(D, S, k, p[0], p[1], D.arriveInit[i % D.arriveInit.length]); u.fresh = true; turnTo(u, 5, 6); note(S, 'arrive', { uid: u.uid, kind: k, x: p[0], y: p[1] }); }); return; }
  const by = unit(S, m.by); if (!by || by.hp <= 0) return; const foes = m.tiles.map(([x, y]) => at(S, x, y)).filter((v) => v && v.side !== by.side); note(S, 'land', { kind: m.kind, by: by.uid, tiles: m.tiles, n: foes.length });
  if (m.kind === 'wind') { if (foes.length && interrupted(D, S, by, foes)) return; for (const v of foes) { hurt(D, S, by, v, D.kinds[by.kind].wind, 'wind'); if (v.hp > 0) push(D, S, v, D.kinds[by.kind].wind.push); } } else { if (foes.length) S.stats.fallHits += foes.length; for (const v of foes) hurt(D, S, by, v, D.skills.fall, 'fall'); }
}

// ---- a fighter's turn ----
export const landing = (D, ap) => (ap >= D.line.half ? D.line.half : D.line.burst);
export function targets(D, S, u, id, pos = u) { const sk = D.skills[id]; if (sk.kind !== 'instant') return []; return S.units.filter((v) => v.hp > 0 && v.side !== u.side && (sk.reach === 1 ? near(pos, v) === 1 : dist(pos, v) <= sk.reach + 1e-6 && (!sk.sight || sight(D, pos, v)))); }
export const usable = (D, S, u, id) => { const sk = D.skills[id]; return sk.kind === 'interruption' ? !u.cover && u.hp > Math.round(u.max * sk.hp) : S.ap >= sk.ap; };
export function move(D, S, x, y) {
  const u = unit(S, S.actor), n = reach(D, S, u, S.ap).get(key(x, y)); if (!n) return false; const p = pathTo(n), q = p.at(-2); S.ap -= n.c; u.x = x; u.y = y; turnTo(u, x + (x - q[0]), y + (y - q[1])); note(S, 'move', { uid: u.uid, path: p, cost: n.c }); return true;
}
export function use(D, S, id, aim) { // aim: a target's uid, or for the delayed strike a direction [dx, dy]
  const u = unit(S, S.actor), sk = D.skills[id]; if (!u || u.side !== 'hero' || !D.kinds[u.kind].skills.includes(id) || !usable(D, S, u, id)) return false;
  if (sk.kind === 'interruption') { u.hp -= Math.round(u.max * sk.hp); u.cover = true; note(S, 'cover', { uid: u.uid, cost: Math.round(u.max * sk.hp) }); return true; }
  if (sk.kind === 'delayed') { S.ap -= sk.ap; u.fx = aim[0]; u.fy = aim[1]; const tiles = ahead(u, sk.tiles).filter(([x, y]) => walk(D, x, y)); S.marks.push({ id: 'f' + u.uid + '-' + S.turns.hero, kind: 'fall', init: sk.after, by: u.uid, tiles }); S.stats.falls++; note(S, 'windup', { uid: u.uid, kind: 'fall', tiles }); end(D, S); return true; }
  const v = unit(S, aim); if (!v || !targets(D, S, u, id).includes(v)) return false; S.ap -= sk.ap; turnTo(u, v.x, v.y); strike(D, S, u, v, sk, id); return true;
}
// She may turn on the spot whenever it is her turn, for free: where her back points is part of ending a turn.
export function face(D, S, x, y) { const u = unit(S, S.actor); if (!u || u.side !== 'hero' || (x === u.x && y === u.y)) return false; turnTo(u, x, y); note(S, 'face', { uid: u.uid }); return true; }
// Who an enemy would hit if it acted this moment, played out in a copy.
export function wouldHit(D, S0, uid) { const S = clone(S0); S.rec = true; S.actor = uid; foeTurn(D, S); return S.ev.find((e) => e.t === 'swing')?.to ?? 0; }
function strike(D, S, u, v, sk, id) {
  hurt(D, S, u, v, sk, id); if (S.over || v.hp <= 0) return; if (sk.push) push(D, S, v, sk.push);
  const front = arc(D, u, v) === 'front'; if (id === 'ram' || (sk.turns && !v.held)) { if (!front) { turnTo(v, u.x, u.y); note(S, 'face', { uid: v.uid }); } v.held = true; } else if (sk.holds) v.held = true;
  const K = D.kinds[v.kind]; if (K.counter && v.counter && near(u, v) === 1 && front && u.hp > 0) { v.counter = false; note(S, 'counter', { uid: v.uid, to: u.uid }); hurt(D, S, v, u, K.counter, 'counter'); }
}
export function end(D, S) { const u = unit(S, S.actor); if (!u) return; const to = landing(D, S.ap); if (u.hp > 0) u.init = to; if (to > D.line.half) S.stats.bursts++; S.actor = 0; note(S, 'end', { uid: u.uid, to, left: S.ap }); S.ap = 0; }

// ---- an enemy's turn: two actions, at most one of them a move ----
function wayTo(D, S, u, v, budget) { // closest it can get to a tile beside v; behind it if there is a choice
  const all = reach(D, S, u, 99, 1, 1.5), K = D.kinds[u.kind]; let best = null; for (const [dx, dy] of DIRS.slice(0, 4)) { const n = all.get(key(v.x + dx, v.y + dy)); if (!n) continue; const a = arc(D, n, v), w = n.c - (K.ai === 'pack' ? (a === 'back' ? 1.6 : a === 'side' ? 0.8 : 0) : 0); if (!best || w < best.w) best = { n, w }; }
  let n = best?.n; if (!n) { let bd = near(u, v); for (const m of all.values()) if (m.c <= budget && near(m, v) < bd) { bd = near(m, v); n = m; } return n ?? null; }
  const free = (m) => !S.units.some((w) => w.hp > 0 && w !== u && w.x === m.x && w.y === m.y); while (n && (n.c > budget + 1e-6 || !free(n))) n = n.from; return n && n.c > 0 ? n : null;
}
export function quarryOf(D, S, u) {
  const hs = alive(S, 'hero'); if (!hs.length) return null;
  if (D.kinds[u.kind].ai === 'pack') { let q = unit(S, S.quarry); if (!q || q.hp <= 0) { q = hs.reduce((a, b) => (dist(u, b) > dist(u, a) + 1e-9 ? b : a)); S.quarry = q.uid; note(S, 'quarry', { uid: u.uid, to: q.uid }); } return q; }
  const all = reach(D, S, { ...u, side: 'hero' }, 99, 1, 1.5), far = (v) => (near(u, v) === 1 ? 0 : Math.min(...DIRS.slice(0, 4).map(([dx, dy]) => all.get(key(v.x + dx, v.y + dy))?.c ?? 60 + dist(u, v)))); return hs.map((v) => [far(v), v.hp, v]).sort((a, b) => a[0] - b[0] || a[1] - b[1])[0][2];
}
export const threat = (D, S, u) => { const K = D.kinds[u.kind], go = [...reach(D, S, u, K.move, 1, 1.5).values()], hit = new Set(); for (const n of [{ x: u.x, y: u.y }, ...go]) for (const [dx, dy] of DIRS.slice(0, 4)) if (walk(D, n.x + dx, n.y + dy)) hit.add(key(n.x + dx, n.y + dy)); return { go, hit }; };
export function foeTurn(D, S) {
  const u = unit(S, S.actor), K = D.kinds[u.kind]; let acts = 2, moved = false, swung = 0; const beside = () => alive(S, 'hero').filter((v) => near(u, v) === 1), fresh = u.fresh; u.fresh = false; const pinned = fresh && beside().length > 0;
  while (acts > 0 && u.hp > 0 && !S.over) {
    const q = quarryOf(D, S, u); if (!q) break; let v = near(u, q) === 1 ? q : null; const go = !v && !moved ? wayTo(D, S, u, q, K.move) : null; if (!v && (moved || !go)) v = beside()[0] ?? null; // cannot get to the quarry: whoever is in reach will do
    if (v && fresh && !pinned) break;
    if (v) {
      acts--; turnTo(u, v.x, v.y);
      if (K.wind && swung) { const side = [-u.fy, u.fx], tiles = [[u.x + u.fx, u.y + u.fy], [u.x + u.fx + side[0], u.y + u.fy + side[1]], [u.x + u.fx - side[0], u.y + u.fy - side[1]]].filter(([x, y]) => walk(D, x, y)); S.marks.push({ id: 'd' + u.uid + '-' + S.turns.foe, kind: 'wind', init: K.wind.after, by: u.uid, tiles }); note(S, 'windup', { uid: u.uid, kind: 'wind', tiles }); break; }
      swung++; note(S, 'swing', { uid: u.uid, to: v.uid }); if (!interrupted(D, S, u, [v])) hurt(D, S, u, v, K.hit, 'claw');
    } else if (go) { acts--; moved = true; const p = pathTo(go), b = p.at(-2); u.x = go.x; u.y = go.y; turnTo(u, go.x + (go.x - b[0]), go.y + (go.y - b[1])); note(S, 'move', { uid: u.uid, path: p }); if (near(u, q) === 1) turnTo(u, q.x, q.y); } else break;
  }
  if (S.actor === u.uid) { u.init = u.hp > 0 ? K.back : 0; S.actor = 0; note(S, 'end', { uid: u.uid, to: K.back }); }
}
