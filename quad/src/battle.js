// The arena battle (arena.html), same moves, timing, effects and interface, staged with 3D heroes in the quad.
// Battle logic works in "stage space": the 1440x900 interface stage as seen by the battle camera at rest.
// Effects and numbers are drawn there; the overlay that holds them follows the real (drifting, pushing) camera.
import * as THREE from 'three';
import { makeHero, HU } from './heroes.js';
import { IMG, MANI } from './assets.js';

const $ = id => document.getElementById(id);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const lerp = (a, b, t) => a + (b - a) * t, out3 = x => 1 - Math.pow(1 - x, 3), in2 = x => x * x, io = x => x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;

// ---- numbers (one place)
export const GROUND = 12;                         // the quad's paving
const HERO_H = 1.8;                               // a standing hero, metres
const STAND = 660, SMEAR = 1 / 24;
// where everyone stands on the apron below the Great Hall steps (x east, z south); sorceresses mirror
const ROWS = { back: -32.1, front: -29.6 };
const SPOTS = [['back', -6.4], ['back', -4.25], ['back', -2.1], ['front', -5.15], ['front', -2.9]];
const HP = { k: 100, s: 120 }, DMG = { palm: 34, judge: 58, bolt: 10, storm: 17, chip: 2 };
const CHARGE = { act: 28, guard: 20, hit: 12 };
const ROUND_TIME = 99;
const NAMES = { k: 'Ysolde', s: 'Morwenna' };

export function createBattle({ scene, view }) {
  const tex = {}; const loader = new THREE.TextureLoader();
  const load = (k, src) => new Promise((res, rej) => loader.load(src, t => { t.anisotropy = 4; tex[k] = t; res(); }, undefined, rej));
  let seed = +(new URLSearchParams(location.search).get('seed') || 7);
  const rand = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

  // ---- one clock for the whole battle (hit-stop freezes it)
  let now = 0, stopLeft = 0; const tweens = [];
  const tween = (dur, fn, ease) => new Promise(res => tweens.push({ t: 0, dur, fn, ease: ease || (x => x), res }));
  const wait = d => tween(d, () => { });
  const hitStop = s => { if (!reduce) stopLeft = Math.max(stopLeft, s); };

  // ---- effects canvas (stage coordinates)
  const FXC = $('fx'), g = FXC.getContext('2d'), FXR = FXC.width / 1440;
  let parts = [], fxs = [], shake = 0;
  function spark(x, y, n, col, sp, life, grav) { n = Math.ceil(n * (reduce ? .2 : .4)); for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, v = sp * (.35 + Math.random() * .9); parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 0, m: life * (.5 + Math.random() * .8), s: (4 + Math.random() * 5) * .4, c: col, g: grav || 0, st: 1 }); } }
  const addFx = (dur, draw, done, over) => fxs.push({ t: 0, dur, draw, done, over });
  function slashFx(cx, cy, r, a0, a1, col) { addFx(.34, p => { const sw = out3(Math.min(1, p * 2.4)), fade = 1 - in2(Math.max(0, (p - .35) / .65)), e = lerp(a0, a1, sw); g.globalAlpha = fade; g.fillStyle = col; g.beginPath(); g.arc(cx, cy, r, a0, e, a1 < a0); g.arc(cx + Math.cos((a0 + e) / 2) * r * .22, cy + Math.sin((a0 + e) / 2) * r * .22, r * .86, e, a0, a1 > a0); g.closePath(); g.fill(); }); }
  function ringFx(x, y, r0, r1, col, dur, w) { addFx(dur || .4, p => { g.globalAlpha = 1 - p; g.strokeStyle = col; g.lineWidth = w * (1 - p) + 1; g.beginPath(); g.arc(x, y, lerp(r0, r1, out3(p)), 0, 6.283); g.stroke(); }); }
  function burstFx(x, y, col, n, len, q) { const rays = Array.from({ length: n || 9 }, () => [Math.random() * 6.283, .5 + Math.random() * .7]); addFx(.22, p => { g.globalAlpha = 1 - p; g.strokeStyle = col; g.lineCap = 'round'; for (const [a, k] of rays) { const r0 = (20 + p * 60) * q, r1 = r0 + len * k * (1 - p * .5); g.lineWidth = (14 * (1 - p) + 2) * q; g.beginPath(); g.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0); g.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1); g.stroke(); } }); }
  function runeFx(x, y, dur, q) { addFx(dur, p => { const a = Math.min(1, p * 4) * (1 - Math.max(0, (p - .85) / .15)), r = 80 * q * out3(Math.min(1, p * 2.5)); g.globalAlpha = a; g.strokeStyle = '#6FF0E0'; g.lineWidth = 8 * q; g.beginPath(); g.arc(x, y, r, 0, 6.283); g.stroke(); g.lineWidth = 5 * q; g.beginPath(); g.arc(x, y, r * .72, 0, 6.283); g.stroke(); for (let i = 0; i < 6; i++) { const t = p * 5 + i * 1.047; g.beginPath(); g.moveTo(x + Math.cos(t) * r * .72, y + Math.sin(t) * r * .72); g.lineTo(x + Math.cos(t + 2.094) * r * .72, y + Math.sin(t + 2.094) * r * .72); g.stroke(); } }); }
  function domeFx(u) { const q = u.sc, t0 = now; addFx(9, p => { const cx = u.ux + u.x + 40 * q, cy = u.uy - 320 * q, r = 300 * q; const a = Math.min(1, (now - t0) * 6) * (u.guard ? 1 : Math.max(0, 1 - (now - u.guardOff) * 4)); if (!u.guard && a <= 0) return true; g.globalAlpha = a * .9; g.strokeStyle = '#FFE27A'; g.lineWidth = 18 * q; g.beginPath(); g.arc(cx, cy, r, -1.25, 1.05); g.stroke(); const gr = g.createRadialGradient(cx, cy, r * .55, cx, cy, r); gr.addColorStop(0, 'rgba(255,226,122,0)'); gr.addColorStop(1, 'rgba(255,226,122,.55)'); g.globalAlpha = a; g.fillStyle = gr; g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, r, -1.25, 1.05); g.closePath(); g.fill(); }); }
  function pillarFx(x, yEnd, q) { addFx(.75, p => { const col = (c, a) => { const gr = g.createLinearGradient(0, -60, 0, yEnd - 120); gr.addColorStop(0, `rgba(${c},0)`); gr.addColorStop(1, `rgba(${c},${a})`); return gr; }; if (p < .33) { g.globalAlpha = p * 3; g.fillStyle = col('255,226,122', 1); g.fillRect(x - 4 * q, -60, 8 * q, yEnd + 60); return; } const qq = (p - .33) / .67, w = 190 * q * (1 - in2(qq)) * (qq < .12 ? qq / .12 : 1); g.globalAlpha = 1 - qq * .3; for (const [k, c, a] of [[1, '255,226,122', .35], [.55, '255,226,122', .8], [.2, '255,255,255', 1]]) { g.fillStyle = col(c, a); g.fillRect(x - w * k, -60, w * k * 2, yEnd + 60); } }); }
  function glowFlash(x, y, a, q) { if (reduce) return; addFx(.3, p => { const R = 620 * q, gr = g.createRadialGradient(x, y, 0, x, y, R); gr.addColorStop(0, 'rgba(255,255,255,.9)'); gr.addColorStop(.5, 'rgba(255,255,255,.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.globalAlpha = a * (1 - p); g.fillStyle = gr; g.beginPath(); g.arc(x, y, R, 0, 6.283); g.fill(); }); }
  function orb(x0, y0, x1, y1, bend, dur, q, big, onHit) { addFx(dur, p => { const e = in2(p), x = lerp(x0, x1, e), y = lerp(y0, y1, e) - Math.sin(p * 3.1416) * bend; const k = q * (big ? 1.35 : 1); parts.push({ x, y, vx: (Math.random() - .5) * 40 * q, vy: (Math.random() - .5) * 40 * q, l: 0, m: .3, s: 12 * k, c: '#6FF0E0', g: 0, st: 0 }); g.globalAlpha = 1; g.fillStyle = 'rgba(47,214,196,.35)'; g.beginPath(); g.arc(x, y, 50 * k, 0, 6.283); g.fill(); g.fillStyle = '#6FF0E0'; g.beginPath(); g.arc(x, y, 28 * k, 0, 6.283); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, 14 * k, 0, 6.283); g.fill(); }, onHit); }
  function speedLines(x, y) { const rays = Array.from({ length: 34 }, (_, i) => [i / 34 * 6.283 + Math.random() * .12, .6 + Math.random() * .4]); addFx(.55, p => { g.globalAlpha = .8 * (1 - in2(p)); g.fillStyle = '#fff'; for (const [a, k] of rays) { const r0 = lerp(170, 260, p), r1 = 1700, w = .022 * k; g.beginPath(); g.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0); g.lineTo(x + Math.cos(a - w) * r1, y + Math.sin(a - w) * r1); g.lineTo(x + Math.cos(a + w) * r1, y + Math.sin(a + w) * r1); g.closePath(); g.fill(); } }, null, true); }
  function pop(x, y, text, col, size) { const d = document.createElement('div'); d.className = 'pop cond'; d.textContent = text; d.style.cssText = `left:${x}px;top:${y}px;font-size:${size}px;color:${col}`; $('pops').appendChild(d); wait(1).then(() => d.remove()); }

  // ---- units
  const units = [];
  function makeUnit(side, i) {
    const [row, x0] = SPOTS[i], key = side === 'k' ? 'knight' : 'sorceress', m = MANI[key];
    const W = new THREE.Vector3(side === 'k' ? x0 : -x0, GROUND, ROWS[row] + (side === 's' ? .15 : 0));
    const mpp = HERO_H / m.height.idle;      // metres per picture pixel
    const u = { side, i, key, m, row, W, mpp, ux: 0, uy: 0, sc: .3, x: 0, y: 0, rot: 0, sx: 1, sy: 1, zs: 1, flash: 0, glow: 0, alpha: 1, lunge: 0, lungeTo: new THREE.Vector3(),
      hp: HP[side], max: HP[side], charge: 0, dead: false, busy: false, guard: false, engaged: 0, last: -9, ph: i * 1.7 + (side === 's' ? .8 : 0) };
    u.h = makeHero(scene, { tex: tex[key + '-idle'], w: m.w * mpp, h: m.h * mpp, ax: m.anchorX / m.w, gy: m.groundY / m.h, glow: side === 'k' ? 0xffe27a : 0x2fd6c4 });
    const c = u.card = document.createElement('div'); c.className = 'card ' + side;
    c.innerHTML = `<div class="cb"><div class="pf"><img alt="" src="${IMG[key + '-face']}"></div><div class="hpb"><i></i></div><div class="ch"><i></i></div></div><div class="num cond">${i + 1}</div><div class="ko cond">K.O.</div>`;
    [u.hpI, u.chI] = c.querySelectorAll('i'); $('cards').appendChild(c);
    u.card.style.left = (side === 'k' ? 22 + i * 134 : 1440 - 22 - 124 - i * 134) + 'px';
    return u;
  }
  // where each unit's feet sit on the stage at rest, and how big it is there
  const tmp = new THREE.Vector3();
  function measure() { for (const u of units) { const a = view.toStage(u.W), b = view.toStage(tmp.copy(u.W).setY(GROUND + 1)); u.ux = a[0]; u.uy = a[1]; u.ppm = a[1] - b[1]; u.sc = u.ppm * HERO_H / STAND; } }
  function setBars(u) { const h = Math.max(0, u.hp) / u.max, c = Math.min(1, u.charge / 100); if (h !== u.hpV) { u.hpI.style.transform = `scaleX(${h})`; u.hpV = h; } if (c !== u.chV) { u.chI.style.transform = `scaleX(${c})`; u.chV = c; u.card.classList.toggle('full', c >= 1); } }
  function show(a, name, tok) { if (tok === undefined) a.tok = (a.tok || 0) + 1; else if (tok !== a.tok) return false; a.h.u.map.value = tex[a.key + '-' + name]; if (!name.startsWith('smear-')) a.p = name; a.shown = name; return true; }
  async function swap(a, to, via) { const tok = a.tok = (a.tok || 0) + 1; for (const v of via || []) { if (!show(a, 'smear-' + v, tok)) return; await wait(SMEAR); } show(a, to, tok); }
  function react(a) { if (a.dead) return; show(a, 'recoil'); const id = a.react = (a.react || 0) + 1; wait(.42).then(() => { if (a.react === id && a.p === 'recoil' && !a.dead) swap(a, 'idle', ['recoil-idle']); }); }
  const R3 = new THREE.Vector3();
  function pose(a, camPos) {
    const br = reduce || a.dead ? 0 : Math.sin(now * 1.9 + a.ph); const y = a.y + (a.side === 's' && !a.dead ? (-4 + br * 4) * a.sc / .33 : 0);
    const U = a.h.u, f = U.foot.value; f.copy(a.W); if (a.lunge) f.lerp(a.lungeTo, a.lunge);
    R3.set(camPos.x - f.x, 0, camPos.z - f.z).normalize(); const rx = R3.z, rz = -R3.x;          // the card's right, as the camera sees it
    const m = 1 / a.ppm; f.x += rx * a.x * m; f.z += rz * a.x * m; f.y -= y * m;
    U.rot.value = a.rot * Math.PI / 180; U.dims.value.y = a.m.h * a.mpp * a.sy * (1 + br * .005); U.dims.value.x = a.m.w * a.mpp * a.sx;
    U.flash.value = a.flash; U.glow.value = a.glow; U.alpha.value = a.alpha;
    a.h.place();
  }
  const chest = u => [u.ux + u.x + (u.side === 'k' ? 10 : -10) * u.sc, u.uy - 360 * u.sc];

  // ---- battle state
  let round = 1, over = true, started = false, inflight = 0, nextAt = 0, lastSide = 's', roundStart = 0, featured = null;
  const log = { hits: [], kos: { k: 0, s: 0 }, results: [], actions: 0 };
  function feature(u, move, big) { featured = u; const f = $('feat'); const sideChanged = !f.classList.contains(u.side) || !f.classList.contains('in'); f.querySelector('img').src = IMG[u.key + '-bust']; f.querySelector('.fname').innerHTML = `${NAMES[u.side]} <b>${u.i + 1}</b>`; const mv = f.querySelector('.fmove'); mv.textContent = move; mv.classList.toggle('big', !!big); if (sideChanged) { f.className = u.side; void f.offsetWidth; f.className = u.side + ' in'; } for (const v of units) v.card.classList.toggle('act', v === u); }
  function hurt(a, dmg, by, opt) {
    opt = opt || {}; a.hp -= dmg; a.charge = Math.min(100, a.charge + CHARGE.hit); setBars(a); react(a); log.hits.push({ t: +now.toFixed(3), by: by.side + by.i, at: a.side + a.i, drew: by.shown, took: a.shown, dmg });
    a.flash = 1; shake = Math.max(shake, opt.shake || 4); hitStop(opt.stop || .08); const dir = a.side === 'k' ? -1 : 1, push = (opt.push || 44) * a.sc;
    tween(.1, p => { a.x = dir * lerp(0, push, out3(p)); a.rot = dir * lerp(0, 5, out3(p)); }).then(() => tween(.36, p => { a.x = dir * lerp(push, 0, io(p)); a.rot = dir * lerp(5, 0, io(p)); }));
    tween(.22, p => { a.flash = 1 - p; }); if (a.hp <= 0 && !a.dead) { a.dead = true; knockout(a); }
  }
  async function knockout(a) {
    await wait(.25); const [cx, cy] = chest(a); hitStop(.3); view.push(a.W, 1); shake = Math.max(shake, 10); speedLines(cx, cy);
    $('flash').style.opacity = .4; tween(.35, p => { $('flash').style.opacity = String(.4 * (1 - p)); });
    const d = document.createElement('div'); d.className = 'kos cond'; d.textContent = 'K.O.!'; d.style.cssText = `left:${cx}px;top:${cy - 40}px`; $('pops').appendChild(d); wait(1.4).then(() => d.remove());
    log.kos[a.side]++; a.card.classList.add('dead'); pips();
    await swap(a, 'defeat', [a.p === 'recoil' ? 'recoil-defeat' : 'idle-defeat']);
    const U = a.h.u; U.map2.value = tex[a.key + '-defeat-ko'];
    await tween(.7, p => { U.mixK.value = p; a.alpha = lerp(1, .8, p); }); show(a, 'defeat-ko'); U.mixK.value = 0; checkEnd();
  }
  function pips() { for (const [side, id] of [['k', 'tK'], ['s', 'tS']]) { const box = $(id).querySelector('.pips'); if (!box.children.length) for (let i = 0; i < 5; i++) box.appendChild(document.createElement('i')); units.filter(u => u.side === side).forEach((u, i) => box.children[i].classList.toggle('out', u.dead)); } }
  const alive = side => units.filter(u => u.side === side && !u.dead);
  function checkEnd() { if (over) return; const kd = !alive('k').length, sd = !alive('s').length; if (kd || sd) end(sd ? 'win' : 'loss'); }
  async function end(result, timeUp) { over = true; $('feat').classList.remove('in'); for (const u of units) u.card.classList.remove('act'); log.results.push({ round, result, t: +now.toFixed(2), timeUp: !!timeUp, kos: { ...log.kos } }); await wait(.6); banner(result, result === 'win' ? 'Victory' : 'Defeat', `${timeUp ? 'Time up · ' : ''}Dawn Knights ${alive('k').length} standing · Hexweavers ${alive('s').length}`); await wait(3.6); while (inflight) await wait(.1); banner(); reset(); }
  function banner(kind, text, sub) { const b = $('banner'); if (!kind) { b.className = ''; return; } b.className = 'on ' + kind; b.querySelector('.bt').textContent = text; b.querySelector('.bs').textContent = sub || ''; }
  function reset() { round++; for (const u of units) { Object.assign(u, { x: 0, y: 0, rot: 0, sx: 1, sy: 1, zs: 1, flash: 0, glow: 0, alpha: 1, lunge: 0, hp: u.max, charge: 0, dead: false, busy: false, guard: false, engaged: 0, last: -9 }); u.h.u.mixK.value = 0; u.card.classList.remove('dead', 'act'); setBars(u); show(u, 'idle'); } log.kos = { k: 0, s: 0 }; pips(); opening(); }
  async function opening() { over = true; started = false; $('round').textContent = 'Round ' + round; roundStart = now + 1.1; $('timer').textContent = ROUND_TIME; $('timer').classList.remove('low'); $('feat').className = $('feat').className.replace(' in', ''); await wait(.15); banner('call', 'Round ' + round + ' · Fight!'); await wait(.95); banner(); over = false; started = true; nextAt = now + .2; }

  // ---- moves (same drawings, order and timing as arena.html)
  async function palm(K, T) {
    const q = T.sc; await swap(K, 'windup', ['idle-windup']); await tween(.14, p => { K.x = lerp(0, -20 * K.sc, out3(p)); });
    // dash in 3D: end with the striking hand a hand's width short of the target, a step nearer the camera so the striker reads in front
    const reach = K.m.reach.strike * K.mpp + .29; K.lungeTo.set(T.W.x - reach, GROUND, T.W.z + .45); const x0 = K.x;
    await tween(.12, p => { const e = in2(p); K.lunge = e; K.x = lerp(x0, 0, e); show(K, p < .5 ? 'smear-windup-strike-1' : 'smear-windup-strike-2'); });
    show(K, 'strike'); const [hx, hy] = chest(T);
    slashFx(hx - 30 * q, hy, 230 * q, -2.2, 1.0, '#FFE27A'); burstFx(hx, hy, '#fff', 9, 110 * q, q); spark(hx, hy, 46, '#FFE27A', 900 * q, .5, 900 * q); ringFx(hx, hy, 30 * q, 260 * q, '#FFE27A', .4, 14 * q);
    view.burst(T.W, 0xffd36a, .45); hurt(T, DMG.palm, K, { shake: 6, stop: .095 }); pop(T.ux, T.uy - 700 * q, String(DMG.palm), '#FFE27A', 54);
    await wait(.3); await swap(K, 'recoil', ['strike-recoil']); T.engaged--;
    await tween(.3, p => { K.lunge = 1 - io(p); }); K.lunge = 0; await swap(K, 'idle', ['recoil-idle']);
  }
  async function aegis(K) { K.guard = true; domeFx(K); const [cx, cy] = [K.ux + 40 * K.sc, K.uy - 320 * K.sc]; ringFx(cx, cy, 40 * K.sc, 320 * K.sc, '#FFE27A', .5, 10 * K.sc); await swap(K, 'guard', ['idle-guard']); await tween(.3, p => { K.glow = out3(p); }); const t0 = now; while (K.guard && now - t0 < 3 && !K.dead) await wait(.05); K.guard = false; K.guardOff = now; if (K.dead) return; await tween(.3, p => { K.glow = 1 - p; }); await swap(K, 'idle', ['guard-idle']); }
  async function judgment(K, T) {
    const q = T.sc; spark(K.ux, K.uy - 90 * K.sc, 30, '#FFE27A', 260 * K.sc, .9, -500 * K.sc); await swap(K, 'charge', ['idle-charge']);
    await tween(.5, p => { K.glow = p; K.y = lerp(0, -10 * K.sc, out3(p)); });
    pillarFx(T.ux, T.uy + 10, q); await wait(.22); show(K, 'smear-charge-release'); await wait(.05); show(K, 'release');
    const [hx, hy] = chest(T); glowFlash(hx, hy, .85, q * 1.4); burstFx(hx, hy, '#fff', 14, 190 * q, q); ringFx(T.ux, T.uy - 150 * q, 40 * q, 420 * q, '#FFE27A', .6, 20 * q); spark(T.ux, T.uy - 230 * q, 90, '#FFE27A', 1300 * q, .7, 1100 * q);
    view.push(T.W, .7); view.burst(T.W, 0xffd36a, 1);
    hurt(T, DMG.judge, K, { shake: 12, stop: .15, push: 80 }); pop(T.ux, T.uy - 740 * q, String(DMG.judge), '#fff', 76); T.engaged--;
    await wait(.45); await tween(.3, p => { K.glow = 1 - p; K.y = lerp(-10 * K.sc, 0, io(p)); }); await swap(K, 'idle', ['release-idle']);
  }
  async function hex(S, Ts, storm) {
    const q = S.sc, hand = [S.ux - 130 * q, S.uy - 410 * q];
    runeFx(hand[0], hand[1], .95, q * (storm ? 1.5 : 1)); await swap(S, 'windup', ['idle-windup']); await tween(.46, p => { S.glow = p; });
    show(S, 'smear-windup-release-1'); await wait(SMEAR); show(S, 'smear-windup-release-2'); await wait(SMEAR); show(S, 'release');
    tween(.5, p => { S.glow = 1 - p; }); if (storm) view.push(S.W, .45);
    const shots = storm ? Ts.map((T, i) => [T, 0, [120, -90, 60][i]]) : [0, 1, 2].map(i => [Ts[0], i - 1, [120, -90, 40][i]]);
    let done = 0; const blocked = new Set(), dealt = new Map();
    await new Promise(res => shots.forEach(([T, row, bend], i) => wait(i * .11).then(() => {
      const tq = T.sc, guard = T.guard, [cx, cy] = chest(T), tx = guard ? T.ux + 260 * tq : cx, ty = (guard ? T.uy - 390 * tq : cy) + row * 70 * tq;
      const dist = Math.hypot(tx - hand[0], ty - hand[1]);
      orb(hand[0], hand[1], tx, ty, bend * q, .3 + dist / 3200, q, storm, () => {
        if (T.guard) { burstFx(tx, ty, '#FFE27A', 7, 80 * tq, tq); ringFx(tx, ty, 10 * tq, 90 * tq, '#fff', .25, 8 * tq); shake = Math.max(shake, 2); blocked.add(T); }
        else if (!T.dead) { const d = storm ? DMG.storm : DMG.bolt; burstFx(tx, ty, '#6FF0E0', 8, 90 * tq, tq); spark(tx, ty, 22, '#6FF0E0', 700 * tq, .45, 700 * tq); view.burst(T.W, 0x4ff0dc, storm ? .5 : .3); hurt(T, d, S, { shake: 3, stop: .045, push: 26 }); dealt.set(T, (dealt.get(T) || 0) + d); }
        if (++done === shots.length) res();
      });
    })));
    for (const T of blocked) { T.hp -= DMG.chip; setBars(T); T.guard = false; pop(T.ux + 60 * T.sc, T.uy - 720 * T.sc, 'Blocked', '#FFE27A', 40); if (T.hp <= 0 && !T.dead) { T.dead = true; knockout(T); } }
    for (const [T, d] of dealt) pop(T.ux, T.uy - 700 * T.sc, String(d), '#6FF0E0', storm ? 58 : 54);
    for (const T of Ts) T.engaged--;
    await wait(.2); if (S.p === 'release') await swap(S, 'idle', ['release-idle']); await wait(.15);
  }

  // ---- who acts next
  const free = u => !u.dead && !u.busy && !u.engaged;
  const targetable = u => !u.dead && !u.engaged && (!u.busy || u.guard);
  const pick = arr => arr[Math.floor(rand() * arr.length)];
  function act(u) {
    const foes = units.filter(v => v.side !== u.side && targetable(v)); if (!foes.length) return false;
    let move, Ts, big = false;
    if (u.side === 'k') { const guarded = u.lastMove === 'aegis'; if (u.charge >= 100) { move = 'Judgment'; big = true; Ts = [pick(foes)]; } else if (!guarded && rand() < .3) { move = 'Aegis'; Ts = []; } else { move = 'Palm Strike'; Ts = [pick(foes.filter(v => v.row === 'front').length && rand() < .6 ? foes.filter(v => v.row === 'front') : foes)]; } }
    else { if (u.charge >= 100 && foes.length >= 2) { move = 'Hex Storm'; big = true; Ts = foes.sort(() => rand() - .5).slice(0, 3); } else { move = 'Hex'; Ts = [pick(foes)]; } }
    u.busy = true; u.last = now; u.lastMove = move === 'Aegis' ? 'aegis' : 'x'; for (const T of Ts) T.engaged++; inflight++; log.actions++;
    if (big) u.charge = 0; setBars(u); feature(u, move, big);
    (async () => { if (move === 'Palm Strike') await palm(u, Ts[0]); else if (move === 'Aegis') await aegis(u); else if (move === 'Judgment') await judgment(u, Ts[0]); else await hex(u, Ts, move === 'Hex Storm'); if (!big && !u.dead) u.charge = Math.min(100, u.charge + (move === 'Aegis' ? CHARGE.guard : CHARGE.act)); setBars(u); u.busy = false; inflight--; if (featured === u) u.card.classList.remove('act'); })();
    return true;
  }
  function schedule() { if (over || !started || inflight >= 2 || now < nextAt) return; for (const side of lastSide === 'k' ? ['s', 'k'] : ['k', 's']) { const ready = units.filter(u => u.side === side && free(u)).sort((a, b) => (b.charge >= 100) - (a.charge >= 100) || a.last - b.last); if (ready.length) { const u = ready[0].charge >= 100 ? ready[0] : pick(ready.slice(0, 2)); if (act(u)) { lastSide = side; nextAt = now + .55 + rand() * .5; return; } } } nextAt = now + .1; }

  // ---- frame
  function tick(real, camPos) {
    let dt = real; if (stopLeft > 0) { stopLeft -= real; dt = 0; } now += dt;
    for (let i = tweens.length - 1; i >= 0; i--) { const w = tweens[i]; w.t += dt; const p = Math.min(1, w.t / w.dur); w.fn(w.ease(p)); if (p >= 1) { tweens.splice(i, 1); w.res(); } }
    schedule();
    if (started && !over) { const left = Math.max(0, Math.ceil(ROUND_TIME - (now - roundStart))); if (left !== tick.left) { tick.left = left; $('timer').textContent = left; $('timer').classList.toggle('low', left <= 10); } if (left === 0) { const hk = alive('k').reduce((n, u) => n + u.hp / u.max, 0), hs = alive('s').reduce((n, u) => n + u.hp / u.max, 0); end(hk >= hs ? 'win' : 'loss', true); } }
    for (const u of units) pose(u, camPos);
    shake *= Math.pow(.0009, real); if (shake < .3) shake = 0;
    if (fxs.length || parts.length || tick.dirty) {
      g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, FXC.width, FXC.height); g.setTransform(FXR, 0, 0, FXR, 0, 0);
      for (let i = fxs.length - 1; i >= 0; i--) { const f = fxs[i]; f.t += dt; const p = Math.min(1, f.t / f.dur); g.globalCompositeOperation = f.over ? 'source-over' : 'lighter'; g.save(); const gone = f.draw(p); g.restore(); if (p >= 1 || gone === true) { fxs.splice(i, 1); if (f.done) f.done(); } }
      g.globalCompositeOperation = 'lighter';
      for (let i = parts.length - 1; i >= 0; i--) { const q = parts[i]; q.l += dt; if (q.l >= q.m) { parts.splice(i, 1); continue; } q.vy += q.g * dt; q.vx *= 1 - 1.6 * dt; q.vy *= 1 - 1.6 * dt; q.x += q.vx * dt; q.y += q.vy * dt; const a = 1 - q.l / q.m; g.globalAlpha = q.st ? a : a * .8; g.fillStyle = g.strokeStyle = q.c; if (q.st) { g.lineWidth = q.s * a + .6; g.lineCap = 'round'; g.beginPath(); g.moveTo(q.x, q.y); g.lineTo(q.x - q.vx * .035, q.y - q.vy * .035); g.stroke(); } else { g.beginPath(); g.arc(q.x, q.y, q.s * (.4 + a * .6), 0, 6.283); g.fill(); } }
      g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; tick.dirty = fxs.length || parts.length;
    }
    return shake;
  }

  return {
    async load() { await Promise.all(Object.keys(IMG).filter(k => !/face|bust/.test(k)).map(k => load(k, IMG[k]))); for (const side of ['k', 's']) for (let i = 0; i < 5; i++) units.push(makeUnit(side, i)); pips(); for (const u of units) { show(u, 'idle'); setBars(u); } },
    measure, tick, opening, units,
    state: () => ({ now: +now.toFixed(2), round, over, started, ...log, units: units.map(u => ({ id: u.side + u.i, hp: u.hp, dead: u.dead, shown: u.shown, ux: Math.round(u.ux), uy: Math.round(u.uy), sc: +u.sc.toFixed(3) })) }),
  };
}
