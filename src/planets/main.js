// The page: star map, survey, reveal, name, atlas, settling. All timing and words are in worlds.js.
// Hooks: ?test (nothing moves unless window.__planets.advance(ms) is called), ?world=vesper (opens one reveal straight away), ?done=11 (that many worlds already surveyed), ?fresh (forget everything), ?q=high|mid|low, ?debug.
import { Vector3 } from 'three';
import { Stage } from './stage.js';
import { WORLDS as WORLDS_1, RARITY, REVEAL, NAME_PARTS } from './worlds.js';
import { WORLDS_2, MAP_2 } from './worlds-2.js';
import { Sound } from './sound.js';
import { SOUND } from './sounds.js';
import { CLIPS } from './clip-home.js';

const q = new URLSearchParams(location.search), $ = (s, r = document) => r.querySelector(s), ui = $('#ui'), clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ss = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); }, mix = (a, b, t) => a + (b - a) * t, RAD = Math.PI / 180, esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const TWO = document.documentElement.dataset.set === '2', WORLDS = TWO ? WORLDS_2 : WORLDS_1, ALL = WORLDS.length, WORD = { 7: 'seven', 12: 'twelve' }[ALL], CAP = WORD[0].toUpperCase() + WORD.slice(1); // planets-2.html is the second map
const KEY = TWO ? MAP_2.key : 'planets.v1', byId = Object.fromEntries(WORLDS.map((w) => [w.id, w]));
let save = { found: [], settled: [] }; try { if (!q.has('fresh')) save = JSON.parse(localStorage.getItem(KEY)) ?? save; } catch { /* start clean */ }
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch { /* private window: lasts until the page closes */ } };
const V = new Vector3(), test = q.has('test');
const stage = new Stage($('#cv')), sound = new Sound(SOUND), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const found = (id) => save.found.find((f) => f.id === id);
let mode = 'map', R = null, drag = { yaw: 0, lat: 0, vy: 0, vl: 0, on: false }, mapAmb = null, tMap = 0, fps = 60;

ui.innerHTML = `
<section id="map" aria-label="Star map"><svg id="lanes" aria-hidden="true"></svg><div id="dots"></div>
  <header><h1>${TWO ? MAP_2.title : 'The Quiet Reach'}</h1><p id="count"></p></header></section>
<nav id="tools"><button id="sound"></button><button id="atlasBtn">Atlas</button><button id="settleBtn" hidden>Settle three</button></nav>
<section id="reveal" hidden>
  <div id="film"><div id="under"></div><div id="vids"></div><div id="shade"></div></div>
  <div id="flash"></div>
  <div id="signal"><span></span></div>
  <div id="title"><p id="type"></p><div id="traits"></div></div>
  <div id="stamp" aria-live="polite"><b></b><span></span></div>
  <p id="hint">Drag to spin the world</p>
  <button id="skip">Skip</button>
  <form id="naming" hidden><p id="nth"></p><label for="nm">Name this world</label><div class="row"><input id="nm" maxlength="22" autocomplete="off" spellcheck="false"><button type="button" id="reroll">Another name</button></div><button id="keepName">Add to the atlas</button></form>
</section>
<section id="sheet" hidden></section>
<div id="card" hidden></div>`;

// ---- The star map
const LANES = TWO ? MAP_2.lanes : [['thessaly', 'sahel'], ['sahel', 'cinder'], ['sahel', 'cyan'], ['cyan', 'jove'], ['cinder', 'vesper'], ['cyan', 'io'], ['jove', 'eyeball'], ['io', 'boreas'], ['boreas', 'vesper'], ['eyeball', 'io'], ['eyeball', 'titan'], ['titan', 'selene'], ['selene', 'mare'], ['boreas', 'mare']];
const spot = (w) => { const [x, y] = innerHeight > innerWidth ? w.tall : w.map; return [x * innerWidth, y * innerHeight]; };
function drawMap() {
  const n = save.found.length; $('#count').textContent = n === 0 ? CAP + ' faint signals. Choose one and send a survey.' : n < ALL ? `${n} of ${ALL} surveyed` : `All ${WORD} surveyed`; $('#settleBtn').hidden = n < ALL; $('#atlasBtn').hidden = n === 0; document.body.classList.toggle('all', n === ALL); $('#sound').innerHTML = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.500 9.500z"/>${sound.on ? '<path d="M15.500 9a4 4 0 0 1 0 6M18 6.500a7.500 7.500 0 0 1 0 11"/>' : '<path d="M16 9.500l5 5M21 9.500l-5 5"/>'}</svg>`; $('#sound').setAttribute('aria-label', 'Sound'); $('#sound').title = sound.on ? 'Turn sound off' : 'Turn sound on'; $('#sound').setAttribute('aria-pressed', sound.on);
  $('#dots').innerHTML = WORLDS.map((w, i) => { const f = found(w.id), [x, y] = spot(w); return `<button class="dot ${f ? 'known ' + w.rarity : ''}" data-id="${w.id}" style="left:${x}px;top:${y}px;--d:${(i * 0.71 % 3).toFixed(2)}s">${f ? `<img src="${f.disc}" alt=""><b>${esc(f.name)}</b><small>${w.type}</small>` : `<i></i><span>${esc(w.teaser)}</span>`}</button>`; }).join('');
  $('#lanes').innerHTML = innerHeight > innerWidth ? '' : LANES.map(([a, b]) => { const [x, y] = spot(byId[a]), [u, v] = spot(byId[b]), l = Math.hypot(u - x, v - y), g = 26 / l; return `<line x1="${mix(x, u, g)}" y1="${mix(y, v, g)}" x2="${mix(u, x, g)}" y2="${mix(v, y, g)}"/>`; }).join('');
}
$('#dots').addEventListener('click', (e) => { const b = e.target.closest('.dot'); if (!b || mode !== 'map') return; sound.wake(); survey(byId[b.dataset.id]); });
addEventListener('resize', () => mode === 'map' && drawMap());

// ---- One reveal
// Runs a clip for a moment out of sight, then winds it back, so the browser has it moving before anyone sees it.
const LEAD = .3, prime = (v) => Promise.race([v.play().then(() => new Promise((r) => (v.requestVideoFrameCallback ? v.requestVideoFrameCallback(r) : setTimeout(r, 120)))).then(() => { v.pause(); return new Promise((r) => { v.addEventListener('seeked', r, { once: true }); v.currentTime = 0; }); }), new Promise((r) => setTimeout(r, 1500))]).catch(() => {});
// Starts a clip a beat before its cut, still unseen.
function roll(i) { const c = R.clips[i], T = R.P.T, end = i === R.clips.length - 1; if (c.failed || c.rolled) return; c.rolled = true; const need = LEAD + T.clip + (T.quick ? .6 : end ? T.land * .47 + .4 : .15); if (c.v.currentTime > .05) c.v.currentTime = 0; c.v.playbackRate = Math.min(1, (c.v.duration - .05) / need) || 1; c.v.play().catch(() => {}); }
function clipLoad(w) { return (w.clips ?? []).map((c, i) => { const v = document.createElement('video'); v.muted = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto'; const pic = new Image(); pic.src = `${CLIPS}${c.src}.jpg`; const o = { v, ok: false, c }; fetch(`${CLIPS}${c.src}.mp4`).then((r) => { if (!r.ok) throw 0; return r.blob(); }).then((b) => { o.url = URL.createObjectURL(b); v.src = o.url; v.load(); v.addEventListener('loadeddata', () => prime(v).then(() => { o.ok = true; }), { once: true }); }).catch(() => { v.poster = pic.src; o.ok = o.failed = true; }); return o; }); }
function plan(w) { const n = w.clips?.length ?? 0, T = REVEAL[n && w.rarity === 'common' ? 'single' : w.rarity], a = T.arrive, l = a + T.light; if (!n) return { a, l, T, end: l + T.trait * w.traits.length }; const last = l + T.clip * n; if (T.quick) return { a, l, T, last, drop: last, end: last + T.land }; const drop = last + T.breath; return { a, l, T, last, drop, end: drop + T.land }; }

function survey(w, again = false) {
  const [x, y] = spot(w); mode = 'reveal'; drag = { yaw: 0, lat: 0, vy: 0, vl: 0, on: false }; const P = plan(w), clips = clipLoad(w), planet = stage.setPlanet(w);
  R = { w, P, clips, planet, t: -1.5, x: x / innerWidth - .5, y: .5 - y / innerHeight, did: {}, again, snd: {}, wait: 0 };
  document.body.dataset.mode = 'reveal'; document.body.dataset.rarity = 'unknown'; $('#map').style.transformOrigin = `${x}px ${y}px`; $('#map').classList.add('leaving'); $('#reveal').hidden = false; $('#naming').hidden = true; $('#skip').hidden = false; $('#traits').innerHTML = ''; $('#title').className = ''; $('#stamp').className = ''; $('#type').textContent = w.type; $('#hint').className = ''; $('#film').className = ''; $('#vids').replaceChildren(...clips.map((c) => c.v)); $('#signal').className = 'on'; $('#signal').style.cssText = `left:${x}px;top:${y}px`; $('#skip').focus({ preventScroll: true });
  mapAmb?.stop(1.2); mapAmb = null; sound.any('survey', { gain: .5 }); [`amb-${w.amb}`, ...(P.T.music ? [P.T.music] : []), ...clips.map((c) => `clip-${c.c.snd ?? c.c.src}`)].forEach((n) => sound.ctx && sound.load(n));
}
const once = (k, f) => { if (!R.did[k]) { R.did[k] = 1; f(); } };
const traitRow = (i, big) => { const [n, d] = R.w.traits[i]; const e = document.createElement('div'); e.className = 'trait' + (big ? ' last' : ''); e.innerHTML = `<b>${esc(n)}</b><span>${esc(d)}</span>`; $('#traits').append(e); requestAnimationFrame(() => e.classList.add('in')); };
function stamp(i, big) { const [n, d] = R.w.traits[i], s = $('#stamp'); s.className = ''; $('b', s).textContent = n; $('span', s).textContent = d; void s.offsetWidth; s.className = 'in' + (big ? ' big' : ''); }
function showClip(i) { R.clips.forEach((c, k) => { c.v.classList.toggle('on', k === i); if (k < i) setTimeout(() => c.v.pause(), 420); }); const c = R.clips[i]; if (!c) return; roll(i); $('#under').style.backgroundImage = `url(${CLIPS}${c.c.src}.jpg)`; }

function tick(dt) {
  const { w, P, clips, planet } = R, T = P.T, n = clips.length, leg = w.rarity === 'legendary'; const before = R.t; let t = R.t + dt;
  if (R.snd.music?.dropAt && !R.did.drop && !test) { const e = P.drop - (R.snd.music.dropAt - sound.ctx.currentTime) - t; t += Math.abs(e) < .015 ? 0 : clamp(e, -dt * .5, dt * .5); } // the picture follows the music, so the drop always lands
  if (before < 0 && t >= 0 && !planet.ready) t = Math.min(-0.001, before + dt * .001); // the light holds until its world is drawn
  if (n && before < P.l && t >= P.l && !R.finished && !clips.every((c) => c.ok) && R.wait < 20) { R.wait += dt; t = P.l - .001; } // first light holds until the footage is down
  R.t = t; const sizeEnd = stage.portrait ? (leg ? .52 : w.globe.ring ? .6 : .76) : w.globe.ring ? .47 : .78;
  // Sound and one-time events
  once('sig', () => sound.any('signal', { gain: .5 }));
  if (t >= 0) once('arr', () => { $('#signal').className = ''; $('#map').hidden = true; if (n && !T.quick) sound.any('arrive', { gain: leg ? .8 : .6 }); else sound.any('arrive', { gain: .45, offset: 2.4 }); });
  if (t >= P.a) once('light', () => { $('#title').classList.add('type'); $('#hint').classList.add('on'); sound.play(`amb-${w.amb}`, { gain: 0.0001, loop: true, bus: 'amb' }).then((h) => { if (!h?.level) return; if (R?.w === w) { R.snd.amb = h; h.level(.55, 2.5); } else h.stop(.1); }); });
  if (T.music && t >= P.a && !R.finished) once('music', () => { R.musicPending = true; });
  if (R.musicPending && (R.wait >= 20 || clips.every((c) => c.ok))) { R.musicPending = false; if (!R.finished) sound.music(T.music, P.drop - t, leg ? .8 : .72).then((h) => { if (R?.w === w) R.snd.music = h; else h?.stop(.1); }); }
  if (!n) w.traits.forEach((_, i) => { if (!R.finished && t >= P.l + i * T.trait) once('tr' + i, () => { traitRow(i); sound.any('tick', { gain: .55 }); planet.pulse = 1; }); });
  else if (!R.finished) {
    for (let i = 0; i < n; i++) { const s = P.l + i * T.clip; if (t >= s - LEAD && clips.every((c) => c.ok)) once('roll' + i, () => roll(i)); if (t >= s) once('clip' + i, () => { $('#film').className = 'on cut'; $('#title').classList.remove('type'); $('#hint').className = ''; $('#stamp').className = ''; showClip(i); requestAnimationFrame(() => $('#film').classList.remove('cut')); R.snd.clip?.stop?.(.4); R.snd.amb?.level?.(.12, .6); sound.play(`clip-${clips[i].c.snd ?? clips[i].c.src}`, { gain: .6, fade: .25 }).then((h) => { if (R?.w === w) R.snd.clip = h; else h?.stop(.1); }); });
      if ((i < n - 1 || T.quick) && t >= s + T.stampAt) once('st' + i, () => { stamp(clips[i].c.trait); sound.any('stamp', { gain: .75 }); }); }
    if (!T.quick && t >= P.last) once('breath', () => { $('#film').classList.add('held'); clips[n - 1].v.pause(); R.snd.clip?.stop?.(.25); R.snd.amb?.level?.(0, .3); sound.any('breath', { gain: .5 }); });
    if (!T.quick && t >= P.drop - .2) once('reroll', () => { if (!clips[n - 1].failed) clips[n - 1].v.play().catch(() => {}); });
    if (!T.quick && t >= P.drop) once('drop', () => { if (R.snd.music?.dropAt) { R.dropErr = sound.ctx.currentTime - R.snd.music.dropAt; R.dropDt = dt; } document.body.dataset.rarity = w.rarity; $('#film').classList.remove('held'); $('#film').classList.add('lit'); stamp(clips[n - 1].c.trait, true); sound.any('sting', { gain: leg ? .95 : .75 }); if (!still) { $('#flash').className = ''; void $('#flash').offsetWidth; $('#flash').className = 'go'; } if (navigator.vibrate && leg) navigator.vibrate(60); });
    if (t >= P.drop + (T.quick ? 0 : T.land * .47)) once('orbit', () => { if (T.quick) R.snd.clip?.stop?.(.8); $('#film').className = ''; $('#stamp').className = ''; $('#title').classList.add('type', 'final'); $('#type').textContent = T.quick ? w.type : `${RARITY[w.rarity]} world`; R.snd.amb?.level?.(.35, 1.5); w.traits.forEach((_, i) => traitRow(i, !T.quick && i === w.traits.length - 1)); planet.pulse = 1; });
  }
  if (t >= P.end && !R.finished) finish();
  // Camera and star
  const done = R.finished || R.did.orbit, tt = Math.max(0, t), far = 420, near = stage.distance(sizeEnd), arr = clamp(tt / (P.a + T.light * .25)), e = 1 - Math.pow(1 - arr, n ? 2.6 : 3.2);
  let dist = Math.exp(mix(Math.log(far), Math.log(near), e)), az = -24 + tt * (n ? 1.1 : 3), lat = mix(3, w.globe.ring ? 17 : 9, ss(0, P.l, tt)), sunA; const sweep = ss(P.a - (n ? .5 : 1), P.l + (n ? .2 : .35), tt); sunA = mix(n ? 172 : 128, w.globe.view ?? 52, sweep);
  if (done) { const u = R.finished ? Math.max(0, t - (R.doneAt ?? t)) : 0, z = t - (P.drop ?? 0); dist = near * (R.did.orbit && !R.skipped ? mix(1.22, 1, ss(T.land * .47, T.land, z)) : 1); if (n) { sunA = leg ? 98 : w.id === 'cinder' ? 92 : w.lightAt ?? 74; az = -24 + (leg ? 26 : 6) + (R.spinT = (R.spinT ?? 0) + dt) * .6; lat = w.globe.ring ? 19 : 11; } void u; }
  if (R.did.clip0 && !done) dist = near;
  if (!drag.on) { drag.yaw += drag.vy * dt; drag.lat += drag.vl * dt; const f = Math.exp(-dt * 2.4); drag.vy *= f; drag.vl *= f; }
  drag.lat = clamp(drag.lat, -75 - lat, 75 - lat); planet.pulse *= Math.exp(-dt * .8); const A = (az + drag.yaw) * RAD, B = (lat + drag.lat) * RAD, c = stage.camera; c.position.set(Math.sin(A) * Math.cos(B) * dist, Math.sin(B) * dist, Math.cos(A) * Math.cos(B) * dist); c.lookAt(0, 0, 0);
  const sa = ((done && n ? az - (R.spinT ?? 0) * .6 : az) + sunA) * RAD, el = (n ? mix(4, 13, sweep) : 13) * RAD; stage.sun.set(Math.sin(sa) * Math.cos(el), Math.sin(el), Math.cos(sa) * Math.cos(el));
  // Where the world sits on the screen: from its dot, to the middle, then aside to make room for words
  const m = 1 - Math.pow(1 - clamp((t + 1.1) / (P.a * .7 + 1.1)), 3), side = ss(P.a, P.l, tt) * (done || !n || t < P.l ? 1 : 0), sx = stage.portrait ? 0 : (w.globe.ring ? .19 : .14) * side, sy = stage.portrait ? (leg ? .26 : .2) * side : 0; stage.offset.set(mix(R.x, sx, m), mix(R.y, sy, m));
  const pt = stage.point, vis = 1 - ss(.0, .5, e * 1.25); pt.visible = vis > .001; if (pt.visible) { pt.position.set(0, 0, 0); const flick = 1 + .12 * Math.sin(t * 9) * (t < 0 ? 1 : .3); pt.scale.setScalar(dist * mix(.012, .06, ss(-1.5, .2, t)) * flick * (t < -1.4 ? .6 : 1)); pt.material.opacity = vis; pt.material.color.setScalar(mix(1.2, 3, ss(-1.5, 0, t))); }
  planet.root.visible = t >= 0 && planet.ready; if (!stage.portrait) { c.updateMatrixWorld(); const top = innerHeight < 520 ? 2 : .4; for (const m of planet.moons) { m.getWorldPosition(V).project(c); const X = V.x + stage.offset.x * 2, hide = tt > P.a && V.z < 1 ? (1 - ss(-.28, -.12, X)) * (1 - ss(top, top + .15, V.y)) : 0; m.scale.setScalar(Math.max(.0001, m.userData.r * (1 - hide))); } } // no moon hangs behind the words
  // The rising star, the brighter flash on a trait and the dimmer sky were left out of the first map by mistake, and it was scored without them. They run on the second map only.
  if (TWO) { stage.sunSize = ss(P.a * .55, P.a, tt) * (n ? 1 : .8); stage.exposure = mix(.9, 1, sweep) + planet.pulse * (n ? .35 : .12); stage.sky.dim(mix(.5, 1, ss(0, 1, tt)) * (done ? .8 : 1)); }
  return R.did.clip0 && !done && t > P.l + .7; // nothing to draw behind a clip
}

function finish(skipped = false) {
  const { w, P, clips } = R; if (R.finished) return; R.finished = true; R.doneAt = R.t; R.skipped = skipped; if (skipped) { R.t = Math.max(R.t, P.end); R.snd.clip?.stop?.(.3); if (R.snd.music) R.snd.music.stop(1.2); R.musicPending = false; }
  document.body.dataset.rarity = w.rarity; $('#map').hidden = true; $('#signal').className = ''; $('#film').className = ''; $('#stamp').className = ''; $('#hint').className = 'on'; $('#type').textContent = w.rarity !== 'common' ? `${RARITY[w.rarity]} world` : w.type; $('#title').className = 'type final'; if ($('#traits').children.length < w.traits.length) { $('#traits').innerHTML = ''; w.traits.forEach((_, i) => traitRow(i, w.rarity !== 'common' && i === w.traits.length - 1)); }
  if (!R.snd.amb) once('light', () => sound.play(`amb-${w.amb}`, { gain: .0001, loop: true, bus: 'amb' }).then((h) => { if (!h?.level) return; if (R?.w === w) { R.snd.amb = h; h.level(.4, 1.5); } else h.stop(.1); })); else R.snd.amb.level?.(.4, 1);
  $('#skip').hidden = true; clips.forEach((c) => c.v.pause()); $('#naming').hidden = false; const f = found(w.id); $('#nth').textContent = f ? `${w.type}` : `Survey ${save.found.length + 1} of ${ALL}${w.rarity !== 'common' ? '. ' + w.type : ''}`; $('#nm').value = f?.name ?? w.name; $('#keepName').textContent = f ? 'Keep in the atlas' : 'Add to the atlas'; $('#keepName').focus({ preventScroll: true });
}
let nameN = 0; const newName = () => { const [a, b] = NAME_PARTS, r = R.w.globe.seed * 7 + ++nameN * 13; return a[r % a.length] + b[(r * 5 + nameN) % b.length]; };
$('#skip').onclick = () => R && finish(true);
$('#reroll').onclick = () => { $('#nm').value = newName(); sound.any('tick', { gain: .3 }); };
$('#naming').onsubmit = (e) => { e.preventDefault(); if (!R?.finished || R.leaving) return; R.leaving = true; settleName(); };

// The postcard: the world as it hangs there now, its name and its traits.
function portrait() { const o = stage.offset.clone(), p = stage.camera.position.clone(), near = stage.distance(1), wd = R.w; stage.offset.set(0, 0); const oldScale = stage.camera.position.length(); stage.camera.position.multiplyScalar(stage.distance(wd.globe.ring ? .56 : .82) / oldScale); stage.point.visible = false; R.planet.root.visible = true; const S = Math.min(innerWidth, innerHeight), src = stage.renderer.domElement; stage.render(0); const grab = (w, h, k) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const px = src.width / innerWidth, s = S * px * k, sw = s * w / h; c.getContext('2d').drawImage(src, src.width / 2 - sw / 2, src.height / 2 - s / 2, sw, s, 0, 0, w, h); return c; }; const card = grab(480, 480, 1); stage.camera.position.copy(p).multiplyScalar(stage.distance(.94) / oldScale); if (R.planet.ring) R.planet.ring.visible = false; R.planet.moons.forEach((m) => { m.visible = false; }); stage.render(0); const disc = grab(112, 112, 1); if (R.planet.ring) R.planet.ring.visible = true; R.planet.moons.forEach((m) => { m.visible = true; }); const x = disc.getContext('2d'); x.globalCompositeOperation = 'destination-in'; const g = x.createRadialGradient(56, 56, 48, 56, 56, 56); g.addColorStop(0, '#000'); g.addColorStop(1, 'transparent'); x.fillStyle = g; x.fillRect(0, 0, 112, 112); stage.camera.position.copy(p); stage.offset.copy(o); void near; return { pic: card.toDataURL('image/jpeg', .84), disc: disc.toDataURL('image/png') }; }
const cardHTML = (f, extra = '') => { const w = byId[f.id]; return `<article class="post ${w.rarity}"><div class="pic"><img src="${f.pic}" alt="${esc(f.name)} from orbit">${(w.clips ?? []).length ? `<div class="strip">${w.clips.map((c) => `<img src="${CLIPS}${c.src}.jpg" alt="" loading="lazy">`).join('')}</div>` : ''}</div><div class="txt"><h3>${esc(f.name)}</h3><p class="ty">${w.rarity === 'common' ? '' : RARITY[w.rarity] + '. '}${w.type}</p><dl>${w.traits.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl>${extra}</div></article>`; };
function settleName() {
  const w = R.w, name = $('#nm').value.trim() || w.name, pics = portrait(); let f = found(w.id); if (f) Object.assign(f, { name, ...pics }); else save.found.push(f = { id: w.id, name, ...pics }); keep(); document.activeElement?.blur?.();
  sound.any('name', { gain: .6 }); const c = $('#card'); c.innerHTML = cardHTML(f); c.hidden = false; c.className = ''; void c.offsetWidth; c.className = 'in'; $('#naming').hidden = true; $('#title').className = ''; $('#hint').className = ''; later(1900, () => { c.className = 'in out'; toMap(); later(700, () => { c.hidden = true; }); });
}
const timers = []; const later = (ms, f) => timers.push({ ms, f });
function toMap() { sound.hush(1.4); R?.clips.forEach((c) => { c.v.pause(); c.v.removeAttribute('src'); c.v.load(); if (c.url) URL.revokeObjectURL(c.url); }); $('#vids').replaceChildren(); stage.setPlanet(null); stage.point.visible = false; R = null; mode = 'map'; document.body.dataset.mode = 'map'; document.body.dataset.rarity = ''; $('#reveal').hidden = true; $('#map').hidden = false; $('#map').className = 'entering'; drawMap(); requestAnimationFrame(() => requestAnimationFrame(() => { $('#map').className = ''; })); ambient(); if (save.found.length === ALL && !save.settled.length) later(1100, () => mode === 'map' && settle()); }
function ambient() { if (sound.ctx && !mapAmb) { mapAmb = { stop: () => { mapAmb = null; } }; sound.play('map', { gain: .32, loop: true, fade: 3 }).then((h) => { if (mode === 'reveal') h?.stop(.5); else mapAmb = h; }); } }

// ---- Atlas and settling
const sheet = (html) => { mode = 'sheet'; const s = $('#sheet'); s.innerHTML = html; s.hidden = false; s.scrollTop = 0; document.body.dataset.mode = 'sheet'; s.querySelector('button')?.focus({ preventScroll: true }); };
const closeSheet = () => { $('#sheet').hidden = true; mode = 'map'; document.body.dataset.mode = 'map'; drawMap(); };
function atlas() { const n = save.found.length; sheet(`<header><h2>Atlas</h2><button data-act="close">Back to the map</button></header><p class="lead">${n === ALL ? `Every world in ${TWO ? MAP_2.title.replace('The', 'the') : 'the Quiet Reach'}, in the order you found them.` : `${n} found, in order. ${ALL - n} still dark.`}</p><div class="grid">${save.found.map((f) => cardHTML(f, `<button data-act="again" data-id="${f.id}">Watch the reveal again</button>`)).join('')}</div><footer><button data-act="forget" class="quiet">Start over with an empty map</button></footer>`); }
let picks = []; function settle() { picks = [...save.settled]; const draw = () => { const ok = picks.length === 3; sheet(`<header><h2>Choose three worlds to settle</h2><button data-act="close">Back to the map</button></header><p class="lead">You have three colony ships. The other ${{ 7: 'four', 12: 'nine' }[ALL]} stay as you found them.</p><div class="grid pick">${save.found.map((f) => { const on = picks.includes(f.id); return `<label class="choice ${on ? 'on' : ''}"><input type="checkbox" data-id="${f.id}" ${on ? 'checked' : ''} ${!on && ok ? 'disabled' : ''}>${cardHTML(f)}</label>`; }).join('')}</div><div class="bar"><span>${picks.length} of 3 chosen</span><button data-act="land" ${ok ? '' : 'disabled'}>Send the ships</button></div>`); }; draw(); settle.draw = draw; }
$('#sheet').addEventListener('change', (e) => { const id = e.target.dataset.id; if (!id) return; const top = $('#sheet').scrollTop; picks = e.target.checked ? [...picks, id].slice(0, 3) : picks.filter((x) => x !== id); sound.any('tick', { gain: .4 }); settle.draw(); $('#sheet').scrollTop = top; $(`#sheet input[data-id="${id}"]`)?.focus({ preventScroll: true }); });
$('#sheet').addEventListener('click', (e) => { const b = e.target.closest('[data-act]'); if (!b) return; const a = b.dataset.act; sound.wake(); if (a === 'close') closeSheet(); if (a === 'again') { closeSheet(); survey(byId[b.dataset.id], true); } if (a === 'forget') { if (b.dataset.sure) { save = { found: [], settled: [] }; keep(); closeSheet(); } else { b.dataset.sure = 1; b.textContent = 'This clears your atlas. Press again to start over'; } } if (a === 'land') { save.settled = [...picks]; keep(); sound.any('sting', { gain: .6 }); const f = picks.map(found); sheet(`<header><h2>${f.map((x) => esc(x.name)).join(', ').replace(/, ([^,]*)$/, ' and $1')}</h2><button data-act="close">Back to the map</button></header><p class="lead">Your empire starts here.</p><div class="grid three">${f.map((x) => cardHTML(x)).join('')}</div><footer><button data-act="rechoose" class="quiet">Choose again</button></footer>`); } if (a === 'rechoose') settle(); });
$('#atlasBtn').onclick = () => { sound.wake(); atlas(); }; $('#settleBtn').onclick = () => { sound.wake(); settle(); }; $('#sound').onclick = () => { sound.wake(); sound.toggle(); drawMap(); ambient(); };

// ---- Hands
const cv = $('#cv'); let last = null; const zone = $('#reveal');
zone.addEventListener('pointerdown', (e) => { if (e.target.closest('button,input,form')) return; drag.on = true; drag.vy = drag.vl = 0; last = [e.clientX, e.clientY, performance.now()]; zone.setPointerCapture(e.pointerId); });
zone.addEventListener('pointermove', (e) => { if (!drag.on) return; const k = 150 / Math.min(innerWidth, innerHeight), dx = e.clientX - last[0], dy = e.clientY - last[1], now = performance.now(), s = Math.max(.008, (now - last[2]) / 1000); drag.yaw -= dx * k; drag.lat += dy * k; drag.vy = mix(drag.vy, -dx * k / s, .4); drag.vl = mix(drag.vl, dy * k / s, .4); last = [e.clientX, e.clientY, now]; if (Math.abs(dx) + Math.abs(dy) > 2) $('#hint').classList.add('used'); });
for (const n of ['pointerup', 'pointercancel']) zone.addEventListener(n, () => { drag.on = false; if (last && performance.now() - last[2] > 80) drag.vy = drag.vl = 0; });
addEventListener('keydown', (e) => { if (e.key === 'Escape') { if (mode === 'reveal' && !R.finished) finish(true); else if (mode === 'sheet') closeSheet(); } if (mode === 'reveal' && e.target.tagName !== 'INPUT') { if (e.key === 'ArrowLeft') drag.vy = 60; if (e.key === 'ArrowRight') drag.vy = -60; } });

// ---- The clock. The reveal runs on real time so it stays with the music; a hidden tab stops both.
function frame(dt) {
  for (const x of [...timers]) { x.ms -= dt * 1000; if (x.ms <= 0) { timers.splice(timers.indexOf(x), 1); x.f(); } }
  let film = false; if (mode === 'reveal') film = tick(dt); else { tMap += dt; const a = tMap * .006, c = stage.camera; c.position.set(Math.sin(a) * 5, .6, Math.cos(a) * 5); c.lookAt(0, 0, 0); stage.offset.set(0, 0); stage.sunSize = 0; stage.sky.dim(2.4, .6); stage.exposure = 1; }
  if (mode === 'sheet' && stage.t > .5 && !stage.baker.busy) return; if (film && !stage.baker.busy) return; stage.render(dt);
}
// If a world's pictures will not load, or the graphics card gives up, say so and offer a way back. Never leave a dead screen.
const trouble = (text, label, act) => { document.querySelector('#trouble')?.remove(); const d = document.createElement('div'); d.id = 'trouble'; d.setAttribute('role', 'alert'); d.innerHTML = `<p>${text}</p><button>${label}</button>`; d.querySelector('button').onclick = () => { d.remove(); act(); }; document.body.append(d); };
stage.baker.onfail = (p) => { if (R?.planet === p) { toMap(); trouble('The signal was lost on the way. Check your connection and try that world again.', 'Back to the map', () => {}); } };
stage.renderer.domElement.addEventListener('webglcontextlost', () => trouble('Your graphics card stopped drawing this page. Your atlas is safe.', 'Start again, lighter', () => { const u = new URL(location); u.searchParams.set('q', 'low'); location.href = u; }));
let prev = performance.now(), slow = 0, hid = false;
function loop() { const now = performance.now(), dt = Math.min((now - prev) / 1000, R && !hid ? 1 : .1); hid = false; prev = now; if (!document.hidden) { stage.skipped = false; frame(dt); fps = mix(fps, 1 / Math.max(dt, .001), .05); // a slow machine gets a smaller picture, never a slideshow
    if (!stage.baker.busy && mode === 'reveal' && !q.has('q')) { slow = dt > .034 || stage.skipped ? slow + dt : Math.max(0, slow - dt * .5); if (slow > 1.2 && stage.scale > .5) { stage.scale = Math.max(.5, stage.scale * .8); stage.resize(); slow = 0; } } } if (dbg) dbg.textContent = `${fps.toFixed(0)} fps  scale ${stage.scale.toFixed(2)}`; requestAnimationFrame(loop); }
const dbg = q.has('debug') ? Object.assign(document.body.appendChild(document.createElement('pre')), { id: 'dbg' }) : null;
document.addEventListener('visibilitychange', () => { hid = true; prev = performance.now(); if (document.hidden) { sound.ctx?.suspend(); R?.clips.forEach((c) => { c.was = !c.v.paused; c.v.pause(); }); } else { sound.ctx?.resume(); R?.clips.forEach((c) => c.was && c.v.play().catch(() => {})); } });

if (q.has('done')) { const n = +q.get('done'), px = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="9" height="9"><circle cx="4.5" cy="4.5" r="4" fill="#889"/></svg>'); save = { found: WORLDS.slice(0, n).map((w) => ({ id: w.id, name: w.name, pic: px, disc: px })), settled: [] }; }
document.body.dataset.mode = 'map'; drawMap(); window.__planets = { ready: true, state: () => ({ mode, t: R?.t, plan: R?.P && { ...R.P, T: undefined, T_clip: R.P.T.clip, T_stamp: R.P.T.stampAt }, world: R?.w.id, finished: !!R?.finished, planetReady: !!R?.planet.ready, clips: R?.clips.map((c) => ({ ok: c.ok, failed: !!c.failed, at: c.v.currentTime, frames: c.v.getVideoPlaybackQuality?.().totalVideoFrames, dropped: c.v.getVideoPlaybackQuality?.().droppedVideoFrames })), did: R && Object.keys(R.did), dropErr: R?.dropErr, dropDt: R?.dropDt, waited: R?.wait, found: save.found.map((f) => [f.id, f.name]), settled: save.settled, fps, scale: stage.scale, audio: sound.ctx?.state }), advance: (ms, step = 33) => { for (let k = 0; k < ms; k += step) frame(step / 1000); }, survey: (id) => { sound.wake(); survey(byId[id]); }, stage, sound };
if (q.get('world')) { sound.wake(); survey(byId[q.get('world')]); } if (!test) loop(); else frame(.016);
