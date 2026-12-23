// Sprite battlefield: draws the seeded battle (sim.js) with whichever art set is chosen. Switching art never touches the fight.
// Test hooks: ?manual (time moves only on __tick), ?seed=N, ?art=drawn|anime|repaint|3d|pose, ?finish=smooth|pixel, ?debug (fps)
import { ART, VIEW as V, UNITS } from './data.js';
import { createBattle } from './sim.js';
import { drawFrame, frameAt, loadAtlas, loadPoses, poseAt } from './atlas.js';
import { createFx } from './fx.js';

const $ = (id) => document.getElementById(id), Q = new URLSearchParams(location.search), reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const pick = (v, ok, d) => (ok.includes(v) ? v : d);
const opt = { art: pick(Q.get('art'), Object.keys(ART), 'drawn'), finish: pick(Q.get('finish'), ['smooth', 'pixel'], 'smooth') };
const front = () => ART[opt.art].front;
const cv = $('cv'), g = cv.getContext('2d'); let K = 1, seed = +(Q.get('seed') || 3), round = 1, S, set = null, slow = false, stop = 0, shake = 0, view = {}, errors = 0;

let muted = true;
window.SoundConfig = { muted, isMuted: () => muted, noUI: true, set1() {} };
const snd = import('../audio/sound.js').then(() => { window.Sound.setSet(2); });
const play = (id, x, far) => window.Sound?.play(id, { pan: x / 720 - 1, far: far || 0 });

function fit() {
  const w = $('fit').clientWidth, h = $('fit').clientHeight, s = Math.min(w / 1440, h / 810); $('stage').style.transform = `scale(${s}) translate(-50%,-50%)`;
  const dpr = Math.min(2, devicePixelRatio || 1); K = Math.max(0.5, Math.min(2, s * dpr)); cv.width = Math.round(1440 * K); cv.height = Math.round(810 * K);
}
addEventListener('resize', fit);

// ---- art
const wantPixel = () => opt.finish === 'pixel' || !ART[opt.art].finishes.includes('smooth');
async function loadSet() {
  const a = ART[opt.art];
  if (opt.art === 'pose') { const [k, m] = await Promise.all([loadPoses(a.knight), loadPoses(a.mage)]); return { pose: true, knight: k, sword: k, mage: m }; }
  const f = wantPixel() ? 'pixel' : 'smooth', two = (n) => Promise.all(['blue', 'red'].map((t) => loadAtlas(`${n}-${f}-${t}`)));
  const [m, k] = await Promise.all([two(a.mage), two(a.knight)]);
  return { mage: m, knight: k, sword: k };
}
let tok = 0;
async function useArt() {
  const t = ++tok; sync(); if (!set) $('load').hidden = false; else $('load').hidden = true;
  try { const s = await loadSet(); if (t !== tok) return; set = s; } catch (e) { errors++; console.error(e.message); return; }
  $('load').style.display = 'none'; window.__loaded = true;
}
function newFight() { S = createBattle(seed, front()); view = {}; for (const u of S.units) view[u.id] = { flash: 0, hp: 1, dust: 0, lt: 0 }; fx.clear(); stop = shake = 0; $('round').textContent = 'Round ' + round; pips(); banner('Round ' + round, 1.2); }
let banT = 0; function banner(text, dur) { const b = $('banner'); b.textContent = text; b.classList.remove('on'); void b.offsetWidth; b.classList.add('on'); banT = dur; }
function pips() { document.querySelectorAll('.pips').forEach((box, side) => { while (box.children.length < 5) box.append(document.createElement('i')); const dead = S.units.filter((u) => u.side === side && u.st === 'dead').length; [...box.children].forEach((c, i) => c.classList.toggle('out', side ? i < dead : i >= 5 - dead)); }); }

// ---- drawing
const depth = (y) => { const k = Math.max(0, Math.min(1, (y - V.depthY[0]) / (V.depthY[1] - V.depthY[0]))); return V.depth[0] + (V.depth[1] - V.depth[0]) * k; };
const tall = (u) => { const s = set.pose ? V.poseStand * V.pose * (UNITS[u.kind].ranged ? 1 : 1) : 0; if (set.pose) return s * depth(u.y); const a = set[u.kind][u.side]; return a.pixel ? (a.stand * pixelK()) / K : a.stand * V.smooth * depth(u.y); };
const pixelK = () => Math.max(1, Math.round(V.pixelZoom * K));
const chest = (u) => [u.x, u.y - tall(u) * 0.48];
const fx = createFx(g, reduce);
const scratch = document.createElement('canvas'), sg = scratch.getContext('2d');
function current(u) {   // which frame of the sheet this unit shows now
  const a = set[u.kind][u.side], T = S.t + u.id * 0.31;
  if (u.st === 'dead') return frameAt(a, 'defeat', u.t); if (u.st === 'flinch') return frameAt(a, 'flinch', u.t);
  if (u.st === 'attack') return frameAt(a, 'attack', u.t, u.d.hit, u.d.total);
  if (u.st === 'enter') return frameAt(a, 'walk', T); if (u.moving) return frameAt(a, a.anims.run ? 'run' : 'walk', T * (a.anims.run ? 1 : 1.5));
  return frameAt(a, 'idle', T);
}
function sprite(u, x, y, flash) {
  const flip = u.dir < 0;
  const put = (G, X, Y) => {
    if (set.pose) { const P = set[u.kind], n = poseAt(P, u), k = ((V.poseStand * V.pose * depth(u.y)) / P.m.height.idle) * K, hop = u.moving ? Math.abs(Math.sin(u.t * 9)) * -7 * K : 0, lean = u.moving ? 0.07 : 0; G.save(); G.translate(X, Y + hop); if (flip) G.scale(-1, 1); G.rotate(lean); if (P.face < 0) G.scale(-1, 1); G.imageSmoothingQuality = 'high'; G.scale(1, 1 + Math.sin(S.t * 1.9 + u.id) * 0.006); G.drawImage(P.ims[n], -P.m.anchorX * k, -P.m.groundY * k, P.m.w * k, P.m.h * k); G.restore(); return; }
    const a = set[u.kind][u.side], f = current(u);
    drawFrame(G, a, f, X, Y, a.pixel ? pixelK() : V.smooth * depth(u.y) * K, flip);
  };
  if (flash > 0.05) {   // hit flash: the same frame, whitened, on a small side canvas
    const R = Math.ceil(420 * K); if (scratch.width !== R * 2) scratch.width = scratch.height = R * 2; sg.globalCompositeOperation = 'source-over'; sg.clearRect(0, 0, R * 2, R * 2); put(sg, R, Math.round(R * 1.5)); sg.globalCompositeOperation = 'source-atop'; sg.fillStyle = `rgba(255,255,255,${flash * 0.85})`; sg.fillRect(0, 0, R * 2, R * 2); g.drawImage(scratch, Math.round(x * K) - R, Math.round(y * K) - Math.round(R * 1.5));
  } else put(g, x * K, y * K);
}
function draw(dt) {
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); if (!set) return;
  const jx = shake && !reduce ? (Math.random() - 0.5) * 2 * shake : 0, jy = shake && !reduce ? (Math.random() - 0.5) * 2 * shake : 0;
  g.setTransform(K, 0, 0, K, jx * K, jy * K);
  for (const u of S.units) {
    let k = depth(u.y) * (set.pose ? 1.25 : 1), x = u.x, y = u.y, w = 48 * k; if (!set.pose) { const a = set[u.kind][u.side], z = a.pixel ? pixelK() / K : V.smooth * k, [sx, sw, sy] = a.shadow[current(u)]; x += sx * z * u.dir; w = sw * z; y += sy * z; }
    g.globalAlpha = u.st === 'dead' ? 0.6 : 1; g.fillStyle = 'rgba(10,12,20,.42)'; g.beginPath(); g.ellipse(x, y, w, w * 0.22, 0, 0, 6.283); g.fill(); if (u.st !== 'dead') { g.strokeStyle = u.side ? '#FF6B63' : '#7FB0FF'; g.lineWidth = 2.5; g.globalAlpha = 0.75; g.stroke(); } }
  g.globalAlpha = 1;
  for (const u of [...S.units].sort((a, b) => (a.st === 'dead' ? 0 : 1) - (b.st === 'dead' ? 0 : 1) || a.y - b.y)) {
    const v = view[u.id]; g.setTransform(1, 0, 0, 1, jx * K, jy * K); if (u.st === 'dead') g.globalAlpha = Math.max(0.55, 1 - Math.max(0, u.t - 1) * 0.5); sprite(u, u.x, u.y, v.flash); g.globalAlpha = 1; g.setTransform(K, 0, 0, K, jx * K, jy * K);
    if (u.moving && !reduce) { v.dust -= dt; if (v.dust <= 0 && u.st !== 'enter') { fx.dust(u.x - u.dir * 14, u.y); v.dust = 0.12; } }
    if (u.st !== 'dead') { const w = 74, x = u.x - w / 2, y = u.y - tall(u) - 15, p = Math.max(0, u.hp / u.d.hp); v.hp += (p - v.hp) * Math.min(1, dt * 5);
    g.fillStyle = '#0A0C24'; g.fillRect(x - 3, y - 3, w + 6, 13); g.fillStyle = '#fff'; g.fillRect(x, y, w * v.hp, 7); g.fillStyle = u.side ? '#EE5A57' : '#4F86F5'; g.fillRect(x, y, w * p, 7); }
  }
  for (const b of S.bolts) { const p = Math.min(1, b.t / b.from.d.bolt), h0 = tall(b.from) * 0.42, [tx, ty] = chest(b.to), x0 = b.x0 + b.from.dir * 70, x = x0 + (tx - x0) * p, y = b.y0 - h0 + (ty - b.y0 + h0) * p - Math.sin(p * 3.14) * 46; fx.bolt(x, y, set.pose ? '#6FF0E0' : '#9CF05A', '#fff'); }
  fx.draw(dt);
}
function react(e) {
  const by = S.units[e.by], at = S.units[e.at];
  if (e.type === 'swing') play(e.kind === 'mage' ? 'spell_windup' : 'swing', by.x);
  else if (e.type === 'cast') { play('spell_cast', by.x); fx.ring(by.x + by.dir * 70, by.y - tall(by) * 0.42, 6, 46, set.pose ? '#6FF0E0' : '#9CF05A', 0.3, 6); }
  else if (e.type === 'hit') {
    const [x, y] = chest(at), mage = e.kind === 'mage', col = mage ? (set.pose ? '#6FF0E0' : '#9CF05A') : '#FFE27A'; view[e.at].flash = 1;
    if (mage) { fx.burst(x, y, col, 8, 34); fx.spark(x, y, 26, col, 260, 0.45, 300); fx.ring(x, y, 8, 60, col, 0.3, 6); } else { fx.slash(x - by.dir * 12, y, e.crit ? 92 : 68, by.dir, col); fx.burst(x, y, '#fff', e.crit ? 13 : 8, e.crit ? 58 : 36); fx.spark(x, y, e.crit ? 60 : 32, col, e.crit ? 430 : 300, 0.5, 420); if (e.crit) fx.ring(x, y, 12, 120, '#fff', 0.4, 9); }
    fx.pop(at.x, at.y - tall(at) - 8, e.crit ? e.dmg + '!' : String(e.dmg), e.crit ? '#FFE27A' : '#fff', e.crit ? 54 : 34);
    play(mage ? 'spell_hit' : e.crit || e.kind === 'sword' ? 'sword_strike' : 'palm_strike', x); play('flinch', x); stop = Math.max(stop, reduce ? 0 : e.ko ? V.stop.ko : e.crit ? V.stop.crit : V.stop.hit); shake = Math.max(shake, e.ko ? V.shake.ko : e.crit ? V.shake.crit : V.shake.hit);
    log.hits.push({ t: +e.t.toFixed(3), by: e.by, at: e.at, kind: e.kind, drew: drew(by), took: at.st, dmg: e.dmg });
    if (e.ko) { play('knockout', x); fx.pop(at.x, at.y - tall(at) * 0.55, 'K.O.', '#FFE27A', 46); pips(); }
  } else if (e.type === 'end') { banner((e.winner ? 'Red' : 'Blue') + ' wins', 3); play('win', 720); log.ends.push({ t: e.t, winner: e.winner }); }
}
const log = { hits: [], ends: [] };
const drew = (u) => { if (set.pose) return poseAt(set[u.kind], u); if (u.st !== 'attack') return u.st; const a = set[u.kind][u.side]; return 'attack' + (frameAt(a, 'attack', u.t, u.d.hit, u.d.total) - a.anims.attack.first) + '/' + a.anims.attack.hit; };
function tick(real) {
  if (!set) return; let dt = real * (slow ? 0.25 : 1); if (stop > 0) { stop -= real; dt = 0; }
  S.advance(dt); for (const e of S.take()) react(e);
  for (const v of Object.values(view)) v.flash = Math.max(0, v.flash - real * 6);
  shake *= Math.pow(0.0009, real); if (shake < 0.3) shake = 0;
  if (banT > 0) { banT -= real; if (banT <= 0) $('banner').classList.remove('on'); }
  if (S.finished) { round++; seed++; newFight(); }
  draw(dt);
  if (!reduce) { tick.far = (tick.far || 0) + real; $('bgFar').style.transform = `translate(${(Math.sin(tick.far * 0.11) * 7).toFixed(1)}px,0) scale(1.01)`; }
}

// ---- controls
for (const [id, a] of Object.entries(ART)) { const b = document.createElement('button'); b.dataset.v = id; b.textContent = a.label; $('gArt').append(b); }
function sync() {
  for (const [grp, key] of [['gArt', 'art'], ['gFin', 'finish']]) $(grp).querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String((key === 'finish' && opt.art !== 'pose' ? (wantPixel() ? 'pixel' : 'smooth') : opt[key]) === b.dataset.v)));
  $('gFin').querySelectorAll('button').forEach((b) => { b.disabled = !ART[opt.art].finishes.includes(b.dataset.v); if (opt.art === 'pose') b.setAttribute('aria-pressed', 'false'); });
}
const on = (grp, key, also) => $(grp).addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b || b.disabled) return; const was = opt[key]; opt[key] = b.dataset.v; window.Sound?.play('button'); also?.(was); useArt(); });
on('gArt', 'art', (was) => { if (ART[was].front !== front()) { set = null; newFight(); } });   // same kinds of unit: the fight carries on; the anime set brings its own fighters
on('gFin', 'finish');
$('slow').onclick = () => { slow = !slow; $('slow').setAttribute('aria-pressed', String(slow)); };
$('again').onclick = () => { seed++; round = 1; newFight(); };
$('mute').onclick = () => { muted = !muted; window.Sound?.unlock(); window.Sound?.setMuted(muted); $('mute').textContent = muted ? 'Sound off' : 'Sound on'; $('mute').setAttribute('aria-pressed', String(!muted)); };

fit(); newFight(); useArt(); snd.catch(() => {});
let last = performance.now(), fps = 60;
requestAnimationFrame(function frame(t) { requestAnimationFrame(frame); const real = Math.min(0.05, (t - last) / 1000); if (t > last) fps += (1000 / (t - last) - fps) * 0.05; last = t; if (!Q.has('manual')) tick(real); if (dbg) dbg.textContent = fps.toFixed(0) + ' fps'; });
let dbg = null; if (Q.has('debug')) { dbg = document.createElement('div'); dbg.style.cssText = 'position:fixed;left:8px;top:8px;z-index:9;padding:4px 8px;background:#000a;color:#0f0;font:600 14px monospace'; document.body.append(dbg); }
window.__tick = tick;
window.__state = () => ({ loaded: !!window.__loaded && !!set, opt: { ...opt }, round, t: S.t, over: S.over, errors, fps, units: S.units.map((u) => ({ id: u.id, kind: u.kind, st: u.st, hp: u.hp, x: Math.round(u.x), y: Math.round(u.y), drew: set ? drew(u) : null })), hits: log.hits.slice(), ends: log.ends.slice() });
