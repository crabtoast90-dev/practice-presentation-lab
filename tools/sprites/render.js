// Route 3 renderer: poses a kit character on its clips and hands back flat data passes (colour, normal, part id, depth)
// for each sprite frame, plus where the weapon tip and base are on screen. finish.py turns the passes into drawn frames.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const KIT = '/@fs' + window.__KIT;
const loader = new GLTFLoader();
const load = (p) => new Promise((ok, no) => loader.load(KIT + p, ok, undefined, no));
let R, scene, cam, rt, root, mixer, clips, S, meshes, weapon, SIZE;

const vert = (skin) => `
varying vec2 vUv; varying vec3 vN; varying float vD;
uniform float uCape; uniform vec3 uCapeA; uniform vec3 uCapeB; uniform float uTop; uniform float uLen;
${'#include <skinning_pars_vertex>'}
void main(){ vUv = uv; vec3 objectNormal = normal; vec3 transformed = position;
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <skinning_vertex>
  vec4 w = modelMatrix * vec4(transformed, 1.);
  vec3 wn = normalize(mat3(modelMatrix) * objectNormal);
  if (uCape > .5) { float k = clamp((uTop - w.y) / uLen, 0., 1.); w.xyz += uCapeA * k * k + uCapeB * sin(k * 3.1416 * 1.5) * k; w.y = max(w.y, .02); }
  vN = normalize(mat3(viewMatrix) * wn);
  vec4 mv = viewMatrix * w; vD = -mv.z; gl_Position = projectionMatrix * mv; }`;
const frag = `
uniform sampler2D map; uniform float uId; uniform int uPass; uniform float uNear; uniform float uFar;
varying vec2 vUv; varying vec3 vN; varying float vD;
void main(){ vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
  if (uPass == 0) gl_FragColor = vec4(texture2D(map, vUv).rgb, 1.);
  else if (uPass == 1) gl_FragColor = vec4(n * .5 + .5, 1.);
  else { float d = clamp((vD - uNear) / (uFar - uNear), 0., 1.) * 255.; gl_FragColor = vec4(uId / 255., floor(d) / 255., fract(d), 1.); } }`;

function dress(mesh, id) {
  const src = mesh.material.map; src.colorSpace = THREE.NoColorSpace;
  mesh.material = new THREE.ShaderMaterial({ vertexShader: vert(), fragmentShader: frag, side: THREE.DoubleSide,
    uniforms: { map: { value: src }, uId: { value: id }, uPass: { value: 0 }, uNear: { value: 6 }, uFar: { value: 14 },
      uCape: { value: /cape/i.test(mesh.name) ? 1 : 0 }, uCapeA: { value: new THREE.Vector3() }, uCapeB: { value: new THREE.Vector3() }, uTop: { value: 1.2 }, uLen: { value: 1 } } });
  mesh.frustumCulled = false; meshes.push(mesh);
}

window.setup = async (spec) => {
  S = spec; SIZE = spec.size || 1024; meshes = [];
  R = R || new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true }); R.setSize(SIZE, SIZE, false); R.outputColorSpace = THREE.LinearSRGBColorSpace;
  scene = new THREE.Scene();
  const h = spec.view || 3.4, pitch = THREE.MathUtils.degToRad(spec.pitch ?? 16);
  cam = new THREE.OrthographicCamera(-h / 2, h / 2, h / 2, -h / 2, .1, 30);
  const mid = new THREE.Vector3(0, h * (spec.lift ?? .36), 0);
  cam.position.set(0, mid.y + Math.sin(pitch) * 10, Math.cos(pitch) * 10); cam.lookAt(mid); cam.updateMatrixWorld();
  rt = new THREE.WebGLRenderTarget(SIZE, SIZE, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
  const g = await load('/kaykit-adventurers/characters/' + spec.character + '.glb').catch(() => load('/kaykit-skeletons/characters/' + spec.character + '.glb'));
  root = g.scene; scene.add(root);
  let id = 1; const names = [];
  for (const h of spec.hide || []) { const o = root.getObjectByName(h); if (o) o.visible = false; }
  root.traverse((o) => { if (o.isMesh) { dress(o, id); names.push([id, o.name]); id++; } });
  for (const [slot, file, rot, pos, scl] of spec.hold || []) {
    const w = (await load('/' + file)).scene; const b = root.getObjectByName(slot); b.add(w);
    if (rot) w.rotation.set(...rot); if (pos) w.position.set(...pos); if (scl) w.scale.setScalar(scl);
    w.traverse((o) => { if (o.isMesh) { dress(o, id); names.push([id, file]); id++; } });
    if (slot === 'handslotr') weapon = w;
  }
  clips = {};
  for (const f of spec.clipFiles) for (const c of (await load('/kaykit-animations/rig-medium/' + f + '.glb')).animations) {
    c.tracks = c.tracks.filter((t) => !t.name.endsWith('.scale')); clips[c.name] = c; }
  build();
  mixer = new THREE.AnimationMixer(root);
  const box = weapon && new THREE.Box3().setFromObject(weapon);
  return { names, clips: Object.fromEntries(Object.entries(clips).map(([k, c]) => [k, +c.duration.toFixed(3)])), weapon: box && [box.min.toArray(), box.max.toArray()] };
};

// proportions: longer legs, smaller head, bigger hands (the kit's bodies are very squat)
function build() { const B = S.build || {}, g = (n) => root.getObjectByName(n);
  if (B.head) g('head').scale.setScalar(B.head);
  for (const s of ['l', 'r']) { if (B.leg) { g('upperleg' + s).scale.set(1, B.leg, 1); g('foot' + s).scale.set(1, 1 / B.leg, 1); }
    if (B.arm) { g('upperarm' + s).scale.set(1, B.arm, 1); g('hand' + s).scale.set(1, 1 / B.arm, 1); } } }
function grounded() { let lo = Infinity; for (const m of meshes) if (/leg/i.test(m.name)) { m.computeBoundingBox(); lo = Math.min(lo, m.boundingBox.clone().applyMatrix4(m.matrixWorld).min.y); } return lo; }

// steady: the weapon arm mostly keeps its place from another pose while the legs walk, so the arm swing does not wave a big sword over the face
const ARM = ['upperarmr', 'lowerarmr', 'wristr', 'handr'];
function pose(f) {
  let keep = null; if (f.steady) { mixer.stopAllAction(); for (const [name, t, w] of f.steady.mix) { const a = mixer.clipAction(clips[name]); a.reset(); a.play(); a.setEffectiveWeight(w ?? 1); a.time = t; } mixer.update(0); keep = ARM.map((n) => root.getObjectByName(n)).filter(Boolean).map((b) => [b, b.quaternion.clone()]); }
  mixer.stopAllAction(); root.position.set(...(f.move || [0, 0, 0])); root.scale.set(1 / Math.sqrt(f.squash || 1), f.squash || 1, 1 / Math.sqrt(f.squash || 1));
  root.rotation.set(0, THREE.MathUtils.degToRad((S.yaw ?? 55) + (f.turn || 0)), 0);
  for (const [name, t, w] of f.mix) { const c = clips[name]; if (!c) throw new Error('no clip ' + name); const a = mixer.clipAction(c); a.reset(); a.play(); a.setEffectiveWeight(w ?? 1); a.time = Math.min(t, c.duration - 1e-4); }
  mixer.update(0); if (keep) for (const [b, q] of keep) b.quaternion.slerp(q, f.steady.by);
  for (const [bone, x, y, z] of f.bend || []) { const b = root.getObjectByName(bone); b.rotateX(x || 0); b.rotateY(y || 0); b.rotateZ(z || 0); }
  root.updateMatrixWorld(true);
  if (!f.free) { root.position.y += (f.move?.[1] || 0) - grounded(); root.updateMatrixWorld(true); }
  const chest = root.getObjectByName('chest').getWorldPosition(new THREE.Vector3());
  for (const m of meshes) { const u = m.material.uniforms; u.uTop.value = chest.y + .15; u.uLen.value = S.capeLen || .9;
    // cape: pushed in screen space by the frame's own numbers [along x, up, wave]
    const c = f.cape || [0, 0, 0]; u.uCapeA.value.set(c[0], c[1], 0); u.uCapeB.value.set(c[2], c[2] * .3, 0); }
}
const proj = (v) => { const p = v.clone().project(cam); return [(p.x * .5 + .5) * SIZE, (.5 - p.y * .5) * SIZE]; };
window.tip = (f) => { pose(f); if (!weapon) return null; return [S.blade[0], S.blade[1]].map((p) => proj(weapon.localToWorld(new THREE.Vector3(...p)))); };
window.ground = () => proj(new THREE.Vector3(0, 0, 0));
window.shoot = (f) => {
  pose(f); const out = [];
  for (let pass = 0; pass < 3; pass++) {
    for (const m of meshes) m.material.uniforms.uPass.value = pass;
    R.setClearColor(0x000000, 0); R.setRenderTarget(null); R.clear(); R.render(scene, cam);
    out.push(R.domElement.toDataURL('image/png'));
  }
  return out;
};
window.__ready = true;
