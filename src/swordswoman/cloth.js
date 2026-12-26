// The cloak: a net of points pinned at her collar, pushed out by her body. Worked out ahead of time by tools/swordswoman/bake-cloak.mjs, so the page only plays it back and any moment can be drawn on its own.
import { Quaternion, Vector3 } from 'three';
const V = (x, y, z) => new Vector3(x, y, z);
// solid shapes she pushes the cloth with: [bone it starts at, offset, bone it ends at, offset, radius]
const BODY = [
  ['chest', [0, .17, -.03], 'chest', [0, .02, .0], .15], ['chest', [-.07, .12, -.03], 'chest', [.07, .12, -.03], .135], ['chest', [-.12, .19, -.045], 'chest', [.12, .19, -.045], .07], ['pelvis', [-.06, .02, -.01], 'pelvis', [.06, .02, -.01], .150], ['pelvis', [-.06, -.08, -.02], 'pelvis', [.06, -.08, -.02], .145], ['spine', [0, .03, 0], 'spine', [0, -.03, 0], .160],
  ...['L', 'R'].flatMap((s) => [['uarm' + s, [0, -.02, 0], 'farm' + s, [0, 0, 0], .088], ['farm' + s, [0, 0, 0], 'hand' + s, [0, 0, 0], .070], ['thigh' + s, [0, 0, 0], 'shin' + s, [0, 0, 0], .105], ['shin' + s, [0, 0, 0], 'foot' + s, [0, 0, 0], .100]]), ['head', [0, .02, -.05], 'head', [0, .09, -.01], .115],
];
export function makeCloth(info, rig) {
  const { points, links, bends, pin } = info.cloth, n = points.length, rest = points.map((p) => V(...p)), chest = rig.rest('chest'), STEP = 1 / 240;
  const C = [...links.map((l) => [...l, 1]), ...bends.map((l) => [...l, .25])].map(([i, j, k]) => [i, j, rest[i].distanceTo(rest[j]), k]);
  const nb = rest.map(() => []); for (const [i, j] of links) { nb[i].push(j); nb[j].push(i); }
  const x = rest.map((p) => p.clone()), old = rest.map((p) => p.clone()), q = rest.map(() => new Quaternion()), near = [], d = V(0, 0, 0);
  const shapes = (P) => BODY.map(([a, oa, b, ob, r]) => [V(...oa).applyQuaternion(P.rot[a]).add(P.pos[a]), V(...ob).applyQuaternion(P.rot[b]).add(P.pos[b]), r]).concat([[P.sword.pos.clone().add(V(0, .15, 0).applyQuaternion(P.sword.rot)), P.sword.pos.clone().add(V(0, 1.08, 0).applyQuaternion(P.sword.rot)), .03, 1]]);
  const place = (P, i) => rest[i].clone().sub(chest).applyQuaternion(P.rot.chest).add(P.pos.chest);
  const mids = links.filter(([i, j]) => !(pin[i] && pin[j]));
  const pushMid = (S) => { for (const [a, b, r] of S) { const e = b.clone().sub(a), L = e.lengthSq(); for (const [i, j] of mids) { const mx = (x[i].x + x[j].x) / 2, my = (x[i].y + x[j].y) / 2, mz = (x[i].z + x[j].z) / 2, u = L ? Math.min(1, Math.max(0, ((mx - a.x) * e.x + (my - a.y) * e.y + (mz - a.z) * e.z) / L)) : 0; d.set(mx - a.x - e.x * u, my - a.y - e.y * u, mz - a.z - e.z * u); const l = d.length(); if (l < r && l > 1e-6) { d.multiplyScalar((r - l) / l); if (!pin[i]) x[i].add(d); if (!pin[j]) x[j].add(d); } } } };
  const push = (S) => { for (const [a, b, r] of S) { const e = b.clone().sub(a), L = e.lengthSq(); for (let i = 0; i < n; i++) { if (pin[i]) continue; const p = x[i], u = L ? Math.min(1, Math.max(0, ((p.x - a.x) * e.x + (p.y - a.y) * e.y + (p.z - a.z) * e.z) / L)) : 0; d.set(p.x - a.x - e.x * u, p.y - a.y - e.y * u, p.z - a.z - e.z * u); const l = d.length(); if (l < r && l > 1e-6) { p.addScaledVector(d, (r - l) / l); const o = old[i]; o.lerp(p, .15); } } } };
  function step(P0, P1, u, air = 0) {    // air: a slow breath of wind while she rests, felt more the lower the cloth hangs
    const S0 = P0.s ??= shapes(P0), S1 = P1.s ??= shapes(P1), S = S0.map((s, k) => [s[0].clone().lerp(S1[k][0], u), s[1].clone().lerp(S1[k][1], u), s[2]]);
    for (let i = 0; i < n; i++) { if (pin[i]) { old[i].copy(x[i]); x[i].copy(place(P0, i)).lerp(place(P1, i), u); continue; } d.subVectors(x[i], old[i]); const v = d.length(), top = 14 * STEP; d.multiplyScalar((v > top ? top / v : 1) * .9895); old[i].copy(x[i]); x[i].add(d); x[i].y -= 12 * STEP * STEP; if (air) { const f = air * (1.4 - x[i].y) * STEP * STEP; x[i].z -= f; x[i].x += f * .6 * Math.sin(x[i].x * 9 + air * 2); } }
    for (let k = 0; k < 8; k++) { for (const [i, j, L, s] of C) { d.subVectors(x[j], x[i]); const l = d.length() || 1e-6, wi = pin[i] ? 0 : 1, wj = pin[j] ? 0 : 1; if (!(wi + wj)) continue; let f = (l - L) / l * s / (wi + wj); if (s < 1 && l > L) f *= .3; x[i].addScaledVector(d, f * wi); x[j].addScaledVector(d, -f * wj); } if (k % 2) { pushMid(S); push(S); } }
    for (let i = 0; i < n; i++) if (!pin[i] && x[i].y < .03) { x[i].y = .03; old[i].x += (x[i].x - old[i].x) * .5; old[i].z += (x[i].z - old[i].z) * .5; }
  }
  /** How each point has turned, from where its neighbours went. */
  function turns(P) {
    for (let i = 0; i < n; i++) {
      if (pin[i]) { q[i].copy(P.rot.chest); continue; }
      const c = [V(0, 0, 0), V(0, 0, 0), V(0, 0, 0)]; for (const j of nb[i]) { const a = rest[j], b = rest[i], r = [a.x - b.x, a.y - b.y, a.z - b.z]; d.subVectors(x[j], x[i]); for (let k = 0; k < 3; k++) c[k].addScaledVector(d, r[k]); }
      const Q = q[i]; for (let it = 0; it < 12; it++) { const ax = [V(1, 0, 0), V(0, 1, 0), V(0, 0, 1)].map((v) => v.applyQuaternion(Q)), w = V(0, 0, 0); let s = 1e-9; for (let k = 0; k < 3; k++) { w.add(V(0, 0, 0).crossVectors(ax[k], c[k])); s += ax[k].dot(c[k]); } w.multiplyScalar(1 / Math.abs(s)); const a = w.length(); if (a < 1e-6) break; Q.premultiply(new Quaternion().setFromAxisAngle(w.multiplyScalar(1 / a), Math.min(a, .5))).normalize(); }
    }
  }
  return { n, x, old, q, step, turns, STEP, save: () => [x.map((p) => p.clone()), old.map((p) => p.clone()), q.map((p) => p.clone())], load: (s) => { s[0].forEach((p, i) => x[i].copy(p)); s[1].forEach((p, i) => old[i].copy(p)); s[2].forEach((p, i) => q[i].copy(p)); } };
}
