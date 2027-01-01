// The journey between the places of a reveal (Brian, 2026-12-31: today's version "having the transition between the locations that we have with the descent, where it zooms out from the planet and then zooms back in on a new location"; 2027-01-01: "Put it in the game"). Tried out on reveal-look.html (?seq=trip).
// reveal.js runs everything as before: music, sounds, held breath, flash and the moment of every landing. Only round each change of film does a canvas over the page's films show the one that goes shrink into the planet and the next one open out of it. ?journey=off: films melt into each other as they did.
import { Vector3 } from 'three';

// Seconds, counted from the change of film on the music's bar: the camera leaves `before`, the next film fills the screen `after`; how long a film takes to close and to open; melt: page and canvas over each other, the same picture in both; words: how long before the change the words go.
export const JOURNEY = { on: new URLSearchParams(globalThis.location?.search ?? '').get('journey') !== 'off', before: 1.3, after: 2.1, closes: 1.4, opens: 1.8, melt: .35, words: .3 };
const BAR = 2.4, RAD = Math.PI / 180, V = new Vector3(), lerp = (a, b, k) => a + (b - a) * k, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ss = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const SPOTS = [[0, 14], [74, -12], [205, 10]], A0 = -24 + 7.2 * 1.1; // where on the planet the places lie, in degrees from the first

const VERT = '#version 300 es\nin vec2 p; out vec2 v; void main(){ v=p*.5+.5; gl_Position=vec4(p,0.,1.); }', FRAG = `#version 300 es
precision highp float; in vec2 v; out vec4 o; uniform sampler2D uA,uU,uN; uniform vec2 uRes,uCe; uniform float uAr,uR,uSc,uFade,uT;
float sat(float x){ return clamp(x,0.,1.); } vec2 sq(vec2 p){ return (p-.5)*uRes/min(uRes.x,uRes.y); }
// The film as the page lays it out: over the whole screen, or in the upper two thirds of an upright phone, melting into its own dim reflection.
vec3 film(vec2 p){ float tall=step(uRes.x,uRes.y), yb=.34*tall, y=(p.y-yb)/(1.-yb), ra=uRes.x/(uRes.y*(1.-yb)); vec2 q=vec2(p.x-.5,y-.5); if(ra>uAr) q.y*=uAr/ra; else q.x*=ra/uAr;
  vec3 c=texture(uA,1.-abs(1.-abs(vec2(q.x+.5,.5-q.y)))).rgb; if(tall<.5) return c; return mix(texture(uU,vec2(.5+(p.x-.5)*uRes.x/(uRes.y*1.03),1.-(.5-p.y)/.58)).rgb*.3,c,sat(y/.3)); }
void main(){ float soft=min(.62,uR*.95), cl=(texture(uN,sq(v)*.35+uT*.004).r-.5)*min(.3,uR*.45), a=uR>8.?1.:1.-smoothstep(uR-soft,uR,length(sq(v)-sq(uCe))+cl); a*=uFade; o=vec4(film((v-uCe)/uSc+uCe)*a,a); }`;

// Draws one film into a soft round patch, or over the whole screen. One pass over the screen.
class Patch {
  constructor(c) {
    this.c = c; const gl = this.gl = c.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, powerPreference: 'high-performance' }); if (!gl) return; this.films = new Map(); this.small = new Map();
    const p = this.p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); gl.attachShader(p, h); } gl.bindAttribLocation(p, 0, 'p'); gl.linkProgram(p); // asked about only at the first drawing, seconds later
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    // a small cloud picture that repeats without a seam, for the patch's edge
    const S = 128, f = new Float32Array(S * S), d = new Uint8Array(S * S); let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let g = 4, k = 0, amp = 1; k < 4; k++, g *= 2, amp *= .55) { const n = Array.from({ length: g * g }, rnd); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const X = x * g / S, Y = y * g / S, i = X | 0, j = Y | 0, u = ss(0, 1, X - i), w = ss(0, 1, Y - j); f[y * S + x] += amp * lerp(lerp(n[j * g + i], n[j * g + (i + 1) % g], u), lerp(n[((j + 1) % g) * g + i], n[((j + 1) % g) * g + (i + 1) % g], u), w); } } let lo = 9, hi = -9; for (const q of f) { lo = Math.min(lo, q); hi = Math.max(hi, q); } f.forEach((q, i) => { d[i] = 255 * (q - lo) / (hi - lo); });
    this.n = this.tex(gl.REPEAT); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, S, S, 0, gl.RED, gl.UNSIGNED_BYTE, d);
  }
  get works() { return !!this.gl && !this.gl.isContextLost(); }
  tex(wrap) { const gl = this.gl, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, wrap ?? gl.CLAMP_TO_EDGE); return t; }
  put(src) { const gl = this.gl; gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, src); }
  // A film's newest picture; its still if the film is not there.
  film(c) { let o = this.films.get(c); if (!o) this.films.set(c, o = { t: this.tex(), at: -1, ar: 1.78 }); const v = c.v, src = v.readyState >= 2 && v.videoWidth ? v : c.pic.complete && c.pic.naturalWidth ? c.pic : null, now = src === v ? v.currentTime : -.5; if (src && now !== o.at) { this.gl.bindTexture(this.gl.TEXTURE_2D, o.t); this.put(src); o.at = now; o.ar = (src.videoWidth || src.naturalWidth) / (src.videoHeight || src.naturalHeight); } return o; }
  // The same still so small that it is a soft wash of its colours (#under on the page).
  wash(c) { let t = this.small.get(c); if (t) return t; const im = c.pic, k = document.createElement('canvas'), x = k.getContext('2d'), there = im.complete && im.naturalWidth; k.width = 14; k.height = 9; x.imageSmoothingQuality = 'high'; if (there) x.drawImage(im, 0, 0, 14, 9); t = this.tex(); this.put(k); if (there) this.small.set(c, t); return t; }
  draw(c, { at = [.5, .5], r = 9, scale = 1, fade = 1, t = 0 }) {
    const gl = this.gl; if (!this.works) return; const big = Math.min(devicePixelRatio, 1.5, Math.sqrt(2.1e6 / (innerWidth * innerHeight))), w = Math.round(innerWidth * big), h = Math.round(innerHeight * big); if (this.c.width !== w || this.c.height !== h) { this.c.width = w; this.c.height = h; }
    this.u ??= Object.fromEntries(['uA', 'uU', 'uN', 'uRes', 'uCe', 'uAr', 'uR', 'uSc', 'uFade', 'uT'].map((k) => [k, gl.getUniformLocation(this.p, k)])); const A = this.film(c), U = this.wash(c), u = this.u; gl.viewport(0, 0, w, h); gl.useProgram(this.p); [[u.uA, A.t], [u.uU, U], [u.uN, this.n]].forEach(([l, x], i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, x); gl.uniform1i(l, i); }); gl.activeTexture(gl.TEXTURE0);
    gl.uniform2f(u.uRes, w, h); gl.uniform2f(u.uCe, ...at); gl.uniform1f(u.uAr, A.ar); gl.uniform1f(u.uR, r); gl.uniform1f(u.uSc, scale); gl.uniform1f(u.uFade, fade); gl.uniform1f(u.uT, t); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  drop() { if (!this.gl) return; for (const o of this.films.values()) this.gl.deleteTexture(o.t); for (const t of this.small.values()) this.gl.deleteTexture(t); this.films.clear(); this.small.clear(); }
}
let patch = null;

// For one reveal. null: a common world, less movement asked for, switched off or no canvas to be had; then the films melt into each other.
export function journey({ R, stage, still, test, $ }) {
  const { P, clips: c } = R, fx = $('#fx'), F = $('#film'); if (!JOURNEY.on || still) return null; patch ??= new Patch(fx); /* made for every world, so that it tells nothing */ if (P.quick || !patch.works) return null;
  const { before, after, closes, opens, melt, words } = JOURNEY, cuts = P.cuts.slice(1), tall = innerWidth < innerHeight, cover = .5 * Math.hypot(innerWidth, innerHeight) / Math.min(innerWidth, innerHeight) + .75; let on = false, away = false, slowed = false, leg = 0;
  const seen = (i) => { const [a, l] = SPOTS[i], x = (A0 + a) * RAD, y = l * RAD; V.set(Math.sin(x) * Math.cos(y), Math.sin(y), Math.cos(x) * Math.cos(y)); stage.camera.updateMatrixWorld(); V.project(stage.camera); return [V.x * .5 + .5, V.y * .5 + .5]; };
  // k: 0 the place is a soft patch on the planet, 1 we are in it.
  const view = (i, k, fade = 1) => { const [x, y] = seen(i), w = Math.min(1, k * 1.15) ** 2; patch.draw(c[i], { at: [lerp(x, .5, w), lerp(y, .5, w)], r: k >= 1 ? 9 : lerp(0, cover, k), scale: lerp(1.14, 1, ss(0, 1, k)), fade: ss(0, .22, k) * fade, t: R.t }); };
  const self = { get away() { return away; }, get on() { return on; }, stop() { on = away = false; fx.hidden = true; patch.drop(); },
    // Where camera and sun stand on the way; on the second way the planet turns through its night, and the place lies in the first light of the morning.
    cam(t, near) {
      if (!away) return null; const L = cuts[leg] - before, T = cuts[leg] + after, a = SPOTS[leg], b = SPOTS[leg + 1], low = near * .56, top = near * (leg ? (tall ? 1.4 : 1.6) : tall ? 1.16 : 1.06), k = ss(L + .2, T - .5, t), up = ss(L - .2, L + 2, t) * (1 - ss(T - 2.2, T + .4, t)); let sunA = 40, el = 12, exp = 1;
      if (leg) { const night = ss(L, L + 2.2, t), day = ss(T - 2.5, T - .6, t); sunA = lerp(lerp(40, 172, night), 58, day); el = lerp(lerp(12, -2 - lerp(a[1], b[1], k), night), 12, day); exp = 1 - .15 * night * (1 - day); }
      return { dist: lerp(low, top, up), az: A0 + lerp(a[0], b[0], k), lat: lerp(a[1], b[1], k) + 5, sunA, el, exp };
    },
    step(t) {
      // A film keeps moving until it is out of sight. The first one is slowed only now, when a common world would be over and it is no secret any more that this is not one.
      if (!slowed && t >= 3 * BAR) { slowed = true; const v = c[0].v, left = cuts[0] - before + closes * .7 - t; if (!test && !c[0].failed && v.duration) v.playbackRate = clamp((v.duration - .05 - v.currentTime) / left, .6, v.playbackRate); }
      const j = cuts.findIndex((s) => t < s + after + melt), L = cuts[j] - before, T = cuts[j] + after; if (j < 0 || t < L - melt) { if (on) self.stop(); return; } leg = j;
      if (!on) { on = true; fx.hidden = false; } away = t >= L && t < T; F.classList.toggle('own', away); // again at every step: the change of film in between sets the classes anew
      if (t >= cuts[j] - words && t < cuts[j]) $('#stamp').className = '';
      if (t < L) view(j, 1, ss(L - melt, L, t)); else if (t >= T) view(j + 1, 1, 1 - ss(T, T + melt, t)); else if (t < T - opens) view(j, 1 - ss(L, L + closes, t)); else view(j + 1, ss(T - opens, T, t));
    } };
  return self;
}
