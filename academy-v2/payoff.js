// The payoff after a bond is sealed. One full-screen sequence in three beats, run from a single clock so it can be skipped or slowed:
//   1. The vow: the pair slams in, the hall wakes in true colour, "Bond Sealed" stamps down, the duet unlocks.
//   2. The hoist: the four Houses' banners hang at the height of their standing; ours climbs, strains at the leader's line and breaks through it.
//   3. The hall is ours: our colour floods the hall, the rank stamps down, the pair reacts, lanterns rise. It stays alive until the player leaves.
// If the rite is not enough to change the rank, beat 2 stops short honestly and beat 3 stays quiet.
const lerp = (a, b, k) => a + (b - a) * k, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const EZ = { out: k => 1 - (1 - k) ** 4, io: k => k < .5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2, back: k => 1 + 2.4 * (k - 1) ** 3 + 1.4 * (k - 1) ** 2, in: k => k * k * k, drop: k => { const n = 1 - k; return 1 - n * n * Math.cos(k * 9) * (1 - k * .4); } };
const COL = { raven: ['#23398f', '#0c1646', '#a9bcff'], flame: ['#c8321f', '#5c0d0c', '#ffd9a0'], tide: ['#137f78', '#063b3c', '#a5f2e6'], thorn: ['#4c7f26', '#1d3a10', '#d8f3b0'] };
// every reaction pose is an existing cutout of the same character
const REACT = { 'sorceress-hi': 'sorceress-release', 'sorceress-idle': 'sorceress-release', 'sorceress-windup': 'sorceress-release', 'sorceress-release': 'sorceress-windup', 'knight-hi': 'knight-charge', 'knight-idle': 'knight-charge', 'knight-charge': 'knight-idle', 'knight-guard': 'knight-charge', 'knight-windup': 'knight-idle', 'knight-release': 'knight-idle' };

export function runPayoff(C) {
  const { $, $$, A, B, r, before, after, stage, fig, smile, sfx, glyph, sigil, GLYPH, HOUSE_GLYPH, STAT_GLYPH, best, ord, motes, E, BOUNCE, tier } = C, low = tier === 'low';
  const me = before.find(h => h.me), now = after.find(h => h.me), rk0 = before.indexOf(me) + 1, rk1 = after.indexOf(now) + 1;
  const up = rk1 < rk0, first = rk0 === 1, rival = first ? before[1] : before[rk0 - 2], others = before.filter(h => !h.me && h !== rival), mode = up ? 'up' : first ? 'lead' : 'short';
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let T = 0, last = performance.now(), fast = false, done = false, raf = 0, leaving = false; const anims = new Set();
  const an = (el, kf, o) => { const a = el.animate(kf, { fill: 'both', easing: E, ...o }); if (fast && o.iterations !== Infinity) a.finish(); anims.add(a); a.finished.then(() => anims.delete(a), () => {}); return a; };

  // ---------- the stage picture ----------
  const pay = document.createElement('div'); pay.className = 'pay ' + tier; const sup = n => `${n}<sup>${ord(n).slice(-2)}</sup>`;
  const spokes = Array.from({ length: 24 }, (_, i) => { const a = i * Math.PI / 12, a0 = i % 2 ? 330 : 280; return `<line x1="${(Math.cos(a) * a0).toFixed(1)}" y1="${(Math.sin(a) * a0).toFixed(1)}" x2="${(Math.cos(a) * 440).toFixed(1)}" y2="${(Math.sin(a) * 440).toFixed(1)}"/>`; }).join('');
  const star = Array.from({ length: 8 }, (_, i) => { const a = -Math.PI / 2 + i * 6 * Math.PI / 7; return `${(Math.cos(a) * 410).toFixed(1)} ${(Math.sin(a) * 410).toFixed(1)}`; });
  const title = up ? (rk1 === 1 ? 'House Flame leads the Hall' : `House Flame takes ${ord(rk1)}`) : mode === 'lead' ? 'House Flame pulls clear' : 'House Flame closes in';
  const lead = rk1 === 1 ? now.p - after[1].p : after[rk1 - 2].p - now.p, leadTxt = rk1 === 1 ? `clear of ${after[1].n}` : `behind ${after[rk1 - 2].n}`;
  pay.innerHTML = `<div class="hall true"><img src="assets/bg-pair.webp" alt=""></div><div class="hall raven"><img src="assets/hall-raven.webp" alt=""></div><div class="hall ours"><img src="assets/hall-flame.webp" alt=""></div>
    <div class="hall lights"><img src="assets/hall-lights.webp" alt=""></div><div class="vig"></div><canvas class="rays" width="700" height="700"></canvas><canvas class="fx back"></canvas>
    <svg class="sigil" viewBox="-500 -500 1000 1000"><g class="sg"><circle r="478" stroke-width="3"/><circle r="460" stroke-dasharray="2 10" stroke-width="6" class="dash"/><circle r="280"/><circle r="180" stroke-width="5"/>${spokes}<path d="M${star.join('L')}" stroke-width="3"/></g></svg>
    <div class="flags"></div><div class="mark"><i class="ml"></i><i class="mr"></i></div>
    <div class="act l"><div class="pose">${fig(A.art, { x: 0, y: 0, H: 1700 })}</div></div><div class="act r"><div class="pose">${fig(B.art, { x: 0, y: 0, H: 1700, flip: 1 })}</div></div>
    <div class="floor"></div><canvas class="fx front"></canvas><div class="wave"></div>
    <div class="vow"><div class="ribbon"><span>${A.f}</span><i>${glyph('rings', 34)}</i><span>${B.f}</span></div><h1>${low ? 'An Uneasy Bond' : 'Bond Sealed'}</h1>
      <div class="earned"><div class="lockbox">${sigil('', 104, STAT_GLYPH[best(A)])}<i class="pad">${glyph('lock', 40)}</i></div><div><div class="k dk">DUET</div><div class="serif">${r.duet[0]}</div><p>${r.duet[1]}</p></div></div></div>
    <canvas class="rank" width="600" height="1220"></canvas>
    <div class="end"><div class="k">${A.f} &amp; ${B.f} · bond sealed</div><h2>${title}</h2><div class="facts"><span><b class="num">${now.p.toLocaleString()}</b>standing</span><i></i><span><b class="num">${lead.toLocaleString()}</b>${leadTxt}</span><i></i><span>${glyph('rings', 26)}${r.duet[0]}</span></div>
      <button class="btn gold" id="to-house">Return to the House<kbd>Enter</kbd></button></div><div class="skip"><b>Enter</b>Skip</div><div class="hit"></div>`;
  stage.append(pay); const q = s => $(s, pay), qa = s => $$(s, pay);
  const chrome = [$('#top'), $('#hints')], view = $('#view'), bgs = $('#bgs');

  // rays: drawn once, then only turned
  { const c = q('.rays').getContext('2d'); c.translate(350, 350); for (let i = 0; i < 24; i++) { const g = c.createRadialGradient(0, 0, 40, 0, 0, 350); g.addColorStop(0, 'rgba(255,226,160,.5)'); g.addColorStop(.5, 'rgba(255,214,140,.2)'); g.addColorStop(1, 'rgba(255,200,120,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(0, 0); const a = i * Math.PI / 12, w = i % 2 ? .035 : .07; c.arc(0, 0, 350, a - w, a + w); c.fill(); } }

  // ---------- the four banners ----------
  const flags = q('.flags'), BN = {};
  const first1 = x => { // the great "1st", woven into the winner's cloth
    x.fillStyle = '#ffdf98'; x.textBaseline = 'alphabetic'; x.shadowColor = 'rgba(50,4,4,.8)'; x.shadowBlur = 18; x.shadowOffsetY = 5; const f = z => x.font = `italic 700 ${z}px "Cormorant Garamond"`; f(104); const w2 = x.measureText('st').width; f(490); const w = x.measureText('1').width, x0 = 150 - (w + w2) / 2 - 6; x.fillText('1', x0, 502); f(104); x.fillText('st', x0 + w - 8, 362); x.shadowColor = 'transparent'; };
  const cloth = (h, W, H, rank, dim) => { // one House's banner as flat cloth: field, trim, swallowtail, crest and its place in the Hall
    const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), [a, b, l] = COL[h.id], u = W / 300; x.scale(u, u); const hh = H / u;
    const shape = o => { x.beginPath(); x.moveTo(o, 0); x.lineTo(300 - o, 0); x.lineTo(300 - o, hh - o * 1.6); x.lineTo(150, hh - 88 - o * .4); x.lineTo(o, hh - o * 1.6); x.closePath(); };
    const g = x.createLinearGradient(0, 0, 0, hh); g.addColorStop(0, a); g.addColorStop(1, b); shape(0); x.fillStyle = '#d9a54e'; x.fill(); shape(9); x.fillStyle = b; x.fill(); shape(14); x.fillStyle = g; x.fill(); x.save(); shape(14); x.clip();
    x.strokeStyle = l; x.globalAlpha = .1; x.lineWidth = 2; for (let i = -hh; i < 300 + hh; i += 30) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + hh, hh); x.moveTo(i, 0); x.lineTo(i - hh, hh); x.stroke(); } x.globalAlpha = 1; x.restore();
    x.save(); x.translate(150, 150); x.strokeStyle = '#e9c47c'; x.lineWidth = 3; x.beginPath(); x.arc(0, 0, 92, 0, 7); x.stroke(); x.lineWidth = 1.5; for (let i = 0; i < 48; i++) { const t = i / 48 * 6.2832, L = i % 4 ? 5 : 11; x.beginPath(); x.moveTo(Math.cos(t) * 86, Math.sin(t) * 86); x.lineTo(Math.cos(t) * (86 - L), Math.sin(t) * (86 - L)); x.stroke(); }
    x.scale(2.9, 2.9); x.lineWidth = 2.3; x.lineJoin = x.lineCap = 'round'; x.strokeStyle = '#fff3d6'; const p = new Path2D(GLYPH[HOUSE_GLYPH[h.id]]); if (h.me) { x.fillStyle = '#ffb04a'; x.fill(p); } x.stroke(p); x.restore();
    if (rank === 1 && h.me) first1(x); else if (rank) { x.fillStyle = '#fff3d6'; x.textBaseline = 'alphabetic'; x.font = 'italic 700 190px "Cormorant Garamond"'; const n = String(rank), s = ord(rank).slice(-2), w = x.measureText(n).width; x.font = 'italic 700 74px "Cormorant Garamond"'; const w2 = x.measureText(s).width, x0 = 150 - (w + w2) / 2; x.fillText(s, x0 + w, 342); x.font = 'italic 700 190px "Cormorant Garamond"'; x.fillText(n, x0, 410); }
    if (dim) { x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(16,4,14,.42)'; x.fillRect(0, 0, 300, hh); }
    return c;
  };
  const mk = (h, big, p, rank) => { const Q = h.me ? 1.5 : 1, W = big ? 300 : 210, H = big ? 610 : 427, d = document.createElement('div'); d.className = 'bn' + (h.me ? ' me' : ''); d.style.cssText = `width:${W + 60}px;margin-left:${-(W + 60) / 2}px;--c:${COL[h.id][2]}`;
    d.innerHTML = `<i class="rope"></i><div class="tag"><span>${h.n}</span><b class="num">${h.p.toLocaleString()}</b></div><i class="bar"></i><canvas width="${(W + 60) * Q}" height="${(H + 14) * Q}" style="width:${W + 60}px;height:${H + 14}px"></canvas>`; flags.append(d);
    const o = { h, el: d, cv: $('canvas', d), x: $('canvas', d).getContext('2d'), num: $('b', d), W, H, Q, tex: cloth(h, W * Q, H * Q, rank), P: { ...p }, tracks: [], ph: Math.random() * 6, gust: 0, val: h.p }; BN[h.id] = o; return o; };
  const weave = (b, rank, dim) => b.tex = cloth(b.h, b.W * b.Q, b.H * b.Q, rank, dim);
  const tagRank = b => $('.tag', b.el).insertAdjacentHTML('afterbegin', `<em class="serif">${sup(after.findIndex(h => h.id === b.h.id) + 1)}</em>`);
  const LINE = 270, others2 = [...others].sort((a, b) => b.p - a.p);
  const oB = others2.map((h, i) => mk(h, 0, first ? { x: i ? 430 : 1270, y: i ? 1500 : 610, s: .84 } : { x: i ? 610 : 1372, y: i ? 760 : 690, s: .8 }, first ? 0 : before.indexOf(h) + 1));
  const rB = mk(rival, 1, first ? { x: 652, y: 540, s: .7 } : { x: 850, y: LINE, s: .88 }, first ? 0 : before.indexOf(rival) + 1);
  const fB = mk(me, 1, first ? { x: 960, y: 260, s: .94 } : { x: 1122, y: 575, s: .92 }, rk0); if (first) [rB, ...oB].forEach(b => { weave(b, 0, 1); tagRank(b); });
  const move = (b, to, t0, dur, ez = EZ.out) => b.tracks.push({ to, t0, dur, ez });
  const drawFlag = (b, t) => {
    for (const k of b.tracks) if (T >= k.t0) { k.from ??= { ...b.P }; const e = k.ez(cl((T - k.t0) / k.dur)); for (const p in k.to) b.P[p] = lerp(k.from[p], k.to[p], e); if (T >= k.t0 + k.dur) k.end = 1; } b.tracks = b.tracks.filter(k => !k.end);
    const { P } = b; b.el.style.transform = `translate3d(${P.x.toFixed(2)}px,${P.y.toFixed(2)}px,0) scale(${P.s.toFixed(4)})`;
    if (P.y > 1300 + by) return;
    const x = b.x, H = b.H, Q = b.Q, st = b.h.me ? 3 : 4, k = b.W / 300; x.setTransform(Q, 0, 0, Q, 0, 0); x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, b.W + 60, H + 14); b.gust *= .985; const amp = (5 + b.gust * 10) * k;
    for (let y = 0; y < H; y += st) { const f = (y / H) ** 1.15, a = y * .0145 / k - t * (2.3 + b.gust) + b.ph, dx = Math.sin(a) * amp * f + Math.sin(a * .43 + 1) * amp * .8 * f; x.drawImage(b.tex, 0, y * Q, b.W * Q, st * Q, 30 + dx, y + Math.sin(a * .5) * 3 * f, b.W, st + .7); }
    x.globalCompositeOperation = 'source-atop'; for (let y = 0; y < H; y += st * 2) { const f = (y / H) ** 1.15, sh = Math.cos(y * .0145 / k - t * (2.3 + b.gust) + b.ph) * f; if (Math.abs(sh) > .06) { x.fillStyle = sh > 0 ? `rgba(8,2,16,${(sh * .34).toFixed(3)})` : `rgba(255,236,200,${(-sh * .13).toFixed(3)})`; x.fillRect(0, y, b.W + 60, st * 2); } }
    const g = (T - b.sheen) / 1000; if (g > 0 && g < 1) { const X = -120 + g * (b.W + 420); x.save(); x.transform(1, 0, -.4, 1, 0, 0); const q = x.createLinearGradient(X, 0, X + 130, 0); q.addColorStop(0, 'rgba(255,246,214,0)'); q.addColorStop(.5, 'rgba(255,246,214,.55)'); q.addColorStop(1, 'rgba(255,246,214,0)'); x.fillStyle = q; x.fillRect(X, 0, 130, H + 14); x.restore(); }
  };

  // ---------- particles: two half-resolution sheets, one behind the pair and one in front ----------
  const cs = getComputedStyle(stage), bx = parseFloat(cs.getPropertyValue('--bx')) || 0, by = parseFloat(cs.getPropertyValue('--by')) || 0;
  const sheet = s => { const c = q(s); c.width = Math.min(1300, (1920 + 2 * bx) / 2); c.height = Math.min(1300, (1200 + 2 * by) / 2); return { c, x: c.getContext('2d'), P: [] }; }, bk = sheet('.fx.back'), fr = sheet('.fx.front');
  const dot = rgb => { const c = document.createElement('canvas'); c.width = c.height = 32; const g = c.getContext('2d'), d = g.createRadialGradient(16, 16, 0, 16, 16, 16); d.addColorStop(0, '#fff'); d.addColorStop(.18, `rgba(${rgb},1)`); d.addColorStop(.4, `rgba(${rgb},.3)`); d.addColorStop(1, `rgba(${rgb},0)`); g.fillStyle = d; g.fillRect(0, 0, 32, 32); return c; };
  const D = { gold: dot('255,214,130'), fire: dot('255,130,50'), blue: dot('140,170,255'), white: dot('255,248,226') };
  const lamp = (() => { const c = document.createElement('canvas'); c.width = 80; c.height = 100; const g = c.getContext('2d'); let d = g.createRadialGradient(40, 52, 2, 40, 52, 40); d.addColorStop(0, 'rgba(255,170,70,.6)'); d.addColorStop(1, 'rgba(255,120,40,0)'); g.fillStyle = d; g.fillRect(0, 0, 80, 100); d = g.createLinearGradient(0, 30, 0, 72); d.addColorStop(0, '#ff9a3c'); d.addColorStop(.7, '#ffd98a'); d.addColorStop(1, '#fff6d8'); g.fillStyle = d; g.beginPath(); g.moveTo(28, 34); g.quadraticCurveTo(40, 26, 52, 34); g.lineTo(49, 70); g.lineTo(31, 70); g.closePath(); g.fill(); g.strokeStyle = 'rgba(120,40,10,.6)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(40, 30); g.lineTo(40, 70); g.stroke(); return c; })();
  const burst = (S, x, y, n, v, sp, o = {}) => { if (calm || fast) return; for (let i = 0; i < n; i++) { const a = o.dir !== undefined ? o.dir + (Math.random() - .5) * o.fan : Math.random() * 6.283, s = v * (.2 + Math.random() ** .7); S.P.push({ k: 's', x: x + (o.w ? (Math.random() - .5) * o.w : 0), y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, l: (o.l || 1) * (.5 + Math.random()), t: 0, s: (o.s || 16) * (.5 + Math.random()), sp, g: o.g ?? 260, d: o.d ?? .94 }); } };
  const leaf = top => fr.P.push({ k: 'l', x: Math.random() * (1920 + 2 * bx) - bx, y: top ? -by - 20 : Math.random() * 1200 - 900, vx: 20 - Math.random() * 50, vy: 70 + Math.random() * 110, a: Math.random() * 6, va: 1 + Math.random() * 3, w: 7 + Math.random() * 9, t: 0, l: 14, c: Math.random() < .3 ? '#ff7a3c' : Math.random() < .5 ? '#ffe7ae' : '#e2ac4f' });
  const lantern = any => { const z = .25 + Math.random() * .75; bk.P.push({ k: 'n', x: Math.random() * (1920 + 2 * bx) - bx, y: any ? 120 + Math.random() * 1050 : 1200 + by + 60, vy: -(26 + 50 * z), z, ph: Math.random() * 6, t: 0, l: 40 }); bk.P.sort((a, b) => (a.z || 9) - (b.z || 9)); };
  const drawFx = (S, dt) => { const x = S.x, sx = S.c.width / (1920 + 2 * bx), sy = S.c.height / (1200 + 2 * by); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, S.c.width, S.c.height); if (!S.P.length) return; const M = () => x.setTransform(sx, 0, 0, sy, bx * sx, by * sy); M();
    S.P = S.P.filter(p => { p.t += dt; if (p.t > p.l || p.y < -by - 120 || p.y > 1260 + by) return false;
      if (p.k === 's') { const d = Math.pow(p.d, dt * 60); p.vx *= d; p.vy = p.vy * d + p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; const a = 1 - p.t / p.l, s = p.s * (.4 + a * .6); x.globalCompositeOperation = 'lighter'; x.globalAlpha = Math.min(1, a * 1.5) * (.75 + .25 * Math.sin(p.t * 30 + p.s)); x.drawImage(p.sp, p.x - s, p.y - s, s * 2, s * 2); }
      else if (p.k === 'l') { p.a += p.va * dt; p.x += (p.vx + Math.sin(p.t * 1.7 + p.a) * 40) * dt; p.y += p.vy * dt; x.globalCompositeOperation = 'source-over'; x.globalAlpha = .92; const f = Math.cos(p.a * 2.1); x.save(); x.translate(p.x, p.y); x.rotate(p.a * .6); x.scale(1, f); x.fillStyle = f > 0 ? p.c : '#8a4a1c'; x.fillRect(-p.w / 2, -p.w / 3, p.w, p.w * .66); x.restore(); }
      else if (p.k === 'n') { p.y += p.vy * dt; p.x += Math.sin(p.t * .6 + p.ph) * 10 * dt; x.globalCompositeOperation = 'source-over'; x.globalAlpha = Math.min(1, p.t / 1.5) * (.55 + .45 * p.z) * (.9 + .1 * Math.sin(p.t * 7 + p.ph)); const s = 24 + 74 * p.z; x.drawImage(lamp, p.x - s / 2, p.y - s * .6, s, s * 1.25); }
      else if (p.k === 'r') { p.y += p.vy * dt; p.vy *= Math.pow(.978, dt * 60); burst(S, p.x, p.y, 1, 30, D.gold, { l: .5, s: 7, g: 40 }); if (p.t > p.l - .05) { const c = Math.random() < .6 ? D.gold : D.fire; burst(S, p.x, p.y, 46, 330, c, { l: 1.5, s: 11, g: 110, d: .955 }); burst(S, p.x, p.y, 10, 120, D.white, { l: .7, s: 14, g: 60 }); return false; } x.globalCompositeOperation = 'lighter'; x.globalAlpha = 1; x.drawImage(D.white, p.x - 8, p.y - 8, 16, 16); }
      return true; }); x.globalAlpha = 1; };
  const rocket = () => bk.P.push({ k: 'r', x: [330, 520, 1400, 1590, 700, 1220][Math.floor(Math.random() * 6)] + Math.random() * 90 - 45, y: 760, vy: -900 - Math.random() * 160, t: 0, l: .85 + Math.random() * .2 });

  // ---------- moves ----------
  const pos = { l: { x: 735, y: 140, s: 1 }, r: { x: 1185, y: 140, s: 1 } }, tf = p => `translate(${p.x}px,${p.y}px) scale(${p.s})`, L = q('.act.l'), R = q('.act.r');
  const go = (el, to, o) => { const k = el === L ? 'l' : 'r', from = o.from || pos[k]; pos[k] = to; return an(el, [{ transform: tf(from) }, ...(o.mid ? [{ transform: tf(o.mid), offset: .62 }] : []), { transform: tf(to) }], o); };
  const jolt = (n, ms = 240) => { if (calm || fast) return; const t = stage.style.transform; stage.animate([{ transform: t }, { transform: `${t} translate(${-n}px,${n * .6}px)` }, { transform: `${t} translate(${n * .8}px,${-n * .5}px)` }, { transform: `${t} translate(${-n * .3}px,${n * .2}px)` }, { transform: t }], { duration: ms }); };
  const flash = (a, ms, up = 50, at) => { if (fast) return; const f = $('#flash'); f.style.background = at ? `radial-gradient(circle at calc(${at[0]}px + var(--bx)) calc(${at[1]}px + var(--by)), #fff 0, #fff0c4 16%, rgba(255,166,70,.9) 34%, rgba(255,90,30,0) 70%)` : ''; f.getAnimations().forEach(x => x.cancel()); f.animate([{ opacity: 0 }, { opacity: a, offset: up / ms }, { opacity: 0 }], { duration: ms, easing: 'ease-out' }); };
  const ring = (x, y, ms = 700) => { const w = q('.wave'); w.style.left = x + 'px'; w.style.top = y + 'px'; an(w, [{ transform: 'scale(.05)', opacity: .95 }, { transform: 'scale(1)', opacity: 0 }], { duration: ms, easing: 'cubic-bezier(.1,.7,.3,1)' }); };
  const flood = (s, x, y, ms) => { const e = q('.hall.' + s); e.style.visibility = 'visible'; const cx = `calc(${x}px + var(--bx))`, cy = `calc(${y}px + var(--by))`; an(e, [{ clipPath: `circle(0px at ${cx} ${cy})` }, { clipPath: `circle(calc(1700px + var(--bx) + var(--by)) at ${cx} ${cy})` }], { duration: ms, easing: 'cubic-bezier(.3,.1,.3,1)' }); };
  const flare = (hi, ms) => an(q('.hall.lights'), [{ opacity: 1 }, { opacity: hi }], { duration: ms });
  const text = (el, from, o) => an(el, [{ opacity: 0, transform: from }, { opacity: 1, transform: 'none' }], o), gone = (el, to, o) => an(el, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: to }], { easing: 'cubic-bezier(.5,0,.8,.3)', ...o });
  const put = (b, v) => { v = Math.round(v); if (b.val !== v) { b.val = v; b.num.textContent = v.toLocaleString(); } };
  const pose = (el, a, flip) => { // a snap to a new pose: the old one whites out for two frames as the new one lands
    const p = $('.pose', el), art = REACT[a]; p.insertAdjacentHTML('beforeend', fig(art, { x: 0, y: art.endsWith('hi') ? 0 : 6, H: 1690, flip })); const [o, n] = $$('.fig', p).slice(-2); an(o, [{ opacity: 1, filter: 'brightness(1)' }, { opacity: 1, filter: 'brightness(2.6)', offset: .75 }, { opacity: 0, filter: 'brightness(3)' }], { duration: 170 }).finished.then(() => o.remove()).catch(() => {}); an(n, [{ opacity: 0, transform: 'translateY(40px) scale(.97)', filter: 'brightness(3)' }, { opacity: 1, transform: 'translateY(16px) scale(.99)', filter: 'brightness(3)', offset: .16 }, { opacity: 1, transform: 'translateY(-10px) scale(1.015)', filter: 'brightness(1.5)', offset: .45 }, { opacity: 1, transform: 'none', filter: 'none' }], { duration: 460, delay: 40, easing: 'ease-out' }); };

  // ---------- the score: [time in ms, what happens] ----------
  const t2 = low ? 2000 : 2500, climb = t2 + 950, near = climb + 1250, hit = near + 560, end = mode === 'up' ? hit + 1250 : near + 700, X0 = first ? 960 : 1122;
  const cues = [
    [0, () => { if (!fast) { const f = $('#flash'); f.style.background = ''; f.getAnimations().forEach(x => x.cancel()); f.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 60, fill: 'forwards' }); } jolt(11, 280); sfx.charge(0); sfx.play('seal'); chrome.forEach((c, i) => an(c, [{ transform: 'none', opacity: 1 }, { transform: `translateY(${i ? 80 : -130}px)`, opacity: 0 }], { duration: 180 })); }],
    [70, () => { const f = $('#flash'); f.getAnimations().forEach(x => x.cancel()); f.style.background = low ? 'radial-gradient(circle at 50% 45%, #e8e6ff 0, #8f8cc4 40%, #2c2558 100%)' : 'radial-gradient(circle at 50% 45%, #fff 0, #ffedb8 22%, #ffb84a 52%, #b9551a 100%)'; if (!fast) f.animate([{ opacity: 1 }, { opacity: .8, offset: .15 }, { opacity: 0 }], { duration: 420, easing: 'ease-out' }); view.style.visibility = 'hidden'; bgs.style.visibility = 'hidden'; motes.mode('off'); pay.classList.add('on'); flood('true', 960, 520, 900); flare(.55, 1500);
      go(L, pos.l, { duration: 460, from: { x: 300, y: 110, s: 1.12 }, mid: { x: 765, y: 140, s: 1 } }); go(R, pos.r, { duration: 460, from: { x: 1620, y: 110, s: 1.12 }, mid: { x: 1155, y: 140, s: 1 } });
      [L, R].forEach(p => an($('.pose', p), [{ filter: 'brightness(2.2)' }, { filter: 'brightness(1)' }], { duration: 360, easing: 'ease-out' }).finished.then(a => a.cancel()).catch(() => {}));
      qa('.sg > :not(.dash)').forEach((p, i) => { const l = Math.ceil(p.getTotalLength()); an(p, [{ strokeDasharray: `0 ${l}` }, { strokeDasharray: `${l} 0` }], { duration: 420, delay: 90 + i * 9 }); });
      an(q('.sigil'), [{ transform: 'scale(.6) rotate(-50deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 900 }); an(q('.rays'), [{ opacity: 0, scale: .5 }, { opacity: low ? 0 : tier === 'mid' ? .4 : .8, scale: 1 }], { duration: 900 });
      burst(fr, 960, 520, low ? 30 : 130, 1500, low ? D.blue : D.gold, { l: 1.1, s: 13 }); if (!low) burst(bk, 960, 420, 60, 900, D.white, { l: 1.4, s: 15 }); ring(960, 520); }],
    [430, () => { an(q('.vow h1'), [{ opacity: 0, transform: 'scale(1.5)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 140, easing: 'cubic-bezier(.5,0,.9,.6)' }); an(q('.vow h1'), [{ backgroundPosition: '120% 0' }, { backgroundPosition: '-60% 0' }], { duration: 800, delay: 200, easing: 'ease-in-out' }); }],
    [565, () => { jolt(6, 130); sfx.play('stamp'); burst(fr, 960, 800, low ? 16 : 70, 1100, low ? D.blue : D.gold, { l: .9, s: 11, w: 900 }); }],
    [545, () => { go(L, { x: 724, y: 118, s: 1.035 }, { duration: 2100, easing: 'cubic-bezier(.2,.5,.5,1)' }); go(R, { x: 1196, y: 118, s: 1.035 }, { duration: 2100, easing: 'cubic-bezier(.2,.5,.5,1)' }); }],
    [620, () => { an(q('.ribbon'), [{ clipPath: 'inset(0 50% 0 50%)' }, { clipPath: 'inset(0 0% 0 0%)' }], { duration: 420 }); qa('.ribbon span').forEach((s, i) => text(s, `translateX(${i ? -60 : 60}px)`, { duration: 420, delay: 60 })); if (!low) { smile(L, 900); smile(R, 900); } }],
    [low ? 900 : 1080, () => text(q('.earned'), 'translateY(40px)', { duration: 360 })],
    [low ? 1180 : 1420, () => { an(q('.pad'), [{ transform: 'none', opacity: 1 }, { transform: 'rotate(-14deg) scale(1.2)', opacity: 1, offset: .3 }, { transform: 'translateY(70px) rotate(50deg) scale(.7)', opacity: 0 }], { duration: 460, easing: 'ease-in' }); an(q('.lockbox .sig'), [{ filter: 'brightness(.35) saturate(.2)' }, { filter: 'brightness(2.4)', offset: .3 }, { filter: 'brightness(1)' }], { duration: 600 }); sfx.play('unlock'); q('.dk').textContent = 'DUET UNLOCKED'; an(q('.dk'), [{ opacity: 0, letterSpacing: '.5em' }, { opacity: 1, letterSpacing: '.12em' }], { duration: 300 }); burst(fr, 700, 975, 26, 420, D.gold, { l: .7, s: 9 }); }],
    // 2. the hoist
    [t2, () => { sfx.play('hoist'); gone(q('.vow'), 'translateY(90px)', { duration: 200 }); an(q('.sigil'), [{ transform: 'none', opacity: 1 }, { transform: 'scale(1.7) rotate(25deg)', opacity: 0 }], { duration: 480, easing: 'cubic-bezier(.4,0,.7,.4)' }); an(q('.rays'), [{ opacity: low ? 0 : .5 }, { opacity: 0 }], { duration: 300 }); if (first) flood('ours', 960, 300, 700); else flood('raven', rB.P.x, 300, 700); flare(.35, 700); pay.dataset.beat = '2';
      go(L, { x: 192, y: 178, s: .8 }, { duration: 620 }); go(R, { x: 1712, y: 178, s: .8 }, { duration: 620 }); }],
    [t2 + 90, () => { q('.flags').style.visibility = 'visible'; [rB, fB, ...oB].forEach((b, i) => { const y = b.P.y; b.P.y = -900; b.gust = 1.4; move(b, { y }, T + i * 60, 560, EZ.back); }); }],
    ...(first ? [] : [[t2 + 560, () => { const m = q('.mark'); m.style.top = LINE + 'px'; m.style.visibility = 'visible'; an($('.ml', m), [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: 420 }); an($('.mr', m), [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: 420 }); sfx.play('swap'); }]]),
    [climb, () => { fB.el.classList.add('go'); sfx.play('climb'); burst(fr, X0, 800, 30, 500, D.fire, { l: 1, s: 11, w: 260, dir: -1.57, fan: 1 }); }],
  ];
  if (mode === 'up') cues.push(
    [near, () => { sfx.play('strain'); pay.classList.add('strain'); if (!calm) an(pay, [{ transform: 'none' }, { transform: 'scale(1.075)' }], { duration: 560, easing: 'cubic-bezier(.4,0,.9,.6)' }); go(L, { x: 236, y: 172, s: .82 }, { duration: 540, easing: 'ease-in' }); go(R, { x: 1668, y: 172, s: .82 }, { duration: 540, easing: 'ease-in' }); an(q('.vig'), [{ opacity: 1 }, { opacity: 1.6 }], { duration: 500 }); }],
    [hit, () => { // the line breaks: everything answers at once
      pay.classList.remove('strain'); if (!calm) an(pay, [{ transform: 'scale(1.075)' }, { transform: 'scale(1.03)', offset: .3 }, { transform: 'none' }], { duration: 520, easing: 'ease-out' }); pay.dataset.beat = '3'; sfx.play('break'); flash(1, 420, 40, [1080, 290]); jolt(15, 340); flood('ours', 1040, 300, 950); flare(1, 200);
      an(q('.ml'), [{ transform: 'none', opacity: 1 }, { transform: 'translate(-260px,150px) rotate(-9deg)', opacity: 0 }], { duration: 620 }); an(q('.mr'), [{ transform: 'none', opacity: 1 }, { transform: 'translate(260px,150px) rotate(9deg)', opacity: 0 }], { duration: 620 });
      weave(fB, 0); weave(rB, 0, 1); oB.forEach(b => weave(b, 0, 1)); [rB, ...oB].forEach(tagRank); fB.gust = 2.2; rB.gust = 1.8;
      move(fB, { x: 960, y: 124, s: 1.02 }, T, 720, EZ.back); move(rB, { x: 652, y: 540, s: .7 }, T, 760, EZ.back); oB.forEach((b, i) => { b.gust = 1.2; move(b, i ? { x: 560, y: 1500, s: .8 } : { x: 1262, y: 610, s: .84 }, T + 60, i ? 700 : 800, i ? EZ.in : EZ.out); }); q('.flags').append(fB.el);
      burst(fr, 1060, 290, 150, 1700, D.gold, { l: 1.2, s: 14 }); burst(fr, 1060, 290, 90, 1200, D.fire, { l: 1.4, s: 16 }); burst(fr, 760, 290, 40, 900, D.blue, { l: 1, s: 12 }); ring(1060, 290, 800); }],
    [hit + 110, () => { pose(L, A.art, 1); go(L, { x: 250, y: 172, s: .8 }, { duration: 380 }); }], [hit + 210, () => { pose(R, B.art, 0); go(R, { x: 1690, y: 172, s: .8 }, { duration: 380 }); }],
    [hit + 430, () => { { const x = q('.rank').getContext('2d'); x.scale(2, 2); first1(x); } an(q('.rank'), [{ opacity: 0, transform: 'scale(2.6) rotate(-9deg)' }, { opacity: 1, transform: 'scale(1) rotate(0deg)' }], { duration: 170, easing: 'cubic-bezier(.5,0,.9,.6)' }); }],
    [hit + 600, () => { weave(fB, rk1); q('.rank').remove(); fB.sheen = T + 250; jolt(12, 220); sfx.play('stamp'); sfx.play('rise'); ring(960, 610, 650); burst(fr, 960, 640, 120, 1300, D.gold, { l: 1.1, s: 13 }); fB.gust = 1.6; an(q('.rays'), [{ opacity: 0, scale: .4 }, { opacity: .75, scale: 1.25 }], { duration: 900 }); if (!calm) { for (let i = 0; i < 46; i++) leaf(); for (let i = 0; i < 30; i++) lantern(1); } sfx.play('cheer'); }],
    [hit + 760, () => { rocket(); rocket(); smile(L, 1300); setTimeout(() => smile(R, 1200), 160); }],
  ); else cues.push([near, () => { fB.gust = 1; sfx.play(first ? 'rise' : 'select'); flare(.8, 400); if (first) { pose(L, A.art, 1); pose(R, B.art, 0); } if (!low) setTimeout(() => { smile(L, 900); smile(R, 900); }, first ? 420 : 0); burst(fr, X0, 420, 50, 700, D.gold, { l: 1, s: 11 }); fB.sheen = T; if (first) { an(q('.rays'), [{ opacity: 0, scale: .5 }, { opacity: .9, scale: 1.2 }], { duration: 800 }); if (!calm) for (let i = 0; i < 14; i++) lantern(1); } }]);
  cues.push([end - 380, () => { const e = q('.end'); if (mode === 'short') { // make room for the words: the whole hoist rises together
      move(rB, { y: 170, s: .8 }, T, 600); move(fB, { y: 170 + (goalY - LINE) * .8, s: .84, x: 1106 }, T, 600); oB.forEach((b, i) => move(b, { x: i ? 610 : 1322, y: i ? 560 : 500, s: .66 }, T, 600)); an(q('.mark'), [{ transform: 'none' }, { transform: `translateY(${170 - LINE}px)` }], { duration: 600 }); } e.style.visibility = 'visible'; an(q('.floor'), [{ opacity: .5 }, { opacity: 1 }], { duration: 400 }); an($('h2', e), [{ opacity: 0, transform: 'translateY(50px)' }, { opacity: 1, transform: 'none' }], { duration: 420 }); an($('.k', e), [{ opacity: 0, letterSpacing: '.5em' }, { opacity: 1, letterSpacing: '.12em' }], { duration: 560, delay: 90 }); [...$('.facts', e).children].forEach((c, i) => text(c, 'translateY(20px)', { duration: 300, delay: 220 + i * 60 })); }],
    [end + 260, () => { text(q('#to-house'), 'translateY(30px)', { duration: 320 }); gone(q('.skip'), 'none', { duration: 200 }); }],
    [end + 560, () => { done = true; ['.vow', '.sigil', '.wave', '.hall.true', mode === 'short' ? '.hall.ours' : '.hall.raven'].forEach(k => q(k).remove()); pay.classList.add('rest'); C.onReady(); }]);

  // the climb is a function of the clock, so height and number always agree
  const top0 = fB.P.y, from = me.p, to = now.p, goalY = up ? LINE + 40 : first ? 124 : LINE + 34 + cl((rival.p - to) / 290) * 120;
  const climbing = () => { if (T < climb || (mode !== 'up' && T > end - 420)) return; const k = EZ.io(cl((T - climb) / 1250));
    if (mode !== 'up') { put(fB, lerp(from, to, k)); fB.P.y = lerp(top0, goalY, k); if (first) fB.P.s = lerp(.94, 1.02, k); return; }
    if (T < near) { put(fB, lerp(from, rival.p - 9, k)); fB.P.y = lerp(top0, goalY, k); return; }
    if (T < hit) { const j = cl((T - near) / 560); put(fB, rival.p - 9 + Math.floor(j * 9)); fB.P.y = goalY - 34 * EZ.in(j) + (fast ? 0 : Math.sin(T * .09) * (2 + 3 * j)); fB.P.x = X0 + Math.sin(T * .071) * (1 + 2 * j); fB.gust = .8; if (!fast) { burst(fr, X0 - 90 + Math.random() * 180, LINE, 2, 620, Math.random() < .6 ? D.fire : D.gold, { l: .5, s: 9, dir: 1.57, fan: 2.6, g: 700 }); if (Math.random() < .4) burst(fr, X0 - 130, LINE, 1, 500, D.blue, { l: .5, s: 10 }); } return; }
    put(fB, lerp(rival.p, to, EZ.out(cl((T - hit) / 700)))); };

  // ---------- the loop, and what keeps it alive after it settles ----------
  let leafT = 0, lampT = 0, rocketT = 2.4, gustT = 3, glintT = 2.5;
  const loop = t => { if (leaving > 1) return; raf = requestAnimationFrame(loop); const rate = window.__rate || 1, real = (t - last) / 1000, dt = Math.min(.05, real) * rate; last = t; T += Math.min(.25, real) * rate * 1000;
    while (cues.length && T >= cues[0][0]) cues.shift()[1]();
    if (T > t2) { climbing(); [...oB, rB, fB].forEach(b => drawFlag(b, T / 1000)); }
    if (T > end - 400 && !calm) { const won = rk1 === 1; if (won && (leafT -= dt) < 0) { leaf(1); leafT = .16; } if (won && (lampT -= dt) < 0) { lantern(); lampT = .6; } if (won && done && (rocketT -= dt) < 0) { rocket(); if (Math.random() < .4) setTimeout(rocket, 260); rocketT = 2 + Math.random() * 2.4; } if ((gustT -= dt) < 0) { [fB, rB, ...oB].forEach(b => b.gust = .5 + Math.random()); gustT = 3.5 + Math.random() * 3; }
      if (done && (glintT -= dt) < 0) { fB.sheen = T; glintT = 4.5; if (Math.random() < .5) smile(Math.random() < .5 ? L : R, 1100); } }
    drawFx(bk, dt); drawFx(fr, dt); };
  cues.shift()[1](); raf = requestAnimationFrame(t => { last = t; loop(t); });

  const skip = () => { fast = true; [...anims].forEach(a => { if (a.effect.getTiming().iterations !== Infinity) a.finish(); }); while (cues.length) { T = Math.max(T, cues[0][0]); cues.shift()[1](); [...anims].forEach(a => a.finish()); [...oB, rB, fB].forEach(b => { climbing(); drawFlag(b, T / 1000); }); } T += 2000; fast = false; };
  const leave = () => { if (leaving) return; leaving = 1; C.onLeave(); };
  q('#to-house').onclick = e => { e.stopPropagation(); if (done) leave(); }; q('.hit').onclick = () => { if (!done && T > 400) skip(); };
  return { advance: () => done ? leave() : T > 400 && skip(), close: () => { leaving = 2; cancelAnimationFrame(raf); pay.remove(); view.style.visibility = bgs.style.visibility = ''; chrome.forEach(c => c.getAnimations().forEach(a => a.cancel())); }, get t() { return T; }, get done() { return done; }, get flags() { return BN; } };
}
