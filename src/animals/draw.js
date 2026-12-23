// Draws a pixel sprite at any size with even pixels: enlarged to whole pixels first, then eased down to the exact size.
const big = document.createElement('canvas'), bg = big.getContext('2d');
export function drawUnit(g, a, n, x, y, k, flip, shine) {   // k: canvas pixels per art pixel; shine: seconds, for a top-grade gene's glint
  const { w, h, cols } = a, sx = (n % cols) * w, sy = Math.floor(n / cols) * h, z = Math.max(1, Math.ceil(k - 0.02)), W = w * z, H = h * z;
  if (big.width < W || big.height < H) { big.width = Math.max(big.width, W); big.height = Math.max(big.height, H); }
  bg.globalCompositeOperation = 'source-over'; bg.clearRect(0, 0, W + 1, H + 1); bg.imageSmoothingEnabled = false; bg.drawImage(a.im, sx, sy, w, h, 0, 0, W, H);
  if (a.glow) { const p = Math.pow(Math.max(0, Math.sin(shine * 2.6)), 2.5);   // a glint, then the markings go dark again
    bg.globalCompositeOperation = 'lighter'; bg.globalAlpha = 0.75 * p; bg.drawImage(a.glow, sx, sy, w, h, 0, 0, W, H); bg.globalAlpha = 1; }
  g.save(); g.translate(x, y); if (flip) g.scale(-1, 1); g.imageSmoothingEnabled = Math.abs(z - k) > 0.01 || !a.pixel; g.imageSmoothingQuality = 'high'; g.drawImage(big, 0, 0, W, H, -a.anchorX * k, -a.groundY * k, w * k, h * k); g.restore();
}
