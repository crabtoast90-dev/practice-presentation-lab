// From a move and a moment to where every part of her is. No picture in here: the page, the cloak and the checks all ask this.
import { Matrix4, Quaternion, Vector3 } from 'three';
import { LAG, LENGTH, TIMES } from './times.js';
import { FEET, LAGS, MOVES, STANCE } from './moves.js';

const D = Math.PI / 180, V = (x = 0, y = 0, z = 0) => new Vector3(x, y, z), X = V(1), Y = V(0, 1), Z = V(0, 0, 1);
const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), soft = (x) => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
const about = (axis, a) => new Quaternion().setFromAxisAngle(axis, a);
const turn = (yaw, pitch, roll) => about(Y, yaw * D).multiply(about(X, pitch * D)).multiply(about(Z, roll * D));
const GROUP = { px: 'hips', py: 'hips', pz: 'hips', hy: 'hips', hp: 'hips', hr: 'hips', lh: 'hips', rh: 'hips', cy: 'chest', cp: 'chest', cr: 'chest', ly: 'head', lp: 'head', ga: 'arms', gz: 'arms', gr: 'arms', el: 'arms', er: 'arms', tilt: 'arms', dr: 'arms', be: 'blade', ba: 'blade' };
const FIST = V(.090, -.028, 0), HOLD = { R: .062, L: -.062 };                     // the wrist seen from the grip, and where each hand holds the handle
const REACH = .985;

/** A curve through the keys that never swings past them. */
function curve(k) {
  const n = k.length, h = [], d = [], m = Array(n).fill(0);
  for (let i = 0; i < n - 1; i++) { h[i] = k[i + 1][0] - k[i][0]; d[i] = (k[i + 1][1] - k[i][1]) / h[i]; }
  for (let i = 1; i < n - 1; i++) if (d[i - 1] * d[i] > 0) { const a = 2 * h[i] + h[i - 1], b = h[i] + 2 * h[i - 1]; m[i] = (a + b) / (a / d[i - 1] + b / d[i]); }
  return (t) => {
    if (t <= k[0][0]) return k[0][1]; if (t >= k[n - 1][0]) return k[n - 1][1];
    let i = 0; while (t > k[i + 1][0]) i++; const s = (t - k[i][0]) / h[i], q = 1 - s;
    return k[i][1] * (1 + 2 * s) * q * q + m[i] * h[i] * s * q * q + k[i + 1][1] * s * s * (3 - 2 * s) - m[i + 1] * h[i] * s * s * q;
  };
}

const CURVES = {};
export function build(name, mv = MOVES[name]) {
  const T = TIMES[name], c = {}; for (const k of mv.keys) if (T[k.at] === undefined) throw Error(`${name}: no time called ${k.at}`);
  for (const ch of Object.keys(STANCE)) c[ch] = curve(mv.keys.filter((k) => ch in k).map((k) => [T[k.at], k[ch]]));
  CURVES[name] = c;
}
Object.keys(MOVES).forEach((n) => build(n));

function channels(move, t) {
  if (move.free) return { ...STANCE, breath: 0, ...move.free };
  if (move === 'stance') {    // one breath: hips sink and drift to the back foot, then the chest fills, then the arms and the sword, each a little after the last; all are back at zero when it starts over
    const w = t / LENGTH.stance * 2 * Math.PI, wave = (late) => (1 - Math.cos(w - late * (1 - Math.cos(w)))) / 2, h = wave(0), b = wave(.25), a = wave(.5), S = STANCE;
    return { ...S, py: S.py - .024 * h, px: S.px - .012 * h, pz: S.pz - .028 * h, hr: S.hr + 1.5 * h, hy: S.hy - 2.5 * h, cp: S.cp - 7 * b, cr: S.cr + 1.5 * b, cy: S.cy + 3 * b, ga: S.ga + 5 * a, gr: S.gr + .016 * a, be: S.be + 8 * a, ba: S.ba + 3 * a, lp: S.lp + 2 * b, ly: S.ly - 3 * a, breath: b };
  }
  const c = CURVES[move], k = LAGS[move], out = { breath: 0 }; for (const ch in GROUP) out[ch] = c[ch](t - LAG[GROUP[ch]] * k); return out;
}

function foot(move, side, t) {
  if (move.feet) return { lift: 0, tip: 0, ...move.feet[side] };
  let at = { ...FEET[side] }, lift = 0, tip = 0;
  if (move !== 'stance') for (const s of MOVES[move].steps) {
    if (s.foot !== side) continue; const a = TIMES[move][s.off], b = TIMES[move][s.on]; if (t <= a) break;
    const u = clamp((t - a) / (b - a), 0, 1), e = u * u * u * (u * (6 * u - 15) + 10); at = { x: at.x + (s.x - at.x) * e, z: at.z + (s.z - at.z) * e, yaw: at.yaw + (s.yaw - at.yaw) * e };
    if (u < 1) { lift = s.lift * Math.sin(Math.PI * u) ** 1.0 * soft(Math.min(u, 1 - u) * 6); tip = (s.tip ?? 16) * Math.sin(2 * Math.PI * u) * (u < .5 ? 1 : .7) * soft(Math.min(u, 1 - u) * 6); }
  }
  return { ...at, lift, tip };
}

const frame = (d, n) => { const z = n.clone().addScaledVector(d, -n.dot(d)).normalize(); return new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(d, z, d.clone().cross(z))); };   // first axis along the limb, second along its hinge
const perp = (v, d) => v.clone().addScaledVector(d, -v.dot(d));

/** Two-bone limb: where the middle joint goes. */
function bend(a, c, l1, l2, pole) {
  const u = c.clone().sub(a), d = clamp(u.length(), Math.abs(l1 - l2) + 1e-4, l1 + l2 - 1e-5); u.normalize(); const x = (l1 * l1 - l2 * l2 + d * d) / (2 * d), v = perp(pole, u).normalize();
  return a.clone().addScaledVector(u, x).addScaledVector(v, Math.sqrt(Math.max(0, l1 * l1 - x * x)));
}

export function makeRig(info) {
  const ix = Object.fromEntries(info.bones.map((n, i) => [n, i])), rest = info.rest.map((p) => V(...p)), R = (n) => rest[ix[n]], len = (a, b) => R(a).distanceTo(R(b));
  const L = { up: len('uarmL', 'farmL'), lo: len('farmL', 'handL'), th: len('thighL', 'shinL'), sh: len('shinL', 'footL') };
  const restFrame = {}; for (const s of 'LR') { const f = (a, b, fwd) => { const d = R(b + s).clone().sub(R(a + s)).normalize(); return frame(d, d.clone().cross(fwd)); }; restFrame['uarm' + s] = f('uarm', 'farm', Z); restFrame['farm' + s] = f('farm', 'hand', Z); restFrame['thigh' + s] = f('thigh', 'shin', V(0, 0, -1)); restFrame['shin' + s] = f('shin', 'foot', V(0, 0, -1)); }

  /** Everything at time t: pos and rot of every bone, the sword, and what the checks want to know. */
  function pose(move, t) {
    const c = channels(move, t), pos = {}, rot = {}, note = { short: 0, sink: 0 };
    // ---- feet first, then the hips, no further from the feet than the legs are long
    const feet = {}, hipsRot = turn(c.hy, c.hp, c.hr), base = R('pelvis').clone().add(V(c.px, c.py, c.pz + .02));
    for (const s of 'LR') {
      const f = foot(move, s, t), heel = (s === 'L' ? c.lh : c.rh) + f.tip, flat = about(Y, f.yaw * D), q = flat.clone().multiply(about(X, Math.max(heel, f.lift > 0 ? heel : 0) * D)), ball = V(f.x, R('toe' + s).y + f.lift, f.z);
      if (heel < 0 && f.lift > 0) ball.y += .10 * Math.sin(-heel * D);
      feet[s] = { q, flat, ball, ankle: ball.clone().add(R('foot' + s).clone().sub(R('toe' + s)).applyQuaternion(q)), yaw: f.yaw, lift: f.lift };
    }
    for (let i = 0; i < 4; i++) for (const s of 'LR') { const h = R('thigh' + s).clone().sub(R('pelvis')).applyQuaternion(hipsRot).add(base), v = feet[s].ankle.clone().sub(h), over = v.length() - (L.th + L.sh) * .992; if (over > 0) { base.addScaledVector(v.normalize(), over); note.sink = Math.max(note.sink, over); } }
    pos.pelvis = base; rot.pelvis = hipsRot;
    const chestRot = turn(c.cy, c.cp, c.cr); rot.chest = chestRot; rot.spine = hipsRot.clone().slerp(chestRot, .5);
    pos.spine = R('spine').clone().sub(R('pelvis')).applyQuaternion(hipsRot.clone().slerp(chestRot, .15)).add(base); pos.chest = R('chest').clone().sub(R('spine')).applyQuaternion(rot.spine).add(pos.spine);
    const on = (n) => R(n).clone().sub(R('chest')).applyQuaternion(chestRot).add(pos.chest);
    pos.neck = on('neck'); rot.head = chestRot.clone().slerp(turn(c.ly, c.lp, 0), .88); rot.neck = chestRot.clone().slerp(rot.head, .5); pos.head = R('head').clone().sub(R('neck')).applyQuaternion(rot.neck).add(pos.neck);
    // ---- the sword: hands on an arc about the shoulders, blade by its own angle
    const lean = about(Z, c.tilt * D), mid = on('uarmL').add(on('uarmR')).multiplyScalar(.5), arc = (e, z) => V(0, Math.sin(e * D), Math.cos(e * D)).applyQuaternion(about(Y, z * D)).applyQuaternion(lean);
    const grip = mid.clone().addScaledVector(arc(c.ga - 90, c.gz), c.gr), blade = arc(c.be, c.ba);
    const chestPoint = mid.clone().add(V(0, -c.dr, -.04).applyQuaternion(chestRot));
    const clav = (s, hand) => { const k = s === 'L' ? 1 : -1, sh = on('uarm' + s), d = hand.clone().sub(sh).normalize(), up = soft((d.y + .35) / 1.25), fwd = clamp(d.clone().applyQuaternion(chestRot.clone().invert()).x * -k, -.2, 1); const q = chestRot.clone().multiply(about(Z, k * 24 * D * up)).multiply(about(Y, -k * 14 * D * (.35 + fwd * .65))); return { q, at: on('clav' + s), sh: R('uarm' + s).clone().sub(R('clav' + s)).applyQuaternion(q).add(on('clav' + s)) }; };
    let arms, swordRot;
    for (let round = 0; round < 6; round++) {
      const back = perp(chestPoint.clone().sub(grip), blade).normalize(); swordRot = new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(back.clone().negate(), blade, back.clone().negate().cross(blade)));
      arms = {};
      for (const s of 'LR') {
        const k = s === 'L' ? 1 : -1, hold = grip.clone().addScaledVector(blade, HOLD[s]), C = clav(s, hold), sh = C.sh, swing = (s === 'L' ? c.el : c.er) * D;
        const high = soft((hold.y - sh.y + .12) / .45), pole = V(k * (.55 + .55 * high), -1 + .95 * high, -.25 + .55 * high).applyQuaternion(chestRot), axis = hold.clone().sub(sh).normalize(); pole.applyAxisAngle(axis, -k * swing);
        let cuff = back.clone(), wrist, elbow, handRot;
        for (let i = 0; i < 3; i++) {
          if (elbow) { const w = perp(elbow.clone().sub(hold), blade), a = clamp(Math.atan2(back.clone().cross(w).dot(blade), back.dot(w)), -1.05, 1.05) * soft(w.length() / .08); cuff = back.clone().applyAxisAngle(blade, a); }
          handRot = new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(cuff, blade, cuff.clone().cross(blade))); wrist = FIST.clone().applyQuaternion(handRot).add(hold); elbow = bend(sh, wrist, L.up, L.lo, pole);
        }
        arms[s] = { ...C, wrist, elbow, handRot, over: wrist.distanceTo(sh) - (L.up + L.lo) * REACH };
      }
      if (round === 5 || (arms.L.over <= 1e-4 && arms.R.over <= 1e-4)) break;
      for (const s of 'LR') { const a = arms[s]; if (a.over > 0) { grip.addScaledVector(a.sh.clone().sub(a.wrist).normalize(), a.over * 1.05); note.short = Math.max(note.short, a.over); } }
    }
    for (const s of 'LR') {
      const a = arms[s], u = a.elbow.clone().sub(a.sh).normalize(), f = a.wrist.clone().sub(a.elbow).normalize(), n = u.clone().cross(f); if (n.lengthSq() < 1e-8) n.copy(X); n.normalize();
      pos['clav' + s] = a.at; rot['clav' + s] = a.q; pos['uarm' + s] = a.sh; rot['uarm' + s] = frame(u, n).multiply(restFrame['uarm' + s].clone().invert());
      const inPlane = n.clone().cross(f), b = perp(blade, f), tw = Math.atan2(inPlane.clone().cross(b).dot(f), inPlane.dot(b)) * soft(b.length() / .3); a.twist = tw;
      pos['farm' + s] = a.elbow; rot['farm' + s] = about(f, clamp(tw, -1.7, 1.7) * .55).multiply(frame(f, n)).multiply(restFrame['farm' + s].clone().invert());
      pos['hand' + s] = a.wrist; rot['hand' + s] = rot['farm' + s].clone();
      a.hinge = n; a.bendAngle = Math.PI - Math.acos(clamp(u.dot(f), -1, 1)); a.wristBend = Math.acos(clamp(f.dot(FIST.clone().negate().normalize().applyQuaternion(a.handRot)), -1, 1)) / D;
      // legs
      const F = feet[s], hip = R('thigh' + s).clone().sub(R('pelvis')).applyQuaternion(hipsRot).add(base), toes = V(0, 0, 1).applyQuaternion(F.flat), hf = V(0, 0, 1).applyQuaternion(hipsRot), pole = toes.multiplyScalar(.7).add(hf.multiplyScalar(.3)).add(V(s === 'L' ? .12 : -.12, .15, 0)), knee = bend(hip, F.ankle, L.th, L.sh, pole), tu = knee.clone().sub(hip).normalize(), ts = F.ankle.clone().sub(knee).normalize(), side = perp(pole, F.ankle.clone().sub(hip).normalize()).normalize(), kn = side.clone().cross(tu).lengthSq() > 1e-6 ? tu.clone().cross(ts) : X.clone();
      const hinge = F.ankle.clone().sub(hip).normalize().cross(side).negate().normalize(); if (kn.dot(hinge) < 0) kn.negate(); kn.lerp(hinge, .5).normalize();
      pos['thigh' + s] = hip; rot['thigh' + s] = frame(tu, kn).multiply(restFrame['thigh' + s].clone().invert()); pos['shin' + s] = knee; rot['shin' + s] = frame(ts, kn).multiply(restFrame['shin' + s].clone().invert());
      pos['foot' + s] = F.ankle; rot['foot' + s] = F.q; pos['toe' + s] = F.ball; rot['toe' + s] = F.lift > 0 ? F.flat.clone().slerp(F.q, soft(F.lift / .05)) : F.flat;
      const half = (h, a1, b1) => { pos[h + s] = pos[b1 + s] ; rot[h + s] = rot[a1].clone().slerp(rot[b1 + s], .5); }; half('shH', 'clav' + s, 'uarm'); half('elH', 'uarm' + s, 'farm'); half('hiH', 'pelvis', 'thigh'); half('knH', 'thigh' + s, 'shin');
    }
    return { pos, rot, sword: { pos: grip, rot: swordRot }, hands: Object.fromEntries([...'LR'].map((s) => [s, { pos: grip.clone().addScaledVector(blade, HOLD[s]), rot: arms[s].handRot, bend: arms[s].bendAngle / D, wrist: arms[s].wristBend, twist: arms[s].twist / D }])), feet, note, channels: c };
  }
  return { pose, rest: R, ix, L, bones: info.bones, HOLD, FIST };
}
export { LENGTH, TIMES };
