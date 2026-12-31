// The one fight of both look tests, played with the game's own rules, read only. The 3D page also gives it a second one.
import './rules-then.js';
import FIGHT_FILE from '../../hero/galaxy4/fight-look/fight.json';
import { copy, fight1, leftOf, out, read, ready, square } from '../galaxy4/core.js';
import { FIGHT } from '../galaxy4/data.js';

export const FILE = FIGHT_FILE, RIVAL = 'The Ninefold';
export class Bout {
  constructor(file = FIGHT_FILE) { this.sys = [copy(file.you), copy(file.rival)]; const [a, b] = this.sys; square(a, b); ready(a); ready(b); this.t = this.rest = 0; this.over = null; this.first = this.sys.map((s) => read(s).L.slice()); }
  // One whole step of the game's fight. Returns what happened, in order: { i: 0 you or 1 them, e: the act as the rules tell it }.
  step() {
    if (this.over) return []; const [a, b] = this.sys, la = [], lb = [], dt = FIGHT.step; fight1(a, dt, b, la, this.t); fight1(b, dt, a, lb, this.t); this.t += dt; const A = out(a), B = out(b);
    if (A || B) this.over = { win: A && B ? (a.took >= b.took ? 0 : 1) : A ? 1 : 0 }; else if (this.t >= FIGHT.longest) this.over = { win: leftOf(a) >= leftOf(b) ? 0 : 1 };
    if (this.over) Object.assign(this.over, { t: +this.t.toFixed(2), left: leftOf(this.sys[this.over.win]), dark: this.sys.map((s) => read(s).L.filter((x) => x.p.dark).length) });
    return [...la.map((e) => ({ i: 0, e })), ...lb.map((e) => ({ i: 1, e }))];
  }
  left(i) { return leftOf(this.sys[i]); }
  info(i) { return read(this.sys[i]); }
}
export { FIGHT };
