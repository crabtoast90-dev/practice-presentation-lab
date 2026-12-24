// What a planet's act does, in peace and in a fight. One clock: a planet acts each time it finishes a lap. No picture in here.
// A system: { side, rings: [planet or null] x 6 }. A planet: { id, b: [building names], moon: kind or null, hp, armour, burn, charge, grown, dark, lap }.
import { RINGS, HOME, KINDS, BURN, ARMOUR, GROW, CHARGE, PAIR, BUILD, HULL, FIGHT, RICH } from './data.js';
import { byId } from './worlds.js';

export const more = (p) => 1 + RICH * ((p.rich ?? 0) + (p.wild ?? 0)); // enriched by you, and by its years in the wild before you took it
const VAULT = BUILD.vault.big;
export const planet = (id, more = {}) => { const p = { id, b: [], moon: null, armour: 0, burn: 0, charge: 0, grown: 0, rich: 0, wild: 0, dark: 0, lap: 0, hp: 0, ...more }; const w = byId[id]; if (w?.fx.built && !more.b) p.b = [w.fx.built]; return p; };
export const live = (sys) => sys.rings.map((p, r) => (p ? { p, r } : null)).filter(Boolean);
export const worldOf = (p) => p.w ?? byId[p.id];                    // raiders carry their own description
const count = (p, k) => { let n = 0; for (const b of p.b) if (b === k) n++; return n; };
export const wonder = (p) => (p.b.length === 3 && p.b[0] === p.b[1] && p.b[1] === p.b[2] ? p.b[0] : null);

// Everything about a system that only changes when planets are moved, built on, knocked out or return. Kept until dirty.
export function read(sys) {
  if (sys.info && !sys.dirty) return sys.info; const L = [], prism = sys.rings.some((p) => p && !p.dark && worldOf(p).fx.prism), all5 = Object.keys(KINDS);
  sys.rings.forEach((p, r) => { if (!p) return; const w = worldOf(p), k = [...new Set([...w.kinds, ...(p.moon ? [p.moon] : [])])]; L.push({ p, r, w, own: k, k, won: wonder(p), i: L.length }); });
  const on = L.filter((x) => !x.p.dark), fx = {}; for (const x of on) for (const [a, v] of Object.entries(x.w.fx)) if (['nofade', 'gate', 'deep', 'steam', 'glint', 'shared', 'prism'].includes(a)) fx[a] = x.p.id; else if (a === 'speed') fx.speed = (fx.speed ?? 1) * v;
  const n = {}; for (const k of all5) n[k] = on.filter((x) => x.k.includes(k)).length; const set = (k) => (n[k] >= 4 ? 2 : n[k] >= 2 || prism ? 1 : 0), sets = Object.fromEntries(all5.map((k) => [k, set(k)])), everyHome = on.some((x) => x.won === 'bastion');
  on.forEach((x, i) => { x.j = i; x.near = fx.gate ? on.filter((y) => y !== x) : [on[i - 1], on[i + 1]].filter(Boolean); });
  for (const x of L) {
    const w = x.w, p = x.p, zone = RINGS[x.r].zone, near = x.near ?? [], why = []; let up = 0; const add = (v, t) => { if (v) { up += v; why.push([t, v]); } };
    x.home = everyHome || !!fx.prism || x.k.some((k) => KINDS[k].zone === zone) || near.some((y) => count(y.p, 'bastion') > 0) || (!w.kinds.length && zone === 'mild');
    x.homeWhy = everyHome || fx.prism ? 'everywhere' : x.k.some((k) => KINDS[k].zone === zone) || !w.kinds.length ? 'climate' : 'bastion';
    add(count(p, 'foundry') * BUILD.foundry.up, 'Foundry'); if (x.won === 'foundry') add(BUILD.foundry.big, 'Wonder'); add(count(p, 'kinship') * BUILD.kinship.up * Math.max(0, on.filter((y) => y !== x && y.k.some((k) => x.k.includes(k))).length), 'Kinship');
    const front = x === on.at(-1), inner = x === on[0]; if (front) add(w.fx.front, 'Outermost'); if (inner) add(w.fx.inner, 'Innermost'); if (w.fx.near && near.some((y) => y.k.includes(w.fx.near[0]))) add(w.fx.near[1], `Beside ${KINDS[w.fx.near[0]].name}`);
    for (const y of near) add(y.w.fx.lend, `Beside ${y.w.name}`); if (x.k.includes('light') && sets.light) add(PAIR.light, 'Light pair'); if (x.k.includes('shadow') && sets.shadow) add(PAIR.shadow, 'Shadow pair');
    for (const y of on) if (y.won === 'kinship' && y.k.some((k) => x.k.includes(k))) add(.5, `${y.w.name}'s Wonder`);
    x.up = up; x.why = why; x.front = front; x.mult = (x.home ? HOME : 1); x.laps = (RINGS[x.r].laps + count(p, 'accelerator') * BUILD.accelerator.up) * (1 + (w.fx.quick ?? 0)) * (x.won === 'accelerator' ? BUILD.accelerator.big : 1);
    x.wall = w.hull * (1 + p.b.length * HULL.built + count(p, 'bastion') * BUILD.bastion.up + (w.fx.hull ?? 0) + near.reduce((a, y) => a + (y.w.fx.shelter ?? 0), 0)); x.strike = Math.max(.55, ...x.own.map((k) => KINDS[k].strike)); x.vault = count(p, 'vault') * BUILD.vault.up * more(p);
  }
  sys.dirty = false; return (sys.info = { L, on, fx, sets, n, at: Object.fromEntries(L.map((x) => [x.r, x])) });
}
export const wall = (x) => x.wall * (1 + x.p.grown);
const size = (x) => (1 + x.up + x.p.grown) * x.mult * more(x.p);
// What one act is worth right now, without charge.
export function numbers(sys, r) { const x = read(sys).at[r]; if (!x) return null; const m = size(x); return { power: x.w.power * m, s: x.w.s * m + x.vault, p: x.w.p * m + (x.won === 'vault' ? (x.w.s * m + x.vault) * VAULT : 0), laps: x.laps, mult: m, home: x.home, wall: wall(x), x }; }

const hurt = (sys, x, n, thru, out) => { // damage to one planet: armour first, unless it goes through
  const p = x.p; let stop = 0; if (!thru && p.armour > 0) { stop = Math.min(p.armour, n); p.armour -= stop; n -= stop; } const lost = Math.min(n, p.hp); p.hp -= lost; const dead = p.hp <= .01 && !p.dark;
  if (dead) { p.hp = 0; p.dark = FIGHT.dark; p.armour = 0; p.burn = 0; p.charge = 0; p.lap = 0; sys.dirty = true; } if (lost || stop) out.push({ side: sys.side, r: x.r, id: p.id, lost, stop, dead, burn: !!thru }); return dead;
};
// One act. sys: whose planet; foe: the system it is fighting, or null in peace; set: true when another planet set this one off (such an act sets off nothing itself). Returns what happened, for the picture; bank(s, p) receives the income.
export function act(sys, r, foe, bank, { scale = 1, set = false, log = null, heat = 1 } = {}) {
  const I = read(sys), x = I.at[r]; if (!x || x.p.dark) return; const p = x.p, w = x.w, k = x.own, on = I.on; let m = size(x) * scale; const charged = p.charge > 0; if (charged) { m *= I.sets.light > 1 ? CHARGE.four : CHARGE.one; p.charge = 0; }
  const e = { side: sys.side, r, id: p.id, kinds: k, m, charged, set, hits: [], s: 0, p: 0, mend: [], grew: [], put: [], charge: [], echo: [], at: 0 };
  if (log) log.push(e); const calm = foe ? 1 : 1 + (w.fx.calm ?? 0); e.s = w.s * m * calm + x.vault; e.p = w.p * m * calm + (x.won === 'vault' ? e.s * VAULT : 0);
  // Cold: armour on the outermost planet, kept and piled up
  if (k.includes('cold')) { const n = w.power * m * ARMOUR.put * (1 + (w.fx.armour ?? 0)) * (I.sets.cold ? 1.5 : 1), to = I.fx.shared ? on : [on.at(-1)]; for (const y of to) { let a = n / (to.length > 1 ? 2 : 1); if (!foe) a = Math.max(0, Math.min(a, wall(y) * ARMOUR.rest - y.p.armour)); if (a > 0) { y.p.armour += a; e.put.push([y.r, a]); } } if (I.fx.glint) e.p += n * .08; }
  // Water: mends the most hurt, or grows
  if (k.includes('water')) {
    let worst = null, gap = .5; for (const y of on) { const g = wall(y) - y.p.hp; if (g > gap) { gap = g; worst = y; } }
    if (worst) { const n = w.power * m * GROW.mend; for (const y of I.fx.shared ? on : [worst]) { const a = Math.min(n * (y === worst ? 1 : .5), wall(y) - y.p.hp); if (a > .1) { y.p.hp += a; e.mend.push([y.r, a]); } } }
    else grow(I, x, m / Math.max(1, 1 + x.up + p.grown) * (1 + (w.fx.grow ?? 0)), e);
  }
  // The hit
  if (foe) {
    const F = read(foe); if (F.on.length) {
      let n = heat * w.power * m * x.strike * (1 + (w.fx.war ?? 0)); if (k.includes('cold')) { let a = 0; for (const y of on) a += y.p.armour; n += a * ARMOUR.hit * (I.sets.cold > 1 ? 2 : 1); }
      const to = w.fx.all ? F.on.slice() : [F.on.at(-1)], each = w.fx.all ? n * Math.max(.35, 1 / Math.sqrt(to.length) * .9) : n, burns = k.includes('heat') || I.sets.heat > 1;
      for (const y of to) { const dead = hurt(foe, y, each, false, e.hits); if (dead) { if (w.fx.pay) e.s += w.fx.pay; } else if (burns) { const b = each * BURN.leave * (k.includes('heat') ? 1 : .6) * (1 + (w.fx.burn ?? 0)) * (I.sets.heat ? 1.5 : 1); y.p.burn += b; } }
      // Burn already there hurts again
      let bled = 0; for (const y of read(foe).on) if (y.p.burn > .3) { const b = y.p.burn; hurt(foe, y, b, true, e.hits); bled += b; if (!I.fx.nofade) y.p.burn *= BURN.keep; }
      if (I.fx.steam && bled) { const y = on.reduce((a, z) => (wall(z) - z.p.hp > wall(a) - a.p.hp ? z : a), on[0]), gap = wall(y) - y.p.hp; if (gap > 1) { const a = Math.min(gap, bled * .7); y.p.hp += a; e.mend.push([y.r, a]); } else grow(I, x, 1, e); }
    }
  }
  bank(e.s, e.p);
  // Light: charges its neighbours
  if (k.includes('light')) for (const y of x.near) if (!y.p.dark && !y.p.charge) { y.p.charge = 1; e.charge.push(y.r); }
  if (set) return e;
  // Shadow: the next planet inward acts again. Relay: the next outward acts at half strength.
  const go = (y, sc) => { if (y && !y.p.dark) { e.echo.push(y.r); act(sys, y.r, foe, bank, { scale: sc, set: true, log, heat }); } };
  if (k.includes('shadow')) { const reach = 1 + (I.sets.shadow > 1 ? 1 : 0) + (I.fx.deep ? 1 : 0); for (let i = 1; i <= reach; i++) go(on[x.j - i], i > 1 ? .7 : 1); }
  const relays = count(p, 'relay'); if (relays) { if (x.won === 'relay') for (const y of on.slice(x.j + 1)) go(y, .75); else go(on[x.j + 1], BUILD.relay.up * relays); }
  return e;
}
function grow(I, x, share, e) { const to = I.sets.water > 1 || I.fx.shared || I.fx.gate ? I.on : [x, ...x.near]; for (const y of to) { const a = GROW.act * share * (I.sets.water ? 1.5 : 1) * Math.max(0, 1 - y.p.grown / (y.k.includes('water') ? GROW.cap : GROW.other)); if (a < 1e-4) continue; y.p.grown += a; y.p.hp += y.wall * a; e.grew.push([y.r, a]); } }

// Time passes for one system. foe: null in peace.
export function run(sys, dt, foe, bank, log, t = 0, edge = 1) { // t: how long this fight has lasted; the longer, the harder everything hits, so none drags on
  const heat = foe ? edge * (1 + FIGHT.tire * Math.max(0, t - FIGHT.tireFrom)) : 1;
  const I = read(sys); for (const x of I.L) { const p = x.p; if (p.dark) { if (!foe) { p.dark = Math.max(0, p.dark - dt); if (!p.dark) { p.hp = wall(x) * FIGHT.back; sys.dirty = true; } } continue; } if (!foe) { const W = wall(x); if (p.hp < W) p.hp = Math.min(W, p.hp + W * HULL.mend * dt); if (p.burn) p.burn = 0; } p.lap += x.laps * dt; }
  for (const x of I.L) if (!x.p.dark && x.p.lap >= 1) { x.p.lap -= 1; act(sys, x.r, foe, bank, { log, heat }); }
}
export const out = (sys) => !read(sys).on.length;
export const copy = (sys) => ({ side: sys.side, rings: sys.rings.map((p) => (p ? { ...p } : null)), dirty: true });
export const fresh = (sys) => { sys.dirty = true; for (const x of read(sys).L) { x.p.hp = wall(x); x.p.dark = 0; x.p.armour = 0; x.p.burn = 0; } sys.dirty = true; return sys; };
// A trial fight between copies. Returns who wins (0, 1 or null), how long it took, and the share of walls left on each side.
export function trial(a, b, { years = FIGHT.longest, dt = .04, edge = [1, 1] } = {}) {
  const A = copy(a), B = copy(b), none = () => {}; A.side = 0; B.side = 1; let t = 0; while (t < years && !out(A) && !out(B)) { run(A, dt, B, none, null, t, edge[0]); run(B, dt, A, none, null, t, edge[1]); t += dt; }
  const left = (s) => { const I = read(s); let h = 0, w = 0; for (const x of I.L) { h += x.p.hp; w += wall(x); } return w ? h / w : 0; }, l = [left(A), left(B)]; return { win: out(A) ? 1 : out(B) ? 0 : null, t, left: l, margin: l[0] - l[1] };
}
// A year of a system worked out on paper instead of by letting it run: quick, for choices and for the numbers on the page.
export function flow(sys) {
  const I = read(sys), on = I.on, T = { s: 0, p: 0, hit: 0, put: 0, mend: 0, grow: 0, wall: 0, acts: 0, each: {} }, R = on.map((x) => ({ x, own: x.laps, set: 0, wt: 0, lit: 0 })), reach = 1 + (I.sets.shadow > 1 ? 1 : 0) + (I.fx.deep ? 1 : 0), four = I.sets.light > 1 ? CHARGE.four : CHARGE.one;
  for (const z of R) { const j = z.x.j, give = (q, sc) => { if (q) { q.set += z.own; q.wt += z.own * sc; } }; if (z.x.own.includes('shadow')) for (let i = 1; i <= reach; i++) give(R[j - i], i > 1 ? .7 : 1); const n = count(z.x.p, 'relay'); if (n) { if (z.x.won === 'relay') for (let i = j + 1; i < R.length; i++) give(R[i], .75); else give(R[j + 1], BUILD.relay.up * n); } }
  for (const z of R) if (z.x.own.includes('light')) for (const y of z.x.near) R[y.j].lit += z.own + z.set;
  let armour = 0; for (const z of R) { const { x } = z, w = x.w, A = z.own + z.set, f = Math.min(.95, z.lit / Math.max(.1, A)), W = (z.own + z.wt) * (1 + f * (four - 1)), m = size(x); const e = { r: x.r, acts: A, lit: f, s: w.s * m * W + x.vault * A, p: w.p * m * W + (x.won === 'vault' ? (w.s * m * W + x.vault * A) * VAULT : 0), hit: w.power * m * W * x.strike * (1 + (w.fx.war ?? 0) * .8) * (w.fx.all ? 1.35 : 1), put: 0, mend: 0, grow: 0 };
    if (x.own.includes('heat')) e.hit *= 1 + .55 * (1 + (w.fx.burn ?? 0)) * (I.sets.heat ? 1.25 : 1) * (I.fx.nofade ? 1.6 : 1); if (x.own.includes('cold')) { e.put = w.power * m * W * ARMOUR.put * (1 + (w.fx.armour ?? 0)) * (I.sets.cold ? 1.5 : 1); if (I.fx.glint) e.p += e.put * .08; }
    if (x.own.includes('water')) { e.mend = w.power * m * W * GROW.mend; e.grow = GROW.act * x.mult * more(x.p) * W * (I.sets.water ? 1.5 : 1) * (1 + (w.fx.grow ?? 0)); } if (w.fx.calm) { e.s *= 1 + w.fx.calm; e.p *= 1 + w.fx.calm; }
    T.each[x.r] = e; for (const k of ['s', 'p', 'hit', 'put', 'mend', 'grow', 'acts']) T[k] += e[k]; T.wall += wall(x); armour += e.put; }
  T.hit += armour * (I.n.cold ? .25 * (I.sets.cold > 1 ? 2 : 1) : 0); T.might = Math.sqrt(T.hit * (T.wall + (T.put + T.mend) * 2)) / 10; return T;
}
// What a system earns in a year of peace, everything included, measured by letting it run.
export function yearly(sys, years = 6, dt = .05) { const c = copy(sys); let s = 0, p = 0; const L = read(c); for (const x of L.L) x.p.grown = x.p.grown; const g = L.L.map((x) => x.p.grown); for (let t = 0; t < years; t += dt) run(c, dt, null, (a, b) => { s += a; p += b; }); return { s: s / years, p: p / years, grow: L.L.reduce((a, x, i) => a + x.p.grown - g[i], 0) / years }; }
