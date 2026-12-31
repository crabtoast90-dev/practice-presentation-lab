// The numbers of the 3D stage that this test uses, frozen from src/fight-look-3d/data.js on 2026-12-31. The budget is the fight's: every version is held to it on a phone.
export const SKY = { span: 1.95 }, STEPS = ['low', 'mid', 'high'], TOUCH_MAP = 384;
export const BUDGET = { calls: 60, triangles: 140e3, fill: { low: 6, mid: 8, high: 11 }, memory: { low: 90, mid: 210, high: 620 }, load: { low: 2.6, mid: 5.6, high: 11 }, think: 3 };
export const QUALITY = {
  low:  { px: .55e6, ratio: 1.25, edge: 0, map: 192, sky: 1024, glow: [4, 3], sprites: 130, shards: 60, paint: 1.3, seg: 40, rocks: 26, stars: 260 },
  mid:  { px: 1.15e6, ratio: 2, edge: 2, map: 384, sky: 1024, glow: [2, 5], sprites: 260, shards: 130, paint: 2.8, seg: 56, rocks: 44, stars: 520 },
  high: { px: 3.4e6, ratio: 2, edge: 4, map: 640, sky: 2048, glow: [2, 6], sprites: 420, shards: 240, paint: 5, seg: 96, rocks: 70, stars: 900 },
};
export const HEAVEN = { heat: '#ff7a34', cold: '#4f8dff', water: '#2fcf9a', light: '#e8b55a', shadow: '#8a5cff' }, STAR = { heat: [1, .46, .12], cold: [.36, .62, 1], water: [.16, .85, .62], light: [1, .80, .42], shadow: [.50, .30, 1] };
