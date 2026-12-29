// A played gift gets its moment: her picture, the gift's name, the line, a short burst drawn in code. A press skips it.
import { FOES, SPIES, NATURES } from './cards.js';
import { name, natureOf } from './engine.js';
import { icon, mark } from './icons.js';
import { audio } from './audio.js';
const box = document.querySelector('#moment'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches, COL = { sight: '#7cc7ea', guile: '#b796ee', force: '#f0805a' };
const foePic = { hollis: (N, t) => (t.foe === 'hush' ? 'hollis-hush' : t.foe === 'breath' || N.E.me >= 2 ? 'hollis-breath' : 'hollis-pier'), reyes: (N, t) => (t.win ? 'reyes-coming' : 'reyes-crew') };
export function warm(art) { const go = () => ['sayo-act', 'mikage-act', 'akane-act', 'hollis-pier', 'reyes-crew', 'terminal', 'yard', 'sayo-who', 'mikage-who', 'akane-who', 'hollis-hush', 'hollis-breath', 'reyes-coming'].forEach((n) => { new Image().src = art(n); }); if (document.readyState === 'complete') setTimeout(go, 300); else addEventListener('load', () => setTimeout(go, 300)); }

export function moment({ N, t, x, settled, fast }) {
  const n = natureOf(t.mine), E = N.E, fp = foePic[E.id]?.(N, t), pts = settled ? x.points : 0, who = t.win ? SPIES[N.spy].name : { hollis: 'Hollis', reyes: 'Reyes' }[E.id] ?? 'Lantern', first = x.tries[0] === t;
  box.className = `${n} ${t.win ? 'won' : 'lost'}${fp ? ' face' : ''}`; box.hidden = false;
  box.innerHTML = `<div class="her" style="background-image:url(registry/${N.spy}-${n === 'guile' && t.mine !== 'quiet' ? 'who' : 'act'}.webp)" data-spy="${N.spy}"></div>${fp ? `<div class="him" style="background-image:url(registry/${fp}.webp)"></div>` : `<div class="it ${natureOf(t.foe)}">${icon(t.foe)}</div>`}<canvas></canvas><div class="words"><p class="mine">${mark(n)}${first ? '' : x.ahead ? 'Changed to' : t.mine === x.tries[0].mine ? 'And at once, against the same card' : 'And at once'}</p><h2>${name(t.mine)}</h2><p class="vs ${natureOf(t.foe)}">${icon(t.foe)}<span>against <b>${name(t.foe)}</b></span>${t.odd ? '<em>★ breaks the circle</em>' : t.turned ? `<em>${t.mine === 'asylum' ? 'because you walked the yard' : `by the trick on ${t.win ? name(t.mine) : name(t.foe === 'breath' ? t.foe : t.mine)}`}</em>` : ''}</p><p class="line">${t.line}</p>${settled ? `<ul>${x.notes.map((q) => `<li>${q}</li>`).join('')}</ul><p class="score${pts ? '' : ' dim'}">${pts ? `${who} ${pts === 2 ? 'scores two' : 'scores'}` : 'Nobody scores'}</p>` : `<p class="score dim">${t.mine === 'quick' && !t.win ? 'But she is quick' : 'But Hollis is quick'}</p>`}</div><p class="skip">Press to go on</p>`;
  audio.play(n); setTimeout(() => settled && audio.play(t.win ? 'win' : 'lose'), 380);
  const cv = box.querySelector('canvas'), stop = calm ? () => {} : burst(cv, n, t.win), words = t.line.split(' ').length + x.notes.join(' ').split(' ').length * (settled ? 1 : 0), long = fast ? 60 : 1700 + words * 210;
  return new Promise((ok) => { let over = false; const end = () => { if (over) return; over = true; clearTimeout(timer); box.removeEventListener('pointerdown', end); removeEventListener('keydown', end); stop(); box.hidden = true; ok(); }; const timer = setTimeout(end, long); setTimeout(() => { if (!over) { box.addEventListener('pointerdown', end); addEventListener('keydown', end); } }, fast ? 0 : 180); });
}

// Force breaks, Guile slips away in slices, Sight closes in on one point.
function burst(cv, n, win) {
  const r = Math.min(2, devicePixelRatio || 1), w = cv.width = innerWidth * r, h = cv.height = innerHeight * r, g = cv.getContext('2d'), c = COL[n], t0 = performance.now(), rnd = Math.random; let raf = 0;
  const bits = Array.from({ length: n === 'force' ? 54 : 26 }, () => ({ a: rnd() * 6.283, v: .25 + rnd() * .9, s: .3 + rnd(), y: rnd(), l: .2 + rnd() * .7, d: rnd() * .25 })), cx = w * (w > h ? .3 : .5), cy = h * (w > h ? .5 : .26);
  const frame = (now) => { const t = Math.max(0, now - t0) / 1000; g.clearRect(0, 0, w, h); if (t > 1.3) return; const o = 1 - (1 - Math.min(1, t / .8)) ** 3, fade = Math.max(0, 1 - t / 1.2); g.strokeStyle = g.fillStyle = c;
    if (n === 'force') { g.globalAlpha = fade * .9; for (const b of bits) { const d = o * b.v * w * .5, x = cx + Math.cos(b.a) * d, y = cy + Math.sin(b.a) * d, k = b.s * 26 * r * fade; g.save(); g.translate(x, y); g.rotate(b.a + t * 3 * b.v); g.beginPath(); g.moveTo(-k, -k * .3); g.lineTo(k, 0); g.lineTo(-k * .4, k * .5); g.fill(); g.restore(); } g.lineWidth = 14 * r * fade; g.beginPath(); g.arc(cx, cy, o * w * .3, 0, 6.29); g.stroke(); }
    if (n === 'guile') { for (const b of bits) { const p = Math.min(1, Math.max(0, (t - b.d) / .6)); if (!p) continue; g.globalAlpha = (1 - p) * .55; const len = w * b.l, x = -len + p * (w + len); g.fillRect(x, b.y * h, len, (2 + b.s * 9) * r * (1 - p)); } }
    if (n === 'sight') { g.lineWidth = 2 * r; for (let i = 0; i < 4; i++) { const p = Math.min(1, Math.max(0, (t - i * .09) / .5)), R = w * .55 * (1 - p) ** 2 + (18 + i * 16) * r; g.globalAlpha = p * fade * .9; g.beginPath(); g.arc(cx, cy, R, i + t, i + t + 4.6); g.stroke(); } g.globalAlpha = fade * .7; const q = Math.min(1, t / .35); g.fillRect(0, cy - r, cx * q, 2 * r); g.fillRect(w - (w - cx) * q, cy - r, (w - cx) * q, 2 * r); }
    if (!win && t < .5) { g.globalAlpha = (.5 - t) * .5; g.fillStyle = '#05070b'; g.fillRect(0, 0, w, h); } g.globalAlpha = 1; raf = requestAnimationFrame(frame); };
  raf = requestAnimationFrame(frame); return () => cancelAnimationFrame(raf);
}
