// The page of the look test (fight-look.html): choose a version, watch the fight, see that it ended the same, watch again. ?debug shows the frame rate, ?v=today|staged opens on one, ?q=0..2 holds the quality, ?test moves the clock only by hand.
import './rules-then.js'; // first, and only on this page: the galaxy game uses the stage too and must keep its own numbers
import { Sound } from '../orbit/sound.js';
import { FILE, RIVAL } from './bout.js';
import { Stage } from './stage.js';

const q = new URLSearchParams(location.search), $ = (s) => document.querySelector(s), test = q.has('test'), debug = q.has('debug'), fx = new Sound(); fx.on = true;
const disc = (id) => `./space/discs/${id}.webp`, NAMES = [...FILE.you.rings, ...FILE.rival.rings].map((p) => p.id), three = __LOOK3D__ ? '<a class="b" href="./fight-look-3d.html">The 3D stage</a>' : '';
$('#ui').innerHTML = `
<div id="open"><div><h1>One fight, two looks</h1><p>Your six Fire planets against the Ninefold, year 80.7 of your game. The rules and the result are the same in both.</p><div class="pick"><button class="b" data-v="today"><b>Today</b><span>as the game draws it now</span></button><button class="b main" data-v="staged"><b>Staged</b><span>on a stage of its own</span></button></div>${three ? `<p>${three}</p>` : ''}<p class="soft">Best with sound.</p></div></div>
<section id="them" class="side" hidden></section><section id="us" class="side" hidden></section>
<button id="skip" class="b" hidden>Skip to the end</button><p id="say" hidden></p>
<div id="over" hidden></div>${debug ? '<div id="meter"></div>' : ''}`;
let v = null, stage = null, frameEl = null, ready = null, busy = false;

// ---- What stands over the stage: both sides' Health, and which of their planets are still lit
const bars = [], ui = {
  begin(s) { for (const [i, el] of [[0, $('#us')], [1, $('#them')]]) { const L = s.now.first[i].slice().reverse(); el.innerHTML = `<b class="n">${i ? RIVAL : 'You'}</b><div class="bar"><i class="was"></i><i class="is"></i></div><div class="row">${L.map((x) => `<span data-r="${x.r}"><img src="${disc(x.p.id)}" alt="${x.w.name}"></span>`).join('')}</div>`; el.hidden = false; bars[i] = { is: el.querySelector('.is'), was: el.querySelector('.was'), w: 1, at: -1, front: null, el }; } $('#skip').hidden = false; $('#over').hidden = true; $('#say').hidden = true; document.body.classList.add('fighting'); },
  tick(s, dt) { bars.forEach((b, i) => { const L = s.all.filter((o) => o.i === i), h = L.reduce((a, o) => a + o.hp * o.wall, 0) / L.reduce((a, o) => a + o.wall, 0); b.w = Math.max(h, b.w + (h - b.w) * (1 - Math.exp(-dt * 1.6))); const n = Math.round(h * 500), m = Math.round(b.w * 500); if (n !== b.at || m !== b.m) { b.at = n; b.m = m; b.is.style.transform = `scaleX(${n / 500})`; b.was.style.transform = `scaleX(${m / 500})`; } const f = L.find((o) => o.front)?.r; if (f !== b.front) { b.front = f; for (const e of b.el.querySelectorAll('.row span')) e.classList.toggle('front', +e.dataset.r === f); } }); if (sayTill > 0 && (sayTill -= dt) <= 0) $('#say').classList.remove('on'); },
  // The game's own words when a planet goes dark.
  dark(s, o, by, last) { const el = $('#say'); el.hidden = false; el.textContent = by ? `${by.w.name} puts out ${o.w.name}` : `${o.w.name} burns out`; el.className = `on ${o.i ? '' : 'mine'}`; void el.offsetWidth; sayTill = last ? 1.7 : 1.25; },
  out(s, o) { bars[o.i].el.querySelector(`[data-r="${o.r}"]`).classList.add('out'); },
  end(s) { $('#skip').hidden = true; setTimeout(() => { if (stage.now === s.now && v === 'staged') over(s.now.over); }, test ? 0 : 1500); },
}; let sayTill = 0;
function over(r) {
  stats.done = true; const o = $('#over'), other = v === 'today' ? 'staged' : 'today', lost = r.dark[r.win]; last = { v, ...r }; o.className = v; o.innerHTML = `${v === 'staged' ? `<h2>${r.win ? `${RIVAL} beat you` : `You beat ${RIVAL}`}</h2>` : ''}<p>${r.t.toFixed(2)} seconds of fight time, ${Math.round(r.left * 100)}% of ${r.win ? 'their' : 'your'} Health left</p><div class="acts"><button class="b main" data-v="${v}">Play again</button><button class="b" data-v="${other}">${other === 'today' ? 'Today' : 'Staged'}</button>${three}</div>`; o.hidden = false; document.body.classList.remove('fighting');
}
let last = null;
async function play(which) {
  if (busy) return; busy = true; v = which; fx.wake(); $('#open').hidden = true; $('#over').hidden = true; $('#say').hidden = true; document.body.dataset.v = v; $('#ui').classList.add('wait'); if (stage && v !== 'staged') { stage.now = null; for (const e of ['#them', '#us', '#skip']) $(e).hidden = true; }
  try {
    if (v === 'staged') { if (frameEl) { frameEl.remove(); frameEl = null; } await (ready ??= prepare()); await stage.load(NAMES); stage.sizes(); stage.start(); }
    else { if (!frameEl) { frameEl = document.createElement('iframe'); frameEl.title = 'The fight as the game draws it today'; frameEl.allow = 'autoplay'; const from = new URLSearchParams({ go: '', seed: '5', size: 'large', notips: '', ...(test ? { test: '' } : {}) }); frameEl.src = `./fight-look-today.html?${from}`; document.body.prepend(frameEl); } const T = await new Promise((ok, no) => { const t0 = performance.now(), f = () => { const t = frameEl?.contentWindow?.__today; if (t?.ready) ok(t); else if (performance.now() - t0 > 60000) no(new Error('the game did not open')); else setTimeout(f, 60); }; f(); }); T.done = (r) => { if (v === 'today') over(r); }; T.wake(); T.play(); }
    stats.reset();
  } catch (e) { console.error(e); $('#open').hidden = false; $('#open p').textContent = e.message === 'no webgl2' ? 'This browser cannot draw the staged version (it needs WebGL 2).' : 'The pictures did not arrive. Try again.'; ready = null; }
  busy = false; $('#ui').classList.remove('wait');
}
async function prepare() { await Promise.race([document.fonts.load('800 40px Figtree', '0123456789').catch(() => {}), new Promise((ok) => setTimeout(ok, 2500))]); stage = new Stage($('#stage'), { fx, ui }); if (q.has('q')) stage.quality(+q.get('q')); if (test) stage.auto = false; $('#stage').addEventListener('webglcontextlost', (e) => { e.preventDefault(); stage = null; ready = null; location.reload(); }); }
document.addEventListener('click', (e) => { const b = e.target.closest('[data-v]'); if (b && b !== document.body) play(b.dataset.v); if (e.target.closest('#skip')) stage?.skip(); });
addEventListener('resize', () => stage?.sizes()); document.addEventListener('visibilitychange', () => { if (document.hidden) fx.ctx?.suspend(); else { fx.ctx?.resume(); prev = performance.now(); } });

// ---- The clock, and the meter that reads the same for both versions
const stats = { list: [], done: false, reset() { this.list = []; this.done = false; }, sum() { const L = this.list; if (!L.length) return null; const S = [...L].sort((a, b) => b - a), n = Math.max(1, Math.round(L.length / 100)), avg = L.reduce((a, x) => a + x, 0) / L.length; return { fps: +(1000 / avg).toFixed(1), slow: +(1000 / (S.slice(0, n).reduce((a, x) => a + x, 0) / n)).toFixed(1), worst: Math.round(S[0]), n: L.length }; } };
let prev = performance.now(), told = 0;
function loop(t) {
  const ms = t - prev; prev = t; if (ms > 0 && ms < 1000 && v && !busy && !stats.done) { stats.list.push(ms); if (v === 'staged') stage?.pacing(ms); } if (v === 'staged' && stage && !busy) stage.frame(Math.min(.05, Math.max(0, ms / 1000)));
  if (debug && t - told > 400) { told = t; const s = stats.sum(), now = stats.list.slice(-30), f = now.length ? 1000 / (now.reduce((a, x) => a + x, 0) / now.length) : 0; $('#meter').textContent = s ? `${f.toFixed(0)} frames a second now · ${s.fps.toFixed(0)} on average · ${s.slow.toFixed(0)} in the slowest hundredth · longest picture ${s.worst} ms${v === 'staged' && stage ? ` · quality ${stage.d.level + 1} of 3 · ${stage.d.c.width}×${stage.d.c.height}` : ''}` : 'Play a version to measure it.'; } requestAnimationFrame(loop);
}
window.__look = { play, get stage() { return stage; }, get last() { return last; }, stats, get today() { return frameEl?.contentWindow; }, advance(ms, st = 1000 / 60) { for (let k = 0; k < ms - 1e-6; k += st) stage.frame(st / 1000); }, ready: true };
if (!test) requestAnimationFrame(loop); if (q.has('v')) play(q.get('v') === 'today' ? 'today' : 'staged');
