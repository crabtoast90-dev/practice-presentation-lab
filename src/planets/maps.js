// Loads a planet's finished pictures (public/planets/maps, made by tools/planets/maps.mjs) and folds each one round the globe. Decoding happens off to the side, and one picture is handed over per frame.
import * as THREE from 'three';
import { raw } from './globe.js';
const FOLD = /* glsl */ `precision highp float; uniform sampler2D tA,tB; uniform int uFace,uSize; uniform float uB; out vec4 o; void main(){ ivec2 p=ivec2(gl_FragCoord.xy)+16+ivec2(uFace%3,uFace/3)*(uSize+32); o=vec4(texelFetch(tA,p,0).rgb,uB>.5?texelFetch(tB,p,0).r:0.); }`;
const load = async (name, tries = 3) => { for (let k = 1; ; k++) try { const r = await fetch(`./planets/maps/${name}.webp`); if (!r.ok) throw new Error(r.status); return await createImageBitmap(await r.blob(), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }); } catch (e) { if (k >= tries) throw e; await new Promise((s) => setTimeout(s, 600 * k)); } };

export class Maps {
  constructor(renderer) { this.r = renderer; this.cam = new THREE.OrthographicCamera(); this.scene = new THREE.Scene(); this.mat = raw('void main(){ gl_Position=vec4(position.xy*2.,0.,1.); }', FOLD, { tA: null, tB: null, uFace: 0, uSize: 1, uB: 0 }, { depthTest: false, depthWrite: false }); const q = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.mat); q.frustumCulled = false; this.scene.add(q); this.jobs = []; this.waiting = 0; }
  target(size) { const t = new THREE.WebGLCubeRenderTarget(size, { type: THREE.UnsignedByteType, format: THREE.RGBAFormat, colorSpace: THREE.NoColorSpace, generateMipmaps: false, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false }); t.texture.anisotropy = 4; return t; }
  add(name, spare, size, owner) { const target = this.target(size); this.waiting++; Promise.all([load(name), spare ? load(name + '-s') : null]).then((bits) => { this.waiting--; if (owner?.gone) bits.forEach((b) => b?.close()); else this.jobs.push({ bits, target, owner }); }, (e) => { this.waiting--; console.warn('picture not loaded:', name, e.message); if (owner && !owner.gone) this.onfail?.(owner); }); return target; }
  world(planet, g) { const id = planet.world.id, C = this.add(id + '-c', !g.gas, 1024, planet), N = this.add(id + '-n', !g.gas, 1024, planet); planet.need = g.cloudOn > 0 ? 3 : 2; return { C, N, K: g.cloudOn > 0 ? this.add(id + '-k', false, 1024, planet) : N }; }
  sky() { return this.add('sky', false, 512); }
  get moon() { return this.tMoon ??= this.add('moon', true, 256); }
  get busy() { return this.jobs.length > 0 || this.waiting > 0; }
  drop(owner) { owner.gone = true; this.jobs = this.jobs.filter((j) => { if (j.owner !== owner) return true; j.bits.forEach((b) => b?.close()); return false; }); }
  step() {
    const j = this.jobs.shift(); if (!j) return; const r = this.r, old = r.getRenderTarget(), auto = r.autoClear, u = this.mat.uniforms; r.autoClear = false;
    const tex = j.bits.map((b) => { if (!b) return null; const t = new THREE.Texture(b); t.flipY = false; t.generateMipmaps = false; t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; }); u.tA.value = tex[0]; u.tB.value = tex[1] ?? tex[0]; u.uB.value = tex[1] ? 1 : 0; u.uSize.value = j.target.width;
    for (let f = 0; f < 6; f++) { u.uFace.value = f; this.mat.uniformsNeedUpdate = true; if (f === 5) j.target.texture.generateMipmaps = true; r.setRenderTarget(j.target, f); r.render(this.scene, this.cam); }
    r.setRenderTarget(old); r.autoClear = auto; tex.forEach((t) => t?.dispose()); j.bits.forEach((b) => b?.close()); if (j.owner) j.owner.passes++;
  }
}
