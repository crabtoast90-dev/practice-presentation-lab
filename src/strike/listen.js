// The listening test: two recordings of the same fight (made by tools/strike-medley.py) with a timeline that follows the music.
import DATA from './listen.json';
const $ = (id) => document.getElementById(id), VERSIONS = [
  ['one', 'One long song', 'One song that has five different drops of its own. The fight skips around inside it.'],
  ['five', 'Five songs', "Five songs in the same tempo and matching keys, one per energy level. The first is Ysolde's track from version D."]];
let which = 'one', hits = true, wanted = 0;
const au = new Audio(); au.preload = 'auto';
const src = () => `strike/listen/${which}-${hits ? 'fight' : 'music'}.mp3`, end = () => DATA[which].length, clock = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
const at = () => (au.readyState ? au.currentTime : wanted);
function load(t) { const playing = !au.paused; wanted = t; au.src = src(); au.addEventListener('loadedmetadata', () => { au.currentTime = wanted; }, { once: true }); if (playing) au.play().catch(() => {}); }
function draw() {
  $('which').innerHTML = VERSIONS.map(([k, n]) => `<button data-k="${k}" aria-pressed="${k === which}">${n}</button>`).join(''); $('about').textContent = VERSIONS.find((v) => v[0] === which)[2];
  let level = 0; $('line').innerHTML = DATA[which].marks.map((m) => { if (m.kind === 'drop') level++; const h = m.kind === 'drop' ? 45 + level * 11 : m.kind === 'combo' ? 40 + level * 10 : 28 + level * 8, x = (s) => (s / end()) * 100;
    return `<i class="${m.kind}" style="left:${x(m.t)}%;width:${x(m.len)}%;height:${h}%"></i>${m.skip ? `<u style="left:${x(m.t)}%"></u>` : ''}${(m.presses || []).map((p) => `<s style="left:${x(p)}%"></s>`).join('')}`; }).join('') + '<div id="head"></div>';
}
function frame() {
  const t = at(), ms = DATA[which].marks, i = Math.max(0, ms.findLastIndex((m) => m.t <= t)), m = ms[i]; $('head').style.left = `${(t / end()) * 100}%`; $('time').textContent = `${clock(t)} / ${clock(end())}`;
  [...$('line').querySelectorAll('i')].forEach((e, j) => e.classList.toggle('on', j === i)); if (t > 0 || !au.paused) { $('now').firstChild.textContent = m.label; $('now').lastChild.textContent = m.enemy && t > m.enemy && t < m.enemy + 2 ? 'The enemy hits back' : ''; }
  $('play').textContent = au.paused ? 'Play' : 'Pause'; requestAnimationFrame(frame);
}
$('which').onclick = (e) => { const k = e.target.dataset?.k; if (k && k !== which) { which = k; draw(); load(0); } };
$('play').onclick = () => (au.paused ? au.play() : au.pause());
$('hits').onclick = () => { hits = !hits; $('hits').setAttribute('aria-pressed', hits); $('hits').textContent = `Hit sounds ${hits ? 'on' : 'off'}`; load(at()); };
$('line').onclick = (e) => { const b = $('line').getBoundingClientRect(), t = ((e.clientX - b.left) / b.width) * end(); wanted = t; if (au.readyState) au.currentTime = t; };
addEventListener('keydown', (e) => { if (e.code === 'Space' && e.target.tagName !== 'BUTTON') { e.preventDefault(); $('play').click(); } });
draw(); load(0); frame(); window.__listen = { au, state: () => ({ which, hits, t: at(), paused: au.paused, label: $('now').firstChild.textContent }) };
