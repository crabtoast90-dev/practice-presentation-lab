// The planet reveal of the open galaxy: a copy of src/system/reveal.js (left untouched). New here: what kinds a world is, clips always play unless the player asks otherwise, and a trait lands as its emblem, a number that counts up and how that compares, the rarest last.
import { Vector3 } from 'three';
import { RARITY, REVEAL } from '../planets/worlds.js';
import { emblem, homeLine, kinds, power, res, traitTag, traitWords } from './words.js';

// Only these clips have a sound of their own. During the others the world's ambience carries on.
const OWN = new Set(['vesper-1', 'vesper-2', 'vesper-3', 'boreas-1', 'boreas-2', 'cinder-1', 'cinder-2']);
const $ = (s, r = document) => r.querySelector(s), clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ss = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); }, mix = (a, b, t) => a + (b - a) * t, RAD = Math.PI / 180, V = new Vector3(), LEAD = .3;
export const HTML = `<section id="reveal" hidden>
  <div id="film"><div id="under"></div><div id="vids"></div><div id="shade"></div></div>
  <div id="flash"></div>
  <div id="signal"><span></span></div>
  <div id="title"><p id="type"></p><div id="traits"></div></div>
  <div id="stamp" aria-live="polite"><i class="rib"></i><i class="emb"></i><b></b><span></span><div class="pow"></div><em></em></div>
  <p id="hint">Drag to spin the world</p>
  <p id="onward">Click to go on</p>
  <button id="skip">Skip</button>
  <div id="after" hidden></div>
</section>`;
// Only one world in five hums under its reveal, always the same ones. The others leave the room to the music and the hits.
export const hums = (id) => { let h = 7; for (const c of id) h = (h * 31 + c.charCodeAt(0)) % 9973; return h % 5 === 0; };
export const clipFiles = (w) => (w.clips ?? []).map((c) => `./planets/clips/${c.src}.mp4`);
export function plan(w) { const n = w.clips?.length ?? 0, T = REVEAL[!n ? 'common' : w.rarity === 'common' ? 'single' : w.rarity], a = T.arrive, l = a + T.light; if (!n) return { a, l, T, end: l + T.trait * w.traits.length }; const last = l + T.clip * n; if (T.quick) return { a, l, T, last, drop: last, end: last + T.land }; const drop = last + T.breath; return { a, l, T, last, drop, end: drop + T.land }; }

// onEnd(w): the reveal is over and #after should be filled. Everything else is driven by tick(dt).
export function makeReveal({ stage, sound, test, onEnd, helps }) {
  let R = null, drag; const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Runs a clip for a moment out of sight, then winds it back, so the browser has it moving before anyone sees it.
  const prime = (v) => Promise.race([v.play().then(() => new Promise((r) => (v.requestVideoFrameCallback ? v.requestVideoFrameCallback(r) : setTimeout(r, 120)))).then(() => { v.pause(); return new Promise((r) => { v.addEventListener('seeked', r, { once: true }); v.currentTime = 0; }); }), new Promise((r) => setTimeout(r, 1500))]).catch(() => {});
  const roll = (i) => { const c = R.clips[i], T = R.P.T, end = i === R.clips.length - 1; if (c.failed || c.rolled) return; c.rolled = true; const need = LEAD + T.clip + (T.quick ? .6 : end ? T.land * .47 + .4 : .15); if (c.v.currentTime > .05) c.v.currentTime = 0; c.v.playbackRate = Math.min(1, (c.v.duration - .05) / need) || 1; c.v.play().catch(() => {}); };
  const clipLoad = (w) => (w.clips ?? []).map((c) => { const v = document.createElement('video'); v.muted = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto'; const pic = new Image(); pic.src = `./planets/clips/${c.src}.jpg`; const o = { v, ok: false, c }; fetch(`./planets/clips/${c.src}.mp4`).then((r) => { if (!r.ok) throw 0; return r.blob(); }).then((b) => { if (o.gone) return; o.url = URL.createObjectURL(b); v.src = o.url; v.load(); v.addEventListener('loadeddata', () => prime(v).then(() => { o.ok = true; }), { once: true }); }).catch(() => { v.poster = pic.src; o.ok = o.failed = true; }); return o; });

  function play(world, x, y, brief = false) {
    const w = brief ? { ...world, clips: brief === 'new' ? world.clips.slice(-1) : [] } : world;
    drag = { yaw: 0, lat: 0, vy: 0, vl: 0, on: false }; const P = plan(w), clips = clipLoad(w), planet = stage.setPlanet(w);
    R = { w, P, clips, planet, t: -1.5, x: x / innerWidth - .5, y: .5 - y / innerHeight, did: {}, snd: {}, wait: 0, hum: hums(world.id) };
    document.body.dataset.rarity = 'unknown'; $('#reveal').hidden = false; $('#after').hidden = true; $('#skip').hidden = false; $('#traits').innerHTML = ''; $('#title').className = ''; $('#stamp').className = ''; $('#type').textContent = w.type; $('#onward').className = ''; $('#skip').textContent = 'Skip'; $('#hint').className = ''; $('#film').className = ''; $('#vids').replaceChildren(...clips.map((c) => c.v)); $('#signal').className = 'on'; $('#signal').style.cssText = `left:${x}px;top:${y}px`; $('#skip').focus({ preventScroll: true });
    sound.any('survey', { gain: .5 }); [`amb-${w.amb}`, ...(P.T.music ? [P.T.music] : []), ...clips.map((c) => c.c.snd ?? c.c.src).filter((k) => OWN.has(k)).map((k) => `clip-${k}`)].forEach((n) => sound.ctx && sound.load(n));
  }
  const once = (k, f) => { if (!R.did[k]) { R.did[k] = 1; f(); } };
  const traitRow = (i, big) => { const [n, d] = R.w.traits[i], e = document.createElement('div'); e.className = 'trait' + (big ? ' last' : ''); e.innerHTML = `<b>${n}</b> ${traitTag(R.w.traits[i][2])}<span>${d}</span><em>${traitWords(R.w, i)}</em>`; $('#traits').append(e); requestAnimationFrame(() => e.classList.add('in')); };
  // Every reveal ends by saying what was found: how rare it is, large, and what kind of world under it.
  const kind = (w) => { $('#type').innerHTML = `<i>${RARITY[w.rarity]} world</i>${w.name}<small>${res(w)} ${kinds(w)}</small>${w.climate ? `<small class="hm">${homeLine(w.climate)}</small>` : ''}`; };
  // A trait lands: its emblem in its own colours, a ribbon saying how rare it is, its name, its number counting up, how that measures against a common trait, and what it does.
  const stamp = (i, big) => {
    const [n, d, tr] = R.w.traits[i], s = $('#stamp'), p = power(tr), one = tr.type === 'one', rare = one ? 'legendary' : tr.rare ? 'rare' : 'common', me = R; s.className = ''; s.dataset.r = rare; s.style.setProperty('--k', p.color);
    $('.rib', s).textContent = one ? 'Unique: no other world has this' : tr.rare ? 'Rare trait' : tr.type === 'eco' ? 'What it earns' : 'How it fights'; $('.emb', s).innerHTML = emblem(tr); $('b', s).textContent = n; $('span', s).textContent = d; $('em', s).innerHTML = one ? '' : p.more; const how = one ? helps?.(R.w, tr) : '';
    $('.pow', s).innerHTML = one ? `<p class="what">${traitWords(R.w, i)}</p>${how ? `<p class="hlp">${how}</p>` : ''}` : `${p.list.map(([ic, v, name]) => `<strong>${ic}<u data-to="${v ?? ''}">${v == null ? '' : 0}</u> ${name}</strong>`).join('')}${p.ratio > 1.15 ? `<p class="cmp"><i style="--w:${100 / p.ratio}%"></i><small>${p.ratio.toFixed(1)} times a common trait</small></p>` : ''}`;
    void s.offsetWidth; s.className = 'in' + (big ? ' big' : '') + (rare !== 'common' ? ' star' : ''); const U = [...s.querySelectorAll('u')].filter((u) => u.dataset.to), t0 = performance.now(), show = (k) => U.forEach((u) => { const v = +u.dataset.to; u.textContent = v >= 10 || Number.isInteger(v) ? Math.round(v * k) : (v * k).toFixed(1); });
    if (still || test) show(1); else (function step() { if (R !== me) return; const k = clamp((performance.now() - t0 - 180) / 620); show(1 - (1 - k) ** 3); if (k < 1) requestAnimationFrame(step); })();
  };
  const showClip = (i) => { const me = R; R.clips.forEach((c, k) => { c.v.classList.toggle('on', k === i); if (k < i) setTimeout(() => me === R && c.v.pause(), 420); }); const c = R.clips[i]; if (!c) return; roll(i); $('#under').style.backgroundImage = `url(./planets/clips/${c.c.src}.jpg)`; };
  const amb = (v, d) => R.hum && sound.play(`amb-${R.w.amb}`, { gain: .0001, loop: true, bus: 'amb' }).then(((me) => (h) => { if (!h?.level) return; if (R === me) { R.snd.amb = h; h.level(v, d); } else h.stop(.1); })(R));

  // Returns true while a clip fills the screen, when there is nothing to draw behind it.
  function tick(dt) {
    const { w, P, clips, planet } = R, T = P.T, n = clips.length, leg = w.rarity === 'legendary', me = R, before = R.t; let t = R.t + dt;
    if (R.snd.music?.dropAt && !R.did.drop && !test) { const e = P.drop - (R.snd.music.dropAt - sound.ctx.currentTime) - t; t += Math.abs(e) < .015 ? 0 : clamp(e, -dt * .5, dt * .5); } // the picture follows the music, so the drop always lands
    if (before < 0 && t >= 0 && !planet.ready) t = Math.min(-0.001, before + dt * .001); // the light holds until its world is drawn
    if (n && before < P.l && t >= P.l && !R.finished && !clips.every((c) => c.ok) && R.wait < 20) { R.wait += dt; t = P.l - .001; } // first light holds until the footage is down
    // The last trait of a rare or legendary world stays, over the last picture of its clip, until somebody presses.
    const stay = P.drop + T.land * .47 - .02; if (n && !T.quick && !R.finished && !R.go && t >= stay) { t = stay; once('stay', () => { $('#onward').className = 'on'; $('#skip').textContent = 'Go on ▶'; }); }
    R.t = t; const sizeEnd = stage.portrait ? (leg ? .52 : w.globe.ring ? .6 : .76) : w.globe.ring ? .47 : .78;
    once('sig', () => sound.any('signal', { gain: .5 }));
    if (t >= 0) once('arr', () => { $('#signal').className = ''; $('#sky').hidden = true; if (n && !T.quick) sound.any('arrive', { gain: leg ? .8 : .6 }); else sound.any('arrive', { gain: .45, offset: 2.4 }); });
    if (t >= P.a) once('light', () => { $('#title').classList.add('type'); $('#hint').classList.add('on'); amb(.55, 2.5); });
    if (T.music && t >= P.a && !R.finished) once('music', () => { R.musicPending = true; });
    if (R.musicPending && (R.wait >= 20 || clips.every((c) => c.ok))) { R.musicPending = false; if (!R.finished) sound.music(T.music, P.drop - t, leg ? .8 : .72).then((h) => { if (R === me && !me.finished) R.snd.music = h; else h?.stop(.1); }); }
    if (!n) w.traits.forEach((_, i) => { if (!R.finished && t >= P.l + i * T.trait) once('tr' + i, () => { traitRow(i); sound.any('tick', { gain: .55 }); planet.pulse = 1; }); });
    else if (!R.finished) {
      for (let i = 0; i < n; i++) { const s = P.l + i * T.clip; if (t >= s - LEAD && clips.every((c) => c.ok)) once('roll' + i, () => roll(i)); if (t >= s) once('clip' + i, () => { $('#film').className = 'on cut'; $('#title').classList.remove('type'); $('#hint').className = ''; $('#stamp').className = ''; showClip(i); requestAnimationFrame(() => $('#film').classList.remove('cut')); R.snd.clip?.stop?.(.4); const own = OWN.has(clips[i].c.snd ?? clips[i].c.src) && (R.hum || clips[i].c.src === (clips[i].c.snd ?? clips[i].c.src)); if (own) R.snd.amb?.level?.(.12, .6); if (own) sound.play(`clip-${clips[i].c.snd ?? clips[i].c.src}`, { gain: .6, fade: .25 }).then((h) => { if (R === me && !me.finished) R.snd.clip = h; else h?.stop(.1); }); });
        if ((i < n - 1 || T.quick) && t >= s + T.stampAt) once('st' + i, () => { stamp(clips[i].c.trait); sound.any('stamp', { gain: .75 }); }); }
      if (!T.quick && t >= P.last) once('breath', () => { $('#film').classList.add('held'); clips[n - 1].v.pause(); R.snd.clip?.stop?.(.25); R.snd.amb?.level?.(0, .3); sound.any('breath', { gain: .5 }); });
      if (!T.quick && t >= P.drop - .2) once('reroll', () => { if (!clips[n - 1].failed) clips[n - 1].v.play().catch(() => {}); });
      if (!T.quick && t >= P.drop) once('drop', () => { if (R.snd.music?.dropAt) { R.dropErr = sound.ctx.currentTime - R.snd.music.dropAt; R.dropDt = dt; } document.body.dataset.rarity = w.rarity; $('#film').classList.remove('held'); $('#film').classList.add('lit'); stamp(clips[n - 1].c.trait, true); sound.any('sting', { gain: leg ? .95 : .75 }); if (!still) { $('#flash').className = ''; void $('#flash').offsetWidth; $('#flash').className = 'go'; } if (navigator.vibrate && leg) navigator.vibrate(60); });
      if (t >= P.drop + (T.quick ? 0 : T.land * .47)) once('orbit', () => { $('#onward').className = ''; if (T.quick) R.snd.clip?.stop?.(.8); $('#film').className = ''; $('#stamp').className = ''; $('#title').classList.add('type', 'final'); kind(w); R.snd.amb?.level?.(.35, 1.5); w.traits.forEach((_, i) => traitRow(i, !T.quick && i === clips[n - 1]?.c.trait)); planet.pulse = 1; });
    }
    if (t >= P.end && !R.finished) finish();
    // Camera and star
    const done = R.finished || R.did.orbit, tt = Math.max(0, t), far = 420, near = stage.distance(sizeEnd), arr = clamp(tt / (P.a + T.light * .25)), e = 1 - Math.pow(1 - arr, n ? 2.6 : 3.2);
    let dist = Math.exp(mix(Math.log(far), Math.log(near), e)), az = -24 + tt * (n ? 1.1 : 3), lat = mix(3, w.globe.ring ? 17 : 9, ss(0, P.l, tt)), sunA; const sweep = ss(P.a - (n ? .5 : 1), P.l + (n ? .2 : .35), tt); sunA = mix(n ? 172 : 128, w.globe.view ?? 52, sweep);
    if (done) { const z = t - (P.drop ?? 0); dist = near * (R.did.orbit && !R.skipped ? mix(1.22, 1, ss(T.land * .47, T.land, z)) : 1); if (n) { sunA = leg ? 98 : w.id === 'cinder' ? 92 : w.lightAt ?? 74; az = -24 + (leg ? 26 : 6) + (R.spinT = (R.spinT ?? 0) + dt) * .6; lat = w.globe.ring ? 19 : 11; } }
    if (R.did.clip0 && !done) dist = near;
    if (!drag.on) { drag.yaw += drag.vy * dt; drag.lat += drag.vl * dt; const f = Math.exp(-dt * 2.4); drag.vy *= f; drag.vl *= f; }
    drag.lat = clamp(drag.lat, -75 - lat, 75 - lat); planet.pulse *= Math.exp(-dt * .8); const A = (az + drag.yaw) * RAD, B = (lat + drag.lat) * RAD, c = stage.camera; c.position.set(Math.sin(A) * Math.cos(B) * dist, Math.sin(B) * dist, Math.cos(A) * Math.cos(B) * dist); c.lookAt(0, 0, 0);
    const sa = ((done && n ? az - (R.spinT ?? 0) * .6 : az) + sunA) * RAD, el = (n ? mix(4, 13, sweep) : 13) * RAD; stage.sun.set(Math.sin(sa) * Math.cos(el), Math.sin(el), Math.cos(sa) * Math.cos(el));
    const m = 1 - Math.pow(1 - clamp((t + 1.1) / (P.a * .7 + 1.1)), 3), side = ss(P.a, P.l, tt) * (done || !n || t < P.l ? 1 : 0), sx = stage.portrait ? 0 : (w.globe.ring ? .19 : .14) * side, sy = stage.portrait ? (leg ? .26 : .2) * side : 0; stage.offset.set(mix(R.x, sx, m), mix(R.y, sy, m));
    const pt = stage.point, vis = 1 - ss(.0, .5, e * 1.25); pt.visible = vis > .001; if (pt.visible) { pt.position.set(0, 0, 0); const flick = 1 + .12 * Math.sin(t * 9) * (t < 0 ? 1 : .3); pt.scale.setScalar(dist * mix(.012, .06, ss(-1.5, .2, t)) * flick * (t < -1.4 ? .6 : 1)); pt.material.opacity = vis; pt.material.color.setScalar(mix(1.2, 3, ss(-1.5, 0, t))); }
    planet.root.visible = t >= 0 && planet.ready; if (!stage.portrait) { c.updateMatrixWorld(); const top = innerHeight < 520 ? 2 : .4; for (const q of planet.moons) { q.getWorldPosition(V).project(c); const X = V.x + stage.offset.x * 2, hide = tt > P.a && V.z < 1 ? (1 - ss(-.28, -.12, X)) * (1 - ss(top, top + .15, V.y)) : 0; q.scale.setScalar(Math.max(.0001, q.userData.r * (1 - hide))); } } // no moon hangs behind the words
    // Common worlds get the rising star of the second map (scored 4.6); rare and legendary ones stay as they were when they scored 5.0.
    if (w.rarity === 'common' || !n) { stage.sunSize = ss(P.a * .55, P.a, tt) * (n ? 1 : .8); stage.exposure = mix(.9, 1, sweep) + planet.pulse * (n ? .35 : .12); stage.sky.dim(mix(.5, 1, ss(0, 1, tt)) * (done ? .8 : 1)); }
    return R.did.clip0 && !done && t > P.l + .7;
  }
  const onward = () => { if (!R || R.finished || !R.did.stay) return false; R.go = true; return true; };
  function finish(skipped = false) {
    if (!R || R.finished) return; const { w, P, clips } = R; R.finished = true; R.skipped = skipped; if (skipped) { R.t = Math.max(R.t, P.end); R.snd.clip?.stop?.(.3); R.snd.music?.stop(1.2); R.musicPending = false; }
    document.body.dataset.rarity = w.rarity; $('#sky').hidden = true; $('#signal').className = ''; $('#film').className = ''; $('#stamp').className = ''; $('#hint').className = 'on'; kind(w); $('#title').className = 'type final'; if ($('#traits').children.length < w.traits.length) { $('#traits').innerHTML = ''; w.traits.forEach((_, i) => traitRow(i, w.rarity !== 'common' && i === (w.clips?.at(-1)?.trait ?? w.traits.length - 1))); }
    if (!R.snd.amb && R.hum) once('light', () => amb(.4, 1.5)); else R.snd.amb?.level?.(.4, 1);
    $('#skip').hidden = true; $('#onward').className = ''; clips.forEach((c) => c.v.pause()); $('#after').hidden = false; onEnd(w);
  }
  // The world as it hangs there now, however it was turned: a card picture and a small disc for the map.
  function portrait() {
    if (!R.planet.ready) return null; const o = stage.offset.clone(), p = stage.camera.position.clone(), old = p.length(), src = stage.renderer.domElement, S = Math.min(innerWidth, innerHeight), pl = R.planet; stage.offset.set(0, 0); stage.point.visible = false; pl.root.visible = true;
    const grab = (w) => { const c = document.createElement('canvas'); c.width = c.height = w; const s = S * src.width / innerWidth; c.getContext('2d').drawImage(src, src.width / 2 - s / 2, src.height / 2 - s / 2, s, s, 0, 0, w, w); return c; };
    stage.camera.position.multiplyScalar(stage.distance(R.w.globe.ring ? .56 : .82) / old); stage.render(0); const card = grab(480);
    stage.camera.position.copy(p).multiplyScalar(stage.distance(.94) / old); if (pl.ring) pl.ring.visible = false; pl.moons.forEach((m) => { m.visible = false; }); stage.render(0); const disc = grab(112); if (pl.ring) pl.ring.visible = true; pl.moons.forEach((m) => { m.visible = true; });
    const x = disc.getContext('2d'); x.globalCompositeOperation = 'destination-in'; const g = x.createRadialGradient(56, 56, 48, 56, 56, 56); g.addColorStop(0, '#000'); g.addColorStop(1, 'transparent'); x.fillStyle = g; x.fillRect(0, 0, 112, 112); stage.camera.position.copy(p); stage.offset.copy(o); return { pic: card.toDataURL('image/jpeg', .84), disc: disc.toDataURL('image/png') };
  }
  function close() { sound.hush(1.2); R?.clips.forEach((c) => { c.gone = true; c.v.pause(); c.v.removeAttribute('src'); c.v.load(); if (c.url) URL.revokeObjectURL(c.url); }); $('#vids').replaceChildren(); stage.setPlanet(null); stage.point.visible = false; R = null; document.body.dataset.rarity = ''; $('#reveal').hidden = true; }

  // Hands
  const zone = $('#reveal'); let last = null;
  zone.addEventListener('pointerdown', (e) => { if (!R || e.target.closest('button,#after,.kw')) return; if (onward()) return; drag.on = true; drag.vy = drag.vl = 0; last = [e.clientX, e.clientY, performance.now()]; zone.setPointerCapture(e.pointerId); });
  zone.addEventListener('pointermove', (e) => { if (!R || !drag.on) return; const k = 150 / Math.min(innerWidth, innerHeight), dx = e.clientX - last[0], dy = e.clientY - last[1], now = performance.now(), s = Math.max(.008, (now - last[2]) / 1000); drag.yaw -= dx * k; drag.lat += dy * k; drag.vy = mix(drag.vy, -dx * k / s, .4); drag.vl = mix(drag.vl, dy * k / s, .4); last = [e.clientX, e.clientY, now]; if (Math.abs(dx) + Math.abs(dy) > 2) $('#hint').classList.add('used'); });
  for (const n of ['pointerup', 'pointercancel']) zone.addEventListener(n, () => { if (!drag) return; drag.on = false; if (last && performance.now() - last[2] > 80) drag.vy = drag.vl = 0; });
  $('#skip').onclick = () => onward() || finish(true);
  document.addEventListener('visibilitychange', () => { R?.clips.forEach((c) => { if (document.hidden) { c.was = !c.v.paused; c.v.pause(); } else if (c.was) c.v.play().catch(() => {}); }); });
  // For looking at the lettering alone, over the still of its clip, without waiting for any footage (?test only).
  const peek = (w, i) => { R = { w, clips: [], snd: {} }; $('#reveal').hidden = false; $('#after').hidden = true; $('#signal').className = ''; $('#film').className = 'on'; const src = w.clips?.find((c) => c.trait === i)?.src; $('#vids').style.background = `url(./planets/clips/${src}.jpg) center/cover`; stamp(i, i === w.traits.length - 1 && w.rarity !== 'common'); };
  return { onward, play, peek, tick, finish, portrait, close, get now() { return R; } };
}
