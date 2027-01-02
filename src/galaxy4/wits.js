// How the rivals of Tough and Fierce think: today's thinking (brain.js) with Brian's rules of play laid over it (RIVALS-answers.md: the rules in part 3, what each was worth in parts 5 and 6). commons: rare and legendary worlds before a second common; swap: whatever raises Strength most; early: an economy first; heart: the weighted chance; late: fighting first from year WITS.late on (Fierce only); awake: a repair, see there; cross: late in the game no chase is too long (crossFrom); bill: what a world adds to the price of the one it saves for counts as part of its price (Brian, 2026-12-30, billOf). Since 2026-12-31 they find legendary worlds (NEWER in brain.js, part 9 of RIVALS-answers.md): look (Fierce only): its probes fly into the dark too, not only to lights it has seen; mend: a repair, a world whose guards somebody else beat is not forgotten on the way there. Each is a switch in st.rules; with all of them off this plays exactly like brain.js. The rules that did not win are not in here. spend, press, away (at their own place below): three rules on trial since 2027-01-01, with soon and round (a legendary world early, and building on its element) and lines (playing around it as Brian does, lines.js, in the place of round), off in every game. Numbers in data.js, WITS.
import { CALL, CALLINGS, PRICE, SAME, SITE, TIME, WITS, WORK } from './data.js';
import { byId, HEART } from './worlds.js';
import { copy, fresh, live, read, trial } from './core.js';
import { guess, might } from './strength.js';
import { ALWAYS, builds, kept, placed, planOf, stands, worthOf } from './lines.js';
import { arms, as, beatsRun, BREATH, bestBuild, bestCall, bestTech, chased, comet, gone, hoped, PROUD, SOME, sort, SUITS, trials, value, want } from './brain.js';
import * as R from './game.js';

const LATE = TIME.heart, rarity = (id) => byId[id].rarity, commons = (s) => live(s).filter((x) => rarity(x.p.id) === 'common').length;
const kindsOf = (p) => { const w = byId[p.id]; return p.moon && !w.kinds.includes(p.moon) ? [...w.kinds, p.moon] : w.kinds; };
// How many planets carry each trait, without the one that would go.
const held = (s, gone = null) => { const n = {}; for (const { p } of live(s)) if (p !== gone) for (const k of [...kindsOf(p), ...byId[p.id].res]) n[k] = (n[k] ?? 0) + 1; return n; };

// round (Fierce, since 2027-01-02): the elements of the legendary world it holds (the Heart does not count), the one it has most planets of first. It builds on those instead of on the element it set out with.
export function coreOf(s, gone = null) { const n = held(s, gone), L = live(s).filter(({ p }) => p !== gone && p.id !== HEART && rarity(p.id) === 'legendary'); return L.length ? [...new Set(L.flatMap(({ p }) => byId[p.id].kinds))].sort((a, b) => (n[b] ?? 0) - (n[a] ?? 0)) : null; }
// How much it cares for a world: its two favourite traits, as before; but from year WITS.mid on a rare or legendary world is never marked down for lying outside them.
function liking(st, s, id, gone, year) {
  if (st.rules.lines) { const c = s.build && coreOf(s, gone); return likes(st, s, id, gone, year, c ? { ...s.build, el: playing(st, s)?.el ?? c[0] } : s.build); } // lines: the element its line names, or else the world's own; what it earns stays its own choice, the line counts for that in sets
  const core = st.rules.round ? coreOf(s, gone) : null, v = likes(st, s, id, gone, year, core ? { ...s.build, el: core[0] } : s.build); return core && byId[id].kinds.some((k) => core.includes(k)) ? v * WITS.round.pull : v;
}
function likes(st, s, id, gone, year, own) {
  const w = byId[id], k = st.kin, off = 1 / Math.sqrt(k); if (st.mix || !own) return 1; let v = (w.kinds.includes(own.el) ? k : off) * (w.res.includes(own.res) ? k : off);
  if (st.rules.commons && year > WITS.mid && rarity(id) !== 'common') { const n = held(s, gone), fits = w.kinds.some((q) => (n[q] ?? 0) >= 2) || w.res.some((q) => (n[q] ?? 0) >= 3); v = Math.max(v, WITS[rarity(id)][fits ? 0 : 1]); }
  return v;
}

// What taking a world would add, and on which ring. up: how many times the Strength it would make.
export function gainOf(G, s, id, w, st, ahead, no = null) {
  const war = st.rules.late && G.t >= WITS.late, swaps = st.rules.swap || war, lose = war ? WITS.give : WITS.lose;
  const L = st.rules, year = G.t + ahead, base = value(ahead ? as(s, s.rings, { year }) : s, w), m0 = swaps ? guess(s) : 0, full = !R.free(s), few = L.commons && G.t > WITS.mid && full && rarity(id) !== 'common' && commons(s) > 1, P = playing(st, s), stood = P ? stands(P, read(s)) : 0, big = L.lines && rarity(id) === 'legendary', needs = P && G.t > ALWAYS.power[0] ? guess(s) * ALWAYS.power[1] : 0; let best = null, top = null;
  for (let r = 0; r < 6; r++) {
    const there = s.rings[r]; if (!full && there) continue; if (few && rarity(there.id) !== 'common') continue; const m = s.rings.slice(); m[r] = { ...R.arrival(G, s, id, full ? there : null), hp: 1 }; const t = as(s, m, ahead ? { year } : {}), v = value(t, w) - base;
    let on = 0, m1 = 1; if (P) { on = stands(P, read(t)) - stood; if (on > 0 && guess(t) < needs) on = 0; on *= base * nearing(G.t); } if (L.lines) m1 = (big ? worthOf(id, s, read(s), read(t), year) : 1) * (P && full ? kept(P, id, there.id) : 1); // his line: what the change brings it nearer to, what the world itself is worth, and whether it sits on its planets
    const u = v + on, q = { v: u > 0 ? u * liking(st, s, id, full ? there : null, G.t) * m1 : u, raw: v, at: r, swap: full, rings: m, on, m1 }; if (!L.commons) { if (!best || v > best.raw) best = q; } else if (!best || q.v > best.v) best = q;
    if (swaps && full) { q.up = guess(t) / Math.max(1, m0); if (v > -base * lose && (!top || q.up > top.up)) top = q; }
  }
  if (!best) return { v: 0 }; if (!L.commons) best.v = best.raw * liking(st, s, id, null, G.t);
  if (few && best.v < base * .06 && best.raw > -base * WITS.few) best.v = base * (rarity(id) === 'legendary' ? .16 : .08);
  if (top && top.up > WITS.up && !(no?.[id] > G.t)) { const v = (base * WITS.pull * Math.min(1.2, Math.log(top.up)) + top.on) * top.m1; if (v > best.v) best = { ...top, v, sure: false }; }
  return best;
}
// The guess misjudges some combinations, so the new system has to beat the old one in a trial fight.
const better = (s, g) => { const a = fresh(copy(as(s, g.rings))), b = fresh(copy(s)); return trial(a, b).margin > 0; };

// Late: every building that only earns can give way to one that fights, when the Energy is there for it.
function arm(G, i, s, keep, lean = null) {
  const purse = s.energy - keep, m0 = guess(s); let best = null;
  for (const { p, r } of live(s)) { if (p.dark || !p.b || ['arsenal', 'relay', 'bastion'].includes(p.b)) continue; const c1 = R.buildPrice(s, p), c2 = c1 + (SAME.on ? R.workPrice(s, true, WORK.first) : R.buildPrice(s, p, true) * (SITE.on ? 1 : 1.15)); if (purse < c1) continue; for (const b of ['arsenal', 'relay', 'bastion']) { const m = s.rings.slice(), great = purse >= c2; m[r] = { ...p, b, great }; const t = as(s, m), up = guess(t) / Math.max(1, m0), q = lean && up > 1 ? 1 + (up - 1) * lean(r, b) : up; if (!best || q > best.q) best = { r, b, up, q, great, rings: m }; } }
  if (!best || best.up < WITS.arm || !better(s, best)) return false; R.raze(G, i, best.r); if (!R.build(G, i, best.r, best.b)) return false; if (best.great) R.makeGreat(G, i, best.r); return true;
}

// Rules of kickoff 74 (2027-01-01), each a switch. soon and round are on for Fierce since 2027-01-02 (SOON in brain.js); spend, press and away are on trial, in no difficulty (TRIED). How much each is worth stands in part 11 of RIVALS-answers.md.
// spend: from WITS.spend.from on, Energy it has no use for (what lies there beyond what it saves for and WITS.spend.years of its earnings) goes into Strength at once: a building that only earns gives way to one that fights, as it does late in the game anyway. Never while anybody is after it: whoever sets off because he is stronger must find the Strength he saw, unless it changes by something he can see, like a world taken (Brian, 2027-01-01).
const idle = (s, keep, inc) => s.energy - keep > inc * WITS.spend.years;
// press: from WITS.press.from on the strongest of all rivals goes for whoever leads in Prestige (or comes next, if it leads itself), when it expects to win and is there in time. Before that year the rule does nothing, so that nobody gains from coming early.
export function pressing(G, i) {
  if (G.t < WITS.press.from) return null; const s = G.sys[i], all = G.sys.map((q) => might(q)); if (G.sys.some((q) => q.side && q !== s && all[q.side] > all[i])) return null;
  const o = G.sys.filter((q) => q !== s && live(q).some((x) => !x.p.dark)).sort((a, b) => b.score - a.score)[0]; if (!o || R.calm(s, o) > 0 || all[i] < all[o.side] * WITS.press.over) return null; if (trial(s, o).margin <= WITS.press.dare) return null;
  const y = R.reach(G, i, o.side, R.between(s, o), true); return y == null || y > WITS.press.years ? null : o;
}
// away: when a stronger system is coming for it and it expects to lose, it leaves for a place that it reaches well before the other: for the best of what it could do there, or else simply out of reach.
export function coming(G, s) { for (const o of G.sys) { if (o === s || !live(o).some((x) => !x.p.dark) || R.calm(s, o) > WITS.leave.near) continue; const end = o.path.length ? G.nodes[o.path.at(-1)] : null; if (o.hunt !== s.side && !(end && s.at != null && Math.hypot(end.x - s.x, end.y - s.y) < 12)) continue; if (trial(s, o).margin >= 0) continue; const y = R.reach(G, o.side, s.side, R.between(s, o), true); if (y != null && y <= WITS.leave.near) return { o, y }; } return null; }
export function refuge(G, s, o) { // the place it gains most ground by, among those not too far off; a world it can take there, or a moon, counts as a little more ground
  let best = null; const from = R.between(s, o), near = G.nodes.filter((n) => n.seen[s.side] && n.id !== s.at && !(n.guardK && !n.done) && !(n.heart && R.gated(n))).map((n) => ({ n, a: R.between(s, n), b: R.between(o, n) })).filter((x) => x.a < WITS.leave.far && x.b - x.a > from * .3).sort((a, b) => (b.b - b.a) - (a.b - a.a)).slice(0, 8);
  for (const x of near) { const y = R.years(G, s, x.n.id), z = R.years(G, o, x.n.id); if (y == null || z == null || z - y < WITS.leave.lead) continue; const v = z - y + (x.n.world && x.n.taken < 0 && x.n.known[s.side] && R.priceOf(x.n.world, s) <= s.energy ? 1.5 : (x.n.type === 'moon' || x.n.type === 'wreck') && !x.n.done ? .7 : 0); if (!best || v > best.v) best = { v, id: x.n.id }; } return best?.id ?? null;
}

// The Heart: a weighted chance, drawn for all rivals at the same moment, and again every few years for those who stayed away, for as long as nobody has it. The strongest goes if nobody else would.
export function drawHeart(G, sides, set) {
  const S = G.sys.map((s) => might(s)), T = WITS.heart[set ?? WITS.hearts], go = {}; let any = false;
  for (const i of sides) { const r = S[i] / Math.max(1, ...S.filter((_, j) => j !== i)), p = r > WITS.clear ? T.clear : r > 1 / WITS.clear ? T.close : T.weak; go[i] = G.rnd() < p; any ||= go[i]; }
  if (!any) go[sides.slice().sort((a, b) => S[b] - S[a])[0]] = true; return go;
}

// The world it saves for: the best rare or legendary one it knows, as long as it can be paid for within a few years. With the climbing price every other world it takes first makes that one dearer.
export function* dream(G, B, s, w, st, ahead, inc) {
  if (B.dream && G.t < B.dream.till) return B.dream; let best = null; const few = st.rules.commons && (R.free(s) || commons(s) > 1), swap = ((st.rules.swap && G.t > WITS.mid) || (st.rules.late && G.t >= WITS.late)) && !R.free(s); if (few || swap) for (const n of G.nodes) if (n.world && !R.gated(n) && n.taken < 0 && n.known[s.side] && (swap || rarity(n.world) !== 'common') && !(n.hold?.[s.side] > G.t)) { yield BREATH; const y = R.years(G, s, n.id), c = R.priceOf(n.world, s), wait = (c - s.energy) / Math.max(1, inc); if (y == null || y > 14 || wait > WITS.save) continue; const g = gainOf(G, s, n.world, w, st, ahead, B.no), v = g.v / (4 + Math.max(y, wait)); if (g.v > 0 && (!best || v > best.v) && (!n.guardK || n.done || (yield* beatsRun(G, s, n)))) best = { id: n.id, c, v, gain: g.v, world: n.world }; }
  return (B.dream = { ...best, till: G.t + 1.5 });
}

// soon (Fierce, since 2027-01-02; Brian, 2027-01-01: rivals do not "play around buying Legendaries early enough"): a rival that has none yet picks the legendary world it can have soonest for what it brings, among those it knows and whose guards it beats, and then buys only what does not put that off. It leaves when the Energy will be there on arrival. No world counts double for it: that was taken out by his word.
export function* aim(G, B, s, w, st, ahead, inc) {
  const A = WITS.soon; if (G.t < A.from || G.t > A.till || R.planets(s) < A.planets || live(s).some(({ p }) => rarity(p.id) === 'legendary')) return (B.aim = null); if (B.aim && G.t < B.aim.till && G.nodes[B.aim.id].taken < 0) return B.aim; let best = null;
  for (const n of G.nodes) if (n.world && n.taken < 0 && n.known[s.side] && rarity(n.world) === 'legendary' && !R.gated(n) && n.world !== HEART && !(n.hold?.[s.side] > G.t)) { yield BREATH; const y = n.id === s.at ? 0 : R.years(G, s, n.id), c = R.priceOf(n.world, s), wait = Math.max(0, (c - s.energy) / Math.max(1, inc)); if (y == null || Math.max(y, wait) > A.save) continue; const g = gainOf(G, s, n.world, w, st, ahead, B.no), v = g.v / (4 + Math.max(y, wait)); if (g.v > 0 && (!best || v > best.v) && (!n.guardK || n.done || (yield* beatsRun(G, s, n)))) best = { id: n.id, world: n.world, v, y }; }
  return (B.aim = best && { ...best, till: G.t + 1 });
}
// May it spend so much now and still have that world about as soon? up: what the purchase adds to that world's price.
const spares = (G, s, B, inc, cost, up = 0) => { const a = B.aim; if (!a) return true; const c = R.priceOf(a.world, s), T = Math.max(a.y, (c - s.energy) / Math.max(1, inc)); return s.energy - cost + inc * (T + WITS.soon.slack) >= c + up; };
// What a world really costs: its price, and what it adds to the price of the world this rival saves for.
export const billOf = (s, B, id) => { const c = R.priceOf(id, s), d = B.dream; return !B.st.rules.bill || !PRICE.climb || d?.id == null || d.world === id ? c : c + R.priceOf(d.world, s, PRICE[rarity(id)]) - R.priceOf(d.world, s); };
// Taking this one first is worth it if both can be paid now, or if it brings more for its Energy than the other would.
const first = (s, B, id, g) => { const d = B.dream; if (!B.st.rules.bill || !PRICE.climb || d?.id == null || d.world === id || !g.swap && rarity(id) !== 'common') return true; const c = billOf(s, B, id); return s.energy >= c + d.c || g.v / c > WITS.bill * d.gain / d.c; };

// Late in the game standing far away is no longer safe (Brian, 2026-12-28): from this year on a rival goes after anybody it expects to beat, however long the chase, if it gets there before the end and the fight is worth the years. Another year for each rival and each game, so that there is no number to learn. It hangs on the map's own number and draws from no other chance, so nothing else in a game moves because of it; it is told nowhere.
export function crossFrom(G, i) { let h = Math.imul(G.seed ^ Math.imul(i + 1, 0x9e3779b1), 0x85ebca6b); h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35); h = Math.imul(h ^ (h >>> 16), 0x27d4eb2f); return WITS.cross[0] + ((h ^ (h >>> 15)) >>> 0) / 2 ** 32 * WITS.cross[1]; }
// What a long chase has to win: the Prestige that the years on the way would make, in its own system or in the average one.
export function worthIt(G, s, o, y) { const a = G.sys.map((q) => read(q).tot.prestige * (1 + R.boost(G, q))); return o.score * R.stake(G, o) * R.rise(s) >= y * WITS.worth * Math.max(a[s.side], a.reduce((x, q) => x + q, 0) / a.length); }

// lines, on trial (Brian, 2027-01-01): a rival that holds a legendary world, or has soon set on one, plays his line for it (lines.js) in what it values among worlds and moons, who goes on which ring, its calling and what it builds. It takes the place of round. PLANS: what each system plays, worked out anew with every thought.
const nearing = (t) => { const { pull: [a, b], years: [x, y] } = WITS.lines; return a + (b - a) * Math.max(0, Math.min(1, (t - x) / (y - x))); };
const PLANS = new WeakMap(), playing = (st, s) => (st.rules.lines ? PLANS.get(s) ?? null : null);
const replan = (G, B, s) => { if (!B.st.rules.lines) return null; PROUD.add(s); const P = planOf(s, G.t, B.aim?.world); if (P) PLANS.set(s, P); else PLANS.delete(s); return P; };

export function* ponder(G, B) {
  B.next = G.t + .32; const i = B.side, s = G.sys[i], st = B.st, L = st.rules, own = s.build, inc = () => read(s).tot.energy * (1 + R.boost(G, s, 'energy')), young = L.early && G.t < WITS.early, ahead = young ? WITS.ahead : 0;
  if (L.heart && !(G.suitors ??= []).includes(i)) G.suitors.push(i);
  const w = want(G, st); if (young) w.prestige *= WITS.prestige; const lead = Math.max(...G.sys.map((q) => q.score)), left = TIME.years - G.t, war = L.late && G.t >= WITS.late, end = L.late && left <= WITS.end;
  if (L.soon && G.t < WITS.soon.till && !live(s).some(({ p }) => rarity(p.id) === 'legendary')) w.energy *= WITS.soon.energy; // the first one is paid in Energy, so until then Energy comes first
  s.nerve = war ? WITS.dare : st.dare; if (war) w.might *= WITS.war;
  let P = replan(G, B, s); const lean = L.lines ? (r, b) => (P ? builds(P, s, r, b) : 1) : null, near = (q) => (P ? value(s, w) * nearing(G.t) * stands(P, read(q)) : 0);
  if (s.offer) R.learn(G, i, bestTech(s, w));
  for (const p of s.probes) if (p.at != null && !p.path.length) R.scout(G, i, p, own?.el, !!L.look);
  if (G.t >= CALL.from && !s.call) { const luck = G.rnd(); if (P?.call) R.setCall(G, i, P.call); else if (L.early) { const n = { energy: 0, food: 0, science: 0 }; for (const x of read(s).on) for (const k in n) n[k] += (x.earn[k] ?? 0) * w[k]; R.setCall(G, i, SUITS[Object.keys(n).sort((a, b) => n[a] - n[b])[0]]); } else R.setCall(G, i, bestCall(s, w, luck)); }
  for (const n of G.nodes) if (n.found?.[i] && !n.known[i]) R.survey(G, i, n.id);
  for (const m of s.moons.slice()) { let best = null; const base = value(s, w) + near(s); for (const { p, r } of live(s)) { if (p.moon || byId[p.id].kinds.includes(m)) continue; const q = s.rings.slice(); q[r] = { ...p, moon: m }; const t = as(s, q), v = value(t, w) + near(t) - base; if (!best || v > best.v) best = { v, r }; } if (best) R.setMoon(G, i, best.r, m); else break; }
  if (G.t > (B.sorted ?? 0)) { B.sorted = G.t + 4; if (st.still) st.still(s, w); else R.order(G, i, sort(s, w, P && ((q) => value(s, w) * WITS.lines.place * placed(P, read(q)))).rings); yield BREATH; }

  const n = s.at != null ? G.nodes[s.at] : null, price = (id) => R.priceOf(id, s); let saving = 0, hoard = 0;
  const here = R.heartHere(G), gate = R.heartGate(G), core = L.heart && here;
  if (core && G.t >= (G.drawn ?? WITS.decide)) { const now = drawHeart(G, G.suitors, st.heart); G.hearts = G.hearts ? Object.fromEntries(G.suitors.map((j) => [j, G.hearts[j] || now[j]])) : now; G.drawn = Math.max(TIME.heart, G.t) + WITS.again; } const mine = core && G.hearts?.[i];
  if (L.soon) yield* aim(G, B, s, w, st, ahead, inc()); else B.aim = null;
  P = replan(G, B, s);
  if (n && R.takeable(G, i, n.id)) {
    let g = gainOf(G, s, n.world, w, st, ahead, B.no); const c = price(n.world); if (g.sure === false && B.passed !== n.world) { if (better(s, g)) B.passed = n.world; else { (B.no ??= {})[n.world] = G.t + 6; g = gainOf(G, s, n.world, w, st, ahead, B.no); } }
    const fits = !B.aim || n.id === B.aim.id || R.planets(s) < WITS.soon.few || spares(G, s, B, inc(), c, R.priceOf(B.aim.world, s, PRICE[rarity(n.world)]) - R.priceOf(B.aim.world, s)); // soon: another world only if that one is not put off
    if (fits && g.v > (g.swap ? value(s, w) * (L.commons && s.energy > c * 2 ? .008 : .04) : 0) && first(s, B, n.world, g)) { if (s.energy >= c) { if (R.capture(G, i, g.at)) { B.sorted = 0; B.goal = null; P = replan(G, B, s); } } else if ((c - s.energy) / Math.max(1, inc()) < 6) { saving = c; B.goal = { id: n.id, wait: true }; } else B.goal = null; } else if (B.goal?.id === n.id) B.goal = null;
  }
  if (gate?.side === i && !gate.open && s.at === 0 && G.t + TIME.gate - gate.t < TIME.years - 1) { saving = price(G.nodes[0].world); B.goal = { id: 0, wait: true }; } // opening the gate of the Heart: it stays, and saves up
  if (L.awake && B.goal?.wait && !(n && n.id === B.goal.id && (n.id ? R.takeable(G, i, n.id) : gate?.side === i || R.takeable(G, i, 0) || (mine && !G.heart)))) B.goal = null; // it never waits for a world that somebody else took
  // On its way to the Heart, to stand there when it opens
  if (mine && !G.heart && s.hunt == null) { const y = s.at === 0 ? 0 : R.years(G, s, 0); if (y != null) { if (G.t + y >= TIME.heart - WITS.before - 3) saving = Math.max(saving, price(HEART)); if (G.t + y >= TIME.heart - WITS.before) { if (s.at === 0) B.goal = { id: 0, wait: true }; else if (B.goal?.id !== 0 || (!s.path.length && !s.leg)) { B.goal = { id: 0 }; R.send(G, i, 0); } } } }
  const goal = B.goal && !B.goal.wait && G.nodes[B.goal.id]; if (goal?.world && goal.known[i] && goal.taken < 0 && (R.years(G, s, goal.id) ?? 9) < 5) saving = Math.max(saving, price(goal.world)); if (goal?.type === 'elite' && (R.years(G, s, goal.id) ?? 9) < 5) saving = Math.max(saving, price(SOME));
  if ((L.commons || L.swap || war) && G.t > WITS.from) { const d = yield* dream(G, B, s, w, st, ahead, inc()); if (d.id != null && G.nodes[d.id].taken < 0) hoard = d.c; }
  yield BREATH;
  const spare = (c) => spares(G, s, B, inc(), c);
  const still = chased(G, i); /* the first player is after it: nothing that makes it stronger at once */
  if (s.call && s.call.lv < CALL.cost.length && s.energy >= R.callPrice(s)) { const c = R.callPrice(s), v = value(as(s, s.rings, { call: { ...s.call, lv: s.call.lv + 1 } }), w) - value(s, w), q = v / Math.pow(c, .8), o = bestBuild(s, w, still, lean); if (!(still && arms(s, s.rings, { call: { ...s.call, lv: s.call.lv + 1 } })) && !B.goal?.wait && spare(c) && s.energy - c >= hoard && (!o || q > o.q)) R.raiseCall(G, i); }
  const b = R.planets(s) > 1 || G.t > 9 ? bestBuild(s, w, still, lean) : null; if (b && spare(b.c) && s.energy - b.c >= Math.max(hoard, B.goal?.wait ? saving : saving ? Math.max(0, saving - inc() * (R.years(G, s, B.goal?.id ?? 0) ?? 0)) : 0)) { if (b.great) R.makeGreat(G, i, b.r); else R.build(G, i, b.r, b.b); }
  if (war && !still && G.t > (B.armed ?? 0) && left > 3) { yield; if (chased(G, i)) { /* the chase began in this very moment */ } else if (!arm(G, i, s, Math.max(saving, hoard), lean)) B.armed = G.t + 2; else B.sorted = 0; }
  if (L.spend && !war && !G.sys.some((o) => o.hunt === i) && G.t >= WITS.spend.from && G.t > (B.armed ?? 0) && !b && idle(s, Math.max(saving, hoard), inc())) { yield; if (G.sys.some((o) => o.hunt === i)) { /* somebody set off after it in this very moment */ } else if (!arm(G, i, s, Math.max(saving, hoard))) B.armed = G.t + 2; else B.sorted = 0; }
  if (L.away && G.t > (B.looked ?? 0) && !(gate?.side === i && !gate.open && s.at === 0)) { B.looked = G.t + WITS.leave.every; const c = coming(G, s); if (c) { yield; const id = refuge(G, s, c.o); if (id != null) { s.hunt = null; B.goal = null; B.gone = G.t + WITS.leave.stay; if (s.path.at(-1) !== id) R.send(G, i, id); return; } } }
  if (L.away && G.t < (B.gone ?? 0) && (s.path.length || s.leg)) return;
  if (L.press && s.hunt == null && G.t > (B.pressed ?? 0) && !(gate?.side === i && !gate.open)) { B.pressed = G.t + WITS.press.every; yield; const whole = read(s).L, o = whole.reduce((a, x) => a + x.p.hp, 0) > WITS.press.rest * whole.reduce((a, x) => a + x.wall, 0) ? pressing(G, i) : null; if (o && R.hunt(G, i, o.side)) { B.huntTill = G.t + WITS.press.years + 2; B.goal = null; return; } }
  if (B.goal?.wait && n?.id === B.goal.id) return;
  if (s.path.length || s.leg) { if (s.hunt == null && B.goal && (gone(G, B.goal) || G.nodes[B.goal.id].taken >= 0 || (B.goal.id && G.nodes[B.goal.id].done && !(L.mend && G.nodes[B.goal.id].world)) || (!B.goal.id && gate && gate.side !== i))) B.goal = null; else if (s.hunt == null && (mine && B.goal?.id === 0 || G.rnd() > .15)) return; if (s.hunt != null && G.t < (B.huntTill ?? 0)) return; }

  if (B.aim && s.hunt == null && B.aim.id !== s.at && !(mine && G.t > WITS.decide) && G.nodes[B.aim.id].taken < 0) { const y = R.years(G, s, B.aim.id); if (y != null && (R.priceOf(B.aim.world, s) - s.energy) / Math.max(1, inc()) <= y + WITS.soon.slack) { B.goal = { id: B.aim.id }; R.send(G, i, B.aim.id); return; } } // soon: time to leave

  yield; // the thought goes on in the next step of the clock (think in brain.js)
  // Where next?
  const I = read(s).L, base = value(s, w), hurt = I.reduce((a, x) => a + x.p.hp, 0) / Math.max(1, I.reduce((a, x) => a + x.wall, 0)), opts = []; if (hurt < (war ? WITS.rest : .6) && left > 3) return void (s.path.length || R.send(G, i, null));
  let keen = L.heart ? !!mine : B.heart > 2, pull = L.heart ? (keen ? 6 : 0) : B.heart;
  for (const x of G.nodes) if (x.seen[i] && x.id !== s.at) {
    if (trials.n > 0) yield; else yield BREATH;
    const cm = comet(G, s, x, w); if (cm) opts.push({ ...cm, v: cm.v * (.9 + G.rnd() * .2) });
    let v = 0, y = null, gn = null;
    if (x.world && x.taken < 0 && (!x.heart || G.heart)) {
      y = R.years(G, s, x.id); if (y == null) continue; if (R.gated(x) && ((gate && gate.side !== i) || G.t + y + TIME.gate > TIME.years - 2)) continue;
      if (x.known[i]) { const g = gainOf(G, s, x.world, w, st, ahead, B.no); gn = g; const c = billOf(s, B, x.world); if (g.v <= base * (g.swap ? (L.commons && s.energy > c * 2 ? .01 : .05) : .01)) continue; if (!first(s, B, x.world, g)) continue; const wait = Math.max(0, (c - s.energy) / Math.max(1, inc())); v = g.v * Math.min(1, (left - y) / 12) * 9 / (4 + Math.max(y, wait)); if (L.commons && G.t > WITS.mid && R.free(s) && rarity(x.world) === 'common' && !(g.on > 0)) v *= WITS.hold; } else v = base * .2 * (R.free(s) ? 2 : 1) / (1.5 + y);
      if (x.heart && here) { if (!L.heart) { pull = B.heart ??= G.rnd() < .7 ? 6 : 1.5; keen = pull > 2; } if (!pull) continue; v = Math.max(v, base * .1 / (1 + y * .2)) * pull; }
      if (x.guardK && !x.done && !(yield* beatsRun(G, s, x, x.heart && here && pull > 2 ? -.08 : .1))) continue;
    } else if ((x.type === 'moon' || x.type === 'wreck') && !x.done) { y = R.years(G, s, x.id); if (y == null || y > 9) continue; v = (x.type === 'moon' ? base * .08 * (P?.moons ?? 1) * (live(s).some((q) => !q.p.moon) ? 1 : 0) : x.gift * .3 * R.lift(s, 'energy')) * 3 / (1.5 + y); }
    else if (x.type === 'camp' && !x.done && G.t > 6) { y = R.years(G, s, x.id); if (y == null || y > 7 || hurt < .85 || !(yield* beatsRun(G, s, x))) continue; v = (14 + G.t * .4) * R.campLift(G, s, x) * Math.min(1.5, st.war) / (2 + y); if (end) v *= .5; }
    else if (x.type === 'elite') { y = R.years(G, s, x.id); if (y == null) continue; v = hoped(G, s, x, base, inc(), y, L.commons); if (!v || !(yield* beatsRun(G, s, x))) continue; }
    else if (x.type === 'empty' || x.type === 'beacon' || x.done) { y = R.years(G, s, x.id); if (y == null || x.to.every((q) => G.nodes[q].seen[i])) continue; v = .5 / (1 + y); }
    if (v > 0) opts.push({ x, v: v * (.9 + G.rnd() * .2), y, g: gn });
  }
  // Or a fight
  const cross = !!L.cross && G.t >= crossFrom(G, i), far = cross ? 1e9 : war ? WITS.far : 75; // the trial fight counts its wounds, so late it need not be whole again first
  if (G.t > 12 && hurt > (war ? WITS.rest : .85)) for (const o of G.sys) if (o !== s && R.calm(s, o) <= 0 && live(o).some((q) => !q.p.dark)) {
    const d = R.between(s, o), opens = gate?.side === o.side && keen; if (d > (opens && !cross ? 160 : far)) continue; /* whoever opens the gate is worth stopping */ if (trials.n++ > 0) { yield; trials.n = 1; }
    const late = G.t > LATE && o.score === lead ? 1 : 0, m = trial(s, o).margin + late * .1, dare = war ? WITS.dare : st.dare; if (!(m > (o.score === lead ? dare - .06 : dare) - (opens ? .12 : 0))) continue; if (cross) yield; const y = R.reach(G, i, o.side, d, cross); if (y == null || (y > R.LONG && !worthIt(G, s, o, y))) continue;
    let v = (o.score * .1 * R.rise(s) * w.prestige / 3 + 10 + base * .22) * (.6 + m) * st.war * (o.score === lead ? 1.4 + late * .8 : 1) / (1 + y * .5);
    if (P) v *= P.fights; if (war) v = Math.max(v, o.score * R.stake(G, o) * R.rise(s) * w.prestige * (.7 + .3 * Math.min(1, m * 2)) * 9 / Math.max(5, left) / (3 + y));
    if (G.heart && here && keen && (o.at === 0 || o.path.at(-1) === 0)) v *= opens ? 5 : 1.8; opts.push({ hunt: o.side, v, y });
  }
  if (!opts.length) return; const o = opts.sort((a, b2) => b2.v - a.v)[0]; if (o.hunt != null) { if (R.hunt(G, i, o.hunt)) { B.huntTill = G.t + 9; B.goal = null; } } else { if (o.g?.sure === false && B.passed !== o.x.world) { yield; if (better(s, o.g)) B.passed = o.x.world; else { (B.no ??= {})[o.x.world] = G.t + 6; B.next = G.t + .1; return; } } B.goal = { id: o.x.id, ...(o.comet ? { comet: true } : {}) }; R.send(G, i, o.x.id); }
}
