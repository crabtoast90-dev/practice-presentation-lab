// A stand-in for Brian: a player that plays the fourth open galaxy as he says he does (RIVALS-answers.md: part 10 first, his nine answers of 2027-01-01, then parts 1 and 2), and where his answers are silent as his logged games do. It is a yardstick for the rivals and never plays in the game itself: no page loads this file, and nothing in the rules knows of it. It thinks with its own numbers (LIKE), so that a change to the rivals (wits.js, brain.js) does not move the yardstick; of brain.js it only borrows how an idea is laid over a system (as).
// Use: makeBrain(side, { mind }) for any of the five seats, mind being ponder of this file (brain.js hands the thought over). It was made for the first seat, whose player alone gets rumours and clues. How like him it is, and where not: scripts/galaxy4-standin.mjs, and "The stand-in" in RIVALS-answers.md.
// His way, in short (the numbers in brackets are his answers): two worlds fast, near each other in kind, then with three a legendary world as soon as it can be paid, raiders and wrecks on the way if Energy is short (6); legendary worlds first, rare ones that fit second, then buildings, and Energy held back only on the way to a rare or legendary world (4); planets chosen for four and six of an element and for what a legendary world it holds asks for (5); before the Heart hardly a fight: only a system within two places of its way that it is stronger than, or when nothing is left to build on around year 45 to 50 (1); at the Heart at 58 if clearly the strongest, by 63 otherwise (7); then as many fights as it can, the nearest on its way to whoever has the most Prestige (1, 2); from a stronger system that comes for it, it runs (3).
import { BUILD as BUILDS, CALL, COMET, TIME } from './data.js';
import { byId, HEART } from './worlds.js';
import { copy, fresh, live, out, read, trial } from './core.js';
import { guess } from './strength.js';
import { whole } from './pace.js';
import { arms, as, BREATH, chased, PROUD, weigh } from './brain.js';
import { ALWAYS, builds, BUILDINGS, kept, placed, planOf, stands, worthOf } from './lines.js';
import * as R from './game.js';

export const LIKE = {
  every: .3,                       // years between two thoughts
  grow: [1, .8, .35, .08],         // what doubling its earnings is worth next to doubling its Strength, in years 0, 20, 50 and 80
  arms: [.25, .5, .9, 1.1],        // what doubling its Strength is worth in the same years
  fame: [.02, .05, .2, .45],       // what doubling its yearly Prestige is worth
  need: { energy: 1.5, food: 1.2, science: 1.2 }, // the three that make it grow, each against the others
  legend: 1.6, first: 1.35,        // how much more a legendary world counts than its sums say, and the first two a little more again: "find 1-2 Legendary planets to build around"
  match: .035,                     // for each planet that shares an element or a resource with the new one: what a set may become
  line: .3, place: .05,            // what it is worth to come a whole step nearer to his line for a legendary world it holds or is on its way to (1: six of the main set; lines.js), and to have a planet on the ring that line asks for (5, and his 23 lines in part 12)
  save: 14, wait: 5,               // years it is ready to save for a world, and how long it stands beside it
  here: .6,                        // a world it stands at and can pay is taken if it brings this share of what the one it is after would
  few: 3,                          // with one or two planets it takes what is near first, unless a legendary world can be paid for within so many years
  early: 12, vain: .6,             // until then a Prestige world counts only so much: it never opens on one, but he did take some as his second or third
  strong: 20,                      // from when on it builds for fighting too, not only for what it earns (4: "If I need strength past early game")
  win: .12, lead: .05,             // how sure a fight has to be (the share of Health left over): against anybody, and against whoever leads
  detour: 2,                       // before the Heart: a system it can beat is worth a detour if it is within so many places of its way (1)
  capped: [45, .03],               // from when on it looks for fights before the Heart because its build is capped, and how little the best world may still bring for that
  prize: 4,                        // what a share of its own Prestige won at once counts
  heart: 50, there: .3, late: 63, clear: 1.3, weak: .5, // the Heart: when it begins to think of it, how long before it opens it wants to stand there if it is clearly the strongest (so many times the next), by when at the latest otherwise, and below which share of the strongest it does not contest it
  after: 3,                        // how much more a fight counts once the Heart has been settled: "then fight as much as possible"
  flee: { near: 5, lead: .7, far: 100, stay: 2 }, // chased by a stronger system: how near it is when it runs, by how many years it has to be first at a place, how far off that may lie, how long it stays gone
  eager: [6, 6, .05],              // the other style, for the question whether early fights pay (B.st.eager): from year 6 to year 40 it goes for any system it expects to beat with so much Health left, before everything else
  finds: [.05, .13],               // a loose moon, with one or two planets and later: he fetches nearly everything that lies near his way
  rest: .6, ready: .8,             // the share of Health below which it heals, and above which it looks for a fight
  taste: { capital: .12, irrigation: .1, drive: .12, theory: .05, terraform: .04, collectors: .03, fame: .04, undertow: -.05, lenses: -.04, bank: -.05 }, // technologies he takes whenever they are offered, and three he leaves
};
const YEARS = [0, 20, 50, 80], along = (L, t) => { let i = 0; while (i < 2 && t > YEARS[i + 1]) i++; const k = Math.max(0, Math.min(1, (t - YEARS[i]) / (YEARS[i + 1] - YEARS[i]))); return L[i] + (L[i + 1] - L[i]) * k; };
const rarity = (id) => byId[id].rarity, legends = (s) => live(s).filter((x) => rarity(x.p.id) === 'legendary' && x.p.id !== HEART).length, log2 = (x) => Math.log2(Math.max(1e-6, x));

// What a system is worth to it in a given year, so that a difference of 1 is as good as twice the Strength in the late middle game. Shares and not sums, because everything in this game multiplies.
export function worth(s, t) { const T = read(s).tot, N = LIKE.need; return along(LIKE.grow, t) * log2(4 + T.energy * N.energy + T.food * N.food + T.science * N.science) + along(LIKE.arms, t) * log2(20 + guess(s)) + along(LIKE.fame, t) * log2(6 + T.prestige); }

// What taking a world adds, and on which ring.
// What he plays around the legendary worlds he holds, or the one he is on his way to: his 23 lines (lines.js), worked out anew with every thought.
const PLANS = new WeakMap(); export function plays(G, s, aim = null) { PROUD.add(s); const P = planOf(s, G.t, aim); if (P) PLANS.set(s, P); else PLANS.delete(s); return P; }
const near = (s, q) => { const P = PLANS.get(s); return P ? LIKE.line * stands(P, read(q)) : 0; };
export function gain(G, s, id, t = G.t) {
  const base = worth(as(s, s.rings), t), full = !R.free(s), w = byId[id], P = PLANS.get(s), stood = near(s, s), big = rarity(id) === 'legendary', needs = t > ALWAYS.power[0] ? guess(s) * ALWAYS.power[1] : 0, set = live(s).some(({ p }) => byId[p.id].kinds.some((k) => w.kinds.includes(k))); let best = null;
  for (let r = 0; r < 6; r++) {
    const there = s.rings[r]; if (!full && there) continue; if (full && there.id === HEART) continue; const m = s.rings.slice(); m[r] = { ...R.arrival(G, s, id, full ? there : null), hp: 1 }; const q = as(s, m), v = worth(q, t) - base;
    const mates = live(s).reduce((a, { p }) => (p === there ? a : a + (byId[p.id].kinds.some((k) => w.kinds.includes(k)) ? 1 : 0) + (byId[p.id].res.some((k) => w.res.includes(k)) ? 1 : 0)), 0);
    let on = near(s, q) - stood; if (on > 0 && needs && guess(q) < needs) on = 0; let u = v + LIKE.match * mates * (t < 66 ? 1 : .3) + on; if (u > 0) u *= (big ? worthOf(id, s, read(s), read(q), t) : 1) * (P && full ? kept(P, id, there.id) : 1); if (!best || u > best.u) best = { u, v, at: r, swap: full, rings: m };
  }
  if (!best) return null; const k = big ? LIKE.legend * (id !== HEART && legends(s) < 2 ? LIKE.first : 1) : 1;
  if (t < LIKE.early && w.res[0] === 'prestige' && !big && !set && !P?.L.some((q) => q.sets.prestige && q.full < 2)) best.u *= LIKE.vain; if (big && t < 66 && best.u > 0) best.u = Math.max(best.u, .12); return { ...best, u: best.u > 0 ? best.u * k : best.u };
}
const better = (s, g) => trial(fresh(copy(as(s, g.rings))), fresh(copy(s))).margin > 0;
const income = (G, s) => Math.max(1, read(s).tot.energy * (1 + R.boost(G, s, 'energy')));
const sure = new WeakMap(); // how a fight for a place would go: asked again after two years, or when it has changed
function wins(G, s, n) { let M = sure.get(s); if (!M) sure.set(s, (M = {})); const k = live(s).map((x) => x.p.id + x.p.b + x.p.great).join() + s.tech.length, q = M[n.id]; if (q && q.k === k && G.t - q.t < 2 && G.t >= q.t) return q.v; const v = trial(s, R.guardOf(G, n)).margin; M[n.id] = { t: G.t, k, v }; return v; }
function* winsRun(G, s, n) { if (!LAZY.has(s)) return wins(G, s, n); const q = sure.get(s)?.[n.id]; if (q && G.t - q.t < .8 * KEEP.fight) return q.v; /* one the sooner it is asked again, so that not all come due at once */ const go = R.guardRun(G, n); let r; while (!(r = go.next()).done) yield BREATH; yield pause(s); const M = sure.get(s) ?? {}; sure.set(s, M); const v = trial(s, r.value).margin; M[n.id] = { t: G.t + (n.id % 5) * .1 * KEEP.fight / 2, k: live(s).map((x) => x.p.id + x.p.b + x.p.great).join() + s.tech.length, v }; return v; }
// Rivals that play as he does remember for a while what a world would add, and whether the system would be stronger with it, as long as their own planets stay the same.
export const KEEP = { gain: 3, fight: 6 }; const LAZY = new WeakMap();
// Before a trial fight: after every third one the rest of the thought waits for the next step of the clock.
const pause = (s) => { const M = LAZY.get(s); if (!M) return BREATH; M.n = (M.n ?? 0) + 1; return M.n % 3 ? BREATH : undefined; };
const known = (G, s, id) => { const M = LAZY.get(s); if (!M) return {}; const k = shape(s); if (M.k !== k) { M.k = k; M.of = {}; } const q = (M.of[id] ??= { t: -9 }); if (G.t - q.t > KEEP.gain || G.t < q.t) M.of[id] = { t: G.t }; return M.of[id]; };
const gains = (G, s, id) => { const q = known(G, s, id); return 'g' in q ? q.g : (q.g = gain(G, s, id)); }, betters = (G, s, id, g) => { const q = known(G, s, id); return q.b ??= better(s, g); };
// Too far even in a straight line: no way needs looking up.
const far = (G, s, n, y) => LAZY.has(s) && R.between(s, n) / R.paceOf(G, s) > y * 1.05;

// The world it is after: the best of all it knows, for what it brings, when it can be there and when it can pay.
// A rival looks up the way only to the most promising worlds it knows, as they look with a straight flight.
export const LOOKS = 6;
function likely(G, s, inc, left, had) {
  if (!LAZY.has(s)) return G.nodes; const L = [], v = R.paceOf(G, s); for (const n of G.nodes) { if (!n.world || n.taken >= 0 || !n.known[s.side]) continue; const c = R.priceOf(n.world, s), T = Math.max(R.between(s, n) * 1.1 / v, (c - s.energy) / inc); if (T > LIKE.save || T > left - 2) continue; const g = gains(G, s, n.world); if (g && g.u > .01) L.push({ n, v: n.id === had || n.id === s.at ? 1e9 : g.u / (2.5 + T + .35 * Math.min(c, s.energy + c) / inc) }); } return L.sort((a, b) => b.v - a.v).slice(0, LOOKS).map((x) => x.n);
}
export const target = (...a) => whole(targetRun(...a));
export function* targetRun(G, s, tries = null, had = null) { // had: the world it was after until now, which it does not leave for a little
  const inc = income(G, s), left = TIME.years - G.t, L = [], few = R.planets(s) < 3;
  for (const n of likely(G, s, inc, left, had)) {
    if (!n.world || n.taken >= 0 || !n.known[s.side] || n.heart && !G.heart || R.gated(n) && R.heartGate(G) && R.heartGate(G).side !== s.side) continue; const c = R.priceOf(n.world, s), wait = (c - s.energy) / inc; if (Math.max(wait, n.hold?.[s.side] > G.t ? n.hold[s.side] - G.t : 0) > Math.min(LIKE.save, left - 2) || few && rarity(n.world) === 'legendary' && wait > LIKE.few) continue; /* what can never be paid in time needs no way looked up */ yield BREATH; if (far(G, s, n, LIKE.save)) continue; const y = n.id === s.at ? 0 : R.years(G, s, n.id); if (y == null) continue; const T = Math.max(y, wait, n.hold?.[s.side] > G.t ? n.hold[s.side] - G.t : 0); if (T > LIKE.save || T > left - 2) continue;
    const g = gains(G, s, n.world); if (!g || g.u <= (g.swap ? .05 : .01)) continue; L.push({ n, g, y, c, wait, T, v: g.u * Math.min(1, (left - T) / 15) / (2.5 + T + .35 * Math.min(c, s.energy + c) / inc) });
  }
  for (const x of L) if (x.n.id === had) x.v *= 1.5; L.sort((a, b) => b.v - a.v); for (const x of L.slice(0, 8)) { yield pause(s); if (tries) tries.n++; if (R.guarded(G, x.n.id) && (yield* winsRun(G, s, x.n)) < (x.n.id === had ? 0 : .08)) continue; if (x.g.swap && rarity(x.n.world) !== 'legendary' && G.t > 20 && !betters(G, s, x.n.world, x.g)) continue; x.side = R.free(s) ? L.filter((q) => q !== x && !R.guarded(G, q.n.id) && rarity(q.n.world) !== 'legendary' && q.wait <= q.y && (x.wait + q.c / inc < x.y + 6 || x.T > q.y + 5)).sort((a, b) => b.g.u / (1.5 + b.y) - a.g.u / (1.5 + a.y)) : []; return x; } return null;
}
// Everything that could be built, for what it adds and costs: of the earning buildings only the one for the resource it makes least of, a Bastion only on the outermost planet, Arsenal or Relay where it gives most Strength (4).
const WAR = ['arsenal', 'relay', 'bastion'], OF = { energy: 'foundry', food: 'gardens', science: 'observatory' }, least = (s) => { const n = { energy: 0, food: 0, science: 0 }; for (const x of read(s).on) for (const k in n) n[k] += (x.earn[k] ?? 0) * LIKE.need[k]; return Object.keys(n).sort((a, b) => n[a] - n[b] || (a === 'food' ? -1 : 1))[0]; };
export function works(s, t) { const base = worth(as(s, s.rings), t), L = [], P = PLANS.get(s), crown = !BUILDINGS.on && live(s).some((x) => x.p.id === 'orpheon') ? ['relay', 'arsenal'] : [], lean = (r, b) => (P ? builds(P, s, r, b) : 1) * (crown.includes(b) ? 1.5 : 1), outer = Math.max(...live(s).map((x) => x.r)), need = OF[least(s)]; for (const { p, r } of live(s)) { if (p.dark || p.great) continue; const put = (o) => { const m = s.rings.slice(); m[r] = { ...p, ...o }; const v = worth(as(s, m), t) - base, c = R.buildPrice(s, p, !!o.great); L.push({ r, ...o, c, v, q: v / Math.pow(c, .8) * lean(r, o.b ?? p.b) }); }; if (p.b) put({ great: true }); else for (const b in BUILDS) { if (WAR.includes(b) ? t < LIKE.strong || b === 'bastion' && r !== outer : t > 0 && b !== need && lean(r, b) <= 1) continue; put({ b }); } } return L.filter((x) => x.v > 0).sort((a, b) => b.q - a.q); }
export function learns(s, t) { let best = null; const base = worth(as(s, s.rings), t), I = read(s); for (const id of s.offer) { const T = R.techBy[id], v = worth(as(s, s.rings, { tech: [...s.tech, id] }), t) - base + (LIKE.taste[id] ?? 0) * Math.max(.3, 1 - t / 90) + (T.tag ? I.n[T.tag] * .01 : 0); if (!best || v > best.v) best = { v, id }; } return best.id; }
// The world it opens on, of the three that are offered: Energy or Food, as in ten of his eleven games, never Prestige.
export const opens = (ids) => ids.slice().sort((a, b) => OPEN(b) - OPEN(a))[0]; const OPEN = (id) => ({ energy: 5, food: 4, science: 3, prestige: 0 })[byId[id].res[0]] + (byId[id].eco.earn[byId[id].res[0]] ?? 0) / 20;
// The capital fills the gap: whichever of the three the planets make least of.
const SUIT = { energy: 'market', food: 'granary', science: 'academy' };
export function calls(s) { return PLANS.get(s)?.call ?? SUIT[least(s)]; }
function sorted(s, t) { const P = PLANS.get(s), all = (q) => worth(q, t) + (P ? LIKE.place * placed(P, read(q)) : 0); let rings = s.rings.slice(), v = all(as(s, rings)); for (let go = true, n = 0; go && n < 4; n++) { go = false; for (let i = 0; i < 5; i++) for (let j = i + 1; j < 6; j++) { if (!rings[i] && !rings[j]) continue; const q = rings.slice(); [q[i], q[j]] = [q[j], q[i]]; const u = all(as(s, q)); if (u > v + .002) { v = u; rings = q; go = true; } } } return rings; }
// The fights with systems it would begin now, best first. goal: what it is after otherwise, so that Energy has a price.
// eager: the other style. open: the Heart is settled, or its build is capped; otherwise only what lies within two places of its way.
export const prey = (...a) => whole(preyRun(...a));
export function* preyRun(G, s, tries = null, { eager = false, open = false, goal = null } = {}) {
  const L = [], left = TIME.years - G.t, lead = Math.max(...G.sys.map((q) => q.score)), gate = R.heartGate(G); if (G.t < LIKE.eager[0]) return L; let by = null;
  if (!open && !eager) { by = new Set([s.at, s.leg?.a, s.leg?.b, ...s.path, ...(goal ?? [])].filter((x) => x != null)); for (let k = 0, edge = [...by]; k < LIKE.detour; k++) { const next = []; for (const a of edge) for (const b of G.nodes[a].to) if (!by.has(b)) { by.add(b); next.push(b); } edge = next; } }
  const most = Math.max(1, ...G.sys.filter((o) => o !== s).map((o) => o.score)); for (const o of G.sys) { if (o === s || out(o) || R.calm(s, o) > 0 || s.side === 0 && !R.inSight(G, o)) continue; const opens = gate?.side === o.side && !gate.open; if (by && !opens && !by.has(o.at ?? o.leg?.b) && !by.has(o.leg?.a)) continue; if (tries) tries.n++; yield pause(s); const m = trial(s, o).margin; if (m <= (eager ? LIKE.eager[2] : o.score === lead ? LIKE.lead : LIKE.win) - (opens ? .05 : 0)) continue;
    const y = R.reach(G, s.side, o.side, R.between(s, o), G.t > 60); if (y == null || by && !opens && y > 3) continue; const win = o.score * R.stake(G, o) * R.rise(s), mine = s.score + read(s).tot.prestige * left * .6 + 60; void win; L.push({ o, m, y, v: LIKE.prize * along(LIKE.fame, G.t) * 2 * (win / mine + .05 * o.score / most) * (.6 + Math.min(.6, m)) * (PLANS.get(s)?.fights ?? 1) * (opens ? 6 : 1) * (eager ? LIKE.eager[1] : G.t > TIME.heart && open ? LIKE.after : 1) / (1 + y) }); }
  return L.sort((a, b) => b.v - a.v);
}
// A stronger system that is coming for it, and where it could run to: best a world it can take there.
function chaser(G, s) { for (const o of G.sys) { if (o === s || out(o) || R.calm(s, o) > LIKE.flee.near || s.side === 0 && !R.inSight(G, o)) continue; if (o.hunt !== s.side && !(s.at != null && o.path.at(-1) === s.at)) continue; if (trial(s, o).margin >= 0) continue; const y = R.reach(G, o.side, s.side, R.between(s, o), true); if (y != null && y <= LIKE.flee.near) return o; } return null; }
function shelter(G, s, o) { const from = R.between(s, o); let best = null; for (const { n } of G.nodes.filter((n) => n.seen[s.side] && n.id !== s.at && !R.guarded(G, n.id) && !(n.heart && R.gated(n))).map((n) => ({ n, a: R.between(s, n), b: R.between(o, n) })).filter((x) => x.a < LIKE.flee.far && x.b - x.a > from * .25).sort((a, b) => b.b - b.a - (a.b - a.a)).slice(0, 10)) { const y = R.years(G, s, n.id), z = R.years(G, o, n.id); if (y == null || z == null || z - y < LIKE.flee.lead) continue; const g = n.world && n.taken < 0 && n.known[s.side] && R.priceOf(n.world, s) <= s.energy + income(G, s) * y ? gain(G, s, n.world) : null, v = z - y + (g && g.u > .05 ? 3 + g.u * 4 : 0); if (!best || v > best.v) best = { v, id: n.id }; } return best?.id ?? null; }

// In a rival's seat (scripts/galaxy4-fierce.mjs) it keeps the rule of the rivals: while the first player is after it, it buys nothing that makes it stronger at once (chased in brain.js). In the first seat that is never so.
const bought = (s, b) => { const m = s.rings.slice(); m[b.r] = { ...m[b.r], ...(b.great ? { great: true } : { b: b.b }) }; return m; };
const allowed = (G, i, s, L) => (chased(G, i) ? L.filter((b) => b.c <= s.energy && !arms(s, bought(s, b))) : L);
// In the game itself (st.like, rivals that play as he does) it must cost no more than today's rivals, above all on phones (Brian, 2027-01-01): under way, or waiting for something, it weighs everything up again only after REST years, or as soon as something has changed for it; and it never measures anybody's Strength itself. As a yardstick it stays as it was.
export const REST = 1.5;
const shape = (s) => s.rings.map((p) => (p ? p.id + (p.b ?? '') + (p.great ? 1 : '') + (p.moon ?? '') + (p.dark ? '-' : '') : '')).join() + s.tech.length + (s.call ? 1 : 0);
const resting = (G, B, s) => { if (!(G.t < B.full) || s.offer || B.shape !== shape(s)) return false; const w = B.want != null ? G.nodes[B.want] : null; if (w && w.taken >= 0) return false; if (G.t >= CALL.from && !s.call) return false; if (s.path.length || s.leg || s.hunt != null) return true; return !!B.idle && s.at !== 0 && !(w && w.id === s.at && s.energy >= R.priceOf(w.world, s)); };
export function* ponder(G, B) {
  B.next = G.t + LIKE.every; const fast = !!B.st.like; if (fast) { if (!LAZY.has(G.sys[B.side])) LAZY.set(G.sys[B.side], {}); if (resting(G, B, G.sys[B.side])) return; B.full = G.t + REST; B.idle = false; } const i = B.side, s = G.sys[i], t = G.t, left = TIME.years - t, tries = { n: 0 }, aim = (id) => (id != null && rarity(G.nodes[id].world ?? HEART) === 'legendary' && G.nodes[id].world !== HEART ? G.nodes[id].world : null); s.nerve = LIKE.win; let P = plays(G, s, aim(B.want));
  if (s.offer) R.learn(G, i, learns(s, t));
  for (const p of s.probes) if (p.at != null && !p.path.length) R.scout(G, i, p, null, true);
  if (t >= CALL.from && !s.call) { const k = calls(s); if (!(chased(G, i) && arms(s, s.rings, { call: { k, lv: 1 } }))) R.setCall(G, i, k); }
  for (const n of G.nodes) if (n.found?.[i] && !n.known[i]) R.survey(G, i, n.id);
  for (const m of s.moons.slice()) { let best = null; const base = worth(as(s, s.rings), t) + near(s, s); for (const { p, r } of live(s)) { if (p.moon || byId[p.id].kinds.includes(m)) continue; const q = s.rings.slice(); q[r] = { ...p, moon: m }; const a = as(s, q), v = worth(a, t) + near(s, a) - base; if (!best || v > best.v) best = { v, r }; } if (best) R.setMoon(G, i, best.r, m); else break; }
  if (t > (B.sorted ?? 0)) { B.sorted = t + 3; R.order(G, i, sorted(s, t)); }

  const gate = R.heartGate(G), here = R.heartHere(G); if (fast) { B.shape = shape(s); yield BREATH; } let want = yield* targetRun(G, s, tries, B.want); B.want = want?.n.id ?? null; yield;
  // The world it stands at
  const n = s.at != null ? G.nodes[s.at] : null;
  let now = n && R.takeable(G, i, n.id) ? want?.n === n ? want : want?.side.find((q) => q.n === n) ?? null : null;
  if (!now && n && R.takeable(G, i, n.id) && s.energy >= R.priceOf(n.world, s)) { const g = gain(G, s, n.world), c = R.priceOf(n.world, s); if (g && g.u > (g.swap ? .05 : .01) && (rarity(n.world) === 'legendary' || !want || g.u > want.g.u * LIKE.here || want.wait + c / income(G, s) < want.y) && (!g.swap || rarity(n.world) === 'legendary' || better(s, g))) now = { n, g, c }; } // it stands there and can pay: it does not leave a good world for a better one far off
  if (now && s.energy >= now.c) { if (R.capture(G, i, now.g.at)) { B.sorted = 0; B.goal = null; P = plays(G, s, aim(B.want)); want = yield* targetRun(G, s, tries); B.want = want?.n.id ?? null; yield; } }
  if (gate?.side === i && !gate.open && s.at === 0 && left > TIME.gate - gate.t + 1) { B.goal = { id: 0, wait: true }; return; } // it holds the gate of the Heart
  // The Heart
  const all = []; if (here && t > LIKE.heart) for (const q of G.sys) all.push(!fast ? R.might(q) : out(q) ? 0 : weigh(q)); // only the Heart asks for it; a rival takes the quick guess, corrected by what the rules last measured (Brian, 2027-01-01: rather fewer checks of Strength than a map that lags)
  const inc = income(G, s), key = want && rarity(want.n.world) !== 'common', best = Math.max(1, ...all.filter((_, k) => k !== i)), heart = here && t > LIKE.heart && !(gate && gate.side !== i) && left > TIME.gate + 3 && (all[i] > best * LIKE.weak || G.hearts == null && s.at === 0), toHeart = heart ? (s.at === 0 ? 0 : R.years(G, s, 0)) : null;
  let keep = want && (key || R.planets(s) < 3) ? Math.max(0, want.c - inc * want.y) : 0; // held back only on the way to a rare or legendary world, and for the first three worlds
  const due = all[i] > best * LIKE.clear || !key || want.T > 6 ? TIME.heart - LIKE.there : LIKE.late - 1, going = toHeart != null && t + toHeart >= due && (!G.heart || (yield* winsRun(G, s, G.nodes[0])) > 0); if (going) keep = Math.max(keep, R.priceOf(HEART, s) - inc * (Math.max(0, TIME.heart - t) + TIME.gate));
  // What is left over goes into the capital and into buildings
  for (let k = 0; k < 4; k++) { yield BREATH; const L = R.planets(s) > 2 || t > 12 ? allowed(G, i, s, works(s, t)) : [], b = L[0], c = s.call && s.call.lv < CALL.cost.length && !chased(G, i) ? R.callPrice(s) : null, cv = c == null ? 0 : worth(as(s, s.rings, { call: { ...s.call, lv: s.call.lv + 1 } }), t) - worth(as(s, s.rings), t), cq = c == null ? 0 : cv / Math.pow(c, .8); if (cq > (b?.q ?? 0) && s.energy - c >= keep) { R.raiseCall(G, i); continue; } if (b && s.energy - b.c >= keep) { if (b.great) R.makeGreat(G, i, b.r); else R.build(G, i, b.r, b.b); continue; } break; }
  if (going) { if (s.at === 0) { B.goal = { id: 0, wait: true }; if (R.guarded(G, 0)) { R.send(G, i, 0); R.engage(G, i); } return; } if (s.hunt == null && B.goal?.id !== 0 || !s.path.length && !s.leg) { B.goal = { id: 0 }; R.send(G, i, 0); } return; }

  // Chased by somebody stronger: a building if that turns the fight, or else away
  if (t > (B.seen ?? 0)) { B.seen = t + .5; const o = chaser(G, s); if (o) { yield; if (!chased(G, i)) for (const b of works(s, Math.max(t, LIKE.strong)).filter((x) => WAR.includes(x.b ?? s.rings[x.r].b) && x.c <= s.energy).slice(0, 2)) { const m = s.rings.slice(); m[b.r] = { ...m[b.r], ...(b.great ? { great: true } : { b: b.b }) }; if (trial(as(s, m), o).margin > .03) { if (b.great) R.makeGreat(G, i, b.r); else R.build(G, i, b.r, b.b); return; } } const id = shelter(G, s, o); if (id != null) { s.hunt = null; B.goal = { id }; B.v = 9; B.gone = t + LIKE.flee.stay; if (s.path.at(-1) !== id) R.send(G, i, id); return; } } }
  if (t < (B.gone ?? 0) && (s.path.length || s.leg)) return;

  const I = read(s), hurt = I.L.reduce((a, x) => a + x.p.hp, 0) / Math.max(1, I.L.reduce((a, x) => a + x.wall, 0)); if (s.hunt != null && t < (B.huntTill ?? 0) && hurt > .4) { const o = R.prey(G, s.hunt); if (o && t > (B.look ?? 0)) { B.look = t + 1; if (!o.raider && trial(s, o).margin <= 0) { s.hunt = null; R.send(G, i, null); } else return; } else if (o) return; }
  if (hurt < LIKE.rest && left > 2) { if (!s.path.length && !s.leg) { B.idle = true; return; } }
  // Where next: the world it is after, whatever lies nearer while it saves, or a fight
  const opts = [], e = Math.min(.004, want ? want.g.u / want.c : .0015), lacks = want ? Math.max(0, want.c - s.energy) : 0, pays = (v) => e * (Math.min(v, lacks) + .15 * Math.max(0, v - lacks)), add = (x, v, y, o = {}) => { if (v > 0 && y != null && y < left - .5) opts.push({ x, v: v / (1.5 + y), y, ...o }); };
  if (want) { opts.push({ x: want.n, v: want.wait <= want.y ? want.g.u * (R.free(s) ? 2 : 1) / (1.5 + want.y) : want.v, y: want.y, want: true }); for (const q of want.side.slice(0, 3)) opts.push({ x: q.n, v: q.g.u * .8 / (1.5 + q.y), y: q.y }); }
  for (const x of G.nodes) { if (!x.seen[i] || x.id === s.at) continue; const open = x.type === 'moon' || x.type === 'wreck' ? !x.done : x.comet || x.type === 'camp' && !x.done || x.type === 'elite' || x.type === 'beacon' && i === 0 && !x.read?.[i] || x.world && x.taken < 0 && !x.known[i] && (!x.heart || G.heart) || x.type === 'empty' && x.to.some((q) => !G.nodes[q].seen[i]); if (!open || far(G, s, x, 9)) continue; yield BREATH; const y = R.years(G, s, x.id); if (y == null || y > 9) continue;
    if (x.comet && !COMET.probes) { const v = R.cometFor(s, x.comet.res, t + y) * R.lift(s, x.comet.res); add(x, x.comet.res === 'energy' ? pays(v) : x.comet.res === 'science' ? v / Math.max(1, R.techPrice(s)) * .12 : v / (s.score + 60 + read(s).tot.prestige * left) * along(LIKE.fame, t) * 2, y); continue; }
    if (x.type === 'moon') add(x, live(s).some((q) => !q.p.moon) ? LIKE.finds[R.planets(s) < 3 ? 0 : 1] * (P?.moons ?? 1) : 0, y); else if (x.type === 'wreck') add(x, pays(R.giftOf(G, x) * R.lift(s, 'energy')) + .03, y); else if (x.type === 'beacon') add(x, t < 50 ? .02 : .004, y); else if (x.type === 'empty') add(x, t < 45 ? .006 : .001, y); else if (x.world) add(x, t < 50 ? .035 : .015, y);
    else if (hurt > LIKE.ready) { if ((yield* winsRun(G, s, x)) < .1) continue; if (x.type === 'camp') add(x, pays(R.prizeOf(G, true) * (x.loot === 'energy' ? 1.6 : 1) * R.lift(s, 'energy')) + (x.loot === 'moon' ? .09 : x.loot === 'people' ? .08 : .06), y); else add(x, .3 * Math.min(1, left / 15), Math.max(y, 0)); } }
  yield;
  const settled = t > TIME.heart && !heart, capped = t > LIKE.capped[0] && !R.free(s) && (!want || want.g.u < LIKE.capped[1]); if (hurt > LIKE.ready || settled && hurt > .6) for (const p of yield* preyRun(G, s, tries, { eager: !!B.st.eager && t < 40, open: settled || capped, goal: B.goal ? [B.goal.id] : null })) opts.push({ hunt: p.o.side, v: p.v, y: p.y });
  if (!opts.length) return; opts.sort((a, b) => b.v - a.v); let o = opts[0];
  // Beside the world it saves for: it stays if the rest is a matter of a few years and nothing can be fetched in time
  if (o.want && o.x.id === s.at) { if (want.wait <= LIKE.wait) { B.goal = { id: s.at, wait: true }; B.idle = true; if (s.path.length) R.send(G, i, null); return; } o = opts[1]; if (!o) return; }
  if ((s.path.length || s.leg) && s.hunt == null && B.goal && B.v != null && o.v < B.v * 1.3 && opts.some((q) => q.x?.id === B.goal.id)) return; // it does not change its mind for a little
  B.v = o.v; if (o.hunt != null) { if (R.hunt(G, i, o.hunt)) { B.huntTill = t + 9; B.goal = null; } } else { B.goal = { id: o.x.id }; if (s.path.at(-1) !== o.x.id) R.send(G, i, o.x.id); }
}
