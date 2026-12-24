// The rules, with no picture in them. One state object; every change goes through a function here. Side 0 is the player, side 1 the rival.
import { GAME as G, WORLDS, TEASERS, byId, HOMES, SPOTS } from './data.js';

export function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

export function newGame({ seed = 1, rival = true, taste } = {}) {
  const r = rng(seed * 7919 + 13), mix = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // Which world lies behind which signal changes every game. The great ones are never next to a home, and the nearest signals are always common.
  const spots = (SPOTS[WORLDS.length] ?? SPOTS[22].slice(0, WORLDS.length)).map(([x, y]) => ({ x, y })), near = (s) => Math.min(...HOMES.map(([x, y]) => dist(s, { x, y })));
  const far = mix(spots).sort((a, b) => (near(b) > 24) - (near(a) > 24)), mid = far.filter((s) => near(s) > 36), used = new Set(), worlds = [];
  const put = (w, list) => { const s = list.find((q) => !used.has(q)) ?? far.find((q) => !used.has(q)); used.add(s); worlds.push({ id: w.id, x: s.x, y: s.y, owner: -1, seen: [false, false], when: 0 }); };
  for (const k of ['legendary', 'rare', 'common']) for (const w of mix(WORLDS.filter((v) => v.rarity === k))) put(w, k === 'legendary' ? mid : far.filter((s) => k === 'common' || near(s) > 24));
  const lines = Object.fromEntries(Object.entries(TEASERS).map(([k, v]) => [k, mix(v)])); for (const w of worlds) w.tease = lines[byId[w.id].signal].pop();
  const side = (i) => ({ supply: G.start, score: 0, ships: Array.from({ length: G.ships }, (_, n) => ({ n, x: HOMES[i][0], y: HOMES[i][1], to: null, at: 'home' })), built: 0, home: { x: HOMES[i][0], y: HOMES[i][1] } });
  const kinds = ['heat', 'water', 'light', 'shadow'];
  return { seed, turn: 1, over: false, worlds, sides: rival ? [side(0), side(1)] : [side(0)], taste: rival ? taste ?? kinds[Math.floor(r() * 4)] : null, events: [], plan: null };
}
export const world = (S, id) => S.worlds.find((w) => w.id === id);
export const owned = (S, i) => S.worlds.filter((w) => w.owner === i);
export const sum = (S, i, k) => owned(S, i).reduce((a, w) => a + (byId[w.id].fx[k] ?? 0), 0);
export const has = (S, i, k) => owned(S, i).some((w) => byId[w.id].fx[k]);

// What one owned world gives side i each turn, with every bonus counted.
export function gives(S, i, w) { const f = byId[w.id].fx, mine = owned(S, i).filter((v) => v !== w).map((v) => byId[v.id].fx); let s = f.s ?? 0, p = f.p ?? 0; for (const o of mine) if (o.each) s += o.each; for (const o of mine) if (o.double) p *= o.double; return { s, p }; }
export function income(S, i) { const t = { ...G.home }; for (const w of owned(S, i)) { const g = gives(S, i, w); t.s += g.s; t.p += g.p; } const h = owned(S, i).map((w) => byId[w.id].fx.hoard).find(Boolean); if (h) t.p += Math.floor(S.sides[i].supply / h); return t; }
export const settleCost = (S, i, id) => Math.ceil((byId[id].cost + owned(S, i).length * G.costStep) * (has(S, i, 'gate') ? .5 : 1));
export const shipCost = (S, i) => G.shipCost + S.sides[i].built * G.shipStep;
export const speed = (S, i) => G.speed * owned(S, i).reduce((a, w) => a * (byId[w.id].fx.speed ?? 1), 1);
export const turnsTo = (S, i, ship, w) => { const d = dist(ship, w); return d < .01 ? 0 : has(S, i, 'gate') ? 1 : Math.ceil(d / speed(S, i) - 1e-6); };

// ---- The three actions, and building a ship
export function send(S, i, ship, id) { const w = world(S, id); if (S.over || !w || ship.at === id) return false; ship.to = id; return true; }
export const canSurvey = (S, i, id) => !S.over && !world(S, id).seen[i] && S.sides[i].ships.some((s) => s.at === id && !s.to);
export function survey(S, i, id) { if (!canSurvey(S, i, id)) return null; const w = world(S, id), bonus = sum(S, i, 'perSurvey'); w.seen[i] = true; S.sides[i].score += bonus; S.events.push({ t: S.turn, i, k: 'survey', id }); return { bonus }; }
export const canSettle = (S, i, id) => { const w = world(S, id); return !S.over && w.owner < 0 && w.seen[i] && S.sides[i].supply >= settleCost(S, i, id); };
export function settle(S, i, id) {
  if (!canSettle(S, i, id)) return null; const w = world(S, id), f = byId[id].fx, me = S.sides[i]; me.supply -= settleCost(S, i, id); w.owner = i; w.when = S.turn; me.supply += f.gs ?? 0; const gp = (f.gp ?? 0) + (f.perSurvey ?? 0) * S.worlds.filter((v) => v.seen[i]).length; me.score += gp;
  for (let k = 0; k < (f.ships ?? 0); k++) addShip(S, i, w); S.events.push({ t: S.turn, i, k: 'settle', id }); return { gs: f.gs ?? 0, gp };
}
function addShip(S, i, at) { const me = S.sides[i], s = { n: me.ships.length, x: at.x, y: at.y, to: null, at: at.id ?? 'home' }; me.ships.push(s); return s; }
export const canBuild = (S, i) => !S.over && S.sides[i].supply >= shipCost(S, i) && S.sides[i].ships.length < G.maxShips + (sum(S, i, 'ships') || 0);
export function build(S, i) { if (!canBuild(S, i)) return null; const me = S.sides[i]; me.supply -= shipCost(S, i); me.built++; S.events.push({ t: S.turn, i, k: 'ship' }); return addShip(S, i, me.home); }

// The end of a turn: the rival takes its go (act), both sides earn, every ship flies on.
export function endTurn(S, act) {
  if (S.over) return; if (S.sides[1] && act) act(S, 1);
  S.sides.forEach((me, i) => { const g = income(S, i); me.supply += g.s; me.score += g.p; });
  S.sides.forEach((me, i) => { const v = speed(S, i), gate = has(S, i, 'gate'); for (const s of me.ships) { if (!s.to) continue; const w = world(S, s.to), d = dist(s, w); s.at = null; if (gate || d <= v + 1e-6) Object.assign(s, { x: w.x, y: w.y, at: s.to, to: null }); else { s.x += (w.x - s.x) / d * v; s.y += (w.y - s.y) / d * v; } } });
  if (S.turn >= G.turns) S.over = true; else S.turn++;
}
