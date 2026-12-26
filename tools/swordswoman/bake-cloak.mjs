// Works the cloak out for every move, 30 pictures a second, into public/swordswoman/cloak.bin.   node tools/swordswoman/bake-cloak.mjs
import fs from 'fs'; import { Vector3 } from 'three'; import { makeRig, LENGTH } from '../../src/swordswoman/pose.js'; import { makeCloth } from '../../src/swordswoman/cloth.js'; import { MOVES } from '../../src/swordswoman/moves.js';
const DIR = 'public/swordswoman/', info = JSON.parse(fs.readFileSync(DIR + 'her.json')), rig = makeRig(info), C = makeCloth(info, rig), FPS = 30, SUB = 8, out = [], index = {}; let frames = 0;
const put = () => { for (let i = 0; i < C.n; i++) out.push(...[C.x[i].x, C.x[i].y, C.x[i].z].map((v) => Math.round(Math.max(-3.2, Math.min(3.2, v)) * 10000)), ...[C.q[i].x, C.q[i].y, C.q[i].z, C.q[i].w].map((v) => Math.round(v * 32000))); frames++; };
const run = (move, from, count, each) => { let P = rig.pose(move, from / FPS); for (let f = from; f < from + count; f++) { const L = Math.round(LENGTH[move] * FPS); for (let k = 0; k < SUB; k++) { const t = (f + (k + 1) / SUB) / FPS, Q = rig.pose(move, move === 'stance' ? t % LENGTH.stance : Math.min(t, LENGTH[move])); C.step(P, Q, 1, move === 'stance' ? 1.6 * Math.sin(Math.PI * (t % LENGTH.stance) / LENGTH.stance) ** 2 : 0); P = Q; } C.turns(P); each?.(f + 1); } };
const N = Math.round(LENGTH.stance * FPS); { // put it on: arms hanging inside the cloak first, then up to the sword, so the cloth falls behind the arms
  const S = rig.pose('stance', 0), H = { ...S, pos: { ...S.pos }, sword: { pos: new Vector3(0, 5, 0), rot: S.sword.rot } }; delete H.s; for (const s of 'LR') { const k = s === 'L' ? 1 : -1, a = S.pos['uarm' + s]; H.pos['farm' + s] = a.clone().add(new Vector3(k * .02, -rig.L.up, .02)); H.pos['hand' + s] = H.pos['farm' + s].clone().add(new Vector3(0, -rig.L.lo, .03)); }
  let P = H; for (let i = 0; i < 480; i++) C.step(P, P, 1); const n = 360; for (let i = 1; i <= n; i++) { const u = i / n, e = u * u * (3 - 2 * u), Q = { ...H, pos: { ...H.pos } }; delete Q.s; for (const s of 'LR') { const b = S.pos['uarm' + s], mix = (j, l) => { const p = H.pos[j + s].clone().lerp(S.pos[j + s], e), c = j === 'farm' ? b : Q.pos['farm' + s]; return p.sub(c).setLength(l).add(c); }; Q.pos['farm' + s] = mix('farm', rig.L.up); Q.pos['hand' + s] = mix('hand', rig.L.lo); } C.step(P, Q, 1); P = Q; }
}
run('stance', 0, N * 2); // let it settle
const rows = []; const snap = () => rows.push(C.save()); snap(); run('stance', 0, N, snap);
const ease = (rows, goal, n) => { const L = rows.length - 1; for (let k = 0; k <= n; k++) { const u = k / n, e = u * u * (3 - 2 * u), r = rows[L - n + k]; for (let i = 0; i < C.n; i++) { r[0][i].lerp(goal[0][i], e); r[2][i].slerp(goal[2][i], e); } } };
ease(rows, rows[0].map((a) => a.map((p) => p.clone())), 24); const still = rows[0].map((a) => a.map((p) => p.clone()));
const keep = (move, rows) => { index[move] = [frames, rows.length]; for (const r of rows) { C.load([r[0], r[1], r[2]]); put(); } };
keep('stance', rows);
for (const m of Object.keys(MOVES)) { C.load(still); const R = [C.save()]; run(m, 0, Math.round(LENGTH[m] * FPS), () => R.push(C.save())); ease(R, still, 11); keep(m, R); }
fs.writeFileSync(DIR + 'cloak.bin', Buffer.from(new Int16Array(out).buffer)); fs.writeFileSync(DIR + 'cloak.json', JSON.stringify({ fps: FPS, n: C.n, index })); console.log(index, (out.length * 2 / 1024 | 0) + ' KB');
