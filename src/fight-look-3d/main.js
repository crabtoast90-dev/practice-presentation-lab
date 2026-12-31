// The page of the 3D look test (fight-look-3d.html): the game's own map, two fights to choose from, and the way into the fight and back without a wait. While you look at the map the fight is made ready behind it. ?debug shows the frame rate and the step of quality, ?q=low|mid|high holds a step, ?fight=fire|ice, ?go plays at once, ?nomap leaves the map out, ?test moves the clock only by hand.
import '../fight-look/rules-then.js'; // first, and only on this page: the galaxy game uses the stage too and must keep its own numbers
import { Sound } from '../orbit/sound.js';
import { FILE } from '../fight-look/bout.js';
import ICE from '../../hero/galaxy4/fight-look-3d/fight-ice.json';
import { Stage } from './stage.js';
import { DIVE, STEPS, TIME } from './data.js';

const FIGHTS = { fire: { ...FILE, key: 'fire', name: 'The Ninefold', color: '#7fb4ff', title: 'Your six Fire', line: 'against five Ice, from your game of Dec 27' }, ice: { ...ICE, key: 'ice', color: '#ff7ac8', title: 'Your six Ice', line: 'against six Fire, made up, a legendary world innermost' } };
const q = new URLSearchParams(location.search), $ = (s) => document.querySelector(s), test = q.has('test'), debug = q.has('debug'), noMap = q.has('nomap'), fx = new Sound(); fx.on = true; const disc = (id) => `./space/discs/${id}.webp`;
let fight = FIGHTS[q.get('fight')] ?? FIGHTS.fire, stage = null, map = null, ready = null, isReady = false, playing = false, leaving = false, last = null, sayTill = 0, base = null; const bars = [], times = { opened: performance.now() }, trip = { waited: 0, first: 0, longest: 0 };
$('#ui').innerHTML = `
<section id="open"><h1>Choose a fight</h1><div class="pick" role="group">${Object.values(FIGHTS).map((f) => `<button class="b" data-fight="${f.key}"><b>${f.title}</b><span>${f.line}</span></button>`).join('')}</div><button class="b main" id="play">Fight</button><p id="told" class="soft"></p></section>
<section id="them" class="side" hidden></section><section id="us" class="side" hidden></section>
<button id="skip" class="b" hidden>Skip to the end</button><p id="say" hidden></p><div id="over" hidden></div>${debug ? '<div id="meter"></div>' : ''}`;

// ---- What stands over the stage: both sides' Health, and which of their planets are still lit
const ui = {
  begin(s) { for (const [i, el] of [[0, $('#us')], [1, $('#them')]]) { const L = s.now.first[i].slice().reverse(); if (i) el.style.setProperty('--them', fight.color); el.innerHTML = `<b class="n">${i ? fight.name : 'You'}</b><div class="bar"><i class="was"></i><i class="is"></i></div><div class="row">${L.map((x) => `<span data-r="${x.r}"><img src="${disc(x.p.id)}" alt="${x.w.name}"></span>`).join('')}</div>`; el.hidden = false; bars[i] = { is: el.querySelector('.is'), was: el.querySelector('.was'), w: 1, at: -1, front: null, el }; } $('#skip').hidden = false; $('#over').hidden = true; $('#say').hidden = true; },
  tick(s, dt) { bars.forEach((b, i) => { const L = s.all.filter((o) => o.i === i), h = L.reduce((a, o) => a + o.hp * o.wall, 0) / L.reduce((a, o) => a + o.wall, 0); b.w = Math.max(h, b.w + (h - b.w) * (1 - Math.exp(-dt * 1.6))); const n = Math.round(h * 500), m = Math.round(b.w * 500); if (n !== b.at || m !== b.m) { b.at = n; b.m = m; b.is.style.transform = `scaleX(${n / 500})`; b.was.style.transform = `scaleX(${m / 500})`; } const f = L.find((o) => o.front && !o.shown)?.r; if (f !== b.front) { b.front = f; for (const e of b.el.querySelectorAll('.row span')) e.classList.toggle('front', +e.dataset.r === f); } }); if (sayTill > 0 && (sayTill -= dt) <= 0) $('#say').classList.remove('on'); },
  dark(s, o, by, end) { const el = $('#say'); el.hidden = false; el.textContent = by ? `${by.w.name} puts out ${o.w.name}` : `${o.w.name} burns out`; el.className = `on ${o.i ? '' : 'mine'}`; void el.offsetWidth; sayTill = end ? 2.2 : 1.35; }, // the game's own words when a planet goes dark
  out(s, o) { bars[o.i].el.querySelector(`[data-r="${o.r}"]`).classList.add('out'); },
  end(s) { $('#skip').hidden = true; const now = s.now; setTimeout(() => { if (stage.now === now) over(now.over); }, test ? 0 : TIME.after * 1000); },
};
function over(r) { playing = false; last = { ...r }; const m = stats.sum(); map?.after(stage.now.sys); $('#over').innerHTML = `<h2>${r.win ? `${fight.name} beat you` : `You beat ${fight.name}`}</h2><p>${r.t.toFixed(2)} seconds of fight time, ${Math.round(r.left * 100)}% of ${r.win ? 'their' : 'your'} Health left</p>${debug && m ? `<p class="soft">${m.fps.toFixed(0)} frames a second on average, ${m.slow.toFixed(0)} in the slowest hundredth, quality ${STEPS[stage.d.level]}. Into the fight: ${trip.waited.toFixed(0)} ms of waiting, first picture after ${trip.first.toFixed(0)} ms, longest gap ${trip.longest.toFixed(0)} ms</p>` : ''}<div class="acts"><button class="b main" id="again">Play again</button><button class="b" id="back">Back to the map</button></div>`; $('#over').hidden = false; $('#say').classList.remove('on'); }

// ---- From the map into the fight, and back
const show = (k) => { const a = Math.max(0, Math.min(1, (DIVE.show[0] - k) / (DIVE.show[0] - DIVE.show[1]))); $('#stage').style.opacity = a; if (map) { mapWin.__hold(a >= 1); if (a < 1) map.follow(stage.seen); } }; // k: how far out the camera is, 1 the map, 0 the fight
let mapWin = null, tapped = 0;
async function play(fromMap = true) {
  if (playing || tapped) return; tapped = performance.now(); Object.assign(trip, { waited: 0, first: 0, longest: 0 }); fx.wake(); $('#open').hidden = true; $('#over').hidden = true; map?.away(true); if (!isReady) { $('#told').textContent = 'Getting the planets ready…'; await ready; trip.waited = performance.now() - tapped; } if (!isReady) { tapped = 0; $('#open').hidden = false; return; }
  document.body.classList.add('on'); stage.start(false, fromMap && map ? map.where() : null); $('#stage').style.opacity = fromMap && map ? 0 : 1; if (!map) $('#stage').style.opacity = 1; stats.reset(); playing = true; owed = 0; prev = performance.now(); if (test) tapped = 0;
}
function back() { if (!stage?.ended || leaving) return; $('#over').hidden = true; for (const el of [$('#us'), $('#them')]) el.hidden = true; if (!map) { home(); return; } leaving = true; map.away(false); mapWin.__hold(false); stage.leaveFor(map.where()); }
function home() { leaving = false; stage.now = null; document.body.classList.remove('on'); $('#stage').style.opacity = 0; map?.rest(); $('#open').hidden = false; }
function choose(key) { if (playing || leaving || tapped) return; fight = FIGHTS[key]; marks(); map?.show(fight); getReady(); }
const marks = () => { for (const b of document.querySelectorAll('[data-fight]')) b.setAttribute('aria-pressed', b.dataset.fight === fight.key); };
// One fight after another, so that two choices made quickly do not get in each other's way.
let line = Promise.resolve(); function getReady() { const f = fight; isReady = false; ready = line = line.then(async () => { if (f !== fight) return; if (stage.file !== f) await stage.load(f); stage.now = null; isReady = f === fight; }).catch(sorry); return ready; }
const sorry = (e) => { console.error(e); $('#told').textContent = /webgl/i.test(e.message) ? 'This browser cannot draw the 3D stage (it needs WebGL 2).' : 'The pictures did not arrive. Reload the page to try again.'; };

async function openMap() {
  if (noMap) return; const el = document.createElement('iframe'); el.id = 'map'; el.title = 'The map of the open galaxy'; el.tabIndex = -1; el.src = `./fight-look-map.html?${new URLSearchParams({ go: '', seed: '5', size: 'large', notips: '', ...(test ? { test: '' } : {}) })}`; document.body.prepend(el); await new Promise((ok, no) => { const t0 = performance.now(), f = () => { if (el.contentWindow?.__map) ok(); else if (performance.now() - t0 > 40000) no(new Error('the map did not open')); else setTimeout(f, 30); }; f(); }); mapWin = el.contentWindow; map = mapWin.__map; map.show(fight); if (test) map.tick(100);
}
async function prepare() {
  const want = STEPS.indexOf(q.get('q')), touch = matchMedia('(pointer: coarse)').matches; marks();
  try {
    await openMap(); times.map = performance.now(); stage = new Stage($('#stage'), { fx, ui, keep: test }); if (want >= 0 || test) stage.auto = false; $('#stage').addEventListener('webglcontextlost', (e) => { e.preventDefault(); location.reload(); });
    const f = fight; ready = line = stage.prepare(want >= 0 ? want : touch ? 1 : 2, f, () => {}).then(() => { stage.now = null; isReady = f === fight; times.ready ??= performance.now(); }); await ready; window.__look3d.ready = true; if (q.has('go')) play();
  } catch (e) { sorry(e); }
}
document.addEventListener('click', (e) => { const t = e.target, f = t.closest('[data-fight]'); if (f) choose(f.dataset.fight); else if (t.closest('#play')) play(); else if (t.closest('#again')) play(false); else if (t.closest('#back')) back(); else if (t.closest('#skip')) stage?.skip(); });
let turned = 0; addEventListener('resize', () => { clearTimeout(turned); turned = setTimeout(() => { if (stage?.sides && stage.all) { stage.frameSet(); if (stage.map && map) stage.map = map.where(); } }, 120); }); document.addEventListener('visibilitychange', () => { if (document.hidden) fx.ctx?.suspend(); else { fx.ctx?.resume(); prev = performance.now(); } });

// ---- The clock and the meter
const stats = { list: [], skipped: 0, reset() { this.list = []; this.skipped = 0; }, sum() { const L = this.list; if (!L.length) return null; const S = [...L].sort((a, b) => b - a), n = Math.max(1, Math.round(L.length / 100)), avg = L.reduce((a, x) => a + x, 0) / L.length; return { fps: 1000 / avg, slow: 1000 / (S.slice(0, n).reduce((a, x) => a + x, 0) / n), worst: Math.round(S[0]), n: L.length }; } };
let prev = performance.now(), told = 0, owed = 0;
// One picture of the stage, and the map with it while both are to be seen.
function turn(dt) { stage.frame(dt); if (stage.map && (stage.far > 0 || $('#stage').style.opacity !== '1')) show(stage.far); if (leaving && stage.far >= 1) home(); }
function loop(t) {
  requestAnimationFrame(loop); const ms = t - prev; prev = t; if (!stage?.now || !isReady || document.hidden || !(playing || stage.ended)) return; owed += Math.max(0, ms); if (stage.d.behind) { stats.skipped++; return; } const step = owed; owed = 0; if (playing && step < 1000) { stats.list.push(step); stage.pacing(step); } turn(Math.min(.05, step / 1000)); if (tapped) { trip.first ||= performance.now() - tapped; if (step > trip.longest && stats.list.length > 1) trip.longest = step; if (stage.intro > DIVE.in) tapped = 0; }
  if (debug && t - told > 400) { told = t; const s = stats.sum(), now = stats.list.slice(-30), f = now.length ? 1000 / (now.reduce((a, x) => a + x, 0) / now.length) : 0, d = stage.d; if (s && playing) $('#meter').textContent = `${f.toFixed(0)} frames a second now · ${s.fps.toFixed(0)} on average · ${s.slow.toFixed(0)} in the slowest hundredth · longest picture ${s.worst} ms · quality ${STEPS[d.level]} · ${d.W}×${d.H} · ${d.last4.calls} things drawn${stage.tried?.length ? ` · tried: ${stage.tried.map((x) => x.join(' ')).join(' ms, ')} ms` : ''}`; }
}
window.__look3d = { ready: false, play, back, choose, times, trip, FIGHTS, get map() { return map; }, get isReady() { return isReady; }, get key() { return fight.key; }, stats, get stage() { return stage; }, get last() { return last; }, advance(ms, st = 1000 / 60) { for (let k = 0; k < ms - 1e-6; k += st) { if (!stage.now) break; turn(st / 1000); if (map && stage.map && stage.far > 0) map.tick(st); } } };
if (!test) requestAnimationFrame(loop); prepare();
