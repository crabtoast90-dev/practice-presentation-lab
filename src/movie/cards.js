// The sting, the four kinds of card and the credits, drawn in code and different in every tone. Everything is a function of time, so the same second always looks the same.
import { TONES } from './data.js';
import { leadName, shown } from './rules.js';
import { drawLogo } from './logo.js';
import { balance, write, letters, whole } from './type.js';
export const W = 1280, H = 720;
const C = (x) => Math.min(1, Math.max(0, x)), out = (x) => 1 - (1 - C(x)) ** 3, back = (x) => { x = C(x); return 1 + 2.7 * (x - 1) ** 3 + 1.7 * (x - 1) ** 2; }, rnd = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
export const FONTS = {
  grim: { family: 'Antonio', weight: 200, upper: true, track: .22, lead: 1.35 }, camp: { family: 'Shrikhand', weight: 400, lead: 1.02 },
  heartfelt: { family: 'Cormorant', weight: 600, style: 'italic', lead: .98 }, nasty: { family: 'Rubik Dirt', weight: 400, upper: true, lead: .95 },
};
const cx = W / 2, cy = H / 2;
const safe = (tone) => { const a = TONES[tone].aspect; return a > 16 / 9 ? [W, W / a] : [H * a, H]; };   // the part of the frame that this tone's picture shape leaves visible
export const paper = (tone, topic) => ({ grim: ['#05080a', '#dfe7ea', '#8fb1bd'], camp: topic === 'p' ? ['#c3264f', '#ffe9b8', '#ffb51f'] : ['#5b1d8c', '#ffe9b8', '#ff5fa2'], heartfelt: ['#2a1710', '#ffedd2', '#ffc277'], nasty: ['#150a06', '#ffd81f', '#e5231b'] }[tone]);

// The player's own footage, far out of focus and slowly drifting: what the grim and the heartfelt cards stand on
const blurs = new WeakMap();
function soft(g, art, t, a) {
  const im = art?.shot; if (!im) return; let c = blurs.get(im); if (!c) { let from = im; for (const [w, h] of [[320, 180], [80, 45], [36, 20], [96, 54], [320, 180]]) { c = document.createElement('canvas'); c.width = w; c.height = h; const q = c.getContext('2d'); q.imageSmoothingQuality = 'high'; q.drawImage(from, 0, 0, w, h); from = c; } blurs.set(im, c); }
  const s = 1.08 + t * .012; g.save(); g.globalAlpha = a; g.imageSmoothingQuality = 'high'; g.translate(cx, cy); g.scale(s, s); g.drawImage(c, -cx, -cy, W, H); g.restore();
}
function ground(g, m, t, d, n, art) {   // what is behind the letters
  const [bg, ink, hot] = paper(m.tone, m.topic); g.fillStyle = bg; g.fillRect(0, 0, W, H);
  if (m.tone === 'grim') { const r = g.createRadialGradient(cx, cy + 260, 20, cx, cy + 200, 760); r.addColorStop(0, '#1d3038'); r.addColorStop(1, '#05080a'); g.fillStyle = r; g.fillRect(0, 0, W, H); soft(g, art, t, .3); const v = g.createRadialGradient(cx, cy, 200, cx, cy, 700); v.addColorStop(0, 'rgba(5,8,10,.25)'); v.addColorStop(1, 'rgba(5,8,10,.85)'); g.fillStyle = v; g.fillRect(0, 0, W, H); for (let i = 0; i < 46; i++) { const x = (rnd(i + n) * W + t * (6 + rnd(i) * 16)) % W, y = (rnd(i * 3 + n) * H - t * (5 + 12 * rnd(i * 7)) + H * 4) % H; g.fillStyle = `rgba(200,225,235,${.08 + .3 * rnd(i * 5)})`; g.beginPath(); g.arc(x, y, .8 + 2 * rnd(i * 9), 0, 7); g.fill(); } }
  if (m.tone === 'camp') { g.save(); g.translate(cx, cy); g.rotate(t * .16 + n); g.fillStyle = hot; g.globalAlpha = .34; const k = 18, o = out(t / .5) * 900; for (let i = 0; i < k; i++) { const a = i / k * Math.PI * 2; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * o, Math.sin(a) * o); g.lineTo(Math.cos(a + Math.PI / k) * o, Math.sin(a + Math.PI / k) * o); g.fill(); } g.restore(); for (let i = 0; i < 30; i++) { const p = (t * .7 + rnd(i * 4)) % 1, x = rnd(i + n * 9) * W, y = rnd(i * 2 + n) * H; sparkle(g, x, y, 13 * Math.sin(p * Math.PI) * (.4 + rnd(i * 8)), ink); } }
  if (m.tone === 'heartfelt') { const r = g.createLinearGradient(0, 0, 0, H); r.addColorStop(0, '#6b3420'); r.addColorStop(.6, '#b96a3c'); r.addColorStop(1, '#eba65e'); g.fillStyle = r; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'overlay'; soft(g, art, t, .85); g.globalCompositeOperation = 'lighter'; soft(g, art, t, .35); g.globalCompositeOperation = 'source-over'; const v = g.createRadialGradient(cx, cy, 60, cx, cy, 760); v.addColorStop(0, 'rgba(48,20,10,.42)'); v.addColorStop(.6, 'rgba(48,20,10,.2)'); v.addColorStop(1, 'rgba(24,10,5,.6)'); g.fillStyle = v; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 34; i++) { const x = rnd(i + n) * W + Math.sin(t * .5 + i) * 18, y = (rnd(i * 3 + n) * H - t * (8 + 16 * rnd(i)) + H * 4) % H; g.fillStyle = `rgba(255,205,140,${.12 + .4 * rnd(i * 5) * (1 + Math.sin(t * 1.3 + i * 2)) / 2})`; g.beginPath(); g.arc(x, y, .9 + 1.8 * rnd(i * 9), 0, 7); g.fill(); } g.globalCompositeOperation = 'source-over'; }
  if (m.tone === 'nasty') { const k = Math.floor(t * 12), f = k % 9 === 0 || (t < .24 && k % 2 === 0); g.fillStyle = f ? hot : bg; g.fillRect(0, 0, W, H); g.fillStyle = f ? bg : hot; for (let i = 0; i < 9; i++) { const y = rnd(i + n) * H, h = 2 + 26 * rnd(i * 3 + n), w = W * (.2 + .7 * rnd(i * 5 + n)); g.save(); g.globalAlpha = .55; g.translate((rnd(i * 7) - .3) * W, y); g.rotate(-.06); g.fillRect(0, 0, w * out(t * 5 - i * .1), h); g.restore(); } }
}
function sparkle(g, x, y, r, ink) { if (r < 1) return; g.fillStyle = ink; g.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, q = i % 2 ? r * .22 : r; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.fill(); }
// the way letters arrive and leave, per tone
function say(g, m, text, t, d, { y = cy, big = 90, w = .8, h = .6, most = 4, colour, small = false, late = 0 }) {
  const [sw, sh] = safe(m.tone), f = small && m.tone === 'nasty' ? { family: 'Hanken Grotesk', weight: 800, upper: true, track: .02, lead: 1.1 } : FONTS[m.tone], b = balance(g, text, f, sw * w, sh * h, big, 9, most), [bg, ink, hot] = paper(m.tone, m.topic), col = colour ?? ink, u = t - late, end = d - t;
  if (u < 0) return b; g.fillStyle = col;
  if (m.tone === 'grim') { const k = 1 + u * .012; g.translate(cx, y); g.scale(k, k); g.translate(-cx, -y); write(g, b, cx, y, (i, n) => { g.globalAlpha = C((u - rnd(i + n) * .7) / .7) * C(end / .35); }); }
  else if (m.tone === 'camp') { g.save(); g.translate(cx, y); g.rotate(-.05 * back(u * 3)); g.translate(-cx, -y); const draw = (dx, dy, c) => { g.fillStyle = c; write(g, b, cx + dx, y + dy, (i, n) => { const s = back((u - i / n * .45) / .4); if (s <= .02) return false; g.translate(0, Math.sin(u * 5 + i * .6) * b.size * .025); g.scale(s, s); }); }; const o = Math.max(2, b.size * .055); draw(o * 1.5, o * 1.5, '#2b0b2f'); draw(o * .6, o * .6, hot); draw(0, 0, col); g.restore(); }
  else if (m.tone === 'heartfelt') { g.shadowColor = 'rgba(255,190,110,.7)'; g.shadowBlur = 26; write(g, b, cx, y, (i, n, x) => { const a = C((u - i / n * .7) / .8); g.globalAlpha = a * C(end / .4); g.translate(0, (1 - out(a)) * 16); }); g.shadowBlur = 0; }
  else { const k = Math.floor(u * 12), j = (q) => (rnd(k * 3 + q) - .5) * b.size * .05, s = 1 + .5 * (1 - out(u / .16)); g.save(); g.translate(cx + j(1), y + j(2)); g.scale(s, s); g.rotate(-.025 + j(3) * .001); g.translate(-cx, -y); g.globalAlpha = .9; g.fillStyle = colour === hot ? ink : hot; write(g, b, cx + b.size * .055, y + b.size * .05); g.globalAlpha = 1; g.fillStyle = col; write(g, b, cx, y); g.restore(); }
  return b;
}
const inside = (g, f) => { g.save(); f(); g.restore(); };
// A premise is said the way trailers say things, a breath at a time, but only where the player put a comma or a stop; otherwise it stays whole
export function breaths(s) {
  const out = []; let now = []; const words = s.split(' '); words.forEach((w, i) => { now.push(w); if (/[,.;:!?\u2026]["\u201d']?$/.test(w) && now.length > 2 && words.length - i - 1 > 2 && out.length < 2) { out.push(now.join(' ')); now = []; } });
  if (now.length) out.push(now.join(' ')); return out;
}
// The shot a card stands on: the one before it in the player's cut, else the next one
export const under = (m, id) => { const at = m.cut.findIndex((p) => p.id === id), before = m.cut.slice(0, Math.max(0, at)).reverse().find((p) => p.k === 'shot'), next = m.cut.find((p) => p.k === 'shot'); return (before ?? next)?.id ?? `${m.topic}${m.genre}1`; };
export function card(g, m, id, t, d, art) {
  const [sw, sh] = safe(m.tone), [bg, ink, hot] = paper(m.tone, m.topic), n = { premise: 1, lead: 2, tagline: 3, title: 4 }[id]; ground(g, m, t, d, n, art);
  if (id === 'premise') { const parts = breaths(m.premise), each = d / parts.length, k = Math.min(parts.length - 1, Math.floor(t / each)); inside(g, () => say(g, m, parts[k], t - k * each, each, { big: m.tone === 'grim' ? 50 : 82, w: .8, h: .62 })); return; }
  if (id === 'tagline') { inside(g, () => say(g, m, m.tagline, t, d, { big: m.tone === 'grim' ? 54 : 96, w: .82, h: .66 })); return; }
  if (id === 'lead') {   // the star's face in this movie's costume, their name, and who they play
    const im = art?.star, side = sw * .24, h = sh * 1.18, x = cx - side + (m.tone === 'grim' ? t * 5 : 0); if (im) { const w = im.width / im.height * h; g.save(); g.globalAlpha = m.tone === 'nasty' ? 1 : C(t / .4) * (m.tone === 'camp' ? 1 : C((d - t) / .3)); const s = 1 + t * .018, pop = m.tone === 'camp' ? (1 - back(t / .45)) * 500 : 0; g.translate(x, cy + sh * .5 + pop); g.scale(s, s); g.drawImage(im, -w / 2, -h * .86, w, h); g.restore(); }
    const right = (f) => inside(g, () => { g.translate(sw * .2, 0); f(); }); right(() => say(g, m, m.star, t, d, { y: cy - sh * .16, big: 74, w: .42, h: .3, most: 2, colour: ink })); right(() => say(g, m, 'is', t, d, { y: cy + sh * .015, big: 34, w: .3, h: .1, late: .25, small: true, colour: m.tone === 'nasty' ? ink : hot })); right(() => say(g, m, leadName(m), t, d, { y: cy + sh * .19, big: 86, w: .44, h: .32, most: 2, late: .4, colour: m.tone === 'nasty' ? '#ffffff' : hot })); return;
  }
  const name = shown(m), len = letters(name).length; inside(g, () => say(g, m, name, t, d, { big: len < 9 ? 230 : 168, w: .86, h: .7, most: 4 }));
  if (m.tone === 'grim') { const b = out(t / 1.6); g.fillStyle = hot; g.globalAlpha = .6 * C((d - t) / .35); g.fillRect(cx - 150 * b, cy + sh * .4, 300 * b, 1.5); g.globalAlpha = 1; }
}
export function sting(g, m, t, d) {   // shape, emblem, name; always the studio's own two inks
  const L = m.logo; g.fillStyle = L.paper; g.fillRect(0, 0, W, H); const wipe = out(t / .5); g.save(); g.globalAlpha = .13; g.fillStyle = L.ink; for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(cx, cy, 210 + i * 170 * wipe, 150 + i * 118 * wipe, 0, 0, 7); g.lineWidth = 34; g.strokeStyle = L.ink; g.stroke(); } g.restore();
  const y = cy - 74; drawLogo(g, L, cx, y, 360, C((t - .55) / 1.3) || (t > .55 ? 1e-4 : -1), C(t / .5)); const f = { family: 'Londrina Solid', weight: 900, upper: true, track: .02, lead: 1 }, b = balance(g, m.studio, f, 1000, 120, 96, 14, 2);
  g.fillStyle = L.ink; write(g, b, cx, cy + 190, (i, n) => { const s = back((t - 1.1 - i / n * .5) / .3); if (s <= .02) return false; g.translate(0, (1 - s) * 60); g.scale(1, Math.max(.01, s)); });
  const p = balance(g, 'presents', { family: 'Londrina Solid', weight: 400, track: .1 }, 400, 40, 30); g.globalAlpha = C((t - 2) / .3); write(g, p, cx, cy + 274); g.globalAlpha = 1; const o = C((t - d + .3) / .3); if (o) { g.fillStyle = `rgba(0,0,0,${o})`; g.fillRect(0, 0, W, H); }
}
export function credits(g, m, t, d, art) {   // logo, star, billing
  g.fillStyle = '#060506'; g.fillRect(0, 0, W, H); const [sw, sh] = safe(m.tone), [, ink, hot] = paper(m.tone, m.topic), a = C(t / .5) * C((d - t) / .7), col = m.tone === 'nasty' ? '#ffd81f' : ink; g.globalAlpha = a;
  inside(g, () => { g.fillStyle = col; write(g, balance(g, shown(m), FONTS[m.tone], sw * .7, sh * .24, 74, 10, 2), cx, cy - sh * .27); });
  const small = { family: 'Hanken Grotesk', weight: 500, lead: 1.4 }, bill = [`${whole(m.star)} as ${whole(leadName(m))}`, whole(`A ${m.studio} picture`)].join('  ·  '); g.globalAlpha = a * C((t - .5) / .5); g.fillStyle = '#e9e2d6'; write(g, balance(g, bill, small, sw * .72, sh * .2, 27, 11, 3), cx, cy - sh * .02);
  g.globalAlpha = a * C((t - .9) / .5); if (art?.star) { const h = sh * .34, w = h * .8; g.save(); g.beginPath(); g.arc(cx - 104, cy + sh * .27, sh * .135, 0, 7); g.fillStyle = hot; g.fill(); g.clip(); const im = art.star, k = sh * .62; g.drawImage(im, cx - 104 - im.width / im.height * k / 2, cy + sh * .14, im.width / im.height * k, k); g.restore(); }
  g.fillStyle = m.logo.paper; g.beginPath(); g.arc(cx + 104, cy + sh * .27, sh * .135, 0, 7); g.fill(); drawLogo(g, m.logo, cx + 104, cy + sh * .27, sh * .17); g.globalAlpha = 1;
}
