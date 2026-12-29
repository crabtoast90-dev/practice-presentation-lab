// The generated figures: one mesh on the kit's joints, painted by its own picture. Made by tools/registry-squad/assemble.py. Fetched and unpacked once each.
import * as T from 'three';
import { get, picture } from '../fetch.js';
const READY = {}, WAIT = {}, BASE = import.meta.env.BASE_URL + 'registry-squad/figures/', KIND = { u1: Uint8Array, i1: Int8Array, u2: Uint16Array, u4: Uint32Array };
export const made = (name) => READY[name];
export function loadMade(name) {
  return (WAIT[name] ??= Promise.all([get(BASE + name + '.json').then((r) => r.text()).then(JSON.parse), get(BASE + name + '.bin').then((r) => r.arrayBuffer()), picture(BASE + name + '.webp').then((u) => new T.TextureLoader().loadAsync(u))]).then(([I, b, tex]) => {
    const of = (n) => { const [o, l, t] = I.at[n]; return new KIND[t](b, o, l); }, q = of('pos'), P = new Float32Array(q.length), g = new T.BufferGeometry(); for (let i = 0; i < P.length; i++) P[i] = I.lo[i % 3] + (q[i] / 65535) * I.size[i % 3];
    const A = (n, a, k, norm) => g.setAttribute(n, new T.BufferAttribute(a, k, norm)); A('position', P, 3); A('normal', of('nor'), 3, true); A('uv', of('uv'), 2, true); A('tint', of('col'), 3, true); A('skinIndex', of('si'), 4); A('skinWeight', of('sw'), 4, true); g.setIndex(new T.BufferAttribute(of('idx'), 1));
    tex.flipY = false; tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 4; const inv = I.bind.map((m) => new T.Matrix4().fromArray(m));
    return (READY[name] = { rig: I.rig, tex, spawn(material) { const mesh = new T.SkinnedMesh(g, material), bones = {}, list = I.bones.map((n) => { const x = new T.Bone(); x.name = n; x.matrixAutoUpdate = false; bones[n] = x; return x; }); delete bones.gunR; delete bones.gunL; mesh.bind(new T.Skeleton(list, inv), new T.Matrix4()); mesh.frustumCulled = false; mesh.castShadow = true; const group = new T.Group(); group.add(mesh, ...list); return { group, mesh, bones, rig: I.rig }; } });
  }).catch((e) => { delete WAIT[name]; console.warn('figure ' + name + ' did not arrive', e); }));
}
