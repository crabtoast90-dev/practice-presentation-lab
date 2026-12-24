// Plays a finished fight back in one of four ways. The fight is always the same list of actions; only the clock and the emphasis differ.
//   A  real time, planets act anywhere on their ring    B  real time, on the firing line
//   C  as B, slowing for the moments that matter        D  one action at a time
import { MOMENT, PACE } from './data.js';

export class Playback {
  constructor(fight, version, { onfire, onland, onend }) {
    Object.assign(this, { fight, version, onfire, onland, onend });
    this.t = 0; this.next = 0; this.live = []; this.shown = fight.start; this.score = null; this.moment = null; this.rate = 1; this.done = false; this.tail = 0; this.real = 0; this.solo = null;
  }
  // dt in real seconds. Faster speeds hurry the orbits and shots, but C's slow moments and the end keep their length.
  step(dt, speed = 1) {
    if (this.done) return; dt *= this.moment || this.next >= this.fight.acts.length && !this.live.some((a) => !a.landed) ? Math.min(1, speed) : speed;
    this.real += dt;
    let d = dt;
    if (this.moment) { const m = this.moment; m.age += dt; const x = Math.min(1, m.age / m.time), ease = x < .7 ? 0 : (x - .7) / .3; d = dt * (m.rate + (1 - m.rate) * ease); if (m.age >= m.time) this.moment = null; }
    if (this.version === 'D') this.stepSolo(dt); else this.stepLive(d);
    if (this.next >= this.fight.acts.length && !this.live.some((a) => !a.landed) && !this.moment) { this.tail += dt; if (this.tail > PACE.tail) { this.done = true; this.onend?.(); } }
  }
  stepLive(d) {
    this.t += d;
    for (const a of this.live) a.age += d;
    while (this.next < this.fight.acts.length && this.fight.acts[this.next].t <= this.t) this.fire(this.t - this.fight.acts[this.next].t);
    this.land(); this.live = this.live.filter((a) => a.age < a.flight + PACE.fade);
  }
  stepSolo(dt) {
    for (const a of this.live) a.age += dt;
    this.land(); this.live = this.live.filter((a) => a === this.solo || a.age < a.flight + PACE.fade);
    if (this.solo) { if (this.solo.age < this.solo.flight + (this.solo.big ? PACE.soloBig : PACE.soloRest)) return; this.solo = null; }
    const act = this.fight.acts[this.next]; if (!act) { this.t += dt; return; }
    this.t = Math.min(act.t, this.t + dt * PACE.soloOrbit); if (this.t >= act.t) this.solo = this.fire(0);
  }
  fire(age) {
    const act = this.fight.acts[this.next++], a = { act, age, flight: PACE.flight[act.job] * (this.version === 'D' ? PACE.soloFlight : 1), landed: false, big: false }; this.live.push(a); this.onfire?.(a); return a;
  }
  land() {
    for (const a of this.live) if (!a.landed && a.age >= a.flight) {
      a.landed = true; const before = this.shown; this.shown = a.act.after; this.score = a.act.score;
      const kind = a.act.hits.some((h) => h.dark && h.lost) ? 'dark' : a.act.hits.some((h) => h.saved) ? 'saved' : a.act.hits.some((h) => h.lost >= MOMENT.bigHit) ? 'big' : null; a.kind = kind; a.big = !!kind;
      if (this.version === 'C' && kind) this.moment = { kind, act: a.act, age: 0, ...MOMENT[kind] };
      this.onland?.(a, before);
    }
  }
}
