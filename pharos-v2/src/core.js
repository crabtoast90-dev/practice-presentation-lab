// Geometry builder: everything on campus is written through this into a few merged buffers.
import * as THREE from 'three';

export function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export const lerp = (a, b, t) => a + (b - a) * t, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const hash = (x, y) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
export function noise2(x, y) { const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g); return lerp(lerp(hash(i, j), hash(i + 1, j), u), lerp(hash(i, j + 1), hash(i + 1, j + 1), u), v) * 2 - 1; }
export const fbm = (x, y, o = 4) => { let s = 0, a = .5; for (let i = 0; i < o; i++) { s += a * noise2(x, y); x = x * 2.03 + 17; y = y * 2.03 + 31; a *= .5; } return s; };

// texture-array layers
export const L = { ashlar: 0, rubble: 1, dressed: 2, slate: 3, flag: 4, cobble: 5, plank: 6, plaster: 7, metal: 8, bark: 9, grass: 10, rock: 11, gravel: 12, hedge: 13, glass: 14, noise: 15, carved: 16 };
export const TILE = [4, 4, 2.5, 3.52, 4, 2.4, 2, 3, 1.2, 1.5, 4, 9, 3, 1.6, 1.2, 1, 1.6, .5];
// default tints per material
const T = {
  ashlar: [1, 1, 1], ashlarPale: [1.1, 1.08, 1.03], ashlarDark: [.78, .78, .8], rubble: [1, 1, 1], rubbleDark: [.75, .75, .78], dressed: [1.0, .98, .94], dressedDark: [.72, .71, .71],
  slate: [1, 1, 1], slateRed: [1.45, .86, .72], slateViolet: [.8, .74, .98], slateBlue: [.8, .95, 1.12], flag: [1, 1, 1], flagDark: [.68, .68, .7], cobble: [1, 1, 1], plank: [1, 1, 1], timber: [.52, .45, .4], timberRed: [.8, .38, .28],
  plaster: [1, 1, 1], iron: [.3, .31, .34], bronze: [1.05, .74, .38], verdigris: [.5, .78, .68], gold: [1.9, 1.32, .5], bark: [1, 1, 1], grass: [1, 1, 1], gravel: [1, 1, 1], hedge: [1, 1, 1], glass: [1, 1, 1], rock: [1, 1, 1], soil: [.55, .45, .38],
};
const LAYER = { ashlarPale: 0, ashlarDark: 0, rubbleDark: 1, dressedDark: 2, slateRed: 3, slateViolet: 3, slateBlue: 3, flagDark: 4, timber: 6, timberRed: 6, iron: 8, bronze: 8, verdigris: 8, gold: 8, soil: 12, carvedDark: 16 };

class Cell {
  constructor() { this.n = 0; this.ni = 0; this.cap = 1024; this.icap = 2048; this.p = new Float32Array(3072); this.nr = new Int8Array(4096); this.uv = new Float32Array(2048); this.c = new Uint8Array(4096); this.f = new Uint8Array(4096); this.i = new Uint32Array(2048); }
  need(v, i) {
    if (this.n + v > this.cap) { while (this.n + v > this.cap) this.cap *= 2; const g = (A, k) => { const B = new A.constructor(this.cap * k); B.set(A); return B; }; this.p = g(this.p, 3); this.nr = g(this.nr, 4); this.uv = g(this.uv, 2); this.c = g(this.c, 4); this.f = g(this.f, 4); }
    if (this.ni + i > this.icap) { while (this.ni + i > this.icap) this.icap *= 2; const B = new Uint32Array(this.icap); B.set(this.i); this.i = B; }
  }
}
export class Builder {
  constructor(cs = 56) { this.cs = cs; this.cells = new Map(); this.stack = []; this.m = [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0]; this.det = 1; this.rand = rng(7); this.detail = false; this.lights = []; this.flames = []; this.nocol = false; this.glow = 0; this.wind = 0; this.metal = 0; this.nocast = false; this.use('ashlar'); }
  // ---- transform stack: columns X,Y,Z then T
  push(x = 0, y = 0, z = 0, ry = 0, s = 1, mirror = false) {
    this.stack.push([this.m, this.det]); const c = Math.cos(ry) * s, k = Math.sin(ry) * s, q = mirror ? -1 : 1;
    const M = this.m, X = [c * q, 0, -k * q], Y = [0, s, 0], Z = [k, 0, c], d = v => [M[0] * v[0] + M[3] * v[1] + M[6] * v[2], M[1] * v[0] + M[4] * v[1] + M[7] * v[2], M[2] * v[0] + M[5] * v[1] + M[8] * v[2]];
    const a = d(X), b = d(Y), e = d(Z), t = d([x, y, z]); this.m = [...a, ...b, ...e, t[0] + M[9], t[1] + M[10], t[2] + M[11]]; if (mirror) this.det *= -1; return this;
  }
  tilt(axis, ang) { // rotate about local x or z
    this.stack.push([this.m, this.det]); const M = this.m, c = Math.cos(ang), s = Math.sin(ang), X = M.slice(0, 3), Y = M.slice(3, 6), Z = M.slice(6, 9), mix = (A, B, p, q) => A.map((v, i) => v * p + B[i] * q);
    const N = axis === 'x' ? [...X, ...mix(Y, Z, c, s), ...mix(Z, Y, c, -s)] : [...mix(X, Y, c, s), ...mix(Y, X, c, -s), ...Z]; this.m = [...N, M[9], M[10], M[11]]; return this;
  }
  pop() { [this.m, this.det] = this.stack.pop(); return this; }
  at(x, y, z, ry, fn, s = 1, mirror = false) { this.push(x, y, z, ry, s, mirror); fn(this); this.pop(); return this; }
  world(x, y, z) { const M = this.m; return [M[0] * x + M[3] * y + M[6] * z + M[9], M[1] * x + M[4] * y + M[7] * z + M[10], M[2] * x + M[5] * y + M[8] * z + M[11]]; }
  use(name, tint, k = 1) { const t = T[name] || [1, 1, 1]; this.layer = LAYER[name] ?? L[name]; this.metal = ['iron', 'bronze', 'gold', 'verdigris'].includes(name) ? 1 : name === 'glass' ? 1 + (this.pane = ((this.pane || 0) * 73 + 41) % 251) : 0; const c = tint || [1, 1, 1]; this.tint = [t[0] * c[0] * k, t[1] * c[1] * k, t[2] * c[2] * k]; this.sc = 1 / TILE[this.layer]; this.kind = 's'; return this; }
  save() { return { layer: this.layer, metal: this.metal, tint: this.tint, sc: this.sc, kind: this.kind, glow: this.glow }; }
  load(s) { Object.assign(this, s); return this; }
  atlas(rect, tint = [1, 1, 1]) { this.kind = 'c'; this.rect = rect; this.tint = tint; this.layer = 0; this.metal = 0; return this; }
  // ---- raw mesh. p,n flat arrays, uv in metres (or 0..1 for atlas)
  mesh(p, n, uv, idx, col) {
    const M = this.m, w0 = this.world(p[0], p[1], p[2]); const K = this.kind === 's' ? (this.layer === 14 || this.metal ? 'h' : 's') : this.glow > 0 ? 'w' : 'c', cs = this.lod ? 14 : K === 'h' || K === 'w' ? this.cs * 1.5 : this.cs; const key = K + (this.lod || '') + (this.detail ? 'd' : 'n') + (this.nocol ? 'x' : 'c') + (cs > 1e8 ? 0 : Math.floor(w0[0] / cs) + ',' + Math.floor(w0[2] / cs));
    let c = this.cells.get(key); if (!c) { c = new Cell(); c.kind = K; c.detail = this.detail; c.lod = this.lod || 0; c.nocol = this.nocol; this.cells.set(key, c); }
    const nv = p.length / 3; c.need(nv, idx.length); const base = c.n, sc = this.kind === 'c' ? 1 : this.sc, R = this.rect; const nl = Math.hypot(M[0], M[1], M[2]) || 1;
    const tr = this.tint, q = v => Math.max(0, Math.min(255, v * 127.5));
    for (let i = 0; i < nv; i++) {
      const x = p[3 * i], y = p[3 * i + 1], z = p[3 * i + 2], v = base + i, a = n[3 * i], b = n[3 * i + 1], d = n[3 * i + 2];
      c.p[3 * v] = M[0] * x + M[3] * y + M[6] * z + M[9]; c.p[3 * v + 1] = M[1] * x + M[4] * y + M[7] * z + M[10]; c.p[3 * v + 2] = M[2] * x + M[5] * y + M[8] * z + M[11];
      c.nr[4 * v] = 127 * (M[0] * a + M[3] * b + M[6] * d) / nl; c.nr[4 * v + 1] = 127 * (M[1] * a + M[4] * b + M[7] * d) / nl; c.nr[4 * v + 2] = 127 * (M[2] * a + M[5] * b + M[8] * d) / nl;
      let U = uv[2 * i], V = uv[2 * i + 1]; if (this.kind === 'c') { U = R[0] + U * R[2]; V = R[1] + V * R[3]; }
      c.uv[2 * v] = U * sc; c.uv[2 * v + 1] = V * sc;
      const k = col ? col[i] : 1; c.c[4 * v] = q(tr[0] * k); c.c[4 * v + 1] = q(tr[1] * k); c.c[4 * v + 2] = q(tr[2] * k); c.c[4 * v + 3] = 255;
      c.f[4 * v] = this.layer + (this.nocast ? 32 : 0); c.f[4 * v + 1] = Math.round(this.glow * 255); c.f[4 * v + 2] = this.windAt ? this.windAt(U, V, x, y, z) : this.wind; c.f[4 * v + 3] = this.metal;
    }
    if (this.det > 0) for (let i = 0; i < idx.length; i++) c.i[c.ni + i] = base + idx[i]; else for (let i = 0; i < idx.length; i += 3) { c.i[c.ni + i] = base + idx[i]; c.i[c.ni + i + 1] = base + idx[i + 2]; c.i[c.ni + i + 2] = base + idx[i + 1]; }
    c.n += nv; c.ni += idx.length; return this;
  }
  // quad a,b,c,d counter-clockwise seen from the front; uv in metres from its own edges unless given
  quad(a, b, c, d, uv) {
    const e = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], f = [d[0] - a[0], d[1] - a[1], d[2] - a[2]], g = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]; let n = cross(e, g); if (n[0] * n[0] + n[1] * n[1] + n[2] * n[2] < 1e-12) n = cross(g, f); n = norm(n);
    if (!uv) { const le = Math.hypot(...e) || 1, u = e.map(v => v / le), v = cross(n, u), o = this.uvo || 0, P = r => { const s = [r[0] - a[0], r[1] - a[1], r[2] - a[2]]; return [dot(s, u) + o, dot(s, v) + o]; }; uv = [...P(a), ...P(b), ...P(c), ...P(d)]; }
    return this.mesh([...a, ...b, ...c, ...d], [...n, ...n, ...n, ...n], uv, [0, 1, 2, 0, 2, 3]);
  }
  tri(a, b, c) { const n = norm(cross([b[0] - a[0], b[1] - a[1], b[2] - a[2]], [c[0] - a[0], c[1] - a[1], c[2] - a[2]])); return this.mesh([...a, ...b, ...c], [...n, ...n, ...n], [a[0] + a[2], a[1], b[0] + b[2], b[1], c[0] + c[2], c[1]], [0, 1, 2]); }
  // box; skip is a string of faces to leave out: any of x X y Y z Z (lower = min side)
  box(x0, y0, z0, x1, y1, z1, skip = 'y') { const O = this.layer === 4 || this.layer === 2 ? .37 : 0; // keeps a joint from running along an edge
    const P = [], N = [], U = [], I = []; const f = (n, q, uv) => { const k = P.length / 3; for (let i = 0; i < 4; i++) { P.push(...q[i]); N.push(...n); U.push(...uv[i]); } I.push(k, k + 1, k + 2, k, k + 2, k + 3); };
    if (!skip.includes('Z')) f([0, 0, 1], [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]);
    if (!skip.includes('z')) f([0, 0, -1], [[x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]], [[-x1, y0], [-x0, y0], [-x0, y1], [-x1, y1]]);
    if (!skip.includes('X')) f([1, 0, 0], [[x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]], [[-z1, y0], [-z0, y0], [-z0, y1], [-z1, y1]]);
    if (!skip.includes('x')) f([-1, 0, 0], [[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], [[z0, y0], [z1, y0], [z1, y1], [z0, y1]]);
    if (!skip.includes('Y')) f([0, 1, 0], [[x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]], [[x0 + O, -z1 + O], [x1 + O, -z1 + O], [x1 + O, -z0 + O], [x0 + O, -z0 + O]]);
    if (!skip.includes('y')) f([0, -1, 0], [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [[x0, z0], [x1, z0], [x1, z1], [x0, z1]]);
    return this.mesh(P, N, U, I);
  }
  cbox(cx, y0, cz, w, h, d, skip) { return this.box(cx - w / 2, y0, cz - d / 2, cx + w / 2, y0 + h, cz + d / 2, skip); }
  // extruded polygon in the wall plane (x,y) between z0 and z1, with holes
  extrude(outline, holes = [], z0 = 0, z1 = 1, o = {}) {
    const area = p => { let s = 0; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; s += a[0] * b[1] - b[0] * a[1]; } return s; };
    const O = area(outline) < 0 ? [...outline].reverse() : outline, H = holes.map(h => area(h) > 0 ? [...h].reverse() : h);
    const V = r => new THREE.Vector2(r[0], r[1]), tri = THREE.ShapeUtils.triangulateShape(O.map(V), H.map(h => h.map(V))), all = [O, ...H].flat();
    const map = o.map || ((x, y, z) => [x, y, z]);
    for (const [z, s] of [[z1, 1], [z0, -1]]) {
      if (s > 0 ? o.front === false : o.back === false) continue; const P = [], N = [], U = [], I = [], K = this.layer === 14 && this.kind === 's' ? [] : null, lo = Math.min(...O.map(v => v[1])), hi = Math.max(...O.map(v => v[1])) + 1e-6;
      for (const v of all) { K && K.push(1 - .5 * (v[1] - lo) / (hi - lo)); P.push(...map(v[0], v[1], z)); N.push(...(o.map ? norm(sub(map(v[0], v[1], z + s), map(v[0], v[1], z))) : [0, 0, s])); U.push(o.uv ? o.uv(v[0], v[1])[0] : v[0] * s, o.uv ? o.uv(v[0], v[1])[1] : v[1]); }
      for (const t of tri) s > 0 ? I.push(t[0], t[1], t[2]) : I.push(t[0], t[2], t[1]); this.mesh(P, N, U, I, K);
    }
    const ring = (r, minY) => { let u = 0; for (let i = 0; i < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 1e-6) continue; if (minY !== undefined && Math.abs(a[1] - minY) < 1e-4 && Math.abs(b[1] - minY) < 1e-4) continue;
      this.quad(map(a[0], a[1], z1), map(a[0], a[1], z0), map(b[0], b[1], z0), map(b[0], b[1], z1), Math.abs(b[1] - a[1]) > Math.abs(b[0] - a[0]) ? [z1, a[1], z0, a[1], z0, b[1], z1, b[1]] : [u, z1, u, z0, u + l, z0, u + l, z1]); u += l; } };
    if (o.sides !== false) ring(O, o.bottom ? undefined : Math.min(...O.map(p => p[1]))); if (o.hs !== false) H.forEach(h => ring(h)); return this;
  }
  // moulding: profile [offset, depth] carried along a 2D path. plane 'wall': (x,y)+z depth. plane 'plan': (x,z)+y height
  sweep(path, prof, opt) { if (!prof.dark) return this.sweep_(path, prof, opt); const t = this.tint; this.tint = t.map((v, i) => v * [.70, .68, .67][i]); this.sweep_(path, prof, opt); this.tint = t; return this; }
  sweep_(path, prof, { closed = false, plane = 'plan', caps = true, soft = false, y = 0 } = {}) {
    const n = path.length, map = plane === 'wall' ? (a, b, d) => [a, b, d + y] : (a, b, d) => [a, d + y, b], pts = [], len = [0];
    for (let i = 0; i < n; i++) {
      const p = path[i], a = closed || i > 0 ? path[(i - 1 + n) % n] : null, c = closed || i < n - 1 ? path[(i + 1) % n] : null; const d = (u, v) => { const l = Math.hypot(v[0] - u[0], v[1] - u[1]) || 1; return [(v[0] - u[0]) / l, (v[1] - u[1]) / l]; };
      const t0 = a ? d(a, p) : d(p, c), t1 = c ? d(p, c) : t0, n0 = [-t0[1], t0[0]], n1 = [-t1[1], t1[0]]; let m = [n0[0] + n1[0], n0[1] + n1[1]]; const ml = Math.hypot(...m) || 1; m = [m[0] / ml, m[1] / ml]; const k = 1 / Math.max(.35, m[0] * n0[0] + m[1] * n0[1]);
      pts.push(prof.map(q => map(p[0] + m[0] * q[0] * k, p[1] + m[1] * q[0] * k, q[1]))); if (i) len.push(len[i - 1] + Math.hypot(p[0] - path[i - 1][0], p[1] - path[i - 1][1]));
    }
    const segs = closed ? n : n - 1; if (closed) len.push(len[n - 1] + Math.hypot(path[0][0] - path[n - 1][0], path[0][1] - path[n - 1][1])); let v = 0; const P = [], N = [], U = [], I = [];
    for (let j = 0; j < prof.length - 1; j++) {
      const w = Math.hypot(prof[j + 1][0] - prof[j][0], prof[j + 1][1] - prof[j][1]); if (w < 1e-6) continue; const ns = [];
      for (let i = 0; i < segs; i++) { const A = pts[i], B = pts[(i + 1) % n]; ns.push(norm(cross(sub(B[j], A[j]), sub(A[j + 1], A[j])))); }
      for (let i = 0; i < segs; i++) {
        const A = pts[i], B = pts[(i + 1) % n], k = P.length / 3; let a = ns[i], b = ns[i];
        if (soft) { const pr = ns[i - 1] || (closed && ns[segs - 1]), nx = ns[i + 1] || (closed && ns[0]); if (pr && dot(pr, a) > .6) a = norm(add(pr, a)); if (nx && dot(nx, b) > .6) b = norm(add(nx, b)); }
        P.push(...A[j], ...B[j], ...B[j + 1], ...A[j + 1]); N.push(...a, ...b, ...b, ...a); U.push(len[i], v, len[i + 1], v, len[i + 1], v + w, len[i], v + w); I.push(k, k + 1, k + 2, k, k + 2, k + 3);
      } v += w;
    }
    this.mesh(P, N, U, I);
    if (caps && !closed) for (const [e, s] of [[pts[0], 1], [pts[n - 1], -1]]) for (let j = 1; j < prof.length - 1; j++) s > 0 ? this.tri(e[0], e[j], e[j + 1]) : this.tri(e[0], e[j + 1], e[j]);
    return this;
  }
  // surface of revolution about y; profile [r,y] bottom to top
  lathe(prof, seg = 12, { flat = false, a0 = 0, a1 = Math.PI * 2, sx = 1, sz = 1 } = {}) {
    const P = [], N = [], U = [], I = []; let v = 0;
    for (let j = 0; j < prof.length - 1; j++) {
      const [r0, y0] = prof[j], [r1, y1] = prof[j + 1], w = Math.hypot(r1 - r0, y1 - y0); if (w < 1e-6) continue; const nr = (y1 - y0) / w, ny = (r0 - r1) / w, rm = Math.max(r0, r1);
      for (let i = 0; i < seg; i++) {
        const a = a0 + (a1 - a0) * i / seg, b = a0 + (a1 - a0) * (i + 1) / seg, m = (a + b) / 2, k = P.length / 3, na = flat ? m : a, nb = flat ? m : b;
        P.push(Math.sin(a) * r0 * sx, y0, Math.cos(a) * r0 * sz, Math.sin(b) * r0 * sx, y0, Math.cos(b) * r0 * sz, Math.sin(b) * r1 * sx, y1, Math.cos(b) * r1 * sz, Math.sin(a) * r1 * sx, y1, Math.cos(a) * r1 * sz);
        N.push(Math.sin(na) * nr, ny, Math.cos(na) * nr, Math.sin(nb) * nr, ny, Math.cos(nb) * nr, Math.sin(nb) * nr, ny, Math.cos(nb) * nr, Math.sin(na) * nr, ny, Math.cos(na) * nr);
        const W = flat ? 2 * Math.sin((b - a) / 2) : (b - a); const e = i * W * rm; if (flat) { const c = W / 2; U.push(e + rm * c - r0 * c, v, e + rm * c + r0 * c, v, e + rm * c + r1 * c, v + w, e + rm * c - r1 * c, v + w); } else U.push(e, v, e + W * rm, v, e + W * rm, v + w, e, v + w);
        I.push(k, k + 1, k + 2, k, k + 2, k + 3);
      } v += w;
    } return this.mesh(P, N, U, I);
  }
  // square or n-sided loft with flat faces, rot in radians; r is the half-width of the flat (apothem)
  ngon(n, prof, rot = 0) { const k = 1 / Math.cos(Math.PI / n); return this.at(0, 0, 0, rot + Math.PI / n, () => this.lathe(prof.map(([r, y]) => [r * k, y]), n, { flat: true })); }
  put(geo, uvs) { // prebuilt mesh {p,n,i}
    const n = geo.p.length / 3, uv = uvs || new Float32Array(n * 2); if (!uvs) for (let i = 0; i < n; i++) { uv[2 * i] = geo.cyl ? Math.atan2(geo.p[3 * i], geo.p[3 * i + 2]) * .32 + Math.hypot(geo.p[3 * i], geo.p[3 * i + 2]) * .9 : geo.p[3 * i] + geo.p[3 * i + 2] * .9; uv[2 * i + 1] = geo.p[3 * i + 1]; } return this.mesh(geo.p, geo.n, uv, geo.i, geo.c);
  }
  light(x, y, z, col, pow = 1, rad = 13) { const w = this.world(x, y, z); this.lights.push({ p: w, col, pow, rad }); }
  crystal(x, y, z, s, h, m = 5) { (this.crystals ||= []).push({ p: this.world(x, y, z), s, h, m }); }
  flame(x, y, z, s = 1, tint = 0) { this.flames.push([...this.world(x, y, z), s, tint]); }
}
export const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], norm = a => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

// surface nets: turns a signed distance function into a smooth mesh (statues, rocks, crests)
export function sculpt(f, lo, hi, h) {
  const nx = Math.ceil((hi[0] - lo[0]) / h) + 1, ny = Math.ceil((hi[1] - lo[1]) / h) + 1, nz = Math.ceil((hi[2] - lo[2]) / h) + 1, D = new Float32Array(nx * ny * nz), id = (i, j, k) => i + nx * (j + ny * k);
  const B = 5, far = B * h * 1.35; for (let k0 = 0; k0 < nz; k0 += B) for (let j0 = 0; j0 < ny; j0 += B) for (let i0 = 0; i0 < nx; i0 += B) { const c = f(lo[0] + (i0 + (B - 1) / 2) * h, lo[1] + (j0 + (B - 1) / 2) * h, lo[2] + (k0 + (B - 1) / 2) * h), skip = Math.abs(c) > far; for (let k = k0; k < Math.min(nz, k0 + B); k++) for (let j = j0; j < Math.min(ny, j0 + B); j++) for (let i = i0; i < Math.min(nx, i0 + B); i++) D[id(i, j, k)] = skip ? c : f(lo[0] + i * h, lo[1] + j * h, lo[2] + k * h); }
  const V = new Int32Array(nx * ny * nz).fill(-1), p = [], n = [], cv = [], I = [];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let m = 0, sx = 0, sy = 0, sz = 0; const c = []; for (let q = 0; q < 8; q++) c.push(D[id(i + (q & 1), j + (q >> 1 & 1), k + (q >> 2))]); const s0 = c[0] < 0; if (c.every(v => v < 0 === s0)) continue;
    for (let a = 0; a < 8; a++) for (const b of [1, 2, 4]) if (!(a & b)) { const u = c[a], v = c[a | b]; if (u < 0 !== v < 0) { const t = u / (u - v); sx += (a & 1) + (b === 1 ? t : 0); sy += (a >> 1 & 1) + (b === 2 ? t : 0); sz += (a >> 2) + (b === 4 ? t : 0); m++; } }
    V[id(i, j, k)] = p.length / 3; const x = lo[0] + (i + sx / m) * h, y = lo[1] + (j + sy / m) * h, z = lo[2] + (k + sz / m) * h; p.push(x, y, z); const e = h * .35; n.push(...norm([f(x + e, y, z) - f(x - e, y, z), f(x, y + e, z) - f(x, y - e, z), f(x, y, z + e) - f(x, y, z - e)])); { const L = n.length, a = n[L - 3], b = n[L - 2], c2 = n[L - 1], r = Math.max(.03, h * 1.2), o = f(x + a * r, y + b * r, z + c2 * r) / r, o2 = f(x + a * r * 3, y + b * r * 3, z + c2 * r * 3) / r / 3; cv.push(Math.max(.38, Math.min(1.08, .34 + .42 * o + .34 * o2))); }
  }
  const q = (a, b, c, d, fl) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; fl ? I.push(a, b, c, a, c, d) : I.push(a, c, b, a, d, c); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const s = D[id(i, j, k)] < 0; if (s !== D[id(i + 1, j, k)] < 0) q(V[id(i, j - 1, k - 1)], V[id(i, j, k - 1)], V[id(i, j, k)], V[id(i, j - 1, k)], s);
    if (s !== D[id(i, j + 1, k)] < 0) q(V[id(i - 1, j, k - 1)], V[id(i - 1, j, k)], V[id(i, j, k)], V[id(i, j, k - 1)], s); if (s !== D[id(i, j, k + 1)] < 0) q(V[id(i - 1, j - 1, k)], V[id(i, j - 1, k)], V[id(i, j, k)], V[id(i - 1, j, k)], s);
  } return { p, n, i: I, c: cv };
}
