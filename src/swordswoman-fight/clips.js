// Her finished moves, unpacked: every moment as plain numbers about the place where she started, facing away along +z.
import { clamp } from './math.js';
export const NB = 29, WIDTH = NB * 7 + 21, FPS = 60;
export function unpack(info, buffer) {
  const raw = new Int16Array(buffer), moves = {};
  for (const [name, m] of Object.entries(info)) {
    if (name === 'cloak') continue; const n = m.frames, a = new Float32Array(n * WIDTH); for (let i = 0; i < a.length; i++) { const k = i % WIDTH, place = k < NB * 3 || (k >= NB * 7 && (k - NB * 7) % 7 < 3); a[i] = raw[m.at + i] / (place ? 5000 : 32000); } moves[name] = { name, n, a, time: (n - 1) / FPS, hits: m.hits, stops: m.stops };
  }
  return moves;
}
/** When each foot stands: [from, to] in seconds, from how the ball of the foot moves. */
export function plants(m, toe) {
  const out = []; for (const b of toe) { const runs = []; let on = false; for (let i = 0; i < m.n; i++) { const o = i * WIDTH + b * 3, p = Math.max(0, i - 1) * WIDTH + b * 3, q = Math.min(m.n - 1, i + 1) * WIDTH + b * 3, v = Math.hypot(m.a[q] - m.a[p], m.a[q + 2] - m.a[p + 2]) * 30, down = v < .3 && m.a[o + 1] < .045; if (down && !on) runs.push([i / FPS, i / FPS]); if (down) runs.at(-1)[1] = i / FPS; on = down; } out.push(runs.filter(([a, b]) => b - a > .05)); } return out;
}
export function at(m, t, out) {
  const f = clamp(t * FPS, 0, m.n - 1), i = Math.min(m.n - 2, Math.floor(f)), u = f - i, o = i * WIDTH, a = m.a; for (let k = 0; k < WIDTH; k++) out[k] = a[o + k] + (a[o + WIDTH + k] - a[o + k]) * u;
  for (let k = NB * 3; k < WIDTH; k += k < NB * 7 ? 4 : 7) { const q = k >= NB * 7 ? k + 3 : k, l = Math.hypot(out[q], out[q + 1], out[q + 2], out[q + 3]) || 1; out[q] /= l; out[q + 1] /= l; out[q + 2] /= l; out[q + 3] /= l; } return out;
}
