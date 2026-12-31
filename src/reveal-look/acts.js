// The three new sequences, each from 7.2 s on (reveal.js runs everything before that, the same for every world). Each act draws the picture of the films itself on #fx through film.js. t: seconds on the music's clock.
import { Vector3 } from 'three';
import { calm } from './calm.js';
import { COLOUR, KIND, NAMED, PHRASES, ROOT, SAID } from './data.js';

const RAD = Math.PI / 180, V = new Vector3(), lerp = (a, b, k) => a + (b - a) * k;
// One film on the canvas going round without a seam: two copies take turns (reveal.js keeps the turns), and the canvas melts one into the other.
function base(o) {
  const { R, P, film, still, $, stamp, roll2, loopMake, ss } = o, c = R.clips, n = c.length, tall = innerWidth < innerHeight, last = c[n - 1], did = {}; let pair = null, turn = 0, back = 0;
  const once = (k, f) => { if (!did[k]) { did[k] = 1; f(); } };
  const got = (i, late = 0) => once('got' + i, () => { const S = R.w.stamps[i], d = document.createElement('div'); d.innerHTML = S.html; const p = document.createElement('p'), pow = d.querySelector('.pow strong'); pow?.querySelectorAll('u').forEach((u) => { if (u.dataset.to) u.textContent = u.dataset.to; }); p.style.setProperty('--k', S.k); p.style.animationDelay = late + 's'; p.append(Object.assign(document.createElement('b'), { textContent: R.w.traits[i].name })); if (pow) { const s = document.createElement('span'); s.innerHTML = pow.innerHTML; p.append(s); } $('#got').append(p); $('#got').className = 'on'; });
  const land = (i, big, late = 0 /* the words may come a moment after the picture lands */) => once('land' + i, () => { if (R.zero != null) R.dropErr = Math.max(R.dropErr ?? 0, Math.abs(o.sound.ctx.currentTime - R.zero - (i > 1 ? P.hit3 : P.hit2) - late)); stamp(c[i].c.trait, big); if (navigator.vibrate) navigator.vibrate(i > 1 ? [60, 40, 90] : 30); });
  const off = () => { $('#stamp').className = ''; };
  const rank = (on) => { const r = $('#rank'); if (on) { r.innerHTML = '<b>Legendary world</b><span>No other world has this</span>'; r.className = `on ${R.w.kinds[0]}`; } else if (r.className) r.classList.replace('on', 'off'); };
  // The last film goes on for as long as somebody looks.
  const rest = (t, dt, set = {}) => {
    if (!o.test && t > P.told - .3 && !R.loop && last.v.currentTime > last.v.duration - 1.4) loopMake();
    if (!R.loop) return film.draw('mix', last, last, { uO: 1, ...set }); pair ??= [last, { v: R.loop.v[1], pic: last.pic }]; const want = R.loop.i; turn += Math.max(-dt / .6, Math.min(dt / .6, want - turn)); film.draw('mix', pair[0], pair[1], { uO: ss(0, 1, turn), ...set });
  };
  return { c, n, tall, last, once, got, land, off, rank, rest, still, fx: $('#fx'), start() { const fx = $('#fx'); fx.style.opacity = ''; fx.className = ''; fx.hidden = false; $('#film').className = 'on own'; o.film.step = 0; roll2(1); }, drop() { pair = null; back = 0; },
    // At the end the page's own looping film takes over, which shows the same film at the same moment.
    end() { const fx = $('#fx'); fx.className = 'gone'; setTimeout(() => { if (o.R.finished) fx.hidden = true; }, 500); } };
}
const hitAt = (t, at, k = 5) => (t < at ? 0 : Math.exp(-(t - at) * k));

// 1. The element takes the picture.
function element(o) {
  const b = base(o), { P, R, ss, roll2 } = o, el = R.w.kinds[0], K = KIND[el], [A, B, C] = b.c;
  const zoom = (t, at) => 1 + .05 * hitAt(t, at, 2.2) + .02 * ss(at, at + 6, t);
  return { ...b, step(t, dt) {
    b.got(0, .1); if (t >= P.hit2) b.land(1, !P.third);
    const pulse = Math.max(0, Math.exp(-3.4 * (((t - 12) / 1.2) % 1))) * (P.third ? 1 : 0);
    if (b.still) return plain(b, o, t, dt, [P.turn, P.third ? P.hit3 - .2 : 1e9]);
    if (t < 10.4) return b.fx && o.film.draw('element', A, B, { uKind: K, uT: t, uC: ss(P.turn - .25, 8.9, t), uO: ss(8.1, 10.2, t), uZa: 1 + .03 * ss(7.2, 9, t) });
    if (!P.third) return t < P.told ? o.film.draw('element', B, B, { uKind: K, uT: t, uHit: hitAt(t, P.hit2, 2.6), uZa: zoom(t, P.hit2) }) : b.rest(t, dt, { uZa: zoom(t, P.hit2), uZb: zoom(t, P.hit2) });
    if (t < 14.4) return o.film.draw('element', B, B, { uKind: K, uT: t, uHit: hitAt(t, P.hit2, 2.6), uC: .16 * ss(12.6, 14.4, t), uPulse: pulse * .5, uMid: 1, uZa: zoom(t, P.hit2) });
    b.once('off', b.off); b.got(1, .15); if (t >= 16.6) b.once('rank', () => b.rank(true)); if (t >= 18.75) b.once('rankoff', () => b.rank(false)); if (t >= 18.9) b.once('roll', () => roll2(2));
    if (t >= P.hit3 + .15) { $got(0); b.land(2, true, .15); }
    if (t < P.hit3 + 1.7) { const hush = ss(18.7, 19, t) * (1 - ss(P.hit3, P.hit3 + .1, t)); return o.film.draw('element', B, C, { uKind: K, uT: t, uC: .16 + .84 * Math.pow(ss(14.4, 18.4, t), .85), uO: t < P.hit3 ? 0 : Math.max(.012, 1 - Math.pow(1 - Math.min(1, (t - P.hit3) / 1.5), 2.1)), uMid: 1, uPulse: pulse * (1 - hush), uHit: hitAt(t, P.hit3, 2), uFa: ss(14.4, 16.8, t), uFb: 1, uZb: 1.16 - .16 * ss(P.hit3, P.hit3 + 3, t), uZa: 1.04, uFade: (1 - .5 * hush) * (K ? 1 : 1 - .42 * ss(16.4, 17.2, t) * (1 - ss(P.hit3 - .05, P.hit3, t))) }); }
    if (t < P.told) return o.film.draw('element', C, C, { uKind: K, uT: t, uHit: hitAt(t, P.hit3, 1.1), uFa: 1, uFb: 1, uZa: 1.16 - .16 * ss(P.hit3, P.hit3 + 3, t) });
    b.rest(t, dt, { uFa: 1, uFb: 1 });
  } };
}
const $got = (v) => { const g = document.querySelector('#got'); if (g) g.classList.toggle('away', !v); };

// 2. The descent. A film is a place on the planet, seen through a round opening that grows until you are in it.
function descent(o) {
  const b = base(o), { P, R, ss, roll2, stage, film } = o, [A, B, C] = b.c, cover = 1.25 * Math.hypot(innerWidth, innerHeight) / Math.min(innerWidth, innerHeight) * .5 + .2;
  // The three places: how far round the planet from the first, and how high.
  const S = [[0, 14], [74, -12], [205, 10]], A0 = -24 + 7.2 * 1.1; let cam = null, whole = false;
  const at = (i) => { const [a, l] = S[i], x = (A0 + a) * RAD, y = l * RAD; V.set(Math.sin(x) * Math.cos(y), Math.sin(y), Math.cos(x) * Math.cos(y)); return V; };
  const seen = (i) => { const c = stage.camera; c.updateMatrixWorld(); const p = at(i).clone(), front = p.dot(c.position) > 1.02; p.project(c); return [p.x * .5 + .5, p.y * .5 + .5, front]; };
  const spots = (t, open = -1) => { const box = o.$('#spots'); [...box.children].forEach((e, i) => { const on = i < (P.third && t > 16.4 ? 3 : 2) && t > 7.9 && !whole && i !== open, [x, y, front] = seen(i); e.className = `${on && front ? 'on' : ''} ${i === 2 ? 'gold' : ''}`; e.style.transform = `translate(${x * innerWidth}px, ${(1 - y) * innerHeight}px)`; }); box.className = 'on'; };
  const iris = (i, clip, r, set = {}) => { const [x, y] = seen(i); film.draw('iris', clip, clip, { uCe: [x, y], uR: r, ...set, uSc: size(r) }); }, size = (r) => Math.max(.36, Math.min(1, r * 2.1)); // the film is as small as its opening, never smaller than the opening
  const self = { ...b, keepsGlobe: true, get globe() { return !whole; },
    cam(t, near) {
      const wide = near * (b.tall ? 1.12 : 1.02), low = near * .5; let i = 0, j = 1, k = ss(7.6, 8.75, t), d = lerp(lerp(near * .62, wide, ss(7.2, 8.0, t)), low, Math.pow(ss(8.35, 9.2, t), 1.6)), sun = 40, el = 12, sky = 1, exp = 1;
      if (P.third && t > 13.6) { const far = near * (b.tall ? 1.5 : 1.75), out = ss(14.3, 16.6, t), fall = ss(18.7, 21.6, t); i = 1; j = 2; k = ss(14.9, 20.2, t); d = lerp(lerp(low, far, out), near * .42, Math.pow(fall, 2.2)); exp = 1 - .42 * ss(15.6, 16.9, t) * (1 - ss(18.8, 20.6, t)); sun = lerp(40, 178.8, ss(14.4, 16.9, t)); sun = lerp(sun, 58, ss(18.8, 21.0, t)); const lat = lerp(S[i][1], S[j][1], k) + 5; el = lerp(lerp(12, 1.6 - lat, ss(14.4, 16.9, t)), 12, ss(18.8, 21, t)); }
      const a = A0 + lerp(S[i][0], S[j][0], k), l = lerp(S[i][1], S[j][1], k) + 5; cam = { dist: d, az: a, lat: l, sunA: sun, el, sky, exp, x: 0, y: b.tall ? .1 * (1 - ss(8.3, 9.2, t)) * (P.third && t > 14 ? 1 : 1) : 0 }; return cam;
    },
    step(t, dt) {
      b.got(0, .1); whole = false; if (b.still) { whole = true; plain(b, o, t, dt, [P.turn, P.third ? P.hit3 - .2 : 1e9]); if (t >= P.hit2) b.land(1, !P.third); return; }
      if (t < 8.3) { const k = ss(7.2, 8.2, t); iris(0, A, lerp(cover, .0, 1 - Math.pow(1 - k, 1.7))); film.c.style.opacity = t > 8.18 ? 0 : ''; spots(t); return; }
      film.c.style.opacity = '';
      if (t < 9.6) { const k = Math.pow(ss(8.35, 9.5, t), 2.2); iris(1, B, lerp(.015, cover, k), { uRush: .8 * Math.sin(Math.PI * ss(8.7, 9.6, t)) }); if (t >= 9.45) whole = true; spots(t, t > 8.5 ? 1 : -1); return; }
      if (t >= P.hit2) b.land(1, !P.third);
      if (t < 14.4 || !P.third) { whole = true; spots(t); const z = 1 + .05 * hitAt(t, P.hit2, 2); return P.third || t < P.told ? film.draw('mix', B, B, { uO: 0, uHit: hitAt(t, P.hit2, 3), uZa: z }) : b.rest(t, dt); }
      b.once('off', b.off); b.got(1, .15); if (t >= 16.9) b.once('rank', () => b.rank(true)); if (t >= 18.8) b.once('rankoff', () => b.rank(false));
      if (t < 15.7) { const k = ss(14.4, 15.6, t); iris(1, B, lerp(cover, 0, 1 - Math.pow(1 - k, 1.7))); film.c.style.opacity = t > 15.55 ? 0 : ''; spots(t, t < 15.3 ? 1 : -1); return; }
      if (t < 18.9) { film.c.style.opacity = 0; spots(t); return; }
      b.once('roll', () => roll2(2, .7)); if (t < P.hit3 + .9) { const burst = 1 - Math.pow(1 - Math.min(1, Math.max(0, (t - P.hit3) / .7)), 2.4), grow = Math.pow(ss(18.9, P.hit3, t), 1.9), r = lerp(lerp(.02, .24, grow), cover, burst); $got(t < P.hit3 + .1); iris(2, C, r, { uRush: Math.sin(Math.PI * Math.min(1, burst * .98)) * .9, uGold: 1, uFb: 1, uHit: .7 * hitAt(t, P.hit3, 1.6) }); if (t > P.hit3 + .45) whole = true; spots(t, t > 19.6 ? 2 : -1); if (t >= P.hit3 + .3) b.land(2, true, .3); return; }
      whole = true; spots(t); b.land(2, true); if (t < P.told) return film.draw('mix', C, C, { uO: 0, uFa: 1, uFb: 1, uHit: hitAt(t, P.hit3, 1.6) }); b.rest(t, dt, { uFa: 1, uFb: 1 });
    },
    // The film goes back into the place it came from, and the planet hangs beside its card.
    end(skipped) { whole = false; o.$('#spots').className = ''; o.$('#film').className = 'on own'; if (skipped || b.still) { film.c.hidden = true; o.$('#film').className = ''; return; } self.out = 0; },
    after(t, dt) { if (self.out == null) return; self.out += dt / .75; const k = Math.min(1, self.out), i = P.third ? 2 : 1, c = b.c[i], x = (.5 + stage.offset.x), y = .5 + stage.offset.y; film.draw('iris', c, c, { uCe: [lerp(.5, x, ss(0, .7, k)), lerp(.5, y, ss(0, .7, k))], uR: lerp(cover, 0, 1 - Math.pow(1 - ss(0, 1, k), 1.6)), uSc: size(lerp(cover, 0, 1 - Math.pow(1 - ss(0, 1, k), 1.6))), uFb: P.third ? 1 : 0, uGold: P.third ? 1 : 0 }); if (k >= 1) { self.out = null; film.c.hidden = true; o.$('#film').className = ''; b.c.forEach((q) => q.v.pause()); R.loop?.v.forEach((v) => v.pause()); } } };
  return self;
}

// 3. The rule. What a trait does decides how the picture changes; the unique one is spoken first and seen after.
function rule(o) {
  const b = base(o), { P, R, w, ss, roll2, tone, film } = o, [A, B, C] = b.c, el = w.kinds[0], kind = w.traits[b.c[1].c.trait].kind, war = kind === 'war', earns = (/chip (energy|food|science|prestige)/g), res = { '#ffc53d': 'energy', '#9fdc62': 'food', '#6fd3ff': 'science', '#fff0c2': 'prestige' };
  const gain = () => { const d = document.createElement('div'); d.innerHTML = w.stamps[b.c[1].c.trait].html; const f = d.querySelector('.pow .ji path')?.getAttribute('fill'); return res[f] ?? w.res[0]; }, what = war ? el : gain(), col = COLOUR[what], semi = ((ROOT[el] - 60 + 6) % 12 + 12) % 12 - 6, dark = el === 'cold' || el === 'shadow', up = 2 ** (semi / 12), upEarn = 2 ** ((dark ? (semi > 2 ? semi - 9 : semi + 3) : semi) / 12);
  const say = (g, at = 0) => (war ? tone(`../../reveal-look/sound/strike-${el}`, { gain: g, rate: up, exact: true, at }) : tone(`../../reveal-look/sound/earn-${what}`, { gain: g, rate: upEarn, exact: true, at }));
  let focus = null; const name = w.traits[b.c.at(-1).c.trait].name;
  // The name as a window: white letters on black, as large as the screen lets them be.
  const letters = () => { if (focus) return; const W = Math.min(2048, innerWidth * 2), H = Math.round(W * innerHeight / innerWidth), c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d', { willReadFrequently: true }); x.fillStyle = '#000'; x.fillRect(0, 0, W, H); const font = (s) => `700 ${s}px Newsreader, Georgia, serif`, words = name.split(' ');
    let best = null; for (let mask = 0; mask < 2 ** (words.length - 1); mask++) { const L = [words[0]]; for (let i = 1; i < words.length; i++) if (mask >> (i - 1) & 1) L.push(words[i]); else L[L.length - 1] += ' ' + words[i]; x.font = font(100); const wide = Math.max(...L.map((s) => x.measureText(s).width)), s = Math.min(100 * W * .9 / wide, H * .8 / (L.length * .92)); if (!best || s > best.s) best = { s, L }; }
    x.font = font(best.s); x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.fillStyle = '#fff'; const lh = best.s * .92, y0 = H / 2 - lh * (best.L.length - 1) / 2 + best.s * .31; best.L.forEach((s, i) => x.fillText(s, W / 2, y0 + i * lh)); film.mask(c); film.maskBytes = W * H * 5.4;
    // The way in: the place in the ink that is farthest from any edge, and not far from the middle.
    const k = 8, w2 = W / k | 0, h2 = H / k | 0, s = document.createElement('canvas'); s.width = w2; s.height = h2; const q = s.getContext('2d', { willReadFrequently: true }); q.drawImage(c, 0, 0, w2, h2); const d = q.getImageData(0, 0, w2, h2).data, ink = (i, j) => d[(j * w2 + i) * 4] > 200; let top = -1; for (let j = 2; j < h2 - 2; j++) for (let i = 2; i < w2 - 2; i++) if (ink(i, j)) { let r = 1; while (r < 40 && ink(i + r, j) && ink(i - r, j) && ink(i, j + r) && ink(i, j - r) && ink(i + (r * .7 | 0), j + (r * .7 | 0)) && ink(i - (r * .7 | 0), j - (r * .7 | 0))) r++; const v = r - 5 * Math.hypot(i / w2 - .5, j / h2 - .5); if (v > top) { top = v; focus = [i / w2, 1 - j / h2]; } } };
  return { ...b, start() { b.start(); say(war ? .8 : .7, war ? 0 : .1); }, step(t, dt) {
    b.got(0, .1); if (b.still) { plain(b, o, t, dt, [P.turn, P.third ? P.hit3 - .2 : 1e9]); if (P.third) spoken(t); if (t >= P.hit2) b.land(1, !P.third); return; }
    if (t >= P.hit2 - .16) b.once('second', () => say(1, war ? 0 : .16)); if (t >= P.hit2) b.land(1, !P.third); const hit = hitAt(t, P.hit2, 3);
    if (t < 9.4) return film.draw('cut', A, B, { uStrike: war ? 1 : 0, uT: t, uP: war ? ss(7.2, 8.5, t) * .999 + (t > 8.6 ? .001 : 0) : Math.min(1, Math.max(0, (t - 7.2) / 1.7)), uRise: war ? 0 : ss(7.2, 7.8, t) * (1 - ss(8.6, 9.4, t)), uCol: col });
    if (t < 14.4 || !P.third) { const set = { uStrike: war ? 1 : 0, uT: t, uP: 0, uJolt: war ? hitAt(t, P.hit2, 6) * (t >= P.hit2 ? 1 : 0) : 0, uRise: war ? 0 : ss(P.hit2 - .1, P.hit2 + .1, t) * (1 - ss(13, 14.4, t)), uHit: hit, uCol: col, uZa: 1 + .04 * hitAt(t, P.hit2, 2), uFade: 1 }; return P.third || t < P.told ? film.draw('cut', B, B, set) : b.rest(t, dt); }
    b.once('off', b.off); b.got(1, .2); if (t >= 14.7) b.once('rank', () => b.rank(true)); spoken(t);
    if (t < NAMED) { const f = 1 - ss(14.4, 14.75, t); return film.draw('cut', B, B, { uStrike: 1, uT: t, uP: 0, uFade: f, uCol: col }); }
    if (t < P.hit3 + .4) { letters(); b.once('roll', () => roll2(2, .7)); b.once('rankoff', () => { b.rank(false); $got(0); }); const go = Math.min(1, Math.max(0, (t - 20.55) / (P.hit3 - 20.55))), z = Math.exp(go * go * Math.log(44)) * (1 + .035 * ss(NAMED, 20.6, t)); return film.draw('cut', C, C, { uT: t, uMask: ss(NAMED, NAMED + .16, t), uZoom: z, uFo: focus, uCol: COLOUR[el], uFb: 1, uFa: 1, uZb: 1.12 - .12 * ss(NAMED, P.hit3 + 2, t), uFade: t > P.hit3 ? 1 + .3 * hitAt(t, P.hit3, 6) : 1 }); }
    b.land(2, true, .4); if (t < P.told) return film.draw('cut', C, C, { uStrike: 1, uT: t, uP: 0, uFa: 1, uFb: 1, uHit: hitAt(t, P.hit3, 1.5), uZa: 1.12 - .12 * ss(NAMED, P.hit3 + 2, t), uCol: col }); b.rest(t, dt, { uFa: 1, uFb: 1 });
  } };
  function spoken(t) { const box = o.$('#words'), L = PHRASES[w.id]; if (t < P.turn || t < 14.4) return; b.once('words', () => { box.replaceChildren(...L.map((s) => { const p = document.createElement('p'); p.innerHTML = s.replace(/\*(.+?)\*/g, '<b>$1</b>'); return p; })); box.className = 'on'; });
    SAID.forEach((at, i) => { if (t >= at) b.once('say' + i, () => { box.children[i].className = 'in'; tone('../../reveal-look/sound/word', { gain: .75, rate: 2 ** ((semi + [0, 5, 7, 12][i]) / 12), exact: true }); if (navigator.vibrate) navigator.vibrate(12); }); }); if (t >= NAMED - .12) box.className = 'on off'; if (b.still && t >= P.hit3 - .1) b.land(2, true); }
}

// For people who ask their device for less movement: the films melt into each other, and nothing else moves.
function plain(b, o, t, dt, cuts) {
  const [A, B, C] = b.c, third = o.P.third; if (t < cuts[1]) { if (t >= o.P.hit2) b.land(1, !third); if (!third && t >= o.P.told) return b.rest(t, dt); return o.film.draw('mix', A, B, { uO: o.ss(cuts[0], cuts[0] + .8, t) }); }
  b.once('off', b.off); b.got(1); b.once('roll', () => o.roll2(2)); if (t >= o.P.hit3) b.land(2, true); if (t >= o.P.told) return b.rest(t, dt); o.film.draw('mix', B, C, { uO: o.ss(cuts[1], cuts[1] + .8, t) });
}
export const ACTS = { roll: calm, swell: calm, hush: calm, grand: calm, calm, element, descent, rule };
