// Animal side-by-side page. ?manual moves time only on __tick.
import { COMPARE as C, HERDS, UNITS, heightOf, scaleOf } from './data.js';
import { frameAt } from '../sprites/atlas.js';
import { base, individual } from './genes.js';
import { drawUnit } from './draw.js';
const Q = new URLSearchParams(location.search), $ = (id) => document.getElementById(id), ANIMS = ['idle', 'move', 'attack', 'flinch', 'defeat'], SMOOTH = 240;
let large = false, speed = 1, T = 0, loaded = 0, total = 0; const cells = [];
const cell = (box, c, label) => { const d = document.createElement('div'); d.className = c.top ? 'cell top' : 'cell'; d.innerHTML = `<canvas></canvas><i>${label}</i>`; box.append(d); cells.push({ ...c, d, cv: d.firstChild, on: false, last: null }); return cells[cells.length - 1]; };
const fill = (p, cs) => { total++; p.then((a) => { cs.forEach((c) => { c.at = a; }); loaded++; }, (e) => console.error(e.message)); };
for (const r of C.rows) {
  const row = document.createElement('div'); row.className = r.wide ? 'row wide' : 'row'; row.innerHTML = `<div class="lab"><b class="cond">${r.name}</b><span>${r.shape}</span></div><div class="cells"></div>`; $('rows').append(row);
  const k = r.smooth ? heightOf(r.kind) / SMOOTH : scaleOf(r.kind); fill(base(r.smooth ? r.kind + '-smooth' : r.kind), ANIMS.map((a) => cell(row.lastChild, { key: r.kind + (r.smooth ? '-smooth' : ''), a, kind: r.kind, k }, a)));
}
let q = Promise.resolve();   // one individual at a time, with a breath between, so the page never freezes
for (const kind of Object.keys(HERDS)) HERDS[kind].forEach((h, i) => { const c = cell($('herd-' + kind), { key: kind + ':' + h.name, a: 'show', kind, k: scaleOf(kind, h.gene), top: h.gene.top, off: i * 0.55 }, `<b>${h.name}</b>${h.note}`); fill((q = q.then(() => new Promise((r) => setTimeout(r, 15))).then(() => individual(kind, h.gene))), [c]); });
const io = new IntersectionObserver((es) => { for (const e of es) cells.find((c) => c.d === e.target).on = e.isIntersecting; }, { rootMargin: '200px' }); cells.forEach((c) => io.observe(c.d));
function frame(c) {
  const U = UNITS[c.kind], at = c.at, t = (T % C.cycle) - C.start;
  if (c.a === 'show') { const s = (T + c.off) % 6; return s < 3.4 ? frameAt(at, 'idle', T + c.off) : frameAt(at, 'move', T + c.off); }   // the herd stands, then runs on the spot
  if (c.a === 'idle' || c.a === 'move') return frameAt(at, c.a, T); if (t < 0) return frameAt(at, 'idle', T);
  if (c.a === 'attack') return t < U.total ? frameAt(at, 'attack', t, U.hit, U.total) : frameAt(at, 'idle', T);
  if (c.a === 'flinch') return t < at.anims.flinch.len ? frameAt(at, 'flinch', t) : frameAt(at, 'idle', T);
  return frameAt(at, 'defeat', t);
}
const unit = () => { const w = document.querySelector('main').clientWidth; return (large ? 1.6 : 1) * (w < 700 ? (large ? 0.62 : 0.62) : Math.min(1, w / 1460)); };
function size() { const z = unit(); for (const c of cells) { const H = heightOf(c.kind) * z; c.d.style.setProperty('--h', Math.round(c.kind === 'eagle' ? H * 1.55 + 50 : c.kind === 'elephant' ? H * 1.25 + 40 : c.a === 'show' ? H * (c.kind === 'frog' ? 2.05 : 1.3) + 74 : Math.max(120, H * (c.kind === 'frog' ? 1.95 : 1.15) + 44)) + 'px'); } }
function draw(force) {
  const dpr = Math.min(3, devicePixelRatio || 1), z = unit();
  for (const c of cells) {
    if (!c.at || (!c.on && !force)) continue; const w = c.d.clientWidth, h = c.d.clientHeight, W = Math.round(w * 2 * dpr), H = Math.round(h * dpr); if (c.cv.width !== W || c.cv.height !== H) { c.cv.width = W; c.cv.height = H; c.last = null; }
    const f = frame(c), key = f + '|' + z + (c.at.glow ? Math.floor(T * 15) : ''); if (key === c.last) continue; c.last = key;
    const g = c.cv.getContext('2d'), at = c.at, k = c.k * z * dpr, x = w * ((c.a === 'attack' ? 0.4 : c.a === 'defeat' ? 0.54 : 0.48) + 0.5) * dpr, y = (h - (c.a === 'show' ? 62 : 32)) * dpr; g.clearRect(0, 0, W, H);
    const [sx, sw, sy] = at.shadow[f]; g.fillStyle = 'rgba(30,22,14,.4)'; g.beginPath(); g.ellipse(x + sx * k, y + sy * k, sw * k, sw * k * 0.2, 0, 0, 6.283); g.fill(); drawUnit(g, at, f, x, y, k, false, T);
  }
}
const press = (el, on) => el.setAttribute('aria-pressed', String(on));
$('big').onclick = () => { large = !large; document.body.classList.toggle('large', large); press($('big'), large); size(); };
$('slow').onclick = () => { speed = speed === 1 ? 0.25 : 1; press($('slow'), speed !== 1); };
addEventListener('resize', size); size();
let last = performance.now(); requestAnimationFrame(function loop(t) { requestAnimationFrame(loop); const dt = Math.min(0.05, (t - last) / 1000); last = t; if (!Q.has('manual')) { T += dt * speed; draw(); } });
window.__tick = (dt) => { T += dt; draw(true); };
// for the check: how far a standing animal sticks out of its cell, as a share of the cell's width
window.__spill = () => Math.max(...cells.filter((c) => c.at && c.a !== 'attack').map((c) => (c.at.w * 0.8 * c.k * unit()) / c.d.clientWidth));
window.__state = () => ({ loaded: loaded === total, cells: cells.map((c) => ({ sheet: c.key, anim: c.a, frame: c.at ? frame(c) : null })) });
