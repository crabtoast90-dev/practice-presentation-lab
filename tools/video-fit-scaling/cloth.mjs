// The cloak and the knot of hair, worked out from the finished movement: strips of points hanging from her collar, each with weight, dragged by the air, pushed out by her body. Writes what the page plays.
// A copy of the fitted video's cloth tool that takes the body and the folder to write to:   node tools/video-fit-scaling/cloth.mjs baked_folder out_folder/ body.json name ...
import fs from 'fs';
const [DIR, OUT, WHO] = process.argv.slice(2), names = process.argv.slice(5), info = JSON.parse(fs.readFileSync(WHO)), B = info.bones.filter((b) => !/^(sword|fist)/.test(b)), NB = B.length, { points, links, bends, pin } = info.cloth, n = points.length, SUB = 6, DT = 1 / 60 / SUB, G = 14, DRAG = 5.2, SKIN = 2.6, LOSS = .9988;
// what pushes the cloth: her, or the Knight, whose plates stand out further
const HIS = [['chest', [-.06, .30, -.06], 'chest', [.06, .30, -.06], .17], ['chest', [-.06, .12, -.05], 'chest', [.06, .12, -.05], .18], ['spine', [-.05, .05, -.04], 'spine', [.05, .05, -.04], .19], ['pelvis', [-.08, 0, -.02], 'pelvis', [.08, 0, -.02], .2], ['pelvis', [-.08, -.1, -.03], 'pelvis', [.08, -.1, -.03], .18], ...['L', 'R'].flatMap((s) => [['shH' + s, [0, .03, 0], 'shH' + s, [s === 'L' ? .1 : -.1, .03, 0], .16], ['uarm' + s, [0, -.05, 0], 'farm' + s, [0, 0, 0], .11], ['farm' + s, [0, 0, 0], 'hand' + s, [0, 0, 0], .11], ['thigh' + s, [0, 0, -.03], 'shin' + s, [0, 0, -.02], .165], ['shin' + s, [0, 0, 0], 'foot' + s, [0, 0, 0], .115]])];
const HERS = [['chest', [0, .17, -.03], 'chest', [0, .02, 0], .15], ['chest', [-.07, .12, -.03], 'chest', [.07, .12, -.03], .135], ['chest', [-.12, .19, -.045], 'chest', [.12, .19, -.045], .07], ['pelvis', [-.06, .02, -.01], 'pelvis', [.06, .02, -.01], .15], ['pelvis', [-.06, -.08, -.02], 'pelvis', [.06, -.08, -.02], .145], ['spine', [0, .03, 0], 'spine', [0, -.03, 0], .16], ...['L', 'R'].flatMap((s) => [['uarm' + s, [0, -.02, 0], 'farm' + s, [0, 0, 0], .088], ['farm' + s, [0, 0, 0], 'hand' + s, [0, 0, 0], .07], ['thigh' + s, [0, 0, 0], 'shin' + s, [0, 0, 0], .11], ['shin' + s, [0, 0, 0], 'foot' + s, [0, 0, 0], .1]]), ['head', [0, .02, -.05], 'head', [0, .09, -.01], .115]], BODY = (info.fists ? HIS : HERS).map(([a, o, b, q, r]) => [B.indexOf(a), o, B.indexOf(b), q, r]);
const ch = B.indexOf('chest'), hd = B.indexOf('head'), rest = (i) => info.rest[i] ?? info.rest[B[i]], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], len = (a) => Math.hypot(...a), lerp = (a, b, u) => a.map((v, i) => v + (b[i] - v) * u), cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const turn = (q, v) => { const [x, y, z, w] = q, t = [2 * (y * v[2] - z * v[1]), 2 * (z * v[0] - x * v[2]), 2 * (x * v[1] - y * v[0])]; return [v[0] + w * t[0] + y * t[2] - z * t[1], v[1] + w * t[1] + z * t[0] - x * t[2], v[2] + w * t[2] + x * t[1] - y * t[0]]; }, qm = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]], qn = (q) => { const l = Math.hypot(...q); return q.map((v) => v / l); }, qi = (q) => [-q[0], -q[1], -q[2], q[3]];
const C = [...links.map((l) => [...l, 1]), ...bends.map((l) => [...l, WHO.includes('knight') ? .05 : .12])].map(([i, j, k]) => [i, j, len(sub(points[i], points[j])), k]), nb = points.map(() => []); for (const [i, j] of links) { nb[i].push(j); nb[j].push(i); }
// neighbours round each point in order, for the way the cloth faces
const ring = points.map((p, i) => nb[i].map((j) => [Math.atan2(points[j][1] - p[1], points[j][0] - p[0]), j]).sort((a, b) => a[0] - b[0]).map((v) => v[1])), mids = links.filter(([i, j]) => !(pin[i] && pin[j]));
const KNOT = [0, .035, -.095];     // the knot of hair sits behind this point of her head

function load(name) { const m = JSON.parse(fs.readFileSync(`${DIR}/${name}.json`)), a = fs.readFileSync(`${DIR}/${name}.raw`), f = new Float32Array(a.buffer, a.byteOffset, a.length / 4), w = f.length / m.frames; return { m, w, at: (i) => { const o = Math.min(i, m.frames - 1) * w, P = [], Q = []; for (let b = 0; b < NB; b++) { P.push([...f.subarray(o + b * 3, o + b * 3 + 3)]); Q.push([...f.subarray(o + NB * 3 + b * 4, o + NB * 3 + b * 4 + 4)]); } const s = o + NB * 7; return { P, Q, sp: [...f.subarray(s, s + 3)], sq: [...f.subarray(s + 3, s + 7)], hands: f.subarray(s + 7, s + 21), rest: f.subarray(s + 21, o + w) }; } }; }
const shapes = (F, blade = true) => [...BODY.map(([a, o, b, q, r]) => [add(F.P[a], turn(F.Q[a], o)), add(F.P[b], turn(F.Q[b], q)), r]), ...(blade ? [[add(F.sp, turn(F.sq, [0, .15, 0])), add(F.sp, turn(F.sq, [0, info.fists ? 1.3 : 1.08, 0])), .03]] : [])], place = (F, i) => add(F.P[ch], turn(F.Q[ch], sub(points[i], rest(ch))));

function sim(get, frames, state, wind) {
  let x = state.x.map((p) => [...p]), old = state.old.map((p) => [...p]), [ka, kv] = state.k; const out = [];
  let F0 = get(0), S0 = shapes(F0), P0 = points.map((_, i) => pin[i] ? place(F0, i) : 0);
  for (let f = 1; f <= frames; f++) {
    const F1 = get(f), S1 = shapes(F1), P1 = points.map((_, i) => pin[i] ? place(F1, i) : 0);
    for (let s = 1; s <= SUB; s++) {
      const u = s / SUB, SH = S0.map((a, k) => { const p = lerp(a[0], S1[k][0], u), q = lerp(a[1], S1[k][1], u), e = sub(q, p); return [p, e, dot(e, e), a[2]]; });
      for (let i = 0; i < n; i++) {
        if (pin[i]) { old[i] = x[i]; x[i] = lerp(P0[i], P1[i], u); continue; }
        // the air: pushes hard against the flat of the cloth, hardly along it
        let N = [0, 0, 0]; const R = ring[i]; for (let k = 0; k < R.length; k++) N = add(N, cross(sub(x[R[k]], x[i]), sub(x[R[(k + 1) % R.length]], x[i]))); const nl = len(N) || 1; N = N.map((v) => v / nl);
        let v = sub(x[i], old[i]).map((q) => q / DT); const w = wind ? [0, 0, -wind(f + u) * Math.max(0, 1.4 - x[i][1]) * (1 + .5 * Math.sin(x[i][0] * 9 + (f + u) / 31))] : [0, 0, 0], rel = sub(v, w), vn = dot(rel, N), sp = Math.abs(vn);
        const kn = Math.min(.9, (DRAG * (.35 + sp * .5)) * DT), kt = SKIN * DT; v = v.map((q, c) => q * LOSS - N[c] * vn * kn - (rel[c] - N[c] * vn) * kt); v[1] -= G * DT; const l = len(v); if (l > 6) v = v.map((q) => q * 6 / l);
        old[i] = x[i]; x[i] = add(x[i], v.map((q) => q * DT));
      }
      for (let k = 0; k < 10; k++) {
        for (const [i, j, L, st] of C) { const d = sub(x[j], x[i]), l = len(d) || 1e-6, wi = pin[i] ? 0 : 1, wj = pin[j] ? 0 : 1; if (!(wi + wj)) continue; let g = (l - L) / l * st / (wi + wj); if (st < 1 && l > L) g *= .3; if (wi) x[i] = [x[i][0] + d[0] * g, x[i][1] + d[1] * g, x[i][2] + d[2] * g]; if (wj) x[j] = [x[j][0] - d[0] * g, x[j][1] - d[1] * g, x[j][2] - d[2] * g]; }
        if (k % 2) for (const [p, e, L2, r] of SH) {
          const out1 = (q) => { const t = L2 ? Math.min(1, Math.max(0, dot(sub(q, p), e) / L2)) : 0, d = [q[0] - p[0] - e[0] * t, q[1] - p[1] - e[1] * t, q[2] - p[2] - e[2] * t], l = len(d); return l < r && l > 1e-6 ? d.map((v) => v * (r - l) / l) : null; };
          for (const [i, j] of mids) { const c = out1([(x[i][0] + x[j][0]) / 2, (x[i][1] + x[j][1]) / 2, (x[i][2] + x[j][2]) / 2]); if (c) { if (!pin[i]) x[i] = add(x[i], c); if (!pin[j]) x[j] = add(x[j], c); } }
          for (let i = 0; i < n; i++) if (!pin[i]) { const c = out1(x[i]); if (c) { x[i] = add(x[i], c); old[i] = lerp(old[i], x[i], .12); } }
        }
      }
      for (let i = 0; i < n; i++) if (!pin[i] && x[i][1] < .03) { const t = [...old[i]]; x[i] = [x[i][0], .03, x[i][2]]; old[i] = [t[0] + (x[i][0] - t[0]) * .4, .03, t[2] + (x[i][2] - t[2]) * .4]; }
    }
    // the knot of hair: a small weight on a stiff spring, in her head's own directions
    { const a = (F) => add(F.P[hd], turn(F.Q[hd], KNOT)), A = get(f - 2 < 0 ? 0 : f - 2), M = get(f - 1), acc = sub(sub(a(F1), a(M)), sub(a(M), a(A))).map((v) => v * 3600), loc = turn(qi(F1.Q[hd]), add(acc, [0, 0, 0])), dt = 1 / 60 / 4; for (let s = 0; s < 4; s++) { const w = 34, z = .22; kv = kv.map((v, c) => v + (-w * w * ka[c] - 2 * z * w * v - Math.max(-60, Math.min(60, loc[c])) * .55) * dt); ka = ka.map((v, c) => Math.max(-.014, Math.min(.014, v + kv[c] * dt))); } }
    out.push({ x: x.map((p) => [...p]), old: old.map((p) => [...p]), k: [[...ka], [...kv]] }); F0 = F1; S0 = S1; P0 = P1;
  }
  return out;
}
const qs = points.map(() => [0, 0, 0, 1]);
function turns(x, F) { return x.map((_, i) => { if (pin[i]) return F.Q[ch]; const c = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]; for (const j of nb[i]) { const r = sub(points[j], points[i]), d = sub(x[j], x[i]); for (let k = 0; k < 3; k++) for (let m = 0; m < 3; m++) c[k][m] += d[m] * r[k]; } let Q = qs[i]; for (let it = 0; it < 14; it++) { let w = [0, 0, 0], s = 1e-9; for (let k = 0; k < 3; k++) { const a = turn(Q, [k === 0, k === 1, k === 2].map(Number)); w = add(w, cross(a, c[k])); s += dot(a, c[k]); } w = w.map((v) => v / Math.abs(s)); const a = len(w); if (a < 1e-6) break; const h = Math.min(a, .5) / 2; Q = qn(qm([...w.map((v) => v / a * Math.sin(h)), Math.cos(h)], Q)); } return qs[i] = Q; }); }
function save(name, L, rows) {
  const m = L.m, N = m.frames, W = NB * 7 + 7 + 14 + 3 + m.robot.length * 4 + 3 + n * 7, a = new Float32Array(N * (W - n * 7)), c = new Int16Array(N * n * 7), mm = (v) => Math.round(v * 5000), w1 = W - n * 7;
  for (let f = 0; f < N; f++) { const F = L.at(f), o = f * w1; a.set([...F.P.flat(), ...F.Q.flat(), ...F.sp, ...F.sq, ...F.hands, ...F.rest, ...rows[f].k[0]], o); const q = turns(rows[f].x, F); for (let i = 0; i < n; i++) c.set([mm(rows[f].x[i][0]), mm(rows[f].x[i][1]), mm(rows[f].x[i][2]), ...q[i].map((v) => Math.round(v * 32000))], (f * n + i) * 7); }
  fs.writeFileSync(`${OUT}${name}.bin`, Buffer.concat([Buffer.from(a.buffer), Buffer.from(c.buffer)])); fs.writeFileSync(`${OUT}${name}.json`, JSON.stringify({ ...m, width: w1, cloth: n })); console.log(name, N, ((a.byteLength + c.byteLength) / 1024 | 0) + ' KB');
}
const ease = (rows, goal, k0, count) => { const L = rows.length - 1; for (let k = 0; k <= count; k++) { const u = k / count, e = u * u * (3 - 2 * u), r = rows[L - count + k]; r.x = r.x.map((p, i) => lerp(p, goal.x[i], e)); r.k[0] = lerp(r.k[0], goal.k[0], e); } };
const move = (g, d) => ({ x: g.x.map((p) => add(p, d)), old: g.old.map((p) => add(p, d)), k: g.k.map((v) => [...v]) });
if (names.includes('stance')) { // put it on with her arms hanging inside, then settle
  const L = load('stance'), N = L.m.frames - 1, F = L.at(0), H = { ...F, P: F.P.map((p) => [...p]), sp: [0, 5, 0] }, lenB = (a, b) => len(sub(F.P[B.indexOf(a)], F.P[B.indexOf(b)])); for (const s of 'LR') { const k = s === 'L' ? 1 : -1, a = F.P[B.indexOf('uarm' + s)]; H.P[B.indexOf('farm' + s)] = add(a, [k * .02, -lenB('uarm' + s, 'farm' + s), .02]); H.P[B.indexOf('hand' + s)] = add(H.P[B.indexOf('farm' + s)], [0, -lenB('farm' + s, 'hand' + s), .03]); }
  const mixF = (u) => { const e = u * u * (3 - 2 * u), R = { ...F, P: F.P.map((p, i) => lerp(H.P[i], p, e)), sp: [0, 5 * (1 - e), 0].map((v, i) => i === 1 ? v + F.sp[1] * e : F.sp[i]) }; return R; };
  let st = { x: points.map((p, i) => place(F, i)), old: points.map((p, i) => place(F, i)), k: [[0, 0, 0], [0, 0, 0]] }; st = sim((f) => mixF(Math.min(1, Math.max(0, (f - 60) / 90))), 220, st).pop();
  const wind = (f) => 1.6 * Math.sin(Math.PI * (f % N) / N) ** 2, loop = (f) => L.at(f % N); st = sim(loop, N * 2, st, wind).pop(); const rows = [st, ...sim(loop, N, st, wind)]; ease(rows, rows[0], 0, 50); save('stance', L, rows); fs.writeFileSync(`${DIR}/cloth-rest.json`, JSON.stringify(rows[0]));
}
for (const name of names.filter((v) => v !== 'stance')) {
  const L = load(name), R0 = JSON.parse(fs.readFileSync(`${DIR}/cloth-rest.json`)), rows = [R0, ...sim((f) => L.at(f), L.m.frames - 1, R0)]; if (!L.m.lies) ease(rows, move(R0, L.m.root), 0, 18); save(name, L, rows);
}
