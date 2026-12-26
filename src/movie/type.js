// Fitting anybody's words into a box: wraps on spaces, breaks words that are too long, shrinks until it fits. Nothing the player types can leave its box.
const seg = typeof Intl !== 'undefined' && Intl.Segmenter ? new Intl.Segmenter(undefined, { granularity: 'grapheme' }) : null;
export const letters = (s) => (seg ? [...seg.segment(s)].map((x) => x.segment) : [...s]);
export const clean = (s, max) => letters(String(s ?? '').normalize('NFC').replace(/[\u0000-\u001f\u007f-\u009f\u200b\u200e\u200f\u2028-\u202e\u2060-\u206f\ufeff]/g, ' ').replace(/(\p{M}{3})\p{M}+/gu, '$1').replace(/\s+/g, ' ')).slice(0, max).join('').trim();
const JOINED = /[\u0600-\u08ff\u0900-\u0dff\u0f00-\u0fff\u1000-\u109f\u1780-\u17ff\ufb50-\ufdff\ufe70-\ufefc]/, parts = (s) => (JOINED.test(s) ? [s] : letters(s));   // scripts whose letters join are drawn and moved as whole lines
const FALL = ', "Noto Sans", "Hanken Grotesk", system-ui, "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif';
export const font = (f, px) => `${f.style ?? ''} ${f.weight ?? 400} ${px}px "${f.family}"${FALL}`;
export const width = (g, s, track = 0) => (track ? parts(s).reduce((w, c) => w + g.measureText(c).width + track, -track) : g.measureText(s).width);
export const whole = (s) => s.replaceAll(' ', '\u00a0');   // a name that should not be split over two lines
function wrap(g, text, max, track) {
  const out = []; let line = '';
  for (const word of text.split(' ')) {
    if (width(g, line ? `${line} ${word}` : word, track) <= max) { line = line ? `${line} ${word}` : word; continue; }
    if (line) { out.push(line); line = ''; }
    if (width(g, word, track) <= max) { line = word; continue; }
    for (const c of letters(word)) { if (line && width(g, line + c, track) > max) { out.push(line); line = ''; } line += c; }
  }
  if (line) out.push(line); return out;
}
// f: {family, weight, style, upper, track (share of size), lead}. Returns {size, lines, w, h, step, track}
export function fit(g, text, f, boxW, boxH, big, small = 10, most = 4) {
  const t = f.upper ? text.toLocaleUpperCase() : text; let best = null; g.save();
  for (let px = big; px >= small; px = Math.floor(px * .94)) {
    g.font = font(f, px); const track = (f.track ?? 0) * px, lines = wrap(g, t, boxW, track), step = px * (f.lead ?? 1.05), h = lines.length * step, w = Math.max(...lines.map((l) => width(g, l, track)), 0), broken = lines.join('') !== '' && lines.join(' ') !== t;
    best = { size: px, lines, w, h, step, track, f }; if (h <= boxH && w <= boxW + 1 && lines.length <= most && (!broken || px < big * .5)) break; if (px === small) break;
  }
  g.restore(); return best;
}
// Even out the lines: narrower box, same number of lines, so no single word hangs alone
export function balance(g, text, f, boxW, boxH, big, small, most) {
  let a = fit(g, text, f, boxW, boxH, big, small, most); if (a.lines.length < 2) return a; g.save(); g.font = font(f, a.size); const t = f.upper ? text.toLocaleUpperCase() : text;
  for (let w = boxW * .95; w > boxW * .4; w *= .95) { const l = wrap(g, t, w, a.track); if (l.length > a.lines.length || l.join(' ') !== a.lines.join(' ')) break; a = { ...a, lines: l, w: Math.max(...l.map((x) => width(g, x, a.track))) }; } g.restore(); return a;
}
// each(char index, total, x, y, line) may move, fade or colour a letter before it is drawn
export function write(g, b, cx, cy, each) {
  g.save(); g.font = font(b.f, b.size); g.textBaseline = 'alphabetic'; g.textAlign = 'left'; const total = b.lines.reduce((n, l) => n + parts(l).length, 0); let i = 0;
  b.lines.forEach((l, n) => {
    let x = cx - width(g, l, b.track) / 2; const y = cy - b.h / 2 + b.step * n + b.step * .5 + b.size * .34;
    if (!each && !b.track) { g.fillText(l, x, y); return; }
    const chars = parts(l); let done = '';   // letters keep the kerning of the whole line
    for (const c of chars) { const w = b.track ? g.measureText(c).width + b.track : 0, at = b.track ? x : x + g.measureText(done).width; if (each) { g.save(); g.translate(at, y); if (each(i, total, at, y, n) !== false) g.fillText(c, 0, 0); g.restore(); } else g.fillText(c, at, y); if (b.track) x += w; done += c; i++; }
  }); g.restore();
}
