// The drawn swordswoman: generated parts on the skeleton of pose.js.
import * as T from 'three';
import { makeRig } from './pose.js';

export async function loadFigure(dir) {
  const get = async (f, as) => { const r = await fetch(dir + f); if (!r.ok) throw Error(f + ' ' + r.status); return r[as](); };
  const tl = new T.TextureLoader(), tex = (f, srgb) => new Promise((ok, no) => tl.load(dir + f + '.webp', (t) => { t.flipY = false; if (srgb) t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; t.wrapS = t.wrapT = T.RepeatWrapping; ok(t); }, undefined, () => no(Error(f))));
  const names = ['body', 'head', 'sword', 'fist', 'cloak'];
  const [info, bin, cj, cb, ...maps] = await Promise.all([get('her.json', 'json'), get('her.bin', 'arrayBuffer'), get('cloak.json', 'json'), get('cloak.bin', 'arrayBuffer'), ...names.flatMap((n) => [tex(n + '-color', true), tex(n + '-orm'), tex(n + '-normal')])]);
  const rig = makeRig(info), cloth = new Int16Array(cb), group = new T.Group(), KIND = { u1: Uint8Array, i1: Int8Array, u2: Uint16Array, u4: Uint32Array };
  const arr = ([o, n, k]) => new KIND[k](bin, o, n);
  const geo = (d) => { const g = new T.BufferGeometry(), p = arr(d.pos), P = new Float32Array(p.length); for (let i = 0; i < p.length; i++) P[i] = d.lo[i % 3] + p[i] / 65535 * d.size[i % 3]; g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('normal', new T.BufferAttribute(arr(d.nor), 3, true)); g.setAttribute('uv', new T.BufferAttribute(arr(d.uv), 2, true)); g.setIndex(new T.BufferAttribute(arr(d.idx), 1)); if (d.si) { g.setAttribute('skinIndex', new T.BufferAttribute(arr(d.si), 4)); g.setAttribute('skinWeight', new T.BufferAttribute(arr(d.sw), 4, true)); } return g; };
  const LOOK = { body: { envMapIntensity: .9 }, head: { envMapIntensity: .5, metalness: 0, roughness: 1.5 }, sword: { envMapIntensity: 1.9, color: 0xffffff }, fist: { envMapIntensity: .8, metalness: 0 }, cloak: { envMapIntensity: .5, metalness: 0, roughness: 1.25, side: T.DoubleSide } };
  const mat = Object.fromEntries(names.map((n, i) => [n, new T.MeshStandardMaterial({ map: maps[i * 3], roughnessMap: maps[i * 3 + 1], metalnessMap: maps[i * 3 + 1], normalMap: maps[i * 3 + 2], metalness: 1, roughness: 1, ...LOOK[n] })]));
  const add = (m) => { m.castShadow = m.receiveShadow = true; m.frustumCulled = false; group.add(m); return m; };
  const skeleton = (rest) => new T.Skeleton(rest.map(() => new T.Bone()), rest.map((p) => new T.Matrix4().makeTranslation(-p.x, -p.y, -p.z)));
  const one = new T.Vector3(1, 1, 1), bodySk = skeleton(rig.bones.map((n) => rig.rest(n))), clothSk = skeleton(info.cloth.points.map((p) => new T.Vector3(...p)));
  const parts = {};
  for (const [n, sk] of [['body', bodySk], ['head', bodySk], ['cloak', clothSk]]) { const m = add(new T.SkinnedMesh(geo(info.parts[n]), mat[n])); m.bind(sk, new T.Matrix4()); parts[n] = m; }
  parts.sword = add(new T.Mesh(geo(info.parts.sword), mat.sword)); const fg = geo(info.parts.fist); parts.fistR = add(new T.Mesh(fg, mat.fist));
  const lg = fg.clone(); { const p = lg.attributes.position = fg.attributes.position.clone(), q = lg.attributes.normal = fg.attributes.normal.clone(), id = fg.index.clone(); for (let i = 0; i < p.count; i++) { p.setZ(i, -p.getZ(i)); q.setZ(i, -q.getZ(i)); } for (let i = 0; i < id.count; i += 3) { const a = id.getX(i); id.setX(i, id.getX(i + 1)); id.setX(i + 1, a); } lg.setIndex(id); } parts.fistL = add(new T.Mesh(lg, mat.fist));
  const a = new T.Vector3(), b = new T.Vector3(), qa = new T.Quaternion(), qb = new T.Quaternion(), S = 7;
  function set(move, t) {
    const P = rig.pose(move, t); rig.bones.forEach((n, i) => bodySk.bones[i].matrixWorld.compose(P.pos[n], P.rot[n], one));
    parts.sword.position.copy(P.sword.pos); parts.sword.quaternion.copy(P.sword.rot);
    for (const s of 'LR') { parts['fist' + s].position.copy(P.hands[s].pos); parts['fist' + s].quaternion.copy(P.hands[s].rot); }
    const [from, count] = cj.index[move], f = Math.min(count - 1.0001, Math.max(0, t * cj.fps)), i0 = Math.floor(f), u = f - i0, o = (from + i0) * cj.n * S, o2 = o + cj.n * S;
    for (let i = 0; i < cj.n; i++) { const k = o + i * S, l = o2 + i * S; a.set(cloth[k], cloth[k + 1], cloth[k + 2]).lerp(b.set(cloth[l], cloth[l + 1], cloth[l + 2]), u).multiplyScalar(1e-4); qa.set(cloth[k + 3], cloth[k + 4], cloth[k + 5], cloth[k + 6]).normalize().slerp(qb.set(cloth[l + 3], cloth[l + 4], cloth[l + 5], cloth[l + 6]).normalize(), u); clothSk.bones[i].matrixWorld.compose(a, qa, one); }
    bodySk.update(); clothSk.update(); return P;
  }
  return { group, parts, set, rig, info, mat, bodySk, clothSk };
}
