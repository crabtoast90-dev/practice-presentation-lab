// The castle's Knight on the same bones as her, and the robot for both of them. Everything is finished movement; nothing is worked out here but the pictures between two rows.
import * as T from 'three';
import { NEW, CAPE } from './data.js';
import { FPS } from '../swordswoman-video-fit/data.js';
const get = async (f, as) => { const r = await fetch(f); if (!r.ok) throw Error(f + ' ' + r.status); return r[as](); };

export async function loadMove(file) {
  const [m, b] = await Promise.all([get(file + '.json', 'json'), get(file + '.bin', 'arrayBuffer')]), n = m.frames;
  return { ...m, file, time: (n - 1) / FPS, a: new Float32Array(b, 0, n * m.width), c: new Int16Array(b, n * m.width * 4, n * m.cloth * 7) };
}

const PAR = { belly: 'pelvis', chest: 'belly', neck: 'chest', head: 'neck' }; for (const s of 'LR') Object.assign(PAR, { ['uarm' + s]: 'chest', ['farm' + s]: 'uarm' + s, ['hand' + s]: 'farm' + s, ['thigh' + s]: 'pelvis', ['shin' + s]: 'thigh' + s, ['foot' + s]: 'shin' + s });
/** The robot of one moment. rn: its joints by name; at: where its numbers start. */
export function setRobot(rn, a, at, off, order) { const Q = {}, pq = new T.Quaternion(); let o = at + 3; for (const n of order) { Q[n] = new T.Quaternion().fromArray(a, o).normalize(); o += 4; } for (const n of order) { const k = PAR[n]; if (k) rn[n].quaternion.copy(pq.copy(Q[k]).invert().multiply(Q[n])); else { rn[n].quaternion.copy(Q[n]); rn[n].position.set(a[at], a[at + 1], a[at + 2] + off); } } return o; }

export async function loadKnight() {
  const [I, bin, map] = await Promise.all([get(NEW + 'knight.json', 'json'), get(NEW + 'knight.bin', 'arrayBuffer'), new Promise((ok, no) => new T.TextureLoader().load(NEW + 'knight.webp', (t) => { t.flipY = false; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; ok(t); }, undefined, () => no(Error('knight.webp'))))]);
  const KIND = { u1: Uint8Array, i1: Int8Array, u2: Uint16Array, u4: Uint32Array }, arr = (n) => { const [o, c, k] = I.at[n]; return new KIND[k](bin, o, c); }, g = new T.BufferGeometry(), q = arr('pos'), P = new Float32Array(q.length); for (let i = 0; i < q.length; i++) P[i] = I.lo[i % 3] + q[i] / 65535 * I.size[i % 3];
  g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('normal', new T.BufferAttribute(arr('nor'), 3, true)); g.setAttribute('uv', new T.BufferAttribute(arr('uv'), 2, true)); g.setAttribute('skinIndex', new T.BufferAttribute(arr('si'), 4)); g.setAttribute('skinWeight', new T.BufferAttribute(arr('sw'), 4, true)); g.setIndex(new T.BufferAttribute(arr('idx'), 1));
  const names = I.bones, NB = names.indexOf('sword'), one = new T.Vector3(1, 1, 1), p = new T.Vector3(), r = new T.Quaternion(), inv = names.map((n, i) => { const f = n.startsWith('fist') && I.fists[n[4]]; return (f ? new T.Matrix4().compose(new T.Vector3(...f[0]), new T.Quaternion(...f[1]), one) : new T.Matrix4().makeTranslation(...I.rest[i])).invert(); });
  const sk = new T.Skeleton(names.map(() => new T.Bone()), inv), mesh = new T.SkinnedMesh(g, new T.MeshStandardMaterial({ map, metalness: .45, roughness: .42, envMapIntensity: .95 })); mesh.bind(sk, new T.Matrix4());
  // the cape is its net of points, one face between every four
  const { points, across: W, down: H } = I.cloth, FINE = 3, w = (W - 1) * FINE + 1, h = (H - 1) * FINE + 1, cp = new Float32Array(w * h * 3), cg = new T.BufferGeometry(), idx = []; for (let j = 0; j < h - 1; j++) for (let i = 0; i < w - 1; i++) { const a = j * w + i; idx.push(a, a + w, a + 1, a + 1, a + w, a + w + 1); } cg.setAttribute('position', new T.BufferAttribute(cp, 3)); cg.setIndex(idx);
  const cape = new T.Mesh(cg, new T.MeshStandardMaterial({ color: CAPE.color, roughness: CAPE.rough, metalness: 0, side: T.DoubleSide, envMapIntensity: .5 })), group = new T.Group(); for (const m of [mesh, cape]) { m.castShadow = m.receiveShadow = true; m.frustumCulled = false; group.add(m); }
  const cr = (a, b, c, d, u) => .5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u * u * u), N = new Float32Array(points.length * 3), row = new Float32Array(w * H * 3), cl = (v, m) => Math.min(m, Math.max(0, v));
  const chest = names.indexOf('chest'), out = { bones: names.map(() => new T.Vector3()) };
  function set(s, off, loose) {
    const a = s.a; let o = NB * 3; for (let b = 0; b < NB; b++) { p.set(a[b * 3], a[b * 3 + 1], a[b * 3 + 2] + off); out.bones[b].copy(p); r.fromArray(a, o + b * 4).normalize(); sk.bones[b].matrixWorld.compose(p, r, one); } o += NB * 4;
    for (let k = 0; k < 3; k++, o += 7) { p.set(a[o], a[o + 1], a[o + 2] + off); r.fromArray(a, o + 3).normalize(); sk.bones[NB + k].matrixWorld.compose(p, r, one); } sk.update();
    const M = sk.bones[chest].matrixWorld; for (let i = 0; i < points.length; i++) { if (loose) p.set(s.c[i * 7] / 5000, s.c[i * 7 + 1] / 5000, s.c[i * 7 + 2] / 5000 + off); else p.set(points[i][0] - I.rest[chest][0], points[i][1] - I.rest[chest][1], points[i][2] - I.rest[chest][2]).applyMatrix4(M); N[i * 3] = p.x; N[i * 3 + 1] = p.y; N[i * 3 + 2] = p.z; }
    for (let j = 0; j < H; j++) for (let i = 0; i < w; i++) { const k = Math.min(W - 2, Math.floor(i / FINE)), u = i / FINE - k; for (let c = 0; c < 3; c++) { const v = (x) => N[(j * W + cl(x, W - 1)) * 3 + c]; row[(j * w + i) * 3 + c] = cr(v(k - 1), v(k), v(k + 1), v(k + 2), u); } }
    for (let j = 0; j < h; j++) { const k = Math.min(H - 2, Math.floor(j / FINE)), u = j / FINE - k; for (let i = 0; i < w; i++) for (let c = 0; c < 3; c++) { const v = (y) => row[(cl(y, H - 1) * w + i) * 3 + c]; cp[(j * w + i) * 3 + c] = cr(v(k - 1), v(k), v(k + 1), v(k + 2), u); } } cg.attributes.position.needsUpdate = true; cg.computeVertexNormals(); return out;
  }
  return { group, set, NB, bones: names, mesh, cape };
}
