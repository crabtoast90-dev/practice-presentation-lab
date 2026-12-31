// The slow descent (Brian, 2026-12-31: "maintain that immersion and feeling of slower pacing and getting a chance to appreciate the art"). The journey of the descent without its effects: every film is watched alone first, then its words come up quietly, and only then the camera leaves for the next place. Nothing burns, flashes, jolts or counts.
import { Vector3 } from 'three';

const RAD = Math.PI / 180, V = new Vector3(), lerp = (a, b, k) => a + (b - a) * k, FADE = 1;
// A film that goes on for as long as somebody looks: shortly before its end a second copy starts and melts in. It is slowed so that its first run lasts until its words come, never below .66 of its speed; between two of its pictures the canvas blends, so that slow does not mean jerky.
function lasting(o, i, words) {
  const c = o.R.clips[i], first = !i; if (c.failed) return { draw: (set) => o.film.draw('calm', c, c, { uO: 0, ...set }), stop() {}, copies: () => [], extra: [] };
  const go = (v, r) => { v.playbackRate = r; v.play().catch(() => {}); }, from = first ? c.from ?? o.R.t : o.R.t, two = { pic: c.pic, blend: true }; let at = 0, melt = -1, last = o.R.t, rate = 0, pos = [];
  c.rolled = c.mine = true; c.from = from; c.blend = true;
  const ready = () => { if (rate || !c.v.duration) return !!rate; rate = first ? (o.test ? .8 : c.v.playbackRate) : Math.max(.66, Math.min(.8, (c.v.duration - FADE) / (words - from))); two.v = c.v.cloneNode(); two.v.muted = two.v.playsInline = true; two.v.className = ''; two.v.src = c.url; two.rate = c.rate = rate; two.v.load(); if (!o.test && !first) { if (c.v.currentTime > .05) c.v.currentTime = 0; go(c.v, rate); } return true; };
  const L = [c, two]; Object.defineProperty(two, 'glow', { get: () => c.glow, set() {} }); // the copy shines from the same place
  return { extra: L, stop() { for (const q of L) q.v?.pause(); }, copies: () => pos,
    draw(set) {
      const t = o.R.t, dt = Math.max(0, t - last); last = t; if (!ready()) return o.film.draw('calm', c, c, { uO: 0, ...set });
      if (o.test) { const run = c.v.duration / rate - FADE, p = Math.max(0, t - from), k = Math.floor(p / run), q = p - k * run, m = k && q < FADE; at = k % 2; pos = [{ v: L[at].v, to: q * rate }]; if (m) pos.push({ v: L[1 - at].v, to: (q + run) * rate }); return o.film.draw('calm', m ? L[1 - at] : L[at], L[at], { uO: m ? o.ss(0, 1, q / FADE) : 0, ...set }); }
      const v = L[at].v, b = L[1 - at]; if (melt < 0 && v.paused && !v.ended && !document.hidden) go(v, rate); if (melt < 0 && (v.ended || (v.duration - v.currentTime) / rate < FADE + .06)) { melt = 0; go(b.v, rate); }
      if (melt >= 0) { melt += dt / FADE; if (melt >= 1) { v.pause(); v.currentTime = 0; at = 1 - at; melt = -1; } }
      o.film.draw('calm', L[melt < 0 ? at : at], melt < 0 ? L[at] : b, { uO: melt < 0 ? 0 : o.ss(0, 1, melt), ...set });
    } };
}

export function calm(o) {
  const { R, P, film, still, ss, stage, $ } = o, c = R.clips, n = P.third ? 3 : 2, tall = innerWidth < innerHeight, did = {}, F = [], once = (k, f) => { if (!did[k]) { did[k] = 1; f(); } };
  const cover = .5 * Math.hypot(innerWidth, innerHeight) / Math.min(innerWidth, innerHeight) + .75, WORDS = [P.hit1, P.hit2, P.hit3], LEAVE = [P.leave1, P.leave2], THERE = [P.there2, P.there3], OPEN = P.opens ?? 2.3, CLOSE = P.closes ?? 1.9;
  const S = [[0, 14], [74, -12], [205, 10]], A0 = -24 + 7.2 * 1.1; let whole = true, out = null;
  const seen = (i) => { const [a, l] = S[i], x = (A0 + a) * RAD, y = l * RAD, k = stage.camera; V.set(Math.sin(x) * Math.cos(y), Math.sin(y), Math.cos(x) * Math.cos(y)); k.updateMatrixWorld(); V.project(k); return [V.x * .5 + .5, V.y * .5 + .5]; };
  const start = (i) => { F[i] ??= lasting(o, i, WORDS[i]); return F[i]; };
  // The moment of a rare or unique trait (only with P.lift): the picture darkens and draws closer while the music climbs, then its own bright places throw their light outwards and it settles back. How it stands at t.
  const lift = (t) => { const s = {}; if (!P.lift || still) return s; for (let j = 1; j < n; j++) { const k = P.lift[j], h = WORDS[j], d = t - h; if (d < -2.4 || (j < n - 1 && t > THERE[j])) continue; const wait = d < 0 ? ss(-2.2, -.15, d) : 0, go = d < 0 ? 0 : Math.min(1, d / .1) * Math.exp(-Math.max(0, d - .1) * 1.15); s.uDim = 1 - .62 * k * (d < 0 ? wait : Math.max(0, 1 - d / .1)); s.uZa = s.uZb = 1 + .07 * k * (d < 0 ? wait : Math.exp(-d * 1.1)); s.uPow = k * go; s.uWave = d < 0 ? -1 : d * .85; s.uTint = j > 1 ? [1, .86, .58] : [.84, .93, 1]; } return s; };
  // The quieter ways (P.mood): nothing bursts, the picture only breathes with the music. roll: it darkens a little under the drums and clears as the name fades in. swell: it brightens with the strings and settles again. hush: it goes dark, the name comes first, then the picture returns round it.
  const breathe = (t) => { const s = {}; if (!P.mood || still) return s; for (let j = 1; j < n; j++) { const k = P.soft[j], d = t - WORDS[j]; if (d < -3.4 || (j < n - 1 && t > THERE[j])) continue; const in_ = (a) => ss(-a, 0, d), out_ = (a, b) => 1 - ss(a, b, d);
    if (P.mood === 'roll') { s.uDim = 1 - .34 * k * (d < 0 ? in_(2.8) : out_(0, 1.8)); s.uZa = s.uZb = 1 + .035 * k * (d < 0 ? in_(3.2) : out_(0, 4)); }
    if (P.mood === 'swell') { s.uPow = .3 * k * (d < 0 ? in_(2.6) : out_(.2, 3.2)); s.uWave = -9; s.uTint = j > 1 ? [1, .9, .7] : [.9, .96, 1]; s.uZa = s.uZb = 1 + .03 * k * (d < 0 ? in_(3.2) : out_(0, 4)); }
    if (P.mood === 'hush') s.uDim = 1 - .8 * k * (d < 0 ? in_(2.4) : out_(1.1, 3.4)); } return s; };
  const say = (i) => once('say' + i, () => { if (R.zero != null) R.dropErr = Math.max(R.dropErr ?? 0, Math.abs(o.sound.ctx.currentTime - R.zero - WORDS[i])); o.stamp(c[i].c.trait, !!(P.lift || P.mood) && i > 1); if (P.lift && i && navigator.vibrate) navigator.vibrate(i > 1 ? [60, 40, 120] : 40); });
  // k: 0 the place is a soft patch on the planet, 1 we are in it.
  const view = (i, k, set = {}) => { const [x, y] = seen(i), w = Math.min(1, k * 1.15); start(i).draw({ uCe: [lerp(x, .5, w * w), lerp(y, .5, w * w)], uR: lerp(0, cover, k), uSc: lerp(1.14, 1, ss(0, 1, k)), uFade: ss(0, .22, k), uFa: 1, uT: R.t, ...set }); };
  const full = (j, t) => (j ? 1 : ss(P.turn, P.turn + 3, t)); // on an upright phone the first film grows from the page's layout to the whole screen
  const self = { seen, keepsGlobe: true, quiet: true, get globe() { return !whole; }, copies: () => F.flatMap((f) => f?.copies() ?? []), get extra() { return F.flatMap((f) => f?.extra.filter((q) => q.v) ?? []); },
    start() { const fx = $('#fx'); fx.style.opacity = ''; fx.className = ''; fx.hidden = false; $('#film').className = 'on own'; film.step = 0; start(0); },
    cam(t, near) {
      const low = near * .56, far = near * (tall ? 1.16 : 1.06); let i = 0, L = LEAVE[0], T = THERE[0], top = far, sun = 40, el = 12, exp = 1; const deep = P.third && t > (THERE[0] + LEAVE[1]) / 2; if (deep) { i = 1; L = LEAVE[1]; T = THERE[1]; top = near * (tall ? 1.4 : 1.6); }
      const k = ss(L + .2, T - .5, t), up = ss(L - .2, L + 2, t) * (1 - ss(T - 2.2, T + .4, t)), d = lerp(low, top, up);
      // On the way to the third place the planet turns through its night, and the place lies in the first light of the morning.
      if (deep) { const night = ss(L, L + 2.2, t), day = ss(T - 2.5, T - .6, t), lat = lerp(S[1][1], S[2][1], k) + 5; sun = lerp(lerp(40, 172, night), 58, day); el = lerp(lerp(12, 3 - lat, night), 12, day); exp = 1 - .15 * night * (1 - day); }
      return { dist: d, az: A0 + lerp(S[i][0], S[i + 1][0], k), lat: lerp(S[i][1], S[i + 1][1], k) + 5, sunA: sun, el, sky: 1, exp, x: 0, y: 0 };
    },
    step(t) {
      const i = P.third && t >= LEAVE[1] ? (t < THERE[1] - OPEN ? 1.5 : 2) : t >= LEAVE[0] ? (t < THERE[0] - OPEN ? .5 : 1) : 0; whole = true; film.c.style.opacity = '';
      for (let j = 0; j < n; j++) { if (t >= WORDS[j]) say(j); if (j < n - 1 && t >= LEAVE[j] - (P.mood ? .3 : .7)) once('off' + j, () => { $('#stamp').className = ''; }); if (j && t >= THERE[j - 1] - OPEN) once('nature' + j, () => { F[j - 1].stop(); start(j); o.nature(j); }); }
      // With less movement asked for, a film melts into the next and the camera stays where it is.
      if (still) { const j = Math.ceil(i), a = j ? ss(THERE[j - 1] - 1.6, THERE[j - 1], t) : 1; if (j && a < 1) { if (F[j - 1]) { whole = true; start(i % 1 ? j - 1 : j).draw({ uR: 9, uCe: [.5, .5], uSc: 1, uFa: 1, uFade: i % 1 ? 1 : 1, uDim: i % 1 ? 1 - ss(LEAVE[j - 1], LEAVE[j - 1] + 1, t) : a }); } return; } return start(j).draw({ uR: 9, uCe: [.5, .5], uSc: 1, uFa: full(j, t) }); }
      const j = Math.floor(i), leaving = i % 1 > 0, k = leaving ? 1 - ss(LEAVE[j], LEAVE[j] + CLOSE, t) : j ? ss(THERE[j - 1] - OPEN, THERE[j - 1], t) : 1;
      if (k <= .001) { whole = false; film.c.style.opacity = 0; return; } if (k < .999) { whole = false; return view(j, k); }
      start(j).draw({ uR: 9, uCe: [.5, .5], uSc: 1, uFa: full(j, t), ...lift(t), ...breathe(t) });
    },
    // The film goes back into the planet, which hangs beside its card.
    end(skipped) { whole = false; $('#film').className = 'on own'; if (skipped || still) { film.c.hidden = true; $('#film').className = ''; F.forEach((f) => f?.stop()); return; } out = 0; },
    after(t, dt) { if (out == null) return; out += dt / 1.3; const k = 1 - ss(0, 1, out), x = .5 + stage.offset.x, y = .5 + stage.offset.y; F[n - 1].draw({ uCe: [lerp(x, .5, k * k), lerp(y, .5, k * k)], uR: lerp(0, cover, k), uSc: lerp(1.14, 1, ss(0, 1, k)), uFade: ss(0, .3, k), uFa: 1 }); if (out >= 1) { out = null; film.c.hidden = true; $('#film').className = ''; F.forEach((f) => f?.stop()); } },
    drop() { for (const f of F) for (const q of f?.extra ?? []) if (q.v && !c.includes(q)) { q.v.pause(); q.v.removeAttribute('src'); q.v.load(); } } };
  return self;
}
