// Two small lookup pictures, worked out once in a few milliseconds: the grain of a ring, and soft noise for the aurora.
import * as THREE from 'three';
const U = 1 / 4294967295, m = Math.imul, s5 = (t) => t * t * t * (t * (t * 6 - 15) + 10);
function hash(x, y, z) { x = (m(x + 40000, 1664525) + 1013904223) | 0; y = (m(y + 40000, 1664525) + 1013904223) | 0; z = (m(z + 40000, 1664525) + 1013904223) | 0; x = (x + m(y, z)) | 0; y = (y + m(z, x)) | 0; z = (z + m(x, y)) | 0; x ^= x >>> 16; y ^= y >>> 16; z ^= z >>> 16; x = (x + m(y, z)) | 0; y = (y + m(z, x)) | 0; z = (z + m(x, y)) | 0; return [(x >>> 0) * U * 2 - 1, (y >>> 0) * U * 2 - 1, (z >>> 0) * U * 2 - 1]; }
function gn(x, y, z, wrap = 0) {
  const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), a = x - i, b = y - j, c = z - k, u = s5(a), v = s5(b), w = s5(c), W = (n) => (wrap ? n % wrap : n); let s = 0;
  for (let e = 0; e < 8; e++) { const p = e & 1, q = e >> 1 & 1, r = e >> 2, h = hash(W(i + p), W(j + q), W(k + r)); s += (h[0] * (a - p) + h[1] * (b - q) + h[2] * (c - r)) * (p ? u : 1 - u) * (q ? v : 1 - v) * (r ? w : 1 - w); }
  return s * 1.15;
}
const strips = {}, byte = (v) => Math.max(0, Math.min(255, Math.round(v * 255)));
export function ringStrip(seed) {
  if (strips[seed]) return strips[seed]; const n = 2048, d = new Uint8Array(n * 4);
  for (let i = 0; i < n; i++) { const x = (i + .5) / n; d[i * 4] = byte((1.58 + .85 * gn(x * 7, seed, 1) + .3 * gn(x * 31, seed, 5) + .16 * gn(x * 120, seed, 9)) / 3); d[i * 4 + 1] = byte(.5 + gn(x * 21, seed, 3) * 1.4); d[i * 4 + 3] = 255; }
  const t = strips[seed] = new THREE.DataTexture(d, n, 1); t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; return t;
}
let block;
export function noiseBlock() {
  if (block) return block; const n = 48, d = new Uint8Array(n ** 3); for (let z = 0, i = 0; z < n; z++) for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) d[i++] = byte(.5 + .5 * gn((x + .5) / 3, (y + .5) / 3, (z + .5) / 3, 16));
  block = new THREE.Data3DTexture(d, n, n, n); block.format = THREE.RedFormat; block.minFilter = block.magFilter = THREE.LinearFilter; block.wrapS = block.wrapT = block.wrapR = THREE.RepeatWrapping; block.unpackAlignment = 1; block.needsUpdate = true; return block;
}
