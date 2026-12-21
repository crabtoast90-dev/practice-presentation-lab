// Sculpted figures: signed-distance shapes blended together like clay, then meshed.
import { sculpt } from './core.js';
const { hypot, abs, min, max, sin, cos, atan2, sqrt } = Math;
const sm = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k * .25; }, sx = (a, b, k) => -sm(-a, -b, k);
const sph = (x, y, z, X, Y, Z, r) => hypot(x - X, y - Y, z - Z) - r, ell = (x, y, z, X, Y, Z, a, b, c) => { const p = (x - X) / a, q = (y - Y) / b, r = (z - Z) / c, k = hypot(p, q, r); return (k - 1) * min(a, b, c); };
const cap = (x, y, z, A, B, r0, r1 = r0) => { const bx = B[0] - A[0], by = B[1] - A[1], bz = B[2] - A[2], px = x - A[0], py = y - A[1], pz = z - A[2]; const t = max(0, min(1, (px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz))); return hypot(px - bx * t, py - by * t, pz - bz * t) - (r0 + (r1 - r0) * t); };
const box = (x, y, z, X, Y, Z, a, b, c, r = 0) => { const p = abs(x - X) - a + r, q = abs(y - Y) - b + r, s = abs(z - Z) - c + r; return hypot(max(p, 0), max(q, 0), max(s, 0)) + min(max(p, q, s), 0) - r; };
const raven = (x, y, z) => { // perched raven, about .5 tall, facing +z
  let d = ell(x, (y - .26) * .9 + (z) * .35, z - (y - .26) * .3, 0, 0, 0, .1, .19, .12); d = sm(d, sph(x, y, z, 0, .47, .1, .068), .07); d = sm(d, cap(x, y, z, [0, .47, .14], [0, .435, .27], .032, .008), .02); d = min(d, box(x, y + z * .9, z, 0, .02, -.17, .055, .03, .15, .02)); for (const s of [-1, 1]) { const w = ell(x - s * .095, y - .25 + z * .25, z + .03, 0, 0, 0, .028, .19, .13); d = sm(d, w + sin(y * 60 + z * 40) * .004, .02); d = min(d, cap(x, y, z, [s * .05, .1, 0], [s * .05, 0, .02], .015)); } return d;
};
function figure(kind) {
  const K = { anvil: { w: 1.22, hood: 0 }, flame: { w: 1, hood: 0 }, raven: { w: .96, hood: 1 } }[kind], W = K.w;
  return (x, y, z) => {
    const a = atan2(x, z + .02); // robe / surcoat with deep folds
    const t = max(0, min(1, (1.02 - y) / 1.02)), fold = (sin(a * 9 + sin(y * 3) * .8) * .5 + sin(a * 17 + y * 4) * .22) * .034 * t; const R = (.165 + .16 * t * t + .05 * t) * W; let d = hypot(x, z * 1.18) - R - fold; d = max(d, y - 1.08, .0 - y) * .8;
    d = sm(d, ell(x, y, z, 0, 1.23, 0, .215 * W, .27, .145 * W), .09); // chest
    d = sm(d, cap(x, y, z, [0, 1.42, 0], [0, 1.56, .01], .062), .05); d = min(d, max(abs(hypot(x, z * 1.2) - .19 * W) - .02, abs(y - 1.03) - .035)); // belt
    for (const s of [-1, 1]) d = sm(d, ell(x, y, z, s * .235 * W, 1.41, 0, .105 * W, .085, .11), .035);
    // cloak
    const ca = max(0, min(1, (1.45 - y) / 1.4)), cr = (.225 + .20 * ca) * W + sin(a * 13 + y * 1.5) * .022 * ca; const ck = max(abs(hypot(x, z * 1.02) - cr) - .036, y - 1.46, .02 - y, z - .02 + ca * .05 - .03); d = sm(d, ck, .03);
    // head
    d = sm(d, ell(x, y, z, 0, 1.68, .015, .085, .115, .1), .02); if (y > 1.45 && hypot(x, z) < .3) { const X = abs(x); d = sm(d, ell(x, y, z, 0, 1.615, .035, .062, .06, .07), .03); // jaw
      d = sm(d, cap(X, y, z, [0, 1.712, .108], [.05, 1.708, .088], .013, .012), .014); d = sx(d, .018 - hypot(X - .035, (y - 1.688) * 1.3, z - .112), .012); d = sm(d, sph(X, y, z, .035, 1.688, .092, .0135), .004); d = sm(d, cap(x, y, z, [0, 1.705, .108], [0, 1.652, .136], .009, .0145), .012); d = sm(d, ell(X, y, z, .046, 1.655, .078, .02, .022, .02), .02); d = sm(d, ell(x, y, z, 0, 1.624, .106, .026, .008, .012), .008); d = sm(d, ell(x, y, z, 0, 1.612, .102, .022, .008, .012), .006); d = sm(d, sph(x, y, z, 0, 1.578, .088, .02), .02); d = sm(d, ell(X, y, z, .088, 1.68, -.005, .012, .028, .018), .01); }
    if (K.hood) { let h = max(ell(x, y, z, 0, 1.69, -.02, .145, .175, .155), -ell(x, y, z, 0, 1.665, .13, .092, .13, .13)); h = sm(h, cap(x, y, z, [0, 1.8, -.06], [0, 1.72, -.2], .06, .02), .06); d = min(d, h); d = sm(d, max(hypot(x, z) - .19 - (1.56 - y) * .35, abs(y - 1.5) - .05), .05); }
    const arm = (s, E, H, r = .062) => { d = sm(d, cap(x, y, z, [s * .25 * W, 1.38, 0], E, r + .012, r), .04); d = sm(d, cap(x, y, z, E, H, r + .004, r * .72), .025); d = sm(d, sph(x, y, z, ...H, .05), .02); };
    if (kind === 'anvil') { d = min(d, max(ell(x, y, z, 0, 1.72, 0, .107, .125, .12), 1.70 - y)); d = min(d, box(x, y, z, 0, 1.78, 0, .012, .1, .13, .01)); d = sm(d, ell(x, y, z, 0, 1.545, .078, .066, .10, .05) + sin(x * 120 + sin(y * 40)) * .005, .022); arm(-1, [-.36, 1.13, .1], [-.05, 1.08, .3], .072); arm(1, [.36, 1.13, .1], [.05, 1.04, .3], .072); d = min(d, cap(x, y, z, [0, 1.15, .31], [0, .2, .31], .026)); d = min(d, box(x, y, z, 0, .14, .31, .2, .105, .1, .025)); d = min(d, box(x, y, z, 0, .14, .31, .165, .115, .11, .01)); for (const s of [-1, 1]) d = min(d, ell(x, y, z, s * .3, 1.44, 0, .13, .06, .13)); }
    if (kind === 'flame') { d = sm(d, max(ell(x, y, z, 0, 1.70, -.035, .103, .128, .108) + sin(atan2(x, z) * 22 + y * 30) * .005, z - .05 + (1.76 - y) * .25), .012); d = min(d, max(abs(hypot(x, z) - .098) - .012, abs(y - 1.755) - .018)); d = sm(d, cap(x, y, z, [0, 1.66, -.1], [.02, 1.32, -.17], .05, .025), .05); arm(1, [.38, 1.27, .12], [.36, 1.62, .22]); d = min(d, cap(x, y, z, [.36, 1.45, .22], [.36, 1.86, .22], .022, .034)); d = min(d, max(hypot(x - .36, z - .22) - .03 - (y - 1.86) * .8, 1.86 - y, y - 1.95)); const fy = y - 1.95; d = sm(d, hypot(x - .36 + sin(y * 14) * .02, z - .22) - .075 * max(0, 1 - fy / .34) * sqrt(max(0, min(1, (fy + .06) * 9))) + (fy < -.05 || fy > .36 ? .06 : 0), .02); arm(-1, [-.33, 1.1, .02], [-.22, .92, .2]); d = min(d, cap(x, y, z, [-.22, 1.06, .2], [-.22, .9, .2], .018)); d = min(d, box(x, y, z, -.22, .9, .2, .095, .014, .02, .008)); d = min(d, box(x, y, z, -.22, .46, .2, .032, .43, .01, .004)); }
    if (kind === 'raven') { arm(1, [.35, 1.14, .1], [.3, 1.24, .34]); d = min(d, raven((x - .31) / .8, (y - 1.28) / .8, (z - .34) / .8) * .8); arm(-1, [-.33, 1.1, .06], [-.13, 1.08, .24]); d = min(d, box(x - (z - .24) * .0, y, z, -.1, 1.12, .27, .1, .13, .035, .008)); d = sm(d, max(hypot(x, z) - .27 * W - (1.45 - y) * .28 - sin(a * 11) * .016 - ((y * 9) % 1) * .02, abs(y - 1.27) - .17, z - .05), .02); }
    d = min(d, box(x, y, z, 0, .02, .03, .37, .05, .36, .015)); return d;
  };
}
export function makeStatues(q = 1) {
  const o = {}; for (const k of ['anvil', 'flame', 'raven']) { const f = figure(k), hb = (x, y, z, e) => box(x, y, z, 0, 1.72, 0, .185 + e, .2 + e, .235 + e); const B = sculpt((x, y, z) => max(f(x, y, z), -hb(x, y, z, 0)), [-.55, -.04, -.5], [.55, 2.36, .5], .031 * q), H = sculpt((x, y, z) => max(f(x, y, z), hb(x, y, z, .02)), [-.23, 1.46, -.28], [.23, 1.96, .28], .0135 * q * q); const n = B.p.length / 3; o[k] = { p: B.p.concat(H.p), n: B.n.concat(H.n), i: B.i.concat(H.i.map(i => i + n)) }; }
  o.bird = sculpt(raven, [-.25, -.03, -.42], [.25, .6, .35], .02 * q);
  const F = []; for (let i = 0; i < 8; i++) { const t = i / 7, a = 1.32 - t * 1.75, l = .66 - t * .30; F.push([[.15 + .20 * (1 - t), .44 + .12 * (1 - t), -.05], [.15 + .20 * (1 - t) + Math.cos(a) * l * .8, .44 + .12 * (1 - t) + Math.sin(a) * l, -.13 - .05 * t], i]); }
  o.bigbird = sculpt((x, y, z) => { // raven with raised, feathered wings
    let d = raven(x, y, z); const X = abs(x); let w = cap(X, y, z * 1.4, [.06, .36, 0], [.36, .58, -.07], .05, .035); for (const [A, B, i] of F) w = sm(w, cap(X, y, (z - A[2]) * 2.2 + A[2] * 1, A, [B[0], B[1], B[2] * 1.5], .05, .034) * .8, .012); return sm(d, w, .03);
  }, [-.98, -.03, -.42], [.98, 1.3, .35], .021 * q);
  o.block = sculpt((x, y, z) => { let d = box(x, y, z, 0, .1, 0, .42, .1, .28, .02); d = sm(d, max(box(x, y, z, 0, .34, 0, .17 + abs(y - .34) * .55, .2, .13 + abs(y - .34) * .4, .01)), .03); d = min(d, box(x, y, z, .1, .62, 0, .5, .12, .19, .015)); d = min(d, max(hypot((y - .66) * 1, z) - .17 * max(.02, (x + 1.02) / .64), -.99 - x, x + .38, y - .735)); return d; }, [-1.1, -.04, -.35], [.7, .8, .35], .03 * q);
  o.hammer = sculpt((x, y, z) => min(cap(x, y, z, [0, 0, 0], [0, 1.1, 0], .035), box(x, y, z, 0, 1.12, 0, .3, .13, .13, .03)), [-.36, -.06, -.2], [.36, 1.32, .2], .035 * q);
  for (let i = 0; i < 3; i++) o['rock' + i] = sculpt((x, y, z) => { let d = hypot(x / 1.1, y / .8, z) - .75; const s = i * 7; for (let k = 0; k < 9; k++) { const A = s + k * 2.4, B = sin(s + k * 1.7), c = sqrt(1 - B * B * .9); d = max(d, x * cos(A) * c + y * B + z * sin(A) * c - .5 - .12 * sin(k * 3.1 + s)); } return d + sin(x * 9 + s) * sin(y * 11) * sin(z * 10) * .02; }, [-1, -.8, -1], [1, .8, 1], .11 * q);
  o.lion = null; return o;
}
