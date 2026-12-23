// The fight's figures: the drawn swordswoman and anime mage in four colourings, and each fight's boss: the elephant recoloured, or one drawn for this page (tools/rhythm-art.py, tools/rhythm-boss.py).
import { loadAtlas } from '../sprites/atlas.js';
import { individual } from '../animals/genes.js';
const hsl = (r, g, b) => { r /= 255; g /= 255; b /= 255; const a = Math.max(r, g, b), z = Math.min(r, g, b), l = (a + z) / 2, d = a - z; if (!d) return [0, 0, l]; const s = d / (1 - Math.abs(2 * l - 1)), h = a === r ? ((g - b) / d + 6) % 6 : a === g ? (b - r) / d + 2 : (r - g) / d + 4; return [h * 60, s, l]; };
const rgb = (h, s, l) => { const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = l - c / 2, [r, g, b] = [[c, x, 0], [x, c, 0], [0, c, x], [0, x, c], [x, 0, c], [c, 0, x]][Math.floor(h / 60) % 6]; return [(r + m) * 255, (g + m) * 255, (b + m) * 255]; };
const sheet = (im) => { const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0); return [c, g]; };
function colour(a, p) { // coat = the blue cloth, cape = the orange cloth, hair = the red hair; each may take a new hue
  const [c, g] = sheet(a.im), D = g.getImageData(0, 0, c.width, c.height), d = D.data;
  for (let i = 0; i < d.length; i += 4) { if (d[i + 3] < 128) continue; const [h, s, l] = hsl(d[i], d[i + 1], d[i + 2]); let v = null;
    if (h > 190 && h < 250 && s > 0.22) v = [p.coat, Math.min(1, s * 1.05), Math.min(0.92, l * 1.22)];
    else if (h > 22 && h < 44 && s > 0.62 && l < 0.6 && l > 0.16 && p.cape !== null) v = [p.cape, s * 0.85, l];
    else if ((h < 20 || h > 350) && s > 0.42 && l < 0.55 && p.hair !== null && p.kind === 'sword') v = [p.hair, s * 0.45, l * 0.75];
    if (v) [d[i], d[i + 1], d[i + 2]] = rgb(...v); }
  g.putImageData(D, 0, 0); return c;
}
function shape(im, color) { const [c, g] = sheet(im); g.globalCompositeOperation = 'source-in'; g.fillStyle = color; g.fillRect(0, 0, c.width, c.height); return c; }
function rim(im, color) { const s = shape(im, color), c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d'); for (const [x, y] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) g.drawImage(s, x, y); return c; }
const made = {}, once = (k, f) => (made[k] ||= f().catch((e) => { delete made[k]; throw e; })); // a failed download may be tried again
export async function loadUnits(D) {
  const base = { sword: 'swordswoman-drawn-pixel-blue', mage: 'animemage-drawn-pixel-blue' };
  const [boss, ...party] = await Promise.all([once(D.boss.name, async () => { const b = D.boss.drawn ? await loadAtlas('../rhythm/' + D.boss.drawn) : await individual(D.boss.kind, { coat: D.boss.coat, mark: D.boss.mark }, true); return { ...b, rim: rim(b.im, '#FF5A4D'), lit: shape(b.im, '#fff') }; }), ...D.party.map((p) => once(p.kind + p.color, async () => { const a = await loadAtlas(base[p.kind]), im = colour(a, p); return { ...a, im, rim: rim(im, p.color), lit: shape(im, '#fff') }; }))]);
  return { party, boss };
}
export function put(g, a, frame, x, y, k, flip, { rim = 0, lit = 0, alpha = 1 } = {}) { // k = stage pixels per art pixel; x, y = the feet
  const { w, h, cols } = a, sx = (frame % cols) * w, sy = Math.floor(frame / cols) * h, dx = -Math.round(a.anchorX) * k, dy = -Math.round(a.groundY) * k; g.save(); g.translate(x, y); if (flip) g.scale(-1, 1); g.imageSmoothingEnabled = false;
  if (rim > 0.02) { g.globalAlpha = rim * alpha; g.drawImage(a.rim, sx, sy, w, h, dx, dy, w * k, h * k); } g.globalAlpha = alpha; g.drawImage(a.im, sx, sy, w, h, dx, dy, w * k, h * k); if (lit > 0.02) { g.globalAlpha = lit * alpha; g.drawImage(a.lit, sx, sy, w, h, dx, dy, w * k, h * k); } g.restore();
}
export async function portrait(cv, D, boss) { // a still figure for the party picker
  const U = await loadUnits(D), a = boss ? U.boss : U.party[0], g = cv.getContext('2d'), k = boss ? cv.height / (a.stand * 1.12) : (cv.height * 0.92) / (a.stand || 85); g.clearRect(0, 0, cv.width, cv.height); g.imageSmoothingEnabled = false; put(g, a, 0, cv.width * (boss ? 0.52 : 0.5), cv.height - 3, k, boss, { rim: 0.7 });
}
