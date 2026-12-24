// Party fight picture: everything on the field is drawn on one canvas. It shows what main.js and the rules decided; it never decides a hit.
import { armoured, unit } from './sim.js';
const lerp = (a, b, t) => a + (b - a) * t, cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), out3 = (x) => 1 - (1 - x) ** 3, in2 = (x) => x * x, io = (x) => (x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, FONT = "'Barlow Condensed','Arial Narrow',sans-serif";

export function createView(D, now) {
  const cv = document.getElementById('field'), g = cv.getContext('2d'), img = {}, meta = {}, bgs = {};
  let S = D.stage.wide, W = 1600, H = 900, s = 1, dpr = 1, tall = false, bg = null, bgSrc = '', units = {}, fight = null, vt = 0, hold = 0, shake = 0, kick = 0, flash = 0, dim = 0, dimTo = 0, ox = 0, oy = 0, drawn = 0;
  const cam = { x: 800, y: 450, z: 1 }, camTo = { x: 800, y: 450, z: 1 }; let tweens = [], fxs = [], parts = [], pops = [], run = null, ring = null, sel = null, plates = true, band = null, boxFlash = null, focus = null;
  const tween = (ms, fn, ease = (x) => x) => new Promise((res) => tweens.push({ t: 0, ms, fn, ease, res }));

  // ---- loading
  const pic = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => i.decode().then(() => ok(i), () => ok(i)); i.onerror = () => no(new Error('picture failed to load: ' + src)); i.src = src; });
  const sheet = async (n) => { if (img[n]) return; const [m, i] = await Promise.all([fetch(`party/sprites/${n}.json`).then((r) => r.json()), pic(`party/sprites/${n}.webp`)]); meta[n] = m; img[n] = i; };
  const need = () => [...new Set([...Object.values(D.sheets).flatMap((x) => Object.values(x).map((y) => y[0])), ...Object.values(D.foes).map((f) => f.sprite)])];
  const load = (tick) => Promise.all([...need().map((n) => sheet(n).then(tick)), backdrop(D.single.bg).then(tick)]);
  const loadCount = () => need().length + 1;
  const backdrop = async (src) => (bgs[src] ??= await pic(src));
  // a face for the interface: the head of the standing drawing
  function face(id, foe) { const n = foe ? D.foes[id].sprite : D.sheets[id].base[0], m = meta[n], c = document.createElement('canvas'), q = Math.round(m.stand * (foe && id === 'paladin' ? 0.6 : 0.56)); c.width = c.height = 96; const k = c.getContext('2d'); k.imageSmoothingEnabled = false; const cx = m.anchorX + m.stand * (id === 'mage' ? 0.02 : 0.02), top = m.groundY - m.stand - 2; if (foe) { k.translate(96, 0); k.scale(-1, 1); } k.drawImage(img[n], cx - q / 2, Math.max(0, top), q, q, 0, 0, 96, 96); return c.toDataURL(); }

  // ---- stage
  function layout() {
    const w = innerWidth, h = innerHeight; tall = h > w * 1.1; S = tall ? D.stage.tall : D.stage.wide; s = Math.min(w / S.w, h / S.h); W = w / s; H = h / s; ox = (W - S.w) / 2; oy = tall ? Math.min(0, (H - S.h) / 2) : (H - S.h) / 2;
    dpr = Math.min(2, devicePixelRatio || 1); if (w * h * dpr * dpr > 3.2e6) dpr = Math.max(1, Math.sqrt(3.2e6 / (w * h))); cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); cv.style.width = w + 'px'; cv.style.height = h + 'px'; for (const u of Object.values(units)) place(u); if (plates) wide();
  }
  addEventListener('resize', layout);
  function place(u) { const p = u.foe && spots ? spots[tall ? 'tall' : 'wide'][u.slot] : S[u.foe ? 'foes' : 'heroes'][u.slot]; u.hx = p[0] + ox; u.hy = p[1] + oy; }
  function wide() { camTo.x = W / 2; camTo.y = H / 2; camTo.z = 1; }
  let spots = null;
  function setup(f, src, where = null) { spots = where;
    fight = f; units = {}; fxs = []; parts = []; pops = []; tweens = []; run = ring = band = boxFlash = null; dim = dimTo = flash = shake = 0; plates = true; let a = 0, b = 0;
    for (const u of f.units) { const foe = u.side === 'foe', F = foe && D.foes[u.id]; const v = { uid: u.uid, id: u.id, foe, slot: foe ? b++ : a++, x: 0, y: 0, z: 0, size: foe ? F.size : 1, base: foe ? F.sprite : D.sheets[u.id].base[0], fr: null, anim: null, t0: 0, flash: 0, glow: 0, rot: 0, hp: u.hp, lag: u.hp, dead: u.hp <= 0, fade: 1, seed: a * 137 + b * 291 }; units[u.uid] = v; place(v); if (v.dead) { v.anim = 'defeat'; v.t0 = -9999; } }
    backdrop(src).then((i) => { bg = i; bgSrc = src; }); wide(); cam.x = camTo.x; cam.y = camTo.y; cam.z = 1;
  }
  const U = (id) => units[id], tallOf = (u) => S.size * (tall && u.size > 1.3 ? u.size * 0.8 : u.size), at = (u) => [u.hx + u.x, u.hy + u.y - u.z], chest = (u) => { const [x, y] = at(u); return [x, y - tallOf(u) * 0.5]; }, aim = (u) => [u.hx, u.hy - tallOf(u) * 0.5];

  // ---- effects
  const addFx = (ms, draw, over) => fxs.push({ t: 0, ms, draw, over });
  function spark(x, y, n, c, sp, ms, gr = 0) { n = Math.ceil(n * (reduce ? 0.3 : 1)); for (let i = 0; i < n && parts.length < 420; i++) { const a = Math.random() * 6.283, v = sp * (0.35 + Math.random() * 0.9); parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 0, m: (ms / 1000) * (0.5 + Math.random() * 0.8), s: 2 + Math.random() * 3, c, g: gr }); } }
  function ringFx(x, y, r0, r1, c, ms, w, flat = 1) { addFx(ms, (p) => { g.globalAlpha = 1 - p; g.strokeStyle = c; g.lineWidth = w * (1 - p) + 1; g.beginPath(); g.ellipse(x, y, lerp(r0, r1, out3(p)), lerp(r0, r1, out3(p)) * flat, 0, 0, 6.283); g.stroke(); }); }
  function burst(x, y, c, n, len) { const rays = Array.from({ length: n }, () => [Math.random() * 6.283, 0.5 + Math.random() * 0.7]); addFx(210, (p) => { g.globalAlpha = 1 - p; g.strokeStyle = c; g.lineCap = 'round'; for (const [a, k] of rays) { const r0 = 14 + p * 44, r1 = r0 + len * k * (1 - p * 0.5); g.lineWidth = 9 * (1 - p) + 1.5; g.beginPath(); g.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0); g.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1); g.stroke(); } }); }
  function slash(x, y, r, a0, a1, c) { addFx(260, (p) => { const e = lerp(a0, a1, out3(Math.min(1, p * 2.6))), f = 1 - in2(Math.max(0, (p - 0.3) / 0.7)); g.globalAlpha = f; g.fillStyle = c; g.beginPath(); g.arc(x, y, r, a0, e, a1 < a0); g.arc(x + Math.cos((a0 + e) / 2) * r * 0.24, y + Math.sin((a0 + e) / 2) * r * 0.24, r * 0.84, e, a0, a1 > a0); g.closePath(); g.fill(); }); }
  function glow(x, y, R, a, c = '255,240,200', ms = 320) { if (reduce) a *= 0.3; addFx(ms, (p) => { const q = g.createRadialGradient(x, y, 0, x, y, R); q.addColorStop(0, 'rgba(255,255,255,.95)'); q.addColorStop(0.4, `rgba(${c},.5)`); q.addColorStop(1, `rgba(${c},0)`); g.globalAlpha = a * (1 - p); g.fillStyle = q; g.beginPath(); g.arc(x, y, R, 0, 6.283); g.fill(); }); }
  function lines(x, y, a = 0.5, ms = 460) { const rays = Array.from({ length: 34 }, (_, i) => [(i / 34) * 6.283 + Math.random() * 0.12, 0.6 + Math.random() * 0.4]); addFx(ms, (p) => { g.globalAlpha = a * (1 - in2(p)); g.fillStyle = '#fff'; for (const [n, k] of rays) { const r0 = lerp(170, 250, p), r1 = 1500, w = 0.02 * k; g.beginPath(); g.moveTo(x + Math.cos(n) * r0, y + Math.sin(n) * r0); g.lineTo(x + Math.cos(n - w) * r1, y + Math.sin(n - w) * r1); g.lineTo(x + Math.cos(n + w) * r1, y + Math.sin(n + w) * r1); g.fill(); } }, true); }
  function pillar(x, y, c) { addFx(560, (p) => { const w = 130 * (1 - in2(p)) * Math.min(1, p / 0.05 + 0.4); for (const [k, col, a] of [[1, c, 0.35], [0.55, c, 0.7], [0.2, '#fff', 0.95]]) { g.globalAlpha = a * (1 - p * 0.4); g.fillStyle = col; g.fillRect(x - w * k, y - 1400, w * k * 2, 1400); } }); }
  function streak(x0, y0, x1, y1, c, w = 9, ms = 150) { addFx(ms, (p) => { g.globalAlpha = 1 - p; g.strokeStyle = c; g.lineCap = 'round'; g.lineWidth = w * (1 - p) + 1; g.beginPath(); g.moveTo(lerp(x0, x1, p * 0.6), lerp(y0, y1, p * 0.6)); g.lineTo(x1, y1); g.stroke(); }); }
  function pop(x, y, text, c, size, ms = 850, slot = null) { if (slot) pops = pops.filter((p) => p.slot !== slot); pops.push({ x, y, text, c, size, ms, t: 0, slot }); }
  const punch = (sh, ho, ki) => { shake = Math.max(shake, reduce ? 0 : sh); hold = Math.max(hold, reduce ? 0 : ho); kick = Math.max(kick, reduce ? 0 : ki); };

  // ---- a hero's attack. The drawings follow the press clock; a hit drawing shows the instant the press lands.
  const frameOf = (id, code) => { const [k, n] = code.split(':'), [sh, an] = D.sheets[id][k]; return [sh, meta[sh].anims[an].first + +n]; };
  const show = (u, code) => { u.fr = frameOf(u.id, code); u.anim = null; };
  const anim = (u, name) => { u.anim = name; u.t0 = vt; u.fr = null; };
  function begin(uid, targets, a, t0, times, late, fin, color) {
    const u = U(uid), T = targets.map(U), t = T[0]; run = { u, T, a, t0, times, late, fin, color, k: 0, ended: false, last: null, sx: u.x, sy: u.y }; plates = fin ? false : true; sel = null; focus = new Set([uid, ...targets]);
    const melee = !a.ranged && !a.heal; if (a.all && T.length > 1 || a.heal) { run.ax = T.reduce((q, v) => q + v.hx, 0) / T.length; run.ay = T.reduce((q, v) => q + v.hy - tallOf(v) * 0.5, 0) / T.length; } else [run.ax, run.ay] = aim(t);
    run.toX = melee ? t.hx - u.hx - (tallOf(t) * 0.42 + S.size * 0.5) : a.heal ? 30 : (tall ? 20 : 90); run.toY = melee ? t.hy + 4 - u.hy : 0; run.melee = melee;
    const cx = a.heal ? run.ax + 40 : melee ? run.ax - 60 : lerp(u.hx + run.toX, run.ax, tall ? 0.6 : 0.66), z = (a.all || a.heal || !melee ? (fin ? 1.28 : 1.2) : fin ? S.zoomFin : S.zoom) * (tall && !melee ? 0.94 : 1); camTo.x = cx; camTo.y = run.ay + (tall ? 170 : 20); camTo.z = z; dimTo = fin ? 0.62 : 0.24;
    if (fin) { band = { t: 0, ms: Math.min(1500, times[0] - t0 - 120), name: a.name, id: u.id, color }; }
    u.front = true;
  }
  function attackFrame() {
    const r = run, u = r.u, t = now(), k = r.k, a = r.a, n = r.times.length; if (r.ended) return;
    const dash = cl((t - r.t0 - (r.fin ? 500 : 180)) / Math.max(200, r.times[0] - r.t0 - (r.fin ? 780 : 420))), e = io(dash); if (r.last === null) { u.x = lerp(r.sx, r.toX - (r.melee ? 46 : 0), e); u.y = lerp(r.sy, r.toY, e); u.z = r.melee ? Math.sin(dash * 3.14) * 26 : 0; }
    if (k >= n) return; const left = r.times[k] - t, prev = r.last ?? r.t0, since = t - prev, gap = r.times[k] - (r.last ?? r.t0);
    if (r.fin && k === 0) { const o = a.open, i = Math.min(o.length - 1, Math.floor((since / (gap - 340)) * o.length)); show(u, left < 340 ? a.pose[0][0] : o[i]); u.glow = cl(since / 900); if (Math.random() < 0.5) { const [x, y] = chest(u), q = Math.random() * 6.28; parts.push({ x: x + Math.cos(q) * 120, y: y + Math.sin(q) * 120, vx: -Math.cos(q) * 300, vy: -Math.sin(q) * 300, l: 0, m: 0.35, s: 3, c: r.color, g: 0 }); } return; }
    if (r.fin && k === n - 1 && gap > 700) { // the leap before the last blow
      if (since < 200) return; const p = cl((since - 200) / (gap - 260)), o = a.leap, i = Math.min(o.length - 1, Math.floor(p * o.length)); show(u, left < 90 ? a.pose[k][0] : o[i]);
      if (r.melee) { u.z = 230 * Math.sin(Math.min(1, p * 1.02) * 3.0); u.x = r.toX - 70 * Math.sin(p * 3.14); } else u.z = 60 + 50 * p; u.glow = 0.4 + 0.6 * p; dimTo = 0.62 + 0.18 * p; camTo.z = S.zoom * (r.melee ? 1 : 0.86); return; }
    if (r.fin && !r.melee) u.z += (60 - u.z) * 0.08;
    const still = r.last === null ? 0 : Math.min(230, gap * 0.45); if (r.last !== null && since < still) return;
    if (r.last === null && dash < 0.12) return; show(u, a.pose[k][0]); const p = cl((since - still) / Math.max(60, gap - still)); if (r.last !== null && r.melee) { u.x = r.toX - 34 * out3(p); u.z = 0; } u.glow = r.late.includes(k) ? p : 0;
  }
  function land(k, verdict, hits, last) {
    const r = run, u = r.u, a = r.a, lift = (k + 1) / r.times.length, c = r.color; r.last = now(); r.k = k + 1; show(u, a.pose[k][1]); u.x = r.toX + (r.melee ? 6 : 0); if (!(r.fin && !r.melee)) u.z = 0; u.glow = 0;
    boxFlash = { v: verdict, t: now() }; const big = last ? 1 : 0;
    for (const [i, h] of hits.entries()) {
      const v = U(h.uid), [x, y] = aim(v);
      if (h.heal !== undefined) { v.hp += h.heal; for (let q = 0; q < 12; q++) parts.push({ x: x + (Math.random() - 0.5) * 90, y: y + 60 * Math.random(), vx: 0, vy: -120 - 160 * Math.random(), l: 0, m: 0.8, s: 5, c: '#9CFFB0', g: 0, dot: 1 }); ringFx(x, v.hy, 20, 90 + 50 * lift, '#9CFFB0', 420, 7, 0.3); if (h.heal) pop(x, y - 60, '+' + h.heal, '#9CFFB0', 34 + 10 * big, 900, 'n' + h.uid); continue; }
      const m = h.dead && !h.killed && !h.dmg ? 0 : 1; if (!m) continue; v.hp = Math.max(0, v.hp - h.dmg);
      if (a.ranged) { const [sx, sy] = chest(u); streak(sx + 40, sy - 10, x, y, a.ranged === 'fire' ? '#FFB066' : '#E8F4FF', a.ranged === 'fire' ? 14 : 6, 160); }
      if (h.bounce) { spark(x, y, 9, '#fff', 380, 260, 600); pop(x + 46, y - 66, String(h.dmg), '#B9C2D0', 30, 620, 'n' + h.uid); if (!i || a.all) pop(x, y + 78, 'Bounces off', '#B9C2D0', 26, 620, 'b' + h.uid); v.flash = 0.3; continue; }
      if (r.melee) slash(x - 14, y, 78 + 40 * lift, k % 2 ? 1.6 : -2.2, k % 2 ? -1.2 : 1, c); burst(x, y, '#fff', 7 + k, 58 + 46 * lift); spark(x, y, (a.all ? 8 : 16) + 5 * k, a.ranged === 'fire' ? '#FF9A4D' : c, 420 + 260 * lift, 460, 700); ringFx(x, y, 16, 90 + 80 * lift, c, 340, 8);
      if (verdict === 'perfect') ringFx(x, y, 8, 170, '#fff', 260, 5); v.flash = last ? 0.35 : 0.5; v.rot = (k % 2 ? -1 : 1) * (last ? 9 : 5); const push = (last ? 46 : 14) * (D.foes[v.id].size > 1.1 ? 0.6 : 1); v.x = push; anim(v, 'flinch'); tween(last ? 420 : 240, (p) => { v.x = push * (1 - p); }, io);
      pop(x + tallOf(v) * 0.5 + (k % 2 ? 44 : 14), y - 30 - 9 * k, String(h.dmg), last ? '#fff' : c, (last ? 62 : 36 + 3 * k) * (r.fin ? 1.25 : 1), last ? 1050 : 620, 'n' + h.uid); if (h.low) pop(x, y - 130, 'Double', '#FF8A8A', 28, 620, 'b' + h.uid);
      if (last) { glow(x, y, 210, 0.45, '255,230,180'); burst(x, y, c, 16, 190); spark(x, y, 40, '#fff', 900, 620, 900); ringFx(v.hx, v.hy, 24, 300, c, 560, 14, 0.26); }
    }
    const [ax, ay] = [r.ax, r.ay]; if (verdict === 'perfect') pop(ax, ay + S.box * 0.95, 'Perfect', '#fff', 30, 420, 'g'); else pop(ax, ay + S.box * 0.95, 'Good', '#FFC44D', 26, 380, 'g');
    if (a.heal) punch(2, 0, 0.02); else punch(last ? (r.fin ? 26 : 14) : 3 + k * 1.5, last ? (r.fin ? 190 : 120) : 38, last ? (r.fin ? 0.24 : 0.13) : 0.02 + 0.006 * k);
    if (last && !a.heal) { lines(ax, ay, r.fin ? 0.7 : 0.35); if (r.fin) { flash = reduce ? 0.05 : 0.22; for (const v of r.T) pillar(v.hx, v.hy, c); for (const q of [420, 640]) ringFx(ax, ay, 60, q, q === 640 ? '#fff' : c, 700, 18); spark(ax, ay, 90, c, 1300, 900, 500); } }
  }
  function miss(word) { const r = run, u = r.u; boxFlash = { v: 'miss', t: now() }; pop(r.ax, r.ay + S.box * 0.95, word, '#FF7A7A', 42, 850, 'g'); if (r.fin) { r.last = now(); r.k++; return; } r.ended = true; u.glow = 0; anim(u, 'flinch'); const x = u.x; tween(260, (p) => { u.x = x - 34 * p; u.z *= 1 - p; }, out3); }
  async function finish() { const r = run; r.ended = true; r.u.glow = 0; if (r.fin) { const u = r.u; for (const [i, c] of r.a.end.entries()) { show(u, c); if (!r.melee) tween(240, (p) => { u.z = Math.min(u.z, 60 * (1 - p)); }); await tween(i === r.a.end.length - 1 ? 520 : 230, () => {}); if (run !== r) return; } } }
  async function goHome(uid) { const u = U(uid), x = u.x, y = u.y; run = null; boxFlash = null; dimTo = 0; plates = true; focus = null; wide(); if (u.dead) return; u.fr = null; u.anim = null; await tween(300, (p) => { u.x = lerp(x, 0, p); u.y = lerp(y, 0, p); u.z = 40 * Math.sin(p * 3.14); u.glow = 0; }, io); u.front = false; }

  // ---- an enemy's turn
  function foeBegin(uid, p, t0, hit, late, guard) { const v = U(uid), F = D.foes[v.id], T = p.all ? Object.values(units).filter((u) => !u.foe && !u.dead) : [U(p.target)]; const t = T[0], melee = !F.ranged && !p.all; ring = { v, T, t0, hit, late, guard, done: false, melee, F, big: p.big, ax: T.reduce((a, u) => a + u.hx, 0) / T.length, ay: T.reduce((a, u) => a + u.hy, 0) / T.length - S.size * 0.5, toX: melee ? t.hx - v.hx + (tallOf(v) * 0.44 + S.size * 0.42) : -60, toY: melee ? t.hy + 4 - v.hy : 0 }; v.front = true; focus = new Set([uid, ...T.map((x) => x.uid)]); camTo.z = p.all ? 1.08 : melee ? 1.3 : tall ? 1.05 : 1.12; camTo.x = melee ? ring.ax + 130 : lerp(ring.ax, v.hx, 0.5); camTo.y = (melee ? ring.ay + 10 : lerp(ring.ay, v.hy - tallOf(v) * 0.5, 0.5)) + (tall ? 200 : p.all ? 40 : 70); dimTo = 0.24; }
  function foeFrame() { const r = ring, v = r.v, t = now(), m = meta[v.base], a = m.anims.attack, d = cl((t - r.t0) / Math.max(200, (r.hit - r.t0) * 0.55)); if (r.done) return; v.x = lerp(0, r.toX, io(d)); v.y = lerp(0, r.toY, io(d)); const left = r.hit - t; v.anim = null; v.fr = [v.base, a.first + (left < 40 ? a.hit : left < 420 ? a.hit - 1 : left < 700 ? a.hit - 2 : 0)]; v.glow = r.big ? cl(1 - left / 900) : 0; if (r.F.ranged && left < 190) { const p = 1 - left / 190, [x0, y0] = chest(v), u = r.T[0], [x1, y1] = chest(u), x = lerp(x0 - 40, x1, p), y = lerp(y0, y1, p); parts.push({ x, y, vx: -600, vy: 0, l: 0, m: 0.12, s: 6, c: r.F.ranged === 'light' ? '#FFE27A' : '#fff', g: 0 }); } }
  function foeLand(hits, verdict) { const r = ring; r.done = true; const v = r.v, a = meta[v.base].anims.attack; v.fr = [v.base, a.first + a.hit]; const ok = verdict === 'perfect' || verdict === 'good'; boxFlash = r.guard ? { v: ok ? verdict : 'miss', t: now(), ring: 1 } : null;
    for (const h of hits) { const u = U(h.uid), [x, y] = chest(u); u.hp = Math.max(0, u.hp - h.dmg); if (ok) { ringFx(x, y, 20, 130, verdict === 'perfect' ? '#fff' : '#8FD0FF', 320, 10); spark(x + 20, y, 16, '#BFE4FF', 500, 320, 400); u.flash = 0.3; } else { burst(x, y, '#FF8A8A', 9, 90); spark(x, y, 22, '#FF7A6B', 560, 460, 700); u.flash = 1; anim(u, 'flinch'); } const q = ok ? -10 : -34; tween(90, (p) => { u.x = q * p; }).then(() => tween(260, (p) => { u.x = q * (1 - p); }, io)); pop(x, y - 80, String(h.dmg), ok ? '#BFE4FF' : '#FF9A8A', ok ? 32 : 46, 900, 'n' + h.uid); }
    if (r.guard) pop(r.ax, r.ay + S.box * 0.95, verdict === 'perfect' ? 'Perfect guard' : verdict === 'good' ? 'Guarded' : verdict === 'early' ? 'Too early' : 'No guard', ok ? '#BFE4FF' : '#FF7A7A', 30, 700, 'g'); punch(ok ? 4 : r.big ? 18 : 9, ok ? 40 : 80, ok ? 0.02 : 0.05); }
  async function foeHome() { const v = ring?.v; ring = null; boxFlash = null; dimTo = 0; focus = null; wide(); if (!v || v.dead) return; const x = v.x, y = v.y; await tween(180, () => {}); v.fr = null; await tween(260, (p) => { v.x = lerp(x, 0, p); v.y = lerp(y, 0, p); v.z = 24 * Math.sin(p * 3.14); v.glow = 0; }, io); v.front = false; }
  function foeMove(uid, p, heal) { const v = U(uid), [x, y] = chest(v), a = meta[v.base].anims, n = a.cast || a.special; v.front = true; if (n) { v.fr = [v.base, n.first + n.hit]; tween(620, () => {}).then(() => { v.fr = null; v.front = false; }); }
    if (heal) { const t = U(heal.uid), [tx, ty] = aim(t); t.hp += heal.n; for (let q = 0; q < 20; q++) parts.push({ x: tx + (Math.random() - 0.5) * 90, y: ty + 70 * Math.random(), vx: 0, vy: -120 - 160 * Math.random(), l: 0, m: 0.9, s: 5, c: '#FFE27A', g: 0, dot: 1 }); streak(x, y, tx, ty, '#FFE27A', 10, 240); pop(tx, ty - 80, '+' + heal.n, '#FFE27A', 40, 1000, 'n' + heal.uid); }
    if (p.charge) { spark(x, y, 36, '#FF7A5B', 420, 700, -500); ringFx(x, v.hy, 20, 170, '#FF7A5B', 600, 12, 0.3); pop(x, y - 110, 'Winding up!', '#FF9A7A', 36, 1100); shake = 4; } if (p.ward) { ringFx(x, y, 20, 170, '#C9D6FF', 500, 12); } }
  const say = (uid, text, c = '#fff', size = 36, ms = 1100) => { const u = U(uid), [x, y] = aim(u); pop(x, y - tallOf(u) * 0.62, text, c, size, ms); };
  const drain = (uid, n) => { const v = U(uid); v.hp = Math.max(0, v.hp - n); v.flash = 0.6; const [x, y] = aim(v); spark(x, y, 24, '#FF9A4D', 420, 500, -400); pop(x, y - 80, String(n), '#FFB066', 38, 800, 'n' + uid); };
  function fall(uid) { const u = U(uid); if (u.dead) return; u.dead = true; u.front = false; u.glow = 0; const [x, y] = chest(u); burst(x, y, '#fff', 14, 170); lines(x, y, 0.3, 380); punch(12, 130, 0.08); anim(u, 'defeat'); if (u.foe) tween(900, () => {}).then(() => tween(600, (p) => { u.fade = 1 - 0.75 * p; })); }

  // ---- the closing box (attacks) and ring (guard)
  function closeness(left, late) { const P = D.press; if (!late) return left > P.boxLeadMs ? null : Math.max(0, left / P.boxLeadMs); if (left > P.lateLeadMs) return null; const fell = P.lateLeadMs - left; if (left <= P.lateSnapMs) return P.lateHang * Math.max(0, left / P.lateSnapMs); return lerp(1, P.lateHang, out3(cl(fell / P.lateFallMs))); }
  function box(x, y, f, c, late, inWin, kind, t) { const b = S.box * (kind === 'ring' ? 0.92 : 1) / cam.z ** 0.35; g.lineJoin = 'miter'; g.globalAlpha = 1; const path = (q, rot) => { g.save(); g.translate(x, y); g.rotate(rot); g.beginPath(); if (kind === 'ring') g.arc(0, 0, q * 0.55, 0, 6.283); else g.rect(-q / 2, -q / 2, q, q); g.restore(); };
    path(b, 0); g.lineWidth = 9; g.strokeStyle = 'rgba(8,10,30,.75)'; g.stroke(); path(b, 0); g.lineWidth = 5; g.strokeStyle = '#fff'; g.stroke(); if (f === null) return; const hang = late && f > 0 && Math.abs(f - D.press.lateHang) < 0.02, j = hang && !reduce ? Math.sin(t * 0.06) * 2.5 : 0, z = b * (1 + 1.9 * f) + j; path(z, 0.5 * f); g.lineWidth = 11; g.strokeStyle = 'rgba(8,10,30,.6)'; g.stroke(); path(z, 0.5 * f); g.lineWidth = 7; g.strokeStyle = inWin ? '#fff' : hang ? '#C9A2FF' : c; g.stroke(); if (hang) text('Wait', x, y + b * 0.5 + 34, 34, '#D9BEFF'); }
  function boxes(ahead) { const t = now() + ahead; const fl = boxFlash && now() - boxFlash.t < 130 ? boxFlash : null;
    if (run && !run.ended && run.k < run.times.length) { const left = run.times[run.k] - t, late = run.late.includes(run.k), f = closeness(left, late); if (f !== null || run.k > 0 || left < D.press.boxLeadMs + 260) box(run.ax, run.ay, f, run.color, late, Math.abs(left) <= D.press.halfWindowMs, 'box', t); }
    if (ring && ring.guard && !ring.done) { const left = ring.hit - t, f = closeness(left, ring.late); if (f !== null) for (const u of ring.T) box(u.hx, u.hy - S.size * 0.5, f, '#8FD0FF', ring.late, Math.abs(left) <= D.press.halfWindowMs, 'ring', t); }
    if (fl) { const r = run || ring; if (r) { const b = S.box * 1.25 / cam.z ** 0.35, p = (now() - fl.t) / 130; g.globalAlpha = 0.55 * (1 - p); g.fillStyle = { perfect: '#fff', good: '#FFC44D', miss: '#FF4D4D' }[fl.v]; if (fl.ring) { g.beginPath(); g.arc(r.ax, r.ay, b * 0.55, 0, 6.283); g.fill(); } else g.fillRect(r.ax - b / 2, r.ay - b / 2, b, b); } }
    if (run?.a.big && !run.ended && run.k === run.times.length - 1) { const left = run.times[run.k] - t, lead = D.press.lateLeadMs; if (left < lead) { const p = cl(1 - left / lead), q = run.fin ? 120 : 64, x = run.ax - 330 * (1 - p), y = run.ay - 620 * (1 - p); g.globalCompositeOperation = 'lighter'; for (const [k, c] of [[1.5, 'rgba(255,90,30,.35)'], [1, '#FF8A3D'], [0.6, '#FFE27A']]) { g.globalAlpha = 0.9; g.fillStyle = c; g.beginPath(); g.arc(x, y, q * k * (0.5 + 0.5 * p), 0, 6.283); g.fill(); } g.globalCompositeOperation = 'source-over'; if (Math.random() < 0.8) parts.push({ x, y, vx: -120, vy: -200, l: 0, m: 0.4, s: 9, c: '#FF8A3D', g: 0, dot: 1 }); } }
    g.globalAlpha = 1; }

  // ---- names, health and what each enemy will do next
  const text = (str, x, y, size, c, al = 'center', w = 800, st = 5) => { g.font = `${w} ${size}px ${FONT}`; g.textAlign = al; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = st; g.strokeStyle = 'rgba(8,10,30,.9)'; g.strokeText(str, x, y); g.fillStyle = c; g.fillText(str, x, y); };
  function plate(u, f) {
    const [x, y0] = [u.hx, u.hy], w = u.foe ? (D.foes[u.id].boss ? 230 : 150) : 110, h = 12, top = y0 - tallOf(u) - (u.foe ? 34 : 18), F = u.foe && D.foes[u.id]; if (u.dead) return; g.globalAlpha = focus && !focus.has(u.uid) ? 0.25 : 1;
    g.fillStyle = 'rgba(8,10,30,.85)'; g.fillRect(x - w / 2 - 3, top - 3, w + 6, h + 6); g.fillStyle = '#fff'; g.fillRect(x - w / 2, top, w * cl(u.lag / f.max), h); g.fillStyle = u.foe ? '#F0555B' : '#5BE08A'; g.fillRect(x - w / 2, top, w * cl(u.hp / f.max), h); const cost = sel?.cost?.[u.uid]; if (cost) { const l = cl((u.hp - cost) / f.max); g.fillStyle = `rgba(255,214,92,${0.65 + 0.35 * Math.sin(vt * 0.007)})`; g.fillRect(x - w / 2 + w * l, top, w * (cl(u.hp / f.max) - l), h); }
    if (!u.foe) { g.globalAlpha = 1; return; } if (run && run.fin) { g.globalAlpha = 1; return; }
    const guardUp = f.ward && !F.armoured; text(run || ring ? F.name : guardUp ? `${F.name}, shield up` : F.tag ? `${F.name}, ${F.tag.toLowerCase()}` : F.name, x, top - 18, tall ? 31 : 24, !run && !ring && armoured(D, f) ? '#C9D6FF' : '#fff'); if (run || ring) { g.globalAlpha = 1; return; }
    const p = f.plan, who = p?.target && unit(fight, p.target)?.hp > 0 ? D.heroes[unit(fight, p.target).id].name : ''; const say = f.stun ? 'Stunned' : p.charge ? 'Winding up for a big blow' : p.ward ? 'Next: raises shield' : p.heal ? 'Next: heals an ally' : p.all ? `Next: ${p.name}, everyone!` : `Next: ${p.name}${who ? ', ' + who : ''}`; text(say, x, y0 + (tall ? 29 : 26), tall ? 29 : 21, f.stun ? '#9AF' : p.big || p.charge ? '#FF8A6B' : '#E6EAF5'); if (f.burn) text(`Burning ${f.burn}`, x + w / 2 + 8, top + 6, 22, '#FFB066'); g.globalAlpha = 1;
  }

  function sprite(u, t) {
    let sh, fr; const m0 = meta[u.base]; if (u.fr) [sh, fr] = u.fr; else { sh = u.base; const a = m0.anims[u.anim || 'idle']; let e = u.anim ? vt - u.t0 : (vt + u.seed) % a.ms.reduce((p, q) => p + q), i = 0; while (i < a.ms.length - 1 && e >= a.ms[i]) e -= a.ms[i++]; if (u.anim && u.anim !== 'defeat' && vt - u.t0 > a.ms.reduce((p, q) => p + q)) { u.anim = null; i = 0; return sprite(u, t); } fr = a.first + i; }
    const m = meta[sh], k = tallOf(u) / m.stand, [x, y] = at(u), quiet = focus && !focus.has(u.uid) ? 0.45 : 1; g.globalAlpha = 0.35 * u.fade * quiet; g.fillStyle = '#0A0C24'; g.beginPath(); g.ellipse(u.hx + u.x, u.hy + u.y + 2, tallOf(u) * 0.3 * (1 - Math.min(0.5, u.z / 500)), tallOf(u) * 0.075, 0, 0, 6.283); g.fill();
    if (u.glow > 0.02) { const c = u.foe ? '255,90,60' : { knight: '255,214,110', rogue: '120,230,255', mage: '255,150,70' }[u.id], q = g.createRadialGradient(x, y - tallOf(u) * 0.5, 0, x, y - tallOf(u) * 0.5, tallOf(u) * 0.85); q.addColorStop(0, `rgba(${c},.75)`); q.addColorStop(1, `rgba(${c},0)`); g.globalAlpha = u.glow; g.fillStyle = q; g.fillRect(x - 300, y - 400, 600, 600); }
    g.save(); g.globalAlpha = u.fade * (quiet < 1 ? 0.6 : 1); g.translate(x, y); if (u.rot) g.rotate((u.rot * Math.PI) / 180); g.scale(u.foe ? -k : k, k); g.imageSmoothingEnabled = false; const sx = (fr % m.cols) * m.w, sy = Math.floor(fr / m.cols) * m.h; g.drawImage(img[sh], sx, sy, m.w, m.h, -m.anchorX, -m.groundY, m.w, m.h);
    if (u.flash > 0.03) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = u.flash * u.fade; for (let i = 0; i < 2; i++) g.drawImage(img[sh], sx, sy, m.w, m.h, -m.anchorX, -m.groundY, m.w, m.h); } g.restore();
  }

  // ---- one frame
  function frame(dt, ahead = 0, draw = true) {
    let d = dt; if (hold > 0) { const h = Math.min(hold, dt); hold -= h; d = dt - h; } vt += d;
    for (const w of [...tweens]) { w.t += d; const p = Math.min(1, w.t / w.ms); w.fn(w.ease(p)); if (p >= 1) { tweens.splice(tweens.indexOf(w), 1); w.res(); } }
    if (run) attackFrame(); if (ring) foeFrame(); const q = 1 - Math.exp(-dt / 150); for (const k of ['x', 'y', 'z']) cam[k] += (camTo[k] - cam[k]) * q; dim += (dimTo - dim) * (1 - Math.exp(-dt / 180)); if (hold <= 0) kick *= Math.exp(-dt / 110); shake *= Math.exp(-dt / 130); if (shake < 0.3) shake = 0; flash *= Math.exp(-dt / 90);
    for (const u of Object.values(units)) { u.flash *= Math.exp(-d / 70); u.rot *= Math.exp(-d / 110); u.lag += (u.hp - u.lag) * (1 - Math.exp(-dt / 260)); }
    for (const f of [...fxs]) { f.t += d; if (f.t >= f.ms) fxs.splice(fxs.indexOf(f), 1); } for (const p of pops) p.t += dt; pops = pops.filter((p) => p.t < p.ms); const ds = d / 1000; parts = parts.filter((p) => { p.l += ds; p.vy += p.g * ds; p.vx *= 1 - 1.6 * ds; p.vy *= 1 - 1.6 * ds; p.x += p.vx * ds; p.y += p.vy * ds; return p.l < p.m; }); if (band) { band.t += dt; if (band.t >= band.ms) band = null; }
    if (draw) paint(ahead);
  }
  function paint(ahead) {
    drawn++; const K = s * dpr; g.setTransform(K, 0, 0, K, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.fillStyle = '#0b0d22'; g.fillRect(0, 0, W, H);
    const z = cam.z + kick, jx = (Math.random() - 0.5) * 2 * shake, jy = (Math.random() - 0.5) * 2 * shake, cx = cl(cam.x, W / 2 / z, W - W / 2 / z), cy = cl(cam.y, H / 2 / z - 40, H - H / 2 / z + (tall ? 260 : 65)); g.translate(W / 2 + jx, H / 2 + jy); g.scale(z, z); g.translate(-cx, -cy);
    if (bg) { const k = tall ? 1160 / 1080 : Math.max(W / 1920, H / 1080) * 1.04, bw = 1920 * k, bh = 1080 * k, y0 = tall ? oy - 60 : (H - bh) / 2 - 20, end = tall ? H + 270 : Math.max(y0 + bh, H + 70), fl = D.stage.floor[bgSrc] || (tall ? D.stage.floorTall : null), iw = bg.naturalWidth, ih = bg.naturalHeight; g.imageSmoothingEnabled = true; if (!fl) g.drawImage(bg, (W - bw) / 2, y0, bw, end - y0); else { const [cut, h, to] = fl, fw = tall ? 1.6 : 1, mid = lerp(tall ? oy : 0, tall ? oy + 1090 : H, to), top = tall ? oy - 60 : -40; g.drawImage(bg, 0, ih * h, iw, ih * (1 - h), (W - bw * fw) / 2, mid - 1, bw * fw, end - mid + 1); g.drawImage(bg, 0, ih * cut, iw, ih * (h - cut), (W - bw) / 2, top, bw, mid - top); } if (tall) { const q = g.createLinearGradient(0, oy + 1000, 0, oy + 1500); q.addColorStop(0, 'rgba(14,17,40,0)'); q.addColorStop(1, 'rgba(14,17,40,.85)'); g.fillStyle = q; g.fillRect(0, oy + 1000, W, H); } }
    if (dim > 0.01) { g.globalAlpha = dim; g.fillStyle = '#05061a'; g.fillRect(-200, -200, W + 400, H + 400); g.globalAlpha = 1; }
    if (!fight) return; const list = Object.values(units).sort((a, b) => (a.dead ? -1e4 : 0) - (b.dead ? -1e4 : 0) || a.hy + a.y - b.hy - b.y); const t = now();
    if (sel) for (const id of sel.ids) { const u = U(id); if (!u) continue; const p = 0.5 + 0.5 * Math.sin(vt * 0.007); g.globalAlpha = 0.55 + 0.4 * p; g.strokeStyle = sel.color; g.lineWidth = 6; g.beginPath(); g.ellipse(u.hx, u.hy + 2, tallOf(u) * (0.4 + 0.03 * p), tallOf(u) * 0.12, 0, 0, 6.283); g.stroke(); const [x] = at(u), y = u.hy - tallOf(u) - (u.foe ? 84 : 48) - 8 * p; g.fillStyle = sel.color; g.beginPath(); g.moveTo(x - 15, y - 12); g.lineTo(x + 15, y - 12); g.lineTo(x, y + 8); g.fill(); g.globalAlpha = 1; }
    for (const u of list) if (!u.front) sprite(u, t); if (plates || !run) for (const u of list) if (!u.front || !u.foe) plate(u, unit(fight, u.uid)); for (const u of list) if (u.front) sprite(u, t);
    for (const f of fxs) { g.globalCompositeOperation = f.over ? 'source-over' : 'lighter'; g.save(); f.draw(Math.min(1, f.t / f.ms)); g.restore(); } g.globalCompositeOperation = 'lighter';
    for (const p of parts) { const a = 1 - p.l / p.m; g.globalAlpha = a; g.fillStyle = g.strokeStyle = p.c; g.beginPath(); if (p.dot) { g.arc(p.x, p.y, p.s * (0.4 + a * 0.6), 0, 6.283); g.fill(); } else { g.lineWidth = p.s * a + 0.6; g.lineCap = 'round'; g.moveTo(p.x, p.y); g.lineTo(p.x - p.vx * 0.035, p.y - p.vy * 0.035); g.stroke(); } } g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
    boxes(ahead); for (const p of pops) { const q = p.t / p.ms, inn = cl(q / 0.14), k = lerp(0.4, 1, out3(inn)) * (1 + 0.2 * Math.sin(Math.PI * cl(q / 0.24))); g.save(); g.globalAlpha = q > 0.7 ? (1 - q) / 0.3 : 1; g.translate(p.x, p.y - 34 * out3(q)); g.scale(k, k); text(p.text, 0, 0, p.size, p.c, 'center', 800, Math.max(5, p.size * 0.16)); g.restore(); }
    g.setTransform(K, 0, 0, K, 0, 0); if (band) { const p = band.t / band.ms, a = out3(cl(p / 0.2)), e = in2(cl((p - 0.8) / 0.2)), y = tall ? H * 0.16 : H * 0.17, h = tall ? 170 : 150, x = (-1 + a) * W + e * W; g.save(); g.translate(x, 0); g.fillStyle = 'rgba(8,10,30,.88)'; g.beginPath(); g.moveTo(-50, y + 24); g.lineTo(W + 50, y - 24); g.lineTo(W + 50, y + h - 24); g.lineTo(-50, y + h + 24); g.fill(); g.fillStyle = band.color; g.fillRect(-50, y + h + 4, W + 100, 6); text(band.name, W / 2 + 40 * (1 - p), y + h / 2, tall ? 92 : 104, '#fff', 'center', 800, 12); g.restore(); }
    if (flash > 0.01) { g.globalAlpha = Math.min(0.5, flash); g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); g.globalAlpha = 1; }
  }
  const toScreen = (x, y) => [((x - cam.x) * cam.z + W / 2) * s, ((y - cam.y) * cam.z + H / 2) * s];
  const hitFoe = (px, py) => { let best = null, bd = 1e9; for (const u of Object.values(units)) if (u.foe && !u.dead) { const [x, y] = toScreen(u.hx, u.hy - tallOf(u) * 0.45), dx = Math.abs(px - x), dy = Math.abs(py - y), r = tallOf(u) * s; if (dx < Math.max(44, r * 0.5) && dy < Math.max(44, r * 0.72) && dx + dy < bd) { bd = dx + dy; best = u.uid; } } return best; };
  return { load, loadCount, backdrop, face, layout, setup, frame, begin, land, miss, finish, goHome, foeBegin, foeLand, foeHome, foeMove, say, drain, fall, pop, tween, hitFoe, wide, select: (ids, color, cost) => { sel = ids ? { ids, color, cost } : null; }, spot: (uid) => { const u = U(uid); if (u) toScreen(u.hx, u.hy); return u && toScreen(u.hx, u.hy - tallOf(u) * 0.45); }, get tall() { return tall; }, get drawn() { return drawn; }, get units() { return units; }, get run() { return run; }, get stage() { return { W, H, s }; }, closeness };
}
