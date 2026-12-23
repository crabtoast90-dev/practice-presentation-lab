// Plays back a worked-out fight, one exchange at a time: a blow, its answer, then the next pair. The staging, light and effects are the animal battlefield's (src/animals/battle.js), which scored 4.7.
import { LOOK, SHOW as V, SPECIES } from './data.js';
import { frameAt } from '../sprites/atlas.js';
import { createFx } from '../sprites/fx.js';
import { drawUnit } from '../animals/draw.js';
import { artOf, drawToken, isTop, shape, sizeOf } from './art.js';
import { createWater } from './water.js';

const VENOM = '#D9F25A', BLOOD = '#FF7A6B', reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const smooth = (p) => { p = Math.max(0, Math.min(1, p)); return p * p * (3 - 2 * p); }, pic = (src) => new Promise((ok) => { const im = new Image(); im.onload = () => ok(im); im.onerror = () => ok(null); im.src = src; });
let backdrop = null;
async function makeBackdrop() {   // the zoo field with its light and shade, painted once
  if (backdrop) return backdrop; const [bg, rays] = await Promise.all([pic('animals/zoo.webp'), pic('arena/rays.webp')]), c = document.createElement('canvas'); c.width = 1440; c.height = 810; const g = c.getContext('2d'); g.fillStyle = '#5d7a3c'; g.fillRect(0, 0, 1440, 810); if (bg) g.drawImage(bg, 0, 0, 1440, 810); if (rays) { g.globalAlpha = 0.45; g.drawImage(rays, -200, -200, 1100, 900); g.globalAlpha = 1; }
  const s = g.createLinearGradient(0, 500, 0, 810); s.addColorStop(0, 'rgba(20,24,8,0)'); s.addColorStop(0.45, 'rgba(20,24,8,.2)'); s.addColorStop(1, 'rgba(10,12,36,.5)'); g.fillStyle = s; g.fillRect(0, 500, 1440, 310); return (backdrop = c);
}
export function createFightView(cv, { play = () => {}, onBanner = () => {}, onQueue = () => {}, onPips = () => {} } = {}) {
  const g = cv.getContext('2d'), fx = createFx(g, reduce), water = createWater(), scratch = document.createElement('canvas'), sg = scratch.getContext('2d');
  let U = [], byId = {}, res = null, script = null, wait = null, focus = null, T = 0, stop = 0, shake = 0, field = 0, fast = 1, done = null, over = false, bg = null; const cam = { x: 720, y: 405, z: 1 }, bolts = [], log = { hits: [], most: 0 };
  let W = 1, H = 1, dpr = 1, base = 1, K = 1, ox = 0, oy = 0;
  function fit() { W = cv.clientWidth || 1; H = cv.clientHeight || 1; dpr = Math.min(2, devicePixelRatio || 1); cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); base = Math.max(Math.min(W / 1440, H / 810), Math.min(H / 810, W / 660)); }

  async function load(fighters, result) {
    [bg] = await Promise.all([makeBackdrop(), water.load()]); const arts = await Promise.all(fighters.map((f) => artOf(f.animal, f.side === 1))); byId = {}; const place = new Map(); for (const s of [0, 1]) fighters.filter((f) => f.side === s).sort((a, b) => LOOK[a.kind].tall - LOOK[b.kind].tall).forEach((f, i) => place.set(f, i)); fx.clear(); bolts.length = 0; res = result;
    U = fighters.map((f, i) => { const a = arts[i], s = shape(f.kind, a), size = sizeOf(f.animal), [hx, hy] = V.slots[place.get(f)], x = f.side ? 1440 - hx : hx, L = LOOK[f.kind], info = result.units.find((u) => u.id === f.id);
      return (byId[f.id] = { ...f, i, a, L, k: s.k * size, half: s.half * size, reach: s.reach, chest: s.chest, top: s.top, mouth: s.mouth, max: info.max, hp: info.max, shown: 1, hx: x, hy, x: x + (f.side ? 1 : -1) * 420, y: hy, gx: x, gy: hy, dir: f.side ? -1 : 1, st: 'idle', t: 0, moving: false, lit: 1, flash: 0, wet: 0, sick: 0, dust: 0, vx: 0 }); });
    script = play_(); wait = null; focus = null; T = 0; stop = shake = field = 0; over = false; log.hits.length = 0; cam.x = 720; cam.y = 405; cam.z = 1; fit(); pips();
  }
  const pips = () => onPips([0, 1].map((s) => U.filter((u) => u.side === s).map((u) => u.st !== 'dead')));
  const set = (u, st) => { u.st = st; u.t = 0; }, go = (u, x, y) => { u.gx = x; u.gy = y; }, home = (u) => { if (u.st !== 'dead') go(u, u.hx, u.hy); }, there = (u) => u.st === 'dead' || Math.hypot(u.gx - u.x, u.gy - u.y) < 5;
  const pop = (u, text, col, size, up = 0) => fx.pop(Math.max(ox + 80, Math.min(ox + W / (base * cam.z) - 80, u.x)), u.y - u.top * u.k - 66 - up, text, col, size);
  function hurt(f, h, by, big) {
    f.hp = h.hp; f.flash = 1; if (h.ko) { set(f, 'dead'); f.moving = false; f.gx = f.x; f.gy = f.y; play('knockout', f.x); pop(f, 'K.O.', '#FFE27A', 46, -66); pips(); } else if (f.st !== 'attack' || big) { set(f, 'flinch'); f.vx = -f.dir * (big ? 90 : 45); }
    if (big || h.ko) pop(f, h.dmg + (big ? '!' : ''), big ? '#FFE27A' : '#fff', big ? 54 : 36, h.ko ? 24 : 0);
  }
  // ---- the script: a generator that yields seconds to wait, or a test to wait for
  function* play_() {
    yield V.walkOn; yield () => U.every(there); let round = 0;
    for (const ex of res.log) {
      if (ex.round !== round) { round = ex.round; onBanner('Round ' + round, 0.8); } onQueue(ex.queue.map((id) => byId[id]));
      const first = ex.blow ? byId[ex.blow.by] : byId[ex.pre[0].at], other = ex.blow ? byId[ex.blow.at] : null; focus = { by: first, at: other || first };
      if (ex.pre.length) yield* sick(ex.pre);
      if (!ex.blow) { focus = null; continue; }
      if (!first.L.ranged) { const s = other.side ? 1 : -1, mx = 720 + s * V.meet, y = Math.max(V.rowMin, Math.min(V.rowMax, other.hy * 0.6 + first.hy * 0.4)), gap = Math.max(first.reach + other.half, 96); go(other, mx + s * gap * 0.35, y); go(first, mx - s * gap * 0.65, y + 1); yield () => there(first) && there(other); }
      yield* attack(first, other, ex.blow);
      if (ex.mid?.length) yield* sick(ex.mid);
      if (ex.answer) { yield V.answer; focus = { by: other, at: first }; yield* attack(other, first, ex.answer); }
      yield [ex.blow, ex.answer].some((b) => b?.hits.some((h) => h.ko)) ? V.ko : V.next; home(first); home(other);
    }
    focus = null; over = true; for (const u of U) home(u); onQueue([]); yield 0.4; onBanner(res.winner === 0 ? 'You win' : 'You lose', 2); play(res.winner === 0 ? 'win' : 'loss', 720); yield V.end; const f = done; done = null; f?.();
  }
  function* sick(list) { for (const h of list) { const u = byId[h.at]; fx.spark(u.x, u.y - u.chest * u.k, 40, VENOM, 220, 0.5, 420); play('spell_hit', u.x); u.wet = 0.8; hurt(u, h, null, false); if (!h.ko) pop(u, String(h.dmg), VENOM, 38); yield h.ko ? 0.9 : V.venom; } }
  function* attack(u, f, b) {
    u.dir = f.x > u.x ? 1 : -1; f.dir = -u.dir; if (u.L.ranged) f.dir = u.x > f.x ? 1 : -1; u.sig = b.sig; u.pre = b.sig ? V.pre[u.L.style] : 0; set(u, 'attack'); u.t = -u.pre; u.landed = false; if (b.sig) onBanner(null); if (!u.L.ranged) play('swing', u.x);
    yield () => u.t >= u.L.hit;
    if (u.L.ranged) { const [x, y] = mouthOf(u); play('swing', u.x); fx.spark(x, y, 14, VENOM, 170, 0.3, 300); bolts.push({ from: u, to: f, at: [x, y], t: 0, big: b.sig, seed: T }); yield u.L.bolt; }
    log.hits.push({ t: +T.toFixed(2), by: u.kind, at: f.kind, sig: b.sig, drew: u.a.token ? 'token' : frame(u) - u.a.anims.attack.first === u.a.anims.attack.hit ? 'hit' : 'off', ranged: !!u.L.ranged });
    u.landed = true; const ko = b.hits.some((h) => h.ko); stop = Math.max(stop, reduce ? 0 : ko ? V.stop.ko : b.sig ? V.stop.crit : V.stop.hit); shake = Math.max(shake, ko ? V.shake.ko : b.sig || u.L.mark === 'stomp' ? V.shake.crit : V.shake.hit);
    if (b.kind === 'flurry') for (const [i, h] of b.hits.entries()) { impact(u, byId[h.at], true, i); hurt(byId[h.at], h, u, true); play(i ? 'palm_strike' : 'sword_strike', f.x); if (i < b.hits.length - 1) yield V.flurry; }
    else { if (b.kind === 'sweep') { const x = u.x + u.dir * u.half; fx.ring(x, u.y - 8, 20, 420, '#E9D3A0', 0.6, 16); for (let i = -3; i < 4; i++) fx.dust(x + i * 42, u.y + 4); } for (const h of b.hits) { impact(u, byId[h.at], b.sig, 0); hurt(byId[h.at], h, u, b.sig); } play(b.sig || u.L.mark === 'stomp' ? 'sword_strike' : 'palm_strike', f.x); }
    play('flinch', f.x); if (b.heal) { u.hp = b.hp; pop(u, '+' + b.heal, '#8CF29A', 42); fx.spark(u.x, u.y - u.chest * u.k, 30, '#8CF29A', 160, 0.6, -160); }
    yield () => u.t >= u.L.hit + (u.L.total - u.L.hit) * 0.75 || u.st !== 'attack';
  }
  function impact(u, f, big, i) {
    const x = f.x, y = f.y - f.chest * f.k, m = u.L.mark, col = '#FFE27A', r = Math.max(0.75, Math.min(1.35, u.half / 78));
    if (m === 'venom' || m === 'sting') { f.wet = 0.9; fx.spark(x, y, 44, VENOM, 260, 0.5, 620); fx.ring(x, y, 6, 44, VENOM, 0.25, 5); }
    if (m === 'stomp') { const gx = u.x + u.dir * u.half * 1.05; fx.ring(gx, u.y - 8, 14, big ? 230 : 84, '#E9D3A0', 0.45, 12); fx.burst(x, y, '#fff', 12, 60); fx.spark(gx, u.y - 6, 50, '#E9D3A0', 330, 0.5, 500); }
    else if (m === 'tongue') { fx.burst(x, y, '#fff', 7, 30); fx.spark(x, y, 18, '#FFB0B8', 220, 0.35, 420); }
    else if (m === 'ram') { fx.burst(x, y, '#fff', big ? 14 : 9, (big ? 66 : 42) * r); fx.ring(x, y, 8, (big ? 100 : 56) * r, '#fff', 0.28, 8); fx.spark(x, y, big ? 50 : 28, '#E9D3A0', big ? 400 : 280, 0.5, 460); }
    else if (m === 'bite') { for (const s of [-1, 1]) for (const o of [-20, 0, 20]) fx.slash(x + o * r, y + s * 16 * r, 20 * r * (big ? 1.4 : 1), s, '#fff'); fx.burst(x, y, '#fff', 8, 34 * r); fx.spark(x, y, big ? 56 : 30, BLOOD, big ? 400 : 280, 0.5, 460); }
    else if (m === 'claw') { for (const o of [-17, 0, 17]) fx.slash(x - u.dir * 12 + o * 0.7, y + o + i * 8, (big ? 76 : 56) * r, i % 2 ? -u.dir : u.dir, col); fx.burst(x, y, '#fff', big ? 13 : 8, big ? 58 : 36); fx.spark(x, y, big ? 60 : 32, col, big ? 430 : 300, 0.5, 420); }
    else if (m === 'sting') fx.burst(x, y, '#fff', 8, 36);
    if (big) fx.ring(x, y, 12, 120, '#fff', 0.4, 9);
  }
  // ---- where each animal is and which drawn frame shows
  const depth = (y) => V.depth[0] + (V.depth[1] - V.depth[0]) * Math.max(0, Math.min(1, (y - V.depthY[0]) / (V.depthY[1] - V.depthY[0]))), px = (u) => depth(u.y) * u.k, mouthOf = (u) => { const [mx, my] = u.mouth || [30, u.chest]; return [u.x + u.dir * mx * px(u), u.y - my * px(u)]; };
  function move(u, back = 0) {   // signature moves reuse the drawn frames: how far from its place, and which frame, while it winds up
    const o = { x: 0, y: 0, turn: false, frame: null, trail: false }, t = u.t - back; if (u.st !== 'attack') return o; const { hit, total, style } = u.L, pre = u.pre, TT = t + pre, tok = u.a.token, fr = (an, s, h, l) => (tok ? 0 : frameAt(u.a, an, s, h, l));
    if (!u.sig) { if (tok) o.x = u.dir * 40 * Math.sin(Math.PI * Math.min(1, Math.max(0, t / total))) * (t < hit ? t / hit : 1); return o; }
    if (style === 'dash') { const at = hit - 0.13; if (t < at) { const half = pre * 0.54, away = TT < half, p = away ? smooth(TT / half) : 1 - Math.pow((TT - half) / (pre + at - half), 1.6); o.x = -u.dir * 160 * p; o.turn = away; o.trail = !away; o.frame = fr('move', TT * (away ? 1 : 1.3)); } }
    else if (style === 'dive') { const p = t < 0.12 ? smooth(TT / 0.85) : 1 - Math.pow((t - 0.12) / (hit - 0.12), 1.7); if (t < hit) { o.y = -300 * p; o.x = -u.dir * 110 * p; o.trail = t > 0.12; if (t < 0) o.frame = fr('idle', TT * 1.5); } }
    else if (style === 'leap') { if (t < 0) { const p = TT / pre, q = Math.max(0, (p - 0.2) / 0.8); o.y = -210 * Math.sin(q * Math.PI); o.x = -u.dir * 60 * Math.sin(q * Math.PI); o.trail = q > 0; o.frame = u.kind === 'frog' ? fr('move', p < 0.2 ? 0.1 : 0.2 + q * 0.29) : fr('attack', p * hit * 0.8, hit, total); } else if (u.kind !== 'frog' && t < hit) o.frame = fr('attack', hit * (0.8 + 0.2 * t / hit), hit, total); }
    else { o.frame = fr('attack', TT, hit + pre, total + pre); if (tok) o.y = -70 * Math.sin(Math.PI * Math.min(1, Math.max(0, TT / (pre + hit)))); }
    return o;
  }
  function frame(u) { const m = move(u); if (m.frame != null) return m.frame; if (u.a.token) return 0; const t = T + u.i * 0.31; if (u.st === 'dead') return frameAt(u.a, 'defeat', u.t); if (u.st === 'flinch') return frameAt(u.a, 'flinch', u.t); if (u.st === 'attack') return frameAt(u.a, 'attack', u.t, u.L.hit, u.L.total); return frameAt(u.a, u.moving ? 'move' : 'idle', t); }
  function body(G, u, n, x, y, k, flip) { if (u.a.token) drawToken(G, u.a, x, y + (u.st === 'dead' ? 0 : 0), 52 * k, 0); else drawUnit(G, u.a, n, x, y, k, flip, T + u.i); }
  function sprite(u) {
    const m = move(u), k = px(u) * K, X = (u.x + m.x - ox) * K, sink = u.L.water && u.st !== 'dead' ? water.sink * u.L.tall + water.bob(u, T) : u.kind === 'crab' && u.moving ? -Math.abs(Math.sin(T * 13)) * 5 : 0, Y = (u.y + m.y + sink - oy) * K, flip = (u.dir < 0) !== m.turn, dark = V.dim * (1 - u.lit), n = frame(u), F = u.flash;
    if (m.trail && !reduce) for (const b of [0.1, 0.05]) { const o = move(u, b); g.globalAlpha = b > 0.07 ? 0.16 : 0.3; body(g, u, n, (u.x + o.x - ox) * K, (u.y + o.y + sink - oy) * K, k, flip); g.globalAlpha = 1; }
    const tint = F > 0.05 ? `rgba(255,255,255,${F * (u.L.tall > 240 ? 0.45 : 0.8)})` : dark > 0.02 ? `rgba(12,16,34,${dark})` : u.wet > 0 ? `rgba(205,240,70,${Math.min(0.1, u.wet * 0.4)})` : null; if (!tint) return body(g, u, n, X, Y, k, flip);
    const a = u.a.token ? { anchorX: 60, w: 120, groundY: 112, h: 118 } : u.a, side = Math.ceil(Math.max(a.anchorX, a.w - a.anchorX) * k) + 2, sw = side * 2, up = Math.ceil(a.groundY * k) + 2, sh = up + Math.ceil((a.h - a.groundY) * k) + 2; if (scratch.width < sw || scratch.height < sh) { scratch.width = Math.max(scratch.width, sw); scratch.height = Math.max(scratch.height, sh); }
    sg.globalCompositeOperation = 'source-over'; sg.clearRect(0, 0, sw + 1, sh + 1); body(sg, u, n, side, up, k, flip); sg.globalCompositeOperation = 'source-atop'; sg.fillStyle = tint; sg.fillRect(0, 0, sw, sh); g.drawImage(scratch, 0, 0, sw, sh, X - side, Y - up, sw, sh);
  }
  function venom(b) {   // an uneven spray on a high arc; the front arrives exactly on the hit
    const D = b.from.L.bolt, [x0, y0] = b.at, x1 = b.to.x, y1 = b.to.y - b.to.chest * px(b.to), far = Math.abs(x1 - x0), rise = 26 + Math.min(120, far * 0.13), n = b.big ? 46 : 26, r = (i, k) => { const v = Math.sin(i * k + b.seed * 7) * 43758.5; return v - Math.floor(v); };
    for (let i = n; i >= 0; i--) { const late = Math.pow(i / n, 1.4) * 0.15 + (i ? r(i, 78.2) * 0.02 : 0), at = (t) => { const q = (t - late) / D, w = (r(i, 12.9) - 0.5) * (10 + 30 * i / n) * q; return [x0 + (x1 - x0) * q, y0 + (y1 - y0) * q - Math.sin(q * 3.14) * rise + w]; }, q = (b.t - late) / D; if (q < 0 || q > 1) continue;
      const [x, y] = at(b.t), [bx, by] = at(b.t - 0.012), s = (b.big ? 1.35 : 1) * (i < 5 ? 6.2 : 3.6) * (1 - 0.55 * i / n) * (0.7 + 0.6 * r(i, 39.4)), len = Math.min(3, 1 + Math.hypot(x - bx, y - by) / 14), an = Math.atan2(y - by, x - bx); g.fillStyle = 'rgba(62,76,14,.75)'; g.beginPath(); g.ellipse(x, y, s * len + 1.8, s + 1.6, an, 0, 6.3); g.fill(); g.fillStyle = i < 3 ? '#F6FFB0' : VENOM; g.beginPath(); g.ellipse(x, y, s * len, s, an, 0, 6.3); g.fill(); }
  }
  function look(dt) {   // light on the pair that is acting; a gentle push in for a signature move; on an upright phone the camera follows the pair
    const e = Math.min(1, dt * 7), s = Math.min(1, dt * 4), sig = focus && focus.by.st === 'attack' && focus.by.sig; for (const u of U) u.lit += ((!focus || u === focus.by || u === focus.at ? 1 : 0) - u.lit) * e; field += ((focus ? V.field : 0) - field) * e;
    const near = focus && Math.abs(focus.by.x - focus.at.x) < 520, z = !reduce && sig && near ? V.zoom : 1; cam.z += (z - cam.z) * s; const vw = W / (base * cam.z), vh = H / (base * cam.z); let tx = 720, ty = 405; if (focus) { const mx = (focus.by.x + focus.at.x) / 2; tx = mx; ty = cam.z > 1.01 ? (focus.by.y + focus.at.y) / 2 - 150 : 405; }
    const lim = (v, size, all) => (size >= all ? all / 2 : Math.max(size / 2, Math.min(all - size / 2, v))); cam.x += (lim(tx, vw, 1440) - cam.x) * s; cam.y += (lim(ty, vh, 810) - cam.y) * s; K = base * cam.z * dpr; ox = cam.x - vw / 2; oy = cam.y - vh / 2;
  }
  function draw(dt) {
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.fillStyle = '#0b0e2c'; g.fillRect(0, 0, cv.width, cv.height); if (!bg || !U.length) return; look(dt);
    const j = () => (shake && !reduce ? (Math.random() - 0.5) * 2 * shake : 0), jx = j(), jy = j(), stage = () => g.setTransform(K, 0, 0, K, (jx - ox) * K, (jy - oy) * K), flat = () => g.setTransform(1, 0, 0, 1, jx * K, jy * K); stage(); g.imageSmoothingEnabled = true; g.drawImage(bg, -32, -18, 1504, 846); g.fillStyle = `rgba(12,14,34,${field})`; g.fillRect(-40, -40, 1520, 890);
    for (const u of U) { const z = px(u), m = move(u), hi = 1 + Math.min(0.5, -m.y / 600), [sx, sw, sy] = u.a.token ? [0, 44, 0] : u.a.shadow[frame(u)]; if (u.L.water && u.st !== 'dead') { g.strokeStyle = u.side ? '#FF6B63' : '#7FB0FF'; g.lineWidth = 2 + 2.5 * u.lit; g.globalAlpha = 0.35 + 0.65 * u.lit; g.beginPath(); g.ellipse(u.x + m.x, u.y + 2, u.half * 1.62, u.half * 0.3, 0, 0, 6.283); g.stroke(); g.globalAlpha = 1; continue; } g.globalAlpha = u.st === 'dead' ? 0.6 : 1; g.fillStyle = 'rgba(30,22,14,.4)'; g.beginPath(); g.ellipse(u.x + m.x + sx * z * u.dir, u.y + sy * z, (sw * z) / hi, (sw * z * 0.2) / hi, 0, 0, 6.283); g.fill(); if (u.st !== 'dead') { g.strokeStyle = u.side ? '#FF6B63' : '#7FB0FF'; g.lineWidth = 2 + 2.5 * u.lit; g.globalAlpha = 0.35 + 0.65 * u.lit; g.stroke(); } }
    g.globalAlpha = 1; const air = (u) => (u.L.fly ? 60 : 0), front = (u) => (u.st === 'dead' ? 0 : focus && (u === focus.by || u === focus.at) ? 2 : 1), order = [...U].sort((a, b) => front(a) - front(b) || a.y + air(a) - b.y - air(b));
    for (const u of order) {
      const m = move(u); if (u.L.water) { stage(); water.back(g, u, m, T, px(u)); } flat(); if (u.st === 'dead') g.globalAlpha = Math.max(0.6, 1 - Math.max(0, u.t - 1) * 0.5); if (u.L.water && u.st !== 'dead') { g.save(); g.beginPath(); g.rect(-9999, -9999, 29999, 9999 + (u.y + 8 - oy) * K); g.clip(); sprite(u); g.restore(); } else sprite(u); g.globalAlpha = 1; stage(); if (u.L.water) water.front(g, u, m, T, px(u), fx, dt, reduce);
      u.wet = Math.max(0, u.wet - dt * 0.6); if (u.wet > 0 && !reduce && Math.random() < dt * 22) fx.spark(u.x + (Math.random() - 0.5) * u.half, u.y - u.chest * px(u) + (Math.random() - 0.3) * 40, 2, VENOM, 30, 0.5, 520); if (u.moving && !reduce && !u.L.fly && !u.L.water && u.kind !== 'cobra' && u.kind !== 'frog') { u.dust -= dt; if (u.dust <= 0) { fx.dust(u.x - u.dir * u.half * 0.5, u.y); u.dust = 0.12; } }
    }
    const put = [], small = Math.max(1, 0.62 / (base * Math.max(1, dpr / dpr)) * 0.9);   // labels grow on small screens
    for (const u of order.slice().reverse()) if (u.st !== 'dead') {
      const lit = u.lit, big = Math.min(1.7, small), w = 80 * (0.72 + 0.5 * lit) * Math.min(1.35, big), bh = (5 + 5 * lit) * Math.min(1.5, big), m = move(u), ux = u.x + m.x, x = ux - w / 2, p = Math.max(0, u.hp / u.max); u.shown += (p - u.shown) * Math.min(1, dt * 5); let y = u.y + m.y - u.top * px(u) - 14; for (let i = 0; i < 4; i++) for (const q of put) if (Math.abs(q[0] - u.x) < (q[2] + w) / 2 + 8 && Math.abs(q[1] - y) < 33) y = q[1] - 33; put.push([u.x, y, w]); y = Math.max(y, oy + 128 * Math.min(1.3, big)); u.ly = u.ly == null ? y : u.ly + (y - u.ly) * Math.min(1, dt * (m.y ? 40 : 10)); y = u.ly;
      g.fillStyle = '#0A0C24'; g.globalAlpha = 0.6 + 0.4 * lit; g.fillRect(x - 3, y - 3, w + 6, bh + 6); g.fillStyle = '#fff'; g.fillRect(x, y, w * u.shown, bh); g.fillStyle = u.side ? '#EE5A57' : '#4F86F5'; g.fillRect(x, y, w * p, bh);
      g.globalAlpha = lit; g.font = `800 ${25 * big}px "Barlow Condensed","Arial Narrow",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.lineJoin = 'round'; g.lineWidth = 5 * big; g.strokeStyle = '#0A0C24'; g.strokeText(u.name, ux, y - 8); g.fillStyle = isTop(u.animal) ? '#FFE27A' : '#fff'; g.fillText(u.name, ux, y - 8); g.globalAlpha = 1;
    }
    for (let i = bolts.length - 1; i >= 0; i--) { const b = bolts[i]; b.t += dt; if (b.t > b.from.L.bolt + 0.16) bolts.splice(i, 1); else venom(b); }
    fx.draw(dt); callout(Math.min(1.5, small));
  }
  function callout(big) {
    const u = focus?.by; if (!u || u.st !== 'attack' || !u.sig || over) return; const t = u.t + u.pre, p = Math.min(1, t / 0.18), s = (0.6 + 0.4 * p + 0.15 * Math.sin(p * Math.PI)) * big, name = SPECIES[u.kind].sig.name.toUpperCase(), half = name.length * 13 * big, vw = W / (base * cam.z); const st = u.L.style, up = u.top * px(u), [cx, cy] = st === 'dive' ? [u.x, u.y + 46] : st === 'leap' ? [u.x - u.dir * 60, u.y + 56] : [u.x, u.y - up - 78 * Math.min(1.3, big)];
    g.save(); g.translate(Math.max(ox + half + 14, Math.min(ox + vw - half - 14, cx)), cy); g.scale(s, s); g.globalAlpha = p; g.font = 'italic 800 50px "Barlow Condensed","Arial Narrow",sans-serif'; g.textAlign = 'center'; g.lineJoin = 'round'; g.lineWidth = 11; g.strokeStyle = '#0A0C24'; g.strokeText(name, 0, 0); g.fillStyle = u.side ? '#FF9A92' : '#A9C6FF'; g.fillText(name, 0, 0); g.restore();
  }
  function step(dt) {
    T += dt; for (const u of U) {
      u.t += dt; if (u.st === 'dead') continue; if (u.st === 'attack') { if (u.t >= u.L.total) set(u, 'idle'); u.moving = false; continue; } if (u.st === 'flinch') { u.x += u.vx * dt; u.vx *= 1 - 7 * dt; if (u.t >= 0.34) set(u, 'idle'); u.moving = false; continue; }
      const dx = u.gx - u.x, dy = u.gy - u.y, d = Math.hypot(dx, dy); u.moving = d > 4; if (u.moving) { const h = u.L.hop, p = h ? ((T + u.i * 0.31) % h.period) / h.period : 0, pace = !h ? 1 : p >= h.from && p < h.to ? 1 / (h.to - h.from) : 0, s = Math.min(d, Math.max(u.L.speed, d * 1.6) * V.pace * dt * pace); u.x += (dx / d) * s; u.y += (dy / d) * s; if (Math.abs(dx) > 8) u.dir = dx > 0 ? 1 : -1; } else u.dir = u.side ? -1 : 1;
    }
    log.most = Math.max(log.most, U.filter((u) => u.st === 'attack' && !u.landed).length);
    if (typeof wait === 'number') { wait -= dt; if (wait > 0) return; wait = null; } else if (wait && !wait()) return; wait = null; const n = script?.next(); if (n && !n.done) wait = n.value; else script = null;
  }
  function tick(real) { let dt = real * fast; if (stop > 0) { stop -= real * fast; dt = 0; } for (let left = dt; left > 1e-6; left -= 1 / 60) step(Math.min(left, 1 / 60)); for (const u of U) u.flash = Math.max(0, u.flash - real * 6 * fast); shake *= Math.pow(0.0009, real); if (shake < 0.3) shake = 0; draw(dt); }
  return { fit, load, tick, start: (f) => { done = f; }, setFast: (on) => { fast = on ? V.fast : 1; }, skip: () => { if (over) return; for (const u of U) { const e = res.units.find((x) => x.id === u.id); u.hp = e.hp; if (e.hp <= 0 && u.st !== 'dead') { set(u, 'dead'); u.t = 2; } else if (u.st !== 'dead') set(u, 'idle'); } bolts.length = 0; pips(); script = (function* () { over = true; focus = null; for (const u of U) home(u); onQueue([]); onBanner(res.winner === 0 ? 'You win' : 'You lose', 2); play(res.winner === 0 ? 'win' : 'loss', 720); yield 1.2; const f = done; done = null; f?.(); })(); wait = null; }, state: () => ({ t: T, over, focus: focus && { by: focus.by.kind, at: focus.at.kind, sig: !!focus.by.sig && focus.by.st === 'attack' }, hits: log.hits.slice(), most: log.most, units: U.map((u) => ({ kind: u.kind, side: u.side, st: u.st, hp: u.hp, x: Math.round(u.x), y: Math.round(u.y), moving: u.moving })) }), units: () => U };
}
