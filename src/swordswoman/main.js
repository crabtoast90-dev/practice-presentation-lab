import { loadFigure } from './figure.js'; import { makeView } from './view.js'; import { LENGTH } from './pose.js'; import { SHOW } from './show.js';
const $ = (s) => document.querySelector(s), Q = new URLSearchParams(location.search), TEST = Q.has('test'), canvas = $('#c');
const at = { show: 'stance', t: 0, cam: Q.get('cam') === 'close' ? 'close' : 'high', speed: 1, tab: 'moves', all: false, plays: {} };
const by = Object.fromEntries(SHOW.map((s) => [s.id, s])); let view, figure, last = 0, slow = 0; const MP4 = !!$('#clip').canPlayType('video/mp4; codecs="avc1.64001f"');

function clip() { const v = $('#clip'), s = by[at.show]; if (at.tab !== 'beside' || !s.clip) return; const src = MP4 ? s.clip.src : s.clip.src.replace('.mp4', '.webm'); if (!v.src.endsWith(src)) { v.src = './swordswoman/' + src; v.load(); } v.playbackRate = Math.max(.0625, s.clip.rate * at.speed); const want = s.clip.from + at.t * s.clip.rate; if (v.readyState >= 1 && !v.seeking && Math.abs(v.currentTime - want) > (v.paused ? .02 : .12)) v.currentTime = want;
  if (slow > .07) v.pause(); else if (v.paused && !TEST) v.play().catch(() => {}); }    // on a slow machine the clip is set frame by frame, so it waits for her
function play(id, all = false) { at.show = id; at.t = 0; at.all = all; $('#clip').pause(); marks(); clip(); }
function marks() {
  document.querySelectorAll('#moves button').forEach((b) => b.classList.toggle('on', at.all ? b.dataset.all !== undefined || b.dataset.id === at.show : b.dataset.id === at.show)); document.querySelectorAll('[data-cam]').forEach((b) => b.classList.toggle('on', b.dataset.cam === at.cam)); document.querySelectorAll('[data-speed]').forEach((b) => b.classList.toggle('on', +b.dataset.speed === at.speed)); document.querySelectorAll('[data-tab]').forEach((b) => b.classList.toggle('on', b.dataset.tab === at.tab));
  const s = by[at.show]; $('#now').textContent = s.name; $('#ref').hidden = at.tab !== 'beside' || !s.clip; $('#stage').classList.toggle('two', !$('#ref').hidden); $('#hint').textContent = at.tab === 'beside' ? 'The clip was only studied. It is never shown as her animation.' : 'Score Slash A and Slash B here before you open the second tab.'; fit();
}
function fit() { if (!view) return; const b = $('#her').getBoundingClientRect(); view.size(Math.max(2, b.width), Math.max(2, b.height), Math.min(devicePixelRatio, 2)); view.draw(which()); }
const which = () => (at.tab === 'beside' && at.cam === 'close' ? 'clip' : at.cam);    // beside the clip she is seen from where the clip was filmed
function step(dt) {
  at.t += dt * at.speed; const L = LENGTH[by[at.show].move];
  if (at.t >= L) { at.plays[at.show] = (at.plays[at.show] ?? 0) + 1; if (at.all) { const i = SHOW.findIndex((s) => s.id === at.show); play(SHOW[(i + 1) % SHOW.length].id, true); } else if (at.show === 'stance') at.t -= L; else if (at.tab === 'beside') { at.t = 0; } else play('stance'); }
  figure.set(by[at.show].move, at.t); view.draw(which()); clip();
}
function frame(now) { const gone = (now - last) / 1000 || 0, dt = Math.min(.1, gone); slow = slow * .8 + Math.min(1, gone) * .2; last = now; step(dt); if (Q.has('debug')) { fps = fps * .95 + .05 / Math.max(dt, .001); $('#hint').textContent = fps.toFixed(0) + ' pictures a second'; } requestAnimationFrame(frame); } let fps = 60;

const row = $('#moves'); for (const s of SHOW) { const b = document.createElement('button'); b.dataset.id = s.id; b.textContent = s.name; b.onclick = () => play(s.id); row.append(b); } const all = document.createElement('button'); all.dataset.all = ''; all.textContent = 'All in order'; all.onclick = () => play('stance', true); row.append(all);
document.querySelectorAll('[data-cam]').forEach((b) => (b.onclick = () => { at.cam = b.dataset.cam; marks(); })); document.querySelectorAll('[data-speed]').forEach((b) => (b.onclick = () => { at.speed = +b.dataset.speed; marks(); })); document.querySelectorAll('[data-tab]').forEach((b) => (b.onclick = () => { at.tab = b.dataset.tab; if (at.tab === 'beside') at.cam = 'close'; if (at.tab === 'beside' && !by[at.show].clip) at.show = SHOW.find((s) => s.clip)?.id ?? at.show; play(at.show); }));

figure = await loadFigure('./swordswoman/'); view = makeView(canvas, figure); figure.set('stance', 0); addEventListener('resize', fit); marks(); document.body.classList.add('ready');
window.__her = { at, LENGTH, SHOW, figure, view, step, play, renderAt(move, t, cam, w = 640, h = 360) { if (canvas.width !== w || canvas.height !== h) view.size(w, h, 1); figure.set(move, t); view.draw(cam); } };
if (!TEST) requestAnimationFrame((n) => { last = n; frame(n); });
