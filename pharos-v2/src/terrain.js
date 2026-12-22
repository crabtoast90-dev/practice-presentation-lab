// The hill: a walled plateau on a crag, a ravine crossed by the causeway, a lake and far mountains.
import * as THREE from 'three';
import { fbm, noise2, smooth, lerp, clamp } from './core.js';
// outline of the plateau, clockwise from the gate, [x,z]
export const RIM = [[13, 121], [27, 116], [36, 98], [40, 74], [52, 54], [74, 40], [92, 22], [98, -8], [95, -36], [90, -60], [84, -92], [62, -112], [30, -122], [0, -128], [-30, -123], [-62, -112], [-88, -94], [-101, -66], [-98, -36], [-97, -6], [-92, 20], [-70, 38], [-50, 52], [-40, 74], [-36, 98], [-27, 116], [-13, 121]];
export function sdRim(x, z) { let d = 1e9, s = 1; for (let i = 0, j = RIM.length - 1; i < RIM.length; j = i++) { const a = RIM[i], b = RIM[j], ex = b[0] - a[0], ez = b[1] - a[1], wx = x - a[0], wz = z - a[1], t = clamp((wx * ex + wz * ez) / (ex * ex + ez * ez)), dx = wx - ex * t, dz = wz - ez * t; d = Math.min(d, dx * dx + dz * dz); const c1 = z >= a[1], c2 = z < b[1], c3 = ex * wz > ez * wx; if ((c1 && c2 && c3) || (!c1 && !c2 && !c3)) s = -s; } return s * Math.sqrt(d); }
const steps = z => z > 96 ? 0 : z > 87 ? (96 - z) / 9 * 4 : z > 67 ? 4 : z > 58 ? 4 + (67 - z) / 9 * 4 : z > 40 ? 8 : z > 31 ? 8 + (40 - z) / 9 * 4 : 12;
const soft = z => { let s = 0; for (let i = -4; i <= 4; i++) s += steps(z + i * 2.6); return s / 9; };
export function plateau(x, z) { // ground level inside the walls
  let h = soft(z); const ax = Math.abs(x); if (z < 30) { h = 12; h = lerp(h, 9.5, smooth(-40, 24, z) * smooth(47, 88, ax) * 0); }
  if (z > 20) h -= smooth(14, 44, ax) * 1.6 * smooth(24, 60, z); const raven = smooth(37.4, 39.4, x) * smooth(-53, -54.8, z) * smooth(-100, -95, z); h += raven * 5; const g = smooth(-26, -34, x) * smooth(-50, -56, z); h -= g * 3 * smooth(-30, -46, x); return h; }
export function height(x, z) {
  const d = sdRim(x, z), n = fbm(x * .02, z * .02, 5), R = Math.hypot(x, z - 0); let h = plateau(x, z);
  if (d > -1.5) { const e = d + n * 9 + 1; const cl = smooth(0, 9, e) * 17 + smooth(7, 24, e + fbm(x * .06, z * .06, 3) * 6) * 16 + smooth(20, 110, e) * 24; h -= cl * (1 + n * .3); { const s = 6.5, o = n * 14 + noise2(x * .05, z * .05) * 5, w = (h + o) / s, k = Math.floor(w), f = w - k, am = smooth(1, 5, e) * (1 - smooth(46, 80, e)); h = lerp(h, (k + smooth(.52, .92, f)) * s - o, am * .8); } h += Math.abs(noise2(x * .11, z * .11)) * 3 * smooth(2, 9, e); }
  // approach road spur to the south
  const sx = Math.abs(x + Math.sin(z * .02) * 0), land = smooth(158, 170, z + n * 10 - Math.abs(x) * .06); const spur = land * (1 - smooth(30, 120, Math.abs(x) + n * 30)); if (z > 122) { const base = lerp(h, -.25 + n * 3 * smooth(6, 30, sx), spur); h = base; }
  // far country
  const far = smooth(170, 430, R); const hills = -30 + fbm(x * .0042 + 5, z * .0042, 5) * 75 * smooth(230, 700, R) + smooth(700, 1900, R) * (20 + Math.max(0, fbm(x * .0016 + 2, z * .0016 + 9, 3)) * 640 + ridge(x * .0019 + 4, z * .0019 + 7) * 250); h = lerp(h, hills, far); const lake = 1 - smooth(150, 420, Math.hypot((x + 330) * .62, (z + 250) * .8)); h = lerp(h, -58, lake * smooth(115, 190, R)); const lk2 = 1 - smooth(120, 300, Math.hypot((x - 420) * .7, z + 120)); h = lerp(h, -56, lk2 * smooth(150, 230, R));
  const kd = Math.hypot((x + 130) * .9, z - 150); { const ka = Math.atan2(z - 150, x + 130), lob = Math.sin(ka * 3 + 1) * 7 + Math.sin(ka * 5 + 2.2) * 4, t = 1 - smooth(5, 78, kd + (n * 26 + lob) * smooth(8, 34, kd)); let k = lerp(h, 45.6, t); const cr = smooth(12, 26, kd) * smooth(80, 50, kd); k += (Math.abs(noise2(x * .085 + 4, z * .085)) * 7 - 2.6 + Math.abs(noise2(x * .2, z * .2)) * 2.4) * cr; h = kd < 92 ? k : h; } if (kd < 11) h = lerp(46.9, h, smooth(6.4, 11, kd)); // look-out knoll
  return h;
}
const ridge = (x, y) => { let s = 0, a = .5, w = 1; for (let i = 0; i < 6; i++) { let n = 1 - Math.abs(noise2(x, y)) * 1.25; n = Math.max(0, n); n *= n * w; w = Math.min(1, n * 1.8); s += n * a; const X = x * 1.62 + y * 1.2 + 13; y = y * 1.62 - x * 1.2 + 29; x = X; a *= .5; } return s; };
export const LAKE_Y = -46;
export function makeTerrain(mat, dmat, q, dirt, hide, level) {
  const grids = [[-150, -150, 280, 340, q > 1 ? 1.6 : 2.2, null], [-420, -420, 840, 840, q > 1 ? 6 : 8, [-148, -148, 128, 188]], [-2600, -2600, 5200, 5200, q > 1 ? 32 : 52, [-416, -416, 416, 416]]]; const out = [];
  for (const [x0, z0, w, d, s, cut] of grids) {
    const nx = Math.round(w / s) + 1, nz = Math.round(d / s) + 1, P = new Float32Array(nx * nz * 3), N = new Int8Array(nx * nz * 4), C = new Uint8Array(nx * nz * 4), H = new Float32Array((nx + 2) * (nz + 2)); const W = nx + 2;
    for (let j = 0; j < nz + 2; j++) for (let i = 0; i < W; i++) H[j * W + i] = height(x0 + (i - 1) * s, z0 + (j - 1) * s);
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const k = j * nx + i, o = (j + 1) * W + i + 1, x = x0 + i * s, z = z0 + j * s; let y = H[o]; P[3 * k] = x; P[3 * k + 1] = Math.min(y, cut ? 1e9 : level(x, z) - .5) - (cut ? smooth(10, 0, Math.max(cut[0] - x, x - cut[2], cut[1] - z, z - cut[3])) * 1.2 : 0); P[3 * k + 2] = z; const n = new THREE.Vector3(H[o - 1] - H[o + 1], 2 * s, H[o - W] - H[o + W]).normalize(); N[4 * k] = n.x * 127; N[4 * k + 1] = n.y * 127; N[4 * k + 2] = n.z * 127; C[4 * k] = 255 * (cut ? 0 : dirt(x, z)); C[4 * k + 1] = 128; }
    const tiles = cut ? 1 : 4; for (let tj = 0; tj < tiles; tj++) for (let ti = 0; ti < tiles; ti++) { const I = []; const a0 = Math.floor(ti * (nx - 1) / tiles), a1 = Math.floor((ti + 1) * (nx - 1) / tiles), b0 = Math.floor(tj * (nz - 1) / tiles), b1 = Math.floor((tj + 1) * (nz - 1) / tiles); for (let j = b0; j < b1; j++) for (let i = a0; i < a1; i++) { const x = x0 + i * s, z = z0 + j * s; if (cut && x >= cut[0] && x + s <= cut[2] && z >= cut[1] && z + s <= cut[3]) continue; const k = j * nx + i; I.push(k, k + nx, k + 1, k + 1, k + nx, k + nx + 1); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 4, true)); g.setAttribute('color', new THREE.BufferAttribute(C, 4, true)); g.setIndex(new THREE.BufferAttribute(new Uint32Array(I), 1)); if (!cut) { const bx = new THREE.Box3(); const v = new THREE.Vector3(); for (const i of I) bx.expandByPoint(v.set(P[3 * i], P[3 * i + 1], P[3 * i + 2])); g.boundingBox = bx; g.boundingSphere = bx.getBoundingSphere(new THREE.Sphere()); } const m = new THREE.Mesh(g, mat); m.matrixAutoUpdate = false; m.userData.depth = cut ? null : dmat; m.userData.near = !cut; out.push(m); }
  } return out;
}
