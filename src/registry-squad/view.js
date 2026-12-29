// The picture of the night: camera, board marks, people, and what every blow and gift looks like. It knows nothing of the rules; main.js tells it.
import * as T from 'three';
import { W, H, tile, floor } from './map.js';
import { buildScene, TILE } from './scene.js';
import { Post } from './post.js';
import { Sparks, Ribbon, Shapes } from './fx.js';
import { Person, load } from './people.js';
import { track } from './figure/actor.js';
import * as C from './figure/clips.js';
import { NOISE } from './glsl.js';
const v = (...a) => new T.Vector3(...a), cl = (x, a, b) => Math.max(a, Math.min(b, x)), wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a)), R1 = () => Math.random() * 2 - 1, tallC = (c) => c === '#' || c === 'V' || c === 'w';
export const HUE = { sight: [0.30, 0.95, 1.0], guile: [0.72, 0.42, 1.0], force: [1.0, 0.42, 0.18], blood: [1.0, 0.22, 0.14], gold: [1, 0.80, 0.45] };
export function createView(canvas, { low = false, still = false } = {}) {
  const R = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; R.toneMapping = T.NoToneMapping; R.outputColorSpace = T.LinearSRGBColorSpace; R.info.autoReset = false;
  const post = new Post(R, { low }), scene = buildScene(R, { low }), { S, uni, X, Z, fade, ft } = scene, cam = new T.PerspectiveCamera(32, 1.6, 0.3, 220), P = new Map(); let t = 0, vw = 1, vh = 1, dpr = 1;
  const sparks = new Sparks(S, low ? 500 : 1100), shapes = new Shapes(S);
  // ---- marks on the ground. One cell per tile, four numbers: reach (0 none, .5 half the line, 1 full), watched, aim, special
  const cells = new Uint8Array(W * H * 4), ct = new T.DataTexture(cells, W, H); ct.minFilter = ct.magFilter = T.NearestFilter; ct.needsUpdate = true;
  const marks = new T.Mesh(new T.PlaneGeometry(W * TILE, H * TILE).rotateX(-Math.PI / 2), new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { ct: { value: ct }, t: { value: 0 }, hov: { value: new T.Vector4(-1, -1, 0, 0) }, k: { value: 1 } }, vertexShader: 'varying vec2 u;void main(){u=vec2(uv.x,1.-uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: NOISE + `varying vec2 u;uniform sampler2D ct;uniform float t,k;uniform vec4 hov;const vec2 N=vec2(${W}.,${H}.);vec4 C(vec2 c){return texture2D(ct,(c+.5)/N);}
float edge(vec2 f,vec4 s){return max(max(s.x*smoothstep(.40,.47,f.x),s.y*smoothstep(.40,.47,-f.x)),max(s.z*smoothstep(.40,.47,f.y),s.w*smoothstep(.40,.47,-f.y)));}
vec4 nb(vec2 c,int ch,float lo){vec4 r=vec4(C(c+vec2(1,0))[ch],C(c-vec2(1,0))[ch],C(c+vec2(0,1))[ch],C(c-vec2(0,1))[ch]);return 1.-step(lo,r);}
void main(){vec2 p=u*N,c=floor(p),f=p-c-.5;vec4 q=C(c);vec3 col=vec3(0.);float a=0.;float box=max(abs(f.x),abs(f.y)),in0=smoothstep(.47,.44,box);
if(q.x>.05){vec3 b=q.x>.7?vec3(.30,.78,1.):vec3(.20,.42,.80);float e=edge(f,nb(c,0,.05)),e2=q.x>.7?edge(f,nb(c,0,.7)):0.;a=.085*in0+.75*e+.28*e2;col=b*(.7+e);}
if(q.y>.05){float st=smoothstep(.36,.46,abs(fract((p.x+p.y)*2.)-.5));float e=edge(f,nb(c,1,.05));float w=.20*st+.05+.65*e;col=mix(col,vec3(1.,.62,.12),w/(w+a+.001));a=max(a,w);}
if(q.z>.05){vec3 b=q.z>.7?vec3(1.,.16,.10):vec3(.62,.50,1.);float pu=.75+.25*sin(t*5.);float e=edge(f,nb(c,2,.05));float w=(.26+.7*e)*pu;col=mix(col,b*1.4,w/(w+a*.4+.001));a=max(a,w);}
if(q.w>.05){float d=length(f);vec3 b=q.w>.7?vec3(1.,.82,.42):vec3(1.,.55,.30);float w=q.w>.7?(.35+.35*sin(t*3.))*smoothstep(.5,.36,box)*smoothstep(.22,.42,box)+.12*in0:smoothstep(.10,.06,d);col=mix(col,b,w/(w+a*.5+.001));a=max(a,w);}
if(hov.z>0.&&c==hov.xy){float w=smoothstep(.49,.46,box)*smoothstep(.36,.43,box);vec3 b=hov.z>2.5?vec3(1.,.3,.2):hov.z>1.5?vec3(1.,.68,.2):vec3(.9,1.,1.);col=mix(col,b*1.5,w);a=max(a,w);}
if(a<.01)discard;gl_FragColor=vec4(col*1.25,a*k);}` })); marks.position.y = 0.035; marks.renderOrder = 2; S.add(marks);
  const pathG = new T.InstancedMesh(new T.CircleGeometry(0.10, 14).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: new T.Color(1.4, 1.6, 1.6), transparent: true, opacity: 0.9, depthWrite: false }), 40); pathG.count = 0; pathG.frustumCulled = false; pathG.renderOrder = 3; S.add(pathG);
  const ringG = new T.RingGeometry(0.50, 0.58, 40).rotateX(-Math.PI / 2), discG = new T.CircleGeometry(0.58, 32).rotateX(-Math.PI / 2), wedge = new T.RingGeometry(0.62, 0.80, 12, 1, -0.42, 0.84).rotateX(-Math.PI / 2).rotateY(Math.PI / 2), mat = (c, o = 1) => new T.MeshBasicMaterial({ color: new T.Color(...c), transparent: true, opacity: o, depthWrite: false });
  // ---- people
  const yawOf = (fx, fy) => Math.atan2(fx, fy);
  function add(u) {
    const p = new Person(scene, u.kind, u.like ?? u.kind); p.uid = u.uid; const c = u.side === 'us' ? (u.kind === 'reyes' ? [1.2, 0.95, 0.5] : [0.35, 0.95, 1.25]) : [1.3, 0.30, 0.16]; p.ring = new T.Mesh(ringG, mat(c, 0.75)); p.disc = new T.Mesh(discG, mat(c, 0.10)); p.face = new T.Mesh(wedge, mat(c, 0.85)); for (const o of [p.ring, p.disc, p.face]) { o.renderOrder = 3; S.add(o); } p.act.place(X(u.x), Z(u.y), yawOf(u.fx, u.fy)); S.add(p.group); P.set(u.uid, p); return p;
  }
  const body = (uid) => P.get(uid); const drop = (p) => { for (const o of [p.group, p.ring, p.disc, p.face]) S.remove(o); P.delete(p.uid); };
  // ---- camera
  const goal = { yaw: 0.62, pitch: 0.86, dist: 25, x: X(3), z: Z(9) }, now = { ...goal, y: 0 }, close = { on: 0, yaw: 0, pitch: 0.3, dist: 6, x: 0, y: 1.1, z: 0, fov: 32 }; let shake = 0, kick = 0, hot = null;
  const cs = { k: 0 }; let slow = 1, slowT = 0, stop = 0;
  const clearAt = (x, z) => { const i = Math.round(x / TILE + (W - 1) / 2), j = Math.round(z / TILE + (H - 1) / 2); return !tallC(tile(i, j)); };
  function closeUp(a, b, o = {}) { // a camera beside the two of them, from the side with the most air in front of it
    const A = body(a), B = body(b) ?? A, p = A.act.root, q = B.act.root, mx = (p[0] + q[0]) / 2, mz = (p[1] + q[1]) / 2, L = Math.hypot(p[0] - q[0], p[1] - q[1]), d = cl((o.dist ?? 4.6) + L * 0.95, 4.2, 15), line = Math.atan2(q[0] - p[0], q[1] - p[1]); let best = null;
    for (let i = 0; i < 32; i++) { const y = (i / 32) * Math.PI * 2, off = Math.abs(Math.sin(y - line)), beh = Math.cos(y - line); let s = L > 1 ? -Math.abs(off - 0.72) * 3 - (beh > 0 ? 0.6 : 0) : 0; if (L < 1) s = Math.cos(y - A.act.root[2]) * 1.2 - Math.abs(Math.sin(y - A.act.root[2]) - 0.4); for (let k = 1; k <= 8; k++) if (!clearAt(mx + Math.sin(y) * d * 0.9 * (k / 8), mz + Math.cos(y) * d * 0.9 * (k / 8))) s -= 0.8; s -= Math.abs(wrap(y - now.yaw)) * 0.12; for (const o of P.values()) if (o !== A && o !== B && o.group.visible) { const ex = o.act.root[0] - mx, ez = o.act.root[1] - mz, al = ex * Math.sin(y) + ez * Math.cos(y), ac = Math.abs(ex * Math.cos(y) - ez * Math.sin(y)); if (al > 0.3 && al < d * 1.1 && ac < 0.5 + L * 0.35) s -= 1.6; } if (!best || s > best.s) best = { s, y }; }
    Object.assign(close, { on: 1, yaw: best.y, pitch: o.pitch ?? 0.26, dist: d, x: mx, z: mz, y: o.y ?? 1.35 }); if (cs.k < 0.02) cs.cut = true;
  }
  const wide = () => { close.on = 0; };
  function look(x, y, dist) { goal.x = X(x); goal.z = Z(y); if (dist) goal.dist = dist; }
  function camera(dt) {
    goal.dist = cl(goal.dist, 9, 46); goal.pitch = cl(goal.pitch, 0.42, 1.35); goal.x = cl(goal.x, X(-2), X(W + 1)); goal.z = cl(goal.z, Z(-2), Z(H + 1)); const e = 1 - Math.exp(-dt * 5.5); now.yaw += wrap(goal.yaw - now.yaw) * e; for (const k of ['pitch', 'dist', 'x', 'z']) now[k] += (goal[k] - now[k]) * e;
    if (cs.cut) { cs.k = 1; cs.cut = false; } else cs.k += ((close.on ? 1 : 0) - cs.k) * (1 - Math.exp(-dt * (close.on ? 9 : 5))); const k = cs.k < 0.003 ? 0 : cs.k * cs.k * (3 - 2 * cs.k); shake = Math.max(0, shake - dt * 3.2); kick = Math.max(0, kick - dt * 5);
    const m = (a, b) => a + (b - a) * k, yaw = now.yaw + wrap(close.yaw - now.yaw) * k, pit = m(now.pitch, close.pitch), d = m(now.dist, close.dist) * (1 - 0.06 * kick), fx = m(now.x, close.x), fy = m(0.6, close.y), fz = m(now.z, close.z), cp = Math.cos(pit); cam.position.set(fx + Math.sin(yaw) * cp * d, fy + Math.sin(pit) * d, fz + Math.cos(yaw) * cp * d); if (cam.position.y < 0.5) cam.position.y = 0.5; const s = still ? 0 : shake * shake * 0.22; cam.lookAt(fx + R1() * s, fy + R1() * s, fz + R1() * s); cam.updateMatrixWorld();
    uni.uSeg.value.set(cam.position.x, cam.position.z, fx, fz); uni.uCut.value = k; post.fin.uniforms.close.value = k * 0.55; post.fin.uniforms.focus.value = d; uni.uFogK.value = m(1, 0.7);
  }
  // walls that stand between the camera and anything that matters go down to knee height
  const want = new Float32Array(W * H), have = new Float32Array(W * H); let fadeKey = '';
  function walls(dt) {
    const dx = Math.sin(now.yaw), dz = Math.cos(now.yaw), fx = now.x / TILE + (W - 1) / 2, fy = now.z / TILE + (H - 1) / 2, n = cl(2.7 / Math.tan(now.pitch) / TILE + 0.5, 1, 4), key = [Math.round(now.yaw * 20), Math.round(fx * 2), Math.round(fy * 2), n.toFixed(1)].join();
    if (key !== fadeKey) { fadeKey = key; want.fill(0); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { if (!tallC(tile(x, y)) || Math.hypot(x - fx, y - fy) > 13) continue; for (let s = 0.6; s <= n; s += 0.4) { for (const o of [0, -0.4, 0.4]) { const c = tile(Math.round(x - dx * s + dz * o), Math.round(y - dz * s - dx * o)); if (floor(c) || c === 'o' || c === 'c' || c === '+') { want[y * W + x] = tile(x, y) === 'V' ? 0.65 : 1; break; } } } } }
    let ch = false; for (let i = 0; i < want.length; i++) if (have[i] !== want[i]) { have[i] += cl(want[i] - have[i], -dt * 3.5, dt * 3.5); fade[i * 4] = Math.round(have[i] * 255); ch = true; } if (ch) ft.needsUpdate = true;
  }
  const lampOf = v(); function flashAt(p, c, k = 40, d = 9) { scene.flash.position.copy(p); scene.flash.color.setRGB(...c); scene.flash.intensity = k; scene.flash.distance = d; }
  // ---- what blows look like
  const hit = (p, dir, c, big = 1) => { shapes.burst(p, dir, c, 0.55 * big, 0.2, 1.3 * big); for (let i = 0; i < 16 * big; i++) sparks.emit({ p: p.clone(), v: dir.clone().multiplyScalar(2 + Math.random() * 6).add(v(R1() * 2.4, Math.random() * 3, R1() * 2.4)), g: -9, l: 0.25 + Math.random() * 0.4, c: Math.random() < 0.4 ? [1, 0.95, 0.85] : c, s: 0.022, d: 1.2 }); shake = Math.min(1, shake + 0.35 * big); kick = 1; stop = still ? 0 : 0.05 + 0.03 * big; };
  const puff = (p, n = 8, c = [0.10, 0.12, 0.16]) => { for (let i = 0; i < n; i++) sparks.emit({ p: p.clone().add(v(R1() * 0.3, R1() * 0.3, R1() * 0.3)), v: v(R1() * 0.7, 0.3 + Math.random() * 0.8, R1() * 0.7), g: 0.2, l: 0.6 + Math.random() * 0.6, c, s: 0.24, k: 0.45, d: 1.4 }); };
  function shotFx(a, b, miss, c = [1, 0.82, 0.5], big = 1) { const A = body(a), B = body(b), m = A.act.point('muzzle'), q = B.act.point('chest'); if (miss) q.add(v(R1() * 0.9, 0.35 + Math.random() * 0.5, R1() * 0.9)).lerp(m, -0.25); shapes.beam(m, q, c, 0.55 * big); shapes.star(m, c, 0.55 * big, 0.10); flashAt(m, c, 30 * big, 8); const d = q.clone().sub(m).normalize(); for (let i = 0; i < 7; i++) sparks.emit({ p: m.clone(), v: d.clone().multiplyScalar(4 + Math.random() * 6).add(v(R1(), R1(), R1())), g: -4, l: 0.12 + Math.random() * 0.15, c, s: 0.016, d: 3 }); if (!miss) hit(q, d, HUE.blood, big); else for (let i = 0; i < 6; i++) sparks.emit({ p: q.clone(), v: v(R1() * 3, Math.random() * 3, R1() * 3), g: -9, l: 0.3, c: [1, 0.85, 0.6], s: 0.018 }); }
  function giftFx(uid, nature) { const p = body(uid).act.root, c = HUE[nature], q = v(p[0], 0.05, p[1]); shapes.ring(q, c, 1.9, 0.7, true); shapes.ring(v(p[0], 1.2, p[1]), c, 1.1, 0.5, false, v(Math.sin(cam.rotation.y), 0, 1)); shapes.pillar(p[0], p[1], c, 0.55, 6, 0.9, true); body(uid).flash(c, 1); flashAt(v(p[0], 1.4, p[1]), c, 26, 9); for (let i = 0; i < 26; i++) { const a = Math.random() * 6.28; sparks.emit({ p: v(p[0] + Math.cos(a) * 0.6, 0.1 + Math.random() * 0.5, p[1] + Math.sin(a) * 0.6), v: v(R1() * 0.3, 1.2 + Math.random() * 2.2, R1() * 0.3), g: 0.4, l: 0.6 + Math.random() * 0.6, c, s: 0.020, d: 0.6 }); } }
  const streaks = (() => { const n = 64, d = new Uint8Array(n * n * 4), h = (x, y) => { const q = Math.sin(((x + 64) % 64 | 0) * 12.99 + ((y + 64) % 64 | 0) * 78.23) * 43758.5; return q - Math.floor(q); }, sm = (x, y, a, b) => { const X0 = Math.floor(x / a), Y0 = Math.floor(y / b), u = x / a - X0, w = y / b - Y0, m = 64 / a, k = 64 / b, g = (i, j) => h(i % m, (j % k) + a); return (g(X0, Y0) * (1 - u) + g(X0 + 1, Y0) * u) * (1 - w) + (g(X0, Y0 + 1) * (1 - u) + g(X0 + 1, Y0 + 1) * u) * w; }; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) d.set([255 * Math.min(1, 0.12 + sm(x, y, 16, 2)), 255 * sm(x, y, 8, 4), 255 * sm(x, y, 32, 2), 255], (y * n + x) * 4); const t = new T.DataTexture(d, n, n); t.wrapS = t.wrapT = T.RepeatWrapping; t.minFilter = t.magFilter = T.LinearFilter; t.needsUpdate = true; return t; })();
  const ribbons = new Map(); function ribbon(p, c, c2) { let r = ribbons.get(p.uid); if (!r) { r = new Ribbon(S, { cells: streaks }, c, c2); ribbons.set(p.uid, r); } r.on = 0.55; p.trail = 0.62; return r; }
  // ---- everything on screen, one step on
  let intent = null; const ring3 = new T.Mesh(new T.RingGeometry(0.975, 1, 96).rotateX(-Math.PI / 2), mat([0.4, 1.1, 1.3], 0.8)); ring3.visible = false; ring3.renderOrder = 3; S.add(ring3);
  function step(dt0) {
    let dt = dt0; if (stop > 0) { stop -= dt0; dt *= 0.06; } if (slowT > 0) { slowT -= dt0; dt *= slow; } t += dt; for (const p of [...P.values()]) { p.step(dt); if (!p.group.visible) { drop(p); continue; } const [x, z, y] = p.act.root; p.ring.position.set(x, 0.045, z); p.disc.position.set(x, 0.04, z); p.face.position.set(x, 0.045, z); p.face.rotation.y = y - Math.PI / 2 + Math.PI / 2; const h = p.uid === hot; p.disc.material.opacity = h ? 0.24 + 0.08 * Math.sin(t * 4) : 0.09; p.ring.material.opacity = (h ? 1 : 0.62) * (1 - p.gone); p.face.material.opacity = 0.8 * (1 - p.gone);
      const r = ribbons.get(p.uid); if (r && p.drawn) { p.clipT = (p.clipT ?? 9) + dt; if (p.sweep && p.clipT > p.sweep[0] && p.clipT < p.sweep[1]) { r.on = 0.2; const a = p.act.J ? p.act.point('tip') : null; if (a) { const b = p.act.point('mid'), m = p.fig.bones.sword.matrixWorld; a.set(0, p.bladeLen, 0).applyMatrix4(m); b.set(0, p.bladeLen * 0.35, 0).applyMatrix4(m); if (a.lengthSq() > 0.01) { const l = r.h[0], c = v(p.act.root[0], 0, p.act.root[1]); if (l && l[4] < 0.1 && a.distanceTo(l[0]) > 0.12) { const n = Math.min(10, Math.ceil(a.distanceTo(l[0]) / 0.09)), A0 = l[0].clone().sub(c), B0 = l[1].clone().sub(c), A1 = a.clone().sub(c), B1 = b.clone().sub(c), arc = (p0, p1, k) => { const q = p0.clone().lerp(p1, k), h0 = Math.hypot(p0.x, p0.z), h1 = Math.hypot(p1.x, p1.z), h = Math.hypot(q.x, q.z) || 1, w = (h0 + (h1 - h0) * k) / h, m = Math.min(w, 1.6); q.x *= m; q.z *= m; return q.add(c); }; for (let i = 1; i < n; i++) r.push(arc(A0, A1, i / n), arc(B0, B1, i / n), dt / n); } r.push(a.clone(), b.clone(), l ? dt / Math.max(1, Math.ceil(a.distanceTo(l[0]) / 0.09)) : dt); } } } r.draw(dt); } }
    scene.tick(t); marks.material.uniforms.t.value = t; sparks.step(dt); shapes.step(dt, t, cam); scene.flash.intensity *= Math.exp(-dt * 16); post.fin.uniforms.time.value = still ? 0 : t; post.fin.uniforms.flash.value *= Math.exp(-dt * 7); camera(dt0); walls(dt0); if (ring3.visible) ring3.material.opacity = 0.5 + 0.3 * Math.sin(t * 4);
  }
  const ray = new T.Raycaster(), pl = new T.Plane(v(0, 1, 0), 0);
  const api = {
    cam, goal, now, scene, S, P, body, load, X, Z, HUE, closeUp, wide, look, tileOf: (u) => { const r = body(u).act.root; return { x: r[0] / TILE + (W - 1) / 2, y: r[1] / TILE + (H - 1) / 2 }; }, giftFx, hit, puff, shapes, sparks, C,
    get t() { return t; }, get closeK() { return cs.k; },
    size(w, h, d) { vw = w; vh = h; dpr = d; R.setPixelRatio(1); R.setSize(w * d, h * d, false); post.size(w * d, h * d); cam.aspect = w / h; cam.updateProjectionMatrix(); },
    step, draw() { R.info.reset(); post.render(S, cam); }, info: R.info,
    sync(units) { for (const u of units) { if (u.down || u.gone || u.home || (u.hp <= 0 && !u.waits)) { const p = P.get(u.uid); if (p && !p.going) drop(p); continue; } const p = P.get(u.uid) ?? add(u); if (p.act.busy) continue; const [x, z] = p.act.root; if (Math.abs(x - X(u.x)) > 0.02 || Math.abs(z - Z(u.y)) > 0.02) p.act.place(X(u.x), Z(u.y), yawOf(u.fx, u.fy)); } }, add,
    hot(uid) { hot = uid; },
    // marks: fn(x, y) → [reach, watched, aim, special], each 0 to 1
    paint(fn) { for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const q = fn?.(x, y); for (let i = 0; i < 4; i++) cells[(y * W + x) * 4 + i] = q ? Math.round((q[i] ?? 0) * 255) : 0; } ct.needsUpdate = true; },
    hover(x, y, k = 1) { marks.material.uniforms.hov.value.set(x ?? -1, y ?? -1, x == null ? 0 : k, 0); },
    path(l) { const m = new T.Matrix4(); let n = 0; if (l) for (let i = 1; i < l.length && n < 39; i++) { const a = l[i - 1], b = l[i]; m.makeTranslation((X(a[0]) + X(b[0])) / 2, 0.05, (Z(a[1]) + Z(b[1])) / 2); pathG.setMatrixAt(n++, m); } pathG.count = n; pathG.instanceMatrix.needsUpdate = true; },
    circle(x, y, r, c) { ring3.visible = r > 0; if (r > 0) { ring3.position.set(X(x), 0.06, Z(y)); ring3.scale.setScalar(r * TILE); ring3.material.color.setRGB(...(c ?? [0.4, 1.1, 1.3])); } },
    pick(cx, cy) { const n = new T.Vector2((cx / vw) * 2 - 1, 1 - (cy / vh) * 2); ray.setFromCamera(n, cam); let b = null; const o = ray.ray.origin, d = ray.ray.direction, q = v(), w = v(); for (const p of P.values()) { if (p.gone || p.going) continue; const [x, z] = p.act.root, dist = ray.ray.distanceSqToSegment(v(x, 0.25, z), v(x, 1.75, z), q, w); if (dist < 0.13) { const l = q.distanceTo(o); if (!b || l < b.l) b = { l, uid: p.uid }; } } const g = ray.ray.intersectPlane(pl, v()); void d; const x = g ? Math.round(g.x / TILE + (W - 1) / 2) : -1, y = g ? Math.round(g.z / TILE + (H - 1) / 2) : -1; return { uid: b?.uid ?? 0, x, y, on: x >= 0 && y >= 0 && x < W && y < H }; },
    project(uid, up = 2.05) { const p = P.get(uid); if (!p) return null; const q = v(p.act.root[0], up, p.act.root[1]).project(cam); return { x: ((q.x + 1) / 2) * vw, y: ((1 - q.y) / 2) * vh, on: q.z < 1 && Math.abs(q.x) < 1.1 && Math.abs(q.y) < 1.1 }; },
    at(x, y, h = 0) { const q = v(X(x), h, Z(y)).project(cam); return { x: ((q.x + 1) / 2) * vw, y: ((1 - q.y) / 2) * vh, on: q.z < 1 && Math.abs(q.x) < 1 && Math.abs(q.y) < 1 }; },
    pan(dx, dy) { const s = (goal.dist * 2 * Math.tan((cam.fov * Math.PI) / 360)) / vh, c = Math.cos(goal.yaw), n = Math.sin(goal.yaw), a = -dx * s, b = (-dy * s) / Math.sin(goal.pitch); goal.x += a * c + b * n; goal.z += -a * n + b * c; now.x = goal.x; now.z = goal.z; },
    slow(k, l) { slow = k; slowT = l; }, shake(k) { shake = Math.min(1, shake + k); }, flash(c, k = 1) { post.fin.uniforms.fc.value.setRGB(...c); post.fin.uniforms.flash.value = k; }, dim(k) { post.fin.uniforms.dim.value = k; },
    // ---- moves, each giving back how long it takes
    walk(uid, path, fast) { const p = body(uid); if (!p || path.length < 2) return 0; const pts = path.map(([x, y]) => [X(x), Z(y)]); p.hold(p.like === 'reyes' ? 'none' : p.act.st === 'plain' && !p.armed ? 'none' : 'gun'); if (p.act.st === 'blade') p.act.stand('gun'); return p.act.go(track(pts, p.act.root[2]), fast ? 5.6 : p.like === 'watcher' && !p.armed ? 2.6 : p.like === 'reyes' ? 3.8 : 4.4); },
    turn(uid, fx, fy) { const p = body(uid); return p ? p.act.turn(yawOf(fx, fy)) : 0; },
    turnTo(uid, to) { const p = body(uid), q = body(to); if (!p || !q || p === q) return 0; return p.act.turn(Math.atan2(q.act.root[0] - p.act.root[0], q.act.root[1] - p.act.root[1])); },
    stand(uid, st) { const p = body(uid); if (p && !p.act.busy) p.act.stand(st); else if (p) p.act.st = st; },
    clip(uid, name, on) { const p = body(uid); if (!p) return 0; const h = C[name].hits?.[0]?.[0] ?? 0.3; p.clipT = 0; p.sweep = [h - (name === 'ROUND' ? 0.24 : name === 'OVER' ? 0.05 : 0.10), h + 0.13]; return p.act.play(C[name], on); }, gunOf(uid, g) { const p = body(uid); if (p) p.hold('gun', g); }, blade(uid, c = [0.75, 0.85, 1], c2 = [0.2, 0.3, 0.6], show = true) { const p = body(uid); if (!p?.drawn) return; p.hold('blade'); if (show) ribbon(p, c, c2); }, sheathe(uid) { const p = body(uid); if (p && p.has === 'blade') p.hold('gun'); },
    shot: shotFx, chest(uid) { return body(uid).act.point('chest'); }, palm(uid) { return body(uid).act.point('palm'); }, head(uid) { return body(uid).act.point('head'); },
    flinch(uid, from, k = 1) { const p = body(uid), q = body(from); if (!p) return; const dx = q && q !== p ? p.act.root[0] - q.act.root[0] : 0, dz = q && q !== p ? p.act.root[1] - q.act.root[1] : 1, l = Math.hypot(dx, dz) || 1; p.act.hurt(dx / l, dz / l, k); p.flash([1, 0.5, 0.35], 0.9); },
    fall(uid, from) { const p = body(uid), q = body(from); if (!p) return; const dx = q ? p.act.root[0] - q.act.root[0] : 0, dz = q ? p.act.root[1] - q.act.root[1] : 1, l = Math.hypot(dx, dz) || 1; p.act.die(dx / l, dz / l); p.going = p.ghost ? 0.4 : 1.7; p.gone = p.ghost ? 0 : -0.6; },
    vanish(uid, l = 0.25) { const p = body(uid); if (p) { p.going = l; } }, veil(uid, k) { body(uid)?.set('uVeil', k); }, arm(uid) { body(uid)?.arm(); }, wait: () => 0,
    put(uid, x, y, fx, fy) { const p = body(uid); if (p) p.act.place(X(x), Z(y), yawOf(fx, fy)); }, busy: (uid) => body(uid)?.act.busy,
    warm() { sparks.step(0); shapes.ready(); marks.visible = true; R.compile(S, cam); post.render(S, cam); },
  };
  void lampOf; void intent; return api;
}
