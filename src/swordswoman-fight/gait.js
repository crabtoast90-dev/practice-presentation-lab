// Steps. A foot that stands is nailed to the floor; it only ever moves while it is in the air, towards where the body will need it. Used by her and by the robot, so neither can slide.
import { clamp, soft, mix, wrap, RAD } from './math.js';
export function makeGait(G) {
  const foot = (x, z, yaw) => ({ x, z, yaw, lift: 0, tip: 0, air: false, sw: null, since: 1 }), feet = { L: foot(0, 0, 0), R: foot(0, 0, 0) }; let ph = 0, going = false, sp = 0, still = 0;
  const other = { L: 'R', R: 'L' };
  function homeAt(s, root, run, lead) { const h = G.home(s, run, lead), c = Math.cos(root.yaw), n = Math.sin(root.yaw); return { x: root.x + h.x * c + h.z * n, z: root.z - h.x * n + h.z * c, yaw: root.yaw + h.yaw * RAD }; }
  function begin(a, b) { Object.assign(feet.L, foot(a.x, a.z, a.yaw)); Object.assign(feet.R, foot(b.x, b.z, b.yaw)); going = false; still = 0; for (const [s, q] of [['L', a], ['R', b]]) if (q.up > .05) { feet[s].sw = { t: 0, dur: .2, x: q.x, z: q.z, yaw: q.yaw, lift: 0, solo: true }; feet[s].air = true; } }
  /** root: where she will be; v: how fast she goes; want: whether she is asked to go. */
  function step(root, v, want, dt) {
    sp = Math.hypot(v[0], v[1]); const run = soft((sp - G.pace[0] * 1.15) / (G.pace[1] - G.pace[0] * 1.15)), P = mix(G.period[0], G.period[1], run) * (sp < G.pace[0] ? 1 + .25 * (1 - sp / G.pace[0]) : 1), duty = mix(G.duty[0], G.duty[1], run), air = P * (1 - duty), stand = P * duty, dx = sp > .05 ? v[0] / sp : Math.sin(root.yaw), dz = sp > .05 ? v[1] / sp : Math.cos(root.yaw), lead = wrap(Math.atan2(dx, dz) - root.yaw);
    const go = want && sp > .12; if (go && !going) { const d = (s) => feet[s].x * dx + feet[s].z * dz; ph = feet.L.air ? (feet.L.sw.t / feet.L.sw.dur) * (1 - duty) : feet.R.air ? .5 + (feet.R.sw.t / feet.R.sw.dur) * (1 - duty) : d('L') < d('R') ? 0 : .5; } going = go; if (go) ph = (ph + dt / P) % 1;
    for (const s of 'LR') {
      const f = feet[s], o = feet[other[s]], u = s === 'L' ? ph : (ph + .5) % 1; f.since += dt;
      if (!f.sw) {
        if (go && u < 1 - duty && f.since > stand * .45) f.sw = { t: 0, dur: air - Math.min(u * P, air * .45), x: f.x, z: f.z, yaw: f.yaw, solo: false, lift: mix(G.lift[0], G.lift[1], run) };
        else if (!go && !o.sw && o.since > .03) { const h = homeAt(s, root, 0, 0), e = Math.hypot(h.x - f.x, h.z - f.z), y = Math.abs(wrap(h.yaw - f.yaw)), oh = homeAt(other[s], root, 0, 0), oe = Math.hypot(oh.x - o.x, oh.z - o.z); if ((e > .075 || y > .36) && e + y * .3 >= oe * .98 - .02) f.sw = { t: 0, dur: clamp(.17 + e * .16, .17, .32), x: f.x, z: f.z, yaw: f.yaw, solo: true, lift: clamp(.03 + e * .09, .03, .08) }; }
      }
      if (f.sw) {
        const w = f.sw; w.t += dt; const rem = Math.max(0, w.dur - w.t), k = clamp(w.t / w.dur, 0, 1), half = w.solo && !go ? 0 : stand * .5, r1 = { x: root.x + v[0] * rem, z: root.z + v[1] * rem, yaw: root.yaw }, h = homeAt(s, r1, run, go ? lead : 0), tx = h.x + v[0] * half, tz = h.z + v[1] * half, e = k * k * k * (k * (6 * k - 15) + 10), e2 = mix(e, soft(k), .5);
        f.x = mix(w.x, tx, e2); f.z = mix(w.z, tz, e2); f.yaw = w.yaw + wrap(h.yaw - w.yaw) * soft(k * 1.1); f.lift = w.lift * Math.sin(Math.PI * Math.pow(k, .8)); f.air = true; const along = Math.cos(wrap(Math.atan2(dx, dz) - f.yaw)) * clamp(sp / G.pace[0], 0, 1), up = mix(G.heel[0], G.heel[1], run), down = mix(G.toe[0], G.toe[1], run); f.tip = along * (k < .5 ? up * (1 - soft(k / .5)) : -down * soft((k - .5) / .5)) * (w.solo ? .4 : 1);
        if (k >= 1) { f.sw = null; f.air = false; f.lift = f.tip < 0 ? 1e-4 : 0; f.since = 0; f.land = f.tip; }
      } else {
        f.lift = 0; const along = Math.cos(wrap(Math.atan2(dx, dz) - f.yaw)) * clamp(sp / G.pace[0], 0, 1), up = mix(G.heel[0], G.heel[1], run), late = go ? soft(((u - (1 - duty)) / duty - .55) / .45) : 0; f.tip = Math.max(0, along) * up * late + (f.land ?? 0) * (1 - soft(f.since / .09)) * (f.since < .09 ? 1 : 0); if (f.tip < 0) f.lift = 1e-4;
      }
    }
    return feet;
  }
  return { feet, step, begin, get phase() { return ph; }, get going() { return going; }, duty: () => mix(G.duty[0], G.duty[1], soft((sp - G.pace[0] * 1.15) / (G.pace[1] - G.pace[0] * 1.15))), run: () => soft((sp - G.pace[0] * 1.15) / (G.pace[1] - G.pace[0] * 1.15)) };
}
