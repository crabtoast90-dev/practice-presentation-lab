// Who stands on the board: the made figures in the night's light, and what they hold. Guns and blades are built here, in code.
import * as T from 'three';
import { loadMade, made } from './figure/made.js';
import { Actor } from './figure/actor.js';
import { NOISE } from './glsl.js';
export const FIGURE = { sayo: 'sayo', mikage: 'mikage', akane: 'akane', kaya: 'kaya', reyes: 'reyes', hollis: 'hollis', watcher: 'watcher', soldier: 'soldier' };
const M = (x, y, z, sx, sy, sz, rx = 0, ry = 0, rz = 0) => new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), new T.Vector3(sx, sy, sz));
const BOX = new T.BoxGeometry(1, 1, 1), CYL = new T.CylinderGeometry(1, 1, 1, 12);
function join(parts) { const p = [], n = [], c = [], ix = []; for (const [g, col, m] of parts) { const o = p.length / 3, P = g.attributes.position, N = g.attributes.normal, v = new T.Vector3(), q = new T.Matrix3().getNormalMatrix(m), k = new T.Color(col); for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(m); p.push(v.x, v.y, v.z); v.fromBufferAttribute(N, i).applyMatrix3(q).normalize(); n.push(v.x, v.y, v.z); c.push(k.r, k.g, k.b); } for (let i = 0; i < g.index.count; i++) ix.push(o + g.index.getX(i)); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); g.setIndex(ix); return g; }
// guns: grip along Y at the hand, barrel along +Z
const STEEL = '#4a525c', DARK = '#1b1f24', LEVER = '#6a727c';
const GUN = {
  pistol: () => join([[BOX, DARK, M(0, -0.005, 0.0, 0.034, 0.12, 0.046, 0.18)], [BOX, STEEL, M(0, 0.072, 0.075, 0.032, 0.040, 0.215)], [BOX, DARK, M(0, 0.045, 0.06, 0.028, 0.025, 0.15)], [CYL, '#23282e', M(0, 0.074, 0.275, 0.021, 0.185, 0.021, Math.PI / 2)], [BOX, LEVER, M(0, 0.097, 0.17, 0.008, 0.012, 0.012)]]),
  smg: () => join([[BOX, DARK, M(0, -0.01, 0.0, 0.036, 0.13, 0.05, 0.18)], [BOX, STEEL, M(0, 0.075, 0.08, 0.046, 0.075, 0.36)], [BOX, DARK, M(0, -0.05, 0.13, 0.030, 0.21, 0.052, -0.10)], [CYL, '#23282e', M(0, 0.080, 0.345, 0.020, 0.20, 0.020, Math.PI / 2)], [BOX, DARK, M(0, 0.070, -0.18, 0.030, 0.05, 0.18)], [BOX, DARK, M(0, 0.045, -0.27, 0.034, 0.13, 0.03)], [BOX, LEVER, M(0, 0.125, 0.05, 0.022, 0.03, 0.10)]]),
  rifle: () => join([[BOX, DARK, M(0, -0.01, 0.0, 0.036, 0.13, 0.05, 0.18)], [BOX, '#30363c', M(0, 0.075, 0.12, 0.05, 0.085, 0.50)], [BOX, DARK, M(0, -0.03, 0.15, 0.030, 0.18, 0.07, -0.2)], [CYL, '#23282e', M(0, 0.085, 0.50, 0.016, 0.34, 0.016, Math.PI / 2)], [BOX, DARK, M(0, 0.05, -0.22, 0.036, 0.10, 0.24)], [BOX, LEVER, M(0, 0.14, 0.08, 0.030, 0.04, 0.12)], [BOX, '#ff3a20', M(0, 0.142, 0.143, 0.018, 0.022, 0.004)]]),
};
export const MUZZLE = { pistol: 0.37, smg: 0.45, rifle: 0.68 };
// blades: Y along the blade, Z its edge; the hand is at 0
function bladeGeo(L, curve, w) { const P = [], N = [], C = [], I = [], n = 14; const col = (k) => { const c = new T.Color(k); return [c.r, c.g, c.b]; }; for (let i = 0; i <= n; i++) { const t = i / n, y = 0.10 + L * t, z = -curve * t * t, ww = w * (t > 0.86 ? Math.max(0.05, 1 - ((t - 0.86) / 0.14) ** 1.4) : 1); for (const [x, zz, c, nx] of [[0, z + ww * 0.6, '#eef6ff', 0], [0.0045, z - ww * 0.1, '#aab6c4', 1], [0.003, z - ww * 0.4, '#59636e', 1], [-0.003, z - ww * 0.4, '#59636e', -1], [-0.0045, z - ww * 0.1, '#aab6c4', -1]]) { P.push(x, y, zz); N.push(nx || 0.001, 0, nx ? 0.4 : 1); C.push(...col(c)); } } for (let i = 0; i < n; i++) for (let k = 0; k < 5; k++) { const a = i * 5 + k, b = i * 5 + ((k + 1) % 5); I.push(a, b, a + 5, b, b + 5, a + 5); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.setIndex(I); return g; }
const hilt = (c) => join([[BOX, c, M(0, -0.02, 0, 0.026, 0.23, 0.036)], [CYL, '#8a7240', M(0, 0.097, 0, 0.036, 0.010, 0.044)], [BOX, '#8a7240', M(0, -0.14, 0, 0.028, 0.015, 0.038)]]);
const BLADE = { shortsword: { L: 0.56, curve: 0.02, w: 0.036, c: '#20242c' }, katana: { L: 0.80, curve: 0.07, w: 0.036, c: '#3a1218' } };
const sheath = (B) => join([[BOX, B.c, M(0, 0.08 + B.L / 2, -B.curve * 0.3, 0.030, B.L + 0.06, 0.046, B.curve * 1.1)], [BOX, '#8a7240', M(0, 0.10, 0, 0.034, 0.02, 0.05)]]);
export function skin(scene, tex, o = {}) {
  const m = new T.MeshStandardMaterial({ map: tex ?? null, vertexColors: !tex, color: 0xffffff, roughness: 0.95, metalness: o.metal ?? 0.02, side: T.DoubleSide, transparent: !!o.ghost, depthWrite: true });
  m.u = { uFlash: { value: 0 }, uFl: { value: new T.Color(1, 1, 1) }, uRim: { value: new T.Color(...(o.rim ?? [0.20, 0.28, 0.42])) }, uSelf: { value: o.self ?? 0.24 }, uGone: { value: 0 }, uGhost: { value: o.ghost ? 1 : 0 }, uVeil: { value: 0 } };
  const lit = scene.lit(m, { key: 'skin' + (tex ? 1 : 0) + (o.ghost ? 'g' : ''), frag: 'uniform float uFlash,uSelf,uGone,uGhost,uVeil;uniform vec3 uFl,uRim;', colour: 'if(uGone>0.&&vn(vWp.xy*9.+vWp.zx*7.)*.75+.25*vn(vWp.xz*31.)<uGone)discard;if(uVeil>0.&&dth()<uVeil*.55)discard;', glow: '{float nv=clamp(abs(dot(normalize(vViewPosition),normal)),0.,1.),e=pow(1.-nv,3.);totalEmissiveRadiance+=diffuseColor.rgb*uSelf*(.6+.4*nv);totalEmissiveRadiance+=uRim*e*(.35+.9*smoothstep(-.3,.7,normal.y));totalEmissiveRadiance+=uFl*uFlash*(.10+2.4*e);if(uGhost>0.){vec3 g=vec3(.35,.62,1.);totalEmissiveRadiance=g*(.14+1.5*e)+diffuseColor.rgb*.25;diffuseColor.a=.30+.6*e;}if(uVeil>0.)totalEmissiveRadiance+=vec3(.45,.30,.95)*e*uVeil*1.6;}' });
  const base = lit.onBeforeCompile; m.onBeforeCompile = (s) => { base(s); Object.assign(s.uniforms, m.u); }; return m;
}
export const load = (names) => Promise.all([...new Set(names)].map(loadMade));
export class Person {
  constructor(scene, kind, like = kind) {
    const F = made(FIGURE[like]); this.kind = kind; this.like = like; this.ghost = kind === 'image'; const theirs = ['watcher', 'soldier', 'hollis'].includes(kind); this.mat = skin(scene, F.tex, { ghost: this.ghost, rim: theirs ? [0.55, 0.28, 0.20] : [0.26, 0.42, 0.70], self: theirs ? 0.17 : 0.27 }); this.metal = skin(scene, null, { ghost: this.ghost, rough: 0.35, metal: 0.35, self: 0.30, rim: theirs ? [0.55, 0.28, 0.20] : [0.26, 0.42, 0.70] });
    this.fig = F.spawn(this.mat); const b = this.fig.bones; b.sword ??= Object.assign(new T.Bone(), { matrixAutoUpdate: false }); if (!b.sword.parent) this.fig.group.add(b.sword); const mesh = (g, on, m) => { const o = new T.Mesh(g, this.metal); if (m) o.applyMatrix4(m); o.castShadow = true; o.frustumCulled = false; on.add(o); return o; };
    this.guns = {}; const G = { sayo: ['pistol'], mikage: ['pistol'], akane: ['pistol'], kaya: ['pistol', 'smg'], hollis: ['pistol'], watcher: ['pistol'], soldier: ['rifle'], reyes: [] }[like]; for (const g of G) { this.guns[g] = mesh(GUN[g](), b.handR); this.guns[g].visible = false; } this.gun = G.at(-1) ?? null;
    const bl = { sayo: 'shortsword', akane: 'katana' }[like]; if (bl) { const B = BLADE[bl]; this.bladeLen = B.L + 0.1; this.drawn = new T.Group(); b.sword.add(this.drawn); for (const g of [bladeGeo(B.L, B.curve, B.w), hilt(B.c === '#3a1218' ? '#5a1c24' : '#2c323c')]) { const o = new T.Mesh(g, this.metal); o.castShadow = true; o.frustumCulled = false; this.drawn.add(o); } this.sheath = mesh(sheath(B), b.hips, M(0.17, 0.06, 0.10, 1, 1, 1, -2.02, 0, 0.10)); this.hilt = mesh(hilt(B.c === '#3a1218' ? '#5a1c24' : '#2c323c'), b.hips, M(0.17, 0.06, 0.10, 1, 1, 1, -2.02, 0, 0.10)); this.drawn.visible = false; }
    this.act = new Actor(this.fig, kind === 'reyes' || kind === 'watcher' ? 'plain' : 'gun', kind === 'soldier' ? 1.02 : like === 'watcher' ? 1.0 : 1); this.hold('gun'); this.group = this.fig.group; this.gone = 0;
  }
  hold(what, gun = this.gun) { // gun, blade, or nothing in the hands
    const plain = what === 'none' || (this.act.st === 'plain' && what === 'gun' && ['watcher', 'reyes'].includes(this.like) && !this.armed); for (const g in this.guns) this.guns[g].visible = !plain && what === 'gun' && g === gun; if (this.drawn) { this.drawn.visible = what === 'blade'; this.hilt.visible = what !== 'blade'; } if (what === 'gun') this.act.muzzle = MUZZLE[gun] ?? 0.36; this.has = what;
  }
  arm() { this.armed = true; this.act.stand('gun'); this.hold('gun'); }
  set(k, v) { this.mat.u[k].value = v; this.metal.u[k].value = v; }
  flash(c, k = 1) { this.mat.u.uFl.value.setRGB(...c); this.metal.u.uFl.value.setRGB(...c); this.fl = k; }
  step(dt) { if (this.fl > 0) { this.fl = Math.max(0, this.fl - dt * 4.5); this.set('uFlash', this.fl); } if (this.going && !(this.stay && this.gone >= -5)) { this.gone = Math.min(1, this.gone + dt / this.going); this.set('uGone', Math.max(0, this.gone)); if (this.gone >= 1) this.group.visible = false; } this.act.step(dt); if (this.act.fall > 0.38) this.tip(); }
  tip() { // knees first, then over onto the side
    const [x, z, y] = this.act.root, t = Math.min(1, (this.act.fall - 0.38) / 0.62), a = 1.50 * t * t * (1.12 - 0.12 * t), g = this.fig.group, [lx, lz] = this.lie ?? [Math.cos(y), -Math.sin(y)], ax = new T.Vector3(lz, 0, -lx), q = new T.Quaternion().setFromAxisAngle(ax, a), c = new T.Vector3(x, 0, z), o = (this.p0 ??= g.position.clone()).clone().sub(c).applyQuaternion(q).add(c); g.quaternion.copy(q); g.position.set(o.x, o.y + 0.15 * t, o.z); g.updateMatrixWorld(true);
  }
}
