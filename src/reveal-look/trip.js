// Today's reveal with the descent's journey between its places (Brian, 2026-12-31: "simply today's version, but having the transition between the locations that we have with the descent"). Everything else runs in reveal.js exactly as today: music, sounds, held breath, flash and the moment of every landing. Only from shortly before a film change until shortly after it does the canvas show the film that goes shrink into the planet and the next one open out of it.
import { calm } from './calm.js';
import { TRIP } from './data.js';

const BAR = 2.4;

export function trip(o) {
  const { R, P, film, still, ss, $ } = o, c = R.clips; if (still || !film.gl || P.quick) return null; // with less movement asked for, films melt into each other as today
  const { before, after, opens, closes, melt, words } = TRIP, [, a, b] = P.cuts, fx = $('#fx'), F = $('#film'), lerp = (x, y, k) => x + (y - x) * k, cover = .5 * Math.hypot(innerWidth, innerHeight) / Math.min(innerWidth, innerHeight) + .75;
  const way = calm({ ...o, P: { third: b != null, leave1: a - before, there2: a + after, leave2: (b ?? 1e6) - before, there3: (b ?? 1e6) + after } }); let on = false, own = false, slowed = false; film.step = 0;
  const view = (i, k, fade = 1) => { const [x, y] = way.seen(i), w = Math.min(1, k * 1.15); film.draw('calm', c[i], c[i], { uO: 0, uCe: [lerp(x, .5, w * w), lerp(y, .5, w * w)], uR: k >= 1 ? 9 : lerp(0, cover, k), uSc: lerp(1.14, 1, ss(0, 1, k)), uFade: ss(0, .22, k) * fade, uT: R.t }); };
  const self = { get away() { return own; }, cam: (t, near) => (own ? way.cam(t, near) : null), stop() { on = own = false; fx.hidden = true; fx.style.opacity = ''; },
    step(t) {
      if (!slowed && t >= 3 * BAR) { slowed = true; const v = c[0].v, left = a - before + closes * .7 - t; if (!o.test && !c[0].failed && v.duration) v.playbackRate = Math.max(.6, Math.min(v.playbackRate, (v.duration - .05 - v.currentTime) / left)); } // from here on it is no secret any more that the world is not common
      const j = b != null && t >= b - before - melt ? 1 : 0, cut = j ? b : a, L = cut - before, T = cut + after; if (t < L - melt || t >= T + melt) { if (on) self.stop(); return; }
      if (!on) { on = true; fx.className = ''; fx.hidden = false; } const now = t >= L && t < T; if (now !== own) { own = now; F.classList.toggle('own', own); } if (own) F.classList.add('own'); /* the film change in between resets the classes */
      if (t >= cut - words && t < cut) $('#stamp').className = '';
      if (t < L) return view(j, 1, ss(L - melt, L, t)); if (t >= T) return view(j + 1, 1, 1 - ss(T, T + melt, t)); // the canvas melts in and out over the same picture
      view(...(t < T - opens ? [j, 1 - ss(L, L + closes, t)] : [j + 1, ss(T - opens, T, t)]));
    } };
  return self;
}
