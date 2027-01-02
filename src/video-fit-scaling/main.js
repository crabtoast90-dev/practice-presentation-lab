// Buttons, clock and what plays when. Her body, the studio, the blade's arc and the sparks are those of the first page; the Knight and the moves are new.
import * as T from 'three';
import { PARTS, OLD, REACH, GONE, LIE } from './data.js';
import { CAMS, BLEND, FADE, SLOW, TRAIL, FPS } from '../swordswoman-video-fit/data.js';
import { loadFigure, sample, blend } from '../swordswoman-video-fit/figure.js';
import { makeView } from '../swordswoman-video-fit/view.js';
import { loadMove, loadKnight, setRobot } from './figure.js';
const $ = (i) => document.getElementById(i), Q = new URLSearchParams(location.search), TEST = Q.has('test'), canvas = $('stage'), M = {}, A = {}, C0 = {}, V3 = T.Vector3; let her, knight, view, loading = 0;
const S = { part: PARTS.find((p) => p.id === Q.get('part')) ?? PARTS[0], way: null, move: 'stance', last: '', t: 0, off: 0, rOff: 0, old: null, slow: Q.has('slow'), cam: Q.get('cam') === 'close' ? 'close' : 'high', fade: 1, swap: -1, paused: false, mid: 0, loose: true, lie: -1 }; S.way = S.part.ways.find((w) => w.id === Q.get('way')) ?? S.part.ways[0];
const need = (f) => (M[f] ??= loadMove(f).then((m) => M[f] = m)), got = (f) => (M[f]?.a ? M[f] : null), restOf = (w = S.way) => w.rest ?? OLD + 'stance', file = () => (S.move === 'stance' ? restOf() : S.way.file(S.move)), cur = () => got(file()), body = () => (S.way.who === 'knight' ? knight : her), wait = (ms) => new Promise((ok) => setTimeout(ok, ms));
const quat = (a, o) => new T.Quaternion().fromArray(a, o).normalize(), vec = (a, o) => new V3(a[o], a[o + 1], a[o + 2]);

/** Where each blow lands: told by the move itself, or the point of the blade (or boot) nearest to the robot's body. */
function hitsOf(m) {
  return m.where ??= (m.hits ?? []).map((h, i) => {
    const t = h.t - (m.start ?? 0) / 60, s = sample(m, t, {}), nb = m.bones * 7; if (h.at) return { ...h, t, at: new V3(...h.at), dir: new V3(...h.dir), seed: i + 1 }; const p = vec(s.a, nb), q = quat(s.a, nb + 3), r = vec(s.a, nb + 21), up = new V3(0, 1, 0).applyQuaternion(quat(s.a, nb + 24)), L = REACH[S.way.who]; let best = [9, r.clone().setY(.02)];
    if (h.kind !== 'land') for (const k of h.aim != null ? [h.aim] : h.kind === 'thrust' ? [.32] : h.kind === 'kick' ? [.1, .2, .3, .42] : [-.3, -.1, .1, .3, .5]) { const g = r.clone().addScaledVector(up, k); if (h.kind === 'kick') for (const b of ['toeL', 'toeR']) { const f = vec(s.a, body().bones.indexOf(b) * 3), d = f.distanceTo(g); if (d < best[0]) best = [d, f]; } else for (let u = .2; u <= L; u += .05) { const b = p.clone().add(new V3(0, u, 0).applyQuaternion(q)), d = b.distanceTo(g); if (d < best[0]) best = [d, b]; } }
    const s0 = sample(m, t - .03, {}), tip = (z) => vec(z.a, nb).add(new V3(0, .9, 0).applyQuaternion(quat(z.a, nb + 3))), dir = h.kind === 'cut' ? tip(s).sub(tip(s0)).normalize() : new V3(0, .15, 1); return { ...h, t, at: best[1], dir, seed: i + 1, off: best[0] };
  });
}
const robotBlade = (m, t) => { const f = Math.min(m.frames - 1, Math.max(0, t * FPS)), i = Math.min(m.frames - 2, Math.floor(f)), u = f - i, a = m.rsword[i], b = m.rsword[i + 1]; return [new V3(a[0], a[1], a[2]).lerp(new V3(b[0], b[1], b[2]), u), quat(a, 3).slerp(quat(b, 3), u)]; };
const clone = (s) => ({ a: s.a.slice(), c: s.c.slice() });
function moment() {
  const m = cur(); if (!m) return; const B = body(), nb = m.bones * 7, stance = S.move === 'stance', s = sample(m, stance ? S.t % m.time : S.t, A); if (S.old && S.t < BLEND) { const u = S.t / BLEND; blend(s, S.old, 1 - u * u * (3 - 2 * u), m.bones, m.robot.length); }
  her.fade(S.fade); her.group.visible = B === her; knight.group.visible = B === knight; let pel; if (B === her) pel = her.set(s, S.off, S.rOff, m.robot, S.loose).bones[0].z; else { pel = knight.set(s, S.off, S.loose).bones[0].z; setRobot(her.rn, s.a, nb + 21, S.rOff, m.robot); }
  const rs = m.rsword ?? (S.part.armed && got(S.way.file(S.part.moves[0].id))?.rsword ? got(S.way.file(S.part.moves[0].id)) : null); sword.visible = !!(m.rsword || (S.part.armed && rs)) && S.fade > .01; if (sword.visible) { const [p, q] = m.rsword ? robotBlade(m, S.t) : robotBlade(rs, 0); sword.position.copy(p).z += S.rOff; sword.quaternion.copy(q); sword.traverse((o) => { if (o.material) { o.material.transparent = S.fade < 1; o.material.opacity = S.fade; } }); }
  const want = S.off + (pel - S.off) * CAMS[S.cam].follow; S.mid = TEST || Math.abs(want - S.mid) > 4 ? want : S.mid + (want - S.mid) * Math.min(1, (S.dt ?? 1) * 7);
  const H = stance ? null : hitsOf(m).filter((h) => h.t <= S.t).pop(), age = H ? S.t - H.t : -1; view.spark(H && { ...H, at: H.at.clone().setZ(H.at.z + S.off) }, age); const L = m.rsword ? m.reach ?? 1 : REACH[S.way.who];
  const tipAt = (t) => { let p, q; if (m.rsword) [p, q] = robotBlade(m, t); else { const z = sample(m, Math.max(0, t), C0); p = vec(z.a, nb); q = quat(z.a, nb + 3); } p.z += S.off; return [p.clone().add(new V3(0, L * .56, 0).applyQuaternion(q)), p.add(new V3(0, L, 0).applyQuaternion(q))]; }, strike = !stance && hitsOf(m).some((h) => h.kind === 'cut' && S.t > h.t - .16 && S.t < h.t + .3);
  view.arc((k) => { const t = S.t - k * TRAIL.time; if (!strike || t < 0) return { a: new V3(), b: new V3(), speed: 0 }; const [a, b] = tipAt(t), c = tipAt(t - 1 / 60)[1]; return { a, b, speed: b.distanceTo(c) * 60 }; }); view.draw(S.cam, S.mid, S.off, H ? view.shakeAt(H.kind, age) * (H.shake ?? 1) : 0, 'combo');
}
async function play(id) {
  const way = S.way; $('status').textContent = got(way.file(id)) ? '' : 'Loading…'; await Promise.all([need(way.file(id)), need(restOf(way))]); if (way !== S.way || (S.move !== 'stance' && S.move !== id)) return; $('status').textContent = '';
  const r = got(restOf()); S.old = clone(sample(r, S.move === 'stance' ? S.t % r.time : 0, {})); Object.assign(S, { last: id, move: id, t: 0, paused: false, fade: 1, swap: -1, rOff: S.off, lie: -1 }); document.body.classList.remove('gone'); ui();
}
function rest() {          // the same resting stance, where the move ended; the robot that staggers or lies is swapped for a fresh one
  const m = cur(); if (S.move !== 'stance') S.off += m?.root?.[2] ?? 0; const same = m?.robotHome; if (same) S.rOff = S.off; Object.assign(S, { move: 'stance', t: 0, old: null, swap: same ? -1 : 0, lie: -1, fade: 1 }); document.body.classList.remove('gone'); ui();
}
async function choose(part, way) {          // another part or the other way: at rest, and the last move again at once, so the two can be held against each other
  const again = part === S.part ? S.last : ''; S.want = way; $('status').textContent = got(restOf(way)) ? '' : 'Loading…'; await need(restOf(way)); if (S.want !== way) return; $('status').textContent = ''; if (S.move !== 'stance') rest(); S.swap = -1; S.fade = 1; S.rOff = S.off; S.part = part; S.way = way; S.last = again; build(); fit(); ui(); if (again) await play(again); part.moves.forEach((m) => Promise.resolve(need(way.file(m.id))).catch(() => {}));
}
function step(dt) {
  S.dt = dt; const k = dt * (S.slow ? SLOW : 1); if (!S.paused) S.t += k; const m = cur();
  if (S.move !== 'stance' && S.t >= m.time) { if (!m.lies) rest(); else { S.t = m.time; if (!S.paused) { if (S.lie < 0) S.lie = 0; S.lie += dt; if (S.lie > LIE) document.body.classList.add('gone'); if (S.lie > LIE + GONE + .05) rest(); } } }
  if (S.swap >= 0) { S.swap += dt; S.fade = S.swap < FADE ? 1 - S.swap / FADE : Math.min(1, (S.swap - FADE) / FADE); S.rOff = S.swap >= FADE ? S.off : S.hold ?? S.rOff; if (S.swap > FADE * 2) { S.swap = -1; S.fade = 1; } }
  moment(); if (document.activeElement !== $('seek') || !S.paused) $('seek').value = S.move === 'stance' ? 0 : S.t / cur().time;
}
function button(box, text, set, on) { const b = document.createElement('button'); Object.assign(b.dataset, set); b.textContent = text; b.onclick = () => Promise.resolve(on()).catch((e) => { $('status').textContent = 'Something did not load: ' + e.message; }); box.append(b); }
function build() { $('moves').innerHTML = $('ways').innerHTML = ''; for (const m of S.part.moves) button($('moves'), m.name, { move: m.id }, () => play(m.id)); $('ways').parentElement.hidden = S.part.ways.length < 2; if (S.part.ways.length > 1) for (const w of S.part.ways) button($('ways'), w.name, { way: w.id }, () => choose(S.part, w)); }
function ui() {
  const on = S.move !== 'stance', p = (q, f) => document.querySelectorAll(q).forEach((b) => b.setAttribute('aria-pressed', f(b.dataset))); document.querySelectorAll('[data-move]').forEach((b) => b.disabled = on); p('[data-move]', (d) => S.move === d.move); p('[data-cam]', (d) => S.cam === d.cam); p('[data-part]', (d) => S.part.id === d.part); p('[data-way]', (d) => S.way.id === d.way); $('slow').setAttribute('aria-pressed', S.slow);
}
function fit() { document.body.style.setProperty('--foot', `${Math.ceil(innerHeight - document.querySelector('footer').getBoundingClientRect().top) + 6}px`); const b = canvas.parentElement.getBoundingClientRect(); view.size(Math.max(2, b.width), Math.max(2, b.height), S.ratio ?? Math.min(devicePixelRatio, 1.5)); }
const sword = new T.Group(); { const steel = new T.MeshStandardMaterial({ color: 0xb9bec8, metalness: .85, roughness: .34 }), dark = new T.MeshStandardMaterial({ color: 0x2b2e35, metalness: .3, roughness: .6 }), add = (g, m, y) => { const o = new T.Mesh(g, m); o.position.y = y; o.castShadow = true; sword.add(o); }; add(new T.BoxGeometry(.045, .84, .012), steel, .55); add(new T.BoxGeometry(.19, .028, .034), dark, .12); add(new T.CylinderGeometry(.016, .016, .24, 10), dark, 0); add(new T.SphereGeometry(.027, 12, 8), dark, -.13); const t = new T.Mesh(new T.ConeGeometry(.0318, .07, 4).rotateY(Math.PI / 4).scale(1, 1, .27), steel); t.position.y = 1.005; sword.add(t); }

try {
  [her, knight] = await Promise.all([loadFigure(), loadKnight(), need(restOf())]); view = makeView(canvas, her); view.s.add(knight.group, sword); for (const p of PARTS) button($('parts'), p.name, { part: p.id }, () => choose(p, p.ways[0])); build(); fit(); addEventListener('resize', () => { fit(); moment(); });
  document.querySelectorAll('[data-cam]').forEach((b) => b.onclick = () => { S.cam = b.dataset.cam; ui(); moment(); }); $('slow').onclick = () => { S.slow = !S.slow; ui(); };
  $('seek').oninput = async () => { const id = S.move === 'stance' ? S.last || S.part.moves[0].id : S.move; await need(S.way.file(id)); Object.assign(S, { old: null, move: id, last: id, paused: true, rOff: S.off, fade: 1, swap: -1, lie: -1 }); S.t = $('seek').value * cur().time; ui(); moment(); }; $('seek').onchange = () => { S.paused = false; $('seek').blur(); };
  addEventListener('keydown', (e) => { const n = '123'.indexOf(e.key); if (n >= 0 && S.part.moves[n]) play(S.part.moves[n].id); if (e.key === ' ' && S.move !== 'stance') { S.paused = !S.paused; e.preventDefault(); } });
  ui(); knight.group.visible = true; her.group.visible = true; view.r.compile(view.s, view.cam); moment(); document.body.classList.add('ready'); $('status').textContent = ''; let last = performance.now(), n = 0, since = last;
  window.__scale = { S, M, PARTS, her, knight, view, fit, play, choose, step, moment, hitsOf, cur, got, need, async show(part, way, id, t, cam, loose = true) { const p = PARTS.find((q) => q.id === part), w = p.ways.find((q) => q.id === way) ?? p.ways[0], f = id === 'stance' ? restOf(w) : w.file(id); await need(f); Object.assign(S, { part: p, way: w, move: id, t, old: null, loose, off: 0, rOff: 0, fade: 1, swap: -1, cam: cam ?? S.cam }); moment(); return M[f].time; } };
  if (!TEST) requestAnimationFrame(function tick(now) { const dt = Math.min(S.cap ?? .1, (now - last) / 1000); last = now; step(dt); n++; if (Q.has('debug') && now - since > 500) { $('status').textContent = Math.round(n * 1000 / (now - since)) + ' pictures a second'; n = 0; since = now; } requestAnimationFrame(tick); });
  for (const m of S.part.moves) await need(S.way.file(m.id)); window.__scale.all = true; if (Q.has('play')) play(Q.get('play'));
} catch (e) { $('status').textContent = 'Something did not load: ' + e.message; console.error(e); }
