// For looking at the animals, not part of the game.   ?parade=dog,cat   every animation of each animal side by side, looping, then three individuals.   ?pit=dog,cat:frog,cobra   a fight between chosen animals, over and over.
import { drawUnit } from '../animals/draw.js';
import { frameAt } from '../sprites/atlas.js';
import { artOf, shape } from './art.js';
import { LOOK, SHOW, SPECIES } from './data.js';
import { fight } from './fight.js';
import { statsOf } from './rules.js';
import { createWater } from './water.js';

let id = 9000; const make = (kind, look, genes = [1, 1, 1, 1], red = false) => ({ id: id++, kind, name: SPECIES[kind].name, genes, look: { hue: 0, light: 0.5, pattern: 0.5, size: 0.5, ...look }, foe: red });
export async function parade(Q, view) {
  const $ = (i) => document.getElementById(i); $('screen').hidden = true; $('top').hidden = true; $('over').hidden = true; let t = 0;
  if (Q.has('pit')) {
    const [a, b] = Q.get('pit').split(':').map((s) => s.split(',')); $('fight').hidden = false; let seed = 5, busy = true, off = 1;
    const go = async () => { busy = true; const F = [a, b].flatMap((ks, side) => ks.map((k, i) => { const an = make(k, { hue: (i * 0.37 + side * 0.2) % 1, light: (i * 0.29 + 0.3) % 1, pattern: (i * 0.41 + 0.2) % 1 }, i === 0 ? [1, 1, 3, 1] : [1, 1, 1, 1], !!side); return { id: an.id, side, kind: k, name: an.name, animal: an, stats: statsOf(k, an.genes), edge: 1 }; })); await view.load(F, fight(F, seed++)); view.start(go); busy = false; };
    go(); return { tick(dt) { if (!busy) view.tick(dt); if ((off -= dt) < 0) { off = 2; $('banner').classList.remove('on'); } }, state: () => ({ busy, fight: busy ? null : view.state() }) };
  }
  const kinds = Q.get('parade').split(','), cv = document.createElement('canvas'), g = cv.getContext('2d'), water = createWater(); cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%'; document.body.append(cv); const bg = await new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.src = 'animals/zoo.webp'; }); await water.load();
  const rows = await Promise.all(kinds.map(async (k) => { const list = [make(k), make(k, { hue: 0.95, light: 0.85, pattern: 0.95 }, [1, 1, 1, 1], true), make(k, { hue: 0.3, light: 0.15, pattern: 0.1 }), make(k, { hue: 0.6, light: 0.6 }, [3, 1, 1, 1], true)]; const arts = await Promise.all(list.map((a) => artOf(a, a.foe))); return { k, L: LOOK[k], arts, s: shape(k, arts[0]) }; }));
  const S = ['idle', 'move', 'attack', 'flinch', 'defeat'], CW = 330, RH = Math.max(240, ...rows.map((r) => r.L.tall + 90)), W = CW * 9, H = RH * rows.length;
  return { state: () => ({ ready: true, t }), tick(dt) {
    t += dt; const w = innerWidth, h = innerHeight, z = Math.min(w / W, h / H); cv.width = w * devicePixelRatio; cv.height = h * devicePixelRatio; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#5d7a3c'; g.fillRect(0, 0, cv.width, cv.height); const Z = z * devicePixelRatio;
    rows.forEach((r, j) => { for (let c = 0; c < 9; c++) {
      const at = c < 5 ? r.arts[0] : r.arts[c - 5], an = c < 5 ? S[c] : 'idle', x = (c + 0.5) * CW, y = (j + 1) * RH - 26, k = r.s.k, flip = c >= 5 && c % 2 === 0; if (!at) continue; const L = r.L, tt = t % 1.8, n = an === 'attack' ? (tt < L.total ? frameAt(at, 'attack', tt, L.hit, L.total) : frameAt(at, 'idle', t)) : an === 'flinch' ? (tt < 0.34 ? frameAt(at, 'flinch', tt) : frameAt(at, 'idle', t)) : an === 'defeat' ? frameAt(at, 'defeat', t % 2.6) : frameAt(at, an, t + c * 0.3);
      if (c === 0) { g.setTransform(Z, 0, 0, Z, 0, 0); const s = Math.max(W / 1440, 1); g.save(); g.beginPath(); g.rect(0, y + 26 - RH, W, RH); g.clip(); g.drawImage(bg, 0, 420, 1440, 330, 0, y + 26 - RH, W, RH); g.restore(); }
      const u = { ...r, kind: r.k, x, y, dir: flip ? -1 : 1, half: r.s.half, st: an === 'defeat' ? 'dead' : an, t: an === 'defeat' ? t % 2.6 : t, lit: 1, moving: an === 'move', i: c }, wet = L.water; g.setTransform(Z, 0, 0, Z, 0, 0); if (!wet) { const [sx, sw, sy] = at.shadow[n]; g.fillStyle = 'rgba(30,22,14,.4)'; g.beginPath(); g.ellipse(x + sx * k * u.dir, y + sy * k, sw * k, sw * k * 0.2, 0, 0, 6.3); g.fill(); } else water.back(g, u, { x: 0, y: 0 }, t, k);
      const sink = wet && an !== 'defeat' ? water.sink * L.tall + water.bob(u, t) : 0; g.setTransform(1, 0, 0, 1, 0, 0); g.save(); if (sink) { g.beginPath(); g.rect(0, 0, 99999, (y + 8) * Z); g.clip(); } drawUnit(g, at, n, x * Z, (y + sink) * Z, k * Z, flip, t + c); g.restore(); g.setTransform(Z, 0, 0, Z, 0, 0); if (wet) water.front(g, u, { x: 0, y: 0 }, t, k, { spark() {} }, dt, true);
    } });
  } };
}
