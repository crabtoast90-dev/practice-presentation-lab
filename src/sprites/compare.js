// Side-by-side page: every knight plays all five animations in step. ?blind hides the route names, ?manual moves time only on __tick.
import { COMPARE as C, UNITS, VIEW as V } from './data.js';
import { drawFrame, frameAt, loadAtlas } from './atlas.js';
const Q = new URLSearchParams(location.search), blind = Q.has('blind'), $ = (id) => document.getElementById(id), ANIMS = ['idle', 'walk', 'attack', 'flinch', 'defeat'];
let big = 'field', speed = 1, T = 0, cells = [], loaded = 0, total = 0;
const letters = 'ABCDEFG'; let n = 0;
for (const gr of C.groups) {
  const s = document.createElement('section'); s.innerHTML = `<h2 class="cond">${gr.title}</h2>`; $('rows').append(s); n = 0;
  for (const r of gr.rows) {
    total++; const row = document.createElement('div'); row.className = r.tall ? 'row tall' : 'row'; const name = blind ? (r.unit ? 'Extra unit' : letters[n++]) : r.name;
    row.innerHTML = `<div class="lab"><b class="cond">${name}</b>${blind ? '' : `<span>${r.tries}</span><span>${r.cost}</span>`}</div><div class="cells"></div>`; s.append(row);
    for (const a of ANIMS) { const d = document.createElement('div'); d.className = 'cell'; d.innerHTML = `<canvas></canvas><i>${a}</i>`; row.lastChild.append(d); cells.push({ r, a, d, cv: d.firstChild, on: false, last: null }); }
    loadAtlas(r.sheet).then((at) => { for (const c of cells) if (c.r === r) c.at = at; loaded++; }, (e) => console.error(e.message));
  }
}
const io = new IntersectionObserver((es) => { for (const e of es) cells.find((c) => c.d === e.target).on = e.isIntersecting; }, { rootMargin: '200px' }); cells.forEach((c) => io.observe(c.d));
function frame(c) {
  const U = UNITS[c.r.unit || 'knight'], at = c.at, t = ((T % C.cycle) + C.cycle) % C.cycle - C.start;
  if (c.a === 'idle') return frameAt(at, 'idle', T); if (c.a === 'walk') return frameAt(at, 'walk', T);
  if (t < 0) return frameAt(at, 'idle', T);
  if (c.a === 'attack') return t < U.total ? frameAt(at, 'attack', t, U.hit, U.total) : frameAt(at, 'idle', T);
  if (c.a === 'flinch') return t < at.anims.flinch.len ? frameAt(at, 'flinch', t) : frameAt(at, 'idle', T);
  return frameAt(at, 'defeat', t);
}
function draw(force) {
  const dpr = Math.min(3, devicePixelRatio || 1), z = C.scale[big];
  for (const c of cells) {
    if (!c.at || (!c.on && !force)) continue; const w = c.d.clientWidth, h = c.d.clientHeight, W = Math.round(w * 2 * dpr), H = Math.round(h * dpr); /* twice as wide as its cell, so a swing can cross the edge */ if (c.cv.width !== W || c.cv.height !== H) { c.cv.width = W; c.cv.height = H; c.last = null; }
    const f = frame(c), key = f + '|' + z; if (key === c.last) continue; c.last = key;
    const g = c.cv.getContext('2d'), at = c.at; g.clearRect(0, 0, W, H);
    const room = Math.min(1, c.d.parentNode.clientWidth / (big === 'field' ? 1000 : 1300) * (c.d.parentNode.clientWidth < 700 ? (big === 'field' ? 1.6 : 3) : 1)), k = at.pixel ? Math.max(1, Math.round(V.pixelZoom * z * room * dpr)) : V.smooth * z * room * dpr, dx = c.a === 'attack' ? 0.3 : c.a === 'defeat' ? 0.55 : 0.46, x = w * (dx + 0.5) * dpr, y = (h - 34) * dpr;
    const [sx, sw, sy] = at.shadow[f]; g.fillStyle = 'rgba(10,12,20,.4)'; g.beginPath(); g.ellipse(x + sx * k, y + sy * k, sw * k, sw * k * 0.22, 0, 0, 6.283); g.fill(); drawFrame(g, at, f, x, y, k, false);
  }
}
function tick(dt) { T += dt * speed; draw(); }
const press = (el, on) => el.setAttribute('aria-pressed', String(on));
$('big').onclick = () => { big = big === 'field' ? 'large' : 'field'; document.body.classList.toggle('large', big === 'large'); press($('big'), big === 'large'); };
$('slow').onclick = () => { speed = speed === 1 ? 0.25 : 1; press($('slow'), speed !== 1); };
if (blind) { document.body.classList.add('blind'); $('note').remove(); $('title').textContent = 'Compare'; document.title = 'Compare'; }
let last = performance.now(); requestAnimationFrame(function loop(t) { requestAnimationFrame(loop); const dt = Math.min(0.05, (t - last) / 1000); last = t; if (!Q.has('manual')) tick(dt); });
window.__tick = (dt) => { T += dt; draw(true); };
window.__state = () => ({ loaded: loaded === total, cells: cells.map((c) => ({ sheet: c.r.sheet, anim: c.a, frame: c.at ? frame(c) : null })) });
