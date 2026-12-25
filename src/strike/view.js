// Strike test picture: two pose-swap figures, effects, the closing square, bars, the cut-in. It shows what main.js and
// the rules decided; it never decides a hit. Effects and poses follow tools and timing from arena.html (scored 4.2).
const lerp = (a, b, t) => a + (b - a) * t, cl = (x) => Math.max(0, Math.min(1, x));
export const out3 = (x) => 1 - (1 - x) ** 3, in2 = (x) => x * x, io = (x) => (x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2);

import { createEncoreView } from './encore-view.js';
export function createView(D, now, P = { on: () => false }) {
  const $ = (id) => document.getElementById(id);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let L = D.stage.wide, tall = false, fxr = 1;
  const tweens = []; let vt = 0, hold = 0;    // vt = the picture's own clock: a hit freeze stops it, never the press clock
  const tween = (ms, fn, ease = (x) => x) => new Promise((res) => tweens.push({ t: 0, ms, fn, ease, res }));
  const wait = (ms) => tween(ms, () => {});
  const FX = $('fx'), g = FX.getContext('2d');
  let parts = [], fxs = [], shake = 0, dirty = false;
  const cam = { x: 0, y: 0, z: 1, tx: 0, ty: 0, tz: 1, kick: 0 };
  const units = {}; let heat = 0, heatNow = 0;

  // ---- figures
  const JOBS = [];
  // version H: if this device cannot keep up while effects are drawn, they are drawn with fewer dots. Judged on hits already seen, changed only while nothing is on screen
  let ease = 1, resized = 0, seen = [];
  function steady(dt, busy) {
    if (!P.on('steady')) return; const X = D.polish.steady; if (busy) { if (dt < 1000) seen.push(dt); return; }
    if (!seen.length) return; const n = seen.length, slow = seen.filter((x) => x > X.slowMs).length / n; seen = []; if (n < X.frames || ease <= X.least) return; /* one burst of effects at a time */ if (slow < X.share) return;
    ease = Math.max(X.least, ease * X.step); fxr = resized * X.step; resized = fxr; FX.width = L.W * fxr; FX.height = L.H * fxr;
  }
  const LATER = []; // pictures only the end of a fight needs: fetched once the page is ready
  const img = (src) => { const i = new Image(); i.alt = ''; if (/defeat/.test(src)) { LATER.push([i, src]); return i; } i.src = src; JOBS.push(i.decode().catch(() => console.error('picture failed to load: ' + src))); return i; };
  async function load(progress) {
    const [k, s, extra] = await Promise.all(['fight/knight.json', 'fight/sorceress.json', 'strike/poses.json'].map((f) => fetch(f).then((r) => r.json())));
    units.hero = make('hero', k, 'knight', ['idle-windup', 'windup-strike-1', 'windup-strike-2', 'recoil-idle', 'idle-charge', 'charge-release', 'release-idle', 'idle-recoil'], extra);
    units.enemy = make('enemy', s, 'sorceress', ['idle-windup', 'windup-release-1', 'windup-release-2', 'release-idle', 'idle-recoil', 'recoil-idle', 'recoil-defeat'], {});
    cutArt.three = img('strike/cutin-3.webp'); cutArt.five = img('strike/cutin-5.webp');
    JOBS.push(...[$('bgGround'), $('bgFar')].map((i) => i.decode().catch(() => {})));
    let n = 0; JOBS.forEach((j) => j.then(() => progress(++n / JOBS.length))); await Promise.all(JOBS); for (const [i, src] of LATER) i.src = src;
    layout(); for (const u of Object.values(units)) show(u, 'idle');
  }
  let barsEnd = 0; const cutArt = {}; // barsEnd: where the health bars stop, so a damage number never slides under them
  let lookNow = null; const C = D.flow2.J.rules.combos, art = (id) => C[id].art || id, look = (id) => ({ ...C[id], ...lookNow?.[art(id)] }); // colours a fighter brings with her
  function setLook(l, partner) { lookNow = l; const u = units.hero; u.tint = partner ? 'sepia(.45) saturate(1.7) hue-rotate(-22deg) brightness(.9)' : ''; $('cut').classList.toggle('partner', !!partner); $('cut').classList.toggle('neon', !!l); document.body.classList.toggle('neon', !!l); units.hero.aura.style.background = `radial-gradient(closest-side,rgba(${l ? l.five.glow : '255,226,122'},.75),transparent)`; }
  let energyNow = 0, energyGlow = 0; // round 3: how far the fight has lifted the song. n = null hides it
  function mood(n, max, power, glow = n) { const el = $('energy'); el.hidden = n === null; $('power').textContent = power || ''; while (n !== null && el.querySelectorAll('b').length > max) el.querySelector('b').remove(); while (n !== null && el.querySelectorAll('b').length < max) el.querySelector('b').before(document.createElement('b')); $('note').classList.toggle('show', n !== null); const up = n > energyNow; energyNow = n || 0; [...el.querySelectorAll('b')].forEach((b, i) => { b.classList.toggle('on', i < energyNow); b.classList.toggle('new', up && i === energyNow - 1); }); $('mood').style.opacity = Math.min(1, glow === n ? energyNow / max : glow / 9.6) * 0.75; energyGlow = glow || 0; }
  function notches(n, at) { const h = $('barE').querySelector('.hp'); for (const e of h.querySelectorAll('u')) e.remove(); for (let i = 1; i < n; i++) { const u = document.createElement('u'); u.style.left = `${(100 * i) / n}%`; h.append(u); } for (const f of at || []) if (f) { const u = document.createElement('u'); u.style.left = `${100 * (1 - f)}%`; h.append(u); } } // version G: her health in bars; version J: marks where it holds until the next drop
  // tag team: out with a hop, in again as the other fighter, landing on the bar line at half time
  async function tagIn(ms, change, text) { const u = units.hero, gone = -(L.heroX + 330); set(u, 'charge'); await tween(ms / 2, (p) => { u.x = gone * p; u.y = -60 * L.size * Math.sin(p * 3.14); }, in2); change(); pop(Math.max(L.heroX, tall ? 210 : 0), L.groundY - 1090 * L.size, text, '#fff', tall ? 52 : 50, 1300); set(u, 'leap'); await tween(ms / 2, (p) => { u.x = gone * (1 - p); u.y = -120 * L.size * Math.sin(p * 3.14); }, out3); u.x = u.y = 0; set(u, 'idle'); const c = look('three').color; ring(L.heroX, L.groundY, 30, 320, c, 420, 12, 0.22); spark(L.heroX, L.groundY - 200 * L.size, 26, c, 620, 500, 500); }
  function make(id, m, key, smears, extra) {
    const u = { id, m, x: 0, y: 0, rot: 0, sx: 1, sy: 1, flash: 0, glow: 0, imgs: {}, reach: { ...m.reach }, base: 1000 / m.height.idle };
    u.el = document.createElement('div'); u.el.className = 'unit';
    u.aura = document.createElement('div'); u.aura.className = 'aura'; u.el.append(u.aura);
    const add = (n, src, w, h, ax, gy) => { const i = img(src); i.style.cssText = `left:${-ax}px;top:${-gy}px;width:${w}px;height:${h}px`; u.imgs[n] = i; u.el.append(i); };
    for (const n of [...(id === 'hero' ? ['idle', 'windup', 'strike', 'recoil', 'charge', 'release', 'defeat'] : ['idle', 'windup', 'release', 'recoil', 'defeat'])]) add(n, `fight/${key}-${n}.webp`, m.w, m.h, m.anchorX, m.groundY);
    for (const n of smears) add('smear-' + n, `fight/${key}-smear-${n}.webp`, m.w, m.h, m.anchorX, m.groundY);
    for (const [n, p] of Object.entries(extra)) { add(n, `strike/knight-${n}.webp`, p.w, p.h, p.ax, p.gy); u.reach[n] = p.reach; }
    u.aura.style.cssText = `left:-420px;top:-1010px;width:840px;height:1040px;background:radial-gradient(closest-side,${id === 'hero' ? 'rgba(255,226,122,.75)' : 'rgba(47,214,196,.75)'},transparent)`;
    $('units').append(u.el); u.sh = document.createElement('div'); u.sh.className = 'shadow'; $('shadows').append(u.sh);
    return u;
  }
  function show(u, name) { const i = u.imgs[name]; if (u.cur !== i) { u.cur?.classList.remove('on'); i.classList.add('on'); u.cur = i; } if (!name.startsWith('smear')) u.pose = name; u.shown = name; }
  async function swap(u, to, via) { const tok = (u.tok = (u.tok || 0) + 1); if (via) { show(u, 'smear-' + via); await wait(42); if (tok !== u.tok) return; } show(u, to); }
  const set = (u, name) => { u.tok = (u.tok || 0) + 1; show(u, name); };
  const homeX = (u) => (u.id === 'hero' ? L.heroX : L.enemyX);
  const at = (u) => [homeX(u) + u.x, L.groundY + u.y];
  const chest = (u) => { const [x, y] = at(u); return [x + (u.id === 'hero' ? 10 : -14) * L.size, y - 640 * L.size]; };
  const target = () => [L.enemyX - 14 * L.size, L.groundY - 620 * L.size]; // the square stays put while she is knocked about

  // ---- layout
  function layout() {
    tall = innerHeight > innerWidth * 1.15; L = tall ? D.stage.tall : D.stage.wide;
    const s = Math.min(innerWidth / L.w, innerHeight / L.h), st = $('stage');
    // fill the screen: the stage grows past its edges rather than leaving bars
    const W = Math.max(L.w, innerWidth / s), H = Math.max(L.h, innerHeight / s);
    st.style.width = W + 'px'; st.style.height = H + 'px'; st.style.transform = `scale(${s})`;
    L = { ...L, W, H, s, heroX: L.heroX + (W - L.w) / 2, enemyX: L.enemyX + (W - L.w) / 2, groundY: L.groundY + (H - L.h) * (tall ? 0.5 : 0.5) };
    if (document.body.classList.contains('laneUp')) L.groundY += (tall ? D.flow2.K.laneUp.tall : innerHeight < 480 ? D.flow2.K.laneUp.flat : D.flow2.K.laneUp.wide) / s; // version K: they stand a little lower, to make room for the lane over their heads
    document.body.style.setProperty('--head', ((L.groundY - 1000 * L.size) * s).toFixed(1) + 'px');
    fxr = Math.min(2, Math.max(1, s * Math.min(2, devicePixelRatio || 1))) * (P.on('steady') ? ease : 1); resized = fxr; FX.width = W * fxr; FX.height = H * fxr; FX.style.width = W + 'px'; FX.style.height = H + 'px';
    const cover = Math.max(1, (W + 120) / L.bgW, (H + 60) / (L.bgW * 0.5623)), bw = L.bgW * cover; // painting 16:9
    for (const id of ['bgGround', 'bgFar']) Object.assign($(id).style, { left: (tall ? W / 2 - bw * 0.42 : (W - bw) / 2) + 'px', top: (tall ? H - bw * 0.5623 + 10 : (H - bw * 0.5623) / 2) + 'px', width: bw + 'px', height: id === 'bgGround' ? bw * 0.5623 + 'px' : 'auto' });
    const k = tall ? 1.05 : 1, hudTop = (tall ? 142 : innerHeight < 480 ? (innerWidth < 800 ? 108 : 74) : 100) / s;
    const bw2 = tall ? W * 0.44 : 430;
    for (const [id, side] of [['barH', 'left'], ['barE', 'right']]) { const b = $(id); b.style.cssText = `${side}:${tall ? 24 : 40}px;top:${hudTop}px;width:${bw2}px`; b.querySelector('.nm').style.fontSize = 34 * k + 'px'; b.querySelector('.hp').style.height = 30 * k + 'px'; } barsEnd = hudTop + 70 * k;
    const c = $('cut'); c.style.top = (tall ? H * 0.2 : H * 0.17) + 'px'; c.style.height = (tall ? 330 : 330) + 'px'; c.querySelector('.cn').style.fontSize = (tall ? 104 : 132) + 'px';
    const [tx, ty] = target(); $('pips').style.cssText = `left:${tx}px;top:${ty + L.square * 0.5 + 66}px`;
    for (const u of Object.values(units)) { u.el.style.left = homeX(u) + 'px'; u.el.style.top = L.groundY + 'px'; u.sh.style.left = homeX(u) + 'px'; u.sh.style.top = L.groundY + 'px'; }
  }
  addEventListener('resize', layout);

  // ---- effects (from arena.html)
  const addFx = (ms, draw, over) => fxs.push({ t: 0, ms, draw, over });
  function spark(x, y, n, col, sp, ms, grav = 0) { n = Math.ceil(n * (reduce ? 0.3 : 1)); for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, v = sp * (0.35 + Math.random() * 0.9); parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 0, m: (ms / 1000) * (0.5 + Math.random() * 0.8), s: 2 + Math.random() * 3, c: col, g: grav }); } }
  function slash(cx, cy, r, a0, a1, col) { addFx(300, (p) => { const sw = out3(Math.min(1, p * 2.6)), fade = 1 - in2(Math.max(0, (p - 0.3) / 0.7)), e = lerp(a0, a1, sw); g.globalAlpha = fade; g.fillStyle = col; g.beginPath(); g.arc(cx, cy, r, a0, e, a1 < a0); g.arc(cx + Math.cos((a0 + e) / 2) * r * 0.24, cy + Math.sin((a0 + e) / 2) * r * 0.24, r * 0.84, e, a0, a1 > a0); g.closePath(); g.fill(); }); }
  function ring(x, y, r0, r1, col, ms, w, flat = 1) { addFx(ms, (p) => { g.globalAlpha = 1 - p; g.strokeStyle = col; g.lineWidth = w * (1 - p) + 1; g.beginPath(); g.ellipse(x, y, lerp(r0, r1, out3(p)), lerp(r0, r1, out3(p)) * flat, 0, 0, 6.283); g.stroke(); }); }
  function burst(x, y, col, n, len, q = 1) { const rays = Array.from({ length: n }, () => [Math.random() * 6.283, 0.5 + Math.random() * 0.7]); addFx(230, (p) => { g.globalAlpha = 1 - p; g.strokeStyle = col; g.lineCap = 'round'; for (const [a, k] of rays) { const r0 = (18 + p * 60) * q, r1 = r0 + len * k * (1 - p * 0.5); g.lineWidth = (13 * (1 - p) + 2) * q; g.beginPath(); g.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0); g.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1); g.stroke(); } }); }
  function glowFlash(x, y, R, a, ms = 320) { if (reduce) a *= 0.3; addFx(ms, (p) => { const gr = g.createRadialGradient(x, y, 0, x, y, R); gr.addColorStop(0, 'rgba(255,255,255,.95)'); gr.addColorStop(0.45, 'rgba(255,240,200,.4)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.globalAlpha = a * (1 - p); g.fillStyle = gr; g.beginPath(); g.arc(x, y, R, 0, 6.283); g.fill(); }); }
  function speedLines(x, y, a = 0.75, ms = 480) { const rays = Array.from({ length: 36 }, (_, i) => [(i / 36) * 6.283 + Math.random() * 0.12, 0.6 + Math.random() * 0.4]); addFx(ms, (p) => { g.globalAlpha = a * (1 - in2(p)); g.fillStyle = '#fff'; for (const [an, k] of rays) { const r0 = lerp(230, 330, p), r1 = 1900, w = 0.02 * k; g.beginPath(); g.moveTo(x + Math.cos(an) * r0, y + Math.sin(an) * r0); g.lineTo(x + Math.cos(an - w) * r1, y + Math.sin(an - w) * r1); g.lineTo(x + Math.cos(an + w) * r1, y + Math.sin(an + w) * r1); g.closePath(); g.fill(); } }, true); }
  // version H: the same column of light with soft sides and a round foot, painted once and stretched
  const beams = {}; function beam(rgb) { if (beams[rgb]) return beams[rgb]; const c = document.createElement('canvas'), n = 128; c.width = c.height = n; const k = c.getContext('2d'), im = k.createImageData(n, n), [r, gg, b] = rgb.split(',').map(Number); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const u = Math.abs((x + 0.5) / n * 2 - 1), v = (y + 0.5) / n, foot = v > 0.94 ? Math.max(0, 1 - ((v - 0.94) / 0.06) ** 2 - u * u) ** 0.5 : 1, i = (y * n + x) * 4; im.data[i] = r; im.data[i + 1] = gg; im.data[i + 2] = b; im.data[i + 3] = 255 * Math.min(1, (1 - u ** 2.2) ** 1.3) * (0.08 + 0.92 * v) * Math.min(1, foot * 1.2); } k.putImageData(im, 0, 0); return (beams[rgb] = c); }
  function softPillar(x, y, glow) { addFx(620, (p) => { const w = 250 * (1 - in2(p)) * Math.min(1, p / 0.05 + 0.4), h = y + 130; for (const [k, c, a] of [[1.1, glow, 0.45], [0.62, glow, 0.8], [0.3, '255,255,255', 0.9]]) { g.globalAlpha = a * (1 - p * 0.4); g.drawImage(beam(c), x - w * k, -100, w * k * 2, h); } }); }
  function pillar(x, y, glow) { if (P.on('clean')) return softPillar(x, y, glow); addFx(620, (p) => { const col = (c, a) => { const gr = g.createLinearGradient(0, -100, 0, y); gr.addColorStop(0, `rgba(${c},.1)`); gr.addColorStop(1, `rgba(${c},${a})`); return gr; }; const w = 230 * (1 - in2(p)) * Math.min(1, p / 0.05 + 0.4); g.globalAlpha = 1 - p * 0.4; for (const [k, c, a] of [[1, glow, 0.35], [0.55, glow, 0.8], [0.22, '255,255,255', 1]]) { g.fillStyle = col(c, a); g.fillRect(x - w * k, -100, w * k * 2, y + 100); } }); }
  function orb(x0, y0, x1, y1, ms) { addFx(ms, (p) => { const e = in2(p) * 0.5 + p * 0.5, x = lerp(x0, x1, e), y = lerp(y0, y1, e) - Math.sin(p * 3.14) * 70; parts.push({ x, y, vx: (Math.random() - 0.5) * 60, vy: (Math.random() - 0.5) * 60, l: 0, m: 0.3, s: 9, c: '#6FF0E0', g: 0, dot: 1 }); for (const [r, c] of [[34, 'rgba(47,214,196,.4)'], [21, '#6FF0E0'], [10, '#fff']]) { g.globalAlpha = 1; g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 6.283); g.fill(); } }); }
  function pop(x, y, text, col, size, ms = 850, from = 0.4) { if (!encore.on && document.body.classList.contains('laneUp')) { const low = L.groundY - 1000 * L.size + 96; if (y < low) { y = low; if (/^\d+$/.test(text)) x = Math.min(Math.max(x, L.enemyX + (tall ? 150 : 175) * (L.size / 0.42)), L.W - size * 0.7 - (tall ? 110 : 0)); } } /* clear of the lane, and of the square */ const d = document.createElement('div'); d.className = 'pop cond'; d.textContent = text; d.style.cssText = `left:${x}px;top:${y}px;font-size:${size}px;color:${col}`; $('pops').append(d); tween(ms, (p) => { const inn = cl(p / 0.14), sc = lerp(from, 1, out3(inn)) * (1 + 0.25 * Math.sin(Math.PI * cl(p / 0.24))); d.style.transform = `translate(-50%,${-(20 + 60 * out3(p))}px) rotate(-5deg) scale(${sc.toFixed(3)})`; d.style.opacity = p > 0.7 ? (1 - p) / 0.3 : 1; }).then(() => d.remove()); return d; }

  // ---- the attack. Each press has a wind-up drawing shown before it and a strike drawing shown the instant it lands.
  const MOVES = {
    three: [{ wind: 'windup', via: 'idle-windup', hit: 'strike' }, { wind: 'charge', hit: 'rising' }, { wind: 'charge', hit: 'release', glow: 1, fin: 'pillar' }],
    five: [{ wind: 'windup', via: 'idle-windup', hit: 'strike' }, { wind: 'charge', hit: 'backfist' }, { wind: 'windup', hit: 'rising' }, { wind: 'charge', hit: 'release' }, { wind: 'leap', hit: 'slam', leap: 1, fin: 'slam' }],
    // version J's four new rhythms, from the same drawings
    pairs: [{ wind: 'windup', via: 'idle-windup', hit: 'strike' }, { wind: 'charge', hit: 'backfist' }, { wind: 'windup', hit: 'rising' }, { wind: 'charge', hit: 'release', glow: 1, fin: 'pillar' }],
    bell: [{ wind: 'windup', via: 'idle-windup', hit: 'strike' }, { wind: 'charge', hit: 'rising' }, { wind: 'windup', hit: 'backfist' }, { wind: 'leap', hit: 'slam', leap: 1, fin: 'slam' }],
    six: [{ wind: 'windup', via: 'idle-windup', hit: 'strike' }, { wind: 'charge', hit: 'backfist' }, { wind: 'windup', hit: 'rising' }, { wind: 'charge', hit: 'backfist' }, { wind: 'windup', hit: 'strike' }, { wind: 'charge', hit: 'release', glow: 1, fin: 'pillar' }],
    rise: [{ wind: 'windup', via: 'idle-windup', hit: 'strike' }, { wind: 'charge', hit: 'release' }, { wind: 'windup', hit: 'rising' }, { wind: 'charge', hit: 'backfist' }, { wind: 'windup', hit: 'strike' }, { wind: 'charge', hit: 'rising' }, { wind: 'leap', hit: 'slam', leap: 1, fin: 'slam' }],
  };
  // version I: the streak move is staged in encore-view.js with these tools
  let camTo = null; const encore = createEncoreView(D, now, { L: () => L, tall: () => tall, g, units, tween, wait, addFx, ring, spark, burst, glowFlash, speedLines, slash, softPillar, pop, set, chest, reduce, kick: (v) => { cam.kick = Math.max(cam.kick, reduce ? 0 : v); }, shake: (v) => { shake = Math.max(shake, v); }, hold: (v) => { hold = Math.max(hold, reduce ? 0 : v); }, heat: (v) => { heat = v; }, cam: (c) => { camTo = c; }, clear: (ms) => { clear = { t: 0, ms }; }, title: (name, tier, ms) => { lookTitle = [name, 'e' + tier]; cutIn(tier % 2 ? 'three' : 'five', ms); lookTitle = null; } });
  // version K: one combo away from a finisher
  function call(X) { pop(L.W / 2, document.body.classList.contains('laneUp') ? L.groundY - 480 * L.size : L.H * (tall ? 0.3 : 0.27), 'Finisher ready', X.color, tall ? 78 : 84, 1100); const [x, y] = chest(units.hero); ring(x, y, 40, 420 * (L.size / 0.42), X.color, 620, 12); spark(x, y, 40, X.color, 700, 700, -300); }
  function streak(n, lost, levels) { if (levels !== undefined) { $('streak').classList.toggle('lv', levels); $('streak').querySelector('span').textContent = levels ? 'Finishers' : 'Drops in a row'; } const el = $('streak'); el.hidden = n === null; if (n === null) return; const b = [...el.querySelectorAll('i')]; b.forEach((e, i) => { const on = i < n, fresh = on && !e.classList.contains('on'); e.classList.toggle('on', on); e.classList.toggle('new', fresh); }); el.classList.toggle('lost', !!lost); el.querySelector('em').textContent = lost ? 'Streak lost' : !el.classList.contains('lv') && n >= 1 && n < 5 ? D.encore[Math.min(5, n + 1)].name + ' next' : ''; }
  let lookTitle = null;
  let run = null;   // the combo on screen: { id, times (page ms of each perfect moment), k, from }
  const contactX = (u, name) => L.enemyX - L.heroX - (u.reach[name] * u.base + 105) * L.size;
  function begin(id, t0, times, beats, read) { /* read = version L's cues, see data.js */ run = { read: read || null, id, t0, times, k: 0, ended: false, lastHit: null, startX: units.hero.x }; pips(times.length, beats); }
  // version L: in every gap she holds the last blow a moment, coils, then lunges, and the lunge and the blade's trail arrive exactly on the press.
  // All of it is worked out from the same list of press times that judges the press, and all of it shrinks with the gap.
  function readFor(k, left) {
    const X = run.read, u = units.hero, q = L.size / 0.42, m = MOVES[run.id][k], prev = k ? run.lastHit ?? run.times[k - 1] : run.t0, gap = run.times[k] - prev, since = now() - prev, near = contactX(u, m.hit), last = k === run.times.length - 1, back = near - X.pull * (last ? 1.25 : 1) * q, go = Math.min(X.lunge, gap * X.lungePart); let from;
    if (k) { const still = Math.min(X.holdMs, gap * X.holdPart); if (since < still) return; from = prev + still; }
    else { // the stance, then run in, then coil like every other blow
      from = run.times[0] - Math.min(X.first, gap * 0.6); if (since < 60) return; if (!u.dash && u.pose !== 'windup') swap(u, 'windup', 'idle-windup'); const p = cl((now() - (from - Math.min(X.dashMs, gap * 0.25))) / Math.min(X.dashMs, gap * 0.25));
      if (p < 1) { u.dash = p > 0; u.x = lerp(run.startX - 22 * out3(cl(since / 400)), near, io(p)); if (p > 0.2) show(u, p < 0.6 ? 'smear-windup-strike-1' : 'smear-windup-strike-2'); u.fromX = near; return; }
    }
    if (left > go) {
      const c = cl((now() - from) / Math.max(40, run.times[k] - go - from)), e = out3(c); if (u.shown !== m.wind) set(u, m.wind); u.fromX ??= u.x; u.dash = false; u.x = lerp(u.fromX, back, e); u.rot = -X.lean * e; u.sy = 1 - X.squash * e; u.sx = 1 + X.squash * 0.6 * e; u.y = m.leap ? -190 * L.size * e : 0; u.glow = (m.glow ? 1 : 0.55) * c; run.creep = reduce ? 0 : X.creep * c * c;
      if (Math.random() < (m.glow ? 0.6 : 0.3)) { const [hx, hy] = [at(u)[0], at(u)[1] - 640 * L.size], a = Math.random() * 6.28, r = 150 * q; parts.push({ x: hx + Math.cos(a) * r, y: hy + Math.sin(a) * r, vx: -Math.cos(a) * r * 3.2, vy: -Math.sin(a) * r * 3.2, l: 0, m: 0.3, s: 3 * q, c: look(run.id).color, g: 0 }); }
      return;
    }
    const p = cl(1 - left / go), cut = cl((p - X.cutAt) / (1 - X.cutAt)); if (cut > 0.55) { if (u.shown !== m.hit) set(u, m.hit); } else if (u.shown !== m.wind) set(u, m.wind);
    u.x = lerp(back, near, in2(p)); u.rot = lerp(-X.lean, 0, in2(p)); u.sy = 1 - X.squash * (1 - p); u.sx = 1 + X.squash * 0.6 * (1 - p); u.y = m.leap ? -190 * L.size * (1 - in2(p)) : 0; if (cut > 0) run.swing = { k, q: cut, past: cl(-left / 90), hit: m.hit };
  }
  const swinging = () => run?.swing && !run.ended && run.swing.k === run.k && run.swing.past < 1;
  function drawSwing() { // the blade's path: its tip meets her exactly on the press, then fades
    const w = run.swing, [x0, y0] = chest(units.hero), [x1, y1] = target(), q = L.size / 0.42, R = Math.max(80 * q, Math.hypot(x1 - x0, y1 - y0)) * lerp(0.6, 1, w.q), up = { rising: 1, backfist: 1 }[w.hit] || -1, end = Math.atan2(y1 - y0, x1 - x0), a0 = end + up * 1.35, a1 = lerp(a0, end, w.q), N = 14, A = (i) => lerp(lerp(a0, a1, 0.25 * w.q), a1, i / N);
    g.save(); g.globalCompositeOperation = 'source-over'; g.translate(x0, y0); for (const [c, wide, al] of [[look(run.id).color, 56 * q, 0.6], ['#fff', 26 * q, 0.95]]) { g.globalAlpha = al * (1 - w.past); g.fillStyle = c; g.beginPath(); for (let i = 0; i <= N; i++) g.lineTo(Math.cos(A(i)) * R, Math.sin(A(i)) * R); for (let i = N; i >= 0; i--) { const r = R - wide * (i / N) ** 1.4; g.lineTo(Math.cos(A(i)) * r, Math.sin(A(i)) * r); } g.fill(); } g.restore(); g.globalAlpha = 1;
  }
  function windupFor(k, t) { if (run.read) { readFor(k, t); return; } // where the attacker is, `t` ms before press k
    const u = units.hero, m = MOVES[run.id][k], prev = k ? run.times[k - 1] : run.t0, gap = run.times[k] - prev, since = now() - prev;
    const near = contactX(u, m.hit), back = near - (k ? 60 : 150) * L.size;
    if (k === 0) { // hold the stance, then dash in so the strike drawing arrives on the press
      if (since < 60) return; if (u.pose !== 'windup' || u.shown !== 'windup') if (!u.dash) swap(u, 'windup', u.pose === 'idle' ? 'idle-windup' : null);
      const p = cl(1 - (t - 90) / 260); u.dash = p > 0; u.x = lerp(run.startX - 22 * out3(cl(since / 400)), back, in2(p));
      if (p > 0.35 && p < 1) show(u, p < 0.7 ? 'smear-windup-strike-1' : 'smear-windup-strike-2'); else if (p >= 1) show(u, 'windup'); return;
    }
    const holdMs = Math.min(260, gap * 0.42); if (since < holdMs) return;
    const p = cl((since - holdMs) / Math.max(80, gap - holdMs - 60)); if (u.pose !== m.wind) set(u, m.wind);
    u.fromX ??= u.x; u.x = lerp(u.fromX, back, out3(p)); u.glow = m.glow ? p : 0;
    if (m.leap) { u.y = -190 * L.size * Math.sin(Math.min(1, p) * 1.9); } else u.y = -10 * Math.sin(p * 3.14);
    if (m.glow && Math.random() < 0.5) { const [hx, hy] = [at(u)[0] + 60 * L.size, at(u)[1] - 590 * L.size], a = Math.random() * 6.28, r = 110 * L.size; parts.push({ x: hx + Math.cos(a) * r, y: hy + Math.sin(a) * r, vx: -Math.cos(a) * r * 3, vy: -Math.sin(a) * r * 3, l: 0, m: 0.3, s: 3, c: look(run.id).color, g: 0 }); }
  }
  function land(k, verdict, dmg, big) {
    const u = units.hero, e = units.enemy, c = look(run.id), m = MOVES[run.id][k], n = c.damage.length, last = k === n - 1, lift = (k + 1) / n, q = L.size / 0.42;
    set(u, m.hit); u.dash = false; u.fromX = null; u.x = contactX(u, m.hit); u.y = 0; u.glow = 0; if (run.read) { u.rot = 0; u.sx = u.sy = 1; run.creep = 0; run.swing = null; }
    const [hx, hy] = [L.enemyX + e.x - 30 * L.size, L.groundY - (m.hit === 'slam' ? 560 : m.hit === 'rising' ? 760 : 640) * L.size];
    const A = { strike: [-2.2, 1], rising: [1.6, -1.2], backfist: [2.8, 6.0], release: [-1.4, 1.4], slam: [-2.6, 1.2] }[m.hit];
    slash(hx - 20 * q, hy, (130 + 60 * lift) * q, A[0], A[1], c.color); burst(hx, hy, '#fff', 8 + k * 2, (90 + 70 * lift) * q, q);
    spark(hx, hy, 20 + 14 * k, c.color, (620 + 420 * lift) * q, 480, 900); ring(hx, hy, 24 * q, (150 + 150 * lift) * q, c.color, 380, 12 * q);
    if (verdict === 'perfect') ring(hx, hy, 10 * q, 300 * q, '#fff', 300, 7 * q);
    ring(...[L.heroX + u.x, L.groundY], 30, 190 * q, '#fff', 380, 6, 0.22);
    set(e, 'recoil'); e.flash = last ? (P.on('clean') ? 0.18 : 0.45) : 0.8; const F = P.on('enemy') ? D.polish.enemy : null, push = (last ? 150 : 34 + 12 * k) * (F ? (last ? (tall ? F.lastTall : F.last) : F.push) : 1) * L.size, tok = (e.hit = (e.hit || 0) + 1);
    if (F) { // version H: she is already knocked back on the very frame of the hit, leaning a different way each time, and squashed for a moment
      const lean = (last ? (tall ? 6 : 13) : F.lean) * (k % 2 && !last ? -0.55 : 1), lift = last ? -46 : 0; e.x = push * 0.75; e.rot = lean;
      tween(60, (p) => { if (e.hit === tok) { e.x = push * (0.75 + 0.25 * p); e.rot = lean; e.y = lift * p; } }, out3).then(() => tween(last ? 620 : 270, (p) => { if (e.hit === tok) { e.x = push * (1 - p); e.rot = lean * (1 - p); e.y = lift * (1 - p); } }, io));
      tween(170, (p) => { if (e.hit === tok) { e.sx = 1 - F.squash * (1 - p); e.sy = 1 + F.squash * 0.6 * (1 - p); } }, out3);
    } else tween(90, (p) => { if (e.hit === tok) { e.x = push * p; e.rot = (last ? 9 : 4) * p; e.y = last ? -46 * p : 0; } }, out3).then(() => tween(last ? 620 : 300, (p) => { if (e.hit === tok) { e.x = push * (1 - p); e.rot = (last ? 9 : 4) * (1 - p); e.y = last ? -46 * (1 - p) : 0; } }, io));
    tween(200, (p) => { e.flash = Math.min(e.flash, 1 - p); });
    if (!last) wait(330).then(() => { if (e.hit === tok && !e.down) swap(e, 'idle', 'recoil-idle'); });
    shake = Math.max(shake, last ? 20 : 4 + k * 2.5); hold = Math.max(hold, reduce ? 0 : last ? 150 : 45); cam.kick = last ? 0.2 : 0.028 + 0.012 * k; heat = lift;
    for (const d of $('pops').querySelectorAll('.num')) d.classList.add('old'); // one damage number at a time
    if (last && P.on('clean')) { const top = L.groundY - 1010 * L.size; /* the big number stands clear of her face: beside her on a wide screen, over her head on a tall one */ tall ? pop(Math.min(hx + 20 * q, L.W - 150), Math.max(barsEnd + 150, top - 110), String(dmg), '#fff', 136, 1200).classList.add('num') : pop(Math.min(L.enemyX + 275 * q, L.W - 170), Math.max(barsEnd + 170, top + 130), String(dmg), '#fff', 130, 1200).classList.add('num'); }
    else pop(hx + (k % 2 ? 90 : 20) * q, P.on('grade') ? Math.max(barsEnd + (last ? 150 : 105), hy - (150 + 10 * k) * q) : hy - (150 + 10 * k) * q, String(dmg), last ? '#fff' : c.color, (last ? 130 : 58 + 7 * k) * (tall ? 1.05 : 1), last ? 1200 : 700).classList.add('num');
    if (P.on('grade')) (last && big && gradePop?.remove(), last && big ? wait(520) : Promise.resolve()).then(() => grade(verdict)); else if (verdict === 'perfect') pop(hx - 150 * q, hy - 90 * q, 'Perfect', '#fff', tall ? 46 : 36, 380);
    if (last) {
      speedLines(hx, hy, 0.42); glowFlash(hx, hy, 380 * q, 0.45, 300); burst(hx, hy, c.color, 22, 330 * q, 1.4 * q); spark(hx, hy, 90, '#fff', 1500 * q, 700, 1100); ring(L.enemyX, L.groundY - 6, 40, 620 * q, c.color, 700, 22, 0.24); ring(hx, hy, 60, 520 * q, '#fff', 560, 20);
      if (m.fin === 'pillar') pillar(L.enemyX, L.groundY + 8, c.glow); else { spark(L.enemyX, L.groundY - 20, 70, c.color, 900 * q, 800, 1500); glowFlash(L.enemyX, L.groundY - 40, 420 * q, 0.6, 500); }
      $('dim').style.opacity = 0.72; tween(900, (p) => { $('dim').style.opacity = 0.72 * (1 - in2(p)); }); $('flash').style.opacity = reduce ? 0.05 : 0.09; tween(150, (p) => { $('flash').style.opacity = (reduce ? 0.05 : 0.09) * (1 - p); });
    }
    if (last && big) { riding = null; release(hx, hy, c, q); }
    if (last && P.on('drop')) clear = { t: 0, ms: 900 };
    pip(k, 'hit'); if (P.on('grade')) $('pips').children[k]?.classList.add(verdict); squareFlash(verdict); if (last) hideSquare(); run.k = k + 1; run.lastHit = now();
  }
  // version H: the grade of a press, always in the same place (under the square), one word at a time
  let clear = null; // version H: how long the light still keeps off the hero
  let gradePop = null; function grade(v, text) {
    const [x, y] = target(), S = L.square, q = L.size / 0.42, [t, col, size, ms] = { perfect: ['Perfect!', '#fff', tall ? (P.on('clean') ? 62 : 70) : 56, 480], good: ['Good', '#FFC44D', tall ? 54 : 44, 420], miss: [text, '#FF6B6B', tall ? 82 : 72, 950] }[v];
    gradePop?.remove(); gradePop = pop(tall && P.on('clean') ? Math.min(x, L.W - 290) : x, y + S * 0.5 + 150, t, col, size, ms, 0.8); gradePop.classList.add('grade', v);
    if (v === 'perfect') { const r = S * 0.72; addFx(260, (p) => { g.globalAlpha = 1 - p; g.strokeStyle = '#FFE27A'; g.lineCap = 'round'; for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4, r0 = r + 60 * q * out3(p), r1 = r0 + (i % 2 ? 26 : 48) * q * (1 - p * 0.6); g.lineWidth = 9 * q * (1 - p) + 1; g.beginPath(); g.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0); g.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1); g.stroke(); } }); }
    return gradePop;
  }
  // the count-in: a big word on the last beats before the song starts
  function count(ms) { const b = D.beatMs, x = L.W / 2, y = L.H * 0.42; wait(ms - 4 * b).then(() => pop(x, y, 'Ready', '#fff', tall ? 120 : 130, 2 * b)); wait(ms - b * 1.6).then(() => pop(x, y, 'Fight!', '#FFE27A', tall ? 160 : 190, 900)); }
  let missPop = null; const word = (t) => { if (missPop) missPop.textContent = t; };
  function miss(k, word) {
    unride();
    const u = units.hero, [x, y] = target(); pip(k, 'miss'); squareFlash('miss'); run.ended = true; heat = 0; u.dash = false; u.fromX = null; if (run.read) { u.sx = u.sy = 1; u.y = Math.min(0, u.y); }
    if (P.on('grade')) { missPop = grade('miss', word); } else missPop = pop(x, y - 120, word, '#FF8A8A', tall ? 76 : 70, 900); set(u, 'recoil'); const x0 = u.x, y0 = u.y;
    tween(260, (p) => { u.x = x0 - 60 * L.size * p; u.y = y0 * (1 - p); u.rot = -4 * Math.sin(p * 3.14); u.glow = 0; }, out3);
  }
  async function home(fast) { const u = units.hero, x0 = u.x, mine = run, gone = () => P.isH() && run !== mine; /* version H: a new combo has begun while she walks back, so leave it alone */ run && (run.ended = true); $('pips').innerHTML = ''; hideSquare(); heat = heat > 0.9 ? 0.45 : 0; if (u.pose === 'release') await swap(u, 'idle', 'release-idle'); else set(u, 'recoil'); if (gone()) return;
    await tween(fast ? 300 : 380, (p) => { if (gone()) return; u.x = lerp(x0, 0, p); u.y = -90 * L.size * Math.sin(p * 3.14); u.glow = 0; u.rot = 0; }, io); if (gone()) return; ring(L.heroX, L.groundY, 20, 120, '#fff', 300, 5, 0.22); await swap(u, 'idle', u.pose === 'recoil' ? 'recoil-idle' : null); if (!gone()) run = null; }

  // ---- the enemy's turn, on the page clock: wind up at t0, let go, land at tHit
  async function enemyCast(tGo, tHit, until, alive, onGo, onHit) {
    const e = units.enemy, h = units.hero; swap(e, 'windup', 'idle-windup'); const t0 = now();
    await until(tGo, () => { e.glow = cl((now() - t0) / Math.max(1, tGo - t0)); const [x, y] = [at(e)[0] + e.reach.windup * 0.2 * L.size, at(e)[1] - 700 * L.size]; if (Math.random() < 0.5) spark(x - 60 * L.size, y, 1, '#6FF0E0', 160, 350); });
    if (!alive()) return; onGo(); show(e, 'smear-windup-release-1'); wait(42).then(() => { show(e, 'release'); }); tween(420, (p) => { e.glow = 1 - p; });
    const [cx, cy] = chest(h), hx = L.enemyX + e.reach.release * e.base * 0.9 * L.size, hy = L.groundY - 720 * L.size; orb(hx, hy, cx, cy, Math.max(60, tHit - now()));
    await until(tHit); if (!alive()) return; onHit(); burst(cx, cy, '#6FF0E0', 9, 110); spark(cx, cy, 34, '#6FF0E0', 800, 500, 800); ring(cx, cy, 20, 200, '#6FF0E0', 380, 12); shake = Math.max(shake, 7); hold = Math.max(hold, 60);
    set(h, 'recoil'); h.flash = 1; tween(200, (p) => { h.flash = 1 - p; }); tween(110, (p) => { h.x = -40 * L.size * p; h.rot = -5 * p; }, out3).then(() => tween(340, (p) => { h.x = -40 * L.size * (1 - p); h.rot = -5 * (1 - p); }, io)).then(() => { if (!h.down) swap(h, 'idle', 'recoil-idle'); });
    wait(320).then(() => { if (!e.down) swap(e, 'idle', 'release-idle'); });
  }
  const hurtPop = (who, n) => { const [x, y] = chest(units[who]); pop(x, y - 170 * L.size / 0.42, String(n), '#6FF0E0', 72); };
  async function fall(who) { const u = units[who]; u.down = true; u.hit = (u.hit || 0) + 1; const [x, y] = chest(u); speedLines(x, y); shake = 18; hold = reduce ? 0 : 260; cam.kick = 0.16; pop(x, y - 60, 'K.O.!', '#FFE27A', tall ? 150 : 170, 1500); set(u, 'recoil'); await wait(140); await swap(u, 'defeat', who === 'enemy' ? 'recoil-defeat' : null); u.x = 0; u.y = 0; u.rot = 0; }

  // ---- cut-in: in fast, drift, out fast
  function cutIn(id, ms, tier = 0) { if (tier) lookTitle = [C[id].name, 'e' + tier]; const c = $('cut'), i = c.querySelector('img'), n = c.querySelector('.cn'); if (i.src !== cutArt[art(id)].src) i.src = cutArt[art(id)].src; c.dataset.c = lookTitle?.[1] || art(id); n.textContent = lookTitle?.[0] || C[id].name; if (tier) lookTitle = null; n.style.fontSize = (tall ? 104 : 132) * Math.min(1, (tall ? 10 : 13) / n.textContent.length) + 'px'; c.hidden = false; $('pips').style.visibility = 'hidden'; const W = L.W + 160, tok = (cutIn.tok = (cutIn.tok || 0) + 1);
    n.style.left = (tall ? W * 0.36 : W * 0.5) + 'px'; n.style.top = tall ? '54%' : '30%';
    return tween(ms, (p) => { if (tok !== cutIn.tok) return; const a = out3(cl(p / 0.22)), z = in2(cl((p - 0.8) / 0.2)); c.style.transform = `translateX(${(-1 + a) * W + z * W}px)`; i.style.transform = `translateX(${(tall ? -40 : 30) + 50 * p}px)`; n.style.transform = `translateX(${70 * (1 - a) - 40 * p}px)`; }).then(() => { if (tok === cutIn.tok) { c.hidden = true; $('pips').style.visibility = ''; } }); }

  // ---- square, pips, bars
  let sqFlash = null;
  const squareFlash = (kind) => { sqFlash = { kind, until: now() + D.flashMs }; };
  const hideSquare = () => { sqFlash = null; $('sqT').hidden = $('sqO').hidden = $('sqO2').hidden = $('sqO3').hidden = true; };
  function square(frameMs, beatPos) { // drawn for the moment it will be seen: one screen refresh ahead
    const T = $('sqT'), O = $('sqO'), t = now() + frameMs, [x, y] = target(), S = L.square; const flashing = sqFlash && now() < sqFlash.until;
    if (run?.read || !$('sqO2').hidden) for (const [n, e] of [[1, $('sqO2')], [2, $('sqO3')]]) { // version L: the presses after the next one are already closing, thinner and fainter, each on its own time
      const k = run ? run.k + n : 0, l = run?.read && !run.ended && n < run.read.ahead && k < run.times.length ? run.times[k] - t : 1e9, f = l / D.press.squareLeadMs; e.hidden = !(l <= run?.read?.leadMs); /* they close at the same speed as the next one, so they open wider: three quick blows are all on screen at once */ if (!e.hidden) put(e, x, y, S * (1 + (D.squareStartScale - 1) * Math.max(0, f)), run.read.turnDeg * f); }
    if (!run || run.ended || run.k >= run.times.length) { O.hidden = true; T.hidden = !flashing; } else {
      const left = run.times[run.k] - t, lead = D.press.squareLeadMs, first = run.k === 0; T.hidden = first && left > lead + 120 && !flashing; O.hidden = left > lead;
      if (!O.hidden) { const f = Math.max(0, left / lead), z = S * (1 + (D.squareStartScale - 1) * f); put(O, x, y, z, (run.read ? run.read.turnDeg : D.squareTurnDeg) * f); O.style.borderColor = Math.abs(left) <= D.press.halfWindowMs * (run.read ? run.read.wide[run.k] : 1) ? '#fff' : look(run.id).color; } }
    T.dataset.kind = flashing ? sqFlash.kind : ''; if (!T.hidden) put(T, x, y, S * (flashing ? 1 + 0.35 * cl((sqFlash.until - now()) / D.flashMs) : beatPos === null ? 1 : 1 + 0.16 * Math.exp(-5 * (((beatPos % 1) + 1) % 1))), 0); // the target beats with the drum
  }
  const put = (e, x, y, z, deg) => { e.style.width = e.style.height = z + 'px'; e.style.transform = `translate(${x - z / 2}px,${y - z / 2}px) rotate(${deg}deg)`; };
  // beats = version J: the diamonds stand as far apart as the presses do
  function pips(n, beats) { $('pips').innerHTML = Array.from({ length: n }, (_, i) => `<i class="${i === n - 1 ? 'last ' : ''}${i ? '' : 'next'}"${beats && i ? ` style="margin-left:${Math.round((beats[i] - beats[i - 1] - 1) * 18)}px"` : ''}></i>`).join(''); }
  function pip(k, kind) { const all = $('pips').children; all[k]?.classList.remove('next'); all[k]?.classList.add(kind); if (kind === 'hit') all[k + 1]?.classList.add('next'); }
  function bars(h, e, names) { for (const [id, v, n] of [['barH', h, names?.[0]], ['barE', e, names?.[1]]]) { const b = $(id); if (n) b.querySelector('.nm').textContent = n; b.querySelector('.now').style.transform = `scaleX(${v})`; const lag = b.querySelector('.lag'), from = +(lag.dataset.v || 1); if (breaking && id === 'barE') continue; lag.dataset.v = v; wait(260).then(() => tween(300, (p) => { if (+lag.dataset.v === v) lag.style.transform = `scaleX(${lerp(from, v, p)})`; }, io)); } }
  // version H: one of her health bars is gone. The empty piece stays white, then shatters on the next beat
  let breaking = null;
  function holdBar(v) { breaking = { from: +($('barE').querySelector('.lag').dataset.v || 1), v }; }
  function breakBar() {
    if (!breaking) return; const { from, v } = breaking, b = $('barE'), hp = b.querySelector('.hp'), lag = b.querySelector('.lag'), W = hp.offsetWidth, H = hp.offsetHeight, x0 = W * (1 - from), x1 = W * (1 - v); breaking = null; lag.dataset.v = v; lag.style.transform = `scaleX(${v})`;
    const n = reduce ? 6 : 14, box = document.createElement('div'); box.className = 'shards'; box.style.cssText = `left:0;top:${hp.offsetTop}px;width:${W}px;height:${H}px`; b.append(box);
    const S = Array.from({ length: n }, (_, i) => { const e = document.createElement('i'), w = (x1 - x0) / n * (1.1 + Math.random()), h = H * (0.45 + 0.7 * Math.random()); e.style.cssText = `left:${x0 + ((x1 - x0) * i) / n}px;top:${H * 0.4 * Math.random()}px;width:${w}px;height:${h}px;background:${i % 3 ? '#fff' : '#FF8A8A'};clip-path:polygon(${Math.random() * 40}% 0,100% ${Math.random() * 50}%,${60 + Math.random() * 40}% 100%,0 ${50 + Math.random() * 50}%)`; box.append(e); return [e, (Math.random() - 0.5) * 260, -120 - 220 * Math.random(), (Math.random() - 0.5) * 700]; });
    tween(820, (p) => { const s = p * 0.82; for (const [e, vx, vy, r] of S) e.style.transform = `translate(${vx * s}px,${vy * s + 700 * s * s}px) rotate(${r * s}deg)`; box.style.opacity = p > 0.6 ? (1 - p) / 0.4 : 1; }).then(() => box.remove());
    tween(260, (p) => { hp.style.translate = `${(reduce ? 0 : 9 * (1 - p) * Math.sin(p * 40)).toFixed(1)}px 0`; hp.style.filter = p < 1 ? `brightness(${2 - p})` : ''; });
  }
  const banner = (kind, text) => { const b = $('banner'); b.hidden = !kind; if (kind) { b.dataset.k = kind; b.querySelector('.bt').textContent = text; const t = b.querySelector('.bt'), s = b.querySelector('.bb'); tween(420, (p) => { t.style.transform = `rotate(-4deg) scale(${lerp(2.4, 1, p)})`; t.style.opacity = p; s.style.transform = `skewY(-4deg) scaleY(${p})`; }, out3); } };
  function reset() { tweens.length = 0; encore.stop(); camTo = null; fxs = []; parts = []; dirty = true; hold = 0; shake = 0; $('pops').innerHTML = ''; run = null; heat = 0; hideSquare(); $('pips').innerHTML = ''; $('cut').hidden = true; $('pips').style.visibility = ''; cutIn.tok = (cutIn.tok || 0) + 1; for (const u of Object.values(units)) { u.hit = (u.hit || 0) + 1; Object.assign(u, { x: 0, y: 0, rot: 0, sx: 1, sy: 1, flash: 0, glow: 0, down: false, dash: false, fromX: null }); set(u, 'idle'); } banner(); $('dim').style.opacity = 0; clear = breaking = null; for (const e of document.querySelectorAll('.shards')) e.remove(); $('barE').querySelector('.hp').style.filter = ''; }

  // version G: riding the build. From picking the combo to the drop the scene tightens: darker field, brighter hero, embers, camera in
  let restK = 0; const moving = () => encore.on || (run && !run.ended) || Object.values(units).some((u) => u.dash || u.x || u.down);
  let beatPush = 0, beatGlow = 0; // version H: the push and the edge light of the beat now sounding
  let riding = null; const ride = (t0, end, tier = 0) => { if (tier) { $('sky').dataset.n = $('sun').dataset.n = tier; $('sun').style.opacity = 1; } riding = { tier, t0: Math.min(t0, end - 3200), end, beat: D.beatMs }; };
  function unride() { if (!riding) return; if (riding.tier) { const o = +$('sky').style.opacity || 0; tween(500, (p) => { if (!encore.on && !riding) $('sky').style.opacity = (o * (1 - p)).toFixed(3); }); } riding = null; $('dim').style.opacity = 0; units.hero.glow = 0; }
  function rideFrame(d) {
    if (riding.tier) { const a = cl((now() - riding.t0) / (riding.end - riding.t0)), X = D.encore[riding.tier]; $('sky').style.opacity = (0.6 * X.sky * a).toFixed(3); $('sun').style.transform = `translate(-50%,${(120 - 62 * a * a).toFixed(1)}%)`; } // version K: the finisher's own sky gathers while she earns it
    const t = now(), p = cl((t - riding.t0) / (riding.end - riding.t0)), e = p * p, u = units.hero, q = L.size / 0.42, thump = reduce ? 0 : Math.exp(-5 * ((((t - riding.end) / riding.beat) % 1) + 1) % 1);
    if (P.on('build')) { // on the beat for real: one push a beat, growing; the field closes in from the start, a step darker every bar; the edges beat too
      const B = D.polish.build, left = (riding.end - t) / riding.beat, ph = (((-left) % 1) + 1) % 1, beatHit = reduce ? 0 : Math.exp(-B.snap * ph), bars = Math.max(0, 1 - left / 8), step = 0.5 * p + 0.5 * bars;
      $('dim').style.opacity = (B.dark * step ** 1.25).toFixed(3); u.glow = Math.max(u.glow, 0.35 + 0.45 * p + 0.2 * beatHit); heat = Math.max(heat, 0.35 + 0.65 * p); beatPush = hold > 0 ? beatPush : B.push * (0.35 + 0.65 * p) * beatHit; beatGlow = (0.15 + 0.35 * p) * beatHit;
      if (!reduce) { shake = Math.max(shake, 4 * e * p); const n0 = Math.floor(-left), puff = n0 !== riding.beatNo; riding.beatNo = n0;
        for (let n = (d / 1000) * (30 + 120 * e) + Math.random() + (puff ? 10 + 26 * p : 0); n >= 1; n--) parts.push({ x: L.W * Math.random(), y: L.groundY + (60 - 160 * Math.random()) * q, vx: (Math.random() - 0.5) * 120, vy: -(300 + 900 * e + (puff ? 260 : 0)) * (0.5 + Math.random()), l: 0, m: 0.7 + 0.6 * Math.random(), s: (2 + 4 * p) * q, c: Math.random() < 0.3 ? '#fff' : look(run?.id || 'three').color, g: 0, dot: Math.random() < 0.4 }); }
      return p;
    }
    $('dim').style.opacity = (0.62 * e).toFixed(2); u.glow = Math.max(u.glow, 0.35 + 0.65 * p); heat = Math.max(heat, 0.35 + 0.65 * p);
    if (!reduce) { shake = Math.max(shake, 5 * e * p); if (hold <= 0) cam.kick = Math.max(cam.kick, 0.035 * p * thump);
      for (let n = (d / 1000) * (20 + 130 * e) + Math.random(); n >= 1; n--) parts.push({ x: L.W * Math.random(), y: L.groundY + (60 - 160 * Math.random()) * q, vx: (Math.random() - 0.5) * 120, vy: -(260 + 900 * e) * (0.5 + Math.random()), l: 0, m: 0.7 + 0.6 * Math.random(), s: (2 + 4 * p) * q, c: Math.random() < 0.3 ? '#fff' : look(run?.id || 'three').color, g: 0, dot: Math.random() < 0.4 }); }
    return p;
  }
  function release(hx, hy, c, q) { // the drop lands: everything the build held back lets go at once
    shake = Math.max(shake, 34); hold = Math.max(hold, reduce ? 0 : 190); cam.kick = reduce ? 0 : 0.3; speedLines(hx, hy, 0.8);
    for (const [r, ms, w] of [[760, 620, 30], [1050, 900, 16], [1350, 1200, 9]]) ring(hx, hy, 80 * q, r * q, r === 1050 ? '#fff' : c.color, ms, w * q);
    spark(hx, hy, 130, c.color, 2100 * q, 900, 700); spark(L.enemyX, L.groundY - 10, 90, '#fff', 1500 * q, 1100, 1600); glowFlash(L.enemyX + 120 * q, hy, 460 * q, 0.3, 420); // no light columns here: they hid her at her best moment
  }
  // ---- one frame. beatPos: beats of music heard so far (the figures breathe with it in version B), or null
  function frame(dt, frameMs, beatPos, high) { // high = her song is at its peak: the edges pulse on the beat
    let d = dt; if (hold > 0) { const h = Math.min(hold, dt); hold -= h; d = dt - h; } vt += d;
    for (let i = tweens.length - 1; i >= 0; i--) { const w = tweens[i]; w.t += d; const p = Math.min(1, w.t / w.ms); w.fn(w.ease(p)); if (p >= 1) { tweens.splice(tweens.indexOf(w), 1); w.res(); } }
    if (run && !run.ended && run.k < run.times.length) windupFor(run.k, run.times[run.k] - now());
    encore.frame(d); square(frameMs, beatPos); beatPush = beatGlow = 0; const rp = riding ? rideFrame(d) : 0;
    const rest = P.on('idle') && beatPos !== null && !reduce && !moving() ? 1 : 0; restK += (rest - restK) * (1 - Math.exp(-dt / 180)); // version H, between attacks: they shift their weight over two bars and breathe deeper, on the beat
    for (const u of Object.values(units)) {
      const calm = u.down || reduce ? 0 : 1, br = calm * (beatPos === null ? Math.sin(vt * 0.0021 + (u.id === 'enemy' ? 1 : 0)) : -Math.cos(beatPos * Math.PI)), S = L.size * u.base, rk = u.down ? 0 : restK, sway = rk * D.polish.idle.sway * Math.sin(((beatPos ?? 0) * Math.PI) / 4 + (u.id === 'enemy' ? 2 : 0));
      u.el.style.transform = `translate(${u.x.toFixed(1)}px,${u.y.toFixed(1)}px) rotate(${(u.rot + sway).toFixed(2)}deg) scale(${(S * u.sx * (1 - br * (0.003 + 0.002 * rk))).toFixed(4)},${(S * u.sy * (1 + br * (0.007 + 0.006 * rk))).toFixed(4)})`;
      u.sh.style.transform = `translateX(${u.x.toFixed(1)}px) scale(${((L.size / 0.42) * (1 + Math.min(0, u.y) / 500)).toFixed(3)})`; u.aura.style.opacity = u.glow > 0.01 ? u.glow.toFixed(2) : 0;
      const f = u.flash > 0.01 ? `brightness(${(1 + u.flash * 2).toFixed(2)}) saturate(${(1 - u.flash * 0.8).toFixed(2)}) ${u.tint || ''}` : u.tint || 'none'; if (f !== u.f) { u.el.style.filter = f; u.f = f; }
    }
    // camera: leans in while a combo runs, kicks on hits, always settles
    const live = run && !run.ended; cam.tz = live ? 1.07 + 0.05 * heat + 0.13 * rp * rp + (run.creep || 0) : 1; cam.tx = live ? L.enemyX - 110 : L.W / 2; cam.ty = L.groundY - 330 * (L.size / 0.42); if (camTo) { cam.tz = camTo.z; cam.tx = camTo.x; }
    const s = 1 - Math.exp(-dt / 170); cam.z += (cam.tz - cam.z) * s; cam.x = cam.x ? cam.x + (cam.tx - cam.x) * s : cam.tx; cam.y = cam.ty; if (hold <= 0) cam.kick *= Math.exp(-dt / 120);
    shake *= Math.exp(-d / 140); if (shake < 0.3) shake = 0; const z = cam.z + (reduce ? 0 : cam.kick) + beatPush, j = reduce ? 0 : shake;
    const cxx = Math.min(0, Math.max(L.W * (1 - z), (1 - z) * cam.x)), cyy = (1 - z) * cam.y;
    $('cam').style.transform = `translate(${(cxx + (Math.random() - 0.5) * 2 * j).toFixed(1)}px,${(cyy + (Math.random() - 0.5) * 2 * j).toFixed(1)}px) scale(${z.toFixed(4)})`;
    heatNow += (heat - heatNow) * (1 - Math.exp(-dt / 120)); const pulse = high && beatPos !== null ? (reduce ? 0.25 : (0.65 + 0.08 * Math.min(4, energyGlow)) * Math.exp(-3 * (((beatPos % 1) + 1) % 1))) : 0; $('heat').style.opacity = Math.max(heatNow * 0.5 + beatGlow, pulse).toFixed(2); if (pulse) $('heat').style.setProperty('--heat', look(Math.floor(beatPos) % 2 ? 'five' : 'three').color); else if (run) $('heat').style.setProperty('--heat', look(run.id).color);
    const blade = swinging(); steady(dt, fxs.length > 0 || parts.length > 0);
    if (fxs.length || parts.length || dirty || blade) {
      g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, FX.width, FX.height); g.setTransform(fxr, 0, 0, fxr, 0, 0);
      for (let i = fxs.length - 1; i >= 0; i--) { const f = fxs[i]; f.t += hold > 0 ? dt * 0.25 : d; const p = Math.min(1, f.t / f.ms); g.globalCompositeOperation = f.over ? 'source-over' : 'lighter'; g.save(); f.draw(p); g.restore(); if (p >= 1) fxs.splice(i, 1); }
      g.globalCompositeOperation = 'lighter'; const ds = d / 1000;
      for (let i = parts.length - 1; i >= 0; i--) { const q = parts[i]; q.l += ds; if (q.l >= q.m) { parts.splice(i, 1); continue; } q.vy += q.g * ds; q.vx *= 1 - 1.6 * ds; q.vy *= 1 - 1.6 * ds; q.x += q.vx * ds; q.y += q.vy * ds; const a = 1 - q.l / q.m; g.globalAlpha = a; g.fillStyle = g.strokeStyle = q.c; g.beginPath(); if (q.dot) { g.arc(q.x, q.y, q.s * (0.4 + a * 0.6), 0, 6.283); g.fill(); } else { g.lineWidth = q.s * a + 0.6; g.lineCap = 'round'; g.moveTo(q.x, q.y); g.lineTo(q.x - q.vx * 0.035, q.y - q.vy * 0.035); g.stroke(); } }
      g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; dirty = fxs.length || parts.length || blade; if (blade) drawSwing();
      if (clear) { // version H: at the big moment the light is held back from the hero, so the pose that lands the blow is what you see
        clear.t += dt; const h = units.hero, q = L.size / 0.42, x = L.heroX + h.x - 6 * q, y = L.groundY + h.y - 215 * q, a = D.polish.drop.clear * cl((clear.ms - clear.t) / 250);
        g.save(); g.globalCompositeOperation = 'destination-out'; g.translate(x, y); g.scale(1, 1.55); const r = 165 * q, gr = g.createRadialGradient(0, 0, 0, 0, 0, r); gr.addColorStop(0, `rgba(0,0,0,${a})`); gr.addColorStop(0.62, `rgba(0,0,0,${a * 0.9})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(-r, -r, 2 * r, 2 * r); g.restore();
        if (P.on('clean')) { const n = units.enemy, r = (tall ? 95 : 115) * q, z = (tall ? 0.5 : 0.65) * cl((clear.ms - clear.t) / 250), a = (n.rot * Math.PI) / 180, up = 900 * L.size, ex = L.enemyX + n.x + Math.sin(a) * up, ey = L.groundY + n.y - Math.cos(a) * up; // and a little from her face
          g.save(); g.globalCompositeOperation = 'destination-out'; g.translate(ex, ey); const gr = g.createRadialGradient(0, 0, 0, 0, 0, r); gr.addColorStop(0, `rgba(0,0,0,${z})`); gr.addColorStop(0.45, `rgba(0,0,0,${z * 0.8})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(-r, -r, 2 * r, 2 * r); g.restore(); }
        if (clear.t >= clear.ms) clear = null;
      }
    }
  }
  const boxes = () => Object.fromEntries(Object.entries(units).map(([k, u]) => { const r = u.cur.getBoundingClientRect(); return [k, { x: r.x, y: r.y, w: r.width, h: r.height, shown: u.shown }]; }));
  return { encore, streak, call, layout, get ease() { return ease; }, holdBar, breakBar, count, mood, notches, ride, unride, setLook, tagIn, load, layout, frame, begin, land, miss, word, home, enemyCast, hurtPop, fall, cutIn, bars, banner, reset, wait, units, boxes, get square() { return [...target(), L.square]; }, get tall() { return tall; }, get run() { return run; } };
}
