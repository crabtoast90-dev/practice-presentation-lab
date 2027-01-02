// The looks Brian asked for on 2027-01-02 ("Can build all 10, there are also some new technologies that could be worth making effects for"): what a full set of Shadow, Light or Water looks like, legendary planets that strengthen everybody, raiders by element, buildings and moons, the Heart, every other legendary planet, and the technologies that act in a fight. Only for the game and fight-legends.html; the look tests stay as they were scored. Nothing here changes a fight: it reads what the rules report.
// Each look has a name; it is counted in seenLegends when it is shown, and scripts/fight-legends-check.mjs asks for it by that name.
import { Vector3 as V } from 'three';
import { B, K } from '../fight-look-3d/draw.js';
import { RINGS } from '../fight-look-3d/data.js';
import { ONES } from './data.js';

const HUE = { heat: [1, .22, .03], cold: [.16, .46, 1.05], water: [.04, .85, .45], light: [1, .64, .20], shadow: [.36, .12, 1.05] }, SILVER = [.75, .82, 1.0], GOLD = [1.5, 1.0, .32], FOAM = [.25, 1.35, .95], VIOLET = [.75, .32, 1.7];
export const LOOK = {
  field: { wide: 1.14, pace: .8, run: .75, al: { water: .75, light: .8, shadow: .72 } },     // the floor of six Water, Light or Shadow: how wide, next to the outermost ring; the least time between two fronts that run over it, and how long one runs; how strong it stands
  eclipse: { disc: 1.06 },                                                        // six Shadow: the star goes black behind its own rim
  // Legendary planets that strengthen everybody: the colour, how strong beside the others (k), how many marks the crest round every planet has and which (glsl.js, kind 14), and what it comes to. v: what the rules add to this planet, 0 for nothing
  aura: {
    trophy: { c: [1.9, .48, .08], n: 5, s: 0, k: 1.5, v: (I, sys) => ONES.trophy * (sys.won ?? 0), say: (v, whose) => `${whose} planets have +${v}% Strike` },
    levy: { c: [1.8, .95, .24], n: 8, s: 1, k: 1.7, v: (I, sys, x) => (x.p.pop - 1) * I.each, say: (v, whose) => `people give ${whose.toLowerCase()} planets twice the Strike` },
    renown: { c: [.45, 1.3, 1.25], n: 7, s: 2, v: (I) => ONES.renown * I.n.prestige, say: (v, whose) => `${whose} planets have +${v}% Strike` },
    winters: { c: [.62, .92, 1.6], n: 6, s: 3, v: (I, sys, x) => Math.min(ONES.winters[1], ONES.winters[0] * Math.max(0, (sys.year ?? 0) - x.p.took)), say: (v, whose) => `${whose} planets have up to +${v}% Strike` },
    temper: { c: [1, .6, .6], n: 6, s: 4, k: 1.5, v: (I) => ONES.temper * (I.n.heat + I.n.cold), say: (v, whose) => `${whose} planets have +${v}% Strike` },
    haven: { c: [.16, 1.05, 1.2], n: 6, s: 5, v: (I, sys, x) => (x.p.pop - 1) * I.each, say: (v, whose) => `people give ${whose.toLowerCase()} planets twice the Health` },
  },
  crest: { wide: 1.62, step: .20, al: .50, beat: 1.1, most: 2, give: 1.0, turn: .10 },     // the crest: how large, and how much larger a second one; how strong it stands; how long one beat lasts; crests on one planet at most; seconds the gift takes to reach everybody; turns
  raid: { rocks: 7, spikes: 11, drops: 6, plates: 7 },                                     // what flies round a raider of Fire or Shadow, stands on one of Ice, hangs round one of Water or Light
  works: { spear: 3, great: 6, plate: 4, whole: 7 },                                       // what an Arsenal and a Bastion put round their planet, and upgraded ones
  moon: { far: 1.72, size: .27, pace: .55 },
  heart: { beat: 1.7, rings: ['heat', 'cold', 'water', 'light', 'shadow'] },
  trail: { tide: .13, rush: .15, fade: 1.2 },                                              // how far back along the ring a planet draws light behind it, in laps
  ghost: { life: .85, n: 3, far: .07 },                                                    // Afterimage: the ghosts that run up to a Shadow planet
  draft: { fly: .34 }, tinder: { fly: .8 }, snap: { life: .9 }, wind: { life: 1.1 }, twin: { life: .5 },
  gale: { beams: 4, flakes: 12 }, wave: { most: 2.0 }, pit: { life: .75 }, petals: 12,
};
const TAU = Math.PI * 2, clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), mix = (a, b, k) => a + (b - a) * k, ease = (x) => x * x * (3 - 2 * x), dim = (c, k) => [c[0] * k, c[1] * k, c[2] * k], rnd = (a = 1, b = 0) => b + Math.random() * (a - b), ball = () => new V(rnd(1, -1), rnd(1, -1), rnd(1, -1)).normalize(), pc = (v) => Math.round(v * 100);
const part = (n, j) => { const v = Math.sin((n * 91.7 + j * 7.13) * 43.7) * 43758.5; return v - Math.floor(v); }; // the same number every time for the same planet and piece
const to = (d) => { const w = 1 + d.z; if (w < 1e-4) return [1, 0, 0, 0]; const l = Math.hypot(d.y, d.x, w); return [-d.y / l, d.x / l, 0, w / l]; }; // a piece that is long along z, turned to look this way

export const withLooks = (Stage) => class extends Stage {
  start(...a) { Object.assign(this, { fronts: [0, 1].map(() => ({ at: -9, age: 9, beat: 0 })), gifts: null, sunK: [1, 1], ghosts: [], runs: [], pits: [], snaps: [], gone: [null, null], said2: new Set() }); super.start(...a); this.gifts = [0, 1].map((i) => this.auras(i)); }
  mark(k) { this.seenLegends[k] = (this.seenLegends[k] ?? 0) + 1; }
  // A line that waits for its turn on the strip: asked for again until it has stood there.
  say2(k, o, text) { if (this.told.has(k)) return; this.tell(k, o, text); }
  whose(i) { return i ? 'Their' : 'Your'; }
  // Which legendary planets strengthen this side, and by how much. Worked out once: it does not change in a fight, but that the planet may go dark.
  auras(i) { const I = this.now.info(i), sys = this.now.sys[i], L = []; for (const [k, A] of Object.entries(LOOK.aura)) { const o = this.rule(i, k); if (!o) continue; const v = {}; let most = 0; for (const x of I.L) { v[x.r] = A.v(I, sys, x); most = Math.max(most, v[x.r]); } if (most > .005) L.push({ k, A, o, v, most, age: 0, beat: 0 }); } return L; }
  six(i, k) { return (this.now.info(i).sets[k] ?? 0) > 2; }
  lit(i) { return this.all.filter((o) => o.i === i && !o.shown && !o.falling); }
  // How much of what stands all the time is to be seen: nothing while the map is still there, and the loser's goes out.
  stays(i) { return clamp(this.dawn ?? 1) * (this.ended && this.ended.win !== i ? clamp(1 - this.ended.age * 1.4) : 1); }

  // ---- What the rules told
  act({ i, e }) {
    const me = this.who(i, e.r), n = this.shots.length; super.act({ i, e }); if (!me) return; const I = this.now.info(i), id = me.p.id, k = e.kinds, made = this.shots.slice(n);
    for (const h of e.hits) if (h.dead && h.side !== e.side) this.gone[i] = { o: this.who(1 - i, h.r), t: this.now.t }; if (e.burnt) return;
    if (e.wind) return this.updraft(me); if (e.twin) this.double(me, made);
    if (I.T.draft && k.includes('heat') && !e.set && this.gone[i] && this.now.t - this.gone[i].t < .2 && this.now.t > this.gone[i].t) this.backdraft(me, this.gone[i].o);
    if (I.T.snap && e.shatter && me.p.n === 1) { const s = made.find((q) => q.hits.some((h) => h.h.shatter)) ?? made.findLast((q) => !q.hop); if (s) s.snap = true; }
    if (this.six(i, 'light') && k.includes('light') && e.charge.length) this.front(i, 'light', me); if (this.six(i, 'shadow') && k.includes('shadow') && e.hits.some((h) => h.hop)) { this.front(i, 'shadow', me); this.bound(i, e); } if (e.all) this.front(i, 'water', me);
    for (const g of this.gifts?.[i] ?? []) if (g.o === me) g.beat = 1;
    if (I.rule.pulse && k.includes('water') && !e.set) { const L = e.mend.map((q) => q[0]).filter((r) => e.charge.includes(r)); for (const r of L.length ? L : []) this.pulse(i, this.who(i, r)); }
    if (I.rule.gate === 'vesper' && e.charge.length > 2) this.opens(i);
    if (I.rule.eclipse && e.hits.some((h) => h.hop)) { const C = this.rule(i, 'eclipse'); this.say2('eclipse', C ?? me, `${(C ?? me).w.name}: every Echo hits as if Charged`); this.mark('eclipse'); for (const s of made) if (s.hop) s.gilt = true; }
    if (I.rule.deep && k.includes('shadow') && e.hits.some((h) => h.hop)) { const C = this.rule(i, 'deep'); this.say2('deep', C ?? me, `${(C ?? me).w.name}: Echoes at full strength`); this.mark('deep'); for (const s of made) if (s.hop) s.falls = true; }
    const own = SIGN[id]; if (own && made.length) { const s = made.at(-1); if (!s.hop && !s.bounce && s.hits.length) { s.sign = id; this.mark(id); own.act?.(this, s, me); } }
  }
  land(s) {
    super.land(s); const at = s.hits[0]?.to; if (!at || s.bounce) return; if (s.sign) SIGN[s.sign].land?.(this, s); const n = this.toCam(at.pos);
    if (s.gilt) { this.bit({ kind: K.flare, o: at, front: 1, w: at.size * 2.3, life: .35, c: GOLD, rot: rnd(1) }); this.bit({ kind: K.ring, o: at, w: at.size * 1.1, to: 2.1, life: .5, c: dim(GOLD, .9), n, p0: .03, p1: .1 }); }
    if (s.falls) { const C = this.rule(s.i, 'deep') ?? s.me; for (let j = 0; j < (this.d.level ? 7 : 4); j++) { const z = rnd(.30, .14) * at.size; this.stone({ p: at.pos.clone().addScaledVector(this.sides[at.i].up, at.size * rnd(4.5, 2.6)).addScaledVector(ball(), at.size * .6), vel: this.sides[at.i].up.clone().multiplyScalar(-rnd(15, 9) * at.size * .8), s: [z, z * .8, z * .7], c: [.10, .07, .13], hot: .5, rock: 1, life: rnd(.55, .35), drag: 0, v: rnd(5, -5) }); } this.bit({ kind: K.ring, o: at, w: at.size * .8, to: 2.6, life: .5, c: VIOLET, n, p0: .08, p1: .7 }); C.glare = Math.max(C.glare, .5); }
    if (s.snap) { this.snaps.push({ o: at, age: 0, seed: Math.random() }); this.mark('snap'); }
  }
  // A strike that is no beam: the splinters of a shatter fly themselves.
  beam(s) {
    if (s.hop && s.hits[0]?.h.shard != null) return this.volley(s); if (s.gilt) { const q = s.e.kinds; s.e.kinds = ['light', ...q]; super.beam(s); s.e.kinds = q; } else super.beam(s); if (s.sign) SIGN[s.sign].beam?.(this, s);
  }
  volley(s) { const g = this.d, { to: Z } = s.hits[0], q = clamp(s.age / s.fly); if (s.age < 0 || q >= 1) return; if (!s.seen) { s.seen = true; this.mark('shards'); } const A = s.me.at, M = this.a.copy(A).lerp(Z.at, .5).addScaledVector(this.sides[Z.i].up, 1.4).clone(), N = this.d.level ? 11 : 7; for (let j = 0; j < N; j++) { const f = clamp(q * 1.15 - part(s.seed, j) * .15), p = this.along(A, M, Z.at, f), d = this.along(A, M, Z.at, Math.min(1, f + .03)).sub(p).normalize(), z = mix(.16, .34, part(s.seed, j + 20)) * Z.size; p.add(new V(part(s.seed, j + 40) - .5, part(s.seed, j + 60) - .5, part(s.seed, j + 80) - .5).multiplyScalar(Z.size * 1.3)); g.shard(p, [z * .3, z * .4, z * 1.8], to(d), [.42, .72, 1], 1, 0); } g.sprite(K.glow, this.along(A, M, Z.at, q), Z.size * .8, Z.size * .8, 0, [.3, .6, 1.3]); }

  // ---- A whole system of one element: a front runs out over its floor
  front(i, k, me) {
    const F = this.fronts[i], t = this.now.t; if (t >= F.at && t - F.at < LOOK.field.pace) return; Object.assign(F, { at: t, age: 0, k }); this.mark(`six ${k}`); const S = this.sides[i];
    if (k === 'light') { this.say2('six light', me, `6 Light: ${this.whose(i).toLowerCase()} other planets are all Charged`); this.light(S.starAt, HUE.light, 3, .5, S.starR * 4); const on = this.on; this.on = null; this.bit({ kind: K.flare, p: S.starAt.clone(), w: S.starR * 4.2, life: .55, c: [1.5, 1.05, .4], rot: .2, must: 1 }); this.on = on; for (const o of this.lit(i)) if (o !== me && this.links.length < 22) { this.links.push({ a: { at: S.starAt }, b: o, kind: B.light, c: HUE.light, age: 0, life: .5, w: .34, bow: S.up.clone().multiplyScalar(.9), seed: Math.random() }); this.bit({ kind: K.ring, o, w: o.size * 1.9, to: .7, life: .45, c: GOLD, n: this.toCam(o.pos), p0: .05, p1: .1 }); } }
    if (k === 'water') { for (const o of this.lit(i)) this.bit({ kind: K.ring, o, w: o.size * 1.15, to: 1.7, life: .7, c: dim(FOAM, .8), n: S.up.clone(), p0: .06, p1: .35 }); }
  }
  // Six Shadow: what one blow has bounced through stays bound together for a moment, and the light goes out of it.
  bound(i, e) { const L = e.hits.filter((h) => h.side !== e.side && (h.hop || h.shard == null)).map((h) => this.who(1 - i, h.r)).filter(Boolean).sort((a, b) => b.r - a.r); this.say2('six shadow', this.who(i, e.r), `6 Shadow: the hit bounces to every planet`); if (L.length > 1) this.runs.push({ L, age: -.2, life: .6, seed: Math.random() }); }

  // ---- Technologies
  // Backdraft: the fire of a planet that is knocked out is drawn back to every Fire planet, and they all attack at once.
  backdraft(me, from) { if (!from) return; this.mark('draft'); this.links.push({ a: from, b: me, kind: B.fire, c: HUE.heat, age: 0, life: LOOK.draft.fly * 1.6, w: 1.0, bow: this.sides[me.i].up.clone().multiplyScalar(rnd(4, 2)), seed: Math.random() }); this.bit({ kind: K.fire, o: me, front: 1, w: me.size * 1.9, to: 1.5, life: .6, rot: rnd(TAU), turn: 1, al: 1.1, must: 1 }); this.bit({ kind: K.ring, o: me, w: me.size * 2.6, to: .45, life: .35, c: [1.9, .5, .07], n: this.toCam(me.pos), p0: .07, p1: .7 }); this.light(me.pos, HUE.heat, 2.4, .4, me.size * 2.2); }
  // Second Wind: what is nearly out is lifted once more.
  updraft(o) { this.mark('wind'); this.runs.push({ up: o, age: 0, life: LOOK.wind.life, seed: Math.random() }); this.bit({ kind: K.flare, o, front: 1, w: o.size * 2.6, life: .45, c: [.5, 1.5, .9], must: 1 }); this.bit({ kind: K.ring, o, w: o.size * 1.1, to: 2.4, life: .7, c: FOAM, n: this.sides[o.i].up.clone(), p0: .06, p1: .3, must: 1 }); this.light(o.pos, HUE.water, 2, .6, o.size * 2.2); }
  // Twin Strike: a ghost of the planet steps out beside it and fires the second shot.
  double(o, made) { this.mark('twin'); const S = this.sides[o.i], off = S.side.clone().multiplyScalar(o.size * 1.7).addScaledVector(S.up, o.size * .5); this.ghosts.push({ o, off, age: 0, life: LOOK.twin.life, c: VIOLET, k: 1 }); for (const s of made) if (!s.hop) s.from.add(off); }
  // Tinderbox: before the first shot, fire rains on every enemy planet.
  tinder(i) { this.mark('tinder'); const S = this.sides[i]; for (const o of this.lit(1 - i)) { const wait = part(o.seed, 3) * .35; this.links.push({ a: { at: S.starAt }, b: o, kind: B.fire, c: HUE.heat, age: -wait, life: LOOK.tinder.fly, w: .55, bow: S.up.clone().multiplyScalar(rnd(9, 6)), seed: Math.random() }); this.bit({ kind: K.fire, o, front: 1, w: o.size * 1.5, to: 1.5, life: .7, wait: wait + LOOK.tinder.fly * .45, rot: rnd(TAU), turn: .8, al: 1, must: 1 }); } }

  // ---- Single legendary planets
  pulse(i, o) { if (!o) return; const C = this.rule(i, 'pulse'); this.mark('pulse'); this.bit({ kind: K.ring, o, w: o.size * .9, to: 2.0, life: .5, c: FOAM, n: this.sides[i].up.clone(), p0: .06, p1: .2, must: 1 }); this.bit({ kind: K.ring, o, w: o.size * 2.2, to: .55, life: .5, wait: .28, c: GOLD, n: this.toCam(o.pos), p0: .06, p1: .1, must: 1 }); this.bit({ kind: K.flare, o, front: 1, w: o.size * 1.8, life: .35, wait: .6, c: GOLD }); if (C && C !== o && this.links.length < 20) this.links.push({ a: C, b: o, c: [.9, 1.3, .6], age: 0, life: .55, w: .4, bow: this.sides[i].up.clone().multiplyScalar(1.8), seed: Math.random() }); this.say2('pulse', C ?? o, `${(C ?? o).w.name}: healed planets gain a Charge`); }
  opens(i) { const C = this.rule(i, 'gate'); if (!C) return; this.mark('gate'); this.gateAt = this.real; this.say2('gate', C, `${C.w.name}: every planet is a neighbor`); for (const o of this.lit(i)) this.bit({ kind: K.crest, o, w: o.size * 1.9, to: .8, life: .6, c: FOAM, p0: 12, p1: 7 }); }

  // ---- What goes on all the time
  builds(d, dt, trial) {
    super.builds(d, dt, trial); if (trial || !this.gifts) return; const t = this.now.t, low = this.d.level === 0;
    for (const q of this.ghosts) q.age += d; this.ghosts = this.ghosts.filter((q) => q.age < q.life); for (const q of this.runs) q.age += d; this.runs = this.runs.filter((q) => q.age < q.life); for (const q of this.pits) q.age += d; this.pits = this.pits.filter((q) => q.age < q.life); for (const q of this.snaps) q.age += d; this.snaps = this.snaps.filter((q) => q.age < LOOK.snap.life);
    if (this.intro > 1.2) for (const i of [0, 1]) {
      const I = this.now.info(i), F = this.fronts[i]; F.age += d;
      for (const g of this.gifts[i]) { const was = g.age; g.age += d; g.beat *= Math.exp(-d / LOOK.crest.beat * 2.5); if (was < .05 && g.age >= .05) { this.mark(g.k); this.bit({ kind: K.ring, o: g.o, w: g.o.size, to: 3, life: .8, c: dim(g.A.c, 1.1), n: this.sides[i].up.clone(), p0: .05, p1: .3, must: 1 }); } if (!g.o.shown && t < 20) this.say2(g.k, g.o, `${g.o.w.name}: ${g.A.say(pc(g.most), this.whose(i)).replace(/^Y(our)|^T(heir)/, (m) => m.toLowerCase())}`); }
      if (t > 0 && !this.said2.has(i)) { this.said2.add(i); if (I.T.tinder) this.tinder(i); if (I.T.after) for (const o of this.lit(i)) if (o.ks.includes('shadow')) { this.mark('after'); for (let j = 1; j <= LOOK.ghost.n; j++) this.ghosts.push({ o, lag: j * LOOK.ghost.far, age: 0, life: LOOK.ghost.life, c: VIOLET, k: 1 - j * .22 }); } }
      const C = this.rule(i, 'nofade'); if (C && !this.ended) for (const o of this.lit(1 - i)) if (o.p.burn > .2) { this.mark('nofade'); this.say2('nofade', C, `${C.w.name}: ${this.whose(i).toLowerCase()} Burn never fades`); }
      if (this.rule(i, 'prism')) { this.mark('prism'); const o = this.rule(i, 'prism'); this.beatIn = (this.beatIn ?? 0) - d; if (this.beatIn <= 0 && !this.ended) { this.beatIn = LOOK.heart.beat; this.bit({ kind: K.ring, o, w: o.size * 1.1, to: 2.3, life: 1.0, c: [1.1, .85, .8], n: this.sides[i].up.clone(), p0: .04, p1: .2 }); } }
      if (I.T.hold || I.T.give) { for (const o of this.lit(i)) if (o.p.charge > (this.six(i, 'light') ? 3 : 2)) { this.mark('overcharge'); if (Math.random() < d * 7) { const a = ball(), b = ball(); this.runs.push({ arc: o, a, b, age: 0, life: .16, seed: Math.random() }); } } }
      for (const o of this.lit(i)) { if (I.T.tide && t > 0 && t < I.T.tide) this.mark('tide'); if (I.T.rush && o.p.charge > 0 && t > 0) this.mark('rush'); if (o.lump && Math.random() < d * (low ? .5 : 1.4)) this.shed(o); }
    }
  }
  // What a raider leaves behind it on its way.
  shed(o) { const k = o.w.kinds[0], p = this.a.copy(o.at).addScaledVector(ball(), o.size * 1.1).clone(), v = (o.move ?? new V()).clone().multiplyScalar(-.15); if (k === 'heat') this.bit({ kind: K.fire, p, vel: v, w: o.size * .5, to: 1.6, life: 1, rot: rnd(TAU), turn: 1, al: .7 }); else if (k === 'shadow') this.bit({ kind: K.smoke, p, vel: v, w: o.size * .9, to: 1.9, life: 1.5, c: [.05, .02, .12], rot: rnd(TAU), al: .9, p0: .7 }); else if (k === 'water') this.bit({ kind: K.steam, p, vel: v, w: o.size * .9, to: 1.7, life: 1.3, c: [.05, .42, .25], rot: rnd(TAU), al: .6 }); else this.bit({ kind: K.glow, p, vel: v, w: o.size * .14, life: 1.1, c: dim(HUE[k], 1.6) }); }

  // ---- Handed to the picture with everything else
  extra(g) {
    super.extra?.(g); if (!this.gifts) return; g.quiet = 1; const t = this.T, lv = this.d.level, E = g.cam.matrixWorld.elements, R = new V(E[0], E[1], E[2]), U = new V(E[4], E[5], E[6]), P = new V();
    for (const i of [0, 1]) {
      const al = this.stays(i); if (al < .02) continue; const S = this.sides[i], I = this.now.info(i), F = this.fronts[i], L = this.lit(i), ready = clamp((this.intro - 1.0) / 1.2), wide = S.R[S.far] * LOOK.field.wide;
      for (const [n, k] of ['water', 'light', 'shadow'].entries()) if (this.six(i, k)) { const run = F.k === k ? clamp(F.age / LOOK.field.run) : 1; g.sprite(K.field, S.starAt, wide, wide, 0, dim(k === 'water' ? [.06, .95, .62] : k === 'light' ? [1.25, .78, .26] : [.42, .16, 1.25], LOOK.field.al[k]), al * ready, 0, .2 + i * .4, n, run < 1 ? run : 0, S.up); if (!this.ended) this.mark(`floor ${k}`); }
      const black = this.six(i, 'shadow'), sun = this.rule(i, 'eclipse'); this.sunK[i] = black || sun ? mix(1, .10, ready) : 1; if (black || sun) { const c = sun ? [1.7, 1.05, .32] : [.62, .24, 1.7], r = S.starR; P.copy(g.cam.position).sub(S.starAt).normalize().multiplyScalar(r * .2).add(S.starAt); for (let j = 0; j < 2; j++) /* twice, or the star still shines through */ g.sprite(K.hollow, P, r * 1.72 * LOOK.eclipse.disc, r * 1.72 * LOOK.eclipse.disc, t * .12, dim(c, al * ready * (j ? 1 : 0)), 1, 1 - al * ready, i * .3); if (sun) { const a = .5 + .5 * Math.sin(t * .35), q = P.clone().addScaledVector(R, r * .75).addScaledVector(U, r * .62); g.sprite(K.flare, q, r * (1.6 + a * .5), r * (1.6 + a * .5), .4, dim([1.6, 1.15, .5], al * ready)); } }
      // the gift of a legendary planet, and the crest it leaves round everybody
      for (const [n, G] of this.gifts[i].slice(0, LOOK.crest.most).entries()) { if (G.o.shown) continue; const C = LOOK.crest, step = C.give / Math.max(1, L.length); let j = 0; for (const o of L) { const v = G.v[o.r] / G.most; if (v < .05) continue; const due = G.o === o ? 0 : j++ * step * .5, k = clamp((G.age - due) / .45); if (o !== G.o && k > 0 && k < 1) { const M = new V().copy(G.o.at).lerp(o.at, .5).addScaledVector(S.up, 2.2); g.beam(B.link, G.o.at, M, o.at, dim(G.A.c, 1.5), .55, al, clamp(k * 2 - 1), clamp(k * 2), o.seed, G.o.at.distanceTo(o.at)); } const w = clamp((G.age - due - .3) / .4); if (w > 0) { const z = o.size * (C.wide + n * C.step) * mix(1.5, 1, ease(w)) * (G.o === o ? 1.12 : 1); g.sprite(K.crest, o.at, z, z, (n % 2 ? -1 : 1) * t * C.turn + o.seed * 6, G.A.c, al * w * C.al * (G.A.k ?? 1) * mix(.45, 1, v) * (1 + (1 - w) * 1.5), G.beat + (1 - w), o.seed, G.A.n, G.A.s); } } }
      const T = I.T, tide = T.tide && this.now.t > 0 ? clamp((T.tide - this.now.t) / LOOK.trail.fade) : 0; for (const o of L) { if (tide > 0 && !this.ended) this.trail(g, o, LOOK.trail.tide, B.water, FOAM, o.size * .72, al * tide * .8); if (T.rush && o.p.charge > 0 && !this.ended) this.trail(g, o, LOOK.trail.rush * (1 + .15 * o.p.charge), B.light, HUE.light, o.size * 1.5, al); }
      const gate = this.rule(i, 'gate'); if (gate) this.web(g, i, gate, L, al * ready); const K2 = this.rule(i, 'nofade'); if (K2) for (const o of this.lit(1 - i)) if (o.p.burn > .2 || o.leash > .02) { o.leash = mix(o.leash ?? 0, o.p.burn > .2 ? 1 : 0, .08); g.sprite(K.crest, o.at, o.size * 1.62, o.size * 1.62, -t * .25 + o.seed * 6, [1.6, .34, .10], al * o.leash * .9, 0, o.seed, 14, 6); }
      for (const o of L) this.carries(g, o, S, R, U, al * ready, t, lv);
    }
    this.passing2(g, R, U);
  }
  // Light a planet draws behind it along its ring.
  trail(g, o, far, kind, c, w, k) { const S = this.sides[o.i], r = S.R[o.r], at = (lap, r) => { const a = lap * TAU; return S.starAt.clone().addScaledVector(S.aim, Math.cos(a) * r).addScaledVector(S.side, Math.sin(a) * r).addScaledVector(S.up, (o.r % 2 ? 1 : -1) * RINGS.high * .5 * S.big); }, A = at(o.lap - far, r), M = at(o.lap - far / 2, r / Math.cos(far * Math.PI)); g.beam(kind, A, M, o.at, c, w, k, 0, 1, o.seed, far * TAU * r); }
  web(g, i, C, L, al) { const t = this.T, S = this.sides[i], open = clamp(1 - (this.real - (this.gateAt ?? -9)) / .7); g.sprite(K.crest, C.at, C.size * 1.95, C.size * 1.95, t * .12, [.35, 1.25, 1.15], al, open, C.seed, 12, 7); let n = 0; for (const o of L) if (o !== C) { const M = new V().copy(C.at).lerp(o.at, .5).addScaledVector(S.up, 1.4); g.beam(B.link, C.at, M, o.at, dim([.25, 1.05, .95], .55 + open * 1.4), .22 + open * .3, al * .8, 0, 1, o.seed, C.at.distanceTo(o.at)); const k = (t * .5 + n++ * .37) % 1; g.sprite(K.glow, this.along(C.at, M, o.at, k), .3, .3, 0, dim([.5, 1.5, 1.2], al)); } if (!this.ended) this.mark('web'); }
  // What a planet carries: its building, its moon, and what makes a raider a raider.
  carries(g, o, S, R, U, al, t, lv) {
    if (al < .5) return; const r = o.size, p = o.p, P = new V(), W = LOOK.works, hot = clamp(o.wind * 1.3);
    if (p.b === 'arsenal') { const n = p.great ? W.great : W.spear; for (let j = 0; j < n; j++) { const a = j / n * TAU + t * .35 + o.seed * 6, s = Math.cos(a), u = Math.sin(a); P.copy(o.at).addScaledVector(S.side, s * r * 1.5).addScaledVector(S.up, u * r * 1.5).addScaledVector(S.aim, r * (.25 - hot * .35)); g.shard(P, [r * .12, r * .12, r * (p.great ? .78 : .62)], to(S.aim), [.34, .33, .36], .25, hot * 1.1 + .12); if (p.great || hot > .3) g.sprite(K.glow, P.addScaledVector(S.aim, r * .5), r * .24, r * .24, 0, dim([1.6, .42, .08], .35 + hot)); } this.mark('arsenal'); }
    else if (p.b === 'bastion') { const n = p.great ? W.whole : W.plate; for (let j = 0; j < n; j++) { const a = (j + .5) / n * TAU + t * .12 + o.seed * 6, d = new V().copy(S.aim).multiplyScalar(.62).addScaledVector(S.side, Math.cos(a) * .78).addScaledVector(S.up, Math.sin(a) * .78).normalize(); P.copy(o.at).addScaledVector(d, r * (1.5 + o.hurt * .12)); g.shard(P, [r * .46, r * .46, r * .09], to(d), [.36, .44, .56], .4, o.hurt * .5); } this.mark('bastion'); }
    else if (p.b === 'relay') { const inn = new V().copy(S.starAt).sub(o.at).normalize(); for (const x of p.great ? [1, -1] : [1]) { const d = inn.clone().multiplyScalar(x); P.copy(o.at).addScaledVector(d, r * 1.35); g.shard(P, [r * .075, r * .075, r * .46], to(d), [.5, .55, .66], .4, 0); P.addScaledVector(d, r * .34); const q = .45 + .35 * Math.sin(t * 2.4 + x) + hot * 1.6; g.sprite(K.ring, P, r * .66, r * .66, 0, dim(SILVER, .9 + hot * 1.4), 1, 0, o.seed, .07, 0, d); g.sprite(K.ring, P.addScaledVector(d, r * .16), r * .42, r * .42, 0, dim(SILVER, .7 + hot * 1.4), 1, 0, o.seed, .09, 0, d); g.sprite(K.glow, P, r * .3, r * .3, 0, dim(SILVER, q)); } this.mark('mast'); }
    if (p.moon) { const a = t * LOOK.moon.pace + o.seed * 9, c = HUE[p.moon]; P.copy(o.at).addScaledVector(S.side, Math.cos(a) * r * LOOK.moon.far).addScaledVector(S.aim, Math.sin(a) * r * LOOK.moon.far).addScaledVector(S.up, Math.sin(a + 1) * r * .45); const l = new V().copy(S.starAt).sub(P).normalize(); g.sprite(K.ball, P, r * LOOK.moon.size, r * LOOK.moon.size, 0, dim(c, 1.1), 1, 0, o.seed, l.dot(R) + .25, l.dot(U) + .35); this.mark('moon'); }
    if (p.id === 'cynosure') for (const [j, k] of LOOK.heart.rings.entries()) { const a = t * .22 + j * TAU / 5, n = new V().copy(S.up).multiplyScalar(.55).addScaledVector(S.side, Math.cos(a)).addScaledVector(S.aim, Math.sin(a)).normalize(), z = r * (1.5 + j * .10), b = new V().crossVectors(n, S.up).normalize(), q = new V().crossVectors(n, b), h = t * (1.1 + j * .17) + j; g.sprite(K.ring, o.at, z * 1.02, z, 0, dim(HUE[k], 1.0), al, 0, j * .2, .030, .25, n); P.copy(o.at).addScaledVector(b, Math.cos(h) * z).addScaledVector(q, Math.sin(h) * z); g.sprite(K.glow, P, r * .30, r * .30, 0, dim(HUE[k], 2.2)); }
    if (p.id === 'gemina') { const a = t * .8, q = P.copy(o.at).addScaledVector(S.side, Math.cos(a) * r * 1.5).addScaledVector(S.aim, Math.sin(a) * r * 1.5); (o.two ??= new V()).copy(q); g.sprite(K.ball, q, r * .72, r * .72, 0, [.5, .75, .62], .9, 2, o.seed); }
    if (p.id === 'morrow') for (let j = 0; j < 7; j++) { const a = t * .5 + part(o.seed, j) * .9 + 2, z = r * (1.75 + part(o.seed, j + 9) * .3); P.copy(o.at).addScaledVector(S.side, Math.cos(a) * z).addScaledVector(S.aim, Math.sin(a) * z).addScaledVector(S.up, (part(o.seed, j + 30) - .5) * r * .5 + r * .3); const s = r * mix(.07, .2, part(o.seed, j + 50)); g.shard(P, [s, s * .8, s * .7], to(new V(part(o.seed, j + 60) - .5, part(o.seed, j + 70) - .5, .6).normalize()), [.13, .10, .16], 0, .25, g.rocks); if (!j) g.sprite(K.glow, P, r * .55, r * .55, 0, dim(VIOLET, .7)); }
    if (o.lump) this.raider(g, o, S, t, lv);
  }
  raider(g, o, S, t, lv) {
    const r = o.size, k = o.w.kinds[0], P = new V(), N = LOOK.raid, few = lv ? 1 : .7, turn = o.spin * 2 + o.seed * 9, c = Math.cos(turn), s = Math.sin(turn), spot = (j, far) => { const u = part(o.seed, j) * 2 - 1, a = part(o.seed, j + 31) * TAU, q = Math.sqrt(1 - u * u), x = q * Math.cos(a), z = q * Math.sin(a), d = new V(x * c + z * s, u, z * c - x * s); P.copy(o.at).addScaledVector(d, r * far); return d; }; this.mark(`raider ${k}`);
    if (k === 'heat' || k === 'shadow') for (let j = 0; j < N.rocks * few; j++) { const a = t * mix(.35, .8, part(o.seed, j)) + part(o.seed, j + 7) * TAU, z = r * mix(1.35, 1.85, part(o.seed, j + 13)), q = r * mix(.09, .27, part(o.seed, j + 19)); P.copy(o.at).addScaledVector(S.side, Math.cos(a) * z).addScaledVector(S.aim, Math.sin(a) * z).addScaledVector(S.up, (part(o.seed, j + 23) - .5) * r * .9); g.shard(P, [q, q * .8, q * .9], to(new V(part(o.seed, j + 60) - .5, part(o.seed, j + 70) - .5, .6).normalize()), k === 'heat' ? [.09, .05, .04] : [.05, .035, .09], 0, k === 'heat' ? .95 : 0, g.rocks); }
    if (k === 'shadow') { g.sprite(K.ring, o.at, r * 1.75, r * 1.75, t * .3, [.5, .16, 1.5], 1, 0, o.seed, .20, .95, this.toCam(o.at)); }
    else if (k === 'cold') for (let j = 0; j < N.spikes * few; j++) { const q = mix(.35, .75, part(o.seed, j + 19)), d = spot(j, .9 + q * .55); g.shard(P, [r * .13, r * .13, r * q], to(d), [.42, .70, 1], .9, 0); }
    else if (k === 'water') for (let j = 0; j < N.drops * few; j++) { spot(j, mix(1.25, 1.7, .5 + .5 * Math.sin(t * .9 + j * 2))); const q = r * mix(.13, .30, part(o.seed, j + 19)), l = new V().copy(S.starAt).sub(P).normalize(); g.sprite(K.ball, P, q, q, 0, [.05, .75, .45], .95, 1, part(o.seed, j), l.x + .2, l.y + .5); }
    else if (k === 'light') for (let j = 0; j < N.plates; j++) { const a = j / N.plates * TAU + t * .45, n = new V().copy(S.up).addScaledVector(S.side, .45).normalize(), b = new V().crossVectors(n, S.aim).normalize(), q = new V().crossVectors(n, b), d = new V().copy(b).multiplyScalar(Math.cos(a)).addScaledVector(q, Math.sin(a)); if (j === 2 || j === 5) continue; /* the ring is broken */ P.copy(o.at).addScaledVector(d, r * 1.55); g.shard(P, [r * .30, r * .17, r * .05], to(d), [.95, .62, .20], .75, .1); }
  }
  // What lasts a moment.
  passing2(g, R, U) {
    for (const q of this.ghosts) { const k = q.age / q.life, o = q.o; if (o.shown) continue; const p = q.off ? o.at.clone().addScaledVector(q.off, 1 - k * .4) : this.spot(o.i, o.r, o.lap - q.lag * (1 - ease(k)), new V()); g.sprite(K.ball, p, o.size, o.size, 0, q.c, q.k * (1 - k * k), 2, o.seed); }
    for (const q of this.pits) { const k = q.age / q.life, o = q.o, n = this.toCam(o.at), p = o.at.clone().addScaledVector(n, o.size * 1.05); g.sprite(K.field, p, o.size * mix(2.7, .9, ease(k)), o.size, 0, [.55, .22, 1.6], (1 - k) * 1.3, 0, o.seed + this.T * .2, 2, 0, n); }
    for (const q of this.snaps) { const k = q.age / LOOK.snap.life, o = q.o, z = o.size * mix(1.6, 3.2, 1 - (1 - k) ** 3), p = o.at.clone().addScaledVector(this.toCam(o.at), o.size * 1.05); g.sprite(K.crest, p, z, z, .26, [.7, 1.1, 1.9], (1 - k) * 1.4, 1 - k, 0, 6, 3); g.sprite(K.crest, p, z * .6, z * .6, .78, [.5, .9, 1.7], (1 - k), 1 - k, 0, 6, 3); }
    for (const q of this.runs) { if (q.age < 0) continue; const k = q.age / q.life;
      if (q.L) { for (let j = 1; j < q.L.length; j++) { const A = q.L[j - 1], Z = q.L[j], M = new V().copy(A.at).lerp(Z.at, .5).addScaledVector(this.sides[A.i].up, 1.2); g.beam(B.shadow, A.at, M, Z.at, HUE.shadow, .45, (1 - k) * .9, 0, clamp(k * 6 - j * .6 + .6), (q.seed + j * .2) % 1, A.at.distanceTo(Z.at)); } for (const o of q.L) if (!o.shown) g.sprite(K.ring, o.at, o.size * mix(2.3, 1.3, k), o.size, 0, dim([.6, .22, 1.7], (1 - k) * .8), 1, 0, o.seed, .06, .8, this.toCam(o.at)); }
      else if (q.up) { const o = q.up, S = this.sides[o.i], r = o.size; for (let j = 0; j < 3; j++) { const a0 = q.age * 9 + j * TAU / 3, at = (x) => { const a = a0 + x * 2.6, h = (x - .35) * 3.2 * r; return o.at.clone().addScaledVector(S.side, Math.cos(a) * r * 1.35).addScaledVector(S.aim, Math.sin(a) * r * 1.35).addScaledVector(S.up, h); }, A = at(0), M0 = at(.5), Z = at(1), M = M0.multiplyScalar(2).addScaledVector(A, -.5).addScaledVector(Z, -.5); g.beam(B.water, A, M, Z, FOAM, r * .5, 1 - k * k, 0, clamp(k * 3), (q.seed + j * .3) % 1, r * 4); } }
      else if (q.arc) { const o = q.arc, r = o.size * 1.3, A = o.at.clone().addScaledVector(q.a, r), Z = o.at.clone().addScaledVector(q.b, r), M = new V().copy(q.a).add(q.b).normalize().multiplyScalar(r * 1.9).add(o.at); g.beam(B.light, A, M, Z, HUE.light, .34, 1 - k, 0, 1, q.seed, r * 2); } }
  }
  skip() { this.ghosts = []; this.runs = []; this.pits = []; this.snaps = []; super.skip(); }
};

// Strikes of their own, for the legendary planets whose Unique has nothing to show in a fight. act: as it fires; beam: on the way, over the usual beam; land: where it hits.
const way = (T, s, n = 0) => { const { to: Z, bow } = s.hits[n], d = new V().copy(Z.at).sub(s.me.at).normalize(), A = s.from.clone().lerp(s.me.at, .35).addScaledVector(d, s.me.size * .8), E = Z.at.clone().addScaledVector(d, -Z.size * .8), q = clamp(s.age / s.fly), after = clamp((s.age - s.fly) / .3); return { A, E, M: A.clone().lerp(E, .5).add(bow), d, Z, q, after, head: ease(q) * .35 + q * .65, len: A.distanceTo(E), S: T.sides[s.i] }; };
const SIGN = {
  // The Lit Gale: a wall of weather, lit from behind.
  isolde: {
    act(T, s, me) { T.bit({ kind: K.flare, o: me, w: me.size * 4.2, life: .6, c: [1.5, 1.05, .45], rot: 0, must: 1 }); T.light(me.pos, HUE.light, 3, .5, me.size * 3); },
    beam(T, s) { const g = T.d; if (s.age < 0) return; const W = way(T, s), L = LOOK.gale; if (W.after >= 1) return; const U = new V().crossVectors(W.d, W.S.side).normalize(), tail = W.after > 0 ? W.after : Math.max(0, W.head - .75); for (let j = 0; j < L.beams; j++) { const f = (j / (L.beams - 1) - .5) * 2, off = W.S.side.clone().multiplyScalar(f * 2.2).addScaledVector(W.S.up, (1 - Math.abs(f)) * .9); g.beam(B.ice, W.A.clone().addScaledVector(off, .55), W.M.clone().addScaledVector(off, 1.3), W.E.clone().addScaledVector(off, .45), HUE.cold, 1.0, (1 - W.after) * .8, tail, clamp(W.head - Math.abs(f) * .05), (s.seed + j * .23) % 1, W.len); } for (let j = 0; j < (T.d.level ? L.flakes : 6); j++) { const f = clamp(W.head - part(s.seed, j) * .3), p = T.along(W.A, W.M, W.E, f).addScaledVector(W.S.side, (part(s.seed, j + 9) - .5) * 4.6).addScaledVector(U, (part(s.seed, j + 19) - .5) * 2.4), z = mix(.05, .13, part(s.seed, j + 29)); if (W.q < 1) g.shard(p, [z, z, z * .3], to(new V(Math.sin(s.age * 9 + j), Math.cos(s.age * 7 + j), .5).normalize()), [.7, .85, 1], 1, 0); } const p = T.along(W.A, W.M, W.E, Math.max(0, W.head - .12)); if (W.q < 1) g.sprite(K.glow, p, 3.0, 3.0, 0, [.85, .58, .22]); },
    land(T, s) { const o = s.hits[0].to; T.bit({ kind: K.frost, o, front: 1, w: o.size * 2.9, to: 1.2, life: .7, c: [.55, .8, 1.5], rot: rnd(TAU), must: 1 }); },
  },
  // The Great Wave: it has been round the planet a hundred times, and it is still growing. Each strike of the fight is larger than the last, as its Growth is.
  thetis: {
    beam(T, s) { const g = T.d; if (s.age < 0) return; const W = way(T, s), big = Math.min(LOOK.wave.most, 1 + .12 * (s.me.p?.n ?? 1)); if (W.q < 1) { const p = T.along(W.A, W.M, W.E, W.head), b = T.along(W.A, W.M, W.E, Math.max(0, W.head - .06)), n = new V().copy(p).sub(b).normalize(); for (const [k, x] of [[0, 1], [.07, .74], [.14, .5]]) g.sprite(K.splash, T.along(W.A, W.M, W.E, Math.max(0, W.head - k)), 1.55 * big * x, 1, 0, dim([.10, 1.35, .85], x), 1, .12 + k, s.seed + k, 0, 0, n); } g.beam(B.water, W.A, W.M, W.E, HUE.water, 1.25 * big, (1 - W.after) * .9, W.after > 0 ? W.after : Math.max(0, W.head - .6), W.head, s.seed, W.len); },
    land(T, s) { const o = s.hits[0].to, big = Math.min(LOOK.wave.most, 1 + .12 * (s.me.p?.n ?? 1)), n = T.toCam(o.pos); for (const [w, x] of [[0, 1], [.12, .75]]) T.bit({ kind: K.splash, o, n, w: o.size * 1.1 * x, to: 2.1 * big, life: .8, wait: w, c: [.10, 1.25, .8], front: 1, must: 1 }); },
  },
  // Everything here comes in pairs: its ghost fires with it, and where the one burns the other drowns.
  gemina: {
    act(T, s, me) { if (me.two) T.bit({ kind: K.flare, p: me.two.clone(), w: me.size * 1.8, life: .3, c: [.5, 1.2, .9] }); },
    beam(T, s) { const g = T.d, me = s.me; if (s.age < 0 || !me.two) return; const W = way(T, s), A = me.two.clone(), up = W.S.up, tail = W.after > 0 ? W.after : Math.max(0, W.head - .8), M = W.M.clone().multiplyScalar(1); g.beam(B.water, A, M.clone().addScaledVector(W.S.side, 2.6).addScaledVector(up, -1.2), W.E, HUE.water, .85, 1 - W.after, tail, W.head, s.seed, W.len); g.beam(B.fire, A, M.clone().addScaledVector(W.S.side, -2.6).addScaledVector(up, 1.2), W.E, HUE.heat, .8, 1 - W.after, tail, W.head, (s.seed + .4) % 1, W.len); },
    land(T, s) { const o = s.hits[0].to, n = T.toCam(o.pos); T.bit({ kind: K.steam, o, front: 1, w: o.size * 1.9, to: 1.8, life: .9, c: [.55, .62, .6], rot: rnd(TAU), al: .9 }); T.bit({ kind: K.ring, o, w: o.size, to: 2.2, life: .5, c: [1.5, .45, .1], n, p0: .05, p1: .3 }); T.bit({ kind: K.ring, o, w: o.size, to: 2.2, life: .5, wait: .12, c: FOAM, n, p0: .05, p1: .3 }); },
  },
  // The Thirsty Pit: everything runs down into it.
  proserpine: {
    land(T, s) { const o = s.hits[0].to, n = T.toCam(o.pos), U = T.sides[o.i]; T.pits.push({ o, age: 0, life: LOOK.pit.life }); for (let j = 0; j < (T.d.level ? 16 : 9); j++) { const a = rnd(TAU), d = new V().crossVectors(n, U.up).normalize().multiplyScalar(Math.cos(a)), e = new V().crossVectors(n, d).normalize().multiplyScalar(Math.sin(a)), dir = d.add(e).normalize(), far = o.size * rnd(3.2, 2.1); T.bit({ kind: K.spark, p: o.at.clone().addScaledVector(dir, far).addScaledVector(n, o.size), vel: dir.clone().multiplyScalar(-far * 2.4), w: .45, h: .05, life: rnd(.5, .3), c: [.9, .45, 1.7], drag: 0 }); } },
  },
  // The Drowning Storm: it throws the sea into the sky.
  nereid: {
    beam(T, s) { const g = T.d; if (s.age < 0) return; const W = way(T, s), U = new V().crossVectors(W.d, W.S.side).normalize(), tail = W.after > 0 ? W.after : Math.max(0, W.head - .7), turn = s.age * 14; for (let j = 0; j < 3; j++) { const a = turn + j * TAU / 3, off = W.S.side.clone().multiplyScalar(Math.cos(a) * 2.1).addScaledVector(U, Math.sin(a) * 2.1); g.beam(j === 1 ? B.shadow : B.water, W.A, W.M.clone().add(off), W.E, HUE.water, j === 1 ? .7 : .6, 1 - W.after, tail, W.head, (s.seed + j * .3) % 1, W.len); } const z = Math.floor(s.age / .05); if (z % 2 === 0) g.beam(B.light, W.A, W.M.clone().addScaledVector(W.S.up, (part(s.seed, z) - .5) * 6).addScaledVector(W.S.side, (part(s.seed, z + 9) - .5) * 6), W.E, [.35, 1.1, 1.3], .7, 1 - W.after, tail, W.head, .5, W.len); },
    land(T, s) { const o = s.hits[0].to, up = T.sides[o.i].up; T.bit({ kind: K.splash, o, front: 1, n: T.toCam(o.pos), w: o.size * 1.2, to: 2.4, life: .7, c: [.12, 1.1, .9], must: 1 }); for (let j = 0; j < (T.d.level ? 16 : 8); j++) T.bit({ kind: K.spark, p: o.at.clone().addScaledVector(ball(), o.size), vel: up.clone().multiplyScalar(rnd(13, 6)).add(ball().multiplyScalar(2)), w: .5, h: .04, life: rnd(.7, .4), c: [.2, 1.3, 1.1], drag: 1 }); },
  },
  // The Undertow: it gives back more than it takes, and the sea there flowers.
  calypso: {
    land(T, s) { const o = s.hits[0].to, me = s.me; if (me.at && T.links.length < 20) for (const x of [-1, 1]) T.links.push({ a: o, b: me, kind: B.water, c: HUE.water, age: -.1, life: .8, w: .55, bow: T.sides[s.i].side.clone().multiplyScalar(3 * x).addScaledVector(T.sides[s.i].up, 1), seed: Math.random() }); for (let j = 0; j < (T.d.level ? LOOK.petals : 6); j++) T.bit({ kind: K.glow, o: null, p: o.at.clone().addScaledVector(ball(), o.size * 1.2), vel: me.at.clone().sub(o.at).multiplyScalar(rnd(1.1, .7)).add(ball().multiplyScalar(3)), w: rnd(.26, .12), life: rnd(1.1, .7), c: j % 2 ? [1.5, .5, .95] : [.5, 1.4, .9], drag: .4 }); },
  },
};
export const SIGNS = Object.keys(SIGN);
