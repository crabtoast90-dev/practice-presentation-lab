// What stands still on the map is painted once and kept, instead of being painted again sixty times a second (2026-12-29: late in a game that was most of what a picture cost).
// Slab: a whole layer of the map (the lanes; the places with their names), a little larger than the window, so that it can slide along while the map moves.
// Small: one system, small on the map. Its planets turn in steps there, one step in two thirds of a second, so it is painted again only then.
// Strips: the turning planets once more, in the size of the map. The full sheets are 9 MB each on the graphics card, and late in a game some thirty of them were asked for in every picture.
// At rest everything lies exactly where it would be drawn directly; on the way it may lie between two pixels.
const fresh = () => { const c = document.createElement('canvas'); return { c, g: c.getContext('2d') }; };
const size = (c, w, h) => { if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } };

const clip = (n, a, b) => Math.min(b, Math.max(a, n));

export class Slab {
  constructor(view) { Object.assign(this, fresh(), { v: view, z: 0, x: 0, y: 0, key: null, was: null, names: [] }); }
  // Lays the layer over the picture; paint() draws it anew into the view's own hand when the zoom, the key or the window has changed, when it has slid too far, or when the map has come to rest between two pixels.
  lay(key, paint) {
    const v = this.v, k = v.k, [x, y] = v.spot({ x: 0, y: 0 }), M = Math.round(Math.min(120, v.w * .16)), dx = x - this.x, dy = y - this.y, rests = this.was && Math.hypot(x - this.was[0], y - this.was[1]) < .02; this.was = [x, y]; if (v.zooming) { this.key = null; return paint(); } // while the map zooms, every picture is another one
    if (this.key !== key || this.z !== v.cam.z || this.w !== v.w || this.h !== v.h || this.k !== k || Math.abs(dx) > M || Math.abs(dy) > M || (rests && Math.hypot(dx, dy) * k > .2)) {
      const g = v.g, names = v.names; size(this.c, Math.round((v.w + 2 * M) * k), Math.round((v.h + 2 * M) * k)); this.g.setTransform(1, 0, 0, 1, 0, 0); this.g.globalAlpha = 1; this.g.globalCompositeOperation = 'source-over'; this.g.clearRect(0, 0, this.c.width, this.c.height); const m = Math.round(M * k) / k; this.g.setTransform(k, 0, 0, k, m * k, m * k);
      v.g = this.g; v.names = []; v.edge = M; try { paint(); } finally { this.names = v.names; v.g = g; v.names = names; v.edge = 0; } Object.assign(this, { key, z: v.cam.z, x, y, w: v.w, h: v.h, k, m, painted: (this.painted ?? 0) + 1 });
    }
    const X = x - this.x, Y = y - this.y; v.g.globalAlpha = 1; v.g.drawImage(this.c, X - this.m, Y - this.m, this.c.width / k, this.c.height / k); if (v.names) for (const [a, b, c, d] of this.names) v.names.push([a + X, b + Y, c + X, d + Y]);
  }
}

export class Smalls { // all on one sheet, each in a square of its own: a browser keeps very small canvases off the graphics card, and one sheet is one image to ask for
  constructor(view) { Object.assign(this, fresh(), { v: view, all: new Map(), free: [], turn: 0, cell: 0, cols: 6, painted: 0 }); }
  begin() { this.turn++; } // all come to their next step in the same picture: whenever the sheet changes the browser copies the whole of it, so once in a while is far cheaper than a few at a time
  end() { for (const [id, q] of this.all) if (q.turn < this.turn - 90) { this.all.delete(id); this.free.push(q.at); } }
  room(cell, rows) { this.cell = cell; this.rows = rows; size(this.c, cell * this.cols, cell * rows); this.all.clear(); this.free = Array.from({ length: this.cols * rows }, (_, i) => this.cols * rows - 1 - i); }
  // id: whose picture; half: how far it reaches from its middle at the most, core: how far without its name; step: which step its planets have come to; paint draws it round x, y.
  put(id, key, step, x, y, half, core, paint) {
    const v = this.v, k = v.k, W = Math.ceil(2 * half * k) + 2; if (W > this.cell || W < this.cell * .6) this.room(W, 3); if (!this.all.has(id) && !this.free.length) this.room(this.cell, this.rows + 2);
    let q = this.all.get(id); if (!q) this.all.set(id, (q = { at: this.free.pop(), names: [], x: 0, y: 0 })); const dx = (x - q.x) * k, dy = (y - q.y) * k, off = Math.hypot(dx - Math.round(dx), dy - Math.round(dy)), rests = q.was && Math.hypot(x - q.was[0], y - q.was[1]) < .02, X = q.at % this.cols * this.cell, Y = Math.floor(q.at / this.cols) * this.cell; q.was = [x, y]; q.turn = this.turn;
    if (q.key !== key || q.k !== k || q.half !== half || q.step !== step || (rests && off > .2)) {
      const { g: own } = this, g = v.g, names = v.names, ox = Math.round((x - half) * k) - 1, oy = Math.round((y - half) * k) - 1; own.save(); own.setTransform(1, 0, 0, 1, 0, 0); own.beginPath(); own.rect(X, Y, W, W); own.clip(); own.clearRect(X, Y, W, W); own.setTransform(k, 0, 0, k, X - ox, Y - oy);
      v.g = own; v.names = []; try { paint(); } finally { q.names = v.names; v.g = g; v.names = names; own.restore(); } Object.assign(q, { key, step, k, half, x, y }); this.painted++;
      // Only what holds something is laid on the map: the square is as wide as the longest name, most of it is empty.
      let L = x - core, T = y - core, B = x + core, D = y + core; for (const [a, b, c, d] of q.names) { L = Math.min(L, a - 4); T = Math.min(T, b - 4); B = Math.max(B, c + 4); D = Math.max(D, d + 4); } const cut = (n, o) => clip(Math.floor(n * k) - o, 0, W); q.cx = cut(L, ox); q.cy = cut(T, oy); q.cw = Math.max(1, clip(Math.ceil(B * k) - ox, 0, W) - q.cx); q.ch = Math.max(1, clip(Math.ceil(D * k) - oy, 0, W) - q.cy); q.ox = (ox + q.cx) / k; q.oy = (oy + q.cy) / k;
    }
    const a0 = x - q.x, b0 = y - q.y; v.g.globalAlpha = 1; v.g.drawImage(this.c, X + q.cx, Y + q.cy, q.cw, q.ch, q.ox + a0, q.oy + b0, q.cw / k, q.ch / k); if (v.names) for (const [a, b, c, d] of q.names) v.names.push([a + a0, b + b0, c + a0, d + b0]);
  }
}

const STEPS = [16, 24, 32, 48, 72, 104], MOST = 48e6; // the sizes, in pixels, and how much they may take together, in bytes
export class Strips {
  constructor(cell, cols, frames) { Object.assign(this, { cell, cols, frames, all: new Map(), wanted: new Map(), painted: 0 }); }
  // One new strip in one picture, those asked for first; until it is there the planet comes from its full sheet.
  begin() { for (const [key, [id, img, q]] of this.wanted) { this.wanted.delete(key); this.make(key, img, q); break; } }
  // The planet's turning in cells just large enough for px, or null while there is none.
  get(id, img, px) {
    const q = STEPS.find((s) => s >= px); if (!q) return null; const key = `${id}:${q}`, old = this.all.get(key); if (!old) { this.wanted.set(key, [id, img, q]); return null; } this.all.delete(key); this.all.set(key, old); return old; // the last used stays longest
  }
  make(key, img, q) {
    const { c, g } = fresh(), { cell, cols, frames } = this; size(c, q * cols, q * Math.ceil(frames / cols)); g.imageSmoothingQuality = 'medium'; for (let i = 0; i < frames; i++) { const X = i % cols, Y = Math.floor(i / cols); g.drawImage(img, X * cell, Y * cell, cell, cell, X * q, Y * q, q, q); }
    this.all.set(key, { c, q }); this.painted++; let sum = 0; for (const x of this.all.values()) sum += x.c.width * x.c.height * 4; for (const [k, x] of this.all) { if (sum <= MOST) break; this.all.delete(k); sum -= x.c.width * x.c.height * 4; }
  }
}
