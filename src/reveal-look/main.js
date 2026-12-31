// The reveal look test: ten ways to reveal the same real planets, on the open galaxy's map. The game is not touched and nothing here reads it: words, cards and map are frozen (worlds.json, tools/reveal-look/capture.mjs).
// ?seq=today|trip|roll|swell|hush|grand|calm|element|descent|rule &world=phaedra|...|ten: starts with these chosen. ?debug: pictures a second. ?test: the clock moves only on __reveal.advance(ms).
import { Stage } from '../planets/stage.js';
import { Sound } from '../planets/sound.js';
import { SOUND } from '../planets/sounds.js';
import { CLIPS } from '../planets/clip-home.js';
import { HTML, clipBlob, clipFiles, makeReveal, partsOf, plan } from './reveal.js';
import { BUDGET, PLACES, SEQS, TEN, WORLDS } from './data.js';
import ALL from './worlds.json';
import M from './measures.json';

const Q = new URLSearchParams(location.search), test = Q.has('test'), $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)], W = structuredClone(ALL);
document.body.classList.toggle('framed', Q.has('framed')); const tall = () => innerWidth < innerHeight;
const say = (id) => (id === 'ten' ? 'Ten in a row' : W[id].name);
$('#ui').innerHTML = `<div id="sky" hidden></div>${HTML}<div id="ten" hidden><b></b><button class="main" id="next">Next light</button><button id="stop">Stop</button></div>
<section id="panel"><h1>How a planet is revealed</h1><p class="say">Choose a sequence and a world, then press the light on the map. Turn your sound on.</p>
${[['Sequence', (s) => !s.old], ['Earlier tries', (s) => s.old]].map(([h, f]) => `<h2>${h}</h2><div class="seqs">${SEQS.filter(f).map((s) => `<button data-seq="${s.id}">${s.name}</button>`).join('')}</div>`).join('')}<p class="bet"></p>
<h2>World</h2><div class="worlds">${WORLDS.map(([id, t]) => `<button data-world="${id}"><span>${say(id)}</span><small>${id === 'ten' ? 'All common' : t}</small></button>`).join('')}</div>
<div class="go"><button class="main" id="play">Reveal it</button><button id="mute"></button><button id="onphone" class="notframed">Phone</button></div>
<details><summary>Side by side</summary><div class="wide"></div></details></section><div id="phone" hidden><button>Back to the laptop view</button></div>`;
const table = () => { $('#panel .wide').innerHTML = `<table><thead><tr><th></th>${SEQS.map((s) => `<th data-col="${s.id}" class="${s.old ? 'old' : ''}">${s.name}</th>`).join('')}</tr></thead><tbody>${M.rows.map(([a, ...r]) => `<tr><th>${a}</th>${r.map((x, i) => `<td data-col="${SEQS[i].id}" class="${SEQS[i].old ? 'old' : ''}">${x}</td>`).join('')}</tr>`).join('')}</tbody></table><p>${M.note}</p>`; }; table();

const stage = new Stage($('#cv')), sound = new Sound(SOUND); sound.on = true;
let seq = SEQS.some((s) => s.id === Q.get('seq')) ? Q.get('seq') : 'trip', world = WORLDS.some(([id]) => id === Q.get('world')) ? Q.get('world') : 'phaedra', mode = 'page', run = null, found = [], cur = null, wake = 0;
const reveal = makeReveal({ stage, sound, test, onEnd: after, onLeave: () => { if (mode === 'reveal') $('#map').className = 'leaving'; } });

// ---- The map
const spot = (i) => { const P = PLACES[tall() ? 'phone' : 'laptop'], [bw, bh] = tall() ? [390, 844] : [1280, 720], k = Math.max(innerWidth / bw, innerHeight / bh), p = P[i % P.length]; return [innerWidth / 2 + (p[0] - bw / 2) * k, innerHeight / 2 + (p[1] - bh / 2) * k]; };
const chosen = () => (run ? run.left[0] : world === 'ten' ? TEN[0] : world);
function drawMap(fresh) { const m = $('#map'); m.style.backgroundImage = `url(./reveal-look/map-${tall() ? 'phone' : 'laptop'}.webp)`; m.replaceChildren(); found.forEach((id, i) => { const [x, y] = spot(i), d = document.createElement('div'); d.className = `got${id === fresh ? ' new' : ''}`; d.style.cssText = `left:${x}px;top:${y}px`; d.innerHTML = `<img alt="" src="./space/discs/${id}.webp"><span>${W[id].name}</span>`; m.append(d); }); if (run && !run.left.length) return; const b = document.createElement('button'), [x, y] = spot(run ? found.length : 0); b.id = 'light'; b.setAttribute('aria-label', 'Reveal this light'); b.style.cssText = `left:${x}px;top:${y}px`; b.onclick = go; m.append(b); }
const fetchAhead = () => { const id = chosen(); if (id && !test) { clipFiles(W[id]).slice(0, 1).forEach((u) => clipBlob(u)); } };
function choose() { $$('[data-seq]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.seq === seq)); $$('[data-world]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.world === world)); const S = SEQS.find((s) => s.id === seq); $('.bet').textContent = S.bet; $$('#panel [data-col]').forEach((e) => e.classList.toggle('on', e.dataset.col === 'today' || e.dataset.col === (seq === 'today' ? 'trip' : seq))); /* a phone has room for today's and one more */ $('#play').textContent = world === 'ten' ? 'Reveal all ten' : `Reveal ${say(world)}`; $('#mute').textContent = sound.on ? 'Sound on' : 'Sound off'; if (!test) { const u = new URL(location); u.searchParams.set('seq', seq); u.searchParams.set('world', world); history.replaceState(0, '', u); } }
function go() {
  if (mode === 'reveal' && reveal.now) return; sound.wake(); if (world === 'ten' && !run) { run = { left: [...TEN], n: 0 }; found = []; drawMap(); } if (!run) { found = []; drawMap(); } clearTimeout(wake);
  const id = chosen(), l = $('#light'), r = l.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2; cur = id; mode = 'reveal'; $('#panel').hidden = true; if (run) $('#ten').hidden = true; l.hidden = true; $('#map').style.transformOrigin = `${x}px ${y}px`; reveal.seq = seq; reveal.play(W[id], x, y);
}
function after(w) {
  const next = SEQS[(SEQS.findIndex((s) => s.id === seq) + 1) % SEQS.length], p = $('#plate');
  if (run) { p.dataset.ten = 1; $('#after').innerHTML = ''; $('#after').hidden = true; run.left.shift(); run.n++; $('#ten').hidden = false; $('#ten b').textContent = `${run.n} of 10`; $('#next').textContent = run.left.length ? 'Next light' : 'Back to the map'; fetchAhead(); if (!test) { clearTimeout(wake); wake = setTimeout(onNext, 3500); } } else { delete p.dataset.ten; $('#after').innerHTML = `<div class="again"><button class="main" data-do="map">Back to the map</button><button data-do="again">Watch again</button><button data-do="next">${next.name}</button></div>`; }
  fit();
}
const fit = () => { const p = $('#plate'); if (p.hidden) return; const m = p.querySelector('.mid'), a = $('#after'), over = () => m.scrollHeight > m.clientHeight + 1 || a.scrollHeight > a.clientHeight + 1; for (const c of ['', 'snug', 'snug bare', 'snug bare tight', 'snug bare tight least', 'snug bare tight least brief']) { p.dataset.fit = c; if (!over()) break; } };
function toMap(keep) { const id = cur; reveal.close(); mode = 'page'; $('#ten').hidden = true; if (keep && !found.includes(id)) found.push(id); const m = $('#map'); m.className = 'entering'; drawMap(id); requestAnimationFrame(() => requestAnimationFrame(() => { m.className = ''; })); if (!run) $('#panel').hidden = false; choose(); fetchAhead(); }
function onNext() { clearTimeout(wake); if (!run) return; const more = run.left.length; toMap(true); if (more) wake = setTimeout(go, test ? 1e6 : 1100); else { run = null; wake = setTimeout(() => { $('#panel').hidden = false; drawMap(); }, test ? 0 : 2600); } }
$('#next').onclick = onNext; $('#stop').onclick = () => { clearTimeout(wake); toMap(false); run = null; found = []; drawMap(); $('#panel').hidden = false; };
$('#plate').addEventListener('click', (e) => { const d = e.target.closest('[data-do]')?.dataset.do; if (!d) return; if (d === 'map') return toMap(true); if (d === 'next') seq = SEQS[(SEQS.findIndex((s) => s.id === seq) + 1) % SEQS.length].id; reveal.close(); mode = 'page'; $('#map').className = ''; found = []; drawMap(); choose(); go(); });
$('#ui').addEventListener('click', (e) => { const s = e.target.closest('[data-seq]'), w = e.target.closest('[data-world]'); if (s) seq = s.dataset.seq; if (w) { world = w.dataset.world; found = []; drawMap(); } if (s || w) { choose(); fetchAhead(); } });
$('#play').onclick = () => { found = []; go(); }; $('#mute').onclick = () => { sound.on = !sound.on; if (sound.ctx) sound.out.gain.setTargetAtTime(sound.on ? 1 : 0, sound.ctx.currentTime, .05); choose(); }; // not Sound.toggle(): that would switch the game's own sound too
$('#onphone').onclick = () => { const f = document.createElement('iframe'), u = new URL(location); u.searchParams.set('framed', 1); u.searchParams.set('seq', seq); u.searchParams.set('world', world); f.src = u; f.allow = 'autoplay'; f.title = 'The same page on an upright phone'; const h = Math.min(1, (innerHeight - 24) / 846); f.style.transform = `scale(${h})`; $('#phone').append(f); $('#phone').hidden = false; sound.hush(); };
$('#phone button').onclick = () => { $('#phone iframe')?.remove(); $('#phone').hidden = true; };
addEventListener('resize', () => { if (mode === 'page') drawMap(); fit(); }); new ResizeObserver(fit).observe($('#plate'));

// ---- The clock
const cost = { ms: [], fps: 0 }; let slow = 0;
function frame(dt) { if (mode !== 'reveal' || !reveal.now) return; const t0 = performance.now(), film = reveal.tick(dt); if (!(film && !stage.baker.busy)) stage.render(dt); cost.ms.push(performance.now() - t0); if (cost.ms.length > 240) cost.ms.shift(); }
let last = 0; const fps = Q.has('debug') && $('#ui').appendChild(Object.assign(document.createElement('div'), { id: 'fps' }));
function loop(now) {
  requestAnimationFrame(loop); const gap = Math.min(.1, (now - last) / 1000 || .016); last = now; frame(gap); cost.fps += ((1 / Math.max(gap, .001)) - cost.fps) * .06;
  // Two steps down in sharpness of the films' canvas if pictures come late for a second and a half, never up again within a reveal.
  if ((reveal.now?.did.turn || reveal.now?.trip?.away) && !reveal.now.finished) { slow = gap > .03 ? slow + gap : Math.max(0, slow - gap * 2); if (slow > 1.5 && reveal.film.step < 2) { reveal.film.step++; slow = 0; } } else slow = 0;
  if (fps) fps.textContent = `${cost.fps.toFixed(0)} pictures a second\n${reveal.now ? `${reveal.now.t.toFixed(1)} s, sharpness ${reveal.film.step}` : 'on the map'}`;
}
// Works out the budget numbers of the picture on screen now.
const load = () => { const r = stage.renderer.info; return { calls: r.render.calls, tris: r.render.triangles, bytes: reveal.film.bytes, film: [reveal.film.c.width, reveal.film.c.height], think: cost.ms.slice(-30).reduce((a, b) => a + b, 0) / Math.max(1, cost.ms.slice(-30).length) }; };
window.__reveal = { ALL: W, BUDGET, SEQS, plan, partsOf, reveal, stage, sound, load, cost, ready: false, get now() { return reveal.now; }, state: () => ({ mode, seq, world, run: run && { left: run.left.length, n: run.n }, found, t: reveal.now?.t, finished: !!reveal.now?.finished }),
  set(s, w) { seq = s; world = w; if (mode === 'reveal' && reveal.now) toMap(false); run = null; found = []; drawMap(); choose(); }, go, toMap, next: onNext,
  // In ?test: moves the clock on by ms in steps, then sets every film to its moment and paints once more.
  async advance(ms, step = 50) { for (let i = 0; i < ms; i += step) frame(Math.min(step, ms - i) / 1000); await reveal.sync(); const n = reveal.now; if (n) { for (const c of n.clips) reveal.film.tex.get(c) && (reveal.film.tex.get(c).fresh = true); frame(0); } }, loaded: () => { const n = reveal.now; return !!n && n.planet.ready && n.clips.every((c) => c.ok || c.failed); } };
choose(); drawMap(); fetchAhead(); document.fonts.load('600 40px Newsreader').finally(() => document.fonts.ready.then(() => { reveal.film.warm(); window.__reveal.ready = true; }));
if (!test) requestAnimationFrame(loop);
document.addEventListener('visibilitychange', () => { if (document.hidden) sound.ctx?.suspend?.(); else sound.ctx?.resume?.(); });
