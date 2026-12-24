// Works a planet's maps out from its traits. Workbench only (see glsl-bake.js); the page itself loads the finished pictures with maps.js.
import * as THREE from 'three';
import * as S from './glsl-bake.js';
import { raw, V3, col } from './globe.js';

const spots = (a) => Array.from({ length: 5 }, (_, i) => new THREE.Vector4(...(a[i] ?? [0, 1, 0, 0])));

export class Baker {
  constructor(renderer) {
    this.r = renderer; this.cam = new THREE.OrthographicCamera(); this.scene = new THREE.Scene(); this.quad = new THREE.Mesh(new THREE.PlaneGeometry(1, 1)); this.quad.frustumCulled = false; this.scene.add(this.quad); this.jobs = []; this.mats = {};
  }
  target(size, half) {
    const t = new THREE.WebGLCubeRenderTarget(size, { type: half ? THREE.HalfFloatType : THREE.UnsignedByteType, format: THREE.RGBAFormat, colorSpace: THREE.NoColorSpace, generateMipmaps: false, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false });
    t.texture.anisotropy = half ? 1 : 4; return t;
  }
  add(frag, target, uniforms, tiles, owner) {
    const mat = (this.mats[frag] ??= raw(S.BAKE_VERT, frag, { uTile: new THREE.Vector4(), uFace: 0, uSeed: new THREE.Vector3() }, { depthTest: false, depthWrite: false }));
    for (let f = 0; f < 6; f++) for (let y = 0; y < tiles; y++) for (let x = 0; x < tiles; x++) this.jobs.push({ mat, target, uniforms, f, x, y, tiles, owner, last: f === 5 && x === tiles - 1 && y === tiles - 1 });
  }
  get busy() { return this.jobs.length > 0; }
  drop(owner) { this.jobs = this.jobs.filter((j) => j.owner !== owner); }
  // Does n tiles. Call once a frame.
  step(n = 1) {
    const r = this.r, old = r.getRenderTarget(), auto = r.autoClear; r.autoClear = false;
    while (n-- > 0 && this.jobs.length) {
      const j = this.jobs.shift(), s = j.target.width / j.tiles; if (j.last) j.target.texture.generateMipmaps = true;
      for (const [k, v] of Object.entries(j.uniforms)) (j.mat.uniforms[k] ??= { value: v }).value = v; j.mat.uniforms.uFace.value = j.f; j.mat.uniforms.uTile.value.set(j.x / j.tiles, j.y / j.tiles, 1 / j.tiles, 1 / j.tiles); j.mat.uniformsNeedUpdate = true;
      this.quad.material = j.mat; j.target.viewport.set(j.x * s, j.y * s, s, s); j.target.scissor.set(j.x * s, j.y * s, s, s); j.target.scissorTest = true; r.setRenderTarget(j.target, j.f); r.render(this.scene, this.cam); if (j.last && j.owner) j.owner.passes++;
    }
    r.setRenderTarget(old); r.autoClear = auto;
  }
  // The finished maps of one planet: colour, ground, clouds.
  world(planet, g, seed, quality) {
    const size = quality.face, H = this.target(size, true), C = this.target(size), N = this.target(size), K = this.target(Math.min(size, 1024)), sp = spots(g.spots), st = spots(g.storms), gas = !!g.gas, t = quality.tiles; planet.height = H;
    this.add(S.BAKE_HEIGHT, H, { uSeed: seed, uFreq: g.freq, uWarp: g.warp, uMount: g.mount, uCrater: g.crater, uDune: g.dune, uRift: g.rift, uCrack: g.crack, uCrackFreq: g.crackFreq, uBands: g.bands, uTurb: g.turb, uEye: g.eye, uFlow: g.flow, uVents: g.vents, uFlat: g.flat, uPlates: g.plates, uGas: gas, uSpots: sp }, t, planet);
    this.add(S.BAKE_COLOR, C, { uSeed: seed, tH: H.texture, uC0: col(g.c[0]), uC1: col(g.c[1]), uC2: col(g.c[2]), uC3: col(g.c[3]), uC4: col(g.c[4]), uDeep: col(g.deep), uShallow: col(g.shallow), uIce: col(g.ice), uSpotC: col(g.spotC), uSea: g.sea, uCap: g.cap, uCapRough: g.capRough, uEye: g.eye, uGloss: g.gloss, uRays: g.rays, uVar: g.vary, uPools: g.pools, uGas: gas }, Math.max(1, t >> 1), planet);
    const m = g.ringMark; this.add(S.BAKE_NORMAL, N, { uSeed: seed, tH: H.texture, uBump: g.bump, uSea: g.sea, uPx: 2 / size, uGlowSea: g.glowSea, uCrack: g.crack, uGas: gas, uTrench: new THREE.Vector4(...(g.trench ?? [0, 0, 0, 0])), uRing: m ? new THREE.Vector4(...V3(m).normalize().toArray(), m[3]) : new THREE.Vector4() }, Math.max(1, t >> 1), planet);
    if (g.cloudOn > 0) this.add(S.BAKE_CLOUD, K, { uSeed: seed, uCover: g.cloud, uCloudFreq: g.cloudFreq, uSwirl: g.swirl, uStreak: g.streak, uSpots: st }, t, planet);
    planet.need = g.cloudOn > 0 ? 4 : 3;
    return { C, N, K };
  }
  sky(quality) { const t = this.target(quality.sky); this.add(S.BAKE_SKY, t, { uSeed: new THREE.Vector3(4, 9, 2) }, 2, { passes: 0 }); return t; }
  get moon() { if (!this.tMoon) { this.tMoon = this.target(512); this.add(S.BAKE_MOON, this.tMoon, { uSeed: new THREE.Vector3(21, 0, 0) }, 1, { passes: 0 }); } return this.tMoon; }
}
