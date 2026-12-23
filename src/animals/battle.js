// Animal battlefield: the sprite battlefield's fight rules, effects and sound, with five body shapes and individuals.
// Test hooks: ?manual (time moves only on __tick), ?seed=N, ?debug (fps)
import { BATTLE, CLEAR, FIGHTERS, FOCUS, TEAMS, UNITS, VIEW as V, scaleOf } from './data.js';
import { createBattle } from '../sprites/sim.js';
import { frameAt } from '../sprites/atlas.js';
import { createFx } from '../sprites/fx.js';
import { individual } from './genes.js';
import { drawUnit } from './draw.js';

const $ = (id) => document.getElementById(id), Q = new URLSearchParams(location.search), reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const cv = $('cv'), g = cv.getContext('2d'); let clear = Q.get('v') !== 'all', K = 1, seed = +(Q.get('seed') || 1), round = 1, S, slow = false, stop = 0, shake = 0, view = {}, errors = 0; const art = [];
const cam = { z: 1, x: 720, y: 500 }; let field = 0; const VENOM = '#D9F25A', sprays = [];
let muted = true; window.SoundConfig = { muted, isMuted: () => muted, noUI: true, set1() {} };
import('../audio/sound.js').then(() => window.Sound.setSet(2)).catch(() => {});
const play = (id, x) => window.Sound?.play(id, { pan: x / 720 - 1, far: 0 });
function fit() { const w = $('fit').clientWidth, h = $('fit').clientHeight, s = Math.min(w / 1440, h / 810); $('stage').style.transform = `scale(${s}) translate(-50%,-50%)`; K = Math.max(0.5, Math.min(2, s * Math.min(3, devicePixelRatio || 1))); cv.width = Math.round(1440 * K); cv.height = Math.round(810 * K); }
addEventListener('resize', fit);

function newFight() { S = createBattle(seed, '', { units: UNITS, battle: BATTLE, teams: TEAMS, duel: true, focus: clear ? { ...FOCUS } : null }); cam.z = 1; field = 0; view = {}; for (const u of S.units) view[u.id] = { flash: 0, hp: 1, dust: 0, wet: 0, lit: 1 }; fx.clear(); sprays.length = 0; stop = shake = 0; $('round').textContent = 'Round ' + round; pips(); banner('Round ' + round, 1.2); }
let banT = 0; function banner(text, dur) { const b = $('banner'); b.textContent = text; b.classList.remove('on'); void b.offsetWidth; b.classList.add('on'); banT = dur; }
function pips() { document.querySelectorAll('.pips').forEach((box, side) => { while (box.children.length < 5) box.append(document.createElement('i')); const dead = S.units.filter((u) => u.side === side && u.st === 'dead').length; [...box.children].forEach((c, i) => c.classList.toggle('out', side ? i < dead : i >= 5 - dead)); }); }

const depth = (y) => V.depth[0] + (V.depth[1] - V.depth[0]) * Math.max(0, Math.min(1, (y - V.depthY[0]) / (V.depthY[1] - V.depthY[0])));
const air = (u) => (u.kind === 'eagle' ? 60 : 0);   // a flyer passes in front of an elephant beside it, never behind
const px = (u) => depth(u.y) * scaleOf(u.kind, FIGHTERS[u.id].gene);   // stage pixels per art pixel
const top = (u) => u.d.top * px(u), chest = (u) => [u.x, u.y - u.d.chest * px(u)];
const mouth = (u) => { const [mx, my] = u.d.mouth; return [u.x + u.dir * mx * px(u), u.y - my * px(u)]; };
const fx = createFx(g, reduce), scratch = document.createElement('canvas'), sg = scratch.getContext('2d');
// Signature moves reuse the drawn frames: how far the animal is from its place, and which frame shows, while it winds up
const smooth = (p) => { p = Math.max(0, Math.min(1, p)); return p * p * (3 - 2 * p); };
function move(u, back = 0) {   // back: seconds ago, for the trail
  const o = { x: 0, y: 0, turn: false, frame: null, trail: false }, a = art[u.id], t = u.t - back; if (u.st !== 'attack' || !u.sig) return o;
  const { hit, total } = u.d, pre = u.d.sig.pre, T = t + pre;
  if (u.kind === 'cheetah') { const go = hit - 0.13; if (t < go) { const half = 0.62, away = T < half, p = away ? smooth(T / half) : 1 - Math.pow((T - half) / (pre + go - half), 1.6); o.x = -u.dir * 160 * p; o.turn = away; o.trail = !away; o.frame = frameAt(a, 'move', T * (away ? 1 : 1.3)); } }
  else if (u.kind === 'eagle') { const p = t < 0.12 ? smooth(T / 0.85) : 1 - Math.pow((t - 0.12) / (hit - 0.12), 1.7); if (t < hit) { o.y = -300 * p; o.x = -u.dir * 110 * p; o.trail = t > 0.12; if (t < 0) o.frame = frameAt(a, 'idle', T * 1.5); } }
  else if (u.kind === 'frog') { if (t < 0) { const p = T / pre, q = Math.max(0, (p - 0.2) / 0.8); o.y = -210 * Math.sin(q * Math.PI); o.x = -u.dir * 60 * Math.sin(q * Math.PI); o.trail = q > 0; o.frame = frameAt(a, 'move', p < 0.2 ? 0.1 : 0.2 + q * 0.29); } }
  else o.frame = frameAt(a, 'attack', T, hit + pre, total + pre);
  return o;
}
function current(u) {
  const a = art[u.id], T = S.t + u.id * 0.31, m = move(u); if (m.frame != null) return m.frame;
  if (u.st === 'dead') return frameAt(a, 'defeat', u.t); if (u.st === 'flinch') return frameAt(a, 'flinch', u.t);
  if (u.st === 'attack') return frameAt(a, 'attack', u.t, u.d.hit, u.d.total);
  return frameAt(a, u.moving ? 'move' : 'idle', T);
}
const LIT = (u) => (clear ? view[u.id].lit : 1);
function sprite(u, flash) {
  const a = art[u.id], m = move(u), k = px(u) * K, X = (u.x + m.x) * K, Y = (u.y + m.y) * K, flip = (u.dir < 0) !== m.turn, dark = CLEAR.dim * (1 - LIT(u)), f = current(u);
  if (m.trail && !reduce) for (const b of [0.1, 0.05]) { const o = move(u, b); g.globalAlpha = b > 0.07 ? 0.16 : 0.3; drawUnit(g, a, f, (u.x + o.x) * K, (u.y + o.y) * K, k, flip, 0); g.globalAlpha = 1; }
  const tint = flash > 0.05 ? `rgba(255,255,255,${flash * (u.kind === 'elephant' ? 0.45 : 0.8)})` : dark > 0.02 ? `rgba(12,16,34,${dark})` : view[u.id].wet > 0 ? `rgba(205,240,70,${Math.min(0.1, view[u.id].wet * 0.4)})` : null;
  if (!tint) return drawUnit(g, a, f, X, Y, k, flip, S.t + u.id);
  const side = Math.ceil(Math.max(a.anchorX, a.w - a.anchorX) * k) + 2, W = side * 2, up = Math.ceil(a.groundY * k) + 2, H = up + Math.ceil((a.h - a.groundY) * k) + 2;   // only as big as the animal
  if (scratch.width < W || scratch.height < H) { scratch.width = Math.max(scratch.width, W); scratch.height = Math.max(scratch.height, H); }
  sg.globalCompositeOperation = 'source-over'; sg.clearRect(0, 0, W + 1, H + 1); drawUnit(sg, a, f, side, up, k, flip, S.t + u.id); sg.globalCompositeOperation = 'source-atop'; sg.fillStyle = tint; sg.fillRect(0, 0, W, H); g.drawImage(scratch, 0, 0, W, H, X - side, Y - up, W, H);
}
function venom(b) {   // an uneven spray on a high arc, big drops in front and fine mist behind; the front arrives exactly on the hit
  const T = b.from.d.bolt, [x0, y0] = b.at, [x1, y1] = chest(b.to), far = Math.abs(x1 - x0), rise = 26 + Math.min(120, far * 0.13), n = b.from.sig ? 46 : 26, r = (i, k) => { const v = Math.sin(i * k + b.seed * 7) * 43758.5; return v - Math.floor(v); };
  for (let i = n; i >= 0; i--) {
    const late = Math.pow(i / n, 1.4) * 0.15 + (i ? r(i, 78.2) * 0.02 : 0), at = (t) => { const q = (t - late) / T, w = (r(i, 12.9) - 0.5) * (10 + 30 * i / n) * q; return [x0 + (x1 - x0) * q, y0 + (y1 - y0) * q - Math.sin(q * 3.14) * rise + w]; }, q = (b.t - late) / T; if (q < 0 || q > 1) continue;
    const [x, y] = at(b.t), [bx, by] = at(b.t - 0.012), s = (b.from.sig ? 1.35 : 1) * (i < 5 ? 6.2 : 3.6) * (1 - 0.55 * i / n) * (0.7 + 0.6 * r(i, 39.4)), len = Math.min(3, 1 + Math.hypot(x - bx, y - by) / 14), an = Math.atan2(y - by, x - bx);
    g.fillStyle = 'rgba(62,76,14,.75)'; g.beginPath(); g.ellipse(x, y, s * len + 1.8, s + 1.6, an, 0, 6.3); g.fill(); g.fillStyle = i < 3 ? '#F6FFB0' : VENOM; g.beginPath(); g.ellipse(x, y, s * len, s, an, 0, 6.3); g.fill();
  }
}
function draw(dt) {
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); if (!window.__loaded) return;
  const j = () => (shake && !reduce ? (Math.random() - 0.5) * 2 * shake : 0), jx = j(), jy = j(), stage = () => g.setTransform(K, 0, 0, K, jx * K, jy * K); stage();
  if (clear) look(dt);
  for (const u of S.units) { const z = px(u), [sx, sw, sy] = art[u.id].shadow[current(u)]; const m = move(u), hi = 1 + Math.min(0.5, -m.y / 600); g.globalAlpha = u.st === 'dead' ? 0.6 : 1; g.fillStyle = 'rgba(30,22,14,.4)'; g.beginPath(); g.ellipse(u.x + m.x + sx * z * u.dir, u.y + sy * z, (sw * z) / hi, (sw * z * 0.2) / hi, 0, 0, 6.283); g.fill(); if (u.st !== 'dead') { g.strokeStyle = u.side ? '#FF6B63' : '#7FB0FF'; g.lineWidth = clear ? 2 + 2.5 * LIT(u) : 2.5; g.globalAlpha = clear ? 0.35 + 0.65 * LIT(u) : 0.8; g.stroke(); } }
  g.globalAlpha = 1; const order = [...S.units].sort((a, b) => (a.st === 'dead' ? 0 : 1) - (b.st === 'dead' ? 0 : 1) || a.y + air(a) - b.y - air(b));
  for (const u of order) {
    const v = view[u.id]; g.setTransform(1, 0, 0, 1, jx * K, jy * K); if (u.st === 'dead') g.globalAlpha = Math.max(0.6, 1 - Math.max(0, u.t - 1) * 0.5); sprite(u, v.flash); g.globalAlpha = 1; stage(); v.wet = Math.max(0, v.wet - dt * 0.6); if (v.wet > 0 && !reduce && Math.random() < dt * 22) { const [cx, cy] = chest(u); fx.spark(cx + (Math.random() - 0.5) * u.d.half, cy + (Math.random() - 0.3) * 40, 2, VENOM, 30, 0.5, 520); }
    if (u.moving && u.st !== 'enter' && !reduce && u.d.dust !== false) { v.dust -= dt; if (v.dust <= 0) { fx.dust(u.x - u.dir * u.d.half * 0.5, u.y); v.dust = 0.12; } }
  }
  const put = [];
  for (const u of order.slice().reverse()) if (u.st !== 'dead') {   // bars and names above every animal, so a frog's is never hidden behind an elephant
    const v = view[u.id], lit = LIT(u), w = (u.d.bar || 74) * (clear ? 0.72 + 0.5 * lit : 1), bh = clear ? 5 + 5 * lit : 7, mv = move(u), ux = u.x + mv.x, x = ux - w / 2, p = Math.max(0, u.hp / u.d.hp); v.hp += (p - v.hp) * Math.min(1, dt * 5);
    let y = u.y + mv.y - top(u) - 14; for (let i = 0; i < 4; i++) for (const q of put) if (Math.abs(q[0] - u.x) < (q[2] + w) / 2 + 8 && Math.abs(q[1] - y) < 33) y = q[1] - 33; put.push([u.x, y, w]); v.y = v.y == null ? y : v.y + (y - v.y) * Math.min(1, dt * (mv.y ? 40 : 10)); y = v.y;   // two labels never sit on each other
    g.fillStyle = '#0A0C24'; g.globalAlpha = clear ? 0.6 + 0.4 * lit : 1; g.fillRect(x - 3, y - 3, w + 6, bh + 6); g.fillStyle = '#fff'; g.fillRect(x, y, w * v.hp, bh); g.fillStyle = u.side ? '#EE5A57' : '#4F86F5'; g.fillRect(x, y, w * p, bh);
    g.globalAlpha = clear ? lit : 1; const f = FIGHTERS[u.id]; g.font = `800 ${clear ? 25 : 19}px "Barlow Condensed","Arial Narrow",sans-serif`; g.textAlign = 'center'; g.lineJoin = 'round'; g.lineWidth = 5; g.strokeStyle = '#0A0C24'; g.strokeText(f.name, ux, y - 8); g.fillStyle = f.gene?.top ? '#FFE27A' : '#fff'; g.fillText(f.name, ux, y - 8); g.globalAlpha = 1;
  }
  for (const b of S.bolts) if (!b.seen) { b.seen = true; sprays.push({ from: b.from, to: b.to, at: mouth(b.from), t: b.t - dt, seed: S.t }); }
  for (let i = sprays.length - 1; i >= 0; i--) { const b = sprays[i]; b.t += dt; if (b.t > b.from.d.bolt + 0.16) sprays.splice(i, 1); else venom(b); }
  fx.draw(dt); if (clear) callout();
}
function look(dt) {   // light on the pair that is acting, the rest and the field a little darker; a gentle push in for a signature move
  const F = S.focus, live = F && !S.over, e = Math.min(1, dt * CLEAR.ease), sig = live && F.by.st === 'attack' && F.by.sig;
  for (const u of S.units) { const on = !live || (u !== F.by && u !== F.at ? 0 : 1); view[u.id].lit += ((on ? 1 : 0) - view[u.id].lit) * e; }
  field += ((live ? CLEAR.field : 0) - field) * e; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = `rgba(12,14,34,${field})`; g.fillRect(0, 0, cv.width, cv.height); g.setTransform(K, 0, 0, K, 0, 0);
  if (reduce) return; const s = Math.min(1, dt * 4); const near = F && Math.abs(F.by.x - F.at.x) < 520; cam.z += ((sig && near ? CLEAR.zoom : 1) - cam.z) * s; if (F) { cam.x += ((F.by.x + F.at.x) / 2 - cam.x) * s; cam.y += ((F.by.y + F.at.y) / 2 - 130 - cam.y) * s; }
  for (const id of ['bgGround', 'rays', 'shade', 'cv']) { const el = $(id); el.style.transformOrigin = `${cam.x - el.offsetLeft}px ${cam.y - el.offsetTop}px`; el.style.transform = cam.z > 1.002 ? `scale(${cam.z.toFixed(4)})` : ''; }
}
function callout() {   // the name of a signature move, above the animal using it
  const u = S.focus?.by; if (!u || u.st !== 'attack' || !u.sig || S.over) return; const T = u.t + u.d.sig.pre, p = Math.min(1, T / 0.18), s = 0.6 + 0.4 * p + 0.15 * Math.sin(p * Math.PI);
  const [cx, cy] = u.kind === 'eagle' ? [u.x, u.y + 46] : u.kind === 'frog' ? [u.x - u.dir * 185, u.y - 50] : [u.x, u.y - top(u) - 78];   // clear of the path of a dive or a leap
  g.save(); g.translate(Math.max(230, Math.min(1210, cx)), cy); g.scale(s, s); g.globalAlpha = p; g.font = 'italic 800 50px "Barlow Condensed","Arial Narrow",sans-serif'; g.textAlign = 'center'; g.lineJoin = 'round'; g.lineWidth = 11; g.strokeStyle = '#0A0C24'; g.strokeText(u.d.sig.name.toUpperCase(), 0, 0); g.fillStyle = u.side ? '#FF9A92' : '#A9C6FF'; g.fillText(u.d.sig.name.toUpperCase(), 0, 0); g.restore();
}
function react(e) {
  const by = S.units[e.by], at = S.units[e.at];
  if (e.type === 'swing') { if (e.kind !== 'cobra') play('swing', by.x); }
  else if (e.type === 'cast') { const [x, y] = mouth(by); play('swing', by.x); fx.spark(x, y, 14, VENOM, 170, 0.3, 300); }
  else if (e.type === 'hit') {
    const [x, y] = chest(at), k = e.kind, col = '#FFE27A', big = k === 'elephant' ? 1.35 : k === 'frog' ? 0.62 : 1; view[e.at].flash = 1;
    if (k === 'cobra') { view[e.at].wet = 0.9; fx.spark(x, y, 44, VENOM, 260, 0.5, 620); fx.ring(x, y, 6, 44, VENOM, 0.25, 5); }
    else if (k === 'elephant') { if (clear && e.crit) { const fx0 = by.x + by.dir * by.d.half * 1.05; for (let i = -3; i < 4; i++) fx.dust(fx0 + i * 42, by.y + 4); fx.ring(fx0, by.y - 4, 20, 230, '#E9D3A0', 0.55, 14); } const gx = by.x + by.dir * by.d.half * 1.05; fx.ring(gx, by.y - 8, 14, 84, '#E9D3A0', 0.4, 10); fx.burst(x, y, '#fff', 12, 60); fx.spark(gx, by.y - 6, 50, '#E9D3A0', 330, 0.5, 500); }
    else if (k === 'frog') { fx.burst(x, y, '#fff', 7, 30); fx.spark(x, y, 18, '#FFB0B8', 220, 0.35, 420); }
    else { for (const o of [-17, 0, 17]) fx.slash(x - by.dir * 12 + o * 0.7, y + o, (e.crit ? 76 : 56) * big, by.dir, col); fx.burst(x, y, '#fff', e.crit ? 13 : 8, e.crit ? 58 : 36); fx.spark(x, y, e.crit ? 60 : 32, col, e.crit ? 430 : 300, 0.5, 420); }
    if (e.crit) fx.ring(x, y, 12, 120, '#fff', 0.4, 9);
    if (!clear || e.crit || e.ko) fx.pop(at.x, at.y - top(at) - 72, e.crit ? e.dmg + '!' : String(e.dmg), e.crit ? '#FFE27A' : '#fff', e.crit ? 54 : 34);
    play(k === 'elephant' || e.crit ? 'sword_strike' : 'palm_strike', x); play('flinch', x); stop = Math.max(stop, reduce ? 0 : e.ko ? V.stop.ko : e.crit ? V.stop.crit : V.stop.hit); shake = Math.max(shake, e.ko ? V.shake.ko : e.crit || k === 'elephant' ? V.shake.crit : V.shake.hit);
    log.hits.push({ sig: !!by.sig, t: +e.t.toFixed(3), by: e.by, at: e.at, kind: k, drew: drew(by), dmg: e.dmg, gap: Math.round(Math.abs(by.x - at.x)) });
    if (e.ko) { play('knockout', x); fx.pop(at.x, at.y - top(at) * (clear ? 1 : 0.55) + (clear ? 6 : 0), 'K.O.', '#FFE27A', 46); pips(); }
  } else if (e.type === 'end') { banner((e.winner ? 'Red' : 'Blue') + ' wins', 3); play('win', 720); log.ends.push({ t: e.t, winner: e.winner }); }
}
const log = { hits: [], ends: [] };
const drew = (u) => { if (u.st !== 'attack') return u.st; const a = art[u.id]; return 'attack' + (current(u) - a.anims.attack.first) + '/' + a.anims.attack.hit; };
function tick(real) {
  if (!window.__loaded) return; let dt = real * (slow ? 0.25 : 1); if (stop > 0) { stop -= real; dt = 0; }
  S.advance(dt); for (const e of S.take()) react(e);
  for (const v of Object.values(view)) v.flash = Math.max(0, v.flash - real * 6);
  shake *= Math.pow(0.0009, real); if (shake < 0.3) shake = 0;
  if (banT > 0) { banT -= real; if (banT <= 0) $('banner').classList.remove('on'); }
  if (S.finished) { round++; seed++; newFight(); }
  draw(dt);
}
$('slow').onclick = () => { slow = !slow; $('slow').setAttribute('aria-pressed', String(slow)); };
for (const b of ['clear', 'all']) $(b).onclick = () => { clear = b === 'clear'; mode(); round = 1; newFight(); };
function mode() { $('clear').setAttribute('aria-pressed', String(clear)); $('all').setAttribute('aria-pressed', String(!clear)); if (!clear) for (const id of ['bgGround', 'rays', 'shade', 'cv']) $(id).style.transform = ''; }
mode();
$('again').onclick = () => { seed++; round = 1; newFight(); };
$('mute').onclick = () => { muted = !muted; window.Sound?.unlock(); window.Sound?.setMuted(muted); $('mute').textContent = muted ? 'Sound off' : 'Sound on'; $('mute').setAttribute('aria-pressed', String(!muted)); };

fit(); newFight();
(async () => { try { for (const f of FIGHTERS) { art.push(await individual(f.kind, f.gene, f.red)); await new Promise((r) => setTimeout(r)); } window.__loaded = true; $('load').style.display = 'none'; } catch (e) { errors++; console.error(e.message); } })();
let last = performance.now(), fps = 60, dbg = null; if (Q.has('debug')) { dbg = document.createElement('div'); dbg.style.cssText = 'position:fixed;left:8px;top:8px;z-index:9;padding:4px 8px;background:#000a;color:#0f0;font:600 14px monospace'; document.body.append(dbg); }
requestAnimationFrame(function frame(t) { requestAnimationFrame(frame); const real = Math.min(0.05, (t - last) / 1000); if (t > last) fps += (1000 / (t - last) - fps) * 0.05; last = t; if (!Q.has('manual')) tick(real); if (dbg) dbg.textContent = fps.toFixed(0) + ' fps'; });
window.__tick = tick;
window.__state = () => ({ act: S.focus && { kind: S.focus.by.kind, sig: !!S.focus.by.sig, st: S.focus.by.st }, loaded: !!window.__loaded, round, clear, t: S.t, over: S.over, errors, fps, units: S.units.map((u) => ({ id: u.id, kind: u.kind, side: u.side, st: u.st, pending: !u.hitDone, hp: u.hp, x: Math.round(u.x), y: Math.round(u.y) })), hits: log.hits.slice(), ends: log.ends.slice() });
