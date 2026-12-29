// The generated figures: one mesh on the kit's joints, painted by its own picture. Made by tools/registry-operation/ (forge.py, assemble.py). Fetched and unpacked once each.
// A figure in figures/list.json has the new files: name.bin and .json, name-far.bin and .json (a light copy for a distant camera, same picture), name.webp (colour), name-n.webp (fine relief).
// "voss": "hollis" there means: hollis's files with a colour picture of her own. Anyone not on that list still comes from the squad build.
import * as T from 'three';
import { get, picture } from '../fetch.js';
const READY = {}, WAIT = {}, ONCE = {}, B0 = import.meta.env.BASE_URL, NEW = B0 + 'registry-operation/figures/', OLD = B0 + 'registry-squad/figures/', KIND = { u1: Uint8Array, i1: Int8Array, u2: Uint16Array, i2: Int16Array, u4: Uint32Array };
export const FAR = { at: 19, keep: 1.5 }; // metres from the camera (through a 32 degree lens) from which the light copy stands in
export const made = (name) => READY[name];
const json = (u) => get(u).then((r) => r.text()).then(JSON.parse), bytes = (u) => (ONCE[u] ??= get(u).then((r) => r.arrayBuffer()).catch((e) => { delete ONCE[u]; throw e; })), tex = (u, srgb) => picture(u).then((p) => new T.TextureLoader().loadAsync(p)).then((t) => { t.flipY = false; t.colorSpace = srgb ? T.SRGBColorSpace : T.NoColorSpace; t.anisotropy = 8; return t; });
let list = null; const BEFORE = { imani: 'reyes', teddy: 'reyes', voss: 'hollis', caller: 'watcher', marksman: 'soldier', shield: 'soldier' }; // who stood in for them in the squad build
function mesh(I, b) {
  const of = (n) => { const [o, l, t] = I.at[n]; return new KIND[t](b, o, l); }, q = of('pos'), P = new Float32Array(q.length), g = new T.BufferGeometry(); for (let i = 0; i < P.length; i++) P[i] = I.lo[i % 3] + (q[i] / 65535) * I.size[i % 3];
  const A = (n, a, k, norm) => g.setAttribute(n, new T.BufferAttribute(a, k, norm)); A('position', P, 3); A('normal', of('nor'), 3, true); A('uv', of('uv'), 2, true); A('skinIndex', of('si'), 4); A('skinWeight', of('sw'), 4, true); if (I.at.mat) A('aMat', of('mat'), 4, true); g.setIndex(new T.BufferAttribute(of('idx'), 1)); return g;
}
export function loadMade(name, from = null) {
  return (WAIT[name] ??= (async () => {
    const L = from ? {} : await (list ??= json(NEW + 'list.json').catch(() => ({}))), mine = L[name], own = name.split(':').at(-1), file = mine || from ? own : BEFORE[own] ?? own, home = from ?? (mine ? NEW : OLD), base = home + (typeof mine === 'string' ? mine : file); // `from`: another folder, for the workbench; there 'old:kaya' is kaya's file under another name
    const [I, b, map, nor, FI, fb] = await Promise.all([json(base + '.json'), bytes(base + '.bin'), tex(home + file + '.webp', true), mine ? tex(base + '-n.webp', false) : null, mine ? json(base + '-far.json') : null, mine ? bytes(base + '-far.bin') : null]);
    const near = mesh(I, b), far = FI && mesh(FI, fb), inv = I.bind.map((m) => new T.Matrix4().fromArray(m)), eye = new T.Vector3(), at = new T.Vector3();
    return (READY[name] = { rig: I.rig, tex: map, nor, fine: !!I.at.mat, spawn(material) {
      const bones = {}, all = I.bones.map((n) => { const x = new T.Bone(); x.name = n; x.matrixAutoUpdate = false; bones[n] = x; return x; }); delete bones.gunR; delete bones.gunL;
      const sk = new T.Skeleton(all, inv), group = new T.Group(), one = (g) => { const m = new T.SkinnedMesh(g, material); m.bind(sk, new T.Matrix4()); m.frustumCulled = false; m.castShadow = true; group.add(m); return m; }, A = one(near), B = far && one(far); group.add(...all);
      const F = { group, mesh: A, far: B, bones, rig: I.rig, detail: 'auto', show(f) { if (!B) return; A.visible = !f; B.visible = f; } }; F.show(false);
      // each drawn frame decides for the next one; `detail` can be set to 'near' or 'far' to stop that
      if (B) A.onBeforeRender = B.onBeforeRender = (r, s, cam) => { if (F.detail !== 'auto') { F.show(F.detail === 'far'); return; } const d = eye.setFromMatrixPosition(cam.matrixWorld).distanceTo(at.setFromMatrixPosition(bones.chest.matrixWorld)) * Math.tan((cam.fov ?? 32) * Math.PI / 360) / 0.2867; F.show(d > FAR.at + (B.visible ? -FAR.keep : 0)); };
      return F;
    } });
  })().catch((e) => { delete WAIT[name]; console.warn('figure ' + name + ' did not arrive', e); }));
}
