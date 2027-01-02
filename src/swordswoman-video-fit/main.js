// Buttons, clock and what plays when.
import * as T from 'three';
import { DIR, MOVES, HITS, BLEND, FADE, SLOW, TRAIL, CAMS } from './data.js';
import { loadFigure, loadMove, sample, blend } from './figure.js';
import { makeView } from './view.js';
const FOUR = ['', 'a', 'd', 'u'].map((i) => HITS.find((h) => h.id === i));          // side by side
const $ = (i) => document.getElementById(i), Q = new URLSearchParams(location.search), TEST = Q.has('test'), canvas = $('stage'), video = $('clip');
const S = { move: 'stance', t: 0, off: 0, rOff: 0, old: null, stop: 0, slow: false, loose: !Q.has('stiff'), cam: Q.get('cam') === 'close' ? 'close' : 'high', compare: '', fade: 1, swap: -1, paused: false, mid: 0, v: 'a', all: false, last: 'combo' }; let fig, view, M = {}; const V = {}; const A = {}, Bf = {}, C0 = {};
const need = async (id) => M[id] ??= await loadMove(id), wait = (ms) => new Promise((ok) => setTimeout(ok, ms));

function hitsOf(m) {          // where each blow lands: on the blade (or her boot) nearest to the robot's body
  return m.where ??= (m.hits ?? []).map((h, i) => { const t = h.t - (m.start ?? 0) / 60; if (t < 0) return null; const s = sample(m, t, {}), nb = fig.NB, v = (o) => new T.Vector3(s.a[o], s.a[o + 1], s.a[o + 2]), so = nb * 7, p = v(so), q = new T.Quaternion().fromArray(s.a, so + 3).normalize(), r = v(nb * 7 + 21), rq = new T.Quaternion().fromArray(s.a, nb * 7 + 24).normalize(), up = new T.Vector3(0, 1, 0).applyQuaternion(rq); let best = [9, null]; const aims = h.aim != null ? [h.aim] : h.kind === 'thrust' ? [.32] : h.kind === 'kick' ? [.1, .2, .3, .42] : [-.3, -.1, .1, .3, .5];
    for (const k of aims) { const g = r.clone().addScaledVector(up, k); if (h.kind === 'kick') for (const b of ['toeL', 'toeR']) { const f = v(fig.bones.indexOf(b) * 3), d = f.distanceTo(g); if (d < best[0]) best = [d, f]; } else for (let u = .2; u <= 1.1; u += .05) { const b = p.clone().add(new T.Vector3(0, u, 0).applyQuaternion(q)), d = b.distanceTo(g); if (d < best[0]) best = [d, b]; } }
    const s0 = sample(m, t - .03, {}), tip = (z) => new T.Vector3(z.a[so], z.a[so + 1], z.a[so + 2]).add(new T.Vector3(0, .9, 0).applyQuaternion(new T.Quaternion().fromArray(z.a, so + 3).normalize())), dir = h.kind === 'cut' ? tip(s).sub(tip(s0)).normalize() : new T.Vector3(0, .15, 1); if (h.kind === 'land') { best = [0, r.clone().setY(.02)]; } return { ...h, t, at: best[1], dir, seed: i + 1, off: best[0] }; }).filter(Boolean);
}
const cur = (v = S.v) => (v && V[v]?.[S.move]) || M[S.move];          // the move as the chosen version of the hit plays it
const version = async (v) => { if (v && !V[v]) { const L = await Promise.all(MOVES.map((m) => loadMove(`${(HITS.find((h) => h.id === v).only ?? m.id) === m.id ? v : 'a'}-${m.id}`))); V[v] = Object.fromEntries(L.map((m, i) => [MOVES[i].id, m])); } }, early = async (id) => { if (S.v === 'a') V.a[id] ??= await loadMove('a-' + id); else await need(id); };          // early: the ending after one of the first blows; only today's version and A have them
async function pick(v) {          // another version: the same move again at once, so the two can be held against each other
  S.want = v; $('status').textContent = 'Loading…'; await Promise.all((v === 'all' ? FOUR.map((h) => h.id) : [v]).map(version)); if (S.want !== v) return; $('status').textContent = ''; if (S.move !== 'stance') rest(); S.all = v === 'all'; S.v = S.all ? '' : v; S.compare = ''; fit(); await play(S.last);
}
const clone = (s) => ({ a: s.a.slice(), c: s.c.slice() });

function moment() {
  if (!S.all) return paint(S.v); const b = view.r.getSize(new T.Vector2()), w = b.x / 2, h = b.y / 2; FOUR.forEach((v, i) => paint(v.id, [i % 2 * w, i < 2 ? h : 0, w - 1, h - 1]));
}
function paint(v, part) {
  const m = cur(v), s = sample(m, S.move === 'stance' ? S.t % m.time : S.t, A); let o = S.off;
  if (S.old && S.t < BLEND) { const u = S.t / BLEND; blend(s, S.old, 1 - u * u * (3 - 2 * u), fig.NB, m.robot.length); }
  fig.fade(S.fade); const P = fig.set(s, o, S.rOff, m.robot, S.loose), pel = P.bones[0].z;
  const want = S.cam === 'clip' ? 0 : o + (pel - o) * CAMS[S.compare ? 'high' : S.cam].follow; S.mid = TEST || Math.abs(want - S.mid) > 4 ? want : S.mid + (want - S.mid) * Math.min(1, (S.dt ?? 1) * 7);
  const H = hitsOf(m).filter((h) => h.t <= S.t).pop(), age = H ? S.t - H.t : -1; view.spark(H && { ...H, at: H.at.clone().setZ(H.at.z + o) }, age);
  const nb = fig.NB * 7, tipAt = (t) => { const z = sample(m, Math.max(0, t), C0), p = new T.Vector3(z.a[nb], z.a[nb + 1], z.a[nb + 2] + o), q = new T.Quaternion().fromArray(z.a, nb + 3).normalize(); return [p.clone().add(new T.Vector3(0, TRAIL.from, 0).applyQuaternion(q)), p.add(new T.Vector3(0, TRAIL.tip, 0).applyQuaternion(q))]; };
  const strike = S.move !== 'stance' && hitsOf(m).some((h) => h.kind === 'cut' && S.t > h.t - .16 && S.t < h.t + .3); view.arc((k) => { const t = S.t - k * TRAIL.time; if (!strike || t < 0) return { a: new T.Vector3(), b: new T.Vector3(), speed: 0 }; const [a, b] = tipAt(t), c = tipAt(t - 1 / 60)[1]; return { a, b, speed: b.distanceTo(c) * 60 }; });
  view.draw(S.compare ? 'clip' : S.cam, S.mid, S.off, H && !S.compare ? view.shakeAt(H.kind, age) * HITS.find((q) => q.id === v).k : 0, M[S.compare || 'stance'].cam ?? 'combo', part);
  if (S.compare && m.clip && !S.paused) { const want = Math.min(video.duration || 0, S.t + (m.start ?? 0) / 60 + .009); if (Math.abs(video.currentTime - want) > (S.slow ? .03 : .07)) video.currentTime = want; }
}
async function play(id) {
  await Promise.all([need(id), version(S.v)]); if (S.move !== 'stance' && S.move !== id) return; S.last = id; S.old = clone(sample(M.stance, S.move === 'stance' ? S.t % M.stance.time : 0, {})); S.move = id; S.t = 0; S.stop = 0; S.paused = false; S.fade = 1; S.swap = -1; S.rOff = S.off; $('status').textContent = ''; if (S.compare) { video.currentTime = 0; video.playbackRate = S.slow ? SLOW : 1; video.play().catch(() => {}); } ui();
}
function rest() {             // the same resting stance, where she now stands; the robot that lies or staggers is swapped for a fresh one
  S.off += cur().root[2]; S.move = 'stance'; S.t = 0; S.old = null; S.swap = 0; video.pause(); ui();
}
function stopSoon() { if ((S.v && S.v !== 'a') || S.all) return; const d = MOVES.find((v) => v.id === S.move), L = d?.stops; if (!L) return; const m = cur(), n = L.findIndex((id) => (m.stops[id] ?? 0) > S.t); if (n < 0) return; S.stop = L[n]; early(S.stop); ui(); }
function step(dt) {
  S.dt = dt; const was = S.t; if (!S.paused) S.t += dt * (S.slow ? SLOW : 1);
  if (S.stop && (S.v === 'a' ? V.a[S.stop] : M[S.stop]) && was <= cur().stops[S.stop]) { const at = cur().stops[S.stop]; if (S.t >= at - .05) { S.move = S.stop; S.stop = 0; ui(); } }
  if (S.move !== 'stance' && S.t >= cur().time) { const last = S.move; rest(); if (S.again) setTimeout(() => S.move === 'stance' && play(last), 500); }
  if (S.swap >= 0) { S.swap += dt; S.fade = S.swap < FADE ? 1 - S.swap / FADE : Math.min(1, (S.swap - FADE) / FADE); if (S.swap >= FADE) S.rOff = S.off; else S.rOff = S.hold ?? S.off; if (S.swap > FADE * 2) { S.swap = -1; S.fade = 1; } }
  moment(); const m = cur(); if (document.activeElement !== $('seek') || !S.paused) $('seek').value = S.move === 'stance' ? 0 : S.t / m.time;
}
function ui() {
  const on = S.move !== 'stance'; document.querySelectorAll('[data-move]').forEach((b) => { b.setAttribute('aria-pressed', S.move.startsWith(b.dataset.move)); b.disabled = on; }); document.querySelectorAll('[data-cam]').forEach((b) => b.setAttribute('aria-pressed', !S.compare && S.cam === b.dataset.cam)); document.querySelectorAll('[data-compare]').forEach((b) => b.setAttribute('aria-pressed', S.compare === b.dataset.compare)); $('slow').setAttribute('aria-pressed', S.slow); $('loose').setAttribute('aria-pressed', S.loose); $('loose').textContent = S.loose ? 'Cloth and hair: on' : 'Cloth and hair: off'; $('stop').disabled = (S.v && S.v !== 'a') || S.all || !(MOVES.find((v) => v.id === S.move)?.stops) || !!S.stop; $('stop').textContent = S.stop ? 'Stopping…' : 'Stop after this hit'; document.body.classList.toggle('compare', !!S.compare); document.body.classList.toggle('four', S.all); document.querySelectorAll('[data-hit]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.hit === (S.all ? 'all' : S.v)));
}
function fit() { document.body.style.setProperty('--foot', `${Math.ceil(innerHeight - document.querySelector('footer').getBoundingClientRect().top) + 6}px`); const b = canvas.parentElement.getBoundingClientRect(); view.size(Math.max(2, b.width), Math.max(2, b.height), S.ratio ?? Math.min(devicePixelRatio, 1.5)); }
function compare(id) { if (S.v || S.all) { if (S.move !== 'stance') rest(); S.v = ''; S.all = false; } S.compare = S.compare === id ? '' : id; if (S.compare) { const src = DIR + 'clip-' + id; if (video.dataset.id !== id) { video.dataset.id = id; video.innerHTML = `<source src="${src}.webm" type="video/webm"><source src="${src}.mp4" type="video/mp4">`; video.load(); } } ui(); fit(); moment(); if (S.compare && S.move === 'stance') play(id); }

try {
  const [f] = await Promise.all([loadFigure(), need('stance')]); fig = f; view = makeView(canvas, fig); fit(); addEventListener('resize', () => { fit(); moment(); });
  const box = $('moves'); for (const m of MOVES) { const b = document.createElement('button'); b.dataset.move = m.id; b.textContent = m.name; b.onclick = () => play(m.id); box.append(b); const c = document.createElement('button'); c.dataset.compare = m.id; c.textContent = m.name; c.onclick = () => compare(m.id); $('compares').append(c); }
  for (const h of [...HITS, { id: 'all', name: 'Four at once' }]) { const b = document.createElement('button'); b.dataset.hit = h.id; b.textContent = h.name; b.onclick = () => pick(h.id).catch((e) => { $('status').textContent = 'Something did not load: ' + e.message; }); $('hits').append(b); if (FOUR.includes(h)) { const l = document.createElement('i'); l.textContent = h.name; $('names').append(l); } }
  document.querySelectorAll('[data-cam]').forEach((b) => b.onclick = () => { S.cam = b.dataset.cam; S.compare = ''; video.pause(); ui(); fit(); moment(); }); $('slow').onclick = () => { S.slow = !S.slow; video.playbackRate = S.slow ? SLOW : 1; ui(); }; $('loose').onclick = () => { S.loose = !S.loose; ui(); moment(); }; $('stop').onclick = stopSoon;
  $('seek').oninput = async () => { const id = S.move === 'stance' ? MOVES[0].id : S.move; await Promise.all([need(id), version(S.v)]); S.old = null; S.move = id; S.paused = true; S.rOff = S.off; S.fade = 1; S.swap = -1; S.t = $('seek').value * cur().time; if (S.compare) { video.pause(); video.currentTime = S.t; } ui(); moment(); }; $('seek').onchange = () => { S.paused = false; $('seek').blur(); if (S.compare) video.play().catch(() => {}); };
  addEventListener('keydown', (e) => { const n = '123'.indexOf(e.key); if (n >= 0 && MOVES[n]) play(MOVES[n].id); if (e.key === ' ' && S.move !== 'stance') { S.paused = !S.paused; S.paused ? video.pause() : S.compare && video.play(); e.preventDefault(); } });
  ui(); moment(); view.r.compile(view.s, view.cam); document.body.classList.add('ready'); $('status').textContent = ''; let last = performance.now(), n = 0, since = last;
  window.__fit = { S, fit, pick, cur, V, HITS, sampleAt: (id, t) => { const a = sample(M[id], t, {}).a, n = fig.NB * 7; return Array.from(a.slice(n, n + 7)); }, M, MOVES, fig, view, play, need, compare, step, moment, stop: stopSoon, hitsOf, async show(id, t, cam, loose = true, off = 0) { await need(id); Object.assign(S, { move: id, v: '', t, old: null, loose, off, rOff: off, fade: 1, swap: -1, paused: false }); if (cam) S.cam = cam; moment(); } };
  if (!TEST) requestAnimationFrame(function tick(now) { const dt = Math.min(S.cap ?? .1, (now - last) / 1000); last = now; step(dt); n++; if (Q.has('debug') && now - since > 500) { $('status').textContent = Math.round(n * 1000 / (now - since)) + ' pictures a second'; n = 0; since = now; } requestAnimationFrame(tick); });
  const all = MOVES.flatMap((m) => [m.id, ...(m.stops ?? [])]); if (TEST) await Promise.all(all.map(need)); else for (const id of all) await need(id); await version('a'); if (S.v === 'a') await Promise.all(MOVES.flatMap((m) => m.stops ?? []).map(early)); window.__fit.all = true; if (Q.has('hit')) pick(Q.get('hit'));
} catch (e) { $('status').textContent = 'Something did not load: ' + e.message; console.error(e); }
