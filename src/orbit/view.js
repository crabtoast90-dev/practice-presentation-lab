// Draws the two systems. Planets are finished pictures (public/orbit/worlds); everything else is lines and small ready-made glows on one flat canvas.
import { JOBS, SIDE, WORLDS } from './data.js';
import { drawIcon } from './icons.js';

const TAU = Math.PI * 2, CELL = 176, COLS = 9, FRAMES = 72, DISC = 155.5 / 360 * 2;   // DISC: the globe's width as a share of its picture
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), mix = (a, b, k) => a + (b - a) * k, out3 = (x) => 1 - (1 - x) ** 3;
const make = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); return c; };
const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
const FREE = { mine: [.18, .61, .4, .82, .05], theirs: [.7, .33, .9, .12, .52] };   // version A: where on its ring each planet's lap ends

export class View {
  constructor(back, front) {
    this.back = back; this.front = front; this.g = front.getContext('2d'); this.sheets = {}; this.glows = {}; this.bits = []; this.words = []; this.flash = {}; this.shown = {}; this.time = 0; this.shake = 0; this.zoom = 0; this.focus = null; this.calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.night = make(CELL, CELL, (g) => { const r = CELL * DISC / 2 + 1, l = g.createLinearGradient(CELL / 2 - r, 0, CELL / 2 + r, 0); l.addColorStop(0, 'rgba(2,3,12,.86)'); l.addColorStop(.3, 'rgba(2,3,12,.62)'); l.addColorStop(.56, 'rgba(2,3,12,0)'); g.fillStyle = l; g.beginPath(); g.arc(CELL / 2, CELL / 2, r, 0, TAU); g.fill(); });
    this.resize();
  }
  load(id) { return (this.sheets[id] ??= new Promise((ok, no) => { const i = new Image(); i.onload = () => { this.sheets[id].image = i; ok(); }; i.onerror = () => no(new Error('picture not loaded: ' + id)); i.src = `./orbit/worlds/${id}.webp`; })); }
  glow(color) { return (this.glows[color] ??= make(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, rgba(color, 1)); r.addColorStop(.25, rgba(color, .55)); r.addColorStop(1, rgba(color, 0)); g.fillStyle = r; g.fillRect(0, 0, 64, 64); })); }

  // ---- where things are
  resize() {
    const w = this.w = innerWidth, h = this.h = innerHeight, k = this.k = Math.min(devicePixelRatio || 1, 2, Math.sqrt(3.4e6 / (w * h)));
    for (const c of [this.back, this.front]) { c.width = Math.round(w * k); c.height = Math.round(h * k); }
    this.layout(); this.paintBack();
  }
  layout(rings = this.rings ?? 4, pad = this.pad ?? { top: 100, bottom: 70 }) {
    this.rings = rings; this.pad = pad; const { w, h } = this, H = h - pad.top - pad.bottom; this.tall = h > w * 1.05;
    const edge = this.tall ? 20 : 34, R = this.tall ? Math.min(w / 2 - edge, H / 4 - 4) : Math.min(H / 2 - edge, w / 4 - 26), my = pad.top + H / 2, gap = this.tall ? Math.min(H / 4, R + 16) : Math.min(w / 4, R + 46);
    this.R = R; this.hub = this.tall ? { mine: [w / 2, my + gap], theirs: [w / 2, my - gap] } : { mine: [w / 2 - gap, my], theirs: [w / 2 + gap, my] };
    this.aim = this.tall ? { mine: -Math.PI / 2, theirs: Math.PI / 2 } : { mine: 0, theirs: Math.PI };
    this.inner = R * (rings > 4 ? .25 : .28); this.space = (R - this.inner) / (rings - 1); this.size = Math.min(this.space * (rings > 4 ? .47 : .42), 38); this.star = Math.max(R * .07, this.inner - this.size * 1.35);
    this.text = clamp(this.size * .5, 10, 14);
  }
  radius(ring) { return this.inner + this.space * ring; }
  planetR(id) { return this.size * WORLDS[id].size; }
  angle(side, ring, lap, version) { const turn = side === 'mine' ? 1 : -1; return this.aim[side] + turn * TAU * (lap + (version === 'A' ? FREE[side][ring] : 0)); }
  at(side, ring, a) { const [x, y] = this.hub[side], r = this.radius(ring); return [x + Math.cos(a) * r, y + Math.sin(a) * r]; }

  paintBack() {
    const { w, h, k } = this, g = this.back.getContext('2d'); g.setTransform(k, 0, 0, k, 0, 0); g.fillStyle = '#05060f'; g.fillRect(0, 0, w, h);
    let s = 11; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (const side of ['mine', 'theirs']) { const [x, y] = this.hub[side], r = this.R * 1.5, l = g.createRadialGradient(x, y, 0, x, y, r); l.addColorStop(0, rgba(SIDE[side].star[1], .13)); l.addColorStop(.5, rgba(SIDE[side].color, .045)); l.addColorStop(1, rgba(SIDE[side].color, 0)); g.fillStyle = l; g.fillRect(x - r, y - r, r * 2, r * 2); }
    for (let i = 0; i < w * h / 3200; i++) { g.globalAlpha = .1 + rnd() ** 4 * .7; g.fillStyle = rnd() < .3 ? '#ffe2c0' : '#cfe0ff'; const z = .5 + rnd() ** 6 * 1.2; g.beginPath(); g.arc(rnd() * w, rnd() * h, z, 0, TAU); g.fill(); } g.globalAlpha = 1;
    for (const side of ['mine', 'theirs']) { const [x, y] = this.hub[side], [a, b, c] = SIDE[side].star, r = this.star; for (const [R, col, al] of [[r * 3, b, .35], [r * 1.7, b, .5]]) { const l = g.createRadialGradient(x, y, 0, x, y, R); l.addColorStop(0, rgba(col, al)); l.addColorStop(1, rgba(col, 0)); g.fillStyle = l; g.beginPath(); g.arc(x, y, R, 0, TAU); g.fill(); } const l = g.createRadialGradient(x, y, 0, x, y, r); l.addColorStop(0, a); l.addColorStop(.6, b); l.addColorStop(1, c); g.fillStyle = l; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
  }

  // ---- one frame. s: { version, order, match, t, state (hp, shield...), setup, picked, drag, live, moment, solo }
  draw(s, dt) {
    const { g, k, w, h } = this; this.time += dt; this.s = s; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, this.front.width, this.front.height);
    this.place(s); const m = s.moment;
    const zoom = m && !this.calm ? m.zoom * Math.min(1, m.age / .16) * Math.min(1, (m.time - m.age) / .3) : 0; let ox = 0, oy = 0; this.shake *= Math.exp(-dt * 7);
    if (this.shake > .2 && !this.calm) { ox = Math.sin(this.time * 71) * this.shake; oy = Math.cos(this.time * 59) * this.shake; }
    const about = zoom ? this.spot[m.act.hits.find((x) => x.dark || x.saved)?.to ?? m.act.hits[0].to] : null; g.setTransform(k, 0, 0, k, ox * k, oy * k); for (const c of [this.back, this.front]) { c.style.transformOrigin = about ? `${about.x}px ${about.y}px` : ''; c.style.transform = about ? `scale(${1 + zoom})` : ''; }
    if (s.version !== 'A' && !s.setup) for (const side of ['mine', 'theirs']) this.lane(side);
    for (const p of this.all) this.ring(p);
    const star = s.solo?.act ?? m?.act, cast = star ? new Set([star.id, star.on, ...star.hits.map((x) => x.to)]) : null;
    this.names = []; for (const p of this.all) if (!cast?.has(p.id)) this.planet(p); this.tags();
    if (cast) { g.fillStyle = `rgba(3,4,12,${s.solo ? .58 : .5})`; g.fillRect(-w, -h, w * 3, h * 3); for (const p of this.all) if (cast.has(p.id)) this.planet(p, p.id === star.id); this.tags(); }
    for (const a of s.live) this.shot(a); this.sparks(dt); this.speak(dt);
    if (m) this.title(m); if (s.over && !m) this.finale(s.over); if (s.drag) this.ghost(s.drag);
  }
  place(s) {
    this.all = []; this.spot = {};
    for (const side of ['mine', 'theirs']) s.order[side].forEach((id, ring) => {
      const r = s.match.rings[side][ring], lap = (((s.t - r.first) / r.lap) % 1 + 1) % 1, a = this.angle(side, ring, lap, s.version), [x, y] = this.at(side, ring, a), st = s.state.find((q) => q.id === id);
      const p = { id, side, ring, lap, a, x, y, r: this.planetR(id), job: WORLDS[id].job, ...st, max: WORLDS[id].hp }; this.all.push(p); this.spot[id] = p;
      const v = this.shown[id] ??= { hp: st.hp }; v.hp += (st.hp - v.hp) * .25;
    });
  }

  lane(side) { // the side of the system that faces the enemy
    const { g } = this, [x, y] = this.hub[side], a = this.aim[side], c = Math.cos(a), q = Math.sin(a), r0 = this.star * 1.15, r1 = this.R + (this.tall ? 10 : 34), col = SIDE[side].color;
    const l = g.createLinearGradient(x + c * r0, y + q * r0, x + c * r1, y + q * r1); l.addColorStop(0, rgba(col, 0)); l.addColorStop(.25, rgba(col, .5)); l.addColorStop(1, rgba(col, .12));
    l.addColorStop(.7, rgba(col, .75)); g.strokeStyle = l; g.lineWidth = Math.max(8, this.size * .55); g.globalAlpha = .4; g.beginPath(); g.moveTo(x + c * r0, y + q * r0); g.lineTo(x + c * r1, y + q * r1); g.stroke(); g.globalAlpha = 1; g.lineWidth = 2.4; g.stroke();
    const z = Math.max(4, this.size * .24), hx = x + c * r1, hy = y + q * r1; g.fillStyle = col; g.beginPath(); g.moveTo(hx + c * z * 1.6, hy + q * z * 1.6); g.lineTo(hx - q * z, hy + c * z); g.lineTo(hx + q * z, hy - c * z); g.closePath(); g.fill();
  }
  ring(p) {
    const { g, s } = this, [x, y] = this.hub[p.side], r = this.radius(p.ring), col = SIDE[p.side].color, job = JOBS[p.job].color, picked = s.setup && s.picked && this.spot[s.picked]?.side === p.side;
    g.lineWidth = 1.2; g.strokeStyle = rgba(col, p.dark ? .1 : picked ? .5 : .24); g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke();
    if (s.setup) { if (s.drag && p.side === 'mine' && s.drag.ring === p.ring) { g.strokeStyle = rgba('#ffffff', .8); g.lineWidth = 3; g.stroke(); } return; }
    if (s.version === 'A' || p.dark) return;
    // The ring lights up behind the planet as it comes round; when it is full circle, the planet fires and the ring empties.
    const a0 = this.aim[p.side], back = p.side !== 'mine', near = clamp((p.lap - .86) / .14); g.strokeStyle = rgba(job, .5 + near * .5); g.lineWidth = 2.6 + near * 1.6; g.lineCap = 'butt'; g.beginPath(); g.arc(x, y, r, a0, p.a, back); g.stroke();
    const [gx, gy] = this.at(p.side, p.ring, a0), hot = this.flash[p.id]?.fire ?? 0; g.fillStyle = rgba(job, .45 + near * .55); const z = 3.5 + near * 3 + hot * 6, bar = this.size * (.55 + near * .5 + hot * .7), ca = Math.cos(a0), sa = Math.sin(a0); g.beginPath(); g.arc(gx, gy, z, 0, TAU); g.fill();
    g.strokeStyle = rgba(job, .55 + near * .45); g.lineWidth = 2 + near * 2 + hot * 3; g.beginPath(); g.moveTo(gx - ca * bar, gy - sa * bar); g.lineTo(gx + ca * bar, gy + sa * bar); g.stroke(); // its gate on the firing line
    if (near) { const G = this.glow(job), d = this.size * (1 + near * 1.6); g.globalCompositeOperation = 'lighter'; g.globalAlpha = near * .7; g.drawImage(G, gx - d, gy - d, d * 2, d * 2); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; }
  }
  globe(id, x, y, r, a, dark, turn = 0) {
    const { g } = this, img = this.sheets[id]?.image, d = r * 2 / DISC; if (!img) return;
    const f = (this.time * 1.5 + turn) % FRAMES, i = Math.floor(f), j = (i + 1) % FRAMES, put = (n) => g.drawImage(img, n % COLS * CELL, Math.floor(n / COLS) * CELL, CELL, CELL, x - d / 2, y - d / 2, d, d);
    put(i); g.globalAlpha *= f - i; put(j); g.globalAlpha = 1;
    if (a != null) { g.save(); g.translate(x, y); g.rotate(a + Math.PI); g.drawImage(this.night, -d / 2, -d / 2, d, d); g.restore(); }
    if (dark) { g.fillStyle = 'rgba(4,5,12,.8)'; g.beginPath(); g.arc(x, y, r * 1.02, 0, TAU); g.fill(); g.strokeStyle = 'rgba(150,155,175,.35)'; g.lineWidth = 1; g.stroke(); }
  }
  planet(p, acting) {
    const { g, s } = this, { x, y, r } = p, col = SIDE[p.side].color, job = JOBS[p.job].color, f = this.flash[p.id] ??= { fire: 0, hurt: 0 }, lifted = s.drag?.id === p.id && s.drag.moved; if (lifted) g.globalAlpha = .3;
    if ((f.fire > .02 || acting) && !p.dark) { const G = this.glow(job), d = r * (2 + Math.max(f.fire, acting ? .5 : 0) * 1.3); g.globalCompositeOperation = 'lighter'; g.globalAlpha = Math.max(f.fire, acting ? .6 : 0); g.drawImage(G, x - d, y - d, d * 2, d * 2); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; }
    if (s.setup && s.picked === p.id) { g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.arc(x, y, r + 14, 0, TAU); g.stroke(); }
    this.globe(p.id, x, y, r, p.a, p.dark, p.ring * 17 + (p.side === 'mine' ? 0 : 9)); if (lifted) { g.globalAlpha = 1; return; }
    if (f.hurt > .02) { g.globalAlpha = f.hurt * .75; g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.globalAlpha = 1; }
    if (s.version === 'A' && !s.setup && !p.dark) { g.lineWidth = 3; g.strokeStyle = rgba(job, .22); g.beginPath(); g.arc(x, y, r + 4, 0, TAU); g.stroke(); g.strokeStyle = job; g.beginPath(); g.arc(x, y, r + 4, -Math.PI / 2, -Math.PI / 2 + TAU * p.lap); g.stroke(); }
    // Buildings: one mark each, in the owner's colour, on an arc over the planet.
    const n = p.max, R = r + (s.version === 'A' && !s.setup ? 11 : 8), step = Math.min(.42, TAU * .72 / n), z = Math.max(2, r * .115), hp = this.shown[p.id].hp;
    for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (i - (n - 1) / 2) * step, on = clamp(hp - i), px = x + Math.cos(a) * R, py = y + Math.sin(a) * R; g.save(); g.translate(px, py); g.rotate(a); g.fillStyle = 'rgba(120,128,150,.28)'; g.fillRect(-z, -z * .85, z * 2, z * 1.7); if (on > .03) { g.fillStyle = col; g.fillRect(-z, -z * .85, z * 2 * on, z * 1.7); } g.restore(); }
    if (p.shield > 0 && !p.dark) { // a six-sided wall round the planet, thicker the more it can still stop
      const q = R + 8, turn = this.time * .25; g.beginPath(); for (let i = 0; i < 6; i++) g.lineTo(x + Math.cos(turn + i * TAU / 6) * q, y + Math.sin(turn + i * TAU / 6) * q); g.closePath(); g.fillStyle = 'rgba(127,233,255,.12)'; g.fill(); g.strokeStyle = '#aef4ff'; g.lineWidth = 1.4 + p.shield * .5; g.stroke(); }
    // Job badge and name.
    const b = Math.max(6.5, r * .36), bx = x + r * .9, by = y + r * .82; g.fillStyle = p.dark ? '#23252f' : '#0a0c18'; g.beginPath(); g.arc(bx, by, b, 0, TAU); g.fill(); g.strokeStyle = p.dark ? '#444957' : job; g.lineWidth = 1.5; g.stroke(); drawIcon(g, p.job, bx, by, b * 1.25, p.dark ? '#6a7080' : job);
    if (JOBS[p.job].growth && !p.dark && !s.setup) { const next = JOBS[p.job].out[p.ring] + JOBS[p.job].growth * p.fired, z2 = this.text * Math.min(2.4, 1.1 + next * .16); this.names.push({ text: String(next), x, y, size: z2, color: '#ffe04a', weight: 800, fixed: true }); }
    if (!s.setup && !p.dark && !this.all.some((q) => q.side === p.side && !q.dark && q.ring > p.ring)) { const q = r + (p.shield ? 24 : 16), e = q * .42, foe = SIDE[p.side === 'mine' ? 'theirs' : 'mine'].color; g.strokeStyle = foe; g.lineWidth = 2; g.beginPath(); for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { g.moveTo(x + i * q, y + j * (q - e)); g.lineTo(x + i * q, y + j * q); g.lineTo(x + i * (q - e), y + j * q); } g.stroke(); }
    this.names.push({ text: WORLDS[p.id].name + (p.dark ? ', dark' : ''), x, y: y + r + this.text * 1.15, size: this.text, color: p.dark ? '#7b8194' : '#eef2ff', weight: acting ? 700 : 600, side: p.side });
  }
  tags() { // names last, over every planet, each moved down if another name is already there
    const put = []; for (const q of this.names) { if (q.fixed) { this.label(q.text, q.x, q.y, q.size, q.color, q.weight); continue; } const wide = q.text.length * q.size * .3; let y = q.y; for (let i = 0; i < 4 && put.some((o) => Math.abs(o.y - y) < q.size && Math.abs(o.x - q.x) < wide + o.wide); i++) y += q.size * 1.05; put.push({ x: q.x, y, wide }); this.label(q.text, q.x, y, q.size, q.color, q.weight); } this.names = [];
  }
  label(text, x, y, size, color, weight = 600, align = 'center') { const { g } = this; g.font = `${weight} ${size}px Figtree, system-ui, sans-serif`; g.textAlign = align; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = size * .3; g.strokeStyle = 'rgba(4,5,14,.9)'; g.strokeText(text, x, y); g.fillStyle = color; g.fillText(text, x, y); }

  // ---- shots
  shot(a) {
    const { g } = this, { act } = a, mover = this.spot[act.id], [mx, my] = this.at(mover.side, mover.ring, this.aim[mover.side]), from = this.s.version === 'A' ? mover : { ...mover, x: mx, y: my }, col = JOBS[act.job].color, own = SIDE[act.side].color, k = clamp(a.age / a.flight), fade = a.age > a.flight ? clamp(1 - (a.age - a.flight) / .4) : 1, big = act.amount, u = this.size / 30;
    const line = (x1, y1, x2, y2, w, c, al = 1) => { g.globalAlpha = al; g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.globalAlpha = 1; };
    const orb = (x, y, d, c, al = 1) => { g.globalCompositeOperation = 'lighter'; g.globalAlpha = al; g.drawImage(this.glow(c), x - d, y - d, d * 2, d * 2); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; };
    if (act.job === 'beam') {
      const to = this.spot[act.hits[0].to], e = out3(clamp(k * 1.6)), x = mix(from.x, to.x, e), y = mix(from.y, to.y, e), w = (4 + big * 1.4) * u * (1 + .15 * Math.sin(this.time * 60)) * fade;
      line(from.x, from.y, x, y, w * 2.6, own, .28 * fade); line(from.x, from.y, x, y, w, col, fade); line(from.x, from.y, x, y, w * .38, '#fff3d6', fade); orb(x, y, w * 3.4, col, fade);
    } else if (act.job === 'grow' || act.job === 'cannon') {
      const to = this.spot[act.hits[0].to], e = act.job === 'cannon' ? k * k * .5 + k * .5 : k, x = mix(from.x, to.x, e), y = mix(from.y, to.y, e), b = clamp(e - .34), tx = mix(from.x, to.x, b), ty = mix(from.y, to.y, b), z = (act.job === 'cannon' ? 7 + big * 1.2 : 5 + big * 1.5) * u;
      line(from.x, from.y, x, y, 2 * u, own, .45 * fade); if (k >= 1) return;
      const l = g.createLinearGradient(tx, ty, x, y); l.addColorStop(0, rgba(col, 0)); l.addColorStop(1, rgba(col, .85)); g.strokeStyle = l; g.lineWidth = z * 1.1; g.lineCap = 'round'; g.beginPath(); g.moveTo(tx, ty); g.lineTo(x, y); g.stroke(); orb(x, y, z * 2.6, col);
      g.fillStyle = act.job === 'cannon' ? '#ffffff' : '#fff0a8'; g.strokeStyle = own; g.lineWidth = 2 * u; g.beginPath(); if (act.job === 'cannon') g.arc(x, y, z * .8, 0, TAU); else { const t = this.time * 9; for (let i = 0; i < 4; i++) g.lineTo(x + Math.cos(t + i * TAU / 4) * z, y + Math.sin(t + i * TAU / 4) * z); g.closePath(); } g.fill(); g.stroke();
    } else if (act.job === 'pulse') {
      const far = Math.max(...act.hits.map((h) => Math.hypot(this.spot[h.to].x - from.x, this.spot[h.to].y - from.y))), aim = this.aim[act.side], wide = .95;
      for (let i = 0; i < 3; i++) { const q = far * clamp(k * 1.05 - i * .09) + this.size * (a.age > a.flight ? (a.age - a.flight) * 2 : 0); if (q < 4) continue; g.globalAlpha = fade * (1 - i * .3); g.strokeStyle = i ? col : '#efd9ff'; g.lineWidth = (6 - i) * u; g.beginPath(); g.arc(from.x, from.y, q, aim - wide, aim + wide); g.stroke(); } g.globalAlpha = 1;
      orb(from.x, from.y, this.size * 3 * (1 - k * .6), col, fade * .9); if (k > .75) for (const h of act.hits) line(from.x, from.y, this.spot[h.to].x, this.spot[h.to].y, 1.6 * u, col, .5 * fade);
    } else { // shield and repair stay inside their own system
      const to = this.spot[act.on]; if (!to) return; const same = act.on === act.id;
      for (let i = 0; i < 6; i++) { const e = clamp(k * 1.5 - i * .1), x = mix(from.x, to.x, out3(e)), y = mix(from.y, to.y, out3(e)); if (e <= 0 || e >= 1) continue; const z = 5 * u; if (act.job === 'repair') { const j = Math.sin(i * 2.4 + e * 5) * 7 * u; g.fillStyle = col; g.fillRect(x + j - z, y - z * .32 + j, z * 2, z * .64); g.fillRect(x + j - z * .32, y - z + j, z * .64, z * 2); } else { g.strokeStyle = col; g.lineWidth = 2 * u; g.beginPath(); for (let v = 0; v < 6; v++) g.lineTo(x + Math.cos(v * TAU / 6) * z * 1.5, y + Math.sin(v * TAU / 6) * z * 1.5); g.closePath(); g.stroke(); } }
      if (!same) line(from.x, from.y, to.x, to.y, (act.job === 'repair' ? 5 : 4) * u, col, .4 * fade); const q = to.r + 8 + (a.age > a.flight ? (a.age - a.flight) * 60 * u : 0); if (k >= 1) { g.globalAlpha = fade; g.strokeStyle = col; g.lineWidth = 3 * u; g.beginPath(); g.arc(to.x, to.y, q, 0, TAU); g.stroke(); g.globalAlpha = 1; }
    }
  }
  // ---- what a shot leaves behind
  fired(act) { (this.flash[act.id] ??= { fire: 0, hurt: 0 }).fire = 1; }
  landed(a) {
    const u = this.size / 30;
    for (const h of a.act.hits) {
      const p = this.spot[h.to]; if (!p) continue; const own = SIDE[p.side].color;
      if (h.lost) { (this.flash[h.to] ??= { fire: 0, hurt: 0 }).hurt = clamp(.35 + h.lost * .12); this.burst(p, 6 + h.lost * 4, [own, '#ffd9a0', '#ff9a50'], (50 + h.lost * 14) * u); this.say(p, `${WORLDS[a.act.id].name} -${h.lost}`, '#ffffff', this.text * (1.05 + Math.min(h.lost, 9) * .11)); }
      if (h.blocked) { this.burst(p, 5 + h.blocked * 2, ['#aef4ff', '#ffffff'], 70 * u); this.say(p, `shield stops ${h.blocked}`, '#aef4ff', this.text * 1.05, h.lost ? 1 : 0); }
      if (h.dark && h.lost) { this.burst(p, 46, ['#ffffff', own, '#ffb070'], 190 * u); this.bits.push({ ring: 1, x: p.x, y: p.y, life: .9, age: 0, r: this.size * 4.2, c: '#ffffff' }); this.shake = Math.max(this.shake, 9 * u); }
      else if (h.lost >= 5) { this.bits.push({ ring: 1, x: p.x, y: p.y, life: .6, age: 0, r: this.size * 3, c: '#ffd9a0' }); this.shake = Math.max(this.shake, 6 * u); }
    }
    if (a.act.gained) this.say(this.spot[a.act.on], `${WORLDS[a.act.id].name} +${a.act.gained}`, '#7dffa6', this.text * 1.15); else if (a.act.job === 'repair') this.say(this.spot[a.act.id], 'nothing to rebuild', '#8fb89d', this.text);
  }
  burst(p, n, colors, v) { for (let i = 0; i < n && this.bits.length < 260; i++) { const a = Math.random() * TAU, q = v * (.35 + Math.random()); this.bits.push({ x: p.x + Math.cos(a) * p.r * .8, y: p.y + Math.sin(a) * p.r * .8, vx: Math.cos(a) * q, vy: Math.sin(a) * q, life: .35 + Math.random() * .5, age: 0, z: 1.2 + Math.random() * 1.8, c: colors[i % colors.length] }); } }
  say(p, text, color, size, row = 0) { for (const q of this.words) if (q.id === p.id && q.age > .02) q.row++; this.words.push({ id: p.id, text, color, size, age: 0, row }); }
  sparks(dt) {
    const { g } = this, d = this.s.moment ? dt * .3 : dt; for (const f of Object.values(this.flash)) { f.fire *= Math.exp(-dt * 3.2); f.hurt *= Math.exp(-dt * 7); }
    for (const b of this.bits) { b.age += d; const k = clamp(b.age / b.life); g.globalAlpha = 1 - k; if (b.ring) { g.strokeStyle = b.c; g.lineWidth = 5 * (1 - k) + 1; g.beginPath(); g.arc(b.x, b.y, b.r * out3(k), 0, TAU); g.stroke(); } else { b.x += b.vx * d; b.y += b.vy * d; b.vx *= 1 - 2.2 * d; b.vy *= 1 - 2.2 * d; g.fillStyle = b.c; g.fillRect(b.x - b.z, b.y - b.z, b.z * 2, b.z * 2); } } g.globalAlpha = 1; this.bits = this.bits.filter((b) => b.age < b.life);
  }
  speak(dt) { const { g } = this; for (const q of this.words) { q.age += dt; const p = this.spot[q.id], k = q.age / 1.15; if (!p) continue; g.globalAlpha = clamp((1 - k) * 3); this.label(q.text, p.x, Math.max(this.pad.top - 8, p.y - p.r - 18 - q.row * q.size * 1.1 - out3(clamp(k)) * 14), q.size * (1 + .5 * clamp(1 - q.age * 7)), q.color, 800); } g.globalAlpha = 1; this.words = this.words.filter((q) => q.age < 1.15); }
  title(m) { // names the planet that did it, not only the one it happened to
    const n = (id) => WORLDS[id].name, h = m.act.hits.find((x) => (m.kind === 'dark' ? x.dark && x.lost : m.kind === 'saved' ? x.saved : x.lost)), p = this.spot[h.to], text = m.kind === 'dark' ? `${n(m.act.id)} knocks out ${n(h.to)}` : m.kind === 'saved' ? `Shield saves ${n(h.to)} from ${n(m.act.id)}` : `${n(m.act.id)} hits ${n(h.to)} for ${h.lost}`, size = this.text * (m.kind === 'big' ? 1.6 : 2), up = p.y - p.r - size * 4 > this.pad.top ? -1 : 1, { g } = this;
    g.globalAlpha = clamp(m.age / .1) * clamp((m.time - m.age) / .2); g.font = `700 ${size}px Figtree, system-ui, sans-serif`; const wide = g.measureText(text).width / 2 + 10; this.label(text, clamp(p.x, wide, this.w - wide), p.y + up * (p.r + size * (up < 0 ? 3.1 : 2.4)), size, m.kind === 'saved' ? '#aef4ff' : SIDE[m.act.side].color, 700); g.globalAlpha = 1;
  }
  finale(side) { const size = clamp(this.w * .035, 24, 52), mid = this.w / 2; this.label(side === 'mine' ? 'You win' : 'The enemy wins', mid, this.pad.top + (this.h - this.pad.top - this.pad.bottom) / 2, size, SIDE[side].color, 800); }
  ghost(d) { if (!d.moved) return; this.globe(d.id, d.x, d.y, this.planetR(d.id) * 1.2, null, false); }
  clear() { this.bits = []; this.words = []; this.flash = {}; this.shown = {}; this.shake = 0; }
  // Which planet, or which of my rings, is under a finger.
  planetAt(x, y) { let best = null, near = 1e9; for (const p of this.all) { const d = Math.hypot(p.x - x, p.y - y); if (d < Math.max(p.r + 12, 24) && d < near) { near = d; best = p; } } return best; }
  ringAt(x, y) { const [cx, cy] = this.hub.mine, d = Math.hypot(x - cx, y - cy); if (d > this.R + this.space * .8) return null; return clamp(Math.round((d - this.radius(0)) / this.space), 0, this.rings - 1); }
}
