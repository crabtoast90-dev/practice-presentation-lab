// The moving splash the sea animals travel in. Until the drawn splash exists it is made in code: a mound of water behind, foam in front.
export function createWater() {
  let im = null, meta = null;
  const pic = (src) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });
  const blob = (g, u, m, t, k, front) => {   // k: stage pixels per sheet pixel
    const w = u.half * 1.5, h = u.L.tall * (front ? 0.3 : 0.42), n = 26; g.save(); g.translate(u.x + m.x, u.y + 6); g.globalAlpha = (u.st === 'dead' ? Math.max(0, 0.9 - u.t) : 0.92) * (0.6 + 0.4 * u.lit); if (g.globalAlpha > 0.01) {
      const y = (i, d) => { const p = i / n * 2 - 1; return -h * Math.pow(Math.max(0, 1 - p * p), 0.6) * (0.82 + 0.18 * Math.sin(i * 0.9 - t * 7 * u.dir + d)); };
      for (const [c, s, d] of front ? [['#2E79B8', 1, 0], ['#57A9DC', 0.72, 1.5]] : [['#215C96', 1, 2]]) { g.fillStyle = c; g.beginPath(); g.moveTo(-w, 4); for (let i = 0; i <= n; i++) g.lineTo((i / n * 2 - 1) * w, y(i, d) * s); g.lineTo(w, 4); g.fill(); }
      if (front) { g.strokeStyle = '#EAF7FF'; g.lineWidth = 6; g.lineJoin = 'round'; g.beginPath(); for (let i = 0; i <= n; i++) g.lineTo((i / n * 2 - 1) * w, y(i, 0)); g.stroke(); } }
    g.restore();
  };
  return {
    sink: 0.1,
    async load() { if (meta) return; meta = {}; },
    back: (g, u, m, t, k) => blob(g, u, m, t, k, false),
    front(g, u, m, t, k, fx, dt, reduce) { blob(g, u, m, t, k, true); if (u.st !== 'dead' && !reduce && Math.random() < dt * (u.moving ? 26 : 7)) fx.spark(u.x + m.x - u.dir * u.half * (Math.random() - 0.2), u.y - u.L.tall * 0.2, 3, '#BFE6FF', 170, 0.5, 620); },
  };
}
