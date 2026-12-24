// The rules of a fight between two systems. No picture and no chance in it: two systems give one fight, as a list of actions with the state after each.
import { GAME as G, FIGHT as F, JOBS, byId } from './data.js';

// A planet's number: what it does each lap. Military buildings raise a fighting job, economy buildings raise an income job.
export function number(p, ring, feed = 1) {
  const w = byId[p.id], j = JOBS[w.job], up = p.b.filter((b) => b && !b.ruin && (w.family === 'gold' ? b.k === 'econ' : b.k === 'army')).length;
  return Math.round((w.n + (w.family === 'gold' ? 1 : j.up) * up + (j.ring ?? 0) * ring) * (w.fx.feed ? 1 : feed) + .0001);
}
export const hullOf = (p, k) => G[k].hull + (byId[p.id].fx.tough ?? 0);
export const feedOf = (list) => Math.max(1, ...list.filter((p) => !p.dark).map((p) => byId[p.id].fx.feed ?? 1));

// a and b: { list: planets inner to outer }. phases: where on its lap each ring starts, per side.
export function simulate(a, b, { phase = F.phase, gap = F.gap, lean = false } = {}) {
  const planets = [], sides = [a, b];
  sides.forEach((s, side) => { const feed = feedOf(s.list); s.list.forEach((p, ring) => {
    const w = byId[p.id], b = p.b.filter((x) => x && !x.ruin && !p.dark).map((x) => ({ k: x.k, hull: hullOf(p, x.k) })), max = b.reduce((n, x) => n + x.hull, 0);
    planets.push({ id: p.id, side, ring, w, j: JOBS[w.job], fx: w.fx, b, feed, hp: max, max, shield: 0, by: null, fired: 0, dark: !max, sat: !max, at: null, did: { damage: 0, blocked: 0, repaired: 0, earned: 0 } });
  }); });
  const lit = (s) => planets.filter((p) => p.side === s && !p.dark), sum = (s) => planets.reduce((n, p) => n + (p.side === s ? p.hp : 0), 0), full = [0, 1].map((s) => sum(s) || 1);
  // Buildings fall one at a time, the last built first; a hurt planet's number drops with them.
  const standing = (p) => { let h = p.hp, n = []; for (const x of p.b) { if (h <= 0) break; n.push(x); h -= x.hull; } return n; };
  const num = (p) => number({ id: p.id, b: standing(p) }, p.ring, feedOf0(p.side));
  const feedOf0 = (s) => Math.max(1, ...planets.filter((p) => p.side === s && !p.dark).map((p) => p.fx.feed ?? 1));
  const snap = () => planets.map((p) => ({ id: p.id, side: p.side, hp: p.hp, shield: p.shield, dark: p.dark, n: p.dark ? 0 : num(p) + (p.j.growth ?? 0) * p.fired }));
  const start = lean ? null : snap(), acts = [], end = F.year * F.years; const won = [{ s: 0, p: 0 }, { s: 0, p: 0 }]; let last = -9, t = 0, winner = null;
  const next = planets.filter((p) => !p.dark).map((p) => { const lap = F.year / G.laps[p.ring]; return { p, lap, at: phase[p.side][p.ring] * lap }; });
  const hit = (p, to, n, why) => {
    const blocked = Math.min(to.shield, n), lost = Math.min(to.hp, n - blocked), saved = blocked > 0 && n >= to.hp && lost < to.hp, before = standing(to).length; to.shield -= blocked; to.hp -= lost; if (blocked && to.by) to.by.did.blocked += blocked; p.did.damage += lost;
    if (!to.hp) { to.dark = true; to.at = t; to.shield = 0; } return { to: to.id, blocked, lost, saved, dark: to.dark && lost > 0, fell: before - (to.dark ? 0 : standing(to).length), over: n - blocked - lost, why };
  };
  if (!lit(0).length || !lit(1).length) winner = lit(0).length ? 0 : 1;
  while (winner === null) {
    next.sort((x, y) => x.at - y.at || x.p.ring - y.p.ring || x.p.side - y.p.side); const q = next[0], p = q.p, due = q.at; q.at += q.lap;
    if (due > end) break; if (p.dark) { q.at = 1e9; if (!next.some((x) => x.at < 1e9)) break; continue; }
    t = Math.max(due, last + gap); last = t; const foe = 1 - p.side, n = num(p) + (p.j.growth ?? 0) * p.fired, act = { t, due, id: p.id, side: p.side, ring: p.ring, job: p.w.job, family: p.w.family, amount: n, hits: [] }; p.fired++;
    if (p.w.job === 'shield') { const mine = lit(p.side), out = mine.find((o) => o.ring > p.ring) ?? p, on = p.fx.self && out !== p ? [out, p] : [out]; for (const o of on) if (n > o.shield) { o.shield = n; o.by = p; } act.on = on.map((o) => o.id); }
    else if (p.w.job === 'repair') { const to = lit(p.side).sort((x, y) => (y.max - y.hp) - (x.max - x.hp) || y.ring - x.ring)[0], g = Math.min(n, to.max - to.hp); to.hp += g; p.did.repaired += g; act.on = [to.id]; act.gained = g; }
    else if (p.w.family === 'gold') { won[p.side][p.w.job === 'supply' ? 's' : 'p'] += n; p.did.earned += n; act.earned = n; }
    else if (p.w.job === 'pulse') for (const to of lit(foe)) act.hits.push(hit(p, to, n));
    else { const f = lit(foe), to = f.at(-1), back = f.at(-2); const h = hit(p, to, n); act.hits.push(h); if (back && p.fx.leap) act.hits.push(hit(p, back, Math.ceil(n * p.fx.leap), 'leap')); if (back && p.fx.carry && h.over > 0) act.hits.push(hit(p, back, h.over, 'carry')); }
    if (!lean) { act.after = snap(); act.left = [0, 1].map((s) => sum(s) / full[s]); acts.push(act); } // lean: only the outcome, for computer players trying things out
    if (!lit(foe).length) winner = p.side;
  }
  const left = [0, 1].map((s) => sum(s) / full[s]), knocked = winner !== null; if (!knocked) winner = left[0] === left[1] ? (full[0] >= full[1] ? 0 : 1) : left[0] > left[1] ? 0 : 1;
  const time = knocked ? t : Math.max(t, end); return { start, acts, winner, knocked, left, full, won, time, planets: planets.map(({ w, j, fx, by, feed, ...p }) => ({ ...p, standing: p.dark ? 0 : standing(p).length })) };
}
// What a planet contributed: hull knocked out, stopped or rebuilt, or earned.
export const deeds = (p) => p.did.damage + p.did.blocked + p.did.repaired + p.did.earned;
