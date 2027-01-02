// Getting up from her back, made in code on her own skeleton: she sits up over her hips, brings the right foot under her, comes up through a low crouch and is in her guard. Built once when the page opens, then played like every other move.
import { makeRig } from '../swordswoman/pose.js';
import { STANCE } from '../swordswoman/moves.js';
import { NB, WIDTH, FPS } from './clips.js';
import { add, sub, lerp, slerp, turn, qm, qi, basis, soft } from './math.js';
const DOWN = basis([0, 1, 0], [0, 0, 1], [1, 0, 0]);
const KEYS = [      // seconds, channels
  [0, { py: -.79, pz: -.42, hy: -6, hp: -80, hr: 0, cy: -6, cp: -72, cr: 0, ly: 0, lp: -50, ga: 30, gz: -40, gr: .40, be: 2, ba: -60, rh: 0 }],
  [.34, { py: -.79, pz: -.40, hp: -48, cp: -16, lp: 6, ga: 34, gz: -34, gr: .42, be: 4, ba: -56 }],
  [.62, { py: -.74, pz: -.30, hy: -12, hp: -8, cp: 30, cy: -14, lp: 14, ga: 36, gz: -26, gr: .44, be: 2, ba: -38, rh: 0 }],
  [.90, { py: -.52, pz: -.08, hy: -22, hp: 24, cp: 44, cy: -18, lp: 12, ga: 38, gz: -18, gr: .45, be: 0, ba: -20, rh: 34 }],
  [1.22, { py: -.28, pz: .03, hy: -28, hp: 18, cp: 30, cy: -18, lp: 4, ga: 38, gz: -10, gr: .44, be: 22, ba: -4, rh: 24 }],
  [1.66, { ...STANCE, hp: STANCE.hp + 2, cp: STANCE.cp + 3 }], [1.9, { ...STANCE }]];
const FOOT = { L: [[0, .14, .40, 10, 0], [.30, .14, .40, 10, 0], [.52, .11, .27, 8, .05], [2, .11, .27, 8, 0]], R: [[0, -.16, .42, -14, 0], [.18, -.16, .42, -14, 0], [.44, -.15, .22, -16, .05], [.66, -.15, .22, -16, 0], [.96, -.13, -.21, -38, .07], [2, -.13, -.21, -38, 0]] };   // when, where, turned how far, how high on the way there
function curve(k) { const n = k.length, d = k.slice(1).map((q, i) => (q[1] - k[i][1]) / (q[0] - k[i][0])), m = k.map((_, i) => !i || i === n - 1 || d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i])); return (t) => { let i = 0; while (i < n - 2 && t > k[i + 1][0]) i++; const h = k[i + 1][0] - k[i][0], s = Math.min(1, Math.max(0, (t - k[i][0]) / h)), q = 1 - s; return k[i][1] * (1 + 2 * s) * q * q + m[i] * h * s * q * q + k[i + 1][1] * s * s * (3 - 2 * s) - m[i + 1] * h * s * s * q; }; }
export function makeUp(info) {
  const rig = makeRig(info), ch = {}; for (const c in STANCE) { let v = STANCE[c]; const k = KEYS.filter((q) => c in q[1]).map(([t, o]) => [t, o[c]]); ch[c] = k.length > 1 ? curve(k) : () => v; }
  const time = 1.9, n = Math.round(time * FPS) + 1, a = new Float32Array(n * WIDTH); for (let f = 0; f < n; f++) {
    const t = f / FPS, feet = {}; for (const s of 'LR') { const k = FOOT[s]; let i = 0; while (i < k.length - 2 && t > k[i + 1][0]) i++; const p = k[i], q = k[i + 1], u = Math.min(1, (t - p[0]) / (q[0] - p[0])), e = u * u * u * (u * (6 * u - 15) + 10), mv = q[4] > 0; feet[s] = mv ? { x: p[1] + (q[1] - p[1]) * e, z: p[2] + (q[2] - p[2]) * e, yaw: p[3] + (q[3] - p[3]) * e, lift: q[4] * Math.sin(Math.PI * u), tip: 22 * Math.sin(Math.PI * u) * (1 - u) } : { x: p[1], z: p[2], yaw: p[3], lift: 0, tip: 0 }; }
    const o = rig.pose({ free: Object.fromEntries(Object.entries(ch).map(([k, g]) => [k, g(t)])), feet }, 0), at = f * WIDTH; info.bones.forEach((b, i) => { const p = o.pos[b], r = o.rot[b]; a.set([p.x, p.y, p.z], at + i * 3); a.set([r.x, r.y, r.z, r.w], at + NB * 3 + i * 4); }); [o.sword, o.hands.L, o.hands.R].forEach((x, k) => a.set([x.pos.x, x.pos.y, x.pos.z, x.rot.x, x.rot.y, x.rot.z, x.rot.w], at + NB * 7 + k * 7));
    // the left hand leaves the sword and pushes off the floor beside her hip
    const push = soft((t - .06) / .22) * (1 - soft((t - .74) / .24)); if (push > 0) { const B = Object.fromEntries(info.bones.map((b, i) => [b, i])), f = at + NB * 7 + 7, P = (k) => [a[k], a[k + 1], a[k + 2]], Q = (k) => [a[k], a[k + 1], a[k + 2], a[k + 3]], hp = at + B.handL * 3, hq = at + NB * 3 + B.handL * 4, el = at + B.farmL * 3, fp = P(f), fq = Q(f + 3), rel = turn(qi(fq), sub(P(hp), fp)), rq = qm(qi(fq), Q(hq)), np = lerp(fp, [.36, .045, -.66], push), nq = slerp(fq, DOWN, push); a.set(np, f); a.set(nq, f + 3); a.set(add(np, turn(nq, rel)), hp); a.set(qm(nq, rq), hq); a.set(lerp(P(el), [.50, .30, -.72], push), el); }
  } return { name: 'up', n, a, time: (n - 1) / FPS, hits: [] };
}
