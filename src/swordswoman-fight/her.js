// What she does: walks, attacks, is hit, gets up. The attacks are the finished moves, picture for picture; only where she stands in them is bent a little towards the robot, and only while a foot is in the air.
import { add, sub, mul, far, len, cross, nrm, qm, qi, qn, turn, slerp, log, exp, ry, rx, soft, clamp, wrap, yawOf, near, mix } from './math.js';
import { NB, WIDTH, at, plants } from './clips.js';
import { makeBody } from './body.js';
import { makeWalk } from './walk.js';
import { ATTACKS, REACH, PRESS } from './data.js';
const place = (r, v) => { const c = Math.cos(r.yaw), n = Math.sin(r.yaw); return [r.x + v[0] * c + v[2] * n, v[1], r.z - v[0] * n + v[2] * c]; }, LEAVE = Object.fromEntries(ATTACKS.map((a) => [a.id, a.leave]));
const NEXT = { combo: [['combo-1', 0], ['combo-2', 1], ['combo-3', 2]], cuts: [['cuts-1', 0]] };

export function makeHer(info, clips, events) {
  const body = makeBody(info), walk = makeWalk(info), B = body.I, toe = [B.toeL, B.toeR], root = { x: 0, z: 0, yaw: 0 }, b0 = new Float32Array(WIDTH), b1 = new Float32Array(WIDTH); for (const m of Object.values(clips)) { m.plants = plants(m, toe); m.to = m.time; }
  const S = { mode: 'free', move: null, t: 0, press: null, struck: new Set(), stretch: 0, lastStretch: 0, out: null, down: false, safe: 0, aim: 0, missed: false }, FT = { L: {}, R: {} }, feet = { L: null, R: null };
  const standing = (m, i, t) => m.plants[i].find(([a, b]) => t >= a - 1e-4 && t <= b + 1e-4), lands = (m, i, t) => m.plants[i].find(([a]) => a > t)?.[0];

  // ---------- feet during a finished move: each keeps its own distance from where the move has it, and loses it only while it is in the air
  const shown = (s) => body.feetOf(body.out, s);
  function feetFrom(m, t) { for (const [i, s] of ['L', 'R'].entries()) { const f = body.feetOf(b0, s), d = shown(s), w = place(root, f.ball), qw = qm(ry(root.yaw), f.q), y = wrap(yawOf(d.q) - yawOf(qw)); FT[s] = { o: [d.ball[0] - w[0], d.ball[2] - w[2]], y, h: d.ball[1] - w[1], hv: 0, r: log(qm(d.q, qi(qm(ry(y), qw)))), rv: [0, 0, 0], tr: log(qm(d.toe, qi(qm(ry(y), qm(ry(root.yaw), f.toe))))), trv: [0, 0, 0], sw: null, mend: null }; } }
  const spring = (x, v, w, dt) => { const y = v + w * x, e = Math.exp(-w * dt); return [(x + y * dt) * e, (v - y * w * dt) * e]; };
  function feetOn(m, t, old, dt) {
    for (const [i, s] of ['L', 'R'].entries()) {
      const F = FT[s], f = body.feetOf(b0, s), w = place(root, f.ball), down = standing(m, i, t) && !F.mend, O = FT[s === 'L' ? 'R' : 'L'], oi = 1 - i; [F.h, F.hv] = spring(F.h, F.hv, 22, dt); for (const k of ['r', 'tr']) for (let c = 0; c < 3; c++) [F[k][c], F[k + 'v'][c]] = spring(F[k][c], F[k + 'v'][c], 18, dt);
      let up = 0, tip = 0; if (down) {
        const was = place(old, f.ball); F.o[0] += was[0] - w[0]; F.o[1] += was[2] - w[2]; F.y = wrap(F.y + old.yaw - root.yaw); F.sw = null; const e = Math.hypot(...F.o), run = standing(m, i, t), other = standing(m, oi, t);
        if ((e > .07 || Math.abs(F.y) > .3) && !O.mend && other && other[1] - t > .1 && run[1] - t > .12 && !m.lying) F.mend = { t: 0, dur: clamp(.13 + e * .12, .13, .22), o: [...F.o], y: F.y, h: clamp(.035 + e * .07, .035, .1) };
      } else if (F.mend) { const M = F.mend; M.t += dt; const k = soft(M.t / M.dur); F.o = M.o.map((q) => q * (1 - k)); F.y = M.y * (1 - k); up = M.h * Math.sin(Math.PI * Math.min(1, M.t / M.dur)); tip = .3 * Math.sin(Math.PI * Math.min(1, M.t / M.dur)) * (1 - M.t / M.dur); if (M.t >= M.dur) { F.mend = null; F.o = [0, 0]; F.y = 0; } }
      else { F.sw ??= { from: t, to: lands(m, i, t) ?? t + .22, o: [...F.o], y: F.y }; const k = soft((t - F.sw.from) / Math.max(.05, F.sw.to - F.sw.from)); F.o = F.sw.o.map((q) => q * (1 - k)); F.y = F.sw.y * (1 - k); }
      const yq = ry(F.y), rq = ry(root.yaw); feet[s] = { ball: [w[0] + F.o[0], Math.max(.012, w[1] + F.h + up), w[2] + F.o[1]], q: qn(qm(exp(F.r), qm(yq, qm(rq, tip ? qm(f.q, rx(tip)) : f.q)))), toe: qn(qm(exp(F.tr), qm(yq, qm(rq, f.toe)))), air: !down };
    }
  }

  // ---------- changing from one thing to another
  function start(name, t = 0, quick = 14) {
    const m = clips[name]; at(m, t, b0); at(m, t - 1 / 60, b1); body.change(b0, b1, root, quick); S.mode = 'move'; S.move = m; S.t = t; feetFrom(m, t);
  }
  /** Where a move has to begin so that her hips are where they are now. */
  function rootFor(m, t, yaw) { const h = body.P('pelvis'); at(m, t, b0); const c = Math.cos(yaw), n = Math.sin(yaw), x = b0[0], z = b0[2]; Object.assign(root, { yaw, x: h[0] - x * c - z * n, z: h[2] + x * n - z * c }); }
  function attack(id, enemy) {
    const face = S.mode === 'free' ? walk.root.yaw : root.yaw; if (S.mode === 'free') Object.assign(root, walk.root); else rootFor(clips[id], 0, face); Object.assign(S, { id, struck: new Set(), on: false, out: null, stretch: 0, missed: false, blow: -1, v: S.mode === 'free' ? [...walk.v] : [0, 0], lastStretch: 0, tail: false }); start(id, 0, 15); events.attack?.(id);
  }
  function free(quick = 9) { const c = Math.cos(root.yaw), n = Math.sin(root.yaw), h = body.P('pelvis'), r = S.move ? { yaw: root.yaw, x: h[0], z: h[2] } : { ...root }, f = {}; for (const s of 'LR') { const d = shown(s); f[s] = { x: d.ball[0], z: d.ball[2], yaw: yawOf(d.q), up: d.ball[1] - .022 }; } const v = body.last, u = [(h[0] - v[0]) * 60, (h[2] - v[2]) * 60]; walk.begin(r, f, Math.hypot(...u) > .5 ? u.map((q) => clamp(q, -2, 2)) : [0, 0]); const a = walk.step([0, 0], false, r.yaw, 1e-4); Object.assign(root, walk.root); body.change(a, a, root, quick); for (const s of 'LR') { const g = place2(a, s), d = shown(s); FT[s] = { h: d.ball[1] - g.ball[1], hv: 0, r: log(qm(d.q, qi(g.q))), rv: [0, 0, 0], tr: log(qm(d.toe, qi(g.toe))), trv: [0, 0, 0] }; } S.mode = 'free'; S.move = null; S.id = null; S.down = false; }
  const place2 = (a, s) => { const f = body.feetOf(a, s); return { ball: place(root, f.ball), q: qm(ry(root.yaw), f.q), toe: qm(ry(root.yaw), f.toe) }; };
  function hurt(kind, from) {          // she is hit: whatever she was doing ends here, with the speed it had
    if (S.down || S.safe > 0) return false; const m = clips[kind], t = m.hits[0].t, h = body.P('pelvis'), yaw = Math.atan2(from[0] - h[0], from[2] - h[2]); rootFor(m, t, yaw); Object.assign(S, { id: kind, struck: new Set(), press: null, stretch: 0 }); start(kind, t, kind === 'light' ? 20 : 16); S.down = kind === 'fall'; return true;
  }

  // ---------- the distance: bends where she stands in the move, before each blow
  function reachFor(m, enemy, dt) {
    if (!enemy || S.tail || !LEAVE[S.id]) return; const k = m.hits.findIndex((h) => h.t - REACH.until > S.t); if (k < 0) return; const h = m.hits[k], from = k ? m.hits[k - 1].t + .1 : REACH.from, to = h.t - REACH.until; if (S.t < from) return; if (S.blow !== k) { S.blow = k; S.stretch = 0; }
    const left = h.t - S.t, e = enemy.place(left), p = body.P('pelvis'), pel = [p[0], 0, p[2]], dist = Math.hypot(e[0] - p[0], e[2] - p[2]), f0 = soft((S.t - dt - from) / (to - from)), f1 = soft((S.t - from) / (to - from)), share = f0 > .999 ? 1 : (f1 - f0) / (1 - f0), old = { ...root };
    const want = place(root, [h.robot[0], 0, h.robot[1]]), a0 = Math.atan2(want[0] - p[0], want[2] - p[2]), a1 = Math.atan2(e[0] - p[0], e[2] - p[2]), dy = clamp(wrap(a1 - a0) * share, -REACH.turn * dt, REACH.turn * dt), c = Math.cos(dy), n = Math.sin(dy), rx_ = root.x - p[0], rz_ = root.z - p[2]; if (dist < REACH.see) { root.yaw = wrap(root.yaw + dy); root.x = p[0] + rx_ * c + rz_ * n; root.z = p[2] - rx_ * n + rz_ * c; }
    if (enemy.lying) return; const w2 = place(root, [h.robot[0], 0, h.robot[1]]), dir = [Math.sin(a1), Math.cos(a1)], err = (e[0] - w2[0]) * dir[0] + (e[2] - w2[2]) * dir[1]; S.err = err; if (k === 0 && !S.on) { S.on = true; enemy.give?.(err, left, dir); }
    const all = err + S.stretch; if (all > REACH.on + REACH.round * .5) return; const goal = clamp(all, -REACH.back, REACH.on) - S.stretch, d = clamp(goal * share, -REACH.speed * dt, REACH.speed * dt); root.x += dir[0] * d; root.z += dir[1] * d; S.stretch += d; S.lastStretch = S.stretch;
  }

  /** One small step of time. want, run, face: what the player asks; enemy: where the robot is and will be. */
  function step(dt, want, run, face, enemy) {
    S.safe = Math.max(0, S.safe - dt); if (S.press && (S.press.age += dt) > PRESS) S.press = null; const walking = Math.hypot(...want) > .05;
    if (S.mode === 'free') {
      if (S.press) { const id = S.press.id; S.press = null; attack(id, enemy); } else { const a = walk.step(want, run, face, dt); Object.assign(root, walk.root); for (const s of 'LR') { const g = place2(a, s), F = FT[s]; if (F.r) { [F.h, F.hv] = spring(F.h, F.hv, 20, dt); for (const k of ['r', 'tr']) for (let c = 0; c < 3; c++) [F[k][c], F[k + 'v'][c]] = spring(F[k][c], F[k + 'v'][c], 16, dt); g.ball[1] = Math.max(.012, g.ball[1] + F.h); g.q = qn(qm(exp(F.r), g.q)); g.toe = qn(qm(exp(F.tr), g.toe)); } feet[s] = { ...g, air: walk.gait.feet[s].air }; } return body.pose(a, root, feet, dt); }
    }
    // after the sweep she gathers herself more slowly than in the clip
    let m = S.move; const t0 = S.t, end = m.hits.at(-1)?.t ?? 9; S.t += dt * (S.id === 'sweep' ? mix(1, .55, soft((S.t - end - .18) / .12)) : 1); const old = { ...root };
    // a press during a blow carries the combo on; without one she goes back to her guard from there
    const ends = NEXT[S.id]; if (ends && m.name === S.id) for (const [end, i] of ends) { const stop = m.stops?.[end] ?? clips[S.id].stops?.[end]; if (stop && t0 < stop && S.t >= stop) { if (S.press?.id === S.id) S.press = null; else { m = S.move = clips[end]; S.tail = true; S.stop = stop; S.cut = i; } } }
    if (S.tail && S.press?.id === S.id && S.t < S.stop + .11 && S.stop) { const i = NEXT[S.id].findIndex(([, k]) => k === S.cut); if (i >= 0) { S.press = null; S.tail = false; start(S.id, S.t, 16); m = S.move; } }          // a press that comes a moment late still goes on
    if (S.v) { const e = Math.exp(-9 * dt); S.v = S.v.map((q) => q * e); if (LEAVE[S.id] && S.t < (m.hits[0]?.t ?? 0)) { root.x += S.v[0] * dt * .55; root.z += S.v[1] * dt * .55; } }
    reachFor(m, enemy, dt); at(m, S.t, b0); feetOn(m, S.t, old, dt); const o = body.pose(b0, root, feet, dt);
    const lastBlow = S.tail ? S.stop - .1 : (clips[S.id].hits.at(-1)?.t ?? 0), done = S.t >= m.time - 1e-3;
    if (LEAVE[S.id]) { if (S.t > lastBlow + LEAVE[S.id] && S.press) { const id = S.press.id; S.press = null; attack(id, enemy); } else if (done || (walking && S.t > lastBlow + LEAVE[S.id] + .06)) free(); }
    else if (S.id === 'fall' && done) { S.lie = (S.lie ?? 0) + dt; if (S.lie > .35) { S.lie = 0; if (clips.up) { S.id = 'up'; rootFor(clips.up, 0, root.yaw); start('up', 0, 7.5); S.safe = 9; } else free(); } } else if (S.id === 'up') { if (done || (walking && S.t > m.time - .2)) { S.safe = .6; free(); } } else if (S.id !== 'fall' && (done || (S.t > m.hits[0].t + (S.id === 'heavy' ? .62 : .34) && (walking || S.press)))) free(7);
    return o;
  }
  const press = (id) => { S.press = { id, age: 0 }; };
  function put(x, z, yaw) { Object.assign(root, { x, z, yaw }); const f = {}; for (const [s, h] of [['L', [.11, 0, .27]], ['R', [-.13, 0, -.21]]]) { const p = place(root, h); f[s] = { x: p[0], z: p[2], yaw: yaw + (s === 'L' ? .14 : -.66), up: 0 }; } walk.begin(root, f); S.mode = 'free'; S.move = null; S.press = null; S.down = false; }
  /** The blow that may land now, and with what. */
  function danger() { if (S.mode !== 'move' || !LEAVE[S.id] || S.tail) return null; const m = S.move, i = m.hits.findIndex((h, k) => !S.struck.has(k) && S.t > h.t - .11 && S.t < h.t + .11); return i < 0 ? null : { i, id: S.id, hit: m.hits[i], kind: m.hits[i].kind, last: i === m.hits.length - 1 }; }
  return { S, root, body, walk, step, press, put, hurt, danger, place: (v) => place(root, v), get v() { return S.mode === 'free' ? walk.v : [0, 0]; } };
}
