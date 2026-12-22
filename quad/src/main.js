import * as THREE from 'three';
import { Builder, rng } from './core.js';
import { makeSurfaceTextures } from './textures.js';
import { U, materials, makeSky, flameMesh } from './shade.js';
import { makeAtlas } from './heraldry.js';
import { makeStatues } from './statues.js';
import { makeTerrain, sdRim, LAKE_Y } from './terrain.js';
import { build } from './campus.js';
import { treeVariants, toGeo, fill, plant } from './flora.js';
import { bake } from './bake.js';
import { createBattle, GROUND } from './battle.js';
import { HU } from './heroes.js';
// Quad battle: the Pharos campus with the arena's 5-against-5 fight staged in front of the Great Hall.
const Q = new URLSearchParams(location.search), $ = id => document.getElementById(id), phone = Q.has('q') ? Q.get('q') === '1' : matchMedia('(pointer:coarse)').matches || Math.min(innerWidth, innerHeight) < 500, q = phone ? 1 : 2, test = Q.has('test');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const DAY = { sun: [2.75, 2.16, 1.45], sky: [.55, .68, .90], gnd: [.25, .235, .215], fog: [.33, .45, .62], fs: [.80, .62, .42], ex: .68 }, NIGHT = { sun: [.33, .47, .82], sky: [.105, .16, .32], gnd: [.065, .08, .125], fog: [.022, .042, .105], fs: [.055, .085, .17], ex: 1.2 };
const dDir = new THREE.Vector3(-.62, .64, .60).normalize(), nDir = new THREE.Vector3(.52, .66, .62).normalize();
const paveR = [[-23, 31, 23, 118], [-46, -40, 46, 34], [44, -38, 92, 20], [-92, -38, -44, 20], [-32, -124, 32, -38], [-77, -105, -38, -55], [38.4, -98, 86, -53.8], [-5, 112, 5, 200], [-136, 144, -124, 156]];
const paved = (x, z) => paveR.some(r => x > r[0] && x < r[2] && z > r[1] && z < r[3]);
const level = (x, z) => { let y = 1e9; const y0 = z > 96 ? 0 : z > 67 ? (z > 87 ? 0 : 4) - (z > 87 ? 0 : 0) : z > 40 ? (z > 58 ? 4 : 8) : 8; if (Math.abs(x) < 23 && z > 31 && z < 118) y = y0; else if (x > -47 && x < 47 && z > -40.5 && z < 34) y = 12; else if (Math.abs(x) > 43 && Math.abs(x) < 92 && z > -38 && z < 20) y = 12; else if (Math.abs(x) < 33 && z > -125 && z < -39) y = 12; else if (x > -79 && x <= -31 && z > -107 && z < -53) y = x > -39 ? 9.0 : 9; else if (x > 38.4 && x < 79 && z > -98 && z < -53.8) y = 17; else if (Math.abs(x) < 5 && z > 112) y = 0; if (Math.hypot(x + 130, z - 150) < 7.5) y = 47.1; return y; };
const dirt = (x, z) => { let d = 0; const ax = Math.abs(x); if (z > 112) d = Math.max(d, 1 - Math.max(0, ax - 4) / 4); if (z > 30 && z < 110) d = Math.max(d, 1 - Math.abs(ax - (24 + (110 - z) * .13)) / 3.2); if (z < 48 && z > 22 && ax > 34) d = Math.max(d, 1 - Math.abs(z - (40 - (ax - 34) * .28)) / 3); for (const [cx, cz] of [[24, 101], [30, 89], [30.5, 62], [38, 46]]) { const u = Math.abs(ax - cx + 3.5), v = Math.abs(z - cz); if (ax < cx) d = Math.max(d, 1 - Math.hypot(Math.max(0, u - 2), v) / 2.4); } if (z < -40 && z > -54) d = Math.max(d, ax > 31 ? .75 - Math.abs(z + 47) / 5 : 1); return Math.max(0, Math.min(1, d)); };

// ---- the battle camera: at rest, its drift, and the opening move from the gate
const CAM = { pos: new THREE.Vector3(0, 15.5, -18.3), at: new THREE.Vector3(0, 14.75, -31), fov: 50 };
const FLY = { secs: 7.5, pos: [[0, 1.9, 168], [0, 2.3, 126], [0, 2.6, 104], [0, 5.9, 80], [0, 9.6, 56], [0, 13.6, 40], [0, 14.6, 26], [0, 15.4, 4], CAM.pos.toArray()], at: [[0, 2.6, 120], [0, 3.2, 90], [0, 6, 60], [0, 9.5, 30], [0, 13.5, 0], [0, 14.6, -20], [0, 14.5, -40], [0, 13.8, -36], CAM.at.toArray()] };
const flyPos = new THREE.CatmullRomCurve3(FLY.pos.map(p => new THREE.Vector3(...p)), false, 'centripetal'), flyAt = new THREE.CatmullRomCurve3(FLY.at.map(p => new THREE.Vector3(...p)), false, 'centripetal');
const tick = () => new Promise(r => setTimeout(r, 0)), say = async (t, f) => { $('bar').style.width = f * 100 + '%'; $('what').textContent = t; await tick(); await new Promise(r => test ? r() : requestAnimationFrame(r)); };
let domeF, renderer, scene, cam, refCam, dyn = [], shadowScene, sh = [], shadowCam, night = 0, target = 0, T = 0, stats = {}, M, battle, fly = test || Q.has('skip') ? 1 : 0, flyT = 0, shake = 0, push = null, fxL = null;
async function start() {
  const cv = $('c'); renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: test }); renderer.autoClear = true; renderer.info.autoReset = false;
  const an = Math.min(phone ? 4 : 8, renderer.capabilities.getMaxAnisotropy()); const t0 = performance.now(), lap = k => { stats[k] = Math.round(performance.now() - t0); };
  await say('Cutting stone', .06); [U.texA.value, U.texB.value] = makeSurfaceTextures(renderer, phone ? 512 : 1024, an); lap('tex');
  await say('Weaving banners', .16); U.atlas.value = makeAtlas(); U.atlas.value.anisotropy = an; domeF = makeSky(renderer, phone ? 1024 : 2048, dDir, nDir); lap('atlas');
  await say('Carving champions', .26); const b = new Builder(48); b.geo = makeStatues(q > 1 ? 1 : 1.35); b.geoLo = makeStatues(q > 1 ? 1.8 : 2.4); lap('statues');
  await say('Raising the halls', .42); const F = { level, trees: [], lawns: [], beds: [], ring: [], ivy: [], canopy: [], water: [], jets: [], n: 0, sd: sdRim, paved }; build(b, F); lap('build');
  await say('Planting the gardens', .58); const I = plant(F, b, q); lap('plant'); M = materials(); scene = new THREE.Scene(); shadowScene = new THREE.Scene(); scene.matrixWorldAutoUpdate = shadowScene.matrixWorldAutoUpdate = false;
  const cells = [...b.cells.values()]; let tris = 0; await say('Lighting the torches', .70); bake(cells, b.lights); lap('bake');
  await say('Opening the gate', .84); const add = (g, m, dm, u = {}) => { const o = new THREE.Mesh(g, m); o.matrixAutoUpdate = false; Object.assign(o.userData, u); scene.add(o); if (dm) { const s = new THREE.Mesh(g, dm); s.matrixAutoUpdate = false; s.frustumCulled = false; shadowScene.add(s); } return o; };
  for (const c of cells) { if (!c.ni) continue; const g = new THREE.BufferGeometry(); fill(g, c); g.computeBoundingSphere(); tris += c.ni / 3; const o = add(g, c.kind === 's' ? M.solid : M.cut, c.kind === 's' ? M.dSolid : M.dCut, { detail: c.detail }); o.renderOrder = c.kind === 's' ? 0 : 3; if (c.detail) dyn.push(o); c.p = c.nr = c.uv = c.c = c.f = c.i = null; }
  for (const m of makeTerrain(M.terrain, M.dSolid, q, dirt, null, level)) { if (m.userData.depth) { const s = new THREE.Mesh(m.geometry, M.dSolid); s.matrixAutoUpdate = false; s.frustumCulled = false; shadowScene.add(s); } m.renderOrder = 2; scene.add(m); }
  const tv = treeVariants(q), r = rng(8); for (const k in I) { const vars = tv[k], small = ['tuft', 'wild', 'laven', 'lily', 'rose_l'].includes(k), cs = small ? 24 : k === 'fir' ? 160 : 60, B = new Map(); I[k].forEach((t, i) => { const v = i % vars.length, key = v + ':' + Math.floor(t[0] / cs) + ',' + Math.floor(t[2] / cs); (B.get(key) || B.set(key, []).get(key)).push(t); });
    const geos = vars.map(([s, c]) => [toGeo(s), toGeo(c)]); for (const [key, L] of B) { const ia = new Float32Array(L.length * 4), ib = new Float32Array(L.length * 4), c = new THREE.Vector3(); let R = 0; L.forEach((t, i) => { ia.set([t[0], t[1], t[2], t[3]], i * 4); ib.set([t[5], t[6], t[7], t[4]], i * 4); c.x += t[0] / L.length; c.y += t[1] / L.length; c.z += t[2] / L.length; }); L.forEach(t => { R = Math.max(R, Math.hypot(t[0] - c.x, t[1] - c.y, t[2] - c.z)); });
      geos[+key.split(':')[0]].forEach((g0, w) => { if (!g0) return; const g = new THREE.InstancedBufferGeometry(); for (const a in g0.attributes) g.setAttribute(a, g0.attributes[a]); g.setIndex(g0.index); g.setAttribute('ia', new THREE.InstancedBufferAttribute(ia, 4)); g.setAttribute('ib', new THREE.InstancedBufferAttribute(ib, 4)); g.instanceCount = L.length; g.boundingSphere = new THREE.Sphere(c.clone().setY(c.y + (small ? .3 : 4)), R + (small ? 1 : k === 'fir' ? 14 : 9)); const inC = L.some(t => Math.abs(t[0]) < 112 && t[2] > -136 && t[2] < 176); const o = add(g, w ? M.cutI : M.solidI, small || !inC ? null : w ? M.dCutI : M.dSolidI, { small }); o.renderOrder = 3; if (small) dyn.push(o); tris += g0.index.count / 3 * L.length; }); } }
  { const mk = (P, w, col) => { const n = P.length, p = new Float32Array(n * 3), N = new Int8Array(n * 4), C = new Uint8Array(n * 4), f = new Uint8Array(n * 4); P.forEach((v, i) => { p.set(v, i * 3); N[4 * i + 1] = 127; C.set(col, i * 4); f[4 * i + 3] = w; }); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 4, true)); g.setAttribute('color', new THREE.BufferAttribute(C, 4, true)); g.setAttribute('flags', new THREE.BufferAttribute(f, 4)); const I = []; for (let i = 1; i < n - 1; i++) I.push(0, i, i + 1); if (w) { I.length = 0; for (let i = 1; i < n; i++) I.push(0, i, i % (n - 1) + 1); } g.setIndex(I); const o = new THREE.Mesh(g, M.water); o.matrixAutoUpdate = false; o.renderOrder = 4; scene.add(o); }; for (const w of F.water) mk([[...w.at], ...w.pts.map(([x, z]) => [w.at[0] + x, w.at[1], w.at[2] + z])], 1, [70, 110, 120, 255]); mk([[-2600, LAKE_Y, 2600], [2600, LAKE_Y, 2600], [2600, LAKE_Y, -2600], [-2600, LAKE_Y, -2600]], 0, [60, 100, 120, 255]); }
  scene.add(flameMesh(b.flames)); scene.add(domeF); Object.assign(stats, { tris: Math.round(tris), cells: cells.length, lights: b.lights.length, flames: b.flames.length }); b.cells.clear();

  cam = new THREE.PerspectiveCamera(CAM.fov, 1, .16, 4200); refCam = cam.clone(); const sz = phone ? 2048 : 4096;
  for (let i = 0; i < 2; i++) { const dt = new THREE.DepthTexture(sz, sz, THREE.UnsignedIntType); dt.compareFunction = THREE.LessEqualCompare; dt.minFilter = dt.magFilter = THREE.LinearFilter; sh.push({ rt: new THREE.WebGLRenderTarget(sz, sz, { depthTexture: dt }), m: new THREE.Matrix4() }); }
  U.shPx.value = 1 / sz; shadowCam = new THREE.Camera(); shadows(dDir, sh[0]); shadows(nDir, sh[1]);
  await say('Calling the champions', .92); { const C = new THREE.Vector3(0, GROUND + 1, -30.8), F = b.flames.map(f => [f, C.distanceTo(new THREE.Vector3(f[0], f[1], f[2]))]).filter(([f, d]) => d < 16 && f[1] < GROUND + 4).sort((x, y) => x[1] - y[1]).slice(0, 4); F.forEach(([f], i) => HU.fires.value[i].set(f[0], f[1] + .5, f[2], 1.6 * Math.max(.6, f[3]))); stats.fires = F.map(([f]) => f.slice(0, 4).map(v => +v.toFixed(1))); }
  battle = createBattle({ scene, view: { toStage, push: pushIn, burst } }); await battle.load();
  size(); addEventListener('resize', size); setLight(Q.get('night') === '1' ? 1 : 0); target = night; controls(); lap('ready');
  frame(0); await say('', 1); document.body.classList.add('on'); if (fly >= 1) landed(); stats.load = Math.round(performance.now() - t0); console.log('QUAD ' + JSON.stringify(stats)); window.__quad.ready = true; if (!test) { last = performance.now(); requestAnimationFrame(loop); }
}
function shadows(dir, s) { // fit the light box to the campus and draw it once per light (day and night are both drawn at load: no stall when switching)
  const z = dir.clone(), x = new THREE.Vector3(0, 1, 0).cross(z).normalize(), y = z.clone().cross(x), lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (const X of [-104, 104]) for (const Y of [-14, 60]) for (const Z of [-130, 174]) [x, y, z].forEach((a, i) => { const v = a.x * X + a.y * Y + a.z * Z; lo[i] = Math.min(lo[i], v); hi[i] = Math.max(hi[i], v); }); hi[2] += 60; const k = [0, 1, 2].map(i => 2 / (hi[i] - lo[i])), c = [0, 1, 2].map(i => (lo[i] + hi[i]) / 2);
  s.m.set(x.x * k[0], x.y * k[0], x.z * k[0], -c[0] * k[0], y.x * k[1], y.y * k[1], y.z * k[1], -c[1] * k[1], -z.x * k[2], -z.y * k[2], -z.z * k[2], c[2] * k[2], 0, 0, 0, 1); U.shadowMat.value.copy(s.m); renderer.setRenderTarget(s.rt); renderer.clear(); renderer.render(shadowScene, shadowCam); renderer.setRenderTarget(null);
}
let half = -1; function setLight(n) { night = n; const h = n > .5 ? 1 : 0; if (h !== half) { half = h; U.sunDir.value.copy(h ? nDir : dDir); U.shadowMap.value = sh[h].rt.depthTexture; U.shadowMat.value.copy(sh[h].m); } const mix = (a, b) => a.map((v, i) => v + (b[i] - v) * n), dip = Math.min(1, Math.abs(n - .5) * 2.4), A = h ? NIGHT : DAY; U.sunCol.value.set(...A.sun).multiplyScalar(dip); U.skyCol.value.set(...mix(DAY.sky, NIGHT.sky)); U.gndCol.value.set(...mix(DAY.gnd, NIGHT.gnd)); U.fogCol.value.set(...mix(DAY.fog, NIGHT.fog)); U.fogSun.value.set(...mix(DAY.fs, NIGHT.fs)); U.expo.value = DAY.ex + (NIGHT.ex - DAY.ex) * n; U.night.value = n; $('dn').setAttribute('aria-pressed', target ? 'true' : 'false'); $('dnl').textContent = target ? 'Night' : 'Day'; }
// stage: the arena's 1440x900 interface, scaled to fit the window; the 3D view fills the whole window around it
let dpr = 1, scaleQ = 1, st = { s: 1, x: 0, y: 0 };
function size() { const w = innerWidth, h = innerHeight; dpr = Math.min(devicePixelRatio || 1, phone ? 1.5 : 1.75) * scaleQ; renderer.setPixelRatio(test ? +(Q.get('dpr') || 1) : dpr); renderer.setSize(w, h, false);
  const s = Math.min(w / 1440, h / 900); st = { s, x: (w - 1440 * s) / 2, y: (h - 900 * s) / 2 }; $('stage').style.transform = `translate(${st.x}px,${st.y}px) scale(${s})`;
  for (const c of [cam, refCam]) { c.aspect = w / h; c.fov = 2 * Math.atan(Math.tan(CAM.fov * Math.PI / 360) * h / (900 * s)) * 180 / Math.PI; c.updateProjectionMatrix(); }
  refCam.position.copy(CAM.pos); refCam.lookAt(CAM.at); refCam.updateMatrixWorld(); if (battle) battle.measure(); }
const pv = new THREE.Vector3();
function toStage(p, c = refCam) { pv.copy(p).project(c); return [((pv.x + 1) / 2 * innerWidth - st.x) / st.s, ((1 - pv.y) / 2 * innerHeight - st.y) / st.s]; }
function pushIn(p, k) { if (reduce) return; push = { p: p.clone().setY(GROUND + 1.1), k: Math.max(k, push ? push.k * (1 - push.t) : 0), t: 0 }; }
function burst(p, col, k) { fxL = { p: p.clone().setY(GROUND + 1.2), c: new THREE.Color(col), k, t: 0 }; }
function controls() { addEventListener('keydown', e => { if (e.ctrlKey || e.metaKey || e.altKey) return; if (e.code === 'KeyN') toggle(); if (fly < 1 && (e.code === 'Space' || e.code === 'Enter' || e.code === 'Escape')) fly = 1; }); $('dn').addEventListener('click', () => { toggle(); $('dn').blur(); }); $('c').addEventListener('pointerdown', () => { if (fly < 1) fly = 1; }); }
function toggle() { target = target ? 0 : 1; if (test) setLight(target); }
let landedOnce = false; function landed() { if (landedOnce) return; landedOnce = true; document.body.classList.add('ui'); battle.opening(); }
const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2, at = new THREE.Vector3(), A0 = new THREE.Vector3(-4, GROUND + 1, -30.8), B0 = new THREE.Vector3(4, GROUND + 1, -30.8);
function placeCamera(dt) {
  if (fly < 1) { flyT += dt; fly = Math.min(1, flyT / FLY.secs); }
  if (fly < 1) { const e = ease(fly); flyPos.getPointAt(e, cam.position); flyAt.getPointAt(Math.min(1, e * 1.04), at); cam.lookAt(at); return; }
  landed();
  const d = reduce ? 0 : 1; cam.position.copy(CAM.pos).add(pv.set(Math.sin(T * .21) * .42 * d, Math.sin(T * .17 + 1) * .12 * d, Math.sin(T * .13 + 2) * .3 * d)); at.copy(CAM.at).add(pv.set(Math.sin(T * .15 + .5) * .16 * d, Math.sin(T * .11) * .05 * d, 0));
  if (push) { push.t += dt / 1.05; const p = push.t < .14 ? 1 - Math.pow(1 - push.t / .14, 3) : 1 - ease(Math.min(1, (push.t - .14) / .86)); const k = push.k * p; cam.position.lerp(push.p, .085 * k); at.lerp(push.p, .22 * k); if (push.t >= 1) push = null; }
  if (shake) { const j = shake * .0022; at.x += (Math.random() - .5) * 2 * j; at.y += (Math.random() - .5) * 2 * j; }
  cam.lookAt(at);
}
function overlay() { // the effects layer follows the real camera: a 2D fit through two points on the battle line
  const a = toStage(A0), b = toStage(B0); cam.updateMatrixWorld(); const a2 = toStage(A0, cam), b2 = toStage(B0, cam);
  const dx = b[0] - a[0], dy = b[1] - a[1], ex = b2[0] - a2[0], ey = b2[1] - a2[1], l = dx * dx + dy * dy, cr = (ex * dx + ey * dy) / l, ci = (ey * dx - ex * dy) / l;
  const tx = a2[0] - (cr * a[0] - ci * a[1]), ty = a2[1] - (ci * a[0] + cr * a[1]); const m = `matrix(${cr.toFixed(5)},${ci.toFixed(5)},${(-ci).toFixed(5)},${cr.toFixed(5)},${tx.toFixed(2)},${ty.toFixed(2)})`; if (m !== overlay.m) { $('fxw').style.transform = m; overlay.m = m; }
}
function frame(dt, draw = true) {
  T += dt; U.time.value = T; U.flick.value = reduce ? 1 : 1 + (.05 * Math.sin(T * 11.3) + .035 * Math.sin(T * 23.1 + 1.3) + .02 * Math.sin(T * 41.7)) * night;
  placeCamera(dt); cam.updateMatrixWorld();
  shake = battle.tick(dt, cam.position);
  if (fxL) { fxL.t += dt; const k = fxL.k * 9 * Math.exp(-fxL.t * 7) * (1 + night * 1.4); U.fxP.value.copy(fxL.p); U.fxC.value.set(fxL.c.r * k, fxL.c.g * k, fxL.c.b * k); if (fxL.t > 1) { fxL = null; U.fxC.value.set(0, 0, 0); } }
  overlay();
  const dd = phone ? 62 : 120, ds = phone ? 26 : 46; for (const o of dyn) { const b = o.geometry.boundingSphere; o.visible = b.center.distanceTo(cam.position) - b.radius < (o.userData.small ? ds : dd); }
  if (draw) { renderer.info.reset(); renderer.render(scene, cam); }
}
let last = 0, acc = 0, cnt = 0, warm = 0; function loop(t) { const dt = Math.min(.05, (t - last) / 1000), raw = t - last; last = t; if (night !== target) { const d = Math.sign(target - night) * dt / 1.3; setLight(Math.max(0, Math.min(1, night + d))); } frame(dt); if (document.visibilityState === 'visible' && raw < 250) { acc += raw; cnt++; if (cnt === 50) { const ms = acc / cnt; stats.ms = ms; acc = cnt = 0; if (Q.has('debug')) $('fps').textContent = (1000 / ms).toFixed(0) + ' fps · ' + Math.round(scaleQ * 100) + '% res'; if (++warm > 1) { if (ms > (phone ? 27 : 21) && scaleQ > .5) { scaleQ = Math.max(.5, scaleQ * .86); size(); } else if (ms < 17.3 && scaleQ < 1 && warm > 12) { scaleQ = Math.min(1, scaleQ * 1.06); warm = 2; size(); } } } } requestAnimationFrame(loop); }
window.__quad = { ready: false, step: async (s, n = 1) => { for (let i = 0; i < n; i++) { frame(s / n, i === n - 1); await new Promise(r => setTimeout(r, 0)); } }, frame: (dt = 0) => frame(dt), night: n => { target = n; setLight(n); }, fly: t => { fly = 0; flyT = t * FLY.secs; landedOnce = true; document.body.classList.remove('ui'); }, land: () => { fly = 1; document.body.classList.add('ui'); }, state: () => ({ ...battle.state(), fly, stats: { ...stats, calls: renderer.info.render.calls, tris: renderer.info.render.triangles } }) };
if (Q.has('debug')) { const d = document.createElement('div'); d.id = 'fps'; d.style.cssText = 'position:fixed;left:8px;bottom:8px;z-index:30;padding:4px 8px;background:#000a;color:#0f0;font:600 14px monospace'; document.body.appendChild(d); }
start().catch(e => { console.error(e); $('what').textContent = 'This browser could not start 3D (WebGL 2 is needed). ' + e.message; });
