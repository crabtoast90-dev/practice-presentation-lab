// Frozen copy of src/fight-look-3d/maps.js (2026-12-31), reading its pictures from public/end-look/globes.
// Pictures of the stage: each globe comes as one small picture (tools/fight-look-3d/pack.py) and is folded round a cube on the graphics card, all before the fight. Nothing is worked out here that a phone would feel.
import * as T from 'three';
import { FULL_V } from './glsl.js';
const DIR = './end-look/globes/', G = 8;
const FOLD = /* glsl */ `precision highp float; precision highp int; uniform sampler2D t; uniform int uF, uS, uK; in vec2 u; out vec4 o; void main(){ int c=uS+16; ivec2 p=ivec2(gl_FragCoord.xy)+8+ivec2((uF%3)*c,(uF/3)*c), d=ivec2(0,2*c); vec3 w=texelFetch(t,p+2*d,0).rgb; o=uK==0?vec4(texelFetch(t,p,0).rgb,w.r):vec4(texelFetch(t,p+d,0).rgb,w.g); }`;
export async function bitmap(name, tries = 3) { for (let k = 1; ; k++) try { const r = await fetch(`${DIR}${name}.webp`); if (!r.ok) throw new Error(`${name} ${r.status}`); return await createImageBitmap(await r.blob(), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }); } catch (e) { if (k >= tries) throw e; await new Promise((s) => setTimeout(s, 500 * k)); } }
export class Maps {
  constructor(R) { this.R = R; this.bytes = 0; this.kept = new Map(); this.coming = {}; this.cam = new T.Camera(); this.mat = new T.RawShaderMaterial({ glslVersion: T.GLSL3, vertexShader: FULL_V, fragmentShader: FOLD, uniforms: { t: { value: null }, uF: { value: 0 }, uS: { value: 1 }, uK: { value: 0 } }, depthTest: false, depthWrite: false, blending: T.NoBlending }); const q = new T.Mesh(new T.PlaneGeometry(2, 2), this.mat); q.frustumCulled = false; this.sc = new T.Scene(); this.sc.add(q); }
  raw(b) { const t = new T.Texture(b); t.flipY = false; t.generateMipmaps = false; t.minFilter = t.magFilter = T.NearestFilter; t.colorSpace = T.NoColorSpace; t.unpackAlignment = 1; t.needsUpdate = true; return t; }
  fetch(id, s) { return this.kept.has(id) ? null : (this.coming[id] ??= bitmap(`${id}-${s}`)); }
  async globe(id, s) { // two cubes for a world; drop() gives them back
    const had = this.kept.get(id); if (had) return had.map((c) => c.texture);
    const b = await this.fetch(id, s), R = this.R, t = this.raw(b), u = this.mat.uniforms, old = R.getRenderTarget(), out = []; u.t.value = t; u.uS.value = s;
    for (let k = 0; k < 2; k++) { const c = new T.WebGLCubeRenderTarget(s, { type: T.UnsignedByteType, format: T.RGBAFormat, colorSpace: T.NoColorSpace, generateMipmaps: false, minFilter: T.LinearMipmapLinearFilter, magFilter: T.LinearFilter, depthBuffer: false }); c.texture.anisotropy = 2; u.uK.value = k; for (let f = 0; f < 6; f++) { u.uF.value = f; this.mat.uniformsNeedUpdate = true; if (f === 5) c.texture.generateMipmaps = true; R.setRenderTarget(c, f); R.render(this.sc, this.cam); } out.push(c); }
    R.setRenderTarget(old); this.kept.set(id, out); delete this.coming[id]; out.size6 = s * s * 6 * 4 * 2 * 1.334; t.dispose(); b.close?.(); this.bytes += s * s * 6 * 4 * 2 * 1.334; await new Promise((r) => setTimeout(r, 20)); return out.map((c) => c.texture);
  }
  drop(keep) { for (const [id, out] of this.kept) if (!keep.has(id)) { for (const c of out) c.dispose(); this.bytes -= out.size6; this.kept.delete(id); } }
  async sky(s) { const b = await bitmap(`sky-${s}`), t = new T.Texture(b); t.flipY = true; t.colorSpace = T.NoColorSpace; t.format = T.RGBAFormat; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; t.needsUpdate = true; this.bytes += s * s * 4 * 1.334; this.R.initTexture(t); return t; }
}
// Four soft patterns side by side in one small picture that repeats: clouds, cracks, fine grain, cells. Worked out once in a few hundredths of a second.
export function noise(n = 256) {
  const d = new Uint8Array(n * n * 4), tab = new Float32Array(4096); let s = 9; for (let i = 0; i < 4096; i++) tab[i] = (s = (s * 16807) % 2147483647) / 2147483647; const h = (x, y, k) => tab[(x * 71 + y * 1013 + k * 389 + ((x * y * 7) & 1023)) & 4095], sm = (t) => t * t * (3 - 2 * t);
  const v = (x, y, p, k) => { const i = Math.floor(x), j = Math.floor(y), a = sm(x - i), b = sm(y - j), I = i % p, J = j % p, I1 = (i + 1) % p, J1 = (j + 1) % p; return (h(I, J, k) * (1 - a) + h(I1, J, k) * a) * (1 - b) + (h(I, J1, k) * (1 - a) + h(I1, J1, k) * a) * b; };
  const pts = (p, k) => (i, j) => { const I = (i + p) % p, J = (j + p) % p; return [i + h(I, J, k), j + h(I, J, k + 5)]; }, cell = pts(9, 40);
  for (let y = 0, o = 0; y < n; y++) for (let x = 0; x < n; x++, o += 4) { const X = x / n, Y = y / n; let a = 0, b = 0, r = 0, w = .5; for (let k = 0, p = 4; k < 5; k++, p *= 2, w *= .5) { a += w * v(X * p, Y * p, p, k); b += w * v(X * p * 4, Y * p * 4, p * 4, k + 9); const q = 1 - Math.abs(v(X * p, Y * p, p, k + 20) * 2 - 1); r += w * q * q; }
    const cx = X * 9, cy = Y * 9, ci = Math.floor(cx), cj = Math.floor(cy); let m = 9; for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const [px, py] = cell(ci + i, cj + j); m = Math.min(m, (px - cx) ** 2 + (py - cy) ** 2); }
    const st = (q) => Math.max(0, Math.min(255, ((q - .5) * 1.75 + .5) * 255)); d[o] = st(a); d[o + 1] = Math.max(0, Math.min(255, r * 300)); d[o + 2] = st(b); d[o + 3] = Math.min(255, Math.sqrt(m) * 255); }
  const t = new T.DataTexture(d, n, n); t.wrapS = t.wrapT = T.RepeatWrapping; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
}
