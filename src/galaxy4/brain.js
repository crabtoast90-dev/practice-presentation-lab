// Plays a side: the four rivals, and the automatic players of the balance runs. One plan at a time, thought over a few times a year.
import { NEW } from './elements.js';
import { BUILD, CALL, CALLINGS, CHASED, COMET, ELITE, SAME, TIME, WITS } from './data.js';
import { byId, HEART, WORLDS } from './worlds.js';
import { live, paper, planet, read, trial } from './core.js';
import { guess, latelyRun, might } from './strength.js';
import { whole } from './pace.js';
import * as R from './game.js';
import { grows, MORE } from './tech.js';
import { ponder } from './wits.js';

const LATE = TIME.heart; // from here on everybody would rather bring the leader down
const NAMES = Object.keys(BUILD);
// The rules of 2026-12-31, by which rivals go after legendary worlds. ?rivals=before (RIVALS=before in front of a script) plays the rivals of the day before, without them.
export const NEWER = ['look', 'mend'], ALL = ['commons', 'swap', 'early', 'heart', 'late', 'awake', 'cross', 'bill', ...NEWER];
const BEFORE = (new URLSearchParams(globalThis.location?.search ?? '').get('rivals') ?? globalThis.process?.env?.RIVALS) === 'before';
export const TRIED = ['soon', 'round', 'spend', 'press', 'away']; // rules on trial (2027-01-01): in wits.js, but in no difficulty; the yardstick switches them on (scripts/galaxy4-yard.mjs --more=press)
export const wits = (foes, before = BEFORE) => Object.fromEntries(ALL.filter((k) => (!['late', 'look'].includes(k) || foes === 'fierce') && !(before && NEWER.includes(k))).map((k) => [k, true])); // the rules of a difficulty: fighting first late is what sets Fierce apart (Brian, 2026-12-26), and so are probes that fly into the dark (2027-01-01): on Tough the player is to hold more legendary worlds than a rival, on Fierce about as many
// style: rules: Brian's rules of play, by name (wits.js); without them this file thinks. war: how much strength counts; mix: true takes whatever is best; kin: how much it prefers its own two traits; still: a stubborn way to order the rings.
export function makeBrain(side, style) { return { side, next: .3 + side * .13, st: { war: 1, mix: false, kin: 1.8, dare: .12, still: null, ...style } }; }
export const WANT = { energy: [1.5, -1.35], food: [1.55, -1.6], science: [1.25, -1.15], prestige: [.7, 1.5], might: [.5, 1.1] };
export const want = (G, st) => { const k = G.t / TIME.years, w = {}; for (const [q, [a, b]] of Object.entries(WANT)) w[q] = Math.max(.06, a + b * k); w.might *= st.war; return w; };
export function value(sys, w) { const T = read(sys).tot; return T.energy * w.energy + T.food * w.food + T.science * w.science + T.prestige * w.prestige + 4 * Math.pow(weigh(sys), .62) * w.might; }
// Strength of what a rival has not got yet (another world, order, building or technology). Hundreds of these come up in one thought, far too many to fight out, so it takes the guess, corrected by how far the guess is off for the system it has now (gauge: measured every second year, lately in strength.js). Before it gives up a world for Strength, a trial fight against its old self still has to say yes (better in wits.js).
export const weigh = (sys) => guess(sys) * (sys.gauge ?? 1);
export const as = (s, rings, more = {}) => ({ side: s.side, lean: true, dirty: true, rings, hub: s.hub, tech: s.tech, call: s.call, year: s.year, gauge: s.gauge, ...(s.won && s.tech.includes('veterans') ? { wins: s.won } : {}), ...more });
export const SUITS = { energy: 'market', food: 'granary', science: 'academy', prestige: 'court' };
export function bestCall(s, w, luck = 1) { if (s.build && luck < .45) return SUITS[s.build.res]; if (s.build && luck < .7) return w.might > .6 ? 'arms' : 'shield';  let best = null; for (const k of Object.keys(CALLINGS)) { const v = value(as(s, s.rings, { call: { k, lv: Math.min(2, CALL.cost.length) }, ...(SAME.on ? { year: Math.max(40, s.year ?? 0) } : {}) }), w); if (!best || v > best.v) best = { v, k }; } return best.k; } // judged by what it gives in year 40, because it is for good (before: by its second level)
const liking = (st, b, id) => { if (st.mix || !b) return 1; const w = byId[id]; return (w.kinds.includes(b.el) ? st.kin : 1 / Math.sqrt(st.kin)) * (w.res.includes(b.res) ? st.kin : 1 / Math.sqrt(st.kin)); };
export function sort(s, w) { let rings = s.rings.slice(), v = value(as(s, rings), w); for (let go = true, n = 0; go && n < 5; n++) { go = false; for (let i = 0; i < 5; i++) for (let j = i + 1; j < 6; j++) { if (!rings[i] && !rings[j]) continue; const t = rings.slice(); [t[i], t[j]] = [t[j], t[i]]; const q = value(as(s, t), w); if (q > v * 1.001) { v = q; rings = t; go = true; } } } return { rings, v }; }
// Is this rival the one the first player is chasing? Then it buys nothing that raises its Strength at once (CHASED in data.js). Asked anew at every purchase, so it buys again the moment the chase is over.
export const chased = (G, i) => CHASED.on && i > 0 && G.sys[0].hunt === i;
// Would this raise its Strength at once? By the game's own measure and not by a list of buildings: nothing that leaves the sum on paper alone is ever felt in a fight; what the guess calls a gain is one; only where the two disagree trial fights decide (a few hundredths of a second, rare).
export function arms(s, rings, more = {}) { const a = as(s, s.rings, { won: s.won }), b = as(s, rings, { won: s.won, ...more }); if (Math.abs(paper(b) - paper(a)) <= 1e-9 * paper(a)) return false; return guess(b) > guess(a) * (1 + 1e-9) || might(b) > might(a) * (1 + 1e-9); }
// The building a chased rival may buy. A planet holds one building for good, so one where it would rather have a building that fights is left for after the chase, not filled with something else.
function calmBuild(s, w) { const base = value(s, w); let best = null; for (const { p, r } of live(s)) { if (p.dark || p.great) continue; const great = !!p.b, c = R.buildPrice(s, p, great); let top = null; for (const b of great ? [p.b] : NAMES) { const m = s.rings.slice(); m[r] = { ...p, b, great }; const v = value(as(s, m), w) - base, q = v / Math.pow(c, .8); if (!top || q > top.q) top = { r, ...(great ? { great } : { b }), c, v, q, m }; } if ((!best || top.q > best.q) && !arms(s, top.m)) best = top; } return best; }
export function bestBuild(s, w, still = false) { if (still) return calmBuild(s, w); const base = value(s, w); let best = null; for (const { p, r } of live(s)) { if (p.dark) continue; const c1 = R.buildPrice(s, p), c2 = R.buildPrice(s, p, true); if (!p.b) for (const b of NAMES) { const m = s.rings.slice(); m[r] = { ...p, b }; const v = value(as(s, m), w) - base, q = v / Math.pow(c1, .8); if (!best || q > best.q) best = { r, b, c: c1, v, q }; } else if (!p.great) { const m = s.rings.slice(); m[r] = { ...p, great: true }; const v = value(as(s, m), w) - base, q = v / Math.pow(c2, .8); if (!best || q > best.q) best = { r, great: true, c: c2, v, q }; } } return best; }
export function gainOf(G, s, id, w, st) { // what taking a world would add, and on which ring
  const base = value(s, w); let best = null; const full = !R.free(s);
  for (let r = 0; r < 6; r++) { const there = s.rings[r]; if (!full && there) continue; const m = s.rings.slice(); m[r] = { ...R.arrival(G, s, id, full ? there : null), hp: 1 }; const v = value(as(s, m), w) - base; if (!best || v > best.v) best = { v, at: r, swap: full }; } if (!best) return { v: 0 }; best.v *= liking(st, s.build, id); return best;
}
// What a technology will bring that shows in nothing yet, for a rival choosing one. Often: how many times a year it comes about from year 15 on, counted in eight games of 2027-01-01 (worlds revealed, people born, fights won, raiders beaten); so much a year is weighed like any income. FUTURE: a flat taste for the others, as for the technologies before them.
const OFTEN = { prospectors: ['prospect', 'energy', .6], census: ['census', 'science', 1.45], field: ['field', 'science', .12], salvage: ['salvage', 'energy', .085] }, FUTURE = { jubilee: .07, breakthrough: .05, catchers: .04, veterans: .03, watch: .03, patrons: .03, master: .03, wonders: .03, pageants: .02 };
const later = (s, w, id, base) => { const q = OFTEN[id]; return q ? q[2] * grows(MORE[q[0]], (s.year ?? 0) + 8) * R.lift(s, q[1]) * w[q[1]] / base : 0; };
export function bestTech(s, w, kind) { let best = null; const base = value(s, w), I = read(s); for (const id of s.offer) { const T = R.techBy[id], v = (value(as(s, s.rings, { tech: [...s.tech, id] }), w) - base) / base + ({ survey: .05, settlers: .06, bulk: .07, heralds: .06, drive: .05, flashover: NEW.heat ? .04 : .1, theory: .04, ...FUTURE }[id] ?? 0) + later(s, w, id, base) + (T.tag ? I.n[T.tag] * .015 : 0); if (!best || v > best.v) best = { v, id }; } void kind; return best.id; }
// By Brian's rules a thought is spread over a few steps of the clock, one trial fight or so in each, so that the picture never waits for it (st.whole: in one go). A fight in between ends it: nothing it was weighing up is true any more.
const open = new WeakMap(); export const trials = { n: 0 };
export const think = (G, B) => whole(thinkRun(G, B));
// The same step of a thought, with places to stop where the page may draw a picture first (pace.js). BREATH: such a place inside a piece that otherwise belongs to one step of the clock.
export const BREATH = 'breath';
export function* thinkRun(G, B) {
  if (G.over || G.fight) return; let run = open.get(B); if (run && (G.t < run.t || G.t - run.t > .5 || G.stats.fights.length !== run.fights)) { open.delete(B); run = null; } if (!run && G.t < B.next) return; R.thinking(true);
  try {
    const gauge = latelyRun(G, G.sys[B.side]); while (!gauge.next().done) yield* aside(); if (!B.st.rules && !B.st.mind) return mull(G, B); run ??= { t: G.t, fights: G.stats.fights.length, go: (B.st.mind ?? ponder)(G, B) }; /* mind: another way of thinking altogether, for measuring (standin.js) */ let r;
    do { trials.n = 0; r = run.go.next(); while (!r.done && r.value === BREATH) { const n = trials.n; yield* aside(); trials.n = n; r = run.go.next(); } } while (B.st.whole && !r.done); if (r.done) open.delete(B); else open.set(B, run);
  } finally { R.thinking(false); }
}
function* aside() { const k = R.thinking(false); yield; R.thinking(true, k); } // what was looked up once for this thought is put aside, and is there again afterwards
function mull(G, B) {
  B.next = G.t + .32; const i = B.side, s = G.sys[i], st = B.st; s.nerve = st.dare; const w = want(G, st), own = s.build, inc = () => read(s).tot.energy;
  if (s.offer) R.learn(G, i, bestTech(s, w));
  for (const p of s.probes) if (p.at != null && !p.path.length) R.scout(G, i, p, own?.el);
  if (G.t >= CALL.from && !s.call) { const k = bestCall(s, w, G.rnd()); if (!(chased(G, i) && arms(s, s.rings, { call: { k, lv: 1 } }))) R.setCall(G, i, k); }
  for (const n of G.nodes) if (n.found?.[i] && !n.known[i]) R.survey(G, i, n.id);
  for (const m of s.moons.slice()) { let best = null; const base = value(s, w); for (const { p, r } of live(s)) { if (p.moon || byId[p.id].kinds.includes(m)) continue; const q = s.rings.slice(); q[r] = { ...p, moon: m }; const v = value(as(s, q), w) - base; if (!best || v > best.v) best = { v, r }; } if (best) R.setMoon(G, i, best.r, m); else break; }
  if (G.t > (B.sorted ?? 0)) { B.sorted = G.t + 4; if (st.still) st.still(s, w); else R.order(G, i, sort(s, w).rings); }
  const n = s.at != null ? G.nodes[s.at] : null; let saving = 0;
  if (n && R.takeable(G, i, n.id)) { const g = gainOf(G, s, n.world, w, st), c = R.priceOf(n.world, s); if (g.v > (g.swap ? value(s, w) * .04 : 0)) { if (s.energy >= c) { if (R.capture(G, i, g.at)) { B.sorted = 0; B.goal = null; } } else if ((c - s.energy) / Math.max(1, inc()) < 6) { saving = c; B.goal = { id: n.id, wait: true }; } else B.goal = null; } else if (B.goal?.id === n.id) B.goal = null; }
  const here = R.heartHere(G), gate = R.heartGate(G); if (gate?.side === i && !gate.open && s.at === 0 && G.t + TIME.gate - gate.t < TIME.years - 1) { saving = R.priceOf(G.nodes[0].world, s); B.goal = { id: 0, wait: true }; } // opening the gate of the Heart: it stays, and saves up
  const goal = B.goal && !B.goal.wait && G.nodes[B.goal.id]; if (goal?.world && goal.known[i] && goal.taken < 0 && (R.years(G, s, goal.id) ?? 9) < 5) saving = Math.max(saving, R.priceOf(goal.world, s));
  const still = chased(G, i); /* the first player is after it: nothing that makes it stronger at once */
  if (s.call && s.call.lv < CALL.cost.length && s.energy >= R.callPrice(s)) { const c = R.callPrice(s), v = value(as(s, s.rings, { call: { ...s.call, lv: s.call.lv + 1 } }), w) - value(s, w), q = v / Math.pow(c, .8), o = bestBuild(s, w, still); if (!(still && arms(s, s.rings, { call: { ...s.call, lv: s.call.lv + 1 } })) && !B.goal?.wait && (!o || q > o.q)) R.raiseCall(G, i); }
  const b = R.planets(s) > 1 || G.t > 9 ? bestBuild(s, w, still) : null; if (b && s.energy - b.c >= (B.goal?.wait ? saving : saving ? Math.max(0, saving - inc() * (R.years(G, s, B.goal.id) ?? 0)) : 0)) { if (b.great) R.makeGreat(G, i, b.r); else R.build(G, i, b.r, b.b); }
  if (B.goal?.wait && n?.id === B.goal.id) return;
  if (s.path.length || s.leg) { if (s.hunt == null && B.goal && (gone(G, B.goal) || G.nodes[B.goal.id].taken >= 0 || (B.goal.id && G.nodes[B.goal.id].done) || (!B.goal.id && gate && gate.side !== i))) B.goal = null; else if (s.hunt == null && G.rnd() > .15) return; if (s.hunt != null && G.t < (B.huntTill ?? 0)) return; }
  // Where next?
  const L = read(s).L, hurt = L.reduce((a, x) => a + x.p.hp, 0) / Math.max(1, L.reduce((a, x) => a + x.wall, 0)), base = value(s, w), opts = []; if (hurt < .6 && G.t < TIME.years - 3) return void (s.path.length || R.send(G, i, null));
  for (const x of G.nodes) if (x.seen[i] && x.id !== s.at) { const c = comet(G, s, x, w); if (c) opts.push({ ...c, v: c.v * (.9 + G.rnd() * .2) }); let v = 0, y = null; if (x.world && x.taken < 0 && (!x.heart || G.heart)) { y = R.years(G, s, x.id); if (y == null) continue; if (R.gated(x) && ((gate && gate.side !== i) || G.t + y + TIME.gate > TIME.years - 2)) continue; if (x.known[i]) { const g = gainOf(G, s, x.world, w, st); if (g.v <= base * (g.swap ? .05 : .01)) continue; const wait = Math.max(0, (R.priceOf(x.world, s) - s.energy) / Math.max(1, inc())); v = g.v * Math.min(1, (TIME.years - G.t - y) / 12) * 9 / (4 + Math.max(y, wait)); } else v = base * .2 * (R.free(s) ? 2 : 1) / (1.5 + y); if (x.heart && here) { B.heart ??= G.rnd() < .7 ? 6 : 1.5; v = Math.max(v, base * .1 / (1 + y * .2)) * B.heart; } if (x.guardK && !x.done && !beats(G, s, x, x.heart && here && B.heart > 2 ? -.08 : .1)) continue; }
    else if ((x.type === 'moon' || x.type === 'wreck') && !x.done) { y = R.years(G, s, x.id); if (y == null || y > 9) continue; v = (x.type === 'moon' ? base * .08 * (live(s).some((q) => !q.p.moon) ? 1 : 0) : x.gift * .3 * R.lift(s, 'energy')) * 3 / (1.5 + y); } else if (x.type === 'camp' && !x.done && G.t > 6) { y = R.years(G, s, x.id); if (y == null || y > 7 || hurt < .85 || !beats(G, s, x)) continue; v = (14 + G.t * .4) * R.campLift(G, s, x) * Math.min(1.5, st.war) / (2 + y); } else if (x.type === 'elite') { y = R.years(G, s, x.id); if (y == null || hurt < .85) continue; v = hoped(G, s, x, base, inc(), y, false); if (!v || !beats(G, s, x)) continue; } else if (x.type === 'empty' || x.type === 'beacon' || x.done) { y = R.years(G, s, x.id); if (y == null || x.to.every((q) => G.nodes[q].seen[i])) continue; v = .5 / (1 + y); } if (v > 0) opts.push({ x, v: v * (.9 + G.rnd() * .2), y }); }
  // Or a fight
  if (G.t > 12 && hurt > .85) for (const o of G.sys) if (o !== s && R.calm(s, o) <= 0 && live(o).some((q) => !q.p.dark)) { const d = R.between(s, o), opens = gate?.side === o.side && B.heart > 2; if (d > (opens ? 160 : 75)) continue; /* whoever opens the gate is worth stopping */ const lead = Math.max(...G.sys.map((q) => q.score)), late = G.t > LATE && o.score === lead ? 1 : 0, m = trial(s, o).margin + late * .1; if (m > (o.score === lead ? st.dare - .06 : st.dare) - (opens ? .12 : 0)) { const y = R.reach(G, i, o.side, d); if (y != null) opts.push({ hunt: o.side, v: (o.score * .1 * R.rise(s) * w.prestige / 3 + 10 + base * .22) * (.6 + m) * st.war * (o.score === lead ? 1.4 + late * .8 : 1) * (G.heart && here && B.heart > 2 && (o.at === 0 || o.path.at(-1) === 0) ? (opens ? 5 : 1.8) : 1) / (1 + y * .5), y }); } }
  if (!opts.length) return; const o = opts.sort((a, b2) => b2.v - a.v)[0]; if (o.hunt != null) { if (R.hunt(G, i, o.hunt)) { B.huntTill = G.t + 9; B.goal = null; } } else { B.goal = { id: o.x.id, ...(o.comet ? { comet: true } : {}) }; R.send(G, i, o.x.id); }
}
// A comet, for a system that gets there. What it brings comes at once, so it counts like that much a year for one year in WITS.comet, on the scale of a world: gain a year, less for the years on the way. eager: only for trying other numbers against each other (scripts/galaxy4-probes.mjs --eager).
export function comet(G, s, x, w) { if (!x.comet || COMET.probes) return null; const y = R.years(G, s, x.id); if (y == null || (COMET.life && y > x.comet.till - G.t - .1) || G.t + y > TIME.years - .5) return null; return { x, y, comet: true, v: R.cometFor(s, x.comet.res, G.t + y) * R.lift(s, x.comet.res) * w[x.comet.res] / (s.eager ?? WITS.comet) * 9 / (4 + y) }; }
export const gone = (G, goal) => !!goal.comet && !G.nodes[goal.id].comet; // the comet it was flying for: somebody caught it
// Strong raiders: a legendary world lies behind them, and nobody knows which. So it counts what such a world is worth on the average, less the longer the way or the saving for it takes. away: for a rival that is not leading a place near the leader counts for less (Brian, 2026-12-30: "the people who aren't winning can go to different areas than the person who is winning").
export const SOME = WORLDS.find((w) => w.rarity === 'legendary' && w.id !== HEART).id; // any of them, for the price
export function hoped(G, s, x, base, inc, y, away) {
  const left = TIME.years - G.t, wait = ELITE.free ? 0 : Math.max(0, (R.priceOf(SOME, s) - s.energy) / Math.max(1, inc)); if (Math.max(y, wait) > left - 2) return 0; const v = base * WITS.elite[R.free(s) ? 0 : 1] * Math.min(1, (left - y) / 12) * 9 / (4 + Math.max(y, wait)), top = G.sys.slice().sort((a, b) => b.score - a.score)[0];
  return away && top !== s ? v * WITS.behind * (.5 + .5 * Math.min(1, R.between(x, top) / WITS.away)) : v;
}
const sure = new WeakMap(); // how a fight for a place would go is worked out once every three years
export const beats = (G, s, x, need) => whole(beatsRun(G, s, x, need));
export function* beatsRun(G, s, x, need = .1) { let M = sure.get(s); if (!M) sure.set(s, (M = {})); const q = M[x.id]; if (q && G.t - q.t < 2.4 + (x.id % 5) * .3) return q.v > need; trials.n++; const go = R.guardRun(G, x); let r; while (!(r = go.next()).done) yield BREATH; /* against the guards that stand there, or a stand-in of the same kind, made once a year for everybody */ const v = trial(s, r.value).margin; M[x.id] = { t: G.t, v }; return v > need; }
export { planet };
