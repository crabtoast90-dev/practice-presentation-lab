// The planet reveal of the open galaxy, frozen for the reveal look test on 2026-12-31 (from src/galaxy4/reveal.js, which stays as it is). The sequence "today" and everything a common world gets run through the old lines below, untouched.
// New: a rare or legendary world in one of the three new sequences leaves them at 7.2 s (P.turn), the moment at which a common world's card comes, and goes on in acts.js. Up to there nothing but the element differs from a common world, and the check compares the two (scripts/reveal-look-check.mjs).
import { Vector3 } from 'three';
import { CLIPS } from '../planets/clip-home.js';
import { TIMES } from './data.js';
import { ACTS } from './acts.js';
import { Film } from './film.js';
const RARITY = { common: 'Common', rare: 'Rare', legendary: 'Legendary' }, KINDS = { heat: 1, cold: 1, water: 1, light: 1, shadow: 1 };

// Only these clips have a sound of their own. During the others the world's ambience carries on.
const OWN = new Set(['vesper-1', 'vesper-2', 'vesper-3', 'boreas-1', 'boreas-2', 'cinder-1', 'cinder-2']);
const $ = (s, r = document) => r.querySelector(s), clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ss = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); }, mix = (a, b, t) => a + (b - a) * t, RAD = Math.PI / 180, V = new Vector3(), LEAD = .3;
export const HTML = `<section id="reveal" hidden>
  <div id="film"><div id="under"></div><div id="vids"></div><div id="shade"></div><canvas id="fx" hidden></canvas></div>
  <div id="spots"><i></i><i></i><i></i></div>
  <div id="got"></div>
  <div id="words"></div>
  <div id="rank"></div>
  <div id="flash"></div>
  <div id="signal"><span></span></div>
  <div id="title"><p id="type"></p></div>
  <div id="stamp" aria-live="polite"><i class="rib"></i><b></b><div class="pow"></div><em></em></div>
  <p id="hint">Drag to spin the world</p>
  <p id="onward">Click to go on</p>
  <button id="skip">Skip</button>
  <article id="plate" hidden><header></header><div class="mid"></div><div id="after" hidden></div></article>
</section>`;
// How loud each ambience is. The one of the barren worlds (Ashlar, Hollowell, Dusken, Umbriel) is an even hiss without any movement, which is heard as static, and the wind of the ice worlds hisses as much; at this level their hiss is where that of the other ambiences is (Brian and Kelly, 2026-12-29).
export const HUSH = { barren: .3, ice: .4 }; export const ambLevel = (w, v) => v * (HUSH[w.amb] ?? 1);
// Only one world in five hums under its reveal, always the same ones. The others leave the room to the music and the hits.
export const hums = (id) => { let h = 7; for (const c of id) h = (h * 31 + c.charCodeAt(0)) % 9973; return h % 5 === 0; };
// A phone held upright shows only the middle of a clip, so it gets copies of just that part: as sharp, and a quarter of the size (Brian, 2026-12-25: "the reveal clips are taking a long time to load").
const clipUrl = (src) => `${innerWidth / innerHeight < .6 ? CLIPS.replace(/clips\/$/, 'tall/') : CLIPS}${src}.mp4`;
export const clipFiles = (w) => (w.clips ?? []).map((c) => clipUrl(c.src));
// Every clip is asked for once, however many want it, and once more if it does not come. The last few are kept.
const blobs = new Map(); export function clipBlob(u) { const had = blobs.get(u); if (had) return had; const go = () => fetch(u).then((r) => { if (!r.ok) throw 0; return r.blob(); }), p = go().catch(() => new Promise((r) => setTimeout(r, 700)).then(go)); blobs.set(u, p); p.catch(() => blobs.delete(u)); if (blobs.size > 14) blobs.delete(blobs.keys().next().value); return p; }
// Every reveal has the same opening, the same pace and the same kind of music, whatever the world is worth, so that each landing leaves the question whether another one follows. All of it lies on the bars of the music (tools/galaxy4/music.py): the first clip after two bars, a landing after four, one held bar, and then either the next clip or the ending that says how rare the world is.
// A common world (Brian, 2026-12-25: no dark screen, no flash, no staying on the art) opens like any other, but its film only passes by for a bar and then its card is there (quick).
export const BAR = 2.4;
export function plan(w, seq = 'today') { const X = TIMES[seq]; if (X && w.rarity !== 'common') { const third = w.rarity === 'legendary', told = third ? X.hit3 + X.stay : X.hit2 + X.rare; return { act: true, third, a: 2.1, l: 2 * BAR, light: 2.7, breath: .5, hits: [1e9], cuts: [2 * BAR], turn: 3 * BAR, ...X, told, end: told + 3 }; } const n = w.clips.length, hits = w.clips.map((_, i) => BAR * (4 + 3 * i)), cuts = hits.map((h) => h - 2 * BAR), drop = hits[n - 1]; if (w.rarity === 'common') return { quick: true, a: 2.1, l: cuts[0], light: 2.7, breath: .5, hits, cuts, drop: cuts[0] + BAR, told: cuts[0] + BAR, end: cuts[0] + BAR }; return { a: 2.1, l: cuts[0], light: 2.7, breath: .5, hits, cuts, drop, told: drop + BAR, end: drop + BAR + 3 }; }
// One piece for each element, one for each pair, one for the world that has them all.
// The new sequences open every world with the piece of one element alone. Today a world of two elements has a piece of its own from the first note, and no common world has two: whoever knows the pieces knows at once that it is not common.
export const tuneOf = (w, seq = 'today') => (seq !== 'today' ? w.kinds[0] : w.kinds.length > 2 ? 'heart' : Object.keys(KINDS).filter((k) => w.kinds.includes(k)).join('-'));
// The colour a world has from space, from its small picture: the bright part of it, made deep enough to read white words on.
const hues = {}; const hue = (id) => (hues[id] ??= new Promise((done) => { const im = new Image(); im.onerror = () => done('#3a3d4d'); im.onload = () => { const c = document.createElement('canvas'), n = c.width = c.height = 24, x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0, n, n); const d = x.getImageData(0, 0, n, n).data; let a = 0, b = 0, g = 0, s = 0; for (let i = 0; i < d.length; i += 4) { const hi = Math.max(d[i], d[i + 1], d[i + 2]), lo = Math.min(d[i], d[i + 1], d[i + 2]), q = d[i + 3] / 255 * hi * (.15 + (hi - lo) / (hi + 1)); a += d[i] * q; g += d[i + 1] * q; b += d[i + 2] * q; s += q; } if (!s) return done('#3a3d4d'); const m = 150 / Math.max(a, g, b); done(`rgb(${[a, g, b].map((v) => Math.round(v * m))})`); }; im.src = `./space/discs/${id}.webp`; }));
export const partsOf = (w, seq = 'today') => (seq !== 'today' && w.rarity !== 'common' ? [`g4/${tuneOf(w, seq)}-a`, ...['b', w.rarity === 'legendary' ? 'l' : 'r'].map((p) => `../../reveal-look/sound/${seq}-${tuneOf(w, seq)}-${p}`)] : [...'abcd'.slice(0, w.clips.length), `e${w.clips.length}`].map((p) => `g4/${tuneOf(w, seq)}-${p}`));

// onEnd(w): the reveal is over and #after should be filled. Everything else is driven by tick(dt).
export function makeReveal({ stage, sound, test, onEnd, onLeave }) {
  const film = new Film($('#fx'));
  let seq = 'today', R = null, drag, hidden = false; const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Runs a clip for a moment out of sight, then winds it back, so the browser has it moving before anyone sees it.
  const prime = (v) => Promise.race([v.play().then(() => new Promise((r) => (v.requestVideoFrameCallback ? v.requestVideoFrameCallback(r) : setTimeout(r, 120)))).then(() => { v.pause(); return new Promise((r) => { v.addEventListener('seeked', r, { once: true }); v.currentTime = 0; }); }), new Promise((r) => setTimeout(r, 1500))]).catch(() => {});
  const roll = (i) => { const c = R.clips[i]; if (c.failed || c.rolled) return; c.rolled = true; c.from = R.t; c.rate = .8; if (test) return; const need = LEAD + 3 * BAR - R.P.breath; if (c.v.currentTime > .05) c.v.currentTime = 0; c.v.playbackRate = clamp((c.v.duration - .05) / need, .8, 1) || 1; c.v.play().catch(() => {}); };
  const clipLoad = (w) => (w.clips ?? []).map((c) => { const v = document.createElement('video'); v.muted = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto'; const pic = new Image(); pic.crossOrigin = 'anonymous'; pic.src = `${CLIPS}${c.src}.jpg`; const o = { v, pic, ok: false, c }; v.poster = pic.src; clipBlob(clipUrl(c.src)).then((b) => { if (o.gone) return; o.url = URL.createObjectURL(b); v.src = o.url; v.load(); v.addEventListener('loadeddata', () => prime(v).then(() => { o.ok = true; }), { once: true }); }).catch(() => { o.ok = o.failed = true; }); return o; });

  function play(w, x, y) {
    hidden = false; drag = { yaw: 0, lat: 0, vy: 0, vl: 0, on: false }; const P = plan(w, seq), clips = clipLoad(w), planet = stage.setPlanet({ ...w, softRing: true });
    R = { w, P, clips, planet, t: -1.5, x: x / innerWidth - .5, y: .5 - y / innerHeight, did: {}, snd: {}, wait: 0, hum: hums(w.id), parts: partsOf(w, seq), heard: 0, seq, log: [] }; if (P.act) R.act = ACTS[seq]({ R, P, w, film, stage, sound, still, test, $, stamp, roll2, tone, loopMake, clamp, mix, ss }); film.drop?.(); $('#fx').hidden = true; for (const k of ['#got', '#words', '#rank']) { $(k).className = ''; $(k).replaceChildren(); } $('#spots').className = ''; document.body.classList.remove('act'); document.documentElement.dataset.treat = '';
    document.body.dataset.rarity = 'unknown'; $('#reveal').hidden = false; $('#after').hidden = true; $('#plate').hidden = true; $('#skip').hidden = false; $('#title').className = ''; $('#stamp').className = ''; $('#type').textContent = w.type; $('#onward').className = ''; $('#onward').textContent = ''; $('#skip').textContent = 'Skip'; $('#hint').className = ''; $('#film').className = ''; $('#flash').className = ''; $('#vids').replaceChildren(...clips.map((c) => c.v)); $('#signal').className = 'on'; $('#signal').style.cssText = `left:${x}px;top:${y}px`; $('#skip').focus({ preventScroll: true });
    tone('survey', { gain: .5 }); [`amb-${w.amb}`, ...clips.map((c) => c.c.snd ?? c.c.src).filter((k) => OWN.has(k)).map((k) => `clip-${k}`)].forEach((n) => sound.ctx && sound.load(n)); if (sound.ctx) { const me = R; Promise.all(R.parts.map((n) => sound.load(n)).slice(0, seq === 'today' ? 9 : 1)).then(() => { me.heard = 1; }); } else R.heard = 1;
  }
  // The whole piece is laid out at once: the opening, one part for each further landing, and the ending that fits how many there were.
  function score() { const P = R.P; R.parts.forEach((p, i) => { const last = i === R.parts.length - 1; R.log.push([P.act ? [0, P.turn, P.hit2][i] : last ? P.told : i ? P.cuts[i] : 0, p]); }); if (!sound.ctx || !R.heard || test) return; const z = R.zero = sound.ctx.currentTime + .06, me = R; R.snd.music = []; R.parts.forEach((p, i) => { const last = i === R.parts.length - 1, at = P.act ? [0, P.turn, P.hit2][i] : last ? R.P.told : i ? R.P.cuts[i] : 0; sound.play(p, { gain: .9, at: z + at - sound.ctx.currentTime }).then((h) => { if (!h) return; if (R === me && !me.hushed) { me.snd.music.push(h); h.first = !i; } else h.stop(.1); }); }); }
  // Any single sound: written down with its moment, for the check, and played.
  const tone = (n, o = {}) => { R.log.push([R.t + (o.at ?? 0), n]); return o.exact ? sound.play(n, o) : sound.any(n, o); };
  // A film of the new sequences, started without the two of them being laid over each other. rate: slower than it was made, so that it lasts.
  const roll2 = (i, rate = .8) => { const c = R.clips[i]; if (!c || c.failed || c.rolled) return; c.rolled = true; c.from = R.t; c.rate = rate; if (test) return; if (c.v.currentTime > .05) c.v.currentTime = 0; c.v.playbackRate = rate; c.v.play().catch(() => {}); };
  const quiet = (d) => { R.hushed = true; R.snd.music?.forEach((h) => h.stop(d)); };
  const flash = (c) => { if (still) return; const f = $('#flash'); f.className = ''; void f.offsetWidth; f.className = c; };
  const once = (k, f) => { if (!R.did[k]) { R.did[k] = 1; f(); } };
  // Every reveal ends on the world's card (Brian's drawing, 2026-12-25): how rare it is, its name and what it is good for on top, its home, a box for each trait, and what to do about it (#after, filled by main.js). The top takes the colour of the world itself.
  // The second word of a trait is a line of story about it. Reveals no longer show it (Brian, 2026-12-28); the lines stay in worlds.js, unused here.
  const plate = (w) => {
    const p = $('#plate'); p.className = w.cls; p.style.setProperty('--w', '#3a3d4d'); hue(w.id).then((c) => { if (R?.w === w) p.style.setProperty('--w', c); }); p.innerHTML = w.card; p.hidden = false; $('#after').hidden = true;
  };
  // A trait lands, without a large sign over the picture (Brian): a ribbon saying how rare it is, its name, its number counting up, how that measures against a common trait, and what it does.
  const stamp = (i, big) => {
    const S = R.w.stamps[i], s = $('#stamp'), rare = S.r, me = R; s.className = ''; s.dataset.r = rare; s.style.setProperty('--k', S.k); s.innerHTML = S.html; s.querySelectorAll('u[data-to]').forEach((u) => { if (u.dataset.to) u.textContent = 0; });
    void s.offsetWidth; s.className = 'in' + (big ? ' big' : '') + (rare !== 'common' ? ' star' : ''); if (innerWidth < innerHeight) { const h = innerHeight, put = (f) => s.querySelectorAll('u[data-to]').forEach((u) => { if (u.dataset.to) u.textContent = f(u); }); put((u) => u.dataset.to); /* measured with the numbers it will count up to: they can take a line more */ s.style.top = (R.act && big ? Math.min(h * .6, h * (R.P.third ? .865 : .79) - s.offsetHeight) : Math.min(h * (big ? .47 : .57), h * (big && R.w.rarity !== 'common' ? .79 : 1) - (big ? 12 : 84) - s.offsetHeight)) + 'px'; put(() => 0); } else s.style.top = ''; /* on a phone a long trait starts higher, so its last line stays clear of the button */ const U = [...s.querySelectorAll('u')].filter((u) => u.dataset.to), t0 = performance.now(), show = (k) => U.forEach((u) => { const v = +u.dataset.to; u.textContent = v >= 10 || Number.isInteger(v) ? Math.round(v * k) : (v * k).toFixed(1); });
    if (still || test) show(1); else (function step() { if (R !== me) return; const k = clamp((performance.now() - t0 - 180) / 620); show(1 - (1 - k) ** 3); if (k < 1) requestAnimationFrame(step); })();
  };
  // The last clip of every reveal goes round and round: behind the words of the last trait, and behind the card until that is closed (Brian, 2026-12-26 for the common worlds, 2026-12-29 for all). Two copies take turns, so the end melts into the beginning.
  const loopMake = () => { const c = R.clips.at(-1); if (R.loop || !c?.ok || c.failed) return; const b = c.v.cloneNode(); b.muted = true; b.playsInline = true; b.className = ''; b.src = c.url; $('#vids').append(b); R.loop = { v: [c.v, b], i: 0, t: 0 }; c.v.classList.add('on'); if (c.v.ended) c.v.currentTime = 0; if (!hidden) c.v.play().catch(() => {}); };
  const loopOn = () => { loopMake(); if (!R.loop || R.loop.card) return; R.loop.card = true; R.loop.v.forEach((v) => { v.playbackRate = 1; }); $('#film').className = 'on loop'; $('#film').style.setProperty('--cut', `${stage.portrait ? innerHeight - $('#plate').offsetTop - 26 : 0}px`); $('#hint').className = ''; };
  const loopStep = (dt) => { const L = R.loop, a = L.v[L.i], me = R; L.t += dt; if (!(a.ended || a.currentTime > a.duration - .7) || L.wait > performance.now()) return; L.wait = performance.now() + 1500; const j = L.i = 1 - L.i, b = L.v[j]; b.play().catch(() => {}); if (!j) b.style.transition = 'none'; b.classList.add('on'); if (!j) a.classList.remove('on'); setTimeout(() => { if (R !== me) return; a.classList.remove('on'); a.pause(); a.currentTime = 0; b.style.transition = ''; }, 700); };
  const showClip = (i) => { const me = R; R.clips.forEach((c, k) => { if (k === i) c.v.classList.add('on'); else if (k > i) c.v.classList.remove('on'); else setTimeout(() => { if (me === R) { c.v.classList.remove('on'); c.v.pause(); } }, 650); }); /* the next one comes in over the last, without a dip or a flash */ const c = R.clips[i]; if (!c) return; roll(i); $('#under').style.backgroundImage = `url(${CLIPS}${c.c.src}.jpg)`; };
  const amb = (v, d) => R.hum && sound.play(`amb-${R.w.amb}`, { gain: .0001, loop: true, bus: 'amb' }).then(((me) => (h) => { if (!h?.level) return; if (R === me) { R.snd.amb = h; h.level(hidden ? 0 : ambLevel(R.w, v), d); } else h.stop(.1); })(R));

  // Returns true while a clip fills the screen, when there is nothing to draw behind it.
  function tick(dt) {
    const { w, P, clips, planet } = R, n = P.act ? 1 : clips.length, me = R, before = R.t; let t = R.t + dt;
    if (R.zero != null && !R.did.told && !R.finished && !test) { const e = sound.ctx.currentTime - R.zero - t; t += Math.abs(e) < .015 ? 0 : clamp(e, -dt * .5, dt * .5); } // the picture follows the music, so every landing is on its beat
    if (before < -1.2 && t >= -1.2 && !R.finished && (!planet.ready || (R.wait < 20 && !(R.heard && (R.seq === 'today' ? clips.every((c) => c.ok) : clips[0].ok)) && !(R.wait > 5 && clips[0].ok)))) { R.wait += dt; t = Math.min(-1.201, before + dt * .001); } // the map stays, with a ring round the light, until the world is drawn and its film and music are here; after that nothing waits, and nobody looks at a black screen
    if (t >= -1.2) once('leave', () => onLeave?.());
    // The last trait stays, over the last picture of its clip, until somebody presses.
    const stay = P.told + .02; if (!R.finished && !R.go && !P.quick && t >= stay) { t = stay; once('stay', () => { $('#onward').className = 'on'; $('#skip').textContent = 'Go on ▶'; }); }
    R.t = t; const over = R.finished || R.did.orbit, leg = over && w.rarity === 'legendary', band = over && stage.portrait ? $('#plate').offsetTop / innerHeight : 0, sizeEnd = band ? Math.min(w.globe.ring ? .5 : .76, band * innerHeight * (w.globe.ring ? .62 : .86) / innerWidth) : stage.portrait ? (leg ? .52 : over && !w.globe.ring ? .76 : .6) : w.globe.ring ? .47 : .78;
    once('sig', () => tone('signal', { gain: .5 }));
    if (t >= 0) once('arr', () => { $('#signal').className = ''; $('#sky').hidden = true; tone('arrive', { gain: .4, offset: 2.4 }); if (!R.finished) score(); });
    if (t >= P.a && !R.finished) once('light', () => { $('#title').classList.add('type'); $('#hint').classList.add('on'); amb(.4, 2.5); });
    if (!R.finished) {
      for (let i = 0; i < n; i++) { const s = P.cuts[i], hit = P.quick || P.act ? 1e9 : P.hits[i], last = i === n - 1 /* only the last trait gets the dark, held breath and the flash (Brian, 2026-12-25) */, F = $('#film'); if (t >= s - LEAD && clips[i].ok) once('roll' + i, () => roll(i)); if (t >= s) once('clip' + i, () => { F.className = 'on'; $('#title').classList.remove('type'); $('#hint').className = ''; $('#stamp').className = ''; showClip(i); R.snd.clip?.stop?.(.4); const own = OWN.has(clips[i].c.snd ?? clips[i].c.src) && (R.hum || clips[i].c.src === (clips[i].c.snd ?? clips[i].c.src)); if (own) R.snd.amb?.level?.(ambLevel(w, .12), .6); if (own) sound.play(`clip-${clips[i].c.snd ?? clips[i].c.src}`, { gain: .4, fade: .25 }).then((h) => { if (R === me && !me.finished) R.snd.clip = h; else h?.stop(.1); }); });
        if (last && t >= hit - P.breath) once('breath' + i, () => { F.classList.add('held'); clips[i].v.pause(); R.snd.clip?.stop?.(.25); R.snd.amb?.level?.(0, .3); });
        if (t >= hit - .15) once('reroll' + i, () => { if (!clips[i].failed && !clips[i].v.ended) clips[i].v.play().catch(() => {}); });
        if (t >= hit) once('drop' + i, () => { if (R.zero != null) { R.dropErr = Math.max(R.dropErr ?? 0, Math.abs(sound.ctx.currentTime - R.zero - hit)); R.dropDt = dt; } F.classList.remove('held'); if (last) F.classList.add('lit'); else F.classList.remove('lit'); if (last) loopMake(); stamp(clips[i].c.trait, i > 0); if (R.zero == null) tone('stamp', { gain: .6 }); if (last) flash('go'); if (navigator.vibrate && i) navigator.vibrate(30 * i); });
        if (t >= hit + BAR * .45) once('ask' + i, () => F.classList.add('ask')); } // the held breath: does another one follow?
      if (P.act && t >= P.turn) { once('turn', () => { R.snd.music?.forEach((h) => h.first && h.stop(.4)); R.snd.clip?.stop?.(.5); document.body.classList.add('act'); document.documentElement.dataset.treat = R.seq; R.act.start?.(); }); R.act.step(t, dt); }
      if (t >= P.told && !P.quick) once('told', () => { document.body.dataset.rarity = w.rarity; $('#film').classList.remove('ask'); $('#film').classList.add('told'); $('#onward').innerHTML = `${P.act && P.third ? '' : `<b>${RARITY[w.rarity]} world</b>`}<span>Click to go on</span>`; $('#onward').className = R.did.stay ? 'on' : 'told'; });
      if (P.quick ? t >= P.told : t > stay) once('orbit', () => { if (P.quick) R.snd.music?.forEach((h) => h.first && h.stop(.4)); /* the ending takes over on the bar */ $('#onward').className = ''; R.snd.clip?.stop?.(.8); if (!R.loop) $('#film').className = ''; $('#stamp').className = ''; R.snd.amb?.level?.(ambLevel(w, .35), 1.5); planet.pulse = 1; finish(); });
    }
    if (t >= P.end && !R.finished) finish(); if (R.finished && !R.act?.keepsGlobe) loopOn(); if (R.finished) R.act?.after?.(t, dt); if (R.loop) loopStep(dt);
    // Camera and star
    const done = R.finished || R.did.orbit, tt = Math.max(0, t), far = 90, near = stage.distance(sizeEnd), arr = clamp((t + .7) / (P.a + .7 + P.light * .25)), e = 1 - Math.pow(1 - arr, 2.6);
    let dist = Math.exp(mix(Math.log(far), Math.log(near), e)), az = -24 + tt * 1.1, lat = mix(3, w.globe.ring ? 17 : 9, ss(0, P.l, tt)), sunA; const sweep = ss(P.a - .5, P.l + .2, tt); sunA = mix(26, 0, sweep) + (w.globe.view ?? 52); // it comes lit: no dark world and no sunrise (Brian, 2026-12-25: dark only before the last trait)
   
    if (done) { const z = t - P.told; dist = near * (R.did.orbit && !R.skipped ? mix(1.22, 1, ss(0, 3, z)) : 1); { sunA = leg ? 98 : w.id === 'cinder' ? 92 : w.lightAt ?? 74; az = -24 + (leg ? 26 : 6) + (R.spinT = (R.spinT ?? 0) + dt) * .6; lat = w.globe.ring ? 19 : 11; } }
    if (R.did.clip0 && !done) dist = near; const own = !done && t >= P.turn ? R.act?.cam?.(t, near) : null; if (own) { dist = own.dist; az = own.az; lat = own.lat; sunA = own.sunA; }
    if (!drag.on) { drag.yaw += drag.vy * dt; drag.lat += drag.vl * dt; const f = Math.exp(-dt * 2.4); drag.vy *= f; drag.vl *= f; }
    drag.lat = clamp(drag.lat, -75 - lat, 75 - lat); planet.pulse *= Math.exp(-dt * .8); const A = (az + drag.yaw) * RAD, B = (lat + drag.lat) * RAD, c = stage.camera; c.position.set(Math.sin(A) * Math.cos(B) * dist, Math.sin(B) * dist, Math.cos(A) * Math.cos(B) * dist); c.lookAt(0, 0, 0);
    const sa = ((done ? az - (R.spinT ?? 0) * .6 : az) + sunA) * RAD, el = (own?.el ?? mix(4, 13, sweep)) * RAD; stage.sun.set(Math.sin(sa) * Math.cos(el), Math.sin(el), Math.cos(sa) * Math.cos(el));
    const m = 1 - Math.pow(1 - clamp((t + 1.1) / (P.a * .7 + 1.1)), 3), side = ss(P.a, P.l, tt) * (done || t < P.l ? 1 : 0), sx = stage.portrait ? 0 : (w.globe.ring ? .19 : .14) * side, sy = band ? .5 - band / 2 : stage.portrait ? (leg ? .26 : .2) * side : 0; stage.offset.set(mix(R.x, sx, m), mix(R.y, sy, m)); if (t < .8) { const s = $('#signal').style; s.left = (.5 + stage.offset.x) * innerWidth + 'px'; s.top = (.5 - stage.offset.y) * innerHeight + 'px'; } // the ring round the light goes with it and fades away
    if (own) stage.offset.set(own.x ?? 0, own.y ?? 0); const pt = stage.point, vis = 1 - ss(.0, .5, e * 1.25); pt.visible = vis > .001; if (pt.visible) { pt.position.set(0, 0, 0); const flick = 1 + .12 * Math.sin(t * 9) * (t < 0 ? 1 : .3); pt.scale.setScalar(dist * mix(.012, .06, ss(-1.5, .2, t)) * flick * (t < -1.4 ? .6 : 1)); pt.material.opacity = vis; pt.material.color.setScalar(mix(1.2, 3, ss(-1.5, 0, t))); }
    planet.root.visible = t >= -.7 && planet.ready; if (!stage.portrait) { c.updateMatrixWorld(); const top = innerHeight < 520 ? 2 : .4; for (const q of planet.moons) { q.getWorldPosition(V).project(c); const X = V.x + stage.offset.x * 2, hide = tt > P.a && V.z < 1 ? (1 - ss(-.28, -.12, X)) * (1 - ss(top, top + .15, V.y)) : 0; q.scale.setScalar(Math.max(.0001, q.userData.r * (1 - hide))); } } // no moon hangs behind the words
    // The same light for every world, whatever it is worth: a different one would tell.
    stage.sunSize = ss(P.a * .55, P.a, tt); stage.exposure = 1 + planet.pulse * .35; stage.sky.dim(done ? .8 : own?.sky ?? 1); if (own?.exp) stage.exposure *= own.exp;
    if (R.act && !R.finished && t >= P.turn) return !R.act.globe; if (R.finished && R.act?.keepsGlobe) return false;
    return R.loop?.card ? R.loop.t > .9 : R.did.clip0 && !done && t > P.l + .7;
  }
  const onward = () => { if (!R || R.finished || !R.did.stay) return false; R.go = true; return true; };
  function finish(skipped = false) {
    if (!R || R.finished) return; const { w, P, clips } = R; R.finished = true; R.skipped = skipped; for (const k of ['#got', '#words', '#rank', '#spots']) $(k).className = ''; const name = !skipped && R.act ? $('#stamp b') : null, from = name && { b: name.getBoundingClientRect(), size: parseFloat(getComputedStyle(name).fontSize), html: name.textContent, color: getComputedStyle($('#stamp')).getPropertyValue('--glow') }; document.body.classList.remove('act'); document.documentElement.dataset.treat = ''; if (skipped) { R.t = Math.max(R.t, P.end); R.snd.clip?.stop?.(.3); quiet(1); }
    document.body.dataset.rarity = w.rarity; $('#sky').hidden = true; $('#signal').className = ''; if (!R.loop) $('#film').className = ''; $('#stamp').className = ''; $('#hint').className = 'on'; $('#title').className = ''; plate(w);
    if (!R.snd.amb && R.hum) once('light', () => amb(.4, 1.5)); else R.snd.amb?.level?.(ambLevel(w, .4), 1);
    $('#skip').hidden = true; $('#onward').className = ''; clips.forEach((c, i) => { if (i < clips.length - 1) { c.v.classList.remove('on'); c.v.pause(); } }); $('#after').hidden = false; onEnd(w); R.act?.end?.(skipped); if (!R.act?.keepsGlobe) loopOn(); if (from) carry(from);
  }
  // The name that stood over the film goes to its place on the card, so the eye arrives where it has to read next.
  function carry(f) { if (still || test) return; const h = [...document.querySelectorAll('#plate h3')].find((e) => e.textContent === f.html); if (!h) return; const to = h.getBoundingClientRect(), k = parseFloat(getComputedStyle(h).fontSize) / f.size, g = document.createElement('b'); g.className = 'carried'; g.textContent = f.html; g.style.cssText = `left:${f.b.left}px;top:${f.b.top}px;width:${f.b.width}px;font-size:${f.size}px;color:${getComputedStyle(h).color}`; $('#reveal').append(g); h.style.opacity = 0; const mid = f.b.left + f.b.width / 2, w0 = h.scrollWidth && (() => { const r = document.createRange(); r.selectNodeContents(h); return r.getBoundingClientRect(); })(); const a = g.animate([{ transform: 'none' }, { transform: `translate(${w0.left + w0.width / 2 - mid}px, ${to.top - f.b.top}px) scale(${k})` }], { duration: 620, easing: 'cubic-bezier(.4, 0, .15, 1)', fill: 'forwards' }); a.onfinish = a.oncancel = () => { h.style.opacity = ''; g.remove(); }; }
  // The world as it hangs there now, however it was turned: a card picture and a small disc for the map.
  function portrait() {
    if (!R.planet.ready) return null; const o = stage.offset.clone(), p = stage.camera.position.clone(), old = p.length(), src = stage.renderer.domElement, S = Math.min(innerWidth, innerHeight), pl = R.planet; stage.offset.set(0, 0); stage.point.visible = false; pl.root.visible = true;
    const grab = (w) => { const c = document.createElement('canvas'); c.width = c.height = w; const s = S * src.width / innerWidth; c.getContext('2d').drawImage(src, src.width / 2 - s / 2, src.height / 2 - s / 2, s, s, 0, 0, w, w); return c; };
    stage.camera.position.multiplyScalar(stage.distance(R.w.globe.ring ? .56 : .82) / old); stage.render(0); const card = grab(480);
    stage.camera.position.copy(p).multiplyScalar(stage.distance(.94) / old); if (pl.ring) pl.ring.visible = false; pl.moons.forEach((m) => { m.visible = false; }); stage.render(0); const disc = grab(112); if (pl.ring) pl.ring.visible = true; pl.moons.forEach((m) => { m.visible = true; });
    const x = disc.getContext('2d'); x.globalCompositeOperation = 'destination-in'; const g = x.createRadialGradient(56, 56, 48, 56, 56, 56); g.addColorStop(0, '#000'); g.addColorStop(1, 'transparent'); x.fillStyle = g; x.fillRect(0, 0, 112, 112); stage.camera.position.copy(p); stage.offset.copy(o); return { pic: card.toDataURL('image/jpeg', .84), disc: disc.toDataURL('image/png') };
  }
  // The card is put away for a look at the map, and comes back as it was (Show on map).
  function hide() { if (!R || hidden) return; hidden = true; $('#reveal').hidden = true; document.body.dataset.rarity = ''; R.loop?.v.forEach((v) => v.pause()); R.snd.amb?.level?.(0, .4); R.planet.root.visible = false; stage.point.visible = false; }
  function unhide() { if (!R || !hidden) return; hidden = false; $('#reveal').hidden = false; document.body.dataset.rarity = R.w.rarity; if (R.loop) R.loop.v[R.loop.i].play().catch(() => {}); R.snd.amb?.level?.(ambLevel(R.w, .4), 1); }
  function close() { hidden = false; film.drop(); $('#fx').hidden = true; R?.act?.drop?.(); for (const k of ['#got', '#words', '#rank', '#spots']) $(k).className = ''; document.querySelectorAll('.carried').forEach((e) => e.remove()); document.body.classList.remove('act'); document.documentElement.dataset.treat = ''; sound.hush(1.2); R?.loop?.v.forEach((v) => { v.pause(); v.removeAttribute('src'); v.load(); }); $('#film').className = ''; for (const k of Object.keys(sound.cache)) if (k.startsWith('g4/') || /reveal-look/.test(k)) delete sound.cache[k]; /* unpacked music is large */ R?.clips.forEach((c) => { c.gone = true; c.v.pause(); c.v.removeAttribute('src'); c.v.load(); if (c.url) URL.revokeObjectURL(c.url); }); $('#vids').replaceChildren(); stage.setPlanet(null); stage.point.visible = false; R = null; document.body.dataset.rarity = ''; $('#reveal').hidden = true; }

  // Hands
  const zone = $('#reveal'); let last = null;
  zone.addEventListener('pointerdown', (e) => { if (!R || e.target.closest('button,#after,.kw')) return; if (onward()) return; drag.on = true; drag.vy = drag.vl = 0; last = [e.clientX, e.clientY, performance.now()]; zone.setPointerCapture(e.pointerId); });
  zone.addEventListener('pointermove', (e) => { if (!R || !drag.on) return; const k = 150 / Math.min(innerWidth, innerHeight), dx = e.clientX - last[0], dy = e.clientY - last[1], now = performance.now(), s = Math.max(.008, (now - last[2]) / 1000); drag.yaw -= dx * k; drag.lat += dy * k; drag.vy = mix(drag.vy, -dx * k / s, .4); drag.vl = mix(drag.vl, dy * k / s, .4); last = [e.clientX, e.clientY, now]; if (Math.abs(dx) + Math.abs(dy) > 2) $('#hint').classList.add('used'); });
  for (const n of ['pointerup', 'pointercancel']) zone.addEventListener(n, () => { if (!drag) return; drag.on = false; if (last && performance.now() - last[2] > 80) drag.vy = drag.vl = 0; });
  $('#skip').onclick = () => onward() || finish(true); addEventListener('keydown', (e) => { if (R && !R.finished && (e.key === 'Escape' || (e.key === ' ' && e.target.id !== 'skip'))) { e.preventDefault(); onward() || finish(true); } });
  document.addEventListener('visibilitychange', () => { if (R?.loop) { const L = R.loop; if (document.hidden) L.v.forEach((v) => v.pause()); else if (!hidden) L.v[L.i].play().catch(() => {}); return; } R?.clips.forEach((c) => { if (document.hidden) { c.was = !c.v.paused; c.v.pause(); } else if (c.was) c.v.play().catch(() => {}); }); });
  // Only in ?test: every film that runs is set to where it has to be now, so that a picture of any moment is the same each time.
  const sync = () => Promise.all((R?.clips ?? []).filter((c) => c.from != null && c.v.duration && !c.failed).map((c) => { const to = clamp((R.t - c.from) * c.rate, 0, c.v.duration - .06); if (Math.abs(c.v.currentTime - to) < .004) return 0; return Promise.race([new Promise((r) => { const shown = () => (c.v.requestVideoFrameCallback ? Promise.race([new Promise((q) => c.v.requestVideoFrameCallback(q)), new Promise((q) => setTimeout(q, 400))]).then(r) : r()); c.v.addEventListener('seeked', shown, { once: true }); c.v.currentTime = to; }), new Promise((r) => setTimeout(r, 6000))]); }));
  return { sync, film, get seq() { return seq; }, set seq(v) { seq = v; }, hide, unhide, onward, play, tick, finish, portrait, close, get now() { return R; } };
}
