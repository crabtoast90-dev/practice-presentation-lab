// Where the time of a picture goes (Brian, 2026-12-31: the map lags on a phone late in the game). No picture in here, and it changes nothing: whatever is called through time() is timed under a name, without what is timed inside it under another.
// rivals: their thinking; rules: one step of the years; raiders: their flying and whom they meet; made: making raiders as strong as the year asks for; fights: a fight, on the page or settled at once; picture: the map; strength: measuring the numbers for the page; panels: the boards and bars around the map. What is left of a picture's work is the rest of the page.
// Read by the debug panel's report (debug.js) and by scripts/galaxy4-pace.mjs.
const clock = () => performance.now(); let open = null, sums = {};
export function time(name, f) {
  const up = open, me = open = { inner: 0 }, t = clock();
  try { return f(); } finally { const d = clock() - t; sums[name] = (sums[name] ?? 0) + d - me.inner; open = up; if (up) up.inner += d; }
}
export const take = () => { const s = sums; sums = {}; return s; }; // what came together since the last time it was asked

// ---- Work that is allowed to wait for a picture
// Some steps of the rules and some thoughts take a tenth of a second and more on a phone. They are written so that they can stop in the middle (function*), and each stop is a place where the page may draw a picture before the rest (step in main.js). Nothing else may happen to the game in between, so what comes out is the same as in one go, which is how everybody else calls them: whole() runs such a piece to its end.
export const whole = (run) => { let r; do r = run.next(); while (!r.done); return r.value; };
// The same pieces, timed under a name.
export function* timed(name, run) { for (;;) { const r = time(name, () => run.next()); if (r.done) return r.value; yield r.value; } }
