// One figure on the board: what it is doing, blended from what it did before. After the castle's (royal-squad-dynasty), cut down to people with guns and blades.
import * as T from 'three';
import { Rig, comboPose, walkPose, mix, toWorld, bake, sm } from './rig.js';
import * as C from './clips.js';
const v = (...a) => new T.Vector3(...a), wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const STANCE = Object.fromEntries(Object.entries({ gun: [C.GUN, C.G_L, C.G_R], watch: [C.WATCHING, C.G_L, C.G_R], blade: [C.BLADE, C.B_L, C.B_R], plain: [C.PLAIN, C.P_L, C.P_R], duck: [C.DUCK, C.B_L, C.B_R] }).map(([k, [p, L, R]]) => [k, { g: bake(p), L, R, la: p.la, lp: p.lp }]));
const CH = ['h', 'hr', 'c', 'hd', 'lp', 'sc', 'dc', 'ec', 'sr', 'dr', 'er'];
export const SCALE = 1.13;
// a walk along board points, corners rounded; s in metres
export function track(points, yaw0) {
  const P = []; for (let i = 0; i < points.length - 1; i++) { const a = points[i], b = points[i + 1], n = Math.max(2, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.08)); for (let k = 0; k < n; k++) P.push([a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n]); } P.push(points.at(-1).slice());
  for (let it = 0; it < 26; it++) for (let i = 1; i < P.length - 1; i++) for (const c of [0, 1]) P[i][c] += ((P[i - 1][c] + P[i + 1][c]) / 2 - P[i][c]) * 0.6;
  const D = [0]; for (let i = 1; i < P.length; i++) D.push(D[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const len = D.at(-1), Y = P.map((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)]; return Math.atan2(b[0] - a[0], b[1] - a[1]); });
  const at = (s) => { const q = Math.max(0, Math.min(len, s)); let i = 0; while (i < D.length - 2 && D[i + 1] < q) i++; const f = (q - D[i]) / (D[i + 1] - D[i] || 1), x = P[i][0] + (P[i + 1][0] - P[i][0]) * f, z = P[i][1] + (P[i + 1][1] - P[i][1]) * f; let y = Y[i] + wrap(Y[i + 1] - Y[i]) * f; if (yaw0 != null) y = yaw0 + wrap(y - yaw0) * sm(-0.05, 0.55, s); const o = s - q; return [x + Math.sin(y) * o, z + Math.cos(y) * o, y]; }; return { len, at };
}
export class Actor {
  constructor(fig, stance = 'gun', size = 1) { this.fig = fig; this.scale = SCALE * size; fig.group.scale.setScalar(this.scale); this.rig = new Rig(fig.bones, fig.group); Object.assign(this.rig, { TH: 0.478, SH: 0.470, hy: 0.055 }, fig.rig); this.root = [0, 0, 0]; this.t = Math.random() * 6; this.mode = 'idle'; this.st = stance; this.bl = 1; this.last = null; this.from = null; this.tm = 0; this.flinch = 0; this.fdir = [0, 0]; this.fall = 0; this.J = null; }
  stand(st) { if (st !== this.st) { this.st = st; if (this.mode === 'idle') this.blend(0.32); } }
  stance() { const S = STANCE[this.st], o = {}, t = this.t; for (const c of CH) o[c] = S.g[c].slice(); o.w = 0; o.lg = 0; o.la = S.la; o.L = { p: S.L, lift: 0, pit: 0 }; o.R = { p: S.R, lift: 0, pit: 0 }; const b = Math.sin(t * 1.75); o.c = [o.c[0] - 0.026 * b, o.c[1] + 0.02 * Math.sin(t * 0.7), o.c[2] + 0.012 * Math.sin(t * 0.53)]; o.h = [o.h[0] + 0.012 * Math.sin(t * 0.53), o.h[1] + 0.006 * b, o.h[2]]; if (this.st === 'plain') o.hd = [o.hd[0], o.hd[1] + 0.34 * Math.sin(t * 0.45) * sm(0.2, 0.8, Math.abs(Math.sin(t * 0.21)))]; return o; }
  place(x, z, yaw) { this.root = [x, z, yaw]; this.last = null; this.bl = 1; this.yaw1 = null; this.step(0); }
  blend(d = 0.3) { if (this.last) { this.from = this.last; this.bl = 0; this.bd = d; } }
  go(tr, speed) { this.blend(0.28); this.mode = 'walk'; this.tr = tr; this.tm = 0; this.speed = speed; this.yaw1 = null; this.dur = tr.len / speed + 0.45; return this.dur; }
  play(clip, onHit) { this.blend(0.12); this.mode = 'clip'; this.C = clip; this.tm = 0; this.onHit = onHit; this.dur = clip.len; this.spin0 = this.root[2]; return this.dur; }
  turn(yaw) { const d = wrap(yaw - this.root[2]); if (Math.abs(d) < 0.02) return 0; this.yaw0 = this.root[2]; this.yaw1 = yaw; this.yt = 0; this.blend(0.34); return 0.3; }
  hurt(dx, dz, k = 1) { const c = Math.cos(this.root[2]), s = Math.sin(this.root[2]); this.fdir = [dx * c - dz * s, dx * s + dz * c]; this.flinch = 0.0001; this.fk = k; }
  die(dx, dz) { this.hurt(dx, dz, 1.2); this.fall = 0.0001; }
  step(dt) {
    const u = 1 / this.scale; this.t += dt; if (this.yaw1 != null) { this.yt += dt; const k = sm(0, 0.3, this.yt); this.root[2] = this.yaw0 + wrap(this.yaw1 - this.yaw0) * k; if (k >= 1) this.yaw1 = null; }
    let o, r = [this.root[0] * u, this.root[1] * u, this.root[2]], foot = r; if (this.yaw1 != null) foot = [r[0], r[1], this.yaw1];
    if (this.mode === 'walk') {
      this.tm += dt; const D = this.dur, a = 0.45, x = Math.min(this.tm, D), sp = this.tr.len / (D - a), s = x < a ? (sp * x * x) / (2 * a) : x > D - a ? this.tr.len - (sp * (D - x) * (D - x)) / (2 * a) : sp * (x - a / 2), run = this.speed > 2.4, LC = run ? 2.15 : 1.5, path = (q) => { const p = this.tr.at(q * this.scale); return [p[0] * u, p[1] * u, p[2]]; }, amp = sm(0, 0.35, x) * sm(0, 0.35, D - x) * (run ? 1.35 : 1.0);
      this.root = this.tr.at(s); r = [this.root[0] * u, this.root[1] * u, this.root[2]]; o = walkPose(s * u, amp, path, LC, run ? 0.46 : 0.58); if (run) { o.h[1] -= 0.06 * amp; o.c[0] += 0.18 * amp; o.hd[0] -= 0.12 * amp; }
      const S = STANCE[this.st === 'watch' ? 'gun' : this.st === 'duck' ? 'plain' : this.st]; o.sc = S.g.sc.slice(); o.dc = S.g.dc.slice(); o.ec = S.g.ec.slice(); o.la = S.la; const sw = Math.cos(6.283 * (s / LC) - 0.6) * amp; if (this.st === 'gun' || this.st === 'watch') o.lp = S.lp.slice(); else o.lp = this.st === 'plain' || this.st === 'duck' ? [0.275, 0.80, 0.07 - 0.16 * sw] : [0.29, 0.96, 0.18 - 0.16 * sw]; if (this.st === 'plain' || this.st === 'duck') { o.sc = [o.sc[0], o.sc[1], o.sc[2] + 0.16 * sw]; } else if (this.st === 'blade') o.sc = [o.sc[0], o.sc[1] - 0.06, o.sc[2] - 0.06];
      if (x >= D) { this.mode = 'idle'; this.blend(0.34); }
    } else if (this.mode === 'clip') {
      this.tm += dt; const K = this.C, t = this.tm, p = t - dt; if (K.spin) { const k = sm(K.spin[0], K.spin[1], t); this.root[2] = this.spin0 + Math.PI * 2 * k; r = [r[0], r[1], this.root[2]]; } o = toWorld(comboPose(t, this.t, K), r); o.lg = 0; for (const [a, k] of K.hits) if (t >= a && p < a) this.onHit?.(k, this); if (t >= this.dur) { if (K.spin) this.root[2] = this.spin0; this.mode = 'idle'; this.last = o; this.blend(0.2); }
    }
    if (this.mode === 'idle') o = toWorld(this.stance(), foot);
    if (!o.L.W) o = toWorld(o, foot);
    if (this.bl < 1 && this.from) { this.bl = Math.min(1, this.bl + dt / this.bd); const k = sm(0, 1, this.bl), la = o.la; if (k < 1) { const fl = this.from.la; o = mix(this.from, o, k); o.la = fl && la ? la.map((x, i) => fl[i] + (x - fl[i]) * k) : la; o.lg = 0; } }
    this.last = o;
    if (this.flinch > 0) { this.flinch += dt; const q = this.flinch, a = Math.exp(-Math.max(0, q - 0.10) * 5.0) * Math.min(1, q * 18) * this.fk, [x, z] = this.fdir; o = { ...o, c: [o.c[0] + z * 0.95 * a, o.c[1] - x * 0.55 * a, o.c[2] - x * 0.80 * a], h: [o.h[0] + x * 0.10 * a, o.h[1] - 0.05 * a, o.h[2] + z * 0.12 * a], hd: [o.hd[0] - z * 0.5 * a, o.hd[1]] }; if (q > 1.2) this.flinch = 0; }
    if (this.fall > 0) { this.fall += dt; const k = sm(0, 0.5, this.fall) * (1 - 0.72 * sm(0.42, 1.05, this.fall)); o = { ...o, h: [o.h[0], o.h[1] - 0.60 * k, o.h[2] - 0.10 * k], hr: [o.hr[0] + 0.25 * k, o.hr[1], o.hr[2]], c: [o.c[0] + 0.85 * k, o.c[1], o.c[2] + 0.20 * k], hd: [o.hd[0] + 0.7 * k, o.hd[1]], sc: [o.sc[0], o.sc[1] - 0.3 * k, o.sc[2]] }; }
    return (this.J = this.rig.apply(o, r, dt));
  }
  point(n, out = v()) { const B = this.fig.bones; if (n === 'tip') out.copy(this.J.tip); else if (n === 'mid') out.copy(this.J.mid); else if (n === 'muzzle') out.set(0, 0.07, this.muzzle ?? 0.36).applyMatrix4(B.handR.matrix); else if (n === 'palm') out.set(0, 0.02, 0.08).applyMatrix4(B.handL.matrix); else if (n === 'head') out.set(0, 0.16, 0.02).applyMatrix4(B.head.matrix); else out.set(0, 0.12, 0.04).applyMatrix4(B.chest.matrix); return out.multiplyScalar(this.scale).add(this.fig.group.position); }
  get busy() { return this.mode !== 'idle' || this.yaw1 != null; }
}
