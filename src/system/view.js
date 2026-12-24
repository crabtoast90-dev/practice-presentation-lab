// Draws the two systems: small on the map, large in a fight, and one planet at a time for the cards of the board. Planets are finished pictures (public/orbit/worlds); everything else is lines and ready-made glows on a flat canvas.
import { GAME as G, FAMILY, FIGHT, JOBS, MAP, byId } from './data.js';
import { drawIcon, says } from './words.js';

const TAU = Math.PI * 2, CELL = 176, COLS = 9, FRAMES = 72, DISC = 155.5 / 360 * 2;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), mix = (a, b, k) => a + (b - a) * k, out3 = (x) => 1 - (1 - x) ** 3, mod = (x) => ((x % 1) + 1) % 1;
const make = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); return c; };
const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
export const SIDE = [{ color: '#e6ecff', star: ['#fffdf2', '#ffd98a', '#e08a2a'] }, { color: '#c58bff', star: ['#fbefff', '#c98bff', '#6b2fc0'] }]; // yours is white, the Vanth violet: the four family colours stay free for what planets do
const SLOT = [-Math.PI / 2 - .78, -Math.PI / 2, -Math.PI / 2 + .78], GREY = '#747b8f', col = (id) => FAMILY[byId[id].family].color;

export class View {
  constructor(canvas) {
    this.c = canvas; this.g = canvas.getContext('2d'); this.sheets = {}; this.glows = {}; this.calm = matchMedia('(prefers-reduced-motion: reduce)').matches; this.time = 0; this.clear(); this.spot = {}; this.hubs = null;
    this.night = make(CELL, CELL, (g) => { const r = CELL * DISC / 2 + 1, l = g.createLinearGradient(CELL / 2 - r, 0, CELL / 2 + r, 0); l.addColorStop(0, 'rgba(2,3,12,.86)'); l.addColorStop(.3, 'rgba(2,3,12,.62)'); l.addColorStop(.56, 'rgba(2,3,12,0)'); g.fillStyle = l; g.beginPath(); g.arc(CELL / 2, CELL / 2, r, 0, TAU); g.fill(); });
    this.resize();
  }
  clear() { this.bits = []; this.words = []; this.flash = {}; this.bar = {}; this.shake = 0; }
  load(id) { return (this.sheets[id] ??= new Promise((ok) => { const i = new Image(); i.onload = () => { (this.pics ??= {})[id] = i; ok(true); this.onpic?.(id); }; i.onerror = () => { delete this.sheets[id]; ok(false); }; i.src = `./orbit/worlds/${id}.webp`; })); }
  glow(color) { return (this.glows[color] ??= make(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, rgba(color, 1)); r.addColorStop(.25, rgba(color, .55)); r.addColorStop(1, rgba(color, 0)); g.fillStyle = r; g.fillRect(0, 0, 64, 64); })); }
  resize() { const w = this.w = innerWidth, h = this.h = innerHeight, k = this.k = Math.min(devicePixelRatio || 1, 2, Math.sqrt(3.4e6 / (w * h))); this.c.width = Math.round(w * k); this.c.height = Math.round(h * k); this.tall = h > w; }

  // ---- one planet: globe, buildings on its rim, badge. Used on the map, in fights and on the cards.
  globe(g, id, x, y, r, lit, dark, turn = 0) {
    const img = this.pics?.[id], d = r * 2 / DISC; if (!img) { g.fillStyle = rgba(col(id), .35); g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); return; }
    const f = (this.time * 1.5 + turn) % FRAMES, i = Math.floor(f), j = (i + 1) % FRAMES, base = g.globalAlpha, put = (n) => g.drawImage(img, n % COLS * CELL, Math.floor(n / COLS) * CELL, CELL, CELL, x - d / 2, y - d / 2, d, d);
    put(i); if (r > 9) { g.globalAlpha = base * (f - i); put(j); g.globalAlpha = base; }
    if (lit != null) { g.save(); g.translate(x, y); g.rotate(lit + Math.PI); g.drawImage(this.night, -d / 2, -d / 2, d, d); g.restore(); }
    if (dark) { g.fillStyle = 'rgba(6,7,14,.8)'; g.beginPath(); g.arc(x, y, r * 1.02, 0, TAU); g.fill(); }
  }
  // Economy: a gold dome on a platform. Military: a tall steel spire tipped in the colour of the planet's job. Knocked out: a grey stub. Not built yet: a short dashed line.
  building(g, x, y, r, a, b, id, empty) {
    if (!b && !empty) return; g.save(); g.translate(x + Math.cos(a) * r * .97, y + Math.sin(a) * r * .97); g.rotate(a + Math.PI / 2); const s = r * 1.22, line = Math.max(1, r * .045); g.lineJoin = 'round'; g.lineWidth = line; g.strokeStyle = '#080a14';
    if (!b) { g.strokeStyle = 'rgba(255,255,255,.34)'; g.setLineDash([s * .09, s * .08]); g.beginPath(); g.moveTo(-s * .24, -s * .12); g.lineTo(s * .24, -s * .12); g.stroke(); }
    else if (b.ruin || b.down) { g.fillStyle = GREY; g.beginPath(); g.moveTo(-s * .2, 0); g.lineTo(-s * .2, -s * .14); g.lineTo(-s * .08, -s * .06); g.lineTo(0, -s * .2); g.lineTo(s * .08, -s * .05); g.lineTo(s * .2, -s * .12); g.lineTo(s * .2, 0); g.closePath(); g.fill(); g.stroke(); }
    else if (b.k === 'econ') { const q = g.createLinearGradient(-s * .25, 0, s * .25, 0); q.addColorStop(0, '#fff0b8'); q.addColorStop(1, '#d9951a'); g.fillStyle = '#8a6420'; g.beginPath(); g.rect(-s * .3, -s * .13, s * .6, s * .15); g.fill(); g.stroke(); g.fillStyle = q; g.beginPath(); g.arc(0, -s * .13, s * .23, Math.PI, 0); g.closePath(); g.fill(); g.stroke(); }
    else { const q = g.createLinearGradient(-s * .16, 0, s * .16, 0); q.addColorStop(0, '#ffffff'); q.addColorStop(1, '#8d98b5'); g.fillStyle = q; g.beginPath(); g.moveTo(-s * .2, .02 * s); g.lineTo(-s * .1, -s * .36); g.lineTo(0, -s * .72); g.lineTo(s * .1, -s * .36); g.lineTo(s * .2, .02 * s); g.closePath(); g.fill(); g.stroke(); g.fillStyle = byId[id].family === 'gold' ? '#c9d2ea' : col(id); g.beginPath(); g.moveTo(-s * .1, -s * .36); g.lineTo(0, -s * .74); g.lineTo(s * .1, -s * .36); g.closePath(); g.fill(); g.stroke(); }
    g.restore();
  }
  badge(g, id, x, y, h, n, dark) {
    const job = byId[id].job, t = says(job, n); g.font = `800 ${h * .86}px Figtree, system-ui, sans-serif`; const wide = g.measureText(t).width, w = h * 1.28 + wide, c = dark ? '#5b6173' : col(id); g.lineWidth = Math.max(1.5, h * .13); g.strokeStyle = '#080a14'; g.fillStyle = c; g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, h * .32); g.stroke(); g.fill();
    drawIcon(g, job, x - w / 2 + h * .56, y, h * .72, '#10121c'); g.fillStyle = '#10121c'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(t, x - w / 2 + h * 1.02, y + h * .05);
  }
  body(g, p, x, y, r, { lit = null, turn = 0, n, badge = 0, empty = false, hp = null } = {}) {
    if (!p.dark) { g.globalAlpha *= .5; const q = r * 1.75; g.drawImage(this.glow(col(p.id)), x - q, y - q, q * 2, q * 2); g.globalAlpha /= .5; }
    this.globe(g, p.id, x, y, r, lit, p.dark, turn); g.lineWidth = Math.max(1.5, r * .075); g.strokeStyle = p.dark ? '#474d5e' : col(p.id); g.beginPath(); g.arc(x, y, r * 1.02, 0, TAU); g.stroke();
    p.b.forEach((b, i) => this.building(g, x, y, r, SLOT[i], b, p.id, empty)); if (badge && !p.dark) this.badge(g, p.id, x, y + r * (badge === 14 ? 1.25 : 1.02), badge, n, p.dark);
  }
  card(canvas, p, n, o = {}) { const k = Math.min(2, devicePixelRatio || 1), w = canvas.clientWidth || 96, h = canvas.clientHeight || 104; if (canvas.width !== Math.round(w * k)) { canvas.width = Math.round(w * k); canvas.height = Math.round(h * k); } const g = canvas.getContext('2d'), r = Math.min(w * (w < 80 ? .37 : .31), h * .29); g.setTransform(k, 0, 0, k, 0, 0); g.globalAlpha = 1; g.clearRect(0, 0, w, h); this.body(g, p, w / 2, h * (w < 80 ? .47 : .535), r, { n, badge: w < 80 ? 14 : Math.max(16, r * .68), empty: o.empty, turn: 20, lit: -2.4 }); }

  // ---- where things are. m: { t, k (0 map .. 1 fight), sides: [{ list, x, y }], area: {top, bottom}, play }
  layout(m) {
    const { w, h } = this, top = m.area.top, H = m.area.bottom - top, my = top + H / 2, R = this.tall ? Math.min(w / 2 - 26, H / 4 - 24) : Math.min(H / 2 - 30, w / 4 - 40), gap = this.tall ? H / 4 : Math.min(w / 4, R + 90), e = m.k * m.k * (3 - 2 * m.k);
    const big = this.tall ? [[w / 2, my + gap], [w / 2, my - gap]] : [[w / 2 - gap, my], [w / 2 + gap, my]], aim = this.tall ? [-Math.PI / 2, Math.PI / 2] : [0, Math.PI]; this.aim = aim; this.R = R; this.e = e;
    this.hubs = m.sides.map((s, i) => { const n = Math.max(4, s.list.length), small = this.small(s.list.length), Rn = mix(small, R, e), inner = Rn * mix(.4, .3, e); return { x: mix(s.x, big[i][0], e), y: mix(s.y, big[i][1], e), R: Rn, inner, space: (Rn - inner) / (n - 1), n }; });
    const f = this.hubs[0], g = this.hubs[1]; this.size = this.hubs.map((q) => mix(this.tall ? 6.5 : 8, clamp(Math.min(f.space, g.space) * .66, 11, 34), e)); this.text = clamp(this.size[0] * .5, 11, 15);
  }
  small(n) { return (this.tall ? 17 : 22) + n * (this.tall ? 5 : 6.5); }
  radius(side, ring) { const q = this.hubs[side]; return q.inner + q.space * ring; }
  angle(side, ring, m) { const turn = side ? -1 : 1, idle = this.time / (FIGHT.year * 1.6 / G.laps[ring]) + ring * .37 + side * .21, a0 = TAU * idle * turn; if (!m.k) return a0; const lap = FIGHT.year / G.laps[ring], a1 = this.aim[side] + turn * TAU * mod((m.play?.t ?? 0) / lap - FIGHT.phase[side][ring]); if (m.k >= 1) return a1; let d = (a1 - a0) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return a0 + d * this.e; }
  at(side, ring, a) { const q = this.hubs[side], r = this.radius(side, ring); return [q.x + Math.cos(a) * r, q.y + Math.sin(a) * r]; }

  draw(m, dt) {
    const { g, k, w, h } = this; this.time += dt; this.m = m; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.clearRect(0, 0, this.c.width, this.c.height); g.setTransform(k, 0, 0, k, 0, 0); if (m.hidden) return; this.layout(m);
    if (m.k < 1) { g.globalAlpha = 1 - this.e; this.chart(m); g.globalAlpha = 1; } if (m.k > 0) { g.fillStyle = `rgba(4,5,14,${.62 * this.e})`; g.fillRect(0, 0, w, h); }
    this.place(m); const mo = m.play?.moment, zoom = mo && !this.calm ? mo.zoom * Math.min(1, mo.age / .16) * Math.min(1, (mo.time - mo.age) / .3) : 0; this.shake *= Math.exp(-dt * 7);
    if (zoom || this.shake > .2) { const p = zoom ? this.spot[mo.act.hits.find((x) => x.dark || x.saved)?.to ?? mo.act.hits[0].to] : { x: 0, y: 0 }, s = this.calm ? 0 : this.shake; g.translate(p.x + Math.sin(this.time * 71) * s, p.y + Math.cos(this.time * 59) * s); g.scale(1 + zoom, 1 + zoom); g.translate(-p.x, -p.y); }
    for (const side of [0, 1]) if (m.sides[side].list.length) this.star(side); if (m.k > .5) for (const side of [0, 1]) this.lane(side, (this.e - .5) * 2);
    for (const p of this.all) this.ring(p, m); const cast = mo ? new Set([mo.act.id, ...(mo.act.on ?? []), ...mo.act.hits.map((x) => x.to)]) : null;
    for (const p of this.all) if (!cast?.has(p.id)) this.planet(p, m); if (cast) { g.fillStyle = 'rgba(3,4,12,.45)'; g.fillRect(-w, -h, w * 3, h * 3); for (const p of this.all) if (cast.has(p.id)) this.planet(p, m); }
    if (m.play) { for (const a of m.play.live) this.shot(a); } this.sparks(dt); this.speak(dt); if (mo) this.title(mo);
  }
  place(m) {
    this.all = []; this.spot = {}; const now = m.play?.shown;
    m.sides.forEach((s, side) => s.list.forEach((q, ring) => { const a = this.angle(side, ring, m), [x, y] = this.at(side, ring, a), st = now?.find((z) => z.id === q.id), size = this.size[side] * (byId[q.id].rarity === 'legendary' ? 1.16 : byId[q.id].rarity === 'rare' ? 1.07 : 1), p = { ...q, side, ring, a, x, y, r: size, dark: st ? st.dark : !!q.dark, hp: st?.hp ?? null, shield: st?.shield ?? 0, n: st?.n ?? q.n };
      if (st) { p.max = m.play.fight.planets.find((z) => z.id === q.id).max; let left = st.hp; p.b = q.b.map((b) => { if (!b || b.ruin) return b; const stand = left > 0; left -= (G[b.k].hull + (byId[q.id].fx.tough ?? 0)); return stand ? b : { ...b, down: true }; }); } this.all.push(p); this.spot[q.id] = p; const v = this.bar[q.id] ??= { hp: p.hp ?? 0 }; v.hp += ((p.hp ?? 0) - v.hp) * .2; }));
  }
  star(side) { const { g } = this, q = this.hubs[side], [a, b, c] = SIDE[side].star, r = Math.max(q.inner * .42, 4), d = r * 3.4; g.globalAlpha = .8; g.globalCompositeOperation = 'lighter'; g.drawImage(this.glow(b), q.x - d, q.y - d, d * 2, d * 2); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; const l = g.createRadialGradient(q.x, q.y, 0, q.x, q.y, r); l.addColorStop(0, a); l.addColorStop(.6, b); l.addColorStop(1, c); g.fillStyle = l; g.beginPath(); g.arc(q.x, q.y, r, 0, TAU); g.fill(); }
  lane(side, k) { // the side of the system that faces the enemy: a planet acts as it crosses this line
    const { g } = this, q = this.hubs[side], a = this.aim[side], c = Math.cos(a), s = Math.sin(a), r0 = q.inner * .5, r1 = q.R + (this.tall ? 8 : 26), color = SIDE[side].color, l = g.createLinearGradient(q.x + c * r0, q.y + s * r0, q.x + c * r1, q.y + s * r1); l.addColorStop(0, rgba(color, 0)); l.addColorStop(.3, rgba(color, .55)); l.addColorStop(1, rgba(color, .2)); g.strokeStyle = l; g.globalAlpha = k * .3; g.lineWidth = Math.max(8, this.size[side] * .6); g.beginPath(); g.moveTo(q.x + c * r0, q.y + s * r0); g.lineTo(q.x + c * r1, q.y + s * r1); g.stroke(); g.globalAlpha = k; g.lineWidth = 2; g.stroke(); g.globalAlpha = 1;
  }
  ring(p, m) {
    const { g } = this, q = this.hubs[p.side], r = this.radius(p.side, p.ring), job = col(p.id); g.lineWidth = m.k ? 1.3 : 1; g.strokeStyle = rgba(SIDE[p.side].color, p.dark ? .12 : m.k ? .26 : .34); g.beginPath(); g.arc(q.x, q.y, Math.max(1, r), 0, TAU); g.stroke(); if (m.k < 1 || p.dark) return;
    const turn = p.side ? -1 : 1, lap = mod((p.a - this.aim[p.side]) * turn / TAU), a0 = this.aim[p.side], near = clamp((lap - .84) / .16), hot = this.flash[p.id]?.fire ?? 0; g.strokeStyle = rgba(job, .45 + near * .5); g.lineWidth = 2.4 + near * 1.6; g.beginPath(); g.arc(q.x, q.y, Math.max(1, r), a0, p.a, p.side === 1); g.stroke();
    const [gx, gy] = this.at(p.side, p.ring, a0), z = 3 + near * 3 + hot * 6; g.fillStyle = rgba(job, .5 + near * .5); g.beginPath(); g.arc(gx, gy, z, 0, TAU); g.fill();
  }
  planet(p, m) {
    const { g } = this, { x, y, r } = p, f = this.flash[p.id] ??= { fire: 0, hurt: 0 }, far = m.k > .6; if (m.k > .02 && f.fire > .02 && !p.dark) { const d = r * (2 + f.fire * 1.6); g.globalCompositeOperation = 'lighter'; g.globalAlpha = f.fire; g.drawImage(this.glow(col(p.id)), x - d, y - d, d * 2, d * 2); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; }
    const q = this.hubs[p.side]; this.body(g, p, x, y, r, { lit: Math.atan2(q.y - y, q.x - x) + Math.PI, turn: p.ring * 17 + p.side * 9, n: p.n, badge: far ? Math.max(this.tall ? 13 : 15, r * .66) : 0 });
    if (f.hurt > .02) { g.globalAlpha = f.hurt * .75; g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.globalAlpha = 1; } if (m.k < 1 || !p.max) return;
    if (p.shield > 0 && !p.dark) { const R = r * 1.95, turn = this.time * .25; g.beginPath(); for (let i = 0; i < 6; i++) g.lineTo(x + Math.cos(turn + i * TAU / 6) * R, y + Math.sin(turn + i * TAU / 6) * R); g.closePath(); g.fillStyle = 'rgba(79,168,255,.13)'; g.fill(); g.strokeStyle = '#8cc8ff'; g.lineWidth = 1.4 + Math.min(4, p.shield * .16); g.stroke(); }
    const share = clamp(this.bar[p.id].hp / p.max), R = r * 1.3; if (!p.dark) { g.lineWidth = Math.max(2.5, r * .14); g.strokeStyle = 'rgba(255,255,255,.16)'; g.beginPath(); g.arc(x, y, R, .62, Math.PI - .62, true); g.strokeStyle = 'rgba(8,10,20,.0)'; g.stroke(); const w = r * 2.1, bx = x - w / 2, by = y + r * 1.02 + Math.max(this.tall ? 13 : 15, r * .66) * .5 + 3; g.fillStyle = 'rgba(8,10,20,.85)'; g.fillRect(bx - 1, by - 1, w + 2, 6); g.fillStyle = share > .35 ? SIDE[p.side].color : '#ff8a70'; g.fillRect(bx, by, w * share, 4); }
    if (!this.all.some((o) => o.side === p.side && !o.dark && o.ring > p.ring) && !p.dark) { const z = r * 1.62, e = z * .4; g.strokeStyle = SIDE[1 - p.side].color; g.lineWidth = 2; g.beginPath(); for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { g.moveTo(x + i * z, y + j * (z - e)); g.lineTo(x + i * z, y + j * z); g.lineTo(x + i * (z - e), y + j * z); } g.stroke(); }
  }
  label(text, x, y, size, color, weight = 700, align = 'center') { const { g } = this; g.font = `${weight} ${size}px Figtree, system-ui, sans-serif`; g.textAlign = align; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = size * .3; g.strokeStyle = 'rgba(4,5,14,.9)'; g.strokeText(text, x, y); g.fillStyle = color; g.fillText(text, x, y); }

  // ---- the map under the systems. m.map: { spot(p) -> [x, y], unit: [px per unit x, y], paths: [{ side, from, to, turns, step, kind }], probes: [{ side, x, y, a, busy }], reach }
  chart(m) {
    const { g } = this, map = m.map, A = g.globalAlpha, [cx, cy] = map.spot(MAP.rich), rx = MAP.rich.rx * map.unit[0], ry = MAP.rich.ry * map.unit[1], big = Math.max(rx, ry);
    for (const [ox, oy, s, c, al] of [[0, 0, 1.25, '#7a5cff', .16], [-.2, -.3, .75, '#ff8a5c', .13], [.18, .32, .8, '#4aa8ff', .12]]) { g.save(); g.translate(cx + ox * (this.tall ? ry : rx), cy + oy * (this.tall ? rx : ry)); g.scale(this.tall ? 1 : rx / big, this.tall ? rx / big : 1); g.globalAlpha = A * al * 2.2; const d = big * s; g.drawImage(this.glow(c), -d, -d, d * 2, d * 2); g.restore(); } g.globalAlpha = A;
    for (const s of map.homes) { g.strokeStyle = rgba(SIDE[s.side].color, .3); g.lineWidth = 1; g.setLineDash([2, 5]); g.beginPath(); g.arc(s.x, s.y, 13, 0, TAU); g.stroke(); g.setLineDash([]); }
    for (const p of map.paths) { const dx = p.to[0] - p.from[0], dy = p.to[1] - p.from[1], L = Math.hypot(dx, dy); if (L < 4) continue; const probe = p.kind === 'probe', c = SIDE[p.side].color; g.strokeStyle = rgba(c, probe ? .4 : .9); g.lineWidth = probe ? 1.2 : 2.4; g.setLineDash(probe ? [3, 6] : [9, 6]); g.lineDashOffset = this.calm ? 0 : -this.time * 12; g.beginPath(); g.moveTo(...p.from); g.lineTo(...p.to); g.stroke(); g.setLineDash([]);
      if (!probe) for (let i = 1; i <= p.turns; i++) { const k = Math.min(1, i * p.step / L), x = p.from[0] + dx * k, y = p.from[1] + dy * k; g.fillStyle = '#080a14'; g.strokeStyle = c; g.lineWidth = 1.6; g.beginPath(); g.arc(x, y, 9, 0, TAU); g.fill(); g.stroke(); g.font = '700 12px Figtree, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(i, x, y + .5); } }
    for (const p of map.probes) { g.save(); g.translate(p.x, p.y); g.rotate(p.a); g.fillStyle = SIDE[p.side].color; g.strokeStyle = '#080a14'; g.lineWidth = 2; const s = p.busy ? 6.5 : 7.5 + (this.calm ? 0 : Math.sin(this.time * 4) * 1); g.beginPath(); g.moveTo(s * 1.35, 0); g.lineTo(-s, s * .8); g.lineTo(-s * .45, 0); g.lineTo(-s, -s * .8); g.closePath(); g.stroke(); g.fill(); g.restore(); }
    if (map.reach) for (const r of map.reach) { g.strokeStyle = rgba(SIDE[1].color, .55); g.lineWidth = 1.4; g.setLineDash([4, 5]); g.beginPath(); g.ellipse(r.x, r.y, r.rx, r.ry, 0, 0, TAU); g.stroke(); g.setLineDash([]); g.fillStyle = rgba(SIDE[1].color, .05); g.fill(); }
    if (map.want) { const [x, y] = map.want, r = 27 + (this.calm ? 0 : Math.sin(this.time * 3) * 2); g.strokeStyle = SIDE[1].color; g.lineWidth = 3; g.beginPath(); for (let i = 0; i < 4; i++) { const a = this.time * .3 + i * TAU / 4; g.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r); g.arc(x, y, r, a, a + .95); } g.stroke(); }
  }

  // ---- shots
  shot(a) {
    const { g } = this, { act } = a, me = this.spot[act.id]; if (!me) return; const [mx, my] = this.at(me.side, me.ring, this.aim[me.side]), from = { x: mx, y: my }, c = FAMILY[act.family].color, own = SIDE[act.side].color, k = clamp(a.age / a.flight), fade = a.age > a.flight ? clamp(1 - (a.age - a.flight) / .32) : 1, big = act.amount / 3.2, u = this.size[act.side] / 26;
    const line = (x1, y1, x2, y2, w, s, al = 1) => { g.globalAlpha = al; g.strokeStyle = s; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.globalAlpha = 1; }, orb = (x, y, d, s, al = 1) => { g.globalCompositeOperation = 'lighter'; g.globalAlpha = al; g.drawImage(this.glow(s), x - d, y - d, d * 2, d * 2); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; };
    if (act.job === 'beam') { let p = from; act.hits.forEach((h, i) => { const to = this.spot[h.to], e = out3(clamp(k * 1.6 - i * .5)), x = mix(p.x, to.x, e), y = mix(p.y, to.y, e), w = (3.5 + big * 1.3) * u * (i ? .6 : 1) * (1 + .15 * Math.sin(this.time * 60)) * fade; if (e > 0) { line(p.x, p.y, x, y, w * 2.6, own, .22 * fade); line(p.x, p.y, x, y, w, c, fade); line(p.x, p.y, x, y, w * .38, '#fff3d6', fade); orb(x, y, w * 3.2, c, fade); } p = to; }); }
    else if (act.job === 'grow' || act.job === 'cannon') { const to = this.spot[act.hits[0].to], gun = act.job === 'cannon', e = gun ? k * k * .5 + k * .5 : k, x = mix(from.x, to.x, e), y = mix(from.y, to.y, e), b = clamp(e - .34), tx = mix(from.x, to.x, b), ty = mix(from.y, to.y, b), z = (gun ? 7 + big * 1.1 : 5 + big * 1.2) * u; line(from.x, from.y, x, y, 2 * u, own, .4 * fade); if (k < 1) { const l = g.createLinearGradient(tx, ty, x, y); l.addColorStop(0, rgba(c, 0)); l.addColorStop(1, rgba(c, .85)); g.strokeStyle = l; g.lineWidth = z * 1.1; g.lineCap = 'round'; g.beginPath(); g.moveTo(tx, ty); g.lineTo(x, y); g.stroke(); orb(x, y, z * 2.6, c); g.fillStyle = gun ? '#ffffff' : '#ffe0a8'; g.beginPath(); g.arc(x, y, z * .75, 0, TAU); g.fill(); } }
    else if (act.job === 'pulse') { const far = Math.max(40, ...act.hits.map((h) => Math.hypot(this.spot[h.to].x - from.x, this.spot[h.to].y - from.y))), aim = this.aim[act.side]; for (let i = 0; i < 3; i++) { const q = far * clamp(k * 1.05 - i * .09) + (a.age > a.flight ? (a.age - a.flight) * 60 : 0); if (q < 4) continue; g.globalAlpha = fade * (1 - i * .3); g.strokeStyle = i ? c : '#ffd9cf'; g.lineWidth = (6 - i) * u; g.beginPath(); g.arc(from.x, from.y, q, aim - .95, aim + .95); g.stroke(); } g.globalAlpha = 1; }
    else if (act.family === 'gold') { orb(from.x, from.y, this.size[act.side] * 2 * (1 - k * .5), c, fade * .8); }
    else for (const id of act.on ?? []) { const to = this.spot[id]; if (!to) continue; if (id !== act.id) line(from.x, from.y, mix(from.x, to.x, out3(k)), mix(from.y, to.y, out3(k)), (3 + big * .5) * u, c, .7 * fade); const q = to.r * 1.5 + (a.age > a.flight ? (a.age - a.flight) * 50 * u : 0); if (k > .6) { g.globalAlpha = fade; g.strokeStyle = c; g.lineWidth = 3 * u; g.beginPath(); g.arc(to.x, to.y, q, 0, TAU); g.stroke(); g.globalAlpha = 1; orb(to.x, to.y, to.r * 2.2, c, .5 * fade); } }
  }
  fired(act) { (this.flash[act.id] ??= { fire: 0, hurt: 0 }).fire = 1; }
  landed({ act }) {
    const u = this.size[act.side] / 26, T = this.text;
    for (const h of act.hits) { const p = this.spot[h.to]; if (!p) continue; const own = SIDE[p.side].color;
      if (h.lost) { (this.flash[h.to] ??= { fire: 0, hurt: 0 }).hurt = clamp(.3 + h.lost * .03); this.burst(p, 5 + Math.min(18, h.lost), [own, '#ffd9a0', '#ff7a5a'], (50 + h.lost * 5) * u); this.say(p, `-${h.lost}`, '#ffffff', T * (1.05 + Math.min(h.lost, 40) * .028)); }
      if (h.blocked) { this.burst(p, 4 + Math.min(12, h.blocked), ['#8cc8ff', '#ffffff'], 70 * u); this.say(p, `stops ${h.blocked}`, '#8cc8ff', T * 1.05, h.lost ? 1 : 0); }
      if (h.dark) { this.burst(p, 40, ['#ffffff', own, '#ffb070'], 190 * u); this.bits.push({ ring: 1, x: p.x, y: p.y, life: .9, age: 0, r: p.r * 4.2, c: '#ffffff' }); this.shake = Math.max(this.shake, 8 * u); } else if (h.fell) this.bits.push({ ring: 1, x: p.x, y: p.y, life: .5, age: 0, r: p.r * 2.4, c: '#ffd9a0' }); }
    if (act.gained) this.say(this.spot[act.on[0]], `+${act.gained}`, '#7dffa6', T * 1.15); if (act.earned) this.say(this.spot[act.id], `+${act.earned}`, '#ffd566', T * 1.2);
  }
  burst(p, n, colors, v) { for (let i = 0; i < n && this.bits.length < 220; i++) { const a = Math.random() * TAU, q = v * (.35 + Math.random()); this.bits.push({ x: p.x + Math.cos(a) * p.r * .8, y: p.y + Math.sin(a) * p.r * .8, vx: Math.cos(a) * q, vy: Math.sin(a) * q, life: .3 + Math.random() * .45, age: 0, z: 1.2 + Math.random() * 1.6, c: colors[i % colors.length] }); } }
  say(p, text, color, size, row = 0) { if (!p) return; for (const q of this.words) if (q.id === p.id && q.age > .02) q.row++; this.words.push({ id: p.id, text, color, size, age: 0, row }); }
  sparks(dt) {
    const { g } = this, d = this.m.play?.moment ? dt * .3 : dt; for (const f of Object.values(this.flash)) { f.fire *= Math.exp(-dt * 3.2); f.hurt *= Math.exp(-dt * 7); }
    for (const b of this.bits) { b.age += d; const k = clamp(b.age / b.life); g.globalAlpha = 1 - k; if (b.ring) { g.strokeStyle = b.c; g.lineWidth = 5 * (1 - k) + 1; g.beginPath(); g.arc(b.x, b.y, b.r * out3(k), 0, TAU); g.stroke(); } else { b.x += b.vx * d; b.y += b.vy * d; b.vx *= 1 - 2.2 * d; b.vy *= 1 - 2.2 * d; g.fillStyle = b.c; g.fillRect(b.x - b.z, b.y - b.z, b.z * 2, b.z * 2); } } g.globalAlpha = 1; this.bits = this.bits.filter((b) => b.age < b.life);
  }
  speak(dt) { const { g } = this; for (const q of this.words) { q.age += dt; const p = this.spot[q.id], k = q.age / 1.05; if (!p) continue; g.globalAlpha = clamp((1 - k) * 3); this.label(q.text, p.x, p.y - p.r * 1.9 - q.row * q.size * 1.1 - out3(clamp(k)) * 12, q.size * (1 + .5 * clamp(1 - q.age * 7)), q.color, 800); } g.globalAlpha = 1; this.words = this.words.filter((q) => q.age < 1.05); }
  title(m) { // a big moment names the planet that did it and the one it happened to
    const n = (id) => byId[id].name, h = m.act.hits.find((x) => (m.kind === 'dark' ? x.dark : m.kind === 'saved' ? x.saved : x.lost)), p = this.spot[h.to], text = m.kind === 'dark' ? `${n(m.act.id)} puts out ${n(h.to)}` : m.kind === 'saved' ? `Shield saves ${n(h.to)}` : `${n(m.act.id)} hits ${n(h.to)} for ${h.lost}`, size = this.text * (m.kind === 'big' ? 1.6 : 2), up = p.y - p.r - size * 4 > this.m.area.top ? -1 : 1, { g } = this;
    g.globalAlpha = clamp(m.age / .1) * clamp((m.time - m.age) / .2); g.font = `700 ${size}px Figtree, system-ui, sans-serif`; const wide = g.measureText(text).width / 2 + 10; this.label(text, clamp(p.x, wide, this.w - wide), p.y + up * (p.r * 1.4 + size * (up < 0 ? 2.5 : 2.6)), size, m.kind === 'saved' ? '#8cc8ff' : SIDE[m.act.side].color, 700); g.globalAlpha = 1;
  }
}
export { JOBS };
