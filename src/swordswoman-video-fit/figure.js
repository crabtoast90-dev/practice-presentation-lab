// Her and the training robot, drawn from finished movement: nothing is worked out here but what lies between two pictures.
import * as T from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DIR, HER, FPS } from './data.js';
const get = async (f, as) => { const r = await fetch(f); if (!r.ok) throw Error(f + ' ' + r.status); return r[as](); };
const smooth = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };

export async function loadMove(id) {
  const [m, b] = await Promise.all([get(DIR + id + '.json', 'json'), get(DIR + id + '.bin', 'arrayBuffer')]), n = m.frames;
  return { ...m, id, time: (n - 1) / FPS, a: new Float32Array(b, 0, n * m.width), c: new Int16Array(b, n * m.width * 4, n * m.cloth * 7) };
}

/** One moment of a move, as plain numbers; two of them can be mixed. */
export function sample(m, t, out) {
  const f = Math.min(m.frames - 1, Math.max(0, t * FPS)), i = Math.min(m.frames - 2, Math.floor(f)), u = f - i, w = m.width, o = i * w, cn = m.cloth * 7; out.a ??= new Float32Array(w); out.c ??= new Float32Array(cn);
  for (let k = 0; k < w; k++) out.a[k] = m.a[o + k] + (m.a[o + w + k] - m.a[o + k]) * u;
  const p = i * cn; for (let k = 0; k < cn; k += 7) { let d = 0; for (let j = 3; j < 7; j++) d += m.c[p + k + j] * m.c[p + cn + k + j]; const s = d < 0 ? -1 : 1; for (let j = 0; j < 7; j++) { const x = m.c[p + k + j], y = m.c[p + cn + k + j] * (j > 2 ? s : 1); out.c[k + j] = x + (y - x) * u; } } return out;
}
export function blend(x, y, w, nb, nr) {      // x towards y; turns are put on the same side first
  const q = (A, B, o) => { let d = 0; for (let j = 0; j < 4; j++) d += A[o + j] * B[o + j]; const s = d < 0 ? -1 : 1; for (let j = 0; j < 4; j++) A[o + j] += (B[o + j] * s - A[o + j]) * w; }, v = (A, B, o, n) => { for (let j = 0; j < n; j++) A[o + j] += (B[o + j] - A[o + j]) * w; }; let o = nb * 3;
  v(x.a, y.a, 0, o); for (let b = 0; b < nb; b++, o += 4) q(x.a, y.a, o); for (let k = 0; k < 3; k++, o += 7) { v(x.a, y.a, o, 3); q(x.a, y.a, o + 3); } v(x.a, y.a, o, 3); o += 3; for (let b = 0; b < nr; b++, o += 4) q(x.a, y.a, o); v(x.a, y.a, o, 3); for (let k = 0; k < x.c.length; k += 7) { v(x.c, y.c, k, 3); q(x.c, y.c, k + 3); }
}

export async function loadFigure() {
  const tl = new T.TextureLoader(), tex = (f, srgb) => new Promise((ok, no) => tl.load(HER + f + '.webp', (t) => { t.flipY = false; if (srgb) t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; t.wrapS = t.wrapT = T.RepeatWrapping; ok(t); }, undefined, () => no(Error(f)))), names = ['body', 'head', 'sword', 'fist', 'cloak'];
  const [info, bin, glb, ...maps] = await Promise.all([get(HER + 'her.json', 'json'), get(HER + 'her.bin', 'arrayBuffer'), new GLTFLoader().loadAsync(DIR + 'robot.glb'), ...names.flatMap((n) => [tex(n + '-color', true), tex(n + '-orm'), tex(n + '-normal')])]);
  const KIND = { u1: Uint8Array, i1: Int8Array, u2: Uint16Array, u4: Uint32Array }, arr = ([o, n, k]) => new KIND[k](bin, o, n), group = new T.Group(), B = info.bones, NB = B.length, rest = B.map((b, i) => new T.Vector3(...(info.rest[i] ?? info.rest[b])));
  const geo = (d) => { const g = new T.BufferGeometry(), p = arr(d.pos), P = new Float32Array(p.length); for (let i = 0; i < p.length; i++) P[i] = d.lo[i % 3] + p[i] / 65535 * d.size[i % 3]; g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('normal', new T.BufferAttribute(arr(d.nor), 3, true)); g.setAttribute('uv', new T.BufferAttribute(arr(d.uv), 2, true)); g.setIndex(new T.BufferAttribute(arr(d.idx), 1)); if (d.si) { g.setAttribute('skinIndex', new T.BufferAttribute(arr(d.si), 4)); g.setAttribute('skinWeight', new T.BufferAttribute(arr(d.sw), 4, true)); } return g; };
  const LOOK = { body: { envMapIntensity: .9 }, head: { envMapIntensity: .5, metalness: 0, roughness: 1.5 }, sword: { envMapIntensity: 1.7 }, fist: { envMapIntensity: .8, metalness: 0 }, cloak: { envMapIntensity: .5, metalness: 0, roughness: 1.25, color: 0xb4a4a4, side: T.DoubleSide } };
  const mat = Object.fromEntries(names.map((n, i) => [n, new T.MeshStandardMaterial({ map: maps[i * 3], roughnessMap: maps[i * 3 + 1], metalnessMap: maps[i * 3 + 1], normalMap: maps[i * 3 + 2], metalness: 1, roughness: 1, ...LOOK[n] })])), add = (m) => { m.castShadow = m.receiveShadow = true; m.frustumCulled = false; group.add(m); return m; };
  const skeleton = (r) => new T.Skeleton(r.map(() => new T.Bone()), r.map((p) => new T.Matrix4().makeTranslation(-p.x, -p.y, -p.z))), HEAD = B.indexOf('head'), CHEST = B.indexOf('chest'), points = info.cloth.points.map((p) => new T.Vector3(...p)), bodySk = skeleton([...rest, rest[HEAD]]), clothSk = skeleton(points), parts = {};
  for (const [n, sk] of [['body', bodySk], ['head', bodySk], ['cloak', clothSk]]) {
    const g = geo(info.parts[n]);
    if (n === 'head') { const p = g.attributes.position, I = g.attributes.skinIndex, W = new Float32Array(p.count * 4), w0 = g.attributes.skinWeight; for (let i = 0; i < p.count; i++) { const k = smooth(-.069, -.121, p.getZ(i)) * smooth(1.636, 1.572, p.getY(i)) * smooth(1.47, 1.534, p.getY(i)); let low = 0; for (let j = 0; j < 4; j++) { W[i * 4 + j] = w0.getComponent(i, j); if (W[i * 4 + j] < W[i * 4 + low]) low = j; } if (k > .004) { for (let j = 0; j < 4; j++) W[i * 4 + j] *= 1 - k; W[i * 4 + low] = k; I.setComponent(i, low, NB); } } g.setAttribute('skinWeight', new T.BufferAttribute(W, 4)); }
    const m = add(new T.SkinnedMesh(g, mat[n])); m.bind(sk, new T.Matrix4()); parts[n] = m;
  }
  parts.sword = add(new T.Mesh(geo(info.parts.sword), mat.sword)); const fg = geo(info.parts.fist), lg = fg.clone(); { const p = lg.attributes.position = fg.attributes.position.clone(), q = lg.attributes.normal = fg.attributes.normal.clone(), id = fg.index.clone(); for (let i = 0; i < p.count; i++) { p.setZ(i, -p.getZ(i)); q.setZ(i, -q.getZ(i)); } for (let i = 0; i < id.count; i += 3) { const a = id.getX(i); id.setX(i, id.getX(i + 1)); id.setX(i + 1, a); } lg.setIndex(id); } parts.fistL = add(new T.Mesh(lg, mat.fist)); parts.fistR = add(new T.Mesh(fg, mat.fist));
  // the robot: stiff parts on joints
  const robot = glb.scene, rn = {}, mats = new Set(); robot.traverse((o) => { rn[o.name] = o; if (o.isMesh) { o.castShadow = o.receiveShadow = true; o.frustumCulled = false; mats.add(o.material); } }); const base = new Map([...mats].map((m) => [m, m.opacity])); let shown = -1;
  const fade = (k) => { if (k === shown) return; shown = k; robot.visible = k > .01; for (const m of mats) { const t = k < 1; if (m.transparent !== t) { m.transparent = t; m.needsUpdate = true; } m.opacity = base.get(m) * k; } robot.traverse((o) => { if (o.isMesh) o.castShadow = k > .5; }); };
  const par = { belly: 'pelvis', chest: 'belly', neck: 'chest', head: 'neck' }; for (const s of 'LR') Object.assign(par, { ['uarm' + s]: 'chest', ['farm' + s]: 'uarm' + s, ['hand' + s]: 'farm' + s, ['thigh' + s]: 'pelvis', ['shin' + s]: 'thigh' + s, ['foot' + s]: 'shin' + s });
  const one = new T.Vector3(1, 1, 1), p = new T.Vector3(), q = new T.Quaternion(), pq = new T.Quaternion(), M = new T.Matrix4(), Q = {}; const P = { bones: B.map(() => new T.Vector3()), robot: new T.Vector3() };
  /** Draws one moment. off: how far along she and the robot stand; loose: cloak and hair move, or hang on her like a board. */
  function set(s, off, robotOff, order, loose) {
    const a = s.a; let o = NB * 3; for (let b = 0; b < NB; b++) { p.set(a[b * 3], a[b * 3 + 1], a[b * 3 + 2] + off); P.bones[b].copy(p); q.fromArray(a, o + b * 4).normalize(); bodySk.bones[b].matrixWorld.compose(p, q, one); }
    const chest = bodySk.bones[CHEST].matrixWorld; o += NB * 4; for (const n of ['sword', 'fistL', 'fistR']) { parts[n].position.set(a[o], a[o + 1], a[o + 2] + off); parts[n].quaternion.fromArray(a, o + 3).normalize(); o += 7; }
    const ro = o; o += 3; for (const n of order) { Q[n] = (Q[n] ??= new T.Quaternion()).fromArray(a, o).normalize(); o += 4; } for (const n of order) { const k = par[n]; if (k) rn[n].quaternion.copy(pq.copy(Q[k]).invert().multiply(Q[n])); else { rn[n].quaternion.copy(Q[n]); rn[n].position.set(a[ro], a[ro + 1], a[ro + 2] + robotOff); P.robot.copy(rn[n].position); } }
    bodySk.bones[NB].matrixWorld.copy(bodySk.bones[HEAD].matrixWorld); if (loose) { M.makeTranslation(a[o], a[o + 1], a[o + 2]); bodySk.bones[NB].matrixWorld.multiply(M); }
    const c = s.c; for (let i = 0; i < points.length; i++) { const m = clothSk.bones[i].matrixWorld; if (loose) { const k = i * 7; p.set(c[k] / 5000, c[k + 1] / 5000, c[k + 2] / 5000 + off); q.set(c[k + 3], c[k + 4], c[k + 5], c[k + 6]).normalize(); m.compose(p, q, one); } else m.multiplyMatrices(chest, M.makeTranslation(points[i].x - rest[CHEST].x, points[i].y - rest[CHEST].y, points[i].z - rest[CHEST].z)); }
    bodySk.update(); clothSk.update(); return P;
  }
  return { group, robot, set, fade, bones: B, NB, parts, mat, rn };
}
