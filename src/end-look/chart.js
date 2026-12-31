// The ninety years as lines: where everything stands, for a drawing of any size. The marks are those of today's chart: year and side of each deciding moment.
export function chart(F, { W, H, l = 0, r = 0, t = 10, b = 20, power = 1 }) {
  const top = Math.max(1, ...F.line.flat()), X = (y) => l + (y / 90) * (W - l - r), Y = (v) => H - b - Math.pow(v / top, power) * (H - b - t);
  const path = (i, till = 90) => F.line.slice(0, till + 1).map((L, y) => `${y ? 'L' : 'M'}${X(y).toFixed(1)} ${Y(L[i]).toFixed(1)}`).join(''), side = (c) => Math.max(0, F.sides.findIndex((s) => s.color === c)), done = [];
  const marks = F.turns.map((x, i) => { const y = +x.year.replace('Year ', ''), s = side(x.color), m = { i, n: x.n, y, side: s, color: x.color, x: X(y), y0: Y(F.line[Math.min(90, y)][s]) }; m.py = m.y0; for (const o of done) if (Math.hypot(o.x - m.x, o.py - m.py) < 25) m.py = o.py - 25; if (m.py < 13) { m.py = Math.max(...done.filter((o) => Math.abs(o.x - m.x) < 25).map((o) => o.py), m.y0) + 25; } done.push(m); return m; });
  return { X, Y, path, marks, side, top };
}
