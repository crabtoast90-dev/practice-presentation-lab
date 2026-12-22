# Pharos Academy v2

A walkable campus built entirely in code: one self-contained page, no downloads, no services.

- **Open it:** `dist/pharos-academy-v2.html` in any recent browser (double-click works, offline too).
- **Walk:** WASD or arrows, mouse to look (click to capture it), Shift to hurry. On a phone the left thumb walks and the right thumb looks.
- **Viewpoints:** 1 gate, 2 processional way, 3 quad and Great Hall, 4 Flame court, 5 the whole campus. **N** switches day and night.
- **Rebuild:** `npm install`, then `node build.mjs`.

| Folder or file | What it holds |
|---|---|
| `src/campus.js` | the layout: every building, court, garden and prop scene |
| `src/kit.js` | the masonry kit: walls, tracery, roofs, stairs, portals, braziers |
| `src/statues.js` | the sculpted champions, ravens, anvil |
| `src/heraldry.js` | House arms, banners, stained glass, honour rolls |
| `src/textures.js`, `src/shade.js` | stone, slate, timber; light, shadow, sky, water |
| `src/terrain.js`, `src/flora.js` | crag, lake, mountains; trees, hedges, flowers |
| `src/backdrop.js` | the framed peaks, the clouds, the birds |
| `src/arcane.js` | the inlaid quad floor, glowing inlays, crystals, the Broken Moon |
| `src/walk.js`, `src/main.js` | walking and collisions; page, controls, viewpoints |
| `shots.mjs`, `walk.mjs`, `flick.mjs`, `live.mjs` | checks: pictures, walk routes, frame-to-frame flicker, real controls |
| `sp4.mjs` | speed against another build on the same machine |

v2 is a polish of `pharos/` (v1, unchanged): same layout, buildings, viewpoints and Houses. Stone, rock, trees, mountains, sky and birds adapt techniques from Evenfall v2.
