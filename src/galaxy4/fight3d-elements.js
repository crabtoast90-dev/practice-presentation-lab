// What the elements of 2026-12-30 (elements.js) show in a fight on the 3D stage: a strike that bounces on, Burn that passes to the next planet, a shatter, a frozen planet, one that turns faster for being mended. Only for the game (fight3d.js); the look test stays as it was scored. Nothing here changes a fight.
import { Vector3 as V } from 'three';
import { B, K } from '../fight-look-3d/draw.js';
import { NEW } from './elements.js';

export const SHOW3 = { hop: .16, again: .3, burn: .55, ice: [.5, .95, 1.9], green: [.2, 1.5, .85], mend: [.03, .75, .4], wash: [.07, 1.5, .8], wave: .8 /* seconds between two waves of six Water */, fire: [1.6, .32, .04] }; // seconds from one planet to the next for a bounce, and for Burn that passes on
const outer = (L) => L.reduce((a, q) => (q.to.r > a.to.r ? q : a), L[0]); // of everything a strike hit at once, the outermost planet: there a bounce starts and a mirror stands
// Who put a planet out is taken from what the rules tell, never from where a shot was drawn from: a bounce is drawn from the planet it came off (Brian, 2026-12-31: "Perena put out Perena"). how: 'echo' (a bounce), 'mirror' (its own blow thrown back), null (struck); by is null for Burn. In words: dark() in fight3d.js; held against the rules by scripts/galaxy4-who.mjs.
const rnd = (a = 1, b = 0) => b + Math.random() * (a - b), quick = (p) => !p.dark && p.quick && Object.values(p.quick).some((v) => v > 0);

export const withElements = (Stage) => class extends Stage {
  start(...a) { this.passing = []; this.waves = null; this.deeds = new Map(); super.start(...a); }
  told3({ i, e }) { for (const h of e.hits) if (h.dead) { const own = h.side === e.side, o = this.who(own ? i : 1 - i, h.r); if (o) this.deeds.set(o, e.burnt ? { by: null, how: null } : own ? { by: this.who(1 - i, Math.max(...e.hits.filter((x) => x.side !== e.side && !x.hop).map((x) => x.r))), how: 'mirror' } : { by: this.who(i, e.r), how: h.hop ? 'echo' : null }); } }
  fall(o, by) { const n = this.queue.length, d = this.deeds.get(o); super.fall(o, d ? d.by : by); if (d && this.queue.length > n) { this.queue.at(-1).how = d.how; this.deeds.delete(o); } }
  // Six Water: one wave out from the star over all its planets, instead of a thread to each of them, and no more than one in WAVE seconds however often its planets strike. The planets it mends light up; the sparks of speed (builds) are on all of them.
  wave(i, e) {
    for (const r of e.mend.map((q) => q[0])) { const o = this.who(i, r); if (o && !o.shown && !o.falling) this.bit({ kind: K.splash, o, w: o.size * 1.7, to: .75, life: .5, c: SHOW3.mend, n: this.toCam(o.pos), front: 1 }); }
    const was = (this.waves ??= [-9, -9]), t = this.now.t; if (t >= was[i] && t - was[i] < SHOW3.wave) return; was[i] = t; const S = this.sides[i], R = S.R.at(-1), on = this.on; this.on = null; if (this.bits.length >= this.d.Q.sprites - 40) this.bits.splice(0, this.bits.length - this.d.Q.sprites + 41); /* the oldest sparks make room */ this.bit({ kind: K.ring, p: S.starAt.clone(), n: S.up.clone(), w: R * .5, to: 2.3, life: .9, c: SHOW3.wash, p0: .05, p1: .12, must: true }); this.on = on; if (this.seenLegends) this.seenLegends.wave = (this.seenLegends.wave ?? 0) + 1;
    const o = this.who(i, e.r); if (o && !this.told?.has('fast')) this.tell?.('fast', o, 'Six Water: every planet is mended and turns faster');
  }
  act({ i, e }) {
    if (e.all) { this.wave(i, e); e = { ...e, mend: [] }; }
    this.told3({ i, e });
    for (const x of e.pass ?? []) this.passing.push({ i: 1 - i, ...x }); const hops = e.burnt ? [] : e.hits.filter((h) => h.hop); if (!hops.length) return super.act({ i, e });
    super.act({ i, e: { ...e, hits: e.hits.filter((h) => !h.hop) } }); const main = this.shots.pop(); let from = outer(main.hits)?.to ?? main.me, at = main.age - main.fly;
    for (const h of hops) { const to = this.who(1 - i, h.r); if (!to) continue; const self = to === from /* Chorus, when nobody else is left: it comes at the same planet again, seen from the one that fired */, me = self ? main.me : Object.assign(Object.create(from), { great: main.me.great }) /* stands where it bounced, as wide as the shot that bounced */, s = { ...main, me, age: at, fly: self ? SHOW3.again : SHOW3.hop, from: me.pos.clone(), pow: main.pow * .75, seed: Math.random(), dies: !!h.dead, big: false, hop: true, back: null /* what a mirror throws back goes with the strike itself, once */, e: { ...e, kinds: ['shadow'], shatter: false, hits: [h], echo: [], put: [], mend: [], charge: [] }, hits: [{ h, to, bow: this.sides[to.i].up.clone().multiplyScalar(1.6) }] }; this.shots.push(s); if (h.dead) this.wait = s; from = to; at -= SHOW3.hop * .8; } this.shots.push(main);
    this.tell?.('hop', from, 'Echo: the strike bounces on');
  }
  holds(dt) { super.holds(dt); const h = this.hold; if (h?.soon && !h.last && !h.rise && this.queue.length > 1) h.time = Math.min(h.time, .34); } // a bounce, or Burn that passes on, can put out several at once: they fall quickly one after the other
  jump(...a) { if (!NEW.heat) super.jump(...a); } // six Fire no longer set all planets alight at once: their Burn passes on
  land(s) {
    super.land(s); const t = outer(s.hits)?.to; if (!s.e.shatter || !t) return; const n = this.toCam(t.pos), p = t.at.clone().addScaledVector(n, t.size * .9); this.splinters(p, n, 26, 1.5); this.light(p, SHOW3.ice, 4, .5, t.size * 3); for (const w of [2.6, 4]) this.bit({ kind: K.ring, p, n, w: t.size * .6, to: w * 1.5, life: .5, c: SHOW3.ice, p0: .1, p1: .5, must: true }); this.fx.play('block', { gain: .8, rate: .7, pan: this.pan(t.i) }); this.tell?.('shatter', t, s.e.froze != null ? 'Shatter: that planet stands frozen' : 'Shatter');
  }
  burst(o, last) { super.burst(o, last); const k = this.passing.findIndex((x) => x.i === o.i && x.from === o.r); if (k < 0) return; const [x] = this.passing.splice(k, 1), to = this.who(o.i, x.to); if (!to || last) return; this.links.push({ a: o, b: to, kind: B.fire, c: SHOW3.fire, age: 0, life: SHOW3.burn, w: .8, bow: this.sides[o.i].up.clone().multiplyScalar(2.6), seed: Math.random() }); this.bit({ kind: K.fire, o: to, front: 1, w: to.size * 1.5, to: 1.4, life: .6, wait: SHOW3.burn * .7, rot: rnd(6), turn: .8, al: 1, must: true }); this.tell?.('pass', to, 'Its Burn passes on'); }
  builds(d, dt, trial) {
    super.builds(d, dt, trial); if (trial || this.ended) return; const fast = this.all.filter((o) => !o.shown && quick(o.p)).length, few = Math.min(1, 2.5 / Math.max(1, fast)); /* with six Water all planets are quick at once: together they make no more sparks than two or three, or nothing else would find room in the picture */ for (const o of this.all) { if (o.p.ice > 0 && !o.shown && this.seenLegends) this.seenLegends.ice = (this.seenLegends.ice ?? 0) + 1; if (o.shown || o.falling || !o.move || !quick(o.p) || o.p.ice > 0) continue; if (Math.random() < d * 34 * few) this.bit({ kind: K.glow, p: o.at.clone().add(new V(rnd(.5, -.5), rnd(.5, -.5), rnd(.5, -.5)).multiplyScalar(o.size)), vel: o.move.clone().multiplyScalar(-.25), w: o.size * rnd(.34, .16), life: rnd(.9, .5), c: SHOW3.green, drag: .6 }); this.seenLegends && (this.seenLegends.quick = (this.seenLegends.quick ?? 0) + 1); if (o.front && !this.told?.has('fast')) this.tell?.('fast', o, 'Mended: it turns faster'); }
  }
  extra(g) { super.extra?.(g); for (const o of this.all) if (o.p.ice > 0 && !o.shown && !o.falling) { const r = o.size, n = this.toCam(o.at); g.sprite(K.frost, o.at.clone().addScaledVector(n, r * 1.05), r * 2.1, r * 2.1, .4, SHOW3.ice, 1, .12, o.seed ?? 0); g.sprite(K.ring, o.at, r * 1.5, r * 1.5, 0, SHOW3.ice, 1, .1, 0, .05, .3, n) } }
};
