// First-person walk through a place Atlas built from one concept image (world.html).
// The splat (or the mesh made from it) is shown in metres; walk.json (tools/atlas-walkmap.py) holds the floor height and the walls.
//   ?test: no loop and no start screen, drive it with window.__world.   ?file=name: another splat in public/world/
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { SparkRenderer, SplatMesh } from '@sparkjsdev/spark';
import { WORLD as N } from './data.js';

const $ = (id) => document.getElementById(id);
const Q = new URLSearchParams(location.search);
const TEST = Q.has('test');
const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: TEST });
renderer.setPixelRatio(Math.min(devicePixelRatio, N.maxPixelRatio));
document.body.prepend(renderer.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color(N.sky);
const camera = new THREE.PerspectiveCamera(N.fov, 1, 0.05, 400);
camera.rotation.order = 'YXZ';
const spark = new SparkRenderer({ renderer });
scene.add(spark);
scene.add(new THREE.HemisphereLight('#ffe9c9', '#7a5a40', 2.2));
const sun = new THREE.DirectionalLight('#fff0d0', 2.2);
sun.position.set(-4, 8, 3);
scene.add(sun);
const resize = () => { renderer.setSize(innerWidth, innerHeight, false); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); };
addEventListener('resize', resize);
resize();

// ---- the ground
const map = await (await fetch('world/walk.json')).json();
const cellOf = (x, z) => { const i = Math.floor((x / N.scale - map.x0) / map.cell), j = Math.floor((z / N.scale - map.z0) / map.cell); return i < 0 || j < 0 || i >= map.w || j >= map.h ? -1 : j * map.w + i; };
const floorY = (x, z) => { const c = cellOf(x, z); return c < 0 ? 0 : map.y[c] * N.scale; };
const free = (x, z) => { const c = cellOf(x, z); return c >= 0 && map.free[c] === '1'; };

// ---- a person-sized stand-in: feet on the floor, 1.75 m tall
const figure = new THREE.Group();
{
  const mat = new THREE.MeshStandardMaterial({ color: '#d9dde6', roughness: 0.7 }), blue = new THREE.MeshStandardMaterial({ color: '#3f62b8', roughness: 0.7 });
  const add = (geo, m, x, y, z, rz = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.rotation.z = rz; figure.add(o); };
  for (const s of [-1, 1]) {
    add(new THREE.CapsuleGeometry(0.075, 0.66, 6, 14), mat, s * 0.1, 0.46, 0);
    add(new THREE.BoxGeometry(0.11, 0.08, 0.26), blue, s * 0.1, 0.04, 0.05);
    add(new THREE.CapsuleGeometry(0.05, 0.52, 6, 12), mat, s * 0.27, 1.12, 0, s * 0.16);
  }
  add(new THREE.CapsuleGeometry(0.17, 0.34, 8, 18), blue, 0, 1.15, 0);
  add(new THREE.SphereGeometry(0.115, 20, 16), mat, 0, 1.635, 0);
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 6, 64, 64, 64);
  gr.addColorStop(0, 'rgba(20,10,5,.75)'); gr.addColorStop(1, 'rgba(20,10,5,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }));
  sh.rotation.x = -Math.PI / 2; sh.position.y = 0.05; figure.add(sh);
}
figure.position.set(N.figure[0], floorY(...N.figure), N.figure[1]);
figure.rotation.y = N.figureYaw;
scene.add(figure);

// ---- the place: splat first, mesh version loaded only when asked for
const splat = new SplatMesh({ url: `world/${Q.get('file') || N.splat}` });
splat.scale.setScalar(N.scale);
scene.add(splat);
let mesh = null, version = 'splat';
async function show(v) {
  if (v === 'mesh' && !mesh) { $('ver').textContent = 'Loading the mesh…'; mesh = (await new GLTFLoader().loadAsync(`world/${N.mesh}`)).scene; mesh.scale.setScalar(N.scale); mesh.traverse((o) => { if (o.isMesh) o.material = new THREE.MeshBasicMaterial({ map: o.material.map, vertexColors: o.material.vertexColors, side: THREE.DoubleSide }); }); scene.add(mesh); }
  version = v; splat.visible = v === 'splat'; if (mesh) mesh.visible = v === 'mesh';
  $('ver').textContent = `Version: ${v === 'splat' ? 'splat (soft dots)' : 'mesh (solid model)'}`;
}

// ---- walking
const me = { x: N.start[0], z: N.start[1], yaw: N.startYaw, pitch: 0 };
const keys = new Set();
let walls = true, eye = floorY(me.x, me.z) + N.eye;
const place = () => { camera.position.set(me.x, eye, me.z); camera.rotation.set(me.pitch, me.yaw, 0); };
function walk(dt) {
  const f = (keys.has('KeyW') || keys.has('ArrowUp')) - (keys.has('KeyS') || keys.has('ArrowDown')), r = (keys.has('KeyD') || keys.has('ArrowRight')) - (keys.has('KeyA') || keys.has('ArrowLeft'));
  if (f || r) {
    const v = (keys.has('ShiftLeft') || keys.has('ShiftRight') ? N.run : N.walk) * dt / Math.hypot(f, r), s = Math.sin(me.yaw), c = Math.cos(me.yaw);
    const nx = me.x + (-s * f + c * r) * v, nz = me.z + (-c * f - s * r) * v;
    if (!walls || free(nx, nz)) { me.x = nx; me.z = nz; } else if (free(nx, me.z)) me.x = nx; else if (free(me.x, nz)) me.z = nz;   // slide along walls
  }
  eye += (floorY(me.x, me.z) + N.eye - eye) * Math.min(1, dt * 12);
  place();
}
addEventListener('keydown', (e) => { if (/^(Key[WASD]|Arrow|Shift)/.test(e.code)) { keys.add(e.code); if (e.code.startsWith('Arrow')) e.preventDefault(); } });
addEventListener('keyup', (e) => keys.delete(e.code));
addEventListener('blur', () => keys.clear());
const cv = renderer.domElement;
const turn = (dx, dy, k) => { me.yaw -= dx * k; me.pitch = Math.max(-1.45, Math.min(1.45, me.pitch - dy * k)); };
addEventListener('mousemove', (e) => { if (document.pointerLockElement === cv) turn(e.movementX, e.movementY, N.look); });
let drag = null;   // no mouse lock (touch, or the browser refused it): drag to look
cv.addEventListener('pointerdown', (e) => { drag = [e.clientX, e.clientY]; if (e.pointerType === 'mouse' && document.pointerLockElement !== cv) lock(); });
addEventListener('pointermove', (e) => { if (drag && document.pointerLockElement !== cv) { turn(e.clientX - drag[0], e.clientY - drag[1], N.look * 2); drag = [e.clientX, e.clientY]; } });
addEventListener('pointerup', () => { drag = null; });
function lock() { const p = cv.requestPointerLock?.(); p?.catch?.(() => {}); }
$('start').addEventListener('click', () => { if (splat.isInitialized) { $('start').classList.add('off'); lock(); } });
$('fig').onclick = () => { figure.visible = !figure.visible; $('fig').textContent = `Figure: ${figure.visible ? 'on' : 'off'}`; };
$('walls').onclick = () => { walls = !walls; $('walls').textContent = `Walls: ${walls ? 'on' : 'off'}`; };
$('ver').onclick = () => show(version === 'splat' ? 'mesh' : 'splat');
for (const b of document.querySelectorAll('#hud button')) b.addEventListener('click', () => b.blur());

// ---- frames and the live counter (average and the slowest frame of each second)
let last = performance.now(), n = 0, t0 = last, worst = 0;
function frame(t) {
  requestAnimationFrame(frame);
  const ms = t - last; last = t; n++; worst = Math.max(worst, ms);
  if (t - t0 >= 1000) { $('fps').innerHTML = `${Math.round(n * 1000 / (t - t0))} fps<small>slowest frame ${worst.toFixed(0)} ms</small>`; n = 0; t0 = t; worst = 0; }
  walk(Math.min(0.05, ms / 1000));
  renderer.render(scene, camera);
}
place();
window.__world = {
  state: () => ({ ready: !!splat.isInitialized, splats: splat.isInitialized ? splat.numSplats : 0, version, me: { ...me }, eye, free: free(me.x, me.z) }),
  show, figure, scene, splat,
  view(x, y, z, yaw, pitch) { camera.position.set(x, y, z); camera.rotation.set(pitch, yaw, 0); },
  render() { renderer.render(scene, camera); },
  press(code, sec) { keys.add(code); for (let t = 0; t < sec; t += 1 / 60) walk(1 / 60); keys.delete(code); },
};
if (N.mesh) { $('ver').hidden = false; show('splat'); }
if (TEST) $('start').classList.add('off'); else requestAnimationFrame(frame);
await splat.initialized;
$('title').textContent = 'Click to walk';
$('sub').textContent = 'WASD to move, mouse to look, Shift to run, Esc to let go of the mouse. The grey and blue figure is 1.75 m tall.';
