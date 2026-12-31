// The game's own map (src/galaxy4/main.js, untouched) behind the 3D fight look test: two systems are set beside each other on it, and it moves with the camera of the stage while the fight opens and closes.
const g = window.__galaxy, KEYS = ['tech', 'hub', 'call', 'won', 'rings'], AWAY = { x: 9, y: -13 }, Z = 6.6; let foe = null, mid = null, base = null;
const settle = () => { for (let i = 0; i < 12; i++) { const b = document.querySelector('#ask:not([hidden]) .acts button, #ask:not([hidden]) button'); if (!b) break; b.click(); } };
const dress = (s, o, year) => { for (const k of KEYS) s[k] = structuredClone(o[k]); s.rings.forEach((p, r) => { if (p) p.lap = (r * .37 + s.side * .2) % 1; }); s.year = year; s.burnt = null; s.thick = 1; s.dirty = true; };
window.__map = {
  // The two systems of a fight, close to each other, as when one has caught the other.
  show(f) { const { G } = g, me = G.sys[0]; settle(); if (foe && foe !== G.sys[f.rival.side]) Object.assign(foe, foe.home); foe = G.sys[f.rival.side]; foe.home ??= { x: foe.x, y: foe.y }; me.home ??= { x: me.x, y: me.y }; dress(me, f.you, f.year); dress(foe, f.rival, f.year); me.offer = null; G.t = f.year; foe.x = me.x + AWAY.x; foe.y = me.y + AWAY.y; foe.at = null; mid = { x: me.x + AWAY.x / 2, y: me.y + AWAY.y / 2 }; g.goto(1, Z); base = { ...mid, z: Z }; g.view.cam = { ...base }; for (const s of [me, foe]) for (const p of s.rings) if (p) g.view.load(p.id); document.body.classList.add('set'); },
  // Where the two stars stand on the screen, for the stage's camera to start from.
  where() { const was = g.view.cam; g.view.cam = { ...base }; const [a, b] = [g.G.sys[0], foe].map((s) => g.view.spot(s)); g.view.cam = was; return { x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, apart: Math.hypot(a[0] - b[0], a[1] - b[1]) }; },
  // The map follows the stage: as near, and in the same part of the screen.
  follow(to) { const v = g.view, w = this.where(), z = Z * to.apart / w.apart; v.cam = { x: mid.x - (to.x - v.w / 2) / z, y: mid.y - (to.y - v.mid) / z, z }; },
  rest() { g.view.cam = { ...base }; },
  // What the fight left: planets that went dark.
  after(sys) { [g.G.sys[0], foe].forEach((s, i) => { s.rings.forEach((p, r) => { if (p) p.dark = sys[i].rings[r]?.dark ? 3 : 0; }); s.dirty = true; }); },
  away(on) { document.body.classList.toggle('away', on); }, tick(ms) { g.advance(ms); },
};
