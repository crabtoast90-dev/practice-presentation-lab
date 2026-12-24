// The one 3D view of the page: sky, star, planet, glow. Everything on screen in 3D goes through here.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { Planet, makeSky } from './globe.js';
import { Maps } from './maps.js';

const q = new URLSearchParams(location.search), touch = matchMedia('(pointer: coarse)').matches;
// face: map size per cube side; tiles: how finely a map is cut so no frame is long.
export const QUALITY = { high: { face: 1536, tiles: 4, perFrame: 3, sky: 512, stars: 5200, seg: 160, px: 2, ratio: 1.75, bloom: .5 }, mid: { face: 1024, tiles: 4, perFrame: 2, sky: 512, stars: 3600, seg: 128, px: 2.4, ratio: 2, bloom: .4 }, low: { face: 256, tiles: 1, perFrame: 2, sky: 128, stars: 1500, seg: 64, px: 1.4, ratio: 1, bloom: .5 } };
const FINISH = { uniforms: { tDiffuse: { value: null }, uTime: { value: 0 }, uFade: { value: 1 }, uBars: { value: 0 }, uExp: { value: 1 }, uAb: { value: 0 } }, vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }', fragmentShader: /* glsl */ `varying vec2 v; uniform sampler2D tDiffuse; uniform float uTime,uFade,uExp,uAb;
vec3 aces(vec3 x){ const mat3 A=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777), B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); x=A*x; x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081); return clamp(B*x,0.,1.); }
void main(){ vec2 c=v-.5; vec3 x=texture2D(tDiffuse,v).rgb; if(uAb>0.){ x.r=texture2D(tDiffuse,v-c*uAb).r; x.b=texture2D(tDiffuse,v+c*uAb).b; } x*=uExp*(1.-dot(c,c)*.55); x=aces(x*1.15); x=pow(x,vec3(1./2.2)); float n=fract(sin(dot(gl_FragCoord.xy+fract(uTime)*91.,vec2(12.9898,78.233)))*43758.5453); x+=(n-.5)*.018; gl_FragColor=vec4(x*uFade,1.); }` };

function glow(size, stops) { const c = document.createElement('canvas'); c.width = c.height = size; const x = c.getContext('2d'), g = x.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2); stops.forEach(([a, b]) => g.addColorStop(a, b)); x.fillStyle = g; x.fillRect(0, 0, size, size); return new THREE.CanvasTexture(c); }

export class Stage {
  constructor(canvas, Maker = Maps) {
    this.quality = QUALITY[q.get('q')] ?? (touch ? QUALITY.mid : QUALITY.high); const Q = this.quality;
    const r = this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: q.has('test') }); r.toneMapping = THREE.NoToneMapping; r.outputColorSpace = THREE.LinearSRGBColorSpace; r.setClearColor(0x000000, 1);
    this.scene = new THREE.Scene(); this.camera = new THREE.PerspectiveCamera(32, 1, .05, 4000); this.baker = new Maker(r); this.sky = makeSky(this.baker, Q); this.scene.add(this.sky);
    const spr = (t, o = {}) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, ...o })); this.scene.add(s); return s; };
    this.disc = spr(glow(256, [[0, 'rgba(255,255,255,1)'], [.10, 'rgba(255,250,240,1)'], [.14, 'rgba(255,230,190,.42)'], [.4, 'rgba(255,190,120,.09)'], [1, 'rgba(0,0,0,0)']])); this.flare = spr(glow(256, [[0, 'rgba(255,240,220,.85)'], [.12, 'rgba(255,215,170,.30)'], [.45, 'rgba(255,180,120,.06)'], [1, 'rgba(0,0,0,0)']]), { depthTest: false }); this.disc.renderOrder = 8; this.flare.renderOrder = 9;
    this.point = spr(glow(128, [[0, 'rgba(255,255,255,1)'], [.08, 'rgba(255,255,255,.9)'], [.2, 'rgba(210,225,255,.25)'], [1, 'rgba(0,0,0,0)']]), { depthTest: false }); this.point.visible = false;
    this.composer = new EffectComposer(r, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: touch ? 2 : 4 })); this.composer.addPass(new RenderPass(this.scene, this.camera)); this.bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), .3, .7, 1.05); this.composer.addPass(this.bloom); this.finish = new ShaderPass(FINISH); this.composer.addPass(this.finish);
    this.sun = new THREE.Vector3(1, .2, .3).normalize(); this.sunSize = 1; this.offset = new THREE.Vector2(); this.fade = 1; this.exposure = 1; this.scale = 1; this.slow = 0; this.resize(); addEventListener('resize', () => this.resize());
  }
  resize() { const w = innerWidth, h = innerHeight, ratio = Math.min(devicePixelRatio, this.quality.ratio, Math.sqrt(2.6e6 / (w * h))) * this.scale; this.renderer.setPixelRatio(ratio); this.renderer.setSize(w, h, false); this.composer.setPixelRatio(ratio); this.composer.setSize(w, h); this.bloom.setSize(w * ratio * this.quality.bloom, h * ratio * this.quality.bloom); this.camera.aspect = w / h; this.portrait = h > w; this.camera.fov = 32; this.camera.updateProjectionMatrix(); }
  // How far the camera must stand for a planet to fill `k` of the smaller side of the screen.
  distance(k) { const a = this.camera.aspect, half = Math.tan(this.camera.fov * Math.PI / 360) * Math.min(1, a) * k; return 1 / Math.sin(Math.atan(half)); }
  setPlanet(world) { this.planet?.dispose(); this.planet = world ? new Planet(this.baker, world, this.quality) : null; if (this.planet) { this.planet.root.visible = false; this.scene.add(this.planet.root); const p = this.planet; p.root.visible = true; const done = () => { p.compiled = true; }; this.renderer.compileAsync(p.root, this.camera, this.scene).then(done, done); p.root.visible = false; } return this.planet; }
  // True while the graphics card still has two frames to finish. Drawing more then only piles work up, which is how a browser freezes.
  get behind() { const gl = this.renderer.getContext(); this.fences = (this.fences ?? []).filter((f) => { if (gl.isContextLost()) return false; if (gl.getSyncParameter(f, gl.SYNC_STATUS) !== gl.SIGNALED) return true; gl.deleteSync(f); return false; }); return this.fences.length >= 2; }
  render(dt) {
    this.skipped = dt > 0 && !q.has('test') && this.behind; if (this.skipped) return;
    const c = this.camera, p = this.planet; if (this.baker.busy) { this.pace = THREE.MathUtils.clamp((this.pace ?? this.quality.perFrame) + (dt < .024 ? .25 : dt > .034 ? -.5 : 0), 1, 8); this.baker.step(Math.floor(this.pace)); }
    if (this.offset.x || this.offset.y) c.setViewOffset(innerWidth, innerHeight, -this.offset.x * innerWidth, this.offset.y * innerHeight, innerWidth, innerHeight); else c.clearViewOffset();
    c.updateMatrixWorld(); p?.update(dt, this.sun, c.position);
    const far = 900, S = this.sun; this.disc.position.copy(c.position).addScaledVector(S, far); this.flare.position.copy(this.disc.position); let vis = 1; if (p?.root.visible) { const to = c.position.clone().negate(), dist = to.length(), ang = to.normalize().angleTo(S), lim = Math.asin(Math.min(1, 1 / dist)); vis = THREE.MathUtils.smoothstep(ang - lim, -.012, .02); } this.vis = vis; const on = this.sunSize; this.disc.visible = on > 0; this.flare.visible = on > 0 && vis > .001; this.disc.scale.setScalar(far * .26 * on); this.flare.scale.setScalar(far * (.55 + .5 * vis) * on); this.flare.material.opacity = vis * .8; this.disc.material.color.setScalar(2.4);
    this.finish.uniforms.uTime.value = (this.t = (this.t ?? 0) + dt); this.finish.uniforms.uFade.value = this.fade; this.finish.uniforms.uExp.value = this.exposure; this.composer.render(dt); const gl = this.renderer.getContext(), f = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); if (f) { (this.fences ??= []).push(f); gl.flush(); } if (q.has('test')) this.behind;
  }
  // A picture of what is on screen now.
  snap(w, h, type = 'image/jpeg', quality = .85) { this.render(0); const src = this.renderer.domElement, c = document.createElement('canvas'); c.width = w; c.height = h; const k = Math.max(w / src.width, h / src.height); c.getContext('2d').drawImage(src, (w - src.width * k) / 2, (h - src.height * k) / 2, src.width * k, src.height * k); return c.toDataURL(type, quality); }
}
