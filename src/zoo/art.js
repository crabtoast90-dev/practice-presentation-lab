// Pictures of the animals: the drawn sheet recoloured for one individual, or a plain token when a species has no drawing (or ?tokens).
import { individual } from './coat.js';
import { drawUnit } from '../animals/draw.js';
import { frameAt } from '../sprites/atlas.js';
import { LOOK, RARITY, SPECIES } from './data.js';

const TOKENS = new URLSearchParams(location.search).has('tokens'), store = new Map(), sizes = {};
export const RARE_COLOR = ['#A9B4C8', '#62C27A', '#5AA2F5', '#C77BF2'];
let queue = Promise.resolve();
const inLine = (job) => (queue = queue.then(job, job).then((v) => new Promise((r) => setTimeout(() => r(v)))));   // one recolour at a time with a breath between, so nothing freezes

function hsl([r, g, b], dh, ks, kl) {   // the drawn coat, shifted a little
  r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn; let h = d ? (mx === r ? ((g - b) / d + 6) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4) : 0, l = (mx + mn) / 2, s = d ? d / (1 - Math.abs(2 * l - 1)) : 0;
  h = (h + dh / 60 + 6) % 6; s = Math.min(1, s * ks); l = Math.max(0.1, Math.min(0.86, l * kl)); const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs((h % 2) - 1)), m = l - c / 2, q = [[c, x, 0], [x, c, 0], [0, c, x], [0, x, c], [x, 0, c], [c, 0, x]][Math.floor(h)]; return q.map((v) => Math.round((v + m) * 255));
}
export const isTop = (a) => a.genes.includes(3);
export const sizeOf = (a) => 0.93 + 0.14 * a.look.size;
function geneLook(a, coat) {   // what an individual's genes look like: coat, pattern, and the gold marker for a top grade
  const L = a.look, g = {}; if (coat && L.hue > 0.2) g.coat = hsl(coat, (L.hue - 0.6) * (LOOK[a.kind].pale ? 12 : 34), 0.8 + 0.5 * L.pattern, LOOK[a.kind].pale ? 0.86 + 0.2 * L.light : 0.74 + 0.5 * L.light); g.pattern = LOOK[a.kind].plain ? 1 : L.pattern < 0.25 ? 0.45 : L.pattern > 0.85 ? 1.4 : 1; if (isTop(a)) { g.top = true; g.first = ['cheetah', 'cobra', 'elephant', 'frog'].includes(a.kind); } return g;
}
export const drawn = (kind) => !TOKENS && !!LOOK[kind].drawn;
const coats = {}; const coatOf = (kind) => LOOK[kind].coat || (coats[kind] ||= fetch(`animals/${kind}.json`).then((r) => r.json()).then((j) => j.coat));
export function artOf(a, red = !!a.foe) {   // -> promise of { atlas } or { token }
  const key = a.id + (red ? 'r' : 'b'); if (store.has(key)) return store.get(key).promise;
  const e = { ready: null }; e.promise = !drawn(a.kind) ? Promise.resolve(token(a, red)) : inLine(async () => { const at = await individual(a.kind, geneLook(a, await coatOf(a.kind)), red); measure(a.kind, at); return at; }).catch((err) => { console.warn(err.message); return token(a, red); });
  e.promise.then((v) => { e.ready = v; }); if (!drawn(a.kind)) e.ready = token(a, red); store.set(key, e); return e.promise;
}
export const ready = (a, red = !!a.foe) => { artOf(a, red); return store.get(a.id + (red ? 'r' : 'b')).ready; };
export function keepOnly(animals) { const keep = new Set(animals.map((a) => a.id)); for (const k of [...store.keys()]) if (!keep.has(parseInt(k, 10))) store.delete(k); }   // beaten enemies are let go, so memory does not grow

function measure(kind, at) {   // the drawn body in its first standing frame: left, right and top from the anchor, in sheet pixels
  if (sizes[kind]) return; const c = document.createElement('canvas'); c.width = at.w; c.height = at.h; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(at.im, 0, 0, at.w, at.h, 0, 0, at.w, at.h); const d = g.getImageData(0, 0, at.w, at.h).data;
  let x0 = at.w, x1 = 0, y0 = at.h, y1 = 0; for (let y = 0; y < at.h; y++) for (let x = 0; x < at.w; x++) if (d[(y * at.w + x) * 4 + 3] > 100) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  sizes[kind] = { x0, x1: x1 + 1, y0, y1: y1 + 1, l: at.anchorX - x0, r: x1 + 1 - at.anchorX, top: at.groundY - y0 };
}
export function shape(kind, at) {   // everything the field needs to know about a body; k: stage pixels per sheet pixel
  const L = LOOK[kind]; if (at.token) return { k: 1, half: 52, reach: 74, chest: 52, top: 104 };
  const k = L.tall / at.stand, m = sizes[kind], half = L.half ?? Math.min(120, ((m.l + m.r) / 2) * k * 0.82); return { k, half, reach: L.reach ?? half * 0.75 + 40, chest: L.chest ?? m.top * 0.52, top: L.top ?? m.top, mouth: L.mouth };
}
function token(a, red) { return { token: true, kind: a.kind, red, top: isTop(a) }; }
export function drawToken(g, t, x, y, r, dim = 0) {   // a plain disc with the animal's name on it
  const c = RARE_COLOR[SPECIES[t.kind].rarity], words = SPECIES[t.kind].name.split(' ').slice(0, 3); g.save(); g.translate(x, y - r); g.beginPath(); g.arc(0, 0, r, 0, 6.3); g.fillStyle = '#1B2258'; g.fill(); g.lineWidth = r * 0.12; g.strokeStyle = t.top ? '#FFCE40' : c; g.stroke(); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  const fs = Math.min(r * 0.5, (r * 1.62) / Math.max(...words.map((w) => w.length)) / 0.47); g.font = `800 ${fs}px "Barlow Condensed","Arial Narrow",sans-serif`; words.forEach((w, i) => g.fillText(w, 0, (i - (words.length - 1) / 2) * fs * 0.95)); if (dim) { g.globalAlpha = dim; g.fillStyle = '#0c1022'; g.beginPath(); g.arc(0, 0, r * 1.06, 0, 6.3); g.fill(); } g.restore();
}
// A portrait on a small canvas: the animal breathing in its idle pose. dark: a black silhouette.
export function portrait(cv, a, t = 0, { red = !!a.foe, dark = false, flip = false, anim = 'idle' } = {}) {
  const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return; const dpr = Math.min(2, devicePixelRatio || 1), W = Math.round(w * dpr), H = Math.round(h * dpr); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
  const g = cv.getContext('2d'), at = ready(a, red); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, W, H); if (!at) return;
  if (at.token) drawToken(g, dark ? { ...at, kind: at.kind } : at, W / 2, H * 0.97, Math.min(W, H) * 0.46);
  else { const m = sizes[a.kind], bw = m.x1 - m.x0, bh = m.y1 - m.y0, k = Math.min((W * 0.94) / bw, (H * 0.92) / bh), mid = (m.x0 + m.x1) / 2 - at.anchorX, foot = at.groundY - m.y1; drawUnit(g, at, frameAt(at, anim, t + a.id * 0.37), W / 2 - mid * k * (flip ? -1 : 1), H * 0.96 + foot * k, k, flip, t + a.id); }
  if (dark) { g.globalCompositeOperation = 'source-in'; g.fillStyle = typeof dark === 'string' ? dark : '#05061a'; g.fillRect(0, 0, W, H); }
}
export const rarityName = (kind) => RARITY[SPECIES[kind].rarity];
