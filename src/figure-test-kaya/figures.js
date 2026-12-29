// Loads a figure in the fight's own format from this page's folder, and puts it on a person of the squad fight: same joints, same moves, same night material.
import * as T from 'three';
import { skin } from '../registry-squad/people.js';
import { Actor } from '../registry-squad/figure/actor.js';
// the remade paid figure is read from the operation page as it is: its file, its material, its gun
import { loadMade, made } from '../registry-operation/figure/made.js';
import { skin as skinOp, MUZZLE } from '../registry-operation/people.js';
import { GUN } from '../registry-operation/guns.js';
const HERE = import.meta.env.BASE_URL + 'figure-test-kaya/', KIND = { u1: Uint8Array, i1: Int8Array, u2: Uint16Array, u4: Uint32Array }, WAIT = {};
const file = async (n) => { const r = await fetch(HERE + n); if (!r.ok) throw new Error(`${r.status} for ${n}`); return r; };
export const figure = (name) => (WAIT[name] ??= Promise.all([file(name + '.json').then((r) => r.json()), file(name + '.bin').then((r) => r.arrayBuffer()), new T.TextureLoader().loadAsync(HERE + name + '.webp')]).then(([I, b, tex]) => {
  const of = (n) => { const [o, l, t] = I.at[n]; return new KIND[t](b, o, l); }, q = of('pos'), P = new Float32Array(q.length), g = new T.BufferGeometry(); for (let i = 0; i < P.length; i++) P[i] = I.lo[i % 3] + (q[i] / 65535) * I.size[i % 3];
  const A = (n, a, k, norm) => g.setAttribute(n, new T.BufferAttribute(a, k, norm)); A('position', P, 3); A('normal', of('nor'), 3, true); A('uv', of('uv'), 2, true); A('skinIndex', of('si'), 4); A('skinWeight', of('sw'), 4, true); g.setIndex(new T.BufferAttribute(of('idx'), 1)); tex.flipY = false; tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 4; const inv = I.bind.map((m) => new T.Matrix4().fromArray(m));
  return { I, tex, triangles: g.index.count / 3, spawn(material) { const mesh = new T.SkinnedMesh(g, material), bones = {}, list = I.bones.map((n) => { const x = new T.Bone(); x.name = n; x.matrixAutoUpdate = false; bones[n] = x; return x; }); if (I.rig.gun !== 1) { delete bones.gunR; delete bones.gunL; } mesh.bind(new T.Skeleton(list, inv), new T.Matrix4()); mesh.frustumCulled = false; mesh.castShadow = true; const group = new T.Group(); group.add(mesh, ...list); return { group, mesh, bones, rig: I.rig }; } };
}));
let gunG; export const gun = () => (gunG ??= file('gun.bin').then((r) => r.arrayBuffer()).then((b) => { const n = b.byteLength / 12, p = new Int16Array(b, 0, n * 3), P = new Float32Array(n * 3), c = new Uint8Array(b, n * 9, n * 3), C = new Float32Array(n * 3); for (let i = 0; i < n * 3; i++) { P[i] = p[i] / 20000; C[i] = c[i] / 255; } const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('normal', new T.BufferAttribute(new Int8Array(b, n * 6, n * 3), 3, true)); g.setAttribute('color', new T.BufferAttribute(C, 3)); return g; }));
export async function wearRemade(view, p, name) {
  await loadMade(name); const F = made(name), look = { rim: [0.26, 0.42, 0.70], self: 0.27 }, root = p.act.root; view.S.remove(p.group); p.mat = skinOp(view.scene, F.tex, { ...look, nor: F.nor, fine: F.fine }); p.metal = skinOp(view.scene, null, { rim: look.rim, metal: 0.35, self: 0.30 }); p.fig = F.spawn(p.mat); p.fig.bones.sword ??= Object.assign(new T.Bone(), { matrixAutoUpdate: false }); if (!p.fig.bones.sword.parent) p.fig.group.add(p.fig.bones.sword);
  const m = new T.Mesh(GUN.smg(), p.metal); m.castShadow = true; m.frustumCulled = false; p.fig.bones.handR.add(m); p.guns = { smg: m }; p.gun = 'smg'; p.act = new Actor(p.fig, 'gun', 1); p.group = p.fig.group; p.hold('gun', 'smg'); p.act.muzzle = MUZZLE.smg; p.act.place(...root); view.S.add(p.group); let n = 0; p.group.traverse((o) => { if (o.isSkinnedMesh) n = Math.max(n, o.geometry.index.count / 3); }); return n;
}
// person p, made by the fight as its own Kaya, gets another body; own: true hides the fight's gun because the figure brings its weapons
export async function wear(view, p, name, { ownWeapon = false } = {}) {
  const F = await figure(name), G = ownWeapon ? null : await gun(); view.S.remove(p.group); p.mat = skin(view.scene, F.tex, { rim: [0.26, 0.42, 0.70], self: 0.27 }); const root = p.act.root; p.fig = F.spawn(p.mat); p.fig.bones.sword ??= Object.assign(new T.Bone(), { matrixAutoUpdate: false }); if (!p.fig.bones.sword.parent) p.fig.group.add(p.fig.bones.sword); p.guns = {};
  if (G) { const m = new T.Mesh(G, p.metal); m.position.set(...F.I.palm); m.castShadow = true; m.frustumCulled = false; p.fig.bones.handR.add(m); p.guns.smg = m; p.gun = 'smg'; }
  p.act = new Actor(p.fig, 'gun', 1); p.group = p.fig.group; p.hold('gun', 'smg'); p.act.muzzle = G ? 0.45 + F.I.palm[2] : 0.4; p.act.place(...root); view.S.add(p.group); return F.triangles;
}
