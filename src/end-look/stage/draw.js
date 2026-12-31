// Frozen copy of src/fight-look-3d/draw.js (2026-12-31).
// The picture of the 3D stage: it only draws what stage.js puts into its lists. One drawing for all sprites, one for all splinters, one for all strikes, one for all rings; a globe is one, its air and fire another.
import * as T from 'three';
import * as S from './glsl.js';
import { Maps, noise } from './maps.js';
import { QUALITY, SKY, STEPS, TOUCH_MAP } from './data.js';
export const K = { glow: 0, fire: 1, smoke: 2, flare: 3, ring: 4, spark: 5, hollow: 6, frost: 7, splash: 8, sun: 9, halo: 10, steam: 11, mirror: 12 }, B = { fire: 0, ice: 1, water: 2, light: 3, shadow: 4, link: 5 };
const lin = (h) => { const c = new T.Color(h); return new T.Vector3(c.r, c.g, c.b); }, PRE = { transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, blendEquation: T.AddEquation };
const MOST = { sprites: 440, shards: 380, beams: 60, rings: 12 }, SEG = 22;
export class Draw {
  constructor(canvas, { keep = false, maps = null } = {}) {
    const R = this.R = new T.WebGLRenderer({ canvas, antialias: false, alpha: false, stencil: false, depth: false, powerPreference: 'high-performance', preserveDrawingBuffer: keep }); R.outputColorSpace = T.LinearSRGBColorSpace; R.toneMapping = T.NoToneMapping; R.autoClear = false; R.info.autoReset = false; R.setClearColor(0, 1); this.gl = R.getContext();
    this.scene = new T.Scene(); this.scene.matrixWorldAutoUpdate = true; this.cam = new T.PerspectiveCamera(45, 1, .5, 400); this.maps = maps ? maps(R) : new Maps(R); this.bodies = []; this.level = 1; this.touch = matchMedia('(pointer: coarse)').matches; this.fences = [];
    this.L = Array.from({ length: 4 }, () => new T.Vector4(0, 0, 0, 1)); this.LC = Array.from({ length: 4 }, () => new T.Vector3()); this.time = { value: 0 }; this.share = { uCam: { value: this.cam.position }, uTime: this.time, tNoise: { value: noise() }, uL: { value: this.L }, uLC: { value: this.LC } };
    this.post();
  }
  mat(v, f, u = {}, o = {}) { return new T.RawShaderMaterial({ glslVersion: T.GLSL3, vertexShader: v, fragmentShader: f, uniforms: { ...this.share, ...Object.fromEntries(Object.entries(u).map(([k, value]) => [k, { value }])) }, ...o }); }
  put(geo, mat, order) { const m = new T.Mesh(geo, mat); m.frustumCulled = false; m.renderOrder = order; this.scene.add(m); return m; }
  many(base, n, parts) { const g = new T.InstancedBufferGeometry(); g.index = base.index; for (const k of ['position', 'normal']) if (base.attributes[k] && k in { position: 1, ...parts }) g.setAttribute(k, base.attributes[k]); const a = {}; for (const [k, s] of Object.entries(parts)) if (k !== 'normal') { const q = new T.InstancedBufferAttribute(new Float32Array(n * s), s); q.setUsage(T.DynamicDrawUsage); g.setAttribute(k, q); a[k] = q; } g.instanceCount = 0; return { g, a, n: 0, most: n }; }
  flush(q) { q.g.instanceCount = q.n; for (const a of Object.values(q.a)) { a.clearUpdateRanges(); a.addUpdateRange(0, q.n * a.itemSize); a.needsUpdate = q.n > 0; } }

  // Everything the stage needs, made once. seen(k): how much of the wait is over, 0 to 1
  async build(level, seen = () => {}) {
    this.level = level; const Q = this.Q = QUALITY[STEPS[level]]; this.map = this.touch ? Math.min(TOUCH_MAP, Q.map) : Q.map; 
    this.sky = this.put(new T.SphereGeometry(1, 32, 20), this.mat(S.SKY_V, S.SKY_F, { tSky: null, uYou: lin('#ff7a34'), uThem: lin('#4f8dff'), uAxis: new T.Vector3(0, -1, 0), uSpan: SKY.span, uLead: 0, uDim: 1, uRoll: 0, uMid: 0 }, { side: T.BackSide, depthTest: false, depthWrite: false }), 0);
    const N = QUALITY.high.stars, P = new Float32Array(N * 4); let s = 77; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let i = 0; i < N; i++) { const star = i % 3 !== 0; if (star) { const z = rnd() * 2 - 1, a = rnd() * 6.283, r = Math.sqrt(1 - z * z); P.set([r * Math.cos(a), r * Math.sin(a), z, -(.8 + rnd() ** 5 * 1.7)], i * 4); } else P.set([rnd(), rnd(), rnd(), .5 + rnd() * .9], i * 4); } const dg = new T.BufferGeometry(); dg.setAttribute('position', new T.BufferAttribute(P, 4)); this.dust = new T.Points(dg, this.mat(S.DUST_V, S.DUST_F, { uPx: 1, uHome: new T.Vector3() }, { ...PRE, depthTest: true })); this.dust.frustumCulled = false; this.dust.renderOrder = 2; this.scene.add(this.dust);
    this.ball = new T.SphereGeometry(1, Q.seg, Q.seg >> 1); this.shell = new T.SphereGeometry(1.62, 28, 16); this.ice = plates();
    const strip = (n) => { const p = [], ix = []; for (let i = 0; i <= n; i++) p.push(i / n, -1, 0, i / n, 1, 0); for (let i = 0; i < n; i++) { const a = i * 2; ix.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setIndex(ix); return g; };
    this.orbits = this.many(strip(128), MOST.rings, { iMid: 3, iU: 3, iV: 3, iC: 4, iR: 3, iE: 2 }); this.put(this.orbits.g, this.mat(S.ORBIT_V, S.ORBIT_F, {}, { ...PRE, side: T.DoubleSide }), 3);
    const oct = new T.OctahedronGeometry(1, 0); oct.computeVertexNormals(); this.shards = this.many(oct, MOST.shards, { normal: 0, iPos: 3, iSize: 3, iRot: 4, iC: 4, iHot: 1 }); this.put(this.shards.g, this.shardM = this.mat(S.SHARD_V, S.SHARD_F, { uKey: new T.Vector3(.4, .5, .77).normalize(), uKeyC: new T.Vector3(1.1, 1.0, .95) }), 1);
    const rock = new T.IcosahedronGeometry(1, 0), rp = rock.attributes.position, seen2 = {}; for (let i = 0; i < rp.count; i++) { const key = [rp.getX(i), rp.getY(i), rp.getZ(i)].map((x) => x.toFixed(2)).join(); const z = seen2[key] ??= .62 + rnd() * .55; rp.setXYZ(i, rp.getX(i) * z, rp.getY(i) * z, rp.getZ(i) * z); } rock.computeVertexNormals(); this.rocks = this.many(rock, MOST.shards, { normal: 0, iPos: 3, iSize: 3, iRot: 4, iC: 4, iHot: 1 }); this.put(this.rocks.g, this.shardM, 1);
    this.beams = this.many(strip(SEG), MOST.beams, { iA: 3, iB: 3, iM: 3, iC: 3, iP: 4, iQ: 4 }); this.put(this.beams.g, this.mat(S.BEAM_V, S.BEAM_F, {}, { ...PRE, side: T.DoubleSide }), 20);
    const quad = new T.PlaneGeometry(2, 2); this.sprites = this.many(quad, MOST.sprites, { iPos: 3, iN: 3, iC: 4, iS: 4, iP: 4 }); this.put(this.sprites.g, this.mat(S.SPRITE_V, S.SPRITE_F, {}, { ...PRE, side: T.DoubleSide }), 21);
    this.sunsQ = this.many(quad, 2, { iPos: 3, iN: 3, iC: 4, iS: 4, iP: 4 }); this.put(this.sunsQ.g, this.mat(S.SPRITE_V, S.SPRITE_F, {}, { ...PRE, side: T.DoubleSide }), 4);
    this.domes = [0, 1].map(() => { const m = this.put(this.shellG ??= plates(3), this.mat(S.DOME_V, S.DOME_F, { uPlate: 0, uHit: 0, uHurt: 0, uFrom: new T.Vector3(0, 0, 1) }, PRE), 13); m.visible = false; return m; });
    this.size(); this.sky.material.uniforms.tSky.value = await this.maps.sky(Q.sky); seen(1);
  }
  // The globes of a fight. Those of the last one that are not needed again are given back first, so there are never more than two systems on the card. One globe after another, with a breath between them, so that the map this happens behind goes on moving.
  async swap(list, seen = () => {}) {
    const old = this.bodies; for (const b of old) for (const m of [b.mesh, b.airM, b.ring, b.iceM]) if (m) this.scene.remove(m); this.bodies = []; this.maps.drop(new Set(list.map((o) => o.id))); let n = 0; const wait = list.map((o) => this.maps.fetch(o.id, this.map));
    for (let i = 0; i < list.length; i++) { const o = list[i]; await wait[i]; const [a, c] = await this.maps.globe(o.id, this.map), b = this.globe(o); b.mat.uniforms.tA.value = a; b.mat.uniforms.tB.value = c; seen(++n / list.length); }
    try { await this.R.compileAsync(this.scene, this.cam); } catch { /* it compiles at the first picture then */ } for (const b of old) { for (const m of [b.mesh, b.airM, b.ring, b.iceM]) m?.material.dispose(); b.ring?.geometry.dispose(); } // only now: as long as the old ones stand, what the card has compiled for them serves the new ones too
  }
  globe(o) {
    const g = o.globe, sunP = (g.sunPow ?? 1.75), air = lin(g.air).multiplyScalar(.55 + .45 * Math.min(1.2, g.airDense ?? 1)), b = { o, mesh: null }, same = { uSun: new T.Vector3(), uSunC: lin(g.sun).multiplyScalar(sunP * .74), uFar: new T.Vector3(), uFarC: new T.Vector3(), uAir: air, uGlare: new T.Vector3(), uSeed: o.seed, uBurn: 0, uDark: 0 }; b.same = same; b.ball = new T.Vector4();
    b.mat = this.mat(S.BODY_V, S.BODY_F, { ...same, tA: null, tB: null, uGlow: lin(g.glow), uCloudC: lin(g.cloudC), uGlows: new T.Vector2(g.glowDay, g.glowNight), uTurn: new T.Vector2(1, 0), uCloudOn: g.cloudOn, uHurt: 0, uCrack: 0, uEmber: 0, uIce: 0 }); b.mesh = this.put(this.ball, b.mat, 1); b.mesh.rotation.order = 'ZYX';
    b.air = this.mat(S.BODY_V, S.SHELL_F, { ...same, uBall: b.ball }, PRE); b.airM = this.put(this.shell, b.air, 10);
    if (g.ring) { b.ring = this.put(new T.RingGeometry(1.42, Math.min(2.05, 1.42 + (g.ring.out - g.ring.in) * .62), 72, 1), this.mat(S.BODY_V, S.RING_F, { ...same, uBall: b.ball, uR: new T.Vector2(1.42, Math.min(2.05, 1.42 + (g.ring.out - g.ring.in) * .62)), uA: lin(g.ring.a), uB: lin(g.ring.b), uDense: g.ring.dense }, { ...PRE, side: T.DoubleSide }), 11); b.ring.rotation.set(Math.PI / 2 + .42, .3 * Math.sin(o.seed * 20), 0); }
    if (o.ice) { b.ice = this.mat(S.PLATE_V, S.PLATE_F, { uSun: same.uSun, uSunC: same.uSunC, uPlate: 0, uHit: 0, uWarm: 0, uFrom: new T.Vector3(0, 0, 1) }, PRE); b.iceM = this.put(this.ice, b.ice, 12); b.iceM.rotation.set(o.seed * 6, o.seed * 9, 0); }
    this.bodies.push(b); o.b = b; return b;
  }
  // The last steps: glow from ever smaller copies, then the colours pulled down to what a screen can show.
  post() {
    this.q = new T.Mesh(new T.PlaneGeometry(2, 2)); this.q.frustumCulled = false; this.qs = new T.Scene(); this.qs.add(this.q); this.qc = new T.Camera(); const m = (f, u) => new T.RawShaderMaterial({ glslVersion: T.GLSL3, vertexShader: S.FULL_V, fragmentShader: f, uniforms: Object.fromEntries(Object.entries({ t: null, px: new T.Vector2(), ...u }).map(([k, value]) => [k, { value }])), depthTest: false, depthWrite: false, blending: T.NoBlending });
    this.down = m(S.DOWN_F, { first: 0 }); this.up = m(S.UP_F, { b: null, k: 1 }); this.last = m(S.LAST_F, { b: null, uTime: 0, uGrey: 0, uGlowK: .2, uWide: 1, uFade: 1, uSpot: new T.Vector4(.5, .5, 1, 0), uFlash: new T.Vector3(), uEdge: new T.Vector3() });
  }
  size(w = innerWidth, h = innerHeight) {
    const Q = this.Q = QUALITY[STEPS[this.level]]; this.w = w; this.h = h; const k = Math.min(devicePixelRatio || 1, Q.ratio, Math.sqrt(Q.px / (w * h))), W = this.W = Math.round(w * k), H = this.H = Math.round(h * k), half = { type: T.HalfFloatType, depthBuffer: false }; if (this.key === `${W}x${H}/${this.level}`) return; this.key = `${W}x${H}/${this.level}`; this.R.setPixelRatio(1); this.R.setSize(W, H, false);
    this.main?.dispose(); for (const t of [...(this.D ?? []), ...(this.U ?? [])]) t.dispose(); this.main = new T.WebGLRenderTarget(W, H, { type: T.HalfFloatType, samples: Q.edge }); let a = Math.ceil(W / Q.glow[0]), b = Math.ceil(H / Q.glow[0]), px = W * H * (8 + 4 + (Q.edge ? Q.edge * 12 : 0)); this.D = []; this.U = []; for (let i = 0; i < Q.glow[1]; i++) { this.D.push(new T.WebGLRenderTarget(a, b, half)); if (i < Q.glow[1] - 1) this.U.push(new T.WebGLRenderTarget(a, b, half)); px += a * b * 16; a = Math.max(2, a >> 1); b = Math.max(2, b >> 1); } this.screenBytes = px;
    if (this.dust) { this.dust.material.uniforms.uPx.value = Math.max(1, k * 1.15) * (h > w ? 1 : 1.1); this.dust.geometry.setDrawRange(0, Q.stars); }
  }
  step(n) { this.level = Math.max(0, Math.min(2, n)); this.size(); }
  pass(m, to) { this.q.material = m; this.R.setRenderTarget(to); this.R.render(this.qs, this.qc); }
  quiet = 1; // below 1 while one legendary planet has its moment: all other beams step back (legends.js)
  begin() { this.sprites.n = this.shards.n = this.rocks.n = this.beams.n = this.orbits.n = this.sunsQ.n = 0; }
  sprite(kind, p, w, h, rot, c, al = 1, age = 0, seed = 0, a = 0, b = 0, n = null, Q = this.sprites) { if (Q.n >= Q.most) return; const i = Q.n++, A = Q.a; A.iPos.setXYZ(i, p.x, p.y, p.z); if (n) A.iN.setXYZ(i, n.x, n.y, n.z); else A.iN.setXYZ(i, 0, 1, 0); A.iC.setXYZW(i, c[0], c[1], c[2], al); A.iS.setXYZW(i, w, h, rot, kind); A.iP.setXYZW(i, age, seed, a, b); }
  shard(p, s, q, c, ice, hot, Q = this.shards) { if (Q.n >= Q.most) return; const i = Q.n++, A = Q.a; A.iPos.setXYZ(i, p.x, p.y, p.z); A.iSize.setXYZ(i, s[0], s[1], s[2]); A.iRot.setXYZW(i, q[0], q[1], q[2], q[3]); A.iC.setXYZW(i, c[0], c[1], c[2], ice); A.iHot.setX(i, hot); }
  beam(kind, a, m, b, c, width, k, tail, head, seed, len) { const Q = this.beams; if (Q.n >= Q.most) return; const i = Q.n++, A = Q.a; A.iA.setXYZ(i, a.x, a.y, a.z); A.iM.setXYZ(i, m.x, m.y, m.z); A.iB.setXYZ(i, b.x, b.y, b.z); A.iC.setXYZ(i, c[0], c[1], c[2]); A.iP.setXYZW(i, kind, seed, width, k * this.quiet); A.iQ.setXYZW(i, tail, head, len, 0); }
  orbit(mid, u, v, r, c, al, w, lap, fire = 0, frost = 0) { const Q = this.orbits, i = Q.n++, A = Q.a; A.iMid.setXYZ(i, mid.x, mid.y, mid.z); A.iU.setXYZ(i, u.x, u.y, u.z); A.iV.setXYZ(i, v.x, v.y, v.z); A.iC.setXYZW(i, c[0], c[1], c[2], al); A.iR.setXYZ(i, r, w, lap); A.iE.setXY(i, fire, frost); }
  // True while the card still has two pictures to finish: drawing more would only pile work up, which is how a browser freezes.
  get behind() { const g = this.gl; this.fences = this.fences.filter((f) => { if (g.isContextLost()) return false; if (g.getSyncParameter(f, g.SYNC_STATUS) !== g.SIGNALED) return true; g.deleteSync(f); return false; }); return this.fences.length >= 2; }
  render(out = null) {
    const R = this.R, Q = this.Q; for (const q of [this.sprites, this.shards, this.rocks, this.beams, this.orbits, this.sunsQ]) this.flush(q); R.info.reset(); R.setRenderTarget(this.main); R.clear(); R.render(this.scene, this.cam);
    let src = this.main; this.D.forEach((d, i) => { const u = this.down.uniforms; u.t.value = src.texture; u.px.value.set(i ? .5 / d.width : Q.glow[0] * .25 / d.width, i ? .5 / d.height : Q.glow[0] * .25 / d.height).multiplyScalar(i ? 1 : 1.0); u.first.value = i ? 0 : 1; this.pass(this.down, d); src = d; }); let low = this.D.at(-1); for (let i = this.U.length - 1; i >= 0; i--) { const u = this.up.uniforms; u.t.value = this.D[i].texture; u.b.value = low.texture; u.px.value.set(.5 / low.width, .5 / low.height); u.k.value = .95; this.pass(this.up, this.U[i]); low = this.U[i]; }
    const u = this.last.uniforms; u.t.value = this.main.texture; u.b.value = low.texture; u.uTime.value = this.time.value; u.uWide.value = this.w / this.h; this.pass(this.last, out); const g = this.gl, f = g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE, 0); if (f) { this.fences.push(f); g.flush(); } this.last4 = { calls: R.info.render.calls, triangles: R.info.render.triangles };
  }
  // Waits until the card has really finished, and says how long that took.
  finish() { const g = this.gl, p = new Uint8Array(4); this.R.setRenderTarget(null); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, p); }
}
// Plates of ice: the faces of a ball of 720 sides, of which some stand, each a piece of its own.
function plates(fine = 2) { const g = new T.IcosahedronGeometry(1.17, fine), p = g.attributes.position, n = p.count, mid = new Float32Array(n * 3), bar = new Float32Array(n * 3), id = new Float32Array(n); let s = 5; for (let i = 0; i < n; i += 3) { s = (s * 16807) % 2147483647; const q = s / 2147483647; for (let c = 0; c < 3; c++) { const m = (p.getX(i) * (c === 0) + p.getY(i) * (c === 1) + p.getZ(i) * (c === 2) + p.getX(i + 1) * (c === 0) + p.getY(i + 1) * (c === 1) + p.getZ(i + 1) * (c === 2) + p.getX(i + 2) * (c === 0) + p.getY(i + 2) * (c === 1) + p.getZ(i + 2) * (c === 2)) / 3; for (let k = 0; k < 3; k++) mid[(i + k) * 3 + c] = m; bar[(i + c) * 3 + c] = 1; id[i + c] = q; } } const o = new T.BufferGeometry(); o.setAttribute('position', p); o.setAttribute('aMid', new T.BufferAttribute(mid, 3)); o.setAttribute('aBar', new T.BufferAttribute(bar, 3)); o.setAttribute('aId', new T.BufferAttribute(id, 1)); return o; }
