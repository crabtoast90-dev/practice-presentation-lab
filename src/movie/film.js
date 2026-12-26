// The screen: plays a list of items (shots, cards, sting, credits, slate) through one shader that gives the four tones their colour, picture shape and transitions. The tone is a layer: the clips are the same files for all four.
import { TONES, SHOTS } from './data.js';
import { W, H, card, sting, credits, FONTS, paper, under } from './cards.js';
import { drawLogo } from './logo.js';
import { balance, write } from './type.js';
const BASE = 'movie/', VS = `#version 300 es
in vec2 p; out vec2 v; void main(){ v = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }`;
const FS = `#version 300 es
precision highp float; in vec2 v; out vec4 o; uniform sampler2D A, B; uniform float mixv, gA, gB, time, aspect, hit, seed; uniform int tone, wipe; uniform vec2 shake;
float h(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
float L(vec3 c){ return dot(c, vec3(.299, .587, .114)); }
vec3 glow(sampler2D s, vec2 u, float r){ vec3 c = vec3(0); for (int i = 0; i < 12; i++) { float a = float(i) * 2.4, d = r * sqrt((float(i) + .5) / 12.); c += texture(s, u + vec2(cos(a), sin(a) * 1.78) * d).rgb; } return c / 12.; }
vec3 look(sampler2D s, vec2 u, float g){
  vec3 c = texture(s, u).rgb; if (g < .5) return c; float l;
  if (tone == 0) { c *= 1.18; l = L(c); c = mix(vec3(l), c, .5); c = mix(c * vec3(.74, .95, 1.1), c, smoothstep(.1, .75, l)); c = pow(max(c, 0.), vec3(1.12)); c = (c - .018) * 1.1; }
  else if (tone == 1) { c = pow(max(c, 0.), vec3(.74)) * 1.12; l = L(c); c = max(mix(vec3(l), c, 1.75), 0.); c = mix(c + vec3(.12, -.03, .16) * (1. - l), c * vec3(1.1, 1., .86) + vec3(.03, .015, 0.), smoothstep(.2, .75, l)); c += glow(s, u, .02) * vec3(.25, .12, .2); }
  else if (tone == 2) { c = pow(max(c, 0.), vec3(.78)); l = L(c); c = mix(vec3(l), c, .92); vec3 b = pow(max(glow(s, u, .035), 0.), vec3(.8)); c = 1. - (1. - c) * (1. - b * vec3(.52, .38, .22)); c = c * vec3(1.16, .99, .78) + vec3(.075, .04, .015); c += vec3(1., .52, .18) * .34 * smoothstep(.75, 0., distance(u, vec2(.02 + .16 * sin(time * .5), .95 - .2 * sin(time * .33)))); }
  else { float d = .0045; c = vec3(texture(s, u + vec2(d, .0015)).r, c.g, texture(s, u - vec2(d, .001)).b); c = pow(max(c, 0.), vec3(.72)) * 1.25; l = L(c); c = max(mix(vec3(l), c, 1.25), 0.); c = c * vec3(1.16, 1.02, .66) + vec3(.09, .055, .02); c = floor(c * 14. + h(u * 400. + time) * .9) / 14.; }
  return c; }
void main(){
  vec2 u = v; if (tone == 3) u += shake; u = (u - .5) * (1. - hit * .06) + .5; vec3 a = look(A, u, gA), c = a;
  if (mixv < 1.) { vec3 b = look(B, u, gB); float m = mixv; vec2 q = (v - .5) * vec2(1.78, 1.);
    if (tone == 0) c = m < .5 ? b * (1. - m * 2.) : a * (m * 2. - 1.);
    else if (tone == 1) { float e; if (wipe == 0) { float an = atan(q.y, q.x) + m * 1.2, r = length(q) * (1. + .38 * cos(an * 5.)); e = m * 1.7 - r; } else if (wipe == 1) e = m * 1.15 - length(q) ; else e = m * 2.9 - 1.45 - (q.x * .8 + q.y * .6); c = e > .03 ? a : e > 0. ? vec3(1., .91, .72) : b; }
    else c = mix(b, a, smoothstep(0., 1., m)); }
  vec2 q = v - .5; float g = h(v * vec2(1280., 720.) + fract(time * 7.13) * 91.) - .5;
  if (tone == 0) { c *= 1. - 1.15 * dot(q, q); c += g * .075; }
  if (tone == 1) { c += g * .03; c *= 1. - .3 * dot(q, q); }
  if (tone == 2) { c *= 1. - .55 * dot(q, q); c += g * .035; }
  if (tone == 3) { float k = floor(time * 12.); c += g * .2; float x = h(vec2(k, 3.)), x2 = h(vec2(floor(time * 3.), 9.)); c += .45 * smoothstep(.0016, 0., abs(v.x - x)) * step(.45, h(vec2(k, 7.))) * n(vec2(v.y * 22., k)); c -= .5 * smoothstep(.0011, 0., abs(v.x - x2 - .004 * sin(v.y * 9.))) ; float dust = n(v * vec2(86., 52.) + k * 17.); c = mix(c, vec3(.03), smoothstep(.975, .985, dust)); c = mix(c, vec3(1., .95, .8), smoothstep(.982, .99, n(v * vec2(70., 44.) - k * 11.))); c *= .93 + .14 * h(vec2(k, 1.)); float ed = n(v * 9. + k * 3.); c = mix(c, vec3(1., .5, .1), .5 * smoothstep(.35, .5, abs(q.x) * .72 + .1 * ed) * step(.82, h(vec2(floor(time * 2.), 5.)))); }
  c += hit * (tone == 0 ? vec3(.28, .34, .38) : tone == 1 ? vec3(.5, .3, .35) : tone == 2 ? vec3(.5, .35, .18) : vec3(.9, .75, .5));
  vec2 b = v; float asp = 1280. / 720.; float inb = aspect > asp ? step(abs(q.y), .5 * asp / aspect) : step(abs(q.x), .5 * aspect / asp); c *= inb; o = vec4(clamp(c, 0., 1.), 1.); }`;
const ID = { grim: 0, camp: 1, heartfelt: 2, nasty: 3 };

export class Film {
  constructor(canvas) {
    this.c = canvas; const gl = this.gl = canvas.getContext('webgl2', { alpha: false, preserveDrawingBuffer: true, antialias: false }); this.videos = {}; this.images = {}; this.uploads = 0;
    if (!gl) { this.flat = canvas.getContext('2d'); } else this.setup();
    canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); this.lost = true; }); canvas.addEventListener('webglcontextrestored', () => { this.lost = false; this.setup(); });
    this.pads = [0, 1].map(() => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; }); this.items = []; this.t = 0; this.playing = false; this.m = null;
  }
  setup() {
    const gl = this.gl, sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(x)); return x; };
    const p = this.p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(p); gl.useProgram(p); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const l = gl.getAttribLocation(p, 'p'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
    this.u = {}; for (const k of ['A', 'B', 'mixv', 'gA', 'gB', 'time', 'aspect', 'hit', 'tone', 'wipe', 'shake', 'seed']) this.u[k] = gl.getUniformLocation(p, k); gl.uniform1i(this.u.A, 0); gl.uniform1i(this.u.B, 1); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    this.tex = [0, 1].map((i) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255])); return t; });
  }
  image(url) { return this.images[url] ??= new Promise((ok) => { const i = new Image(); i.decoding = 'async'; i.onload = () => { i.done = true; ok(i); }; i.onerror = () => ok(null); i.src = BASE + url; this.images['#' + url] = i; }); }
  got(url) { const i = this.images['#' + url]; if (!i) this.image(url); return i?.done ? i : null; }
  // Fetch whole clips (no streaming): once ready, nothing can stall in the middle of a trailer
  fetchClips(ids) { return Promise.all(ids.map((id) => this.videos[id]?.ready ?? this.fetchClip(id))); }
  fetchClip(id) {
    const v = document.createElement('video'); v.muted = true; v.playsInline = true; v.preload = 'auto'; v.setAttribute('playsinline', ''); v.setAttribute('muted', ''); const o = this.videos[id] = { v, id, ok: false }; this.image(`clips/${id}.jpg`);
    o.ready = (async () => { for (let k = 0; k < 3; k++) { try { const r = await fetch(`${BASE}clips/${id}.mp4`); if (!r.ok) throw new Error(r.status); const b = await r.blob(); v.src = URL.createObjectURL(b); await new Promise((ok, no) => { v.addEventListener('loadeddata', ok, { once: true }); v.addEventListener('error', no, { once: true }); v.load(); setTimeout(ok, 6000); }); o.ok = true; return true; } catch { await new Promise((r) => setTimeout(r, 800 * (k + 1))); } } return false; })(); return o.ready;
  }
  drop(keep) { for (const [id, o] of Object.entries(this.videos)) if (!keep.includes(id)) { o.v.pause(); if (o.v.src) URL.revokeObjectURL(o.v.src); o.v.removeAttribute('src'); o.v.load(); delete this.videos[id]; } }
  clipsReady(ids) { return ids.every((id) => this.videos[id]?.ok); }
  tone() { return TONES[this.m?.tone ?? 'grim']; }
  place(it, t) {   // where in the clip we are at trailer time t
    const T = this.tone(), [, , long, quick] = SHOTS[it.id], rate = T.rate, need = (it.d + T.cross) * rate, at = Math.max(.32 * rate, Math.min(it.quick ? quick : long, 5.05 - need)); return Math.max(0, at + (t - it.t) * rate);
  }
  show(items, m, { t = 0, loop = false } = {}) { this.items = items; this.m = m; this.loop = loop; this.end = items.length ? items.at(-1).t + items.at(-1).d : 0; this.t = t; for (const o of Object.values(this.videos)) { o.v.pause(); o.live = false; } for (const it of items) if (it.k === 'shot') { const o = this.videos[it.id]; if (o?.ok) try { o.v.currentTime = this.place(it, Math.max(t, it.t - .32)); } catch { /* not seekable yet */ } } }
  runVideos(t, go) {
    for (const it of this.items) { if (it.k !== 'shot') continue; const o = this.videos[it.id]; if (!o?.ok) continue; const on = t > it.t - .32 && t < it.t + it.d + this.tone().cross + .05;
      if (on && go) { if (!o.live) { o.live = true; const want = this.place(it, t); if (Math.abs(o.v.currentTime - want) > .12) o.v.currentTime = want; o.v.playbackRate = this.tone().rate; o.v.play().catch(() => {}); } }
      else if (o.live && !this.items.some((x) => x !== it && x.id === it.id)) { o.live = false; o.v.pause(); } }
  }
  put(slot, it, t) {   // the picture of one item into a texture; returns 1 if the tone's colour goes on it
    let src, grade = 0; const g = this.pads[slot].getContext('2d'), u = t - it.t;
    if (it.k === 'shot') { const o = this.videos[it.id]; src = o?.ok && o.v.readyState >= 2 && !it.still ? o.v : this.got(`clips/${it.id}.jpg`); grade = 1; }
    if (!src) { g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.shadowBlur = 0; g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, W, H); g.save(); const art = { star: this.m.topic && this.m.genre ? this.got(`stars/${this.m.face}${this.m.topic}${this.m.genre}.webp`) : null };
      if (it.k === 'sting') sting(g, this.m, u, it.d); else if (it.k === 'credits') credits(g, this.m, u, it.d, art); else if (it.k === 'card') { art.shot = this.got(`clips/${under(this.m, it.id)}.jpg`); card(g, this.m, it.id, u, it.d, art); } else if (it.k === 'slate') { slate(g, this, it, u); } else if (it.k === 'face') face(g, this, u); else { g.fillStyle = '#0b0a0c'; g.fillRect(0, 0, W, H); } g.restore(); src = this.pads[slot]; grade = 0; }
    if (this.flat) return src; const gl = this.gl; gl.activeTexture(gl.TEXTURE0 + slot); gl.bindTexture(gl.TEXTURE_2D, this.tex[slot]); try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); } catch { /* a frame that is not ready keeps the last picture */ } this.uploads++; return grade;
  }
  draw(t = this.t) {
    if (!this.m || !this.items.length || this.lost) return; const T = this.tone(); let i = this.items.findIndex((x) => t < x.t + x.d); if (i < 0) i = this.items.length - 1; const it = this.items[i], pre = this.items[i - 1], u = t - it.t, body = (x) => x && (x.k === 'shot' || x.k === 'card'), cross = body(it) && body(pre) ? Math.min(T.cross, it.d * .4) : 0, mix = cross ? Math.min(1, u / cross) : 1;
    if (this.flat) { const s = this.put(0, it, t); this.flat.drawImage(s, 0, 0, this.c.width, this.c.height); return; }
    const gl = this.gl, U = this.u, gA = this.put(0, it, t), gB = mix < 1 ? this.put(1, pre, t) : 0, plain = !body(it); let hit = 0; if (this.hitAt !== undefined && t >= this.hitAt) hit = Math.exp(-(t - this.hitAt) * 5.5) * .9; const nas = this.m.tone === 'nasty' && body(it); if (nas && u < .07 && i > 0) hit = Math.max(hit, .55);
    gl.viewport(0, 0, this.c.width, this.c.height); gl.useProgram(this.p); gl.uniform1f(U.mixv, mix); gl.uniform1f(U.gA, gA); gl.uniform1f(U.gB, gB); gl.uniform1f(U.time, t % 97); gl.uniform1f(U.aspect, plain ? 16 / 9 : T.aspect); gl.uniform1f(U.hit, hit); gl.uniform1i(U.tone, plain ? 4 : ID[this.m.tone ?? 'grim']); gl.uniform1i(U.wipe, i % 3); const k = Math.floor(t * 12); gl.uniform2f(U.shake, nas ? Math.sin(k * 7.1) * .0016 : 0, nas ? Math.sin(k * 3.7) * .0026 : 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  // One picture with this tone's colour on it, for thumbnails and the poster
  still(img, tone, w, h, aspect) {
    const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); if (!img) return c; if (this.flat || this.lost) { g.drawImage(img, 0, 0, w, h); return c; }
    const gl = this.gl, U = this.u; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.tex[0]); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.viewport(0, 0, this.c.width, this.c.height); gl.uniform1f(U.mixv, 1); gl.uniform1f(U.gA, 1); gl.uniform1f(U.time, 3.3); gl.uniform1f(U.aspect, aspect ?? 16 / 9); gl.uniform1f(U.hit, 0); gl.uniform1i(U.tone, ID[tone]); gl.uniform2f(U.shake, 0, 0); gl.drawArrays(gl.TRIANGLES, 0, 3); g.drawImage(this.c, 0, 0, w, h); this.draw(); return c;
  }
}
// The clapperboard of the production step
function slate(g, film, it, u) {
  const m = film.m, im = film.got(`clips/${m.topic}${m.genre}${it.shot}.jpg`); g.fillStyle = '#0d2b29'; g.fillRect(0, 0, W, H); if (im) { g.globalAlpha = .38; const z = 1.06 + u * .004; g.drawImage(im, W / 2 - W * z / 2, H / 2 - H * z / 2, W * z, H * z); g.globalAlpha = 1; }
  g.save(); g.translate(W / 2, H / 2 + 34); g.rotate(-.035); const x = -390, w = 780; g.fillStyle = '#16181b'; g.fillRect(x, -170, w, 420); const clap = it.clap ? Math.max(0, 1 - u / .13) : .42 + Math.sin(u * 1.4) * .03; const bar = (r) => { g.save(); g.translate(x, -182); g.rotate(-r); g.fillStyle = '#f7e8cb'; g.fillRect(0, -56, w, 54); g.fillStyle = '#16181b'; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(i * 104 + 6, -2); g.lineTo(i * 104 + 58, -2); g.lineTo(i * 104 + 96, -56); g.lineTo(i * 104 + 44, -56); g.fill(); } g.restore(); }; bar(clap * .62); g.fillStyle = '#f7e8cb'; g.fillRect(x, -184, w, 14);
  const lab = { family: 'Hanken Grotesk', weight: 800, upper: true, track: .08 }, hand = { family: 'Londrina Solid', weight: 400, lead: 1 }, row = (name, text, y, bx, bw, big = 62) => { g.fillStyle = '#7fb8b0'; write(g, balance(g, name, lab, bw, 24, 17), bx + 60, y - 42); g.fillStyle = '#f7e8cb'; const b = balance(g, text, hand, bw - 20, 74, big, 12, 2); write(g, b, bx + Math.max(b.w / 2 + 8, 0), y + 10); };
  row('Movie', m.title || 'Untitled', -78, x + 24, w - 60, 72); g.fillStyle = '#3a4146'; g.fillRect(x + 20, -14, w - 40, 3); row('Studio', m.studio, 46, x + 24, w - 60, 54); g.fillRect(x + 20, 104, w - 40, 3); g.fillStyle = '#3a4146'; g.fillRect(x + 20, 104, w - 40, 3); row('Star', m.star, 164, x + 24, 460, 48); row('Roll', String(it.roll), 164, x + 540, 200, 62); g.restore();
}
// The star, introduced
function face(g, film, u) {
  const m = film.m, L = m.logo, im = film.got(`stars/${m.face}.jpg`); g.fillStyle = L.ink; g.fillRect(0, 0, W, H); g.save(); g.translate(860, 380); g.globalAlpha = .16; g.fillStyle = L.paper; for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2 + u * .06; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * 1200, Math.sin(a) * 1200); g.lineTo(Math.cos(a + .22) * 1200, Math.sin(a + .22) * 1200); g.fill(); } g.restore();
  if (im) { const s = 1 + Math.min(u, 12) * .004, h = 660 * s, w = im.width / im.height * h; g.save(); g.translate(870, 372); g.rotate(.03); g.fillStyle = L.paper; g.fillRect(-w / 2 - 14, -h / 2 - 14, w + 28, h + 28); g.drawImage(im, -w / 2, -h / 2, w, h); g.restore(); }
  const f = { family: 'Londrina Solid', weight: 900, upper: true, lead: .92 }; g.fillStyle = L.paper; write(g, balance(g, `${m.studio} introduces`, { family: 'Londrina Solid', weight: 400, lead: 1 }, 460, 90, 36, 12, 2), 318, 178); write(g, balance(g, m.star || '?', f, 500, 330, 150, 16, 4), 318, 390, (i) => { const x = Math.min(1, Math.max(0, (u - i * .025) / .25)); if (x <= 0) return false; g.translate(0, (1 - x) * 30); });
}
export { FONTS, paper, drawLogo };
