// The moving splash the sea animals travel in: one drawn wave (tools/zoo/splash.py), rolled once behind the body and a low swell of it in front.
const W = 116, H = 84, CALM = [0, 1, 6, 7], ROLL = [0, 1, 2, 3, 4, 5, 6, 7], LOW = [0, 7];
export function createWater() {
  let im = null;
  const wave = (g, u, m, frames, fps, t, wide, tall, shift, a) => {
    const w = u.half * wide, h = w * H / W * tall, n = frames[Math.floor(t * fps + (u.i || 0) * 1.7) % frames.length], fade = u.st === 'dead' ? Math.max(0, 1 - u.t * 1.6) : 1; if (!im || fade <= 0) return;
    g.save(); g.translate(Math.round(u.x + m.x), u.y + 14 + Math.min(0, m.y * 0.25)); g.scale(u.dir, 1); g.globalAlpha = fade * a; g.imageSmoothingEnabled = false; g.drawImage(im, n * W, 0, W, H, -w / 2 + shift * w, -h, w, h); g.restore(); g.imageSmoothingEnabled = true;
  };
  return {
    sink: 0.1,
    load: () => im || new Promise((ok) => { const i = new Image(); i.onload = () => { im = i; ok(); }; i.onerror = () => ok(); i.src = 'animals/splash.webp'; }),
    bob: (u, t) => (u.st === 'dead' ? 0 : Math.sin(t * (u.moving ? 9 : 3.2) + (u.i || 0)) * (u.moving ? 7 : 3.5)),
    back: (g, u, m, t) => { const go = u.moving || u.st === 'attack'; wave(g, u, m, go ? ROLL : CALM, go ? 13 : 5, t, 3.3, 0.95, -0.06, 0.72 + 0.28 * u.lit); },
    front(g, u, m, t, k, fx, dt, reduce) {
      wave(g, u, m, LOW, u.moving ? 7 : 2.5, t + 0.2, 3, 0.72, 0.03, 0.72 + 0.28 * u.lit);
      if (u.st !== 'dead' && !reduce && Math.random() < dt * (u.moving ? 26 : 5)) fx.spark(u.x + m.x + u.dir * u.half * (Math.random() * 1.6 - 0.6), u.y - u.L.tall * 0.25, 3, '#D6F0FF', 170, 0.5, 620);
    },
  };
}
