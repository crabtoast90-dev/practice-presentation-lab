// One drawn animal in, any number of individuals out: the animal battlefield's genes.js with softer highlights, because dark coats (bear, bull, boar) went white where they were lightest.
// Each sheet has a map picture (tools/animals/maps.py): what every pixel is, and how far it is from the nearest marking.
import { loadAtlas } from '../sprites/atlas.js';
export const PART = { outline: 1, coat: 2, mark: 3, pale: 4, scarf: 5, other: 6, face: 7 };
const maps = {}, lum = (r, g, b) => 0.3 * r + 0.55 * g + 0.15 * b;
const picture = (src) => new Promise((ok, no) => { const im = new Image(); im.onload = () => ok(im); im.onerror = () => no(new Error('picture failed to load: ' + src)); im.src = src; });
function pixels(im) { const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0); return [c, g, g.getImageData(0, 0, c.width, c.height)]; }
export const base = (kind) => loadAtlas(`../animals/${kind}`);
const mapOf = (kind) => (maps[kind] ||= picture(`animals/${kind}-map.webp`).then((im) => { const d = pixels(im)[2].data, n = d.length / 4, m = new Uint8Array(n), far = new Float32Array(n); for (let i = 0; i < n; i++) { m[i] = Math.round(d[i * 4] / 30); far[i] = d[i * 4 + 1] / 10; } return { m, far }; }));

// gene: { coat: [r,g,b], mark: [r,g,b], pattern: 0 faint .. 1 as drawn .. 2 heavy, top: true for a top-grade gene }, red: the other team's scarf
export async function individual(kind, gene = {}, red = false) {
  const a = await base(kind); if (!red && !gene.coat && !gene.mark && !gene.top && (gene.pattern ?? 1) === 1) return a;
  const { m, far } = await mapOf(kind), [cv, g, D] = pixels(a.im), d = D.data, P = PART;
  let n = 0, mean = [0, 0, 0], k = 0, dark = [0, 0, 0];
  for (let i = 0; i < m.length; i++) { const t = m[i] === P.coat ? mean : m[i] === P.mark ? dark : null; if (!t) continue; if (t === mean) n++; else k++; for (let c = 0; c < 3; c++) t[c] += d[i * 4 + c]; }
  mean = mean.map((v) => v / Math.max(1, n)); dark = dark.map((v) => v / Math.max(1, k)); const L0 = lum(...mean), LD = Math.max(8, lum(...dark)), coat = gene.coat || mean, mark = gene.mark || dark, s = gene.pattern ?? 1, grow = s > 1 ? (s - 1) * 2 : 0;
  const tint = (o, to, r) => { for (let c = 0; c < 3; c++) d[o + c] = r <= 1 ? to[c] * r : Math.min(250, to[c] * (1 + (r - 1) * 0.85) + Math.min(40, (r - 1) * 26)); };
  for (let i = 0; i < m.length; i++) {
    const p = m[i], o = i * 4; if (!p) continue; const L = lum(d[o], d[o + 1], d[o + 2]);
    if (p === P.coat) { if (grow && far[i] <= grow) tint(o, mark, Math.max(0.8, L / L0)); else if (gene.coat) tint(o, coat, L / L0); }
    else if (p === P.mark) { if (s < 1) for (let c = 0; c < 3; c++) d[o + c] = mark[c] * s + coat[c] * (1 - s); else if (gene.mark) tint(o, mark, Math.min(1.25, L / LD)); }
    else if (p === P.pale && gene.pale) tint(o, gene.pale, Math.min(1.1, L / 225));
    else if (p === P.scarf && red) { const r = d[o], b = d[o + 2]; d[o] = Math.min(255, b * 1.02); d[o + 1] = d[o + 1] * 0.45 + r * 0.2; d[o + 2] = r * 0.6 + 12; }
  }
  g.putImageData(D, 0, 0);
  if (!gene.top) return { ...a, im: cv };
  // top-grade gene: a gold line round the body, pulsing (the glow picture, drawn by draw.js). Only the outer edge is gilded, never dark fur; the five first animals keep their shining markings.
  const [gv, gg, GD] = pixels(cv), q = GD.data, W = cv.width, H = cv.height, wide = a.stand > 95 && !gene.first ? 2 : 1, open = (x, y) => x < 0 || y < 0 || x >= W || y >= H || !m[y * W + x], edge = (x, y) => { for (let k = 1; k <= wide; k++) if (open(x - k, y) || open(x + k, y) || open(x, y - k) || open(x, y + k)) return true; return false; };
  for (let i = 0; i < m.length; i++) { const o = i * 4, rim = !!m[i] && (gene.first ? m[i] === P.outline : edge(i % W, Math.floor(i / W))); if (rim) { d[o] = 255; d[o + 1] = 206; d[o + 2] = 64; } const lit = rim || (gene.first && m[i] === P.mark) ? 1 : 0; q[o] = 255; q[o + 1] = 196; q[o + 2] = 60; q[o + 3] = lit ? 255 : 0; }
  g.putImageData(D, 0, 0); gg.putImageData(GD, 0, 0);
  return { ...a, im: cv, glow: gv };
}
