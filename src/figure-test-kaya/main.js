// One page to judge her on: figures side by side in the squad fight's own night, seen by its own camera, each behind a letter.
import { createView } from '../registry-squad/view.js';
import * as C from '../registry-squad/figure/clips.js';
import { wear, wearRemade } from './figures.js';
const $ = (id) => document.getElementById(id), q = new URLSearchParams(location.search), TEST = q.has('test'), wait = (s) => new Promise((ok) => waits.push({ at: time + s, ok })); let time = 0; const waits = [];
// who stands where; the order was dealt once and stays
const WHO = [
  { name: 'Castle rogue (Royal Squad)', body: 'castle', ownWeapon: true },
  { name: 'Kaya made Kelly\'s way', body: 'kaya' },
  { name: 'Old Kaya (paid, first try)', body: null },
  { name: 'Remade Kaya (paid, second try)', body: 'kaya', remade: true },
], ROW = 14.6, STEP = WHO.length > 3 ? 1.2 : 1.5, FIRST = 21.9 - (STEP * (WHO.length - 1)) / 2, SHIFT = -6.3, // a clear stretch of the yard, and how far they walk before they come back
   LOOK = [Math.sin(0.62), Math.cos(0.62)];
const view = createView($('c'), { still: TEST }), size = () => view.size(innerWidth, innerHeight, Math.min(devicePixelRatio, 1.5)); size(); addEventListener('resize', size);
const list = q.has('twelve') ? Array.from({ length: 12 }, () => WHO[1]) : WHO, F = { fig: list.map((w, i) => ({ ...w, uid: i + 1, letter: String.fromCharCode(65 + i), at: q.has('twelve') ? [13 + (i % 6) * 1.6, i < 6 ? 8 : 10] : [FIRST + i * STEP, ROW] })), face: 1, side: 0, near: false, alone: 0, names: false, busy: false, down: false };
const all = (f) => F.fig.forEach(f), P = (f) => view.body(f.uid), mean = (i) => F.fig.reduce((n, f) => n + P(f).act.root[i], 0) / F.fig.length, face = () => all((f) => view.turn(f.uid, LOOK[0] * F.face, LOOK[1] * F.face));
function camera() { view.goal.dist = F.near ? 11.5 : 25; view.goal.pitch = F.near ? 0.5 : 0.86; view.goal.yaw = 0.62; follow(); if (F.alone) view.closeUp(F.alone, F.alone, { dist: 5.6 }); else view.wide(); }
const follow = () => { view.goal.x = mean(0); view.goal.z = mean(1); if (F.near) { view.goal.dist = F.down ? 15 : 11.5; if (F.down) { view.goal.x += LOOK[0] * 1.4; view.goal.z += LOOK[1] * 1.4; } } }; let low = 0;
// one alone: always from the same side and height, so that every figure is seen alike, and it goes with them
function beside(dt) { if (!F.alone) return; const [x, z] = view.body(F.alone).act.root, p = 0.22, d = 5.6; low += ((F.down ? 1 : 0) - low) * Math.min(1, dt * 4); const y = 1.12 - 0.6 * low; view.cam.position.set(x + LOOK[0] * Math.cos(p) * d, y + Math.sin(p + 0.3 * low) * d, z + LOOK[1] * Math.cos(p) * d); view.cam.lookAt(x, y, z); view.cam.updateMatrixWorld(); }
const doing = async (f) => { if (F.busy) return; F.busy = true; bar(); try { await f(); } finally { F.busy = false; bar(); } };
const DO = {
  walk: () => doing(async () => { for (const [x0, x1] of [[0, SHIFT], [SHIFT, 0]]) { let l = 0; all((f) => { l = Math.max(l, view.walk(f.uid, [[f.at[0] + x0, f.at[1] + F.side], [f.at[0] + x1, f.at[1] + F.side]])); }); await wait(l + 0.1); } face(); await wait(0.4); }),
  fire: () => doing(async () => { let l = 0; all((f) => { l = view.clip(f.uid, 'BURST', () => { if (!F.alone || F.alone === f.uid) shot(P(f)); }); }); await wait(l); }),
  turn: () => doing(async () => { F.face *= -1; face(); await wait(0.45); }),
  wind: () => doing(async () => { F.side = F.side ? 0 : 1; all((f) => { const c = view.chest(f.uid); view.puff(c, 18, [0.10, 0.22, 0.28]); view.shapes.ring(c, [0.4, 0.9, 1], 1.4, 0.5, false); view.put(f.uid, f.at[0], f.at[1] + F.side, LOOK[0] * F.face, LOOK[1] * F.face); view.puff(view.chest(f.uid), 14, [0.10, 0.22, 0.28]); P(f).flash([0.4, 0.9, 1], 1); }); camera(); await wait(0.6); }),
  hit: () => doing(async () => { all((f) => { const p = P(f), y = p.act.root[2]; view.hit(view.chest(f.uid), view.chest(f.uid).set(-Math.sin(y), 0.1, -Math.cos(y)), view.HUE.blood, 1); p.act.hurt(-Math.sin(y), -Math.cos(y), 1); p.flash([1, 0.5, 0.35], 0.9); }); await wait(1.2); }),
  fall: () => doing(async () => { if (F.down) return up(); F.down = true; all((f) => { view.fall(f.uid, 0, true); }); await wait(1.5); }),
  near: () => { F.near = !F.near; F.alone = 0; camera(); bar(); }, names: () => { F.names = !F.names; bar(); tags(); }, alone: (u) => { F.alone = F.alone === u ? 0 : u; camera(); bar(); },
};
function shot(p) { const m = p.act.point('muzzle'), y = p.act.root[2], e = m.clone(); e.x += Math.sin(y) * 7; e.z += Math.cos(y) * 7; view.shapes.beam(m, e, [1, 0.85, 0.55], 0.55); view.shapes.star(m, [1, 0.85, 0.55], 0.55, 0.10); view.scene.flash.position.copy(m); view.scene.flash.color.setRGB(1, 0.85, 0.55); view.scene.flash.intensity = 30; view.scene.flash.distance = 8; }
// looking at one alone: the others step out of the picture
let shown = 0; function single() { if (!F.alone && !shown) return; all((f) => { const p = P(f), off = F.alone && F.alone !== f.uid; for (const o of [p.group, p.ring, p.disc, p.face]) o.traverse((m) => { if (m.isMesh) m.layers.set(off ? 1 : 0); }); }); shown = F.alone; }
async function up() { all((f) => { const p = P(f); p.act.fall = 0; p.act.flinch = 0; p.going = 0; p.gone = 0; p.stay = false; p.p0 = null; p.fig.group.quaternion.identity(); p.fig.group.position.set(0, 0, 0); view.put(f.uid, f.at[0], f.at[1] + F.side, LOOK[0] * F.face, LOOK[1] * F.face); }); F.down = false; await wait(0.1); }
const BAR = [['walk', 'Walk'], ['fire', 'Fire'], ['turn', 'Turn round'], 0, ['wind', 'Wind Step'], ['hit', 'Take a hit'], ['fall', 'Fall'], 0, ['near', 'Closer camera'], ['names', 'Show the names']];
function bar() { document.body.classList.toggle('close', F.near || !!F.alone || F.names); $('bar').innerHTML = BAR.map((b) => (b ? `<button data-do="${b[0]}" ${(F.busy || F.down) && !['near', 'names', F.down && !F.busy ? 'fall' : ''].includes(b[0]) ? 'disabled' : ''} class="${F[b[0]] === true ? 'on' : ''}">${b[0] === 'near' && F.near ? 'Fight camera' : b[0] === 'names' && F.names ? 'Hide the names' : b[0] === 'fall' && F.down ? 'Stand up' : b[1]}</button>` : '<i></i>')).join(''); }
$('bar').onclick = (e) => { const b = e.target.closest('button'); if (b) DO[b.dataset.do](); }; $('labels').onclick = (e) => { const b = e.target.closest('button'); if (b) DO.alone(+b.dataset.uid); }; addEventListener('keydown', (e) => { if (e.key === 'Escape' && F.alone) DO.alone(F.alone); });
function tags() { $('labels').classList.toggle('named', F.names); for (const b of $('labels').children) { const f = F.fig[b.dataset.uid - 1]; b.textContent = F.names ? `${f.letter}: ${f.name}` : f.letter; } }
function labels() { for (const b of $('labels').children) { const u = +b.dataset.uid, p = view.project(u, F.alone ? 2.55 : 2.75); const on = p?.on && (!F.alone || F.alone === u); b.hidden = !on; if (on) { b.style.left = p.x + 'px'; b.style.top = Math.max(46, p.y) + 'px'; } } }
function step(dt) { time += dt; for (let i = waits.length - 1; i >= 0; i--) if (waits[i].at <= time) waits.splice(i, 1)[0].ok(); follow(); view.step(dt); beside(dt); single(); labels(); }
async function start() {
  await view.load(['kaya']); all((f) => { view.add({ uid: f.uid, kind: 'kaya', side: 'us', x: f.at[0], y: f.at[1], fx: LOOK[0], fy: LOOK[1] }); }); const tri = await Promise.all(F.fig.map((f) => (f.remade ? wearRemade(view, P(f), f.body) : f.body ? wear(view, P(f), f.body, f) : P(f).fig.mesh.geometry.index.count / 3)));
  $('labels').innerHTML = F.fig.map((f) => `<button data-uid="${f.uid}" aria-label="Look at ${f.letter} alone"></button>`).join(''); tags(); camera(); Object.assign(view.now, view.goal); view.step(0); view.warm(); view.draw(); bar(); $('bar').hidden = false; $('load').hidden = true; labels();
  let last = performance.now(), n = 0, sum = 0; const fps = q.has('debug') ? document.body.appendChild(Object.assign(document.createElement('div'), { style: 'position:fixed;right:12px;top:12px;font:14px monospace' })) : null;
  if (!TEST) requestAnimationFrame(function go(t) { const d = Math.min(0.05, (t - last) / 1000); sum += t - last; last = t; if (++n === 30) { if (fps) fps.textContent = `${Math.round(30000 / sum)} fps, ${view.info.render.triangles.toLocaleString()} triangles drawn`; n = sum = 0; } step(d); view.draw(); requestAnimationFrame(go); });
  window.__figures = { F, DO, view, C, tri, ready: performance.now(), run(s, draw = true) { return (async () => { for (let i = 0; i < Math.round(s * 30); i++) { step(1 / 30); await 0; await 0; await 0; } if (draw) view.draw(); })(); } };
}
start().catch((e) => { $('load').textContent = 'The figures did not arrive. Reload the page to try again.'; console.error(e); });
