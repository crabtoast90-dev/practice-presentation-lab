// Puts a planet together from its finished pictures and lights it live.
import * as THREE from 'three';
import * as S from './glsl.js';
import { BASE } from './worlds.js';
import { ringStrip, noiseBlock } from './noise.js';

export const V3 = (a) => new THREE.Vector3(...a), col = (h) => { const c = new THREE.Color(h); return new THREE.Vector3(c.r, c.g, c.b); }; // hex to linear
export const raw = (vertexShader, fragmentShader, uniforms, extra = {}) => new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: 'precision highp float; in vec3 position; in vec2 uv; uniform mat4 modelMatrix,viewMatrix,projectionMatrix;\n' + vertexShader, fragmentShader, uniforms: Object.fromEntries(Object.entries(uniforms).map(([k, value]) => [k, { value }])), ...extra });

export class Planet {
  constructor(baker, world, quality) {
    const g = this.g = { ...BASE, ...world.globe }, seed = new THREE.Vector3(g.seed * 1.37 % 50, g.seed * 2.71 % 50, g.seed * .73 % 50); this.baker = baker; this.world = world; this.passes = 0; this.time = 0; this.pulse = 0; this.uniformsShared = [];
    const { C, N, K } = baker.world(this, g, seed, quality); this.targets = [C, N, K]; this.compiled = false;

    const root = this.root = new THREE.Group(), sunC = col(g.sun).multiplyScalar(g.sunPow), air = col(g.air), sun = this.sun = new THREE.Vector3(1, 0, 0), cam = this.cam = new THREE.Vector3(0, 0, 5), ball = new THREE.SphereGeometry(1, quality.seg, quality.seg / 2);
    this.surf = new THREE.Group(); this.surf.rotation.set(0, g.yaw, g.tilt, 'ZYX'); root.add(this.surf);
    this.m3 = new THREE.Matrix3(); this.cloudInv = new THREE.Matrix3(); this.surfInv = new THREE.Matrix3(); this.cloudM = new THREE.Matrix3();
    const share = { uSun: sun, uCam: cam, uSunC: sunC }, ringN = this.ringN = new THREE.Vector3(0, 1, 0).applyEuler(new THREE.Euler(0, 0, g.tilt));
    this.sMat = raw(S.BODY_VERT, S.SURFACE_FRAG, { ...share, tC: C.texture, tN: N.texture, tCl: K.texture, uRot: this.m3, uCloudInv: this.cloudInv, uGlow: col(g.glow), uAir: air, uSpecC: col(g.spec), uGlowDay: g.glowDay, uGlowNight: g.glowNight, uThick: Math.min(g.airDense, 1.6), uCloudOn: g.cloudOn, uHaveCloud: g.cloudOn > 0 ? 1 : 0, uTime: 0, uPulse: 0, uFlicker: g.flicker, uRingN: new THREE.Vector4(...ringN.toArray(), 0), uRingR: new THREE.Vector2(g.ring?.in ?? 0, g.ring?.out ?? 0), uRingOn: g.ring ? 1 : 0 });
    this.surfMesh = new THREE.Mesh(ball, this.sMat); this.surf.add(this.surfMesh);
    if (g.cloudOn > 0) { this.cMat = raw(S.BODY_VERT, S.CLOUD_FRAG, { ...share, tCl: K.texture, tN: N.texture, uCloudC: col(g.cloudC), uAir: air, uGlow: col(g.glow), uRot: this.m3, uInv: this.cloudInv, uSurfInv: this.surfInv, uThick: Math.min(g.airDense, 1.6), uCloudOn: g.cloudOn, uGlowNight: g.glowNight, uFlash: g.flash, uTime: 0, uHaze: g.haze, uPulse: 0 }, { transparent: true, premultipliedAlpha: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, depthWrite: false }); this.clouds = new THREE.Mesh(ball, this.cMat); this.clouds.scale.setScalar(1.007); this.clouds.renderOrder = 1; root.add(this.clouds); }
    if (g.airDense > 0) { const a = this.air = new THREE.Mesh(ball, this.aMat = raw(S.BODY_VERT, S.AIR_FRAG, { ...share, uScat: air, uAbs: col(g.airAbs), uTop: g.airTop, uDense: g.airDense, uMie: g.airMie, uAirOn: 1 }, { transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, depthWrite: false })); a.scale.setScalar((1 + g.airTop) * 1.004); a.renderOrder = 2; root.add(a); }
    if (g.aurora) { this.auM = raw(S.BODY_VERT, AURORA, { uSun: sun, uCam: cam, uC: col(g.aurora), uTime: 0, tG: noiseBlock() }, { transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }); const grp = this.aurora = new THREE.Group(); for (let i = 0; i < 9; i++) { const s = new THREE.Mesh(ball, this.auM); s.scale.setScalar(1.012 + i * .0052); s.renderOrder = 3 + i * .01; s.userData.k = i / 8; grp.add(s); } grp.rotation.z = g.tilt; root.add(grp); }
    if (g.ring) { const r = this.ring = new THREE.Mesh(new THREE.RingGeometry(g.ring.in, g.ring.out, 160, 1), raw(S.BODY_VERT, world.softRing ? S.RING_SOFT : S.RING_FRAG, { ...share, uR: new THREE.Vector2(g.ring.in, g.ring.out), uA: col(g.ring.a), uB: col(g.ring.b), uDense: g.ring.dense, tR: ringStrip(g.ring.seed), uPulse: 0, uN: ringN }, { transparent: true, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, depthWrite: false })); r.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), ringN); r.renderOrder = 5; root.add(r); }
    this.moons = g.moons.map(([r, d, c, a, y], i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 24), raw(S.BODY_VERT, S.MOON_FRAG, { ...share, uCol: col(c), tM: baker.moon.texture })); m.scale.setScalar(r); m.userData = { d, a, y, r }; root.add(m); return m; });
    this.spinQ = new THREE.Quaternion(); this.drag = 0; this.update(0);
  }
  get ready() { return this.passes >= this.need && this.compiled; }
  // dt: seconds; sun: unit vector towards the star; cam: camera position in planet space.
  update(dt, sun, cam) {
    const g = this.g; this.time += dt; if (sun) this.sun.copy(sun); if (cam) this.cam.copy(cam);
    if (g.locked) { const s = this.sun; this.surf.rotation.set(0, Math.atan2(-s.z, s.x) + this.drag, 0, 'YXZ'); } else this.surf.rotation.y = g.yaw + this.time * g.spin + this.drag;
    this.surf.updateMatrixWorld(); this.m3.setFromMatrix4(this.surf.matrix); this.surfInv.copy(this.m3).transpose();
    if (this.clouds) { this.clouds.rotation.set(0, this.surf.rotation.y + (g.locked ? 0 : this.time * g.spin * .35), this.surf.rotation.z, this.surf.rotation.order); this.clouds.updateMatrix(); const e = new THREE.Matrix4().makeRotationFromEuler(this.clouds.rotation); this.cloudInv.setFromMatrix4(e).transpose(); this.cMat.uniforms.uTime.value = this.time; }
    this.sMat.uniforms.uTime.value = this.time; this.sMat.uniforms.uPulse.value = this.pulse; if (this.cMat) this.cMat.uniforms.uPulse.value = this.pulse; if (this.ring) this.ring.material.uniforms.uPulse.value = this.pulse; if (this.auM) this.auM.uniforms.uTime.value = this.time;
    for (const m of this.moons) { const { d, a, y } = m.userData, k = a + this.time * .02 / Math.sqrt(d); m.position.set(Math.cos(k) * d, y * d * .5, Math.sin(k) * -d); }
  }
  dispose() { this.baker.drop(this); this.targets.forEach((t) => t.dispose()); this.root.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); }); this.root.removeFromParent(); }
}

// A curtain of light around both poles, drawn as a few thin shells.
const AURORA = 'precision highp float; precision highp int;\n' + /* glsl */ `precision highp sampler3D; uniform sampler3D tG; float gn(vec3 p){ return texture(tG,p/16.).r*2.-1.; }
in vec3 vO,vW,vN; out vec4 o; uniform vec3 uSun,uCam,uC; uniform float uTime;
void main(){ vec3 d=normalize(vO); float lat=abs(d.y); float r=length(vW); float up=clamp((r-1.012)/.042,0.,1.); vec3 p=vec3(d.x*3.2,uTime*.05+sign(d.y)*4.,d.z*3.2); float w=gn(p)*.10+gn(p*2.3+5.)*.045; float c=abs(lat-.86+w); float c2=abs(lat-.79+w*1.3); float rays=.45+.75*max(0.,gn(vec3(atan(d.x,d.z)*26.,uTime*.35,sign(d.y)))+.35); float a=(exp(-c*85.)+.5*exp(-c2*110.))*rays*(1.-up*.85)*smoothstep(-.05,.0,up+.01); float n=smoothstep(.22,-.2,dot(normalize(vN),uSun)); vec3 v=normalize(uCam-vW); vec3 col=mix(uC,vec3(.55,.25,1.),up*up)*a*n*.42; o=vec4(col,1.); }`;

export function makeSky(baker, quality) {
  const t = baker.sky(quality);
  const m = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16), raw('out vec3 vO; void main(){ vO=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*50.,1.); gl_Position=p.xyww; }', 'precision highp float; precision highp samplerCube; in vec3 vO; out vec4 o; uniform samplerCube t; uniform float k; void main(){ vec3 c=texture(t,normalize(vO)).rgb; o=vec4(c*c*k,1.); }', { t: t.texture, k: 1 }, { side: THREE.BackSide, depthWrite: false, depthTest: false })); m.frustumCulled = false; m.renderOrder = -10;
  const n = quality.stars, pos = new Float32Array(n * 3), c = new Float32Array(n * 3), sz = new Float32Array(n); let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647, ax = new THREE.Vector3(.35, .86, .36).normalize(), v = new THREE.Vector3();
  for (let i = 0; i < n; i++) { do { v.set(rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1); } while (v.lengthSq() > 1 || v.lengthSq() < .01); v.normalize(); if (rnd() < .45) v.addScaledVector(ax, -v.dot(ax) * .8).normalize(); v.toArray(pos, i * 3); const b = Math.pow(rnd(), 5), k = rnd(); sz[i] = 1 + b * 2.2; new THREE.Color().setRGB(1 - k * .25, .88 + .06 * Math.sin(k * 6), .72 + k * .28).multiplyScalar(.12 + b * 2.2).toArray(c, i * 3); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.BufferAttribute(c, 3)); geo.setAttribute('size', new THREE.BufferAttribute(sz, 1));
  const pts = new THREE.Points(geo, raw('in vec3 color; in float size; out vec3 vC; uniform float px; void main(){ vC=color; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*50.,1.); gl_Position=p.xyww; gl_PointSize=size*px; }', 'precision highp float; in vec3 vC; out vec4 o; uniform float k; void main(){ float d=length(gl_PointCoord-.5)*2.; o=vec4(vC*smoothstep(1.,.2,d)*k,1.); }', { px: quality.px, k: 1 }, { blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, depthTest: true })); pts.frustumCulled = false; pts.renderOrder = -9;
  const g = new THREE.Group(); g.add(m, pts); g.dim = (k, s = k) => { m.material.uniforms.k.value = k; pts.material.uniforms.k.value = s; }; return g;
}
