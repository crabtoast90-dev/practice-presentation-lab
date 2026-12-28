// What a system earns in a year and how it fights. No picture in here. Everything adds up in one list, so the page can always say why a number is what it is.
// A system: { side, rings: [planet or null] x 6, hub: { pop, food }, tech: [ids], fav, call: { k, lv } or null }. A planet: { id, b: building or null, great, moon, pop, food, took, hp, armour, burn, charge, over, dark, lap, n: strikes made in this fight, fast: how much faster than usual it turns just now }.
import { CALLINGS, SIX, RINGS, HOME, KINDS, RES, BURN, ARMOUR, MEND, CHARGE, ECHO, RELAY, ADDS, FOUNDRY, BUILD, HULL, FIGHT, POP, HUB, TWO, ONES } from './data.js';
import { byId } from './worlds.js';
import { techBy } from './tech.js';

export const planet = (id, more = {}) => ({ id, b: null, great: false, moon: null, pop: 1, food: 0, took: 0, hp: 0, armour: 0, burn: 0, charge: 0, over: 0, dark: 0, lap: 0, ...more });
export const live = (sys) => sys.rings.map((p, r) => (p ? { p, r } : null)).filter(Boolean);
export const worldOf = (p) => p.w ?? byId[p.id];                    // raiders carry their own description
export const RK = Object.keys(RES), EK = Object.keys(KINDS);
const TECHFX = new Map(); // what a set of technologies adds up to
function techs(list = []) { const key = list.join(); let F = TECHFX.get(key); if (F) return F; F = { n: list.length, earn: {}, quick: {}, el: {} }; for (const id of list) for (const [k, v] of Object.entries(techBy[id].fx)) if (Array.isArray(v)) F[k][v[0]] = (F[k][v[0]] ?? 0) + v[1]; else F[k] = k === 'speed' ? (F[k] ?? 1) * v : (F[k] ?? 0) + v; TECHFX.set(key, F); return F; }

// What technologies add comes last and counts on everything a place puts out, whatever it is made of (Brian, 2026-12-25: "It should apply to all output, all technologies with % bonuses should work this way"). Each takes its share of what it finds, so two of them also count on each other.
const onAll = (T, pop) => { const o = []; if (T.metro && pop >= 10) o.push(['Metropolis', T.metro]); if (T.all) o.push(['Arcologies', T.all]); if (T.theory) o.push(['Applied Theory', T.theory * T.n]); return o; };
const onRes = (T, k, know) => (T.earn[k] ? know.filter((t) => t.fx.earn?.[0] === k).map((t) => [t.name, t.fx.earn[1]]) : []), times = (L) => L.reduce((a, q) => a * (1 + q[1]), 1);

// Everything about a system that only changes when something is moved, built, learned, born, knocked out or returns. Kept until dirty. year: how old the game is, for traits that grow with age.
export function read(sys) {
  if (sys.info && !sys.dirty) return sys.info; const L = [], T = techs(sys.tech), know = (sys.tech ?? []).map((id) => techBy[id]), year = sys.year ?? 0, bare = !!sys.bare; // bare: only what a fight needs, for trial fights (nothing about earning)
  sys.rings.forEach((p, r) => { if (!p) return; const w = worldOf(p); L.push({ p, r, w, k: p.moon && !w.kinds.includes(p.moon) ? [...w.kinds, p.moon] : w.kinds, i: L.length }); });
  const on = L.filter((x) => !x.p.dark), rule = {}; for (const x of on) for (const a of x.w.rules) rule[a] = x.p.id;
  const n = {}; for (const k of EK) n[k] = 0; for (const k of RK) n[k] = 0; for (const x of on) { for (const k of x.k) n[k]++; for (const k of x.w.res) n[k]++; }
  const fires = n.heat + n.cold, famed = n.prestige; // counted as they are, before anything makes them count for more
  if (rule.double) for (const k in n) if (n[k]) n[k]++;
  const step = rule.prism ? 1 : 0, sets = {}; if (sys.held) Object.assign(sets, sys.held); /* in a fight: the sets it went in with (Brian, 2026-12-28: "you should maintain what you went into the combat with") */ else for (const k in n) sets[k] = n[k] ? Math.min(3, (n[k] >= 6 ? 3 : n[k] >= 4 ? 2 : n[k] >= 2 ? 1 : 0) + step) : 0;
  on.forEach((x, i) => { x.j = i; x.near = rule.gate ? on.filter((y) => y !== x) : [on[i - 1], on[i + 1]].filter(Boolean); });
  const has = (y, k) => y.k.includes(k) || y.w.res.includes(k), each = sets.food > 2 ? SIX.fold : sets.food > 1 ? TWO.fold : POP.each, tot = RK.reduce((a, k) => ((a[k] = 0), a), {}); const call = sys.call && sys.hub ? { ...CALLINGS[sys.call.k], k: sys.call.k, lv: sys.call.lv, v: CALLINGS[sys.call.k].per[sys.call.lv - 1] * sys.hub.pop } : null; let crowd = sys.hub?.pop ?? 0; for (const x of on) crowd += x.p.pop;
  for (const x of L) {
    const { w, p } = x, near = x.near ?? [], out = x === on.at(-1), inn = x === on[0], E = [], C = [], H = [], people = (p.pop - 1) * each, big = p.great; x.front = out;
    const both = (t, A) => { if (t.near && near.some((y) => has(y, t.near[0]))) A.push([`beside ${name(t.near[0])}`, t.near[1]]); if (t.city && p.pop >= t.city[0]) A.push([`${t.city[0]} people or more`, t.city[1]]); if (t.many) { const m = on.filter((y) => y !== x && has(y, t.many[0])).length; if (m) A.push([`${m} other ${name(t.many[0])}`, t.many[1] * m]); } };
    x.home = !!rule.prism || RINGS[x.r].zone === w.climate;
    if (people) { const t = `${p.pop} people`; E.push([t, people]); C.push([rule.levy ? `${t}, twice` : t, people * (rule.levy ? 2 : 1)]); H.push([rule.haven ? `${t}, twice` : t, people * (rule.haven ? ONES.haven : 1)]); }
    if (w.eco && !bare) { const t = w.eco; if (x.home) E.push(['at home', HOME + (T.home ?? 0)]); both(t, E); if (t.inner && inn) E.push(['innermost', t.inner]); if (t.outer && out) E.push(['outermost', t.outer]); if (t.age) { const a = Math.min(1, t.age * Math.max(0, year - p.took)); if (a > .005) E.push(['its years with you', a]); } if (rule.crowd) E.push([byId[rule.crowd].name, crowd * .01]); if (rule.swell && T.n) E.push([byId[rule.swell].name, ONES.swell * T.n]); for (const y of near) { if (y.w.eco?.lend) E.push([`beside ${y.w.name}`, y.w.eco.lend]); if (y.p.b === 'foundry' && y.p.great) E.push([`${y.w.name}'s Great Foundry`, .3]); } }
    const t = w.war; both(t, C); if (t.front && out) C.push(['outermost', t.front]); if (p.b === 'arsenal') C.push([big ? 'Great Arsenal' : 'Arsenal', big ? 1.25 : .7]); if (rule.trophy && sys.won) C.push([`${sys.won} ${sys.won === 1 ? 'victory' : 'victories'}`, ONES.trophy * sys.won]); if (rule.temper && fires) C.push([byId[rule.temper].name, ONES.temper * fires]); if (rule.renown && famed) C.push([byId[rule.renown].name, ONES.renown * famed]); if (rule.winters) { const v = Math.min(ONES.winters[1], ONES.winters[0] * Math.max(0, year - p.took)); if (v > .005) C.push([byId[rule.winters].name, v]); } if (call?.k === 'arms') C.push(['War Council', call.v]); if (x.k.includes('light') && sets.light) C.push(['two Light', TWO.light]); if (x.k.includes('shadow') && sets.shadow) C.push(['two Shadow', TWO.shadow]); for (const y of near) if (y.w.war.lend) C.push([`beside ${y.w.name}`, y.w.war.lend]);
    if (t.hull) H.push(['its trait', t.hull]); if (p.b === 'bastion') H.push([big ? 'Great Bastion' : 'Bastion', big ? 3 : 1.5]); if (call?.k === 'shield') H.push(['Citadel', call.v]); for (const y of near) { if (y.w.war.shelter) H.push([`beside ${y.w.name}`, y.w.war.shelter]); if (y.p.b === 'bastion' && y.p.great) H.push([`${y.w.name}'s Great Bastion`, .4]); }
    const sum = (A) => 1 + A.reduce((a, q) => a + q[1], 0); x.E = E; x.C = C; x.H = H; const e = sum(E), all = onAll(T, p.pop); if (!bare) x.M = Object.fromEntries(RK.map((k) => [k, [...onRes(T, k, know), ...all]])); x.MC = [...(T.strike ? [['Siege Craft', T.strike]] : []), ...x.k.filter((k) => T.el[k]).map((k) => ['First Light', T.el[k]]), ...all.filter((q) => q[0] === 'Metropolis')]; x.MH = T.hull ? [['Hardened Crust', T.hull]] : []; x.earn = {}; x.base = bare ? {} : { ...(w.eco?.earn ?? {}) };
    if (!bare) { for (const [k, v] of Object.entries(x.base)) x.earn[k] = v * (e + (sets[k] ? TWO.eco : 0) + (k === 'prestige' && sets.prestige > 1 ? TWO.four + (sets.prestige > 2 ? SIX.fame : 0) : 0)) * (p.b === 'foundry' ? FOUNDRY[+big] : 1); if (rule.tribute && x.base.prestige) { x.fame = x.earn.prestige; for (const k of ['energy', 'science']) x.earn[k] = (x.earn[k] ?? 0) + x.fame * ONES.tribute; } const add = ADDS[p.b]; if (add) x.earn[add[0]] = (x.earn[add[0]] ?? 0) + add[1 + big]; if (rule.homely && x.home) x.earn.prestige = (x.earn.prestige ?? 0) + 2.5 * (1 + people); if (T.monument && big) x.earn.prestige = (x.earn.prestige ?? 0) + T.monument; for (const k in x.earn) x.earn[k] *= times(x.M[k]); if (T.bank && x.earn.energy) x.earn.prestige = (x.earn.prestige ?? 0) + x.earn.energy * T.bank; }
    x.strike = t.pow * sum(C) * times(x.MC) * x.k.reduce((a, k) => a + KINDS[k].strike, 0) / Math.max(1, x.k.length); x.wall = w.hull * sum(H) * times(x.MH) * (sys.thick ?? 1); x.rate = RINGS[x.r].strike * (1 + (t.quick ?? 0)) * x.k.reduce((a, k) => a * (1 + (T.quick[k] ?? 0)), 1); x.wide = !!t.all || (p.b === 'arsenal' && big); if (!p.dark) for (const k in x.earn) tot[k] += x.earn[k];
  }
  // The Relay: what the others lend is their own Strength as it stood before any lending, so two Relays never feed each other. It replaced the Relay that set other planets off (Brian, 2026-12-25: "by far the best late game building due to their muktiplicative nature").
  const own = on.map((x) => x.strike); for (const x of on) if (x.p.b === 'relay') { const from = x.p.great ? on.filter((y) => y !== x) : [on[x.j - 1], on[x.j + 1]].filter(Boolean), lent = from.reduce((a, y) => a + own[y.j], 0) * RELAY[+!!x.p.great]; if (lent) { x.C.push([x.p.great ? 'lent by all the others' : 'lent from beside it', lent * (1 + x.C.reduce((a, q) => a + q[1], 0)) / own[x.j]]); x.strike += lent; } }
  if (rule.crown && on.length > 1) { const f = on.at(-1); let v = 0; for (const x of on) if (x !== f) v += x.strike; v *= ONES.crown; f.C.push([byId[rule.crown].name, v * (1 + f.C.reduce((a, q) => a + q[1], 0)) / f.strike]); f.strike += v; }
  let hub = null; if (sys.hub && !bare) { const q = [['people', (sys.hub.pop - 1) * each]]; if (rule.crowd) q.push([byId[rule.crowd].name, crowd * .01]); if (rule.swell && T.n) q.push([byId[rule.swell].name, ONES.swell * T.n]); const m = 1 + q.reduce((a, y) => a + y[1], 0); const all = [...(T.capital ? [['Shining Capital', T.capital]] : []), ...onAll(T, sys.hub.pop)]; hub = { why: q.filter((y) => y[1]), earn: {}, M: Object.fromEntries(RK.map((k) => [k, [...onRes(T, k, know), ...all]])) }; for (const k of RK) tot[k] += hub.earn[k] = (HUB[k] * m + (call?.res === k ? call.v : 0)) * times(hub.M[k]); if (T.bank) { const v = hub.earn.energy * T.bank; hub.earn.prestige += v; tot.prestige += v; } }
  sys.dirty = false; return (sys.info = { L, on, surge: on.reduce((a, x) => a + (x.w.war.surge ?? 0), 0), rule, sets, n, tot, hub, call, T, each, lost: L.length - on.length, at: Object.fromEntries(L.map((x) => [x.r, x])) });
}
const name = (k) => (KINDS[k] ?? RES[k]).name;
export const wall = (x) => x.wall;
// Where a year's income of one resource comes from (Brian, 2026-12-25): one row for each place that makes some, and within it every reason with its own amount. The rows add up to tot[k], and the parts to their row; the check holds this against read().
export function sources(sys, k) {
  const I = read(sys), { T, sets, rule, each } = I, rows = [], learned = (parts, M) => { let v = parts.reduce((a, q) => a + q[1], 0); for (const [t, f] of M) { parts.push([t, v * f]); v *= 1 + f; } }, of = (n) => `${['two', 'four', 'six'][n - 1]} ${name(k)} planets`;
  if (I.hub) { const b = HUB[k], c = I.call, parts = [['the capital itself', b], ...I.hub.why.map(([t, v]) => [t === 'people' ? `${sys.hub.pop} people` : t, b * v])]; if (c?.res === k) parts.push([`${c.name}, level ${c.lv}`, c.v]); learned(parts, I.hub.M[k]); const bank = k === 'prestige' && T.bank ? I.hub.earn.energy * T.bank : 0; if (bank) parts.push(['its Energy, by technology', bank]); rows.push({ id: 'hub', name: 'The capital', v: I.hub.earn[k], parts }); }
  for (const x of I.on) {
    if (!x.earn[k]) continue; const { p, w } = x, b = x.base[k] ?? 0, big = p.great, parts = []; if (b) { parts.push(['its trait', b], ...x.E.map(([t, v]) => [t, b * v])); if (sets[k]) parts.push([of(1), b * TWO.eco]); if (k === 'prestige' && sets[k] > 1) parts.push([of(2), b * TWO.four]); if (k === 'prestige' && sets[k] > 2) parts.push([of(3), b * SIX.fame]); if (p.b === 'foundry') parts.push([big ? 'Great Foundry' : 'Foundry', parts.reduce((a, q) => a + q[1], 0) * (FOUNDRY[+big] - 1)]); }
    if (rule.tribute && x.base.prestige && (k === 'energy' || k === 'science')) parts.push([`its Prestige, by ${byId[rule.tribute].name}`, x.fame * ONES.tribute]);
    const add = ADDS[p.b]; if (add?.[0] === k) parts.push([(big ? 'Great ' : '') + p.b[0].toUpperCase() + p.b.slice(1), add[1 + big]]); if (k === 'prestige') { if (rule.homely && x.home) parts.push([`at home, by ${byId[rule.homely].name}`, 2.5 * (1 + (p.pop - 1) * each)]); if (T.monument && big) parts.push(['a Great building, by technology', T.monument]); } learned(parts, x.M[k]); if (k === 'prestige' && T.bank && x.earn.energy) parts.push(['its Energy, by technology', x.earn.energy * T.bank]);
    rows.push({ id: p.id, r: x.r, name: w.name, v: x.earn[k], parts });
  }
  for (const q of rows) { const m = new Map(); for (const [t, v] of q.parts) m.set(t, (m.get(t) ?? 0) + v); q.parts = [...m]; }
  return { rows: rows.sort((a, b) => b.v - a.v), total: I.tot[k], dark: I.L.filter((x) => x.p.dark && (x.base[k] || ADDS[x.p.b]?.[0] === k)).map((x) => x.w.name) };
}

// How much Food a place gets in a year: an even share, or, when one is favoured, half of it all there and the rest shared by the others.
export const foodFor = (I, places, fav) => { const n = places.length, F = I.tot.food; return (q) => (!fav || !places.includes(fav) || n < 2 ? F / n : q === fav ? F * Math.max(POP.fav, 1 / n) : F * (1 - Math.max(POP.fav, 1 / n)) / (n - 1)); };

// ---- A year passing: earning, growing, mending. born(where): somebody was born.
export const nextPop = (pop) => POP.cost[0] + POP.cost[1] * Math.pow(pop, POP.cost[2]);
export function live1(sys, dt, year, bank, born) {
  sys.year = year; if (year - (sys.aged ?? 0) > 1) { sys.aged = year; sys.dirty = true; } const I = read(sys); bank(I.tot, dt);
  const places = [sys.hub, ...I.on.map((x) => x.p)], fav = sys.fav == null ? null : sys.fav === 'hub' ? sys.hub : sys.rings.find((p) => p?.id === sys.fav), given = foodFor(I, places, fav);
  for (const q of places) { q.food += given(q) * dt; while (q.food >= nextPop(q.pop)) { q.food -= nextPop(q.pop); q.pop++; sys.dirty = true; born?.(q); } }
  for (const x of I.L) { const p = x.p; if (p.dark) { p.dark = Math.max(0, p.dark - dt); if (!p.dark) { sys.dirty = true; p.hp = Math.max(p.hp, x.wall * FIGHT.back); } continue; } if (p.hp < x.wall) p.hp = Math.min(x.wall, p.hp + x.wall * HULL.mend * dt); p.lap = (p.lap + RINGS[x.r].laps * dt) % 1; }
}

// ---- A fight. Seconds, not years.
// Walls grow slower than strikes over a game, so both sides get the same thickening for one fight, or late ones would be over in a blink.
export function square(a, b) {
  for (const s of [a, b]) thicken(s, 1); let k = 1; for (let n = 0; n < 3; n++) { const A = copy(a), B = copy(b); A.side = 0; B.side = 1; A.bare = B.bare = true; thicken(A, k); thicken(B, k); ready(A); ready(B); const t = spar(A, B, .25); if (t > FIGHT.pace * .75) break; k *= Math.min(5, FIGHT.pace / Math.max(.5, t)); } thicken(a, k); thicken(b, k); return k;
}
const spar = (A, B, dt, edge = [1, 1]) => { let t = 0; while (t < FIGHT.longest && !out(A) && !out(B)) { fight1(A, dt, B, null, t, edge[0]); fight1(B, dt, A, null, t, edge[1]); t += dt; } return t; };
export function thicken(s, k) { const m = k / (s.thick ?? 1); if (Math.abs(m - 1) < 1e-9) return; s.thick = k; for (const x of read(s).L) x.p.hp *= m; s.dirty = true; }
// From here to the end of the fight a system keeps the set bonuses it has now, whatever it loses (held; release lets go of them). The rule of a single world still ends with that world.
export function ready(sys) { release(sys); const I = read(sys); sys.held = { ...I.sets }; sys.risen = false; for (const x of I.L) { const p = x.p; p.armour = p.dark ? 0 : x.wall * (I.T.plated ?? 0); p.burn = 0; p.over = 0; p.n = 0; p.fast = 1; p.charge = I.T.dawn ? 1 : 0; p.lap = .35 + .08 * ((x.r * 3) % 5); } }
export const release = (sys) => { if (sys.held) { sys.held = null; sys.dirty = true; } };
const hurt = (sys, x, n, thru, out, tiny) => { // damage to one planet: armour first, unless it goes through
  const p = x.p; let stop = 0; if (!thru && p.armour > 0) { stop = Math.min(p.armour, n); p.armour -= stop; n -= stop; } const lost = Math.min(n, p.hp); p.hp -= lost; const dead = p.hp <= .01 && !p.dark;
  if (dead) { p.hp = 0; p.dark = 99; p.armour = 0; p.charge = 0; p.over = 0; sys.dirty = true; } if ((lost || stop) && (!tiny || dead)) out?.push({ side: sys.side, r: x.r, id: p.id, lost, stop, dead, burn: !!thru }); return dead;
};
export const echoOf = (I) => (I.rule.deep ? 1 : ECHO) * (1 + (I.T.echo ?? 0)), chargeOf = (I) => (I.sets.light > 1 ? 3 : CHARGE) * (1 + (I.T.charge ?? 0)); // how strong an echoed and a charged strike is
export const reachOf = (I) => (I.sets.shadow > 2 ? 5 : 1 + (I.sets.shadow > 1 ? 1 : 0) + (I.rule.deep ? 1 : 0)); // how many planets further in an Echo reaches
export function strike(sys, r, foe, { scale = 1, set = false, log = null, heat = 1, echo = false } = {}) {
  const I = read(sys), x = I.at[r], T = I.T; if (!x || x.p.dark) return; const p = x.p, t = x.w.war, k = x.k, on = I.on; let m = scale, handed = null; const held = p.charge > 0, charged = held || (echo && !!I.rule.eclipse); /* the Black Sun: whatever an Echo sets off strikes charged, and keeps the Charge it held */ if (charged && I.rule.chain) { const y = on[x.j - 1] ?? on.at(-1); if (y !== x && !y.p.charge) { y.p.charge = 1; handed = y.r; } } if (charged) { m *= chargeOf(I); if (held && !(echo && I.rule.eclipse)) p.charge--; } if (t.rage) m *= 1 + t.rage * (1 - p.hp / x.wall); if (t.grow) m *= 1 + t.grow * (p.n ?? 0); if (t.grudge) m *= 1 + t.grudge * I.lost; p.n = (p.n ?? 0) + 1;
  const base = x.strike * m, e = { side: sys.side, r, id: p.id, kinds: k, charged, set, hits: [], mend: [], put: [], charge: handed == null ? [] : [handed], echo: [] }; let n = base + p.over; p.over = 0; if (log) log.push(e);
  if (k.includes('cold')) { const a = x.strike * m * ARMOUR.put * (1 + (t.armour ?? 0) + (I.sets.cold ? TWO.el : 0)) * (1 + (T.armour ?? 0)), y = on.at(-1); y.p.armour += a; e.put.push([y.r, a]); if (I.sets.cold > 2) for (const z of on) if (z !== y) { z.p.armour += a * SIX.plate; e.put.push([z.r, a * SIX.plate]); } let all = 0; for (const z of on) all += z.p.armour; n += all * ARMOUR.hit * (I.sets.cold > 1 ? 2 : 1) * (1 + (T.ram ?? 0)); }
  if (k.includes('water')) { const a = x.strike * m * MEND.put * (1 + (t.mend ?? 0) + (I.sets.water ? TWO.el : 0)) * (1 + (T.mend ?? 0)); let spare = 0; if (I.sets.water > 1) { for (const y of on) spare += mend(y, a * .5, e); spare /= on.length; } else { let worst = on[0], gap = -1; for (const y of on) { const g = y.wall - y.p.hp; if (g > gap) { gap = g; worst = y; } } spare = mend(worst, a, e); } p.over = (T.flood ? a : spare) * MEND.over; if (I.sets.water > 2) n += a * SIX.drown; }
  const F = read(foe); if (F.on.length) {
    n *= heat; const to = x.wide ? F.on.slice() : [F.on.at(-1)], per = x.wide ? n * Math.max(.4, 1 / Math.sqrt(to.length)) : n, burns = k.includes('heat') ? 1 : I.sets.heat > 1 ? .6 : 0;
    for (const y of to) { const had = y.p.burn, was = y.p.hp + y.p.armour, dead = hurt(foe, y, per, false, e.hits); if (F.rule.thorn && y === F.on.at(-1) && !p.dark) { const v = Math.min(per, was) * ONES.thorn, q = p.burn; if (hurt(sys, x, v, true, e.hits)) gone(foe, sys, y, x, q, F); } if (dead) { gone(sys, foe, x, y, had, I); } else if (burns) { const b = per * BURN.leave * burns * (1 + (t.burn ?? 0) + (I.sets.heat ? TWO.el : 0)) * (1 + (T.burn ?? 0)); y.p.burn += b; if (I.sets.heat > 2) for (const z of F.on) if (z !== y && !z.p.dark) z.p.burn += b * SIX.spread / (x.wide ? to.length : 1); } }
  }
  if (k.includes('light')) for (const y of x.near) if (!y.p.dark && !y.p.charge) { y.p.charge = I.sets.light > 2 ? 2 : 1; e.charge.push(y.r); }
  if (set) return e; const go = (y, sc, echo) => { if (y && !y.p.dark) { e.echo.push(y.r); strike(sys, y.r, foe, { scale: sc, set: true, echo, log, heat }); } };
  if (k.includes('shadow')) { const reach = reachOf(I); for (let c = 0; c < 1 + (T.chorus ?? 0); c++) for (let i = 1; i <= reach; i++) go(on[x.j - i], echoOf(I), true); }
  return e;
}
function mend(y, a, e) { const got = Math.min(a, y.wall - y.p.hp); if (got > .1) { y.p.hp += got; e?.mend.push([y.r, got]); } return Math.max(0, a - got); }
function gone(sys, foe, x, y, had, I) { if (foe.info.rule.phoenix && !foe.risen) { foe.risen = true; y.p.dark = 0; y.p.hp = y.wall * ONES.phoenix; y.p.burn = 0; y.p.fast = 1; foe.dirty = true; foe.rose = y.r; return; } sys.took = (sys.took ?? 0) + 1; if (x?.w.war.pay) sys.paid = (sys.paid ?? 0) + x.w.war.pay; if (I.T.jump && had) { const z = read(foe).on.at(-1); if (z) z.p.burn += had * I.T.jump; } y.p.burn = 0; }
// One side for a moment. t: seconds since the fight began; the longer it lasts, the harder everything hits, so none drags on.
export function fight1(sys, dt, foe, log, t, edge = 1) {
  const I = read(sys), heat = edge * (1 + FIGHT.tire * Math.max(0, t - FIGHT.tireFrom)), hurry = I.T.ambush && t < I.T.ambush ? 2 : 1, all = 1 + (I.T.spin ?? 0) * t + I.lost * I.surge; for (const x of I.on) { x.p.fast = hurry * (all + (x.w.war.whirl ?? 0) * t); x.p.lap += x.rate * x.p.fast * dt; }
  for (const x of I.on) if (!x.p.dark && x.p.lap >= 1) { x.p.lap -= 1; strike(sys, x.r, foe, { log, heat }); }
  const F = read(foe); for (const y of F.on) if (y.p.burn > .2) { const had = y.p.burn, b = had * BURN.tick * dt * heat, f = foe.burnt ??= {}; f[y.r] = (f[y.r] ?? 0) + b; const out = log ? [] : null, dead = hurt(foe, y, b, true, out, true); if (!I.rule.nofade) y.p.burn *= 1 - BURN.fade * dt; if (I.rule.steam && I.on.length) { let w = I.on[0]; for (const z of I.on) if (z.wall - z.p.hp > w.wall - w.p.hp) w = z; mend(w, b * .8, null); } if (dead) { gone(sys, foe, null, y, had, I); log?.push({ side: sys.side, r: I.on[0]?.r ?? 0, id: I.on[0]?.p.id, kinds: ['heat'], hits: out, mend: [], put: [], charge: [], echo: [], burnt: true }); } }
}
export const out = (sys) => !read(sys).on.length;
export const copy = (sys) => ({ side: sys.side, thick: sys.thick, tech: sys.tech, year: sys.year, hub: sys.hub && { ...sys.hub }, call: sys.call, won: sys.won, rings: sys.rings.map((p) => (p ? { ...p } : null)), dirty: true });
export const fresh = (sys) => { sys.dirty = true; for (const x of read(sys).L) { x.p.dark = 0; } sys.dirty = true; for (const x of read(sys).L) x.p.hp = x.wall; return sys; };
export const leftOf = (s) => { let h = 0, w = 0; for (const x of read(s).L) { h += x.p.hp; w += x.wall; } return w ? h / w : 0; };
// A trial fight between copies, in the same steps as a real one and settled like one. Returns who wins (0 or 1), how long it took, and the share of walls left on each side.
export function trial(a, b, { dt = FIGHT.step, edge = [1, 1], thick = null } = {}) { // thick: the thickening of both sides, where it is known already
  const A = copy(a), B = copy(b); A.side = 0; B.side = 1; A.bare = B.bare = true; if (thick) { thicken(A, thick); thicken(B, thick); } else thick = square(A, B); ready(A); ready(B); const t = spar(A, B, dt, edge);
  const l = [leftOf(A), leftOf(B)]; return { win: out(A) && out(B) ? ((A.took ?? 0) >= (B.took ?? 0) ? 0 : 1) : l[0] >= l[1] ? 0 : 1, t, thick, left: l, margin: l[0] - l[1] };
}
// Fighting strength worked out on paper, as every version showed it until 2026-12-28. The number shown now is measured by trial fights (strength.js); this is where its guess starts.
export function paper(sys) {
  const I = read(sys), on = I.on, T = I.T; if (!on.length) return 0; const reach = reachOf(I), haste = 1 + 7 * (T.spin ?? 0) + 1.2 * on.reduce((a, x) => a + (x.w.war.surge ?? 0), 0), R = on.map((x) => { const r = x.rate * (haste + 7 * (x.w.war.whirl ?? 0)); return { x, own: r, w: r, lit: 0 }; });
  for (const z of R) { const j = z.x.j, give = (q, sc) => { if (q) q.w += z.own * sc; }; if (z.x.k.includes('shadow')) for (let i = 1; i <= reach; i++) give(R[j - i], (echoOf(I)) * (1 + (T.chorus ?? 0)) * (I.rule.eclipse ? chargeOf(I) : 1)); }
  for (const z of R) if (z.x.k.includes('light')) for (const y of z.x.near) R[y.j].lit += z.w; const cm = chargeOf(I) - 1; if (I.rule.chain) { const all = R.reduce((a, z) => a + z.lit, 0) / R.length; for (const z of R) z.lit = Math.max(z.lit, all * .8); } let hit = 0, keep = 0, put = 0; const back = on.length > 1 ? 1 : .8;
  for (const z of R) { const { x } = z, t = x.w.war, s = x.strike * z.w * (1 + Math.min(.9, z.lit / z.w * (I.rule.chain ? 1.8 : 1)) * cm * (I.sets.light > 2 ? 1.35 : 1)) * (x.wide ? 1.4 : 1) * (1 + (t.grow ?? 0) * 3.5 + (t.grudge ?? 0) * 1.2); z.s = s; let h = s; if (x.k.includes('heat') || I.sets.heat > 1) h *= 1 + (x.k.includes('heat') ? .55 : .3) * (1 + (t.burn ?? 0) + (I.sets.heat ? TWO.el : 0)) * (1 + (T.burn ?? 0)) * (I.rule.nofade ? 1.7 : 1) * (I.sets.heat > 2 ? 1.8 : 1); if (x.k.includes('cold')) put += s * ARMOUR.put * (1 + (t.armour ?? 0) + (I.sets.cold ? TWO.el : 0)) * (1 + (T.armour ?? 0)); if (x.k.includes('water')) { const m = s * MEND.put * (1 + (t.mend ?? 0) + (I.sets.water ? TWO.el : 0)) * (1 + (T.mend ?? 0)); keep += m * .6 * (I.sets.water > 1 ? 1.5 : 1); h += m * ((T.flood ? .7 : .25) + (I.sets.water > 2 ? SIX.drown : 0)); } hit += h; keep += x.w.war.rage ? s * .2 : 0; }
  if (put) { hit += put * .22 * (I.sets.cold > 1 ? 2 : 1) * (1 + (T.ram ?? 0)); keep += put * (I.sets.cold > 2 ? 1.3 : .75); } if (I.rule.steam) keep += hit * .25; let walls = 0; for (const x of on) walls += x.wall * (1 + (T.plated ?? 0)); if (I.rule.thorn) hit *= 1.2; if (I.rule.phoenix) keep += hit * .1; return Math.sqrt(hit * back * (1 + (T.ambush ? .3 : 0) + (T.dawn ? .15 : 0)) * (walls * (I.rule.phoenix ? 1 + .6 / on.length : 1) + keep * 14)) / 5;
}
export { BUILD, KINDS, RES };
