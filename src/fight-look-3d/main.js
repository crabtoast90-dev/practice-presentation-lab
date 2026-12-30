// The page of the 3D look test (fight-look-3d.html): get everything ready with the wait shown, play the fight, see that it ended as the rules say, play it again. ?debug shows the frame rate and the step of quality, ?q=low|mid|high holds a step, ?go plays at once, ?test moves the clock only by hand.
import { Sound } from '../orbit/sound.js';
import { FILE, RIVAL } from '../fight-look/bout.js';
import { Stage } from './stage.js';
import { STEPS, TIME } from './data.js';

const q = new URLSearchParams(location.search), $ = (s) => document.querySelector(s), test = q.has('test'), debug = q.has('debug'), fx = new Sound(); fx.on = true; const disc = (id) => `./space/discs/${id}.webp`, other = '<a class="b" href="./fight-look.html">The 2D test</a>';
$('#ui').innerHTML = `
<div id="open"><div><h1>One fight, on a 3D stage</h1><p>Your six Fire planets against the Ninefold, year 80.7 of your game. The rules and the result are the game's own.</p><div id="wait"><i></i></div><p id="told" class="soft">Getting the planets ready…</p><div class="acts"><button class="b main" id="play" disabled>Play the fight</button>${other}</div><p class="soft">Best with sound.</p></div></div>
<section id="them" class="side" hidden></section><section id="us" class="side" hidden></section>
<button id="skip" class="b" hidden>Skip to the end</button><p id="say" hidden></p><div id="over" hidden></div>${debug ? '<div id="meter"></div>' : ''}`;
let stage = null, ready = false, playing = false, last = null, sayTill = 0; const bars = [], times = { opened: performance.now() };

// ---- What stands over the stage: both sides' Health, and which of their planets are still lit
const ui = {
  begin(s) { for (const [i, el] of [[0, $('#us')], [1, $('#them')]]) { const L = s.now.first[i].slice().reverse(); el.innerHTML = `<b class="n">${i ? RIVAL : 'You'}</b><div class="bar"><i class="was"></i><i class="is"></i></div><div class="row">${L.map((x) => `<span data-r="${x.r}"><img src="${disc(x.p.id)}" alt="${x.w.name}"></span>`).join('')}</div>`; el.hidden = false; bars[i] = { is: el.querySelector('.is'), was: el.querySelector('.was'), w: 1, at: -1, front: null, el }; } $('#skip').hidden = false; $('#over').hidden = true; $('#say').hidden = true; },
  tick(s, dt) { bars.forEach((b, i) => { const L = s.all.filter((o) => o.i === i), h = L.reduce((a, o) => a + o.hp * o.wall, 0) / L.reduce((a, o) => a + o.wall, 0); b.w = Math.max(h, b.w + (h - b.w) * (1 - Math.exp(-dt * 1.6))); const n = Math.round(h * 500), m = Math.round(b.w * 500); if (n !== b.at || m !== b.m) { b.at = n; b.m = m; b.is.style.transform = `scaleX(${n / 500})`; b.was.style.transform = `scaleX(${m / 500})`; } const f = L.find((o) => o.front && !o.shown)?.r; if (f !== b.front) { b.front = f; for (const e of b.el.querySelectorAll('.row span')) e.classList.toggle('front', +e.dataset.r === f); } }); if (sayTill > 0 && (sayTill -= dt) <= 0) $('#say').classList.remove('on'); },
  dark(s, o, by, end) { const el = $('#say'); el.hidden = false; el.textContent = by ? `${by.w.name} puts out ${o.w.name}` : `${o.w.name} burns out`; el.className = `on ${o.i ? '' : 'mine'}`; void el.offsetWidth; sayTill = end ? 2.2 : 1.35; }, // the game's own words when a planet goes dark
  out(s, o) { bars[o.i].el.querySelector(`[data-r="${o.r}"]`).classList.add('out'); },
  end(s) { $('#skip').hidden = true; const now = s.now; setTimeout(() => { if (stage.now === now) over(now.over); }, test ? 0 : TIME.after * 1000); },
};
function over(r) { playing = false; last = { ...r }; const m = stats.sum(); $('#over').innerHTML = `<h2>${r.win ? `${RIVAL} beat you` : `You beat ${RIVAL}`}</h2><p>${r.t.toFixed(2)} seconds of fight time, ${Math.round(r.left * 100)}% of ${r.win ? 'their' : 'your'} Health left</p>${debug && m ? `<p class="soft">${m.fps.toFixed(0)} frames a second on average, ${m.slow.toFixed(0)} in the slowest hundredth, quality ${STEPS[stage.d.level]}</p>` : ''}<div class="acts"><button class="b main" id="again">Play again</button>${other}</div>`; $('#over').hidden = false; $('#say').classList.remove('on'); }
function play() { if (!ready) return; fx.wake(); $('#open').hidden = true; document.body.classList.add('on'); stage.start(); stats.reset(); playing = true; prev = performance.now(); }

async function prepare() {
  const want = STEPS.indexOf(q.get('q')), touch = matchMedia('(pointer: coarse)').matches, bar = $('#wait i'), tell = (t) => { $('#told').textContent = t; };
  try {
    stage = new Stage($('#stage'), { fx, ui, keep: test }); if (want >= 0 || test) stage.auto = false; $('#stage').addEventListener('webglcontextlost', (e) => { e.preventDefault(); location.reload(); }); times.made = performance.now(); await stage.prepare(want >= 0 ? want : touch ? 1 : 2, (k) => { bar.style.transform = `scaleX(${k})`; if (k >= .9) tell('Trying it out on this device…'); });
    if (test) stage.now = null; ready = true; times.ready = performance.now(); tell(''); $('#wait').hidden = true; $('#play').disabled = false; window.__look3d.ready = true; if (q.has('go')) play();
  } catch (e) { console.error(e); tell(/webgl/i.test(e.message) ? 'This browser cannot draw the 3D stage (it needs WebGL 2).' : 'The pictures did not arrive. Reload the page to try again.'); }
}
document.addEventListener('click', (e) => { if (e.target.closest('#play, #again')) play(); else if (e.target.closest('#skip')) stage?.skip(); });
let turned = 0; addEventListener('resize', () => { clearTimeout(turned); turned = setTimeout(() => { if (stage?.sides) stage.frameSet(); }, 120); }); document.addEventListener('visibilitychange', () => { if (document.hidden) fx.ctx?.suspend(); else { fx.ctx?.resume(); prev = performance.now(); } });

// ---- The clock and the meter
const stats = { list: [], skipped: 0, reset() { this.list = []; this.skipped = 0; }, sum() { const L = this.list; if (!L.length) return null; const S = [...L].sort((a, b) => b - a), n = Math.max(1, Math.round(L.length / 100)), avg = L.reduce((a, x) => a + x, 0) / L.length; return { fps: 1000 / avg, slow: 1000 / (S.slice(0, n).reduce((a, x) => a + x, 0) / n), worst: Math.round(S[0]), n: L.length }; } };
let prev = performance.now(), told = 0, owed = 0;
function loop(t) {
  requestAnimationFrame(loop); const ms = t - prev; prev = t; if (!stage?.now || !ready || document.hidden) return; owed += Math.max(0, ms); if (stage.d.behind) { stats.skipped++; return; } const step = owed; owed = 0; if (playing && step < 1000) { stats.list.push(step); stage.pacing(step); } stage.frame(Math.min(.05, step / 1000));
  if (debug && t - told > 400) { told = t; const s = stats.sum(), now = stats.list.slice(-30), f = now.length ? 1000 / (now.reduce((a, x) => a + x, 0) / now.length) : 0, d = stage.d; if (s && playing) $('#meter').textContent = `${f.toFixed(0)} frames a second now · ${s.fps.toFixed(0)} on average · ${s.slow.toFixed(0)} in the slowest hundredth · longest picture ${s.worst} ms · quality ${STEPS[d.level]} · ${d.W}×${d.H} · ${d.last4.calls} things drawn${stage.tried?.length ? ` · tried: ${stage.tried.map((x) => x.join(' ')).join(' ms, ')} ms` : ''}`; }
}
window.__look3d = { ready: false, play, times, stats, get stage() { return stage; }, get last() { return last; }, advance(ms, st = 1000 / 60) { for (let k = 0; k < ms - 1e-6; k += st) stage.frame(st / 1000); } };
if (!test) requestAnimationFrame(loop); prepare();
