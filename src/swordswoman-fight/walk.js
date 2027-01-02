// Standing, walking and running, made in code on her own skeleton: hips, trunk and sword follow from where the feet are in their step. The sword is carried by both hands, in the guard while she walks, low and behind her when she runs.
import { makeRig } from '../swordswoman/pose.js';
import { STANCE } from '../swordswoman/moves.js';
import { LENGTH } from '../swordswoman/times.js';
import { WALK } from './data.js';
import { NB, WIDTH } from './clips.js';
import { makeGait } from './gait.js';
import { clamp, soft, mix, wrap, RAD } from './math.js';
const HOME = { L: { x: .11, z: .27, yaw: 8 }, R: { x: -.13, z: -.21, yaw: -38 } };
const TAIL = { ga: 27, gz: -46, gr: .40, be: -14, ba: -158, tilt: 0, dr: .10, el: 8, er: -4 };          // the run: hands at her right hip, the blade behind her

export function makeWalk(info) {
  const rig = makeRig(info), bones = info.bones, base = new Float32Array(WIDTH), gait = makeGait({ pace: [WALK.speed, WALK.run], period: WALK.period, duty: WALK.duty, lift: WALK.lift, heel: WALK.heel, toe: WALK.toe, home: (s, run, lead) => { const h = HOME[s], m = clamp(moving, 0, 1), k = mix(1, .18, m * Math.abs(Math.cos(lead))) * (1 - run), side = s === 'L' ? 1 : -1; return { x: mix(h.x, side * .065, Math.max(run, m * .45)), z: h.z * k, yaw: mix(h.yaw, s === 'L' ? 3 : -5, Math.max(run, m * .75)) + clamp(lead / RAD, -40, 40) * m * (1 - run) * .45 }; } });
  let yv = 0, t = 0, moving = 0, v = [0, 0], runK = 0, lean = [0, 0], a0 = [0, 0]; const root = { x: 0, z: 0, yaw: 0 };
  function begin(r, feet, vel = [0, 0]) { Object.assign(root, r); v = [...vel]; moving = clamp(Math.hypot(...v) / WALK.speed, 0, 1); gait.begin(feet.L, feet.R); t = 0; yv = 0; runK = 0; lean = [0, 0]; }
  /** want: [x, z] of the wish in the world, 0 to 1 long; face: which way she looks. */
  function step(want, running, face, dt) {
    const wl = Math.min(1, Math.hypot(...want)), goal = wl < .05 ? [0, 0] : want.map((q) => q / Math.hypot(...want) * (running ? WALK.run : WALK.speed * mix(.6, 1, wl))), rate = wl < .05 ? WALK.stop : WALK.gain, dv = [goal[0] - v[0], goal[1] - v[1]], dl = Math.hypot(...dv), k = dl > 1e-6 ? Math.min(1, rate * dt / dl) : 0, acc = dv.map((q) => q * k / dt); v = v.map((q, i) => q + dv[i] * k); root.x += v[0] * dt; root.z += v[1] * dt;
    const e = wrap(face - root.yaw); { const w = WALK.turn * mix(1.7, .95, runK); yv += (w * w * e - 2 * w * yv) * dt / (1 + 2 * w * dt); root.yaw += yv * dt; } const sp = Math.hypot(...v); moving += (clamp(sp / WALK.speed, 0, 1) - moving) * (1 - Math.exp(-12 * dt)); runK += ((running && wl > .05 ? 1 : 0) * clamp((sp - .6) / 2, 0, 1) - runK) * (1 - Math.exp(-(running ? 9 : 11) * dt)); lean = lean.map((q, i) => q + (acc[i] - q) * (1 - Math.exp(-8 * dt)));
    const f = gait.step(root, v, wl > .05, dt); t += dt; draw(f, sp); return base;
  }
  function draw(f, sp) {
    const w = t / LENGTH.stance * 2 * Math.PI, wave = (late) => (1 - Math.cos(w - late * (1 - Math.cos(w)))) / 2, q = 1 - moving, h = wave(0) * q * 2.3, b = wave(.25) * q * 2.2, a = wave(.5) * q * 2.3, slow = Math.sin(t * .83) * q, slow2 = Math.sin(t * .57 + 1) * q, S = STANCE, c = Math.cos(root.yaw), n = Math.sin(root.yaw), loc = (x, z) => [x * c - z * n, x * n + z * c], dir = sp > .05 ? loc(v[0] / sp, v[1] / sp) : [0, 1], fwd = dir[1] * moving, sideways = dir[0] * moving, al = loc(...lean), R = runK;
    const ph = gait.phase, duty = gait.duty(), mid = (1 - duty) / 2, two = Math.cos(4 * Math.PI * (ph - mid)), twoLate = Math.cos(4 * Math.PI * (ph - mid - .07)), swingL = Math.cos(2 * Math.PI * (ph - (1 - duty))), over = Math.cos(2 * Math.PI * (ph - mid)), M = moving * (gait.going ? 1 : .5), W = M * (1 - R), U = M * R;
    const feet = {}; for (const s of 'LR') { const g = f[s], l = loc(g.x - root.x, g.z - root.z); feet[s] = { x: l[0], z: l[1], yaw: wrap(g.yaw - root.yaw) / RAD, lift: g.lift, tip: g.tip }; }
    // hips stay between the feet when she only shuffles round
    const cx = (feet.L.x + feet.R.x) / 2 * .35 * q, cz = ((feet.L.z + feet.R.z) / 2 - .03) * .45 * q;
    const free = { ...S, py: S.py - .024 * h - .022 * moving + W * .014 * two - U * (.03 + .034 * two), px: S.px - .012 * h + .032 * slow - over * (W * .022 + U * .012) + cx, pz: S.pz - .028 * h + cz + .05 * U, hy: mix(S.hy, -12, R) + 2.5 * -h + moving * 6 * (1 - R) - swingL * fwd * mix(6, 11, R) + sideways * 9 * (1 - R), hp: S.hp + 3 * W * fwd + 7 * U, hr: S.hr + 1.5 * h + 1.2 * slow + over * (W * 2.6 + U * 3.5),
      cy: mix(S.cy, -20, R) + 3 * b + moving * 4 * (1 - R) + swingL * fwd * mix(8, 15, R), cp: S.cp - 7 * b + 3 * W * fwd + 15 * U + clamp(al[1], -9, 9) * .9 + U * 2 * twoLate, cr: S.cr + 1.5 * b - 1.4 * slow + sideways * 2 - clamp(al[0], -9, 9) * .8 - over * 2.2 * W, ly: S.ly - 2 * a + 4 * slow2 + sideways * 4, lp: S.lp + 2 * b + 3 * U, lh: S.lh * q, rh: S.rh * q };
    const arm = (k, lo) => mix(S[k], TAIL[k], R) + lo; Object.assign(free, { ga: arm('ga', 5 * a + W * 6 * twoLate + U * 5 * twoLate), gz: arm('gz', swingL * (W * 8 + U * 15) * (fwd + .5 * Math.abs(sideways)) + 2.5 * slow), gr: arm('gr', .016 * a), be: arm('be', 8 * a - 7 * moving * (1 - R) + W * 6 * twoLate + U * 6 * twoLate + 3 * slow2), ba: arm('ba', 3 * a + swingL * W * 5 + 4 * slow - sideways * 6 * W), tilt: S.tilt, dr: S.dr, el: arm('el', 0), er: arm('er', 0) });
    const o = rig.pose({ free, feet }, 0); for (let i = 0; i < NB; i++) { const p = o.pos[bones[i]], r = o.rot[bones[i]]; base.set([p.x, p.y, p.z], i * 3); base.set([r.x, r.y, r.z, r.w], NB * 3 + i * 4); } const g = (x, k) => { base.set([x.pos.x, x.pos.y, x.pos.z], NB * 7 + k * 7); base.set([x.rot.x, x.rot.y, x.rot.z, x.rot.w], NB * 7 + k * 7 + 3); }; g(o.sword, 0); g(o.hands.L, 1); g(o.hands.R, 2);
  }
  return { begin, step, root, base, gait, get v() { return v; }, get run() { return runK; }, get moving() { return moving; } };
}
