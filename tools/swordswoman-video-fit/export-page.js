// Runs in a browser (export.mjs opens it): her, her skeleton, cloak, sword and the robot with finished moves, as one standard GLB that Blender, Unity or Godot open.
import * as T from 'three';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import { loadFigure, loadMove } from '../../src/swordswoman-video-fit/figure.js';
import { HER, ROBOT_AT } from '../../src/swordswoman-video-fit/data.js';
const PAR = { spine: 'pelvis', chest: 'spine', neck: 'chest', head: 'neck' };
for (const s of 'LR') Object.assign(PAR, Object.fromEntries(Object.entries({ clav: 'chest', uarm: 'clav', farm: 'uarm', hand: 'farm', thigh: 'pelvis', shin: 'thigh', foot: 'shin', toe: 'foot', shH: 'uarm', elH: 'farm', hiH: 'thigh', knH: 'shin' }).map(([a, b]) => [a + s, b === 'chest' || b === 'pelvis' ? b : b + s])));
/** moves: [[name in the file, file of the page], ...] */
export async function exportAll(moves) {
  const fig = await loadFigure(), info = await (await fetch(HER + 'her.json')).json(), B = fig.bones, NB = B.length, rest = B.map((b, i) => new T.Vector3(...(info.rest[i] ?? info.rest[b]))), pts = info.cloth.points.map((p) => new T.Vector3(...p)), ix = (n) => B.indexOf(n);
  const scene = new T.Scene(), her = new T.Group(); scene.name = 'Swordswoman'; her.name = 'swordswoman'; scene.add(her); const root = new T.Bone(); root.name = 'root'; her.add(root);
  const bone = (name, at, parent, pAt) => { const b = new T.Bone(); b.name = name; b.position.copy(at).sub(pAt); parent.add(b); return b; }, bones = []; const make = (i) => bones[i] ??= PAR[B[i]] ? bone(B[i], rest[i], make(ix(PAR[B[i]])), rest[ix(PAR[B[i]])]) : bone(B[i], rest[i], root, new T.Vector3()); B.forEach((_, i) => make(i));
  const head = ix('head'), chest = ix('chest'), knot = bone('hairknot', rest[head], bones[head], rest[head]), cloth = pts.map((p, i) => bone('cloak' + String(i).padStart(3, '0'), p, bones[chest], rest[chest])), O = new T.Vector3(), held = ['sword', 'fistL', 'fistR'].map((n, i) => bone(n, O, i ? bones[ix('hand' + n[4])] : root, O));
  const all = [...bones, knot, ...cloth], at = [...rest, rest[head], ...pts], sk = new T.Skeleton(all, at.map((p) => new T.Matrix4().makeTranslation(-p.x, -p.y, -p.z)));
  const clean = (m, n) => { const c = m.clone(); c.name = n; c.roughness = Math.min(1, c.roughness); return c; };
  for (const n of ['body', 'head', 'cloak']) { const g = fig.parts[n].geometry.clone(), I = g.attributes.skinIndex, J = new Uint16Array(I.count * 4); for (let i = 0; i < J.length; i++) J[i] = I.array[i] + (n === 'cloak' ? NB + 1 : 0); g.setAttribute('skinIndex', new T.BufferAttribute(J, 4)); const w = g.attributes.skinWeight, W = new Float32Array(w.count * 4); for (let i = 0; i < w.count; i++) { let s = 0; for (let j = 0; j < 4; j++) s += W[i * 4 + j] = w.getComponent(i, j); for (let j = 0; j < 4; j++) { W[i * 4 + j] /= s || 1; if (!W[i * 4 + j]) J[i * 4 + j] = 0; } } g.setAttribute('skinWeight', new T.BufferAttribute(W, 4)); const m = new T.SkinnedMesh(g, clean(fig.mat[n], n)); m.name = n; her.add(m); m.bind(sk, new T.Matrix4()); }
  held.forEach((b, i) => { const n = b.name, m = new T.Mesh(fig.parts[n].geometry, clean(i ? fig.mat.fist : fig.mat.sword, i ? 'fist' : 'sword')); m.name = n + '_mesh'; b.add(m); });
  const robot = fig.robot; robot.name = 'robot'; scene.add(robot); for (const n in fig.rn) if (n) fig.rn[n].name = 'robot_' + n; robot.visible = true;
  const par = { belly: 'pelvis', chest: 'belly', neck: 'chest', head: 'neck' }; for (const s of 'LR') Object.assign(par, { ['uarm' + s]: 'chest', ['farm' + s]: 'uarm' + s, ['hand' + s]: 'farm' + s, ['thigh' + s]: 'pelvis', ['shin' + s]: 'thigh' + s, ['foot' + s]: 'shin' + s });
  const clips = [], v = (a, o) => new T.Vector3(a[o], a[o + 1], a[o + 2]), q = (a, o) => new T.Quaternion(a[o], a[o + 1], a[o + 2], a[o + 3]).normalize();
  for (const [name, file] of moves) {
    const m = await loadMove(file), N = m.frames, t = Float32Array.from({ length: N }, (_, i) => i / 60), tr = new Map(), put = (node, f, p, r) => { let e = tr.get(node); if (!e) tr.set(node, e = { p: p && new Float32Array(N * 3), r: r && new Float32Array(N * 4) }); if (p) p.toArray(e.p, f * 3); if (r) { if (f) { let d = 0; const w = r.toArray(); for (let j = 0; j < 4; j++) d += w[j] * e.r[f * 4 - 4 + j]; if (d < 0) r.set(-r.x, -r.y, -r.z, -r.w); } r.toArray(e.r, f * 4); } };
    for (let f = 0; f < N; f++) {
      const a = m.a, o0 = f * m.width; let o = o0; const P = B.map((_, b) => v(a, o + b * 3)); o += NB * 3; const Q = B.map((_, b) => q(a, o + b * 4)); o += NB * 4;
      const loc = (node, p, r, k) => { const i = k < 0 ? null : Q[k].clone().invert(); put(node, f, i ? p.clone().sub(P[k]).applyQuaternion(i) : p, i ? i.multiply(r) : r); };
      B.forEach((b, i) => loc(bones[i], P[i], Q[i], PAR[b] ? ix(PAR[b]) : -1)); held.forEach((b, i) => { loc(b, v(a, o), q(a, o + 3), i ? ix('hand' + b.name[4]) : -1); o += 7; });
      const rp = v(a, o); o += 3; const RQ = {}; for (const n of m.robot) { RQ[n] = q(a, o); o += 4; } for (const n of m.robot) put(fig.rn[n], f, par[n] ? null : rp.clone(), par[n] ? RQ[par[n]].clone().invert().multiply(RQ[n]) : RQ[n]);
      put(knot, f, v(a, o), null); for (let i = 0; i < pts.length; i++) { const k = f * m.cloth * 7 + i * 7, c = m.c; loc(cloth[i], new T.Vector3(c[k] / 5000, c[k + 1] / 5000, c[k + 2] / 5000), q(c, k + 3), chest); }
    }
    const tracks = []; for (const [node, e] of tr) { if (e.p) tracks.push(new T.VectorKeyframeTrack(`${node.uuid}.position`, t, e.p)); if (e.r) tracks.push(new T.QuaternionKeyframeTrack(`${node.uuid}.quaternion`, t, e.r)); } clips.push(new T.AnimationClip(name, (N - 1) / 60, tracks));
  }
  robot.position.z = 0; for (const n of ['pelvis']) fig.rn[n].position.set(0, .97, ROBOT_AT); scene.updateMatrixWorld(true);
  const buf = await new GLTFExporter().parseAsync(scene, { binary: true, animations: clips, onlyVisible: false, maxTextureSize: 2048 }); let s = ''; const u = new Uint8Array(buf); for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode(...u.subarray(i, i + 32768)); return btoa(s);
}
