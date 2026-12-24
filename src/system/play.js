// Plays a finished fight back: real time, slowing for the moments that matter (version C of the orbit toy). The fight is a fixed list of actions; only the clock lives here.
export const PACE = { flight: { beam: .3, grow: .42, cannon: .6, pulse: .5, shield: .3, repair: .3, supply: .5, prosper: .5 }, fade: .32, tail: 1.1 };
export const MOMENT = { dark: { time: 1.35, rate: .1, zoom: .16 }, saved: { time: 1.1, rate: .12, zoom: .12 }, big: { time: .55, rate: .22, zoom: .05 }, bigHit: 16, apart: 3.5 };
export class Playback {
  constructor(fight, { onfire, onland, onend }) { Object.assign(this, { fight, onfire, onland, onend }); this.t = 0; this.next = 0; this.live = []; this.shown = fight.start; this.left = [1, 1]; this.moment = null; this.last = -9; this.done = false; this.tail = 0; this.real = 0; }
  // dt in real seconds. Faster speeds hurry everything but the slow moments, which keep their length up to twice the speed.
  step(dt, speed = 1) {
    if (this.done) return; const over = this.next >= this.fight.acts.length && !this.live.some((a) => !a.landed); dt *= this.moment || over ? Math.max(.5, Math.min(speed, speed > 2 ? speed : 1)) : speed; this.real += dt; let d = dt;
    if (this.moment) { const m = this.moment; m.age += dt; const x = Math.min(1, m.age / m.time), ease = x < .7 ? 0 : (x - .7) / .3; d = dt * (m.rate + (1 - m.rate) * ease); if (m.age >= m.time) this.moment = null; }
    this.t += d; for (const a of this.live) a.age += d; while (this.next < this.fight.acts.length && this.fight.acts[this.next].t <= this.t) this.fire(this.t - this.fight.acts[this.next].t);
    this.land(); this.live = this.live.filter((a) => a.age < a.flight + PACE.fade);
    if (this.next >= this.fight.acts.length && !this.live.some((a) => !a.landed) && !this.moment) { this.tail += dt; if (this.tail > PACE.tail) { this.done = true; this.onend?.(); } }
  }
  fire(age) { const act = this.fight.acts[this.next++], a = { act, age, flight: PACE.flight[act.job], landed: false }; this.live.push(a); this.onfire?.(a); }
  land() {
    for (const a of this.live) if (!a.landed && a.age >= a.flight) {
      a.landed = true; this.shown = a.act.after; this.left = a.act.left; const h = a.act.hits, kind = h.some((x) => x.dark) ? 'dark' : this.real - this.last < MOMENT.apart ? null : h.some((x) => x.saved) ? 'saved' : h.some((x) => x.lost >= MOMENT.bigHit) ? 'big' : null;
      if (kind) { this.moment = { kind, act: a.act, age: 0, ...MOMENT[kind] }; this.last = this.real; } this.onland?.(a);
    }
  }
  skip() { this.next = this.fight.acts.length; this.live = []; this.moment = null; this.shown = this.fight.acts.at(-1)?.after ?? this.fight.start; this.left = this.fight.left; this.t = this.fight.time; this.tail = 9; this.done = true; this.onend?.(); }
}
