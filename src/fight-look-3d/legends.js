// What single legendary planets show in a fight on the 3D stage (Brian, 2026-12-30: "We could give legendary planets unique VFX in combat where applicable"). Only for the game (src/galaxy4/fight3d.js): the look test stays as it was scored. Nothing here changes a fight; it only shows what the rules have done.
//   Orpheon  (crown)    beams run from every planet to the outermost one while it gets ready to fire
//   Ondine   (steam)    steam rises from whoever burns by your hand and drifts to the planet it mends
//   Phaedra  (phoenix)  the first planet lost goes dark, then opens wings of fire and is back
//   Mirador  (thorn)    a mirror flashes before the outermost planet and part of the blow bends back
//   Argent   (chain)    lightning runs from the planet that struck charged to the next one inward
import { Vector3 as V } from 'three';
import { B, K } from './draw.js';
import { chainTo } from '../galaxy4/core.js';

export const LEGEND = {
  crown: { from: .56, wide: [.10, .24], spire: 7, push: .3, c: [.42, .34, 1.5] },          // the part of its lap from which the outermost planet is fed; how wide the beams are, first and last; how high the light on Orpheon stands, in planets; how much wider the shot is
  steam: { rate: [11, 16, 21], most: [16, 24, 32], life: 1.6, wide: [1.1, 2.9], c: [.50, .66, .70] }, // clouds a second and at most, by step of quality; seconds on the way; how large, first and last
  phoenix: { hold: 2.35, rise: 1.0, life: 1.75, open: .5, feathers: 5, long: 4.6 },          // seconds the clock waits; when it comes back; how long the wings stand and how fast they open; feathers to a side; how long, in planets
  thorn: { fly: .36, again: .32, weak: .22 },                                              // the way back; the least time between two whole mirrors; blows weaker than this only glint
  chain: { life: .75, wide: 1.1, stay: 1.2 },
  hush: .7,                                                                                // how far everything else steps back while one of them has its moment
};
const TAU = Math.PI * 2, clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), mix = (a, b, k) => a + (b - a) * k, ease = (x) => x * x * (3 - 2 * x), dim = (c, k) => [c[0] * k, c[1] * k, c[2] * k], rnd = (a = 1, b = 0) => b + Math.random() * (a - b), ball = () => new V(rnd(1, -1), rnd(1, -1), rnd(1, -1)).normalize();
const FIRE = [1, .20, .025], GOLD = [1, .62, .18], ICE = [.32, .62, 1.3];

export const withLegends = (Stage) => class extends Stage {
  start(...a) { Object.assign(this, { clouds: [], wings: [], bolts: [], told: new Set(), seenLegends: {}, mirrorAt: -9, quietFor: 0, hush: 0, gather: [0, 0], cloudDue: [0, 0] }); super.start(...a); }
  rule(i, k) { const id = this.now.info(i).rule[k]; return id && this.all.find((o) => o.i === i && o.p.id === id); } // who gives this rule, as long as it is lit
  // The first time in a fight it is said in words, unless the strip is busy with a planet going dark.
  tell(k, o, text) { this.seenLegends[k] = (this.seenLegends[k] ?? 0) + 1; if (this.told.has(k) || this.speed > 2 || !this.ui.legend) return; if (this.ui.legend(this, o, text, k === 'phoenix')) this.told.add(k); }

  act({ i, e }) {
    if (e.burnt) return super.act({ i, e }); const side = this.now.sys[i].side, own = e.hits.filter((h) => h.side === side) /* what a mirror threw back */, me = this.who(i, e.r), I = this.now.info(i), n = this.shots.length; super.act({ i, e: own.length ? { ...e, hits: e.hits.filter((h) => h.side !== side) } : e }); const s = this.shots.length > n ? this.shots.at(-1) : null; if (s && own.length) { s.back = own; if (own.some((h) => h.dead)) this.wait = s; /* the clock waits for what comes back: it can end the fight */ }
    const crown = this.rule(i, 'crown'); if (crown && s && !e.set && me.r === I.on.at(-1)?.r && I.on.length > 1) { s.pow = Math.min(1.2, s.pow + LEGEND.crown.push); s.crown = true; const c = LEGEND.crown.c; this.bit({ kind: K.ring, o: me, w: me.size * 1.3, to: 2.6, life: .5, c: dim(c, 1.5), n: this.toCam(me.pos), p0: .05, p1: .4 }); this.light(me.pos, c, 2.4, .4, me.size * 2.4); this.gather[i] = 0; }
    if (e.charged && I.rule.chain) { const on = this.all.filter((o) => o.i === i && (!o.p.dark || o === me)).sort((a, b) => a.r - b.r), to = chainTo(on, { j: on.indexOf(me), r: me.r }); if (to && to !== me && e.charge.includes(to.r)) this.pass(me, to); }
  }
  pass(a, to) {
    const L = LEGEND.chain; if (this.bolts.length > 7) this.bolts.shift(); this.bolts.push({ a, b: to, age: 0, seed: Math.random(), hit: false }); this.moment(.4); const who = this.rule(a.i, 'chain'); if (who) this.tell('chain', who, `${who.w.name} passes the Charge on`); else this.seenLegends.chain = (this.seenLegends.chain ?? 0) + 1; this.bit({ kind: K.flare, o: a, w: a.size * 1.9, life: .3, c: dim(GOLD, 1.1), rot: .4, front: 1 }); this.light(a.pos, GOLD, 1.2, L.life, a.size * 2);
  }

  land(s) {
    if (s.bounce) { this.bouncing = true; super.land(s); this.bouncing = false; return; } super.land(s); if (!s.back || !s.hits.length) return;
    const m = s.hits.reduce((a, q) => (q.to.r > a.to.r ? q : a)).to, T = LEGEND.thorn, dead = s.back.some((h) => h.dead), dir = s.from.clone().sub(m.at).normalize(), whole = dead || (s.pow > T.weak && this.real - this.mirrorAt > T.again), on = this.on; this.on = null;
    const n = dir.clone().addScaledVector(this.toCam(m.pos), .7).normalize(); this.bit({ kind: K.ring, o: m, front: 1, n, w: m.size * 1.35, to: 1.25, life: whole ? .55 : .3, c: dim(ICE, whole ? 2.2 : 1.1), p0: .05, p1: .02 });
    if (whole) { this.mirrorAt = this.real; this.moment(.7); this.bit({ kind: K.mirror, o: m, front: 1, n: dir.clone().addScaledVector(this.toCam(m.pos), .9).normalize(), w: m.size * 2.1, to: 1.12, life: .75, c: ICE, must: 1 }); this.bit({ kind: K.flare, o: m, front: 1, w: m.size * 3.4, life: .4, c: [1.0, 1.3, 1.8], rot: .78, must: 1 }); this.bit({ kind: K.ring, o: m, front: 1, n, w: m.size * .7, to: 2.2, life: .45, c: [.9, 1.2, 1.7], p0: .03, p1: 0 }); this.light(m.pos, ICE, 3, .35, m.size * 2.2); if (this.fx.playing < 6) this.fx.play('block', { gain: .7, rate: 1.35, pan: this.pan(m.i) }); const who = this.rule(m.i, 'thorn') ?? this.all.find((o) => o.i === m.i && o.w.rules?.includes('thorn')); if (who) this.tell('thorn', who, `${who.w.name} reflects it`); }
    this.on = on; if (!whole) { this.seenLegends.thorn = (this.seenLegends.thorn ?? 0) + 1; return; } const S = this.sides[m.i], b = { me: m, i: m.i, bounce: true, e: { ...s.e, kinds: ['cold'], charged: false, set: true, hits: s.back, echo: [], put: [], mend: [], charge: [] }, age: 0, fly: T.fly, from: m.pos.clone(), pow: clamp(s.pow, .55, 1), seed: Math.random(), dies: dead, big: false, hits: s.back.map((h) => ({ h, to: s.me, bow: S.up.clone().multiplyScalar(-.6) })) }; this.shots.push(b); if (dead) this.wait = b;
  }
  // While one of them has its moment, all other beams are fainter.
  show() { this.d.quiet = 1 - LEGEND.hush * this.hush; super.show(); }
  beam(s) { const q = this.d.quiet; if (s.bounce) return this.shine(s); if (s.crown) this.d.quiet = 1; super.beam(s); this.d.quiet = q; }
  // What the mirror throws back: one straight white line, whatever came.
  shine(s) { const g = this.d, a = s.age, q = clamp(a / s.fly), after = clamp((a - s.fly) / .3), head = ease(q) * .3 + q * .7, tail = after > 0 ? after : 0; if (a <= 0 || head - tail < .01) return; g.quiet = 1; for (const { to, bow } of s.hits) { const d = new V().copy(to.at).sub(s.me.at).normalize(), A = new V().copy(s.me.at).addScaledVector(d, s.me.size * 1.1), Z = new V().copy(to.at).addScaledVector(d, -to.size * .8), M = new V().copy(A).lerp(Z, .5).add(bow), len = A.distanceTo(Z); g.beam(B.link, A, M, Z, [.45, .95, 2.2], .9 * s.pow + .3, 1 - after, tail, head, s.seed, len); g.beam(B.link, A, M, Z, [2.4, 2.7, 3.0], .3, 1 - after, tail, head, s.seed, len); if (q < 1) { const p = this.along(A, M, Z, head); g.sprite(K.flare, p, 2.0, 2.0, .78, [1.1, 1.4, 1.9]); g.sprite(K.glow, p, 1.0, 1.0, 0, [.8, 1.1, 1.7]); } } }
  moment(t) { this.quietFor = Math.max(this.quietFor, t); }
  jump(i, to) { if (!this.bouncing) super.jump(i, to); }

  // ---- The first planet lost comes back. The rules have lit it again already; the stage first lets it go dark.
  fall(o, by) { const n = this.queue.length; super.fall(o, by); if (this.queue.length > n && !o.p.dark && this.now.sys[o.i].rose === o.r && !o.back) { o.back = true; this.queue.at(-1).rise = true; } }
  holds(dt) { super.holds(dt); const h = this.hold; if (!h?.rise) return; h.time = LEGEND.phoenix.hold; h.soon = false; if (!h.near) { h.near = true; this.go({ kind: 'blow', o: h.o, at: h.o.pos.clone(), t: LEGEND.phoenix.hold }); } if (h.burst && !h.up && h.age > LEGEND.phoenix.rise) { h.up = true; this.rise(h.o); } }
  rise(o) {
    o.shown = false; o.falling = false; o.off = 0; o.rest = 0; o.rising = 0; o.crack = 0; o.ember = 1.2; o.hp = 0; o.glare = 1.6; o.glareC = FIRE; const who = this.all.find((q) => q.i === o.i && q.w.rules?.includes('phoenix')), on = this.on; this.on = null; this.wings.push({ o, age: 0, seed: Math.random() }); this.grey *= .2; this.moment(1.6); const n = this.toCam(o.pos);
    this.bit({ kind: K.flare, o, front: 1, w: o.size * 5.2, life: .6, c: [1.6, .8, .25], must: 1 }); this.bit({ kind: K.ring, o, n, w: o.size, to: 4.6, life: .8, c: [2, .55, .07], p0: .05, p1: .9, must: 1 }); this.sparks(o.pos, n.clone().multiplyScalar(.01), this.d.level ? 46 : 24, 13, [1.9, .6, .08], 1, 1.2, .045); this.light(o.pos, [1, .4, .08], 6, 1.1, o.size * 3); this.on = on; this.fx.play('win', { gain: .55, rate: 1.25 }); this.ui.rise?.(this, o); this.tell('phoenix', o, who && who !== o ? `${who.w.name} brings ${o.w.name} back` : `${o.w.name} is back`);
  }
  skip() { if (this.now && !this.ended) { this.clouds = []; this.wings = []; this.bolts = []; for (const o of this.all) if (o.shown && !o.p.dark) this.backAtOnce(o); } super.skip(); }
  backAtOnce(o) { o.shown = false; o.dark = 0; o.ember = 0; o.rising = null; o.off = 0; o.rest = 0; this.ui.rise?.(this, o); }

  // ---- What goes on all the time
  builds(d, dt, trial) {
    super.builds(d, dt, trial); if (trial) return; this.quietFor -= dt; this.hush = mix(this.hush, this.quietFor > 0 || Math.max(...this.gather) > .55 ? 1 : 0, 1 - Math.exp(-dt * 9)); const lv = this.d.level, quiet = this.ended || this.now.over;
    for (const o of this.all) if (o.rising != null) { o.rising += dt; o.dark = 1 - ease(clamp(o.rising / .5)); if (o.rising > .6) { o.dark = o.shown ? 1 : 0; o.rising = null; } }
    for (const i of [0, 1]) {
      const on = this.all.filter((o) => o.i === i && !o.shown && !o.falling), C = this.rule(i, 'crown'), f = on.find((o) => o.front); let g = 0; if (C && f && on.length > 1 && !quiet && this.intro > 1.6) { const l = f.lap - Math.floor(f.lap); g = clamp((l - LEGEND.crown.from) / (.97 - LEGEND.crown.from)); if (g > .35) this.tell1(i, C, f); } this.gather[i] = g > this.gather[i] ? mix(this.gather[i], g, 1 - Math.exp(-dt * 14)) : mix(this.gather[i], g, 1 - Math.exp(-dt * 9));
      const O = this.rule(i, 'steam'); if (!O || quiet) continue; const hot = this.all.filter((o) => o.i !== i && !o.shown && !o.falling && o.p.burn > .2), all = hot.reduce((a, o) => a + o.burn, 0); let to = null, gap = 0; for (const o of on) { const q = (o.wall - o.p.hp) / o.wall; if (q > gap + .003) { gap = q; to = o; } } /* to the planet with the smallest share of its Health left, as the rules mend (neediest in core.js) */ if (!to || all < .03 || gap < .01) continue;
      this.cloudDue[i] += d * LEGEND.steam.rate[lv] * clamp(.35 + all, 0, 1); while (this.cloudDue[i] >= 1) { this.cloudDue[i]--; if (this.clouds.length >= LEGEND.steam.most[lv]) continue; let x = Math.random() * all, from = hot[0]; for (const o of hot) if ((x -= o.burn) <= 0) { from = o; break; } const up = this.sides[i].up; this.clouds.push({ a: from, b: to, age: 0, life: LEGEND.steam.life * rnd(1.2, .85), off: ball().multiplyScalar(from.size * .8), bow: up.clone().multiplyScalar(rnd(6, 3)).add(ball().multiplyScalar(2)), rot: rnd(TAU), turn: rnd(.8, -.8), seed: Math.random(), w: rnd(1.15, .8) }); this.tell('steam', O, `${O.w.name} turns Burn into healing`); }
    }
    for (const q of this.clouds) { q.age += d; q.rot += q.turn * d; if (q.age >= q.life && !q.b.shown) { const r = q.b.size; if (Math.random() < .5) this.bit({ kind: K.steam, p: this.a.copy(q.b.at).addScaledVector(ball(), r * .9), vel: this.sides[q.b.i].up.clone().multiplyScalar(rnd(2.6, 1.4)), w: r * rnd(1.3, .9), to: 1.8, life: rnd(1.1, .8), c: LEGEND.steam.c, rot: rnd(TAU), turn: rnd(.6, -.6), al: .8, drag: .6 }); if (Math.random() < .3) this.bit({ kind: K.splash, o: q.b, w: r * 1.6, to: .8, life: .5, c: [.03, .7, .42], n: this.toCam(q.b.pos), front: 1 }); } } this.clouds = this.clouds.filter((q) => q.age < q.life);
    for (const q of this.bolts) { q.age += d; if (!q.hit && q.age > .14) { q.hit = true; const o = q.b; if (!o.shown) { this.bit({ kind: K.flare, o, w: o.size * 2.4, life: .34, c: dim(GOLD, 1.4), front: 1 }); this.bit({ kind: K.ring, o, w: o.size * 2.4, to: .5, life: .4, c: dim(GOLD, 1.6), n: this.toCam(o.pos), p0: .05, p1: .3 }); o.glare = Math.max(o.glare, .8); o.glareC = GOLD; } } } this.bolts = this.bolts.filter((q) => q.age < LEGEND.chain.stay); for (const q of this.wings) q.age += dt; this.wings = this.wings.filter((q) => q.age < LEGEND.phoenix.life && !q.o.shown);
  }
  tell1(i, C, f) { if (this.gather[i] <= .35) this.tell('crown', C, C === f ? `${C.w.name} draws on all your planets`.replace('your', i ? 'its' : 'your') : `${C.w.name} feeds ${f.w.name}`); }

  // ---- Handed to the picture with everything else (show in stage.js calls it last)
  extra(g) {
    const t = this.T, eye = g.cam.position, L = LEGEND; g.quiet = 1; for (const i of [0, 1]) {
      const w = this.gather[i], C = w > .03 && this.rule(i, 'crown'); if (!C || this.ended) continue; const c = L.crown.c, S = this.sides[i], on = this.all.filter((o) => o.i === i && !o.shown), f = on.find((o) => o.front); if (!f) continue; let n = 0;
      for (const o of on) { if (o === f) continue; const head = clamp(w * 2.1 - n++ * .09), M = this.a.copy(o.at).lerp(f.at, .5).addScaledVector(S.up, 2.4 + (o.r % 3) * .7); if (head < .03) continue; g.beam(B.link, o.at, M, f.at, dim(c, 1.1 + w * 1.5), mix(L.crown.wide[0], L.crown.wide[1], w) * 3, .5 + w, 0, head, (o.seed + .13) % 1, o.at.distanceTo(f.at)); const k = (t * .9 + o.seed * 5) % 1; if (head > .98) g.sprite(K.glow, this.along(o.at, M, f.at, k), .34, .34, 0, dim([.8, .7, 1.7], w)); }
      const top = this.b.copy(C.at).addScaledVector(S.up, C.size * L.crown.spire * ease(w)); g.beam(B.light, C.at, new V().copy(C.at).lerp(top, .5), top, dim(c, .8), C.size * .5, w * .8, 0, 1, C.seed, C.at.distanceTo(top));
      const F = new V().copy(f.at).addScaledVector(new V().copy(eye).sub(f.at).normalize(), f.size * 1.03); g.sprite(K.glow, F, f.size * (1.2 + w * .9), f.size * (1.2 + w * .9), 0, dim(c, w * w * .75)); g.sprite(K.ring, f.at, f.size * mix(3.4, 1.35, w), f.size, 0, dim(c, w * 1.7), 1, 0, f.seed, .035, .3, this.toCam(f.at));
    }
    for (const q of this.clouds) { const k = clamp(q.age / q.life), A = new V().copy(q.a.at).add(q.off), M = new V().copy(A).lerp(q.b.at, .45).add(q.bow), p = this.along(A, M, q.b.at, k * k * .45 + k * .55), z = mix(L.steam.wide[0], L.steam.wide[1], Math.sin(Math.min(1, k * 1.15) * Math.PI * .62)) * q.w; g.sprite(K.steam, p, z, z, q.rot, L.steam.c, .95 * Math.min(1, k * 5) * Math.min(1, (1 - k) * 4), k, q.seed); }
    for (const q of this.bolts) { const { a, b } = q, S = this.sides[a.i], len = a.at.distanceTo(b.at), run = clamp(q.age / .14), fade = 1 - clamp((q.age - .2) / (L.chain.life - .2)), step = Math.floor(q.age / .055), j = (n) => { const v = Math.sin((q.seed * 91 + step * 7.7 + n * 3.1) * 43.7) * 43758.5; return (v - Math.floor(v)) * 2 - 1; }; if (fade > .01) for (let n = 0; n < 2; n++) { const M = new V().copy(a.at).lerp(b.at, .5).addScaledVector(S.up, 1.2 + j(n) * 1.1).addScaledVector(S.side, j(n + 4) * 1.2); g.beam(B.light, a.at, M, b.at, GOLD, L.chain.wide * (n ? .5 : 1), fade * (n ? .8 : 1.25), 0, run, q.seed, len); } if (run >= 1) { const M = new V().copy(a.at).lerp(b.at, .5).addScaledVector(S.up, 1.1); g.beam(B.link, a.at, M, b.at, dim(GOLD, 1.3), .2, 1 - q.age / L.chain.stay, 0, 1, q.seed, len); } }
    if (this.wings.length) { const E = g.cam.matrixWorld.elements, R = new V(E[0], E[1], E[2]), U = new V(E[4], E[5], E[6]), P = L.phoenix; for (const q of this.wings) { const o = q.o, open = ease(clamp(q.age / P.open)), beat = 1 + .10 * Math.sin(q.age * 6.5) * open, fade = clamp((P.life - q.age) / .55); for (const x of [-1, 1]) for (let j = 0; j < P.feathers; j++) { const f = j / (P.feathers - 1), len = o.size * P.long * mix(1, .62, f) * mix(.25, 1, open), up = mix(1.05, -.30, f) * mix(1.5, 1, open) * beat, out = mix(.92, 1, f) * mix(.35, 1, open), at = (r, u) => new V().copy(o.at).addScaledVector(R, x * r).addScaledVector(U, u), A = at(o.size * .5, o.size * .25), M = at(len * out * .42, len * (up * .55 + .30)), Z = at(len * out, len * up * .62); g.beam(B.fire, Z, M, A, FIRE, o.size * mix(.80, .60, f), fade * 1.25, 0, 1, (q.seed + j * .17 + (x > 0 ? .5 : 0)) % 1, -len); /* from the tip inwards, because a beam of fire begins narrow; the length below zero lets the flames run outwards all the same */ } } }
  }
};
