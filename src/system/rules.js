// The rules of the map, with no picture in them. One state object; every change goes through a function here. Side 0 is the player, side 1 the Vanth.
import { GAME as G, WORLDS, TEASERS, SIGNALS, HOMEWORLD, JOBS, MAP, SPOTS, byId } from './data.js';
import { simulate, number, feedOf, hullOf } from './fight.js';

export function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const firstBuilding = (id) => ({ k: byId[id].family === 'gold' ? 'econ' : 'army', paid: 0 });
const landed = (id) => ({ id, b: [firstBuilding(id), byId[id].fx.built ? { ...firstBuilding(id) } : null, null], dark: 0 });

export function newGame({ seed = 1, taste } = {}) {
  const r = rng(seed * 7919 + 13), mix = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // The great worlds lie in the rich middle, always in twin places, so both sides have one of each as near as the other has. One pair of rares lies there too, the other a little nearer the homes.
  const worlds = [], put = (w, [x, y]) => worlds.push({ id: w.id, x, y, seen: [false, false], taken: -1 }), pairs = (l) => mix(Array.from({ length: l.length / 2 }, (_, i) => [l[2 * i], l[2 * i + 1]])), rich = pairs(SPOTS.rich), out = pairs(SPOTS.out).sort((a, b) => far(b[0]) - far(a[0])), of = (k) => mix(WORLDS.filter((w) => w.rarity === k));
  const used = [...rich.splice(0, 2), out.splice(Math.floor(r() * 3), 1)[0]].flat(); [...of('legendary'), ...of('rare')].forEach((w, i) => put(w, used[i]));
  // Every home has a weapon, something that protects, and an income among its nearest signals, so nobody starts without a choice.
  const rest = [...rich.flat(), ...out.flat()].sort((a, b) => near(b) - near(a)), common = of('common'), close = rest.splice(-6), sides = [0, 1].map((i) => mix(close.filter((s) => (s[0] < 60 ? 0 : 1) === i)));
  for (const s of sides) for (const [k, fams] of [['red'], ['blue', 'green'], ['gold']].entries()) { const at = common.findIndex((w) => fams.includes(w.family)); put(common.splice(at, 1)[0], s[k]); }
  mix(rest).forEach((s, i) => put(common[i], s));
  const lines = Object.fromEntries(Object.entries(TEASERS).map(([k, v]) => [k, mix(v)])); for (const w of worlds) w.tease = lines[byId[w.id].signal].pop() ?? SIGNALS[byId[w.id].signal].hint;
  const side = (i) => { const [x, y] = MAP.homes[i]; return { supply: G.start, score: 0, x, y, home: { x, y }, at: null, to: null, list: [landed(HOMEWORLD[i])], probes: Array.from({ length: G.probes }, (_, n) => ({ n, x, y: y + (n ? 5 : -5), to: null, at: null })), room: 0, wins: 0, caught: 0, spoils: 0 }; };
  return { seed, turn: 1, over: false, worlds, sides: [side(0), side(1)], truce: 0, taste: taste ?? ['heat', 'cold', 'water', 'light'][Math.floor(r() * 4)], plan: null, events: [], report: null };
}
const near = ([x, y]) => Math.min(...MAP.homes.map(([a, b]) => Math.hypot(x - a, y - b))), far = near;
export const world = (S, id) => S.worlds.find((w) => w.id === id);
export const fx = (S, i, k) => S.sides[i].list.filter((p) => !p.dark).map((p) => byId[p.id].fx[k]).filter(Boolean);
export const room = (S, i) => G.room[G.marks.filter((m) => S.sides[i].score >= m).length];
export const nextMark = (S, i) => G.marks.find((m) => S.sides[i].score < m);

// ---- What a side earns
export const up = (p) => p.b.filter((b) => b && !b.ruin).length;
export function earns(list, ring) { // one planet's part of a turn, on its ring
  const p = list[ring], w = byId[p.id], out = { s: 0, p: 0 }; if (p.dark) return out; const n = number(p, ring, feedOf(list)) * G.laps[ring]; if (w.job === 'supply') out.s += n; if (w.job === 'prosper') out.p += n;
  for (const b of p.b) if (b && !b.ruin) { out.p += G.pride; if (b.k === 'econ' && w.family !== 'gold') out.s += G.econ.flat; } return out;
}
export function income(S, i, list = S.sides[i].list) { return list.reduce((t, _, r) => { const e = earns(list, r); return { s: t.s + e.s, p: t.p + e.p }; }, { s: G.star, p: 0 }); }
// What a system does in one turn of laps, by family: how it is sized up.
// foes: how many lit planets the other side has, so a job that hits everyone counts once for each of them.
export const litOf = (list) => list.filter((p) => !p.dark).length;
export function totals(list, foes = 1) { const t = { red: 0, blue: 0, green: 0, gold: 0 }, feed = feedOf(list); list.forEach((p, r) => { if (p.dark) return; const w = byId[p.id]; t[w.family] += number(p, r, feed) * G.laps[r] * (w.job === 'pulse' ? foes : 1); for (const b of p.b) if (b?.k === 'econ' && !b.ruin && w.family !== 'gold') t.gold += G.econ.flat; }); return t; }

// ---- Orders. Nothing moves until the turn ends.
export const speed = (S, i) => G.speed * Math.max(1, ...fx(S, i, 'speed')), probeSpeed = (S, i) => G.probe * Math.max(1, ...fx(S, i, 'speed'));
export const turnsTo = (from, to, v) => { const d = dist(from, to); return d < .01 ? 0 : Math.max(1, Math.ceil((d - G.near) / v - 1e-6)); };
export function sendProbe(S, i, n, id) { const p = S.sides[i].probes[n], w = world(S, id); if (S.over || !w || w.taken >= 0 || p.at === id) return false; p.to = id; return true; }
// to: a world's id, 'foe' to attack, a place { x, y }, or null to stay.
export function sendSystem(S, i, to) { if (S.over) return false; if (typeof to === 'string' && to !== 'foe' && (!world(S, to) || world(S, to).taken >= 0)) return false; S.sides[i].to = to; return true; }
export const goal = (S, i, to = S.sides[i].to) => (to === null ? null : to === 'foe' ? S.sides[1 - i] : typeof to === 'string' ? world(S, to) : to);

export const canSurvey = (S, i, id) => { const w = world(S, id), me = S.sides[i]; return !S.over && w && w.taken < 0 && !w.seen[i] && (me.at === id || me.probes.some((p) => p.at === id)); };
export function survey(S, i, id) { if (!canSurvey(S, i, id)) return false; world(S, id).seen[i] = true; S.events.push({ t: S.turn, i, k: 'survey', id }); return true; }

export const price = (id) => byId[id].cost;
export const full = (S, i) => S.sides[i].list.length >= room(S, i);
export const spent = (p) => p.b.reduce((n, b) => n + (b ? b.paid : 0), 0), refund = (p) => Math.floor(spent(p) * G.refund);
// Two things make a world wait for a turn: you left it behind this very turn, or both systems arrived together, and then the player chooses first.
export const hold = (S, i, id) => { const w = world(S, id); return (w?.leftBy === i && w.leftAt === S.turn) || (i === 1 && S.tie?.id === id && S.tie.turn === S.turn); };
export function canCapture(S, i, id, drop) { const w = world(S, id), me = S.sides[i]; if (S.over || !w || w.taken >= 0 || !w.seen[i] || me.at !== id || hold(S, i, id)) return false; const out = me.list.find((p) => p.id === drop); if (full(S, i) && !out) return false; return me.supply + (full(S, i) ? refund(out) : 0) >= price(id); }
export function capture(S, i, id, drop) {
  if (!canCapture(S, i, id, drop)) return false; const w = world(S, id), me = S.sides[i], f = byId[id].fx, was = full(S, i); w.taken = i; me.at = null;
  if (was) release(S, i, drop, { x: w.x, y: w.y }); // What a world gives at once, it gives once a game.
  me.supply += (w.given ? 0 : f.s ?? 0) - price(id); me.score += w.given ? 0 : f.p ?? 0; w.given = true; me.list.push(landed(id)); me.caught++; S.events.push({ t: S.turn, i, k: 'capture', id, drop: was ? drop : null }); return true;
}
// A released world stays behind where you stand, stripped of its buildings, and anyone may take it.
export function release(S, i, id, at = S.sides[i]) { const me = S.sides[i], k = me.list.findIndex((p) => p.id === id); if (k < 0 || me.list.length < 2) return false; me.supply += refund(me.list[k]); me.list.splice(k, 1); let w = world(S, id); if (!w) S.worlds.push(w = { id, tease: '' }); Object.assign(w, { x: at.x, y: at.y, taken: -1, seen: [true, true], left: true, given: true, leftBy: i, leftAt: S.turn }); me.at = id; return true; }

export function buildPrice(p, slot) { const b = p.b[slot]; return b?.ruin ? Math.ceil(G.build[slot] * G.mend) || 5 : b ? null : G.build[slot]; }
export const openSlot = (p) => p.b.findIndex((b) => !b || b.ruin);
export const canBuild = (S, i, id, slot = openSlot(S.sides[i].list.find((p) => p.id === id))) => { const p = S.sides[i].list.find((x) => x.id === id); return !S.over && slot >= 0 && !p.dark && (!p.b[slot] || !!p.b[slot].ruin) && S.sides[i].supply >= buildPrice(p, slot); };
export function build(S, i, id, k) { const p = S.sides[i].list.find((x) => x.id === id), slot = p ? openSlot(p) : -1; if (!p || !canBuild(S, i, id, slot)) return false; const c = buildPrice(p, slot); S.sides[i].supply -= c; p.b[slot] = { k, paid: c }; S.events.push({ t: S.turn, i, k: 'build', id, what: k }); return true; }
export function arrange(S, i, order) { const me = S.sides[i]; if (S.over || [...order].sort().join() !== me.list.map((p) => p.id).sort().join()) return false; me.list = order.map((id) => me.list.find((p) => p.id === id)); return true; }

// ---- The end of a turn: everything flies, systems that meet fight, then both sides earn. S.report keeps what happened, for the page to show.
export function endTurn(S) {
  if (S.over) return null; const T = S.sides, copy = () => T.map((s) => ({ x: s.x, y: s.y, probes: s.probes.map(({ x, y }) => ({ x, y })) })), rep = { turn: S.turn, from: copy(), meet: null, fight: null, home: null }, STEPS = 24, leg = T.map((s, i) => speed(S, i) / STEPS); let fought = false; const start = T.map((s) => s.at);
  const step = (i, k) => { const s = T[i], g = goal(S, i); if (!g) return; const d = dist(s, g); if (d < 1e-6) return; s.at = null; if (d <= leg[i] + 1e-9 || (k === STEPS - 1 && s.to !== 'foe' && d <= leg[i] + G.near)) { s.x = g.x; s.y = g.y; } else { s.x += (g.x - s.x) / d * leg[i]; s.y += (g.y - s.y) / d * leg[i]; } };
  for (let k = 0; k < STEPS; k++) {
    step(0, k); step(1, k); if (fought || S.truce > 0 || dist(T[0], T[1]) > G.reach) continue; fought = true;
    rep.meet = { x: (T[0].x + T[1].x) / 2, y: (T[0].y + T[1].y) / 2, at: T.map(({ x, y }) => ({ x, y })) }; rep.order = T.map((s) => s.list.map((p) => ({ ...p, b: p.b.map((b) => b && { ...b }) }))); const f = rep.fight = simulate(T[0], T[1]), won = f.winner, lost = 1 - won; S.truce = G.truce + 1;
    rep.fell = [0, 0]; rep.went = [[], []];
    f.planets.forEach((q) => { const p = T[q.side].list.find((x) => x.id === q.id); if (q.sat) return; let n = q.standing; p.b.forEach((b, s) => { if (!b || b.ruin) return; if (n > 0) n--; else { b.ruin = true; rep.fell[q.side]++; } }); if (q.dark) { p.dark = G.relight + 1 - (byId[q.id].fx.quick ?? 0); rep.went[q.side].push(q.id); } });
    // Spoils, once anything was knocked out: a share for winning, and more for every building knocked out. Income planets earned for their own side while they fought.
    const loot = rep.spoils = !rep.fell[lost] ? 0 : Math.round((G.spoils.win + G.spoils.each * rep.fell[lost]) * Math.max(1, ...fx(S, won, 'loot'))); T[won].supply += loot; T[won].spoils += loot; T[won].wins++; f.won.forEach((g, i) => { T[i].supply += g.s; T[i].score += g.p; });
    const s = T[lost], h = Math.hypot(s.home.x - s.x, s.home.y - s.y), d = Math.min(h, G.fallBack); if (h > .01) { s.x += (s.home.x - s.x) / h * d; s.y += (s.home.y - s.y) / h * d; } s.to = null; s.at = null; if (T[won].to === 'foe') T[won].to = null; leg[lost] = 0; s.lostAt = S.turn; S.events.push({ t: S.turn, i: won, k: 'win', spoils: loot }); rep.back = { x: s.x, y: s.y };
  }
  T.forEach((s, i) => { const v = probeSpeed(S, i); if (typeof s.to === 'string' && s.to !== 'foe' && dist(s, world(S, s.to)) < .01) { s.at = s.to; s.to = null; } else if (s.to && typeof s.to === 'object' && dist(s, s.to) < .01) s.to = null; if (s.at === null && start[i] && world(S, start[i]) && dist(s, world(S, start[i])) < .01) s.at = start[i];
    // Whoever stops beside a world is there.
    if (s.at === null && s.to === null) { const w = S.worlds.find((x) => x.taken < 0 && dist(s, x) <= G.near); if (w) { s.x = w.x; s.y = w.y; s.at = w.id; } }
    for (const p of s.probes) { if (!p.to) continue; const w = world(S, p.to); if (w.taken >= 0) { p.to = null; continue; } const d = dist(p, w); p.at = null; if (d <= v + G.near + 1e-6) Object.assign(p, { x: w.x, y: w.y, at: p.to, to: null }); else { p.x += (w.x - p.x) / d * v; p.y += (w.y - p.y) / d * v; } } });
  rep.earned = T.map((s, i) => { const g = income(S, i), was = room(S, i), parts = s.list.map((_, r) => ({ id: s.list[r].id, ...earns(s.list, r) })); s.supply += g.s; s.score += g.p; return { ...g, parts, opened: room(S, i) > was }; });
  rep.relit = [[], []]; T.forEach((s, i) => { for (const p of s.list) if (p.dark && !--p.dark) { const b = p.b.find((x) => x); b.ruin = false; rep.relit[i].push(p.id); } });
  S.tie = T[0].at && T[0].at === T[1].at && start[0] !== T[0].at && start[1] !== T[1].at ? { id: T[0].at, turn: S.turn + 1 } : null;
  if (S.truce) S.truce--; rep.to = copy(); S.report = rep; if (S.turn >= G.turns) { S.over = true; T.forEach((s) => { s.ending = Math.floor(s.supply / G.ending); s.score += s.ending; }); } else S.turn++; return rep;
}
export const job = (id) => JOBS[byId[id].job];
export { simulate, number, feedOf, hullOf };
