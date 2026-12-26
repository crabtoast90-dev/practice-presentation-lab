// The one-movie studio: short steps round one screen. Hooks: ?test (sounds and waits still run, reviews land fast), ?step=premiere&topic=p&genre=c&tone=camp (starts there with a made-up movie), ?debug (frame rate).
import { TOPICS, GENRES, PAIR, TONES, FIT, SHOTS_OF, STARS, STAGES, BUDGET, LIMIT, SHAPES, EMBLEMS, INKS } from './data.js';
import { IDEAS, news } from './words.js';
import { timeline, cutFor, result, cardReady, leadName, shown } from './rules.js';
import { Film } from './film.js';
import { drawLogo } from './logo.js';
import { drawPoster } from './poster.js';
import { clean } from './type.js';
import * as snd from './sound.js';

const Q = new URLSearchParams(location.search), TEST = Q.has('test'), $ = (s) => document.querySelector(s), desk = $('#desk'), app = $('#app'), film = new Film($('#film'));
if (Math.min(innerWidth, innerHeight) < 600) { film.c.width = 960; film.c.height = 540; }
const el = (tag, props = {}, ...kids) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(props)) { if (k === 'class') e.className = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'aria' || k === 'data') for (const [a, b] of Object.entries(v)) e.setAttribute(`${k}-${a}`, b); else if (k in e && k !== 'list') e[k] = v; else e.setAttribute(k, v); } e.append(...kids.flat().filter((x) => x !== null && x !== undefined && x !== false)); return e; };
const any = (a) => a[Math.floor(Math.random() * a.length)], money = (x) => `$${x.toFixed(1)} million`;
const blank = () => ({ topic: null, genre: null, tone: null, title: '', tagline: '', lead: '', premise: '', money: STAGES.map((s, i) => (i === 0 ? [34, 33, 33] : [33, 34, 33])), cut: [], hit: null });
const house = () => ({ studio: '', logo: { shape: any(SHAPES), emblem: any(EMBLEMS), ...any([[0, 6], [1, 7], [2, 6], [3, 1], [4, 7], [5, 1], [6, 0], [6, 2], [6, 5], [7, 1]].map(([a, b]) => ({ ink: INKS[a], paper: INKS[b] }))) }, face: null, star: '' });
const fonts = Promise.race([Promise.all(['900 40px "Londrina Solid"', '400 40px "Londrina Solid"', '200 40px Antonio', '400 40px Shrikhand', 'italic 600 40px Cormorant', '400 40px "Rubik Dirt"', '500 20px "Hanken Grotesk"', '800 20px "Hanken Grotesk"'].map((f) => document.fonts.load(f))), new Promise((r) => setTimeout(r, 6000))]).catch(() => {});
let m = { ...house(), ...blank() }, step = '', mode = null, res = null, startedAt = null, best = {};

/* ---- the screen ---- */
const wall = () => performance.now() / 1000; let base = wall();
function look(items, { loop = true, from = 0 } = {}) { mode = { kind: 'look', loop }; film.hitAt = undefined; film.show(items, { ...m, tone: m.tone ?? 'grim' }, { t: from }); base = wall() - from; }
const face = () => look([{ k: 'face', t: 0, d: 1e6 }], { loop: false }), stingLoop = () => { mode = null; look([{ k: 'sting', t: 0, d: 6 }]); }, stingRest = () => look([{ k: 'sting', t: 0, d: 1e6 }], { loop: false, from: 3 });
const one = (id, k = 'card', d = 5) => look([{ k, id, t: 0, d }], { loop: true });
function play(from = 0, done) {   // the trailer itself, with sound
  const tl = timeline(m); film.show(tl.items, m, { t: from }); film.hitAt = tl.hit; const clock = snd.play(snd.plan(m, tl), from); mode = { kind: 'play', clock, tl, done, from }; startedAt = null;
}
function halt() { snd.stop(); for (const o of Object.values(film.videos)) { o.v.pause(); o.live = null; } mode = null; }
let frames = 0, fpsAt = wall();
function tick() {
  requestAnimationFrame(tick); if (!mode) return; let t;
  if (mode.kind === 'play') { t = mode.clock(); if (startedAt === null && t > mode.from) { startedAt = performance.now(); } film.runVideos(t, true); if (t >= mode.tl.end) { const d = mode.done; halt(); d?.(); return; } }
  else { t = wall() - base; if (mode.loop && t > film.end) { look(film.items); t = 0; } film.runVideos(t, true); }
  film.t = t; film.draw(t); frames++; if (Q.has('debug') && wall() - fpsAt > 1) { $('#wait').hidden = false; $('#wait').textContent = `${Math.round(frames / (wall() - fpsAt))} pictures a second`; frames = 0; fpsAt = wall(); }
}
requestAnimationFrame(tick);

/* ---- parts every step uses ---- */
const HEAD = { studio: ['Found your studio', 'Name it and build its logo. It opens your trailer and signs your poster.'], star: ['Sign your star', 'One face for the poster and the credits. What the world calls them is up to you.'], pitch: ['Pick your movie', 'What is it about, what does it do to people, and how does it feel?'], words: ['Put it in words', 'These go on screen exactly as you type them.'], money: ['', ''], poster: ['Now showing', ''], reviews: ['The critics', ''], box: ['Opening weekend', ''] };
function go(name) {
  if (name !== 'premiere') halt(); step = name; document.body.dataset.step = name; desk.replaceChildren(); $('#wait').hidden = true; const [h, s] = HEAD[name] ?? ['', '']; head(h, s); STEPS[name](); tell(); desk.classList.remove('in'); void desk.offsetWidth; desk.classList.add('in'); scrollTo(0, 0); $('#say').textContent = h;
}
function head(h, s) { const e = $('#step'); e.textContent = h; e.classList.remove('in'); void e.offsetWidth; e.classList.add('in'); $('#sub').textContent = s; }
function field(key, label, holder, { idea, area = false, seen, after } = {}) {
  const left = el('span', { class: 'left' }), input = el(area ? 'textarea' : 'input', { id: `f-${key}`, value: m[key], placeholder: holder, autocomplete: 'off', spellcheck: false, ...(area ? { rows: m[key].length > 64 ? 3 : 2 } : { type: 'text' }) }), count = () => { const n = LIMIT[key] - [...input.value].length; left.textContent = n < 15 ? `${Math.max(0, n)} left` : ''; }; input.maxLength = LIMIT[key] * 2;
  const put = () => { if (area) { input.style.height = 'auto'; input.style.height = `${input.scrollHeight + 4}px`; } const v = clean(input.value, LIMIT[key]); if ([...input.value].length > LIMIT[key]) input.value = v; m[key] = v; count(); tell(); seen?.(); after?.(); };
  input.addEventListener('input', put); input.addEventListener('focus', () => seen?.(true)); input.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); const all = [...desk.querySelectorAll('input[type=text],textarea')], n = all[all.indexOf(input) + 1]; n ? n.focus() : input.blur(); } }); count();
  return el('div', { class: 'field' }, el('div', { class: 'row' }, el('label', { htmlFor: `f-${key}` }, label), left, idea && el('button', { type: 'button', class: 'idea', onclick: () => { let v; do v = any(idea()); while (idea().length > 1 && v === input.value); input.value = v; put(); snd.click('tick', .3); } }, 'Stuck? Try one')), input);
}
const foot = (label, on, back, id = 'next') => el('div', { class: 'foot' }, el('button', { type: 'button', class: 'go', id, onclick: () => { snd.click('stamp', .5); on(); } }, label), back && el('button', { type: 'button', class: 'back', onclick: () => go(back) }, 'Back'));
// The movie in one sentence, filling up while the player decides
function tell() { const w = (v, gap = '...') => (v ? el('b', {}, v) : el('i', {}, gap)), a = m.tone ? TONES[m.tone].name.toLowerCase() : null, begun = m.topic || m.genre || m.tone; $('#tale').replaceChildren(w(m.studio, 'Your studio'), ' presents ', ...(step === 'studio' ? [w(null, 'a movie nobody has seen yet')] : [w(m.star, 'a star'), ' in ', ...(m.title ? [w(m.title), ', '] : []), ...(begun ? ['a ', w(a), ' ', w(m.topic && { a: 'alien invasion', p: 'pirate' }[m.topic]), ' ', w(m.genre && { h: 'horror movie', c: 'comedy' }[m.genre])] : [w(null, 'a movie nobody has picked yet')]), ...(m.lead ? [', as ', w(m.lead)] : [])]), '.'); }
const press = (list, now) => list.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.v === String(now))));

const STEPS = {
  studio() {
    stingLoop(); let again; const redraw = (move) => { film.m = { ...m, studio: m.studio || 'Your studio', tone: 'grim' }; for (const c of desk.querySelectorAll('.part canvas')) icon(c); clearTimeout(again); if (move) base = wall() - (move === 'emblem' ? .55 : 0); else again = setTimeout(() => {}, 0); $('#next').disabled = !m.studio; };
    const icon = (c) => { const g = c.getContext('2d'); g.clearRect(0, 0, 96, 96); const on = c.parentNode.getAttribute('aria-pressed') === 'true', k = c.dataset.kind, col = on ? '#1c1518' : '#f7e8cb'; if (k === 'shape') drawLogo(g, { shape: c.dataset.v, emblem: 'key', ink: col, paper: col }, 48, 48, 78, -1); else { g.save(); drawLogo(g, { shape: 'disc', emblem: c.dataset.v, ink: on ? '#f7e8cb' : '#d8402a', paper: col }, 48, 50, 118); g.restore(); } };
    const parts = (kind, list, label) => { const b = list.map((v) => { const c = el('canvas', { width: 96, height: 96 }); c.dataset.kind = kind; c.dataset.v = v; return el('button', { type: 'button', class: 'part', data: { v }, aria: { label: v, pressed: String(m.logo[kind] === v) }, onclick: () => { m.logo[kind] = v; press(b, v); snd.click(kind === 'emblem' ? `e-${v}` : 'tick', kind === 'emblem' ? .5 : .35); redraw(kind); } }, c); }); return el('div', { class: 'field' }, el('span', { class: 'lab' }, label), el('div', { class: 'parts' }, b)); };
    const inks = (kind, other, label) => { const b = INKS.map((v) => el('button', { type: 'button', class: 'ink', data: { v, kind }, style: `background:${v};--dot:${v === '#1c1518' ? '#f7e8cb' : '#1c1518'}`, aria: { label: `colour ${INKS.indexOf(v) + 1}`, pressed: String(m.logo[kind] === v) }, onclick: () => { if (m.logo[other] === v) m.logo[other] = m.logo[kind]; m.logo[kind] = v; for (const k of ['ink', 'paper']) press([...desk.querySelectorAll(`.ink[data-kind=${k}]`)], m.logo[k]); snd.click('tick', .35); redraw(); } })); return el('div', { class: 'field' }, el('span', { class: 'lab' }, label), el('div', { class: 'parts' }, b)); };
    desk.append(field('studio', 'Studio name', 'Your studio', { idea: () => IDEAS.studio, seen: () => redraw() }), parts('shape', SHAPES, 'Shape'), parts('emblem', EMBLEMS, 'Emblem'), el('div', { class: 'row', style: 'justify-content:start;gap:30px;flex-wrap:wrap' }, inks('ink', 'paper', 'Logo colour'), inks('paper', 'ink', 'Background')), foot('Open for business', () => go('star'))); redraw();
  },
  star() {
    m.face ??= any(Object.keys(STARS)); face(); const chk = () => { $('#next').disabled = !m.star; film.m = { ...m, star: m.star || 'Name your star', tone: 'grim' }; }, b = Object.entries(STARS).map(([k, s]) => el('button', { type: 'button', class: 'face', data: { v: k }, aria: { pressed: String(m.face === k) }, onclick: () => { m.face = k; press(b, k); snd.click('tick', .35); face(); chk(); } }, el('img', { src: `movie/stars/${k}.jpg`, alt: s.type, width: 520, height: 650 }), el('div', {}, el('b', {}, s.type), el('span', {}, s.line))));
    desk.append(el('div', { class: 'faces' }, b), field('star', 'Their name', STARS[m.face].idea, { idea: () => [STARS[m.face].idea, 'Dex Valentine', 'Coco Farthing', 'Lou Amsterdam', 'Billie Fontaine'], seen: () => { chk(); } }), foot('Sign them', () => go('pitch'), 'studio')); chk();
  },
  pitch() {
    const show = () => {   // only the tone is shown, in its own lettering: the shots are kept for the premiere
      const c = m.topic && m.genre ? m.topic + m.genre : null; if (c) { const ids = SHOTS_OF(c); if (!ids.every((i) => film.videos[i])) { film.drop(ids); film.fetchClips(ids); } film.image(`stars/${m.face}${c}.webp`); }
      if (!m.tone) { stingRest(); return; } const line = `A ${TONES[m.tone].name.toLowerCase()} ${m.topic ? { a: 'alien invasion', p: 'pirate' }[m.topic] : ''} ${m.genre ? { h: 'horror movie', c: 'comedy' }[m.genre] : 'movie'}`.replace('  ', ' ');
      one('tagline', 'card', 5); film.m = { ...film.m, tagline: line }; };
    const fit = el('p', { class: 'fit', aria: { live: 'polite' } }), say = () => { fit.replaceChildren(); if (m.topic && m.genre) { const p = PAIR[m.topic + m.genre]; fit.append(el('i', {}, p.label), `${TOPICS[m.topic].name} and ${GENRES[m.genre].name.toLowerCase()}. ${p.why}`); if (m.tone) fit.append(el('br'), el('i', {}, FIT[m.genre + m.tone].label), `${TONES[m.tone].name} ${GENRES[m.genre].name.toLowerCase()}.`); } $('#next') && ($('#next').disabled = !(m.topic && m.genre && m.tone)); };
    const row = (key, list, cls = 'two') => { const b = Object.entries(list).map(([k, v]) => el('button', { type: 'button', class: 'pick', data: { v: k, key }, aria: { pressed: String(m[key] === k) }, onclick: () => { if (m[key] === k) return; m[key] = k; press(b, k); if (key === 'tone') { snd.wake(); snd.load(`music/${k}`); snd.click(`c-${k}`, .5); } else snd.click('tick', .4); show(); say(); tell(); } }, el('b', {}, v.name), el('span', {}, v.line))); return el('div', { class: `picks ${cls}` }, b); };
    desk.append(el('span', { class: 'lab' }, 'About'), row('topic', TOPICS), el('span', { class: 'lab' }, 'It is a'), row('genre', GENRES), el('span', { class: 'lab' }, 'Tone'), row('tone', TONES), fit, foot('Greenlight it', () => go('words'), 'star')); say(); show();
  },
  words() {
    const c = m.topic + m.genre, see = (id) => (focus) => { if (focus && film.items[0]?.id === id && mode?.kind === 'look') return; if (!cardReady(m, id)) { one('title', 'card', 4.5); return; } const long = id === 'premise' ? 6 : 4.5; if (!focus && film.items[0]?.id === id && film.items[0].k === 'card') { film.m = { ...m }; if (id === 'premise') { base = wall() - .9; } else base = wall() - (m.tone === 'heartfelt' ? 1.7 : m.tone === 'grim' ? 1.5 : 1); return; } one(id, 'card', long); };
    snd.needs({ ...m, cut: SHOTS_OF(c).map((id) => ({ k: 'shot', id })) }).forEach(snd.load); desk.append(el('div', { class: 'words2' }, field('title', 'Title', 'Untitled', { idea: () => IDEAS.title[c], seen: see('title') }), field('lead', 'Lead character\'s name', leadName({ topic: m.topic }), { idea: () => IDEAS.lead[m.topic], seen: see('lead') }), field('premise', 'What is it about, in one line?', 'A lighthouse keeper finds...', { idea: () => IDEAS.premise[c], area: true, seen: see('premise') }), field('tagline', 'Tagline for the poster', 'The sea keeps its promises.', { idea: () => IDEAS.tagline[c], seen: see('tagline') })), el('p', { class: 'left' }, `${TOPICS[m.topic].lead} That is ${m.star}. Anything left empty stays off the screen.`), foot('Start shooting', () => { stage = 0; go('money'); }, 'pitch')); one('title', 'card', 4.5);
  },
  money() {
    const s = STAGES[stage], total = BUDGET[stage]; head(s.name, `You have $${total} million for this. Split it any way you like.`); const slate = (clap) => look([{ k: 'slate', t: 0, d: 1e6, roll: stage + 1, clap }], { loop: false }); slate(false);
    const rows = s.things.map((t, i) => { const out = el('output', { htmlFor: `s-${t.id}` }), r = el('input', { type: 'range', min: 0, max: 100, step: 1, id: `s-${t.id}` }); r.addEventListener('input', () => share(i, +r.value)); return { r, out, node: el('div', { class: 'pay' }, el('div', { class: 'row' }, el('label', { htmlFor: `s-${t.id}` }, el('b', {}, t.name)), out), r, el('p', {}, t.hint[m.genre])) }; });
    const tenths = () => { const x = m.money[stage].map((v) => v / 100 * total * 10), y = x.map(Math.floor); let left = total * 10 - y.reduce((a, b) => a + b); for (const i of [0, 1, 2].sort((a, b) => (x[b] - y[b]) - (x[a] - y[a]))) if (left-- > 0) y[i]++; return y; };   // what is shown always adds up
    const paint = () => rows.forEach(({ r, out }, i) => { const v = m.money[stage][i]; r.value = v; r.style.setProperty('--v', `${v}%`); out.textContent = `$${(tenths()[i] / 10).toFixed(1)}m`; r.setAttribute('aria-valuetext', out.textContent); });
    const share = (i, v) => { const a = m.money[stage], o = [0, 1, 2].filter((k) => k !== i), rest = 100 - v, sum = a[o[0]] + a[o[1]]; a[i] = v; a[o[0]] = Math.round(sum ? rest * a[o[0]] / sum : rest / 2); a[o[1]] = rest - a[o[0]]; paint(); }; paint();
    const f = foot(['Roll cameras', 'That\'s a wrap', 'Lock the picture'][stage], () => { const a = m.money[stage], top = s.things[a.indexOf(Math.max(...a))]; slate(true); snd.click('slate', .8); rows.forEach(({ r }) => { r.disabled = true; }); f.replaceWith(el('p', { class: 'news' }, news(top.id, { ...m, lead: leadName(m) })), foot(['On to the shoot', 'On to the edit', 'Premiere'][stage], () => { if (stage < 2) { stage++; go('money'); } else open(); }, null, 'on')); $('#on').focus({ preventScroll: true }); if (innerWidth < 900) $('#on').scrollIntoView({ block: 'end', behavior: 'smooth' }); }, stage === 0 ? 'words' : null); desk.append(...rows.map((r) => r.node), f);
  },
  premiere() { desk.append(el('button', { type: 'button', class: 'skip', id: 'skip', onclick: () => { halt(); after(); } }, 'Skip to the poster')); play(0, after); },
  poster() {
    const c = el('canvas', { class: 'poster in', id: 'poster', role: 'img', aria: { label: `Poster of ${shown(m)}` } }), id = m.cut.find((p) => p.uid === m.hit).id; res = result(m);
    Promise.all([film.image(`clips/${id}.jpg`), film.image(`stars/${m.face}${m.topic}${m.genre}.webp`), fonts]).then(([shot, star]) => { film.m = m; drawPoster(c, film, m, { shot, star }); c.dataset.done = '1'; });
    desk.append(el('div', { class: 'show' }, c, el('div', { class: 'side' }, el('h2', {}, shown(m)), el('p', {}, `The poster is up outside every cinema in town.`), el('button', { type: 'button', class: 'back', onclick: () => c.toBlob((b) => { const a = el('a', { href: URL.createObjectURL(b), download: 'my-movie-poster.jpg' }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }, 'image/jpeg', .92) }, 'Save the poster'), el('button', { type: 'button', class: 'back', onclick: () => go('premiere') }, 'Watch the trailer again'), foot('Read the reviews', () => go('reviews')))));
  },
  async reviews() {
    const w = (ms) => new Promise((r) => setTimeout(r, TEST ? ms / 6 : ms)), cards = res.reviews.map((r) => ({ r, n: el('div', { class: 'n' }), ls: r.lines.map((l, i) => el('p', i ? {} : { class: 'v' }, l)) })).map((x) => ({ ...x, e: el('article', { class: 'critic' }, x.n, el('div', { class: 'who' }, el('h3', {}, x.r.name), el('small', {}, x.r.paper)), x.ls) })), total = el('p', { class: 'big total' }), end = el('div'); desk.append(el('div', { class: 'critics' }, cards.map((c) => c.e)), total, end); let alive = true; const here = desk.firstChild; await w(700);
    for (const c of cards) { if (!here.isConnected) return; c.e.classList.add('here'); if (innerWidth < 900) c.e.scrollIntoView({ block: 'center', behavior: 'smooth' }); snd.click('stamp', .5); await w(520); c.n.textContent = c.r.score; c.n.classList.add('pop'); snd.click(c.r.score >= 8 ? 'c-camp' : 'slate', c.r.score >= 8 ? .4 : .6); await w(480); for (const [i, l] of c.ls.entries()) { l.classList.add('on'); await w([900, 1300, 1500][i]); } }
    if (!here.isConnected) return; total.textContent = `${res.scores.reduce((a, b) => a + b)} out of 40`; total.classList.add('on'); snd.click(res.avg >= 6 ? 'crowd' : 'crowd-low', .5); end.append(foot('To the box office', () => go('box'))); if (innerWidth < 900) end.scrollIntoView({ block: 'end', behavior: 'smooth' });
  },
  box() {
    const num = el('div', { class: 'money', id: 'count' }, '$0'), why = el('ul', { class: 'why' }), c = el('canvas', { class: 'poster' }), again = el('div'); const id = m.cut.find((p) => p.uid === m.hit).id; Promise.all([film.image(`clips/${id}.jpg`), film.image(`stars/${m.face}${m.topic}${m.genre}.webp`), fonts]).then(([shot, star]) => drawPoster(c, film, m, { shot, star }));
    desk.append(el('div', { class: 'boxes' }, el('div', {}, num, why, again), c)); const line = (a, b) => why.append(el('li', {}, el('span', {}, a), el('b', {}, b))), t0 = wall(), D = TEST ? .6 : 4.2, full = res.open * 1e6; let last = 0, here = num;
    const run = () => { if (!here.isConnected) return; const x = Math.min(1, (wall() - t0) / D), v = full * (1 - (1 - x) ** 3); num.textContent = `$${Math.round(v).toLocaleString('en-US')}`; if (x < 1) { if (wall() - last > .11) { last = wall(); snd.click('tick', .16); } requestAnimationFrame(run); return; } snd.click('cash', .7); snd.click(res.avg >= 6 ? 'crowd' : 'crowd-low', .5);
      line(`The reviews, ${res.scores.reduce((a, b) => a + b)} out of 40, were worth`, money(res.open));
      const cost = BUDGET.reduce((a, b) => a + b), won = res.open / cost; line('It cost, to make', money(cost)); why.after(el('p', { class: 'news' }, won >= 1 ? 'A smash. It paid for itself in one weekend.' : won >= .72 ? 'A hit. By next weekend it is in profit.' : won >= .52 ? 'Doing fine. It will need people to tell their friends.' : 'A flop. Give it twenty years and a midnight screening.'));
      again.append(el('div', { class: 'foot' }, el('button', { type: 'button', class: 'go', id: 'again', onclick: () => { snd.click('stamp', .5); film.drop([]); const keep = { studio: m.studio, logo: m.logo, face: m.face, star: m.star }; m = { ...keep, ...blank() }; go('pitch'); } }, 'Make another movie'), el('button', { type: 'button', class: 'back', onclick: () => go('premiere') }, 'Watch the trailer again'), el('button', { type: 'button', class: 'back', id: 'fresh', onclick: () => { film.drop([]); m = { ...house(), ...blank() }; go('studio'); } }, 'Found a new studio')));
    }; requestAnimationFrame(run);
  },
};
let stage = 0;
const after = () => { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); go('poster'); };
async function open() {   // the premiere: the game cuts the trailer, and says so if anything is still on its way
  Object.assign(m, cutFor(m)); $('#on').disabled = true; snd.wake(); best.pressed = performance.now(); const ids = [...new Set(m.cut.filter((p) => p.k === 'shot').map((p) => p.id))]; if (!film.clipsReady(ids)) { $('#wait').hidden = false; $('#wait').textContent = 'Threading the projector...'; } document.documentElement.requestFullscreen?.({ navigationUI: 'hide' }).catch(() => {});
  await Promise.race([Promise.all([film.fetchClips(ids), ...snd.needs(m).map(snd.load), fonts]), new Promise((r) => setTimeout(r, 25000))]); go('premiere');
}

$('#sound').addEventListener('click', () => { snd.mute(snd.audio.on); $('#sound').textContent = snd.audio.on ? 'Sound on' : 'Sound off'; $('#sound').setAttribute('aria-pressed', String(!snd.audio.on)); });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && step === 'premiere') { halt(); after(); } });

/* ---- a start in the middle, for tests and pictures ---- */
function fake({ topic, genre, tone, face: f, seed } = {}) {
  const t = topic ?? any(['a', 'p']), g = genre ?? any(['h', 'c']), c = t + g; m = { ...house(), ...blank(), studio: any(IDEAS.studio), face: f ?? any(Object.keys(STARS)), topic: t, genre: g, tone: tone ?? any(Object.keys(TONES)), title: any(IDEAS.title[c]), tagline: any(IDEAS.tagline[c]), lead: any(IDEAS.lead[t]), premise: any(IDEAS.premise[c]) }; m.star = STARS[m.face].idea;
  m.money = m.money.map(() => { const a = 10 + Math.random() * 60, b = Math.random() * (90 - a); return [Math.round(a), Math.round(b), 100 - Math.round(a) - Math.round(b)]; }); Object.assign(m, cutFor(m)); film.fetchClips(SHOTS_OF(c)); return m;
}
window.__movie = {
  get m() { return m; }, set m(v) { m = v; }, get step() { return step; }, film, snd, go, fake, timeline: () => timeline(m), result: () => (res = result(m)), get mode() { return mode?.kind ?? null; }, get t() { return film.t; }, wait: () => (startedAt === null || !best.pressed ? null : startedAt - best.pressed),
  async at(t) { mode = null; const tl = timeline(m); film.show(tl.items, m, { t }); film.hitAt = tl.hit; await film.fetchClips(m.cut.filter((p) => p.k === 'shot').map((p) => p.id)); await film.image(`stars/${m.face}${m.topic}${m.genre}.webp`); await Promise.all(tl.items.filter((i) => i.k === 'shot' && t >= i.t - .1 && t < i.t + i.d + 1).map((i) => new Promise((ok) => { const v = film.videos[i.id].v; v.pause(); v.addEventListener('seeked', ok, { once: true }); setTimeout(ok, 2500); v.currentTime = film.place(i, Math.max(t, i.t)) + .001; }))); film.t = t; film.draw(t); return film.c.toDataURL('image/jpeg', .85); },
};
const first = Q.get('step'); if (first && STEPS[first]) { fake({ topic: Q.get('topic') ?? undefined, genre: Q.get('genre') ?? undefined, tone: Q.get('tone') ?? undefined }); if (['reviews', 'box'].includes(first)) res = result(m); go(first); } else go('studio');
window.__movie.ready = true;
