// The battle itself: pure, seeded, nothing about pictures. Steps at a fixed 1/60 s and reports events for the view.
import { UNITS as KNIGHTS, BATTLE } from './data.js';

export function rng(seed) { let s = seed | 0; return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// cast: another game's fighters, { units, battle, teams: [[five kinds], [five kinds]], duel: true to open against your opposite number }; the animal battlefield uses it. Without it the fight is the sprite battlefield's.
export function createBattle(seed, front = 'knight', cast = {}) {
  const UNITS = cast.units || KNIGHTS, B = { ...BATTLE, ...cast.battle };
  const rand = rng(seed * 7919 + 17), units = [], bolts = [];
  for (const side of [0, 1]) B.slots.forEach((s, i) => {
    const kind = cast.teams ? cast.teams[side][i] : s.k === 'front' ? front : 'mage', d = UNITS[kind], x = (side ? 1440 - s.x : s.x) + (s.mid || 0);
    units.push({ id: side * 5 + i, side, kind, d, hp: d.hp, x: (s.form ? (side ? 1440 - s.form[0] : s.form[0]) : x) + (side ? 1 : -1) * B.walkOn * B.walkSpeed, y: s.form ? s.form[1] : s.y, hx: x, hy: s.y, form: s.form && [side ? 1440 - s.form[0] : s.form[0], s.form[1]], dir: side ? -1 : 1, st: 'enter', t: 0, rest: 0.2 + rand() * 1.1, target: null, hitDone: false, moving: true });
  });
  const back = units.slice().reverse(); let odd = false;
  const S = { t: 0, units, bolts, over: false, winner: null, endT: 0, events: [] };
  const pace = (u) => { const h = u.d.hop; if (!h) return 1; const p = ((S.t + u.id * 0.31) % h.period) / h.period; return p >= h.from && p < h.to ? 1 / (h.to - h.from) : 0; };   // a hopper only travels while it is in the air
  const alive = (side) => units.filter((u) => u.side === side && u.st !== 'dead');
  const dist = (a, b) => Math.hypot(a.x - b.x, (a.y - b.y) * B.rowCost);
  const set = (u, st) => { u.st = st; u.t = 0; };

  function choose(u) {
    const foes = alive(1 - u.side); if (!foes.length) return null;
    if (u.d.ranged) return foes[Math.floor(rand() * foes.length)];
    const crowd = (f) => units.filter((v) => v !== u && v.target === f && v.side === u.side && !v.d.ranged && v.st !== 'dead').length;
    return foes.map((f) => [dist(u, f) + crowd(f) * 150, f]).sort((a, b) => a[0] - b[0])[0][1];
  }
  function strike(u, f) {
    if (f.st === 'dead') return;
    const crit = rand() < B.crit, dmg = Math.round(u.d.dmg * (1 + (rand() * 2 - 1) * B.spread) * (crit ? B.critX : 1));
    f.hp -= dmg; const ko = f.hp <= 0;
    S.events.push({ type: 'hit', t: S.t, by: u.id, at: f.id, dmg, crit, ko, kind: u.kind });
    if (ko) { f.hp = 0; set(f, 'dead'); f.moving = false; }
    else if (f.st !== 'attack' || crit) { set(f, 'flinch'); f.moving = false; f.vx = -f.dir * (crit ? 90 : 45); }
  }
  const free = (ranged) => units.filter((v) => v.st === 'attack' && !v.hitDone && v.d.ranged === ranged).length < (ranged ? B.casts : B.swings);
  function step(dt) {
    S.t += dt; odd = !odd;
    for (const u of odd ? units : back) {   // turn about, so neither side always acts first
      u.t += dt; if (u.st === 'dead') continue;
      if (u.st === 'enter' && u.form) {   // walk on, line up on your own side, then charge to your duel together
        const lined = S.t < B.charge, tx = lined ? u.form[0] : u.hx, ty = lined ? u.form[1] : u.hy, dx = tx - u.x, dy = ty - u.y, far = Math.hypot(dx, dy), go = (lined ? B.walkSpeed : u.d.speed) * dt * pace(u);
        if (far <= Math.max(go, 1)) { u.x = tx; u.y = ty; u.moving = false; if (!lined) set(u, 'idle'); } else { u.moving = true; u.x += (dx / far) * go; u.y += (dy / far) * go; if (Math.abs(dx) > 4) u.dir = dx > 0 ? 1 : -1; } continue; }
      if (u.st === 'enter') { const go = B.walkSpeed * dt * pace(u), left = u.hx - u.x; u.moving = true; if (Math.abs(left) <= go) { u.x = u.hx; u.moving = false; set(u, 'idle'); } else u.x += Math.sign(left) * go; continue; }
      if (u.st === 'flinch') { u.x += (u.vx || 0) * dt; u.vx *= 1 - 7 * dt; if (u.t >= B.stagger) set(u, 'idle'); continue; }
      if (u.st === 'attack') {
        if (!u.hitDone && u.t >= u.d.hit) { u.hitDone = true; const f = units[u.target.id];
          if (u.d.ranged) { bolts.push({ from: u, to: f, t: 0, x0: u.x, y0: u.y }); S.events.push({ type: 'cast', t: S.t, by: u.id }); }
          else strike(u, f); }
        if (u.t >= u.d.total) { set(u, 'idle'); u.rest = u.d.rest[0] + rand() * (u.d.rest[1] - u.d.rest[0]); }
        continue;
      }
      if (S.over) { u.moving = false; continue; }
      u.rest -= dt;
      if (!u.target || u.target.st === 'dead') { const twin = units[(u.id + 5) % 10]; u.target = cast.duel && !u.target && !u.d.ranged && twin.st !== 'dead' ? twin : choose(u); }
      const f = u.target; if (!f) { u.moving = false; continue; }
      if (f.form && f.st === 'enter' && !u.d.ranged) { u.moving = false; u.dir = f.x > u.x ? 1 : -1; continue; }   // wait for your opponent at the meeting place
      if (u.d.ranged) { u.moving = false; u.dir = f.x > u.x ? 1 : -1; if (u.rest <= 0 && free(true)) { u.target = choose(u); set(u, 'attack'); u.hitDone = false; S.events.push({ type: 'swing', t: S.t, by: u.id, kind: u.kind }); } continue; }
      // melee: run to a free lane beside the target, then trade blows
      const mates = units.filter((v) => v.side === u.side && v.target === f && !v.d.ranged && v.st !== 'dead').sort((a, b) => a.id - b.id), lane = B.lanes[mates.indexOf(u)] || 0;
      const side = u.x <= f.x ? -1 : 1, gx = f.x + side * (u.d.range ?? u.d.reach + f.d.half) * (1 - Math.abs(lane) / 300), gy = Math.max(575, Math.min(765, f.y + lane)), dx = gx - u.x, dy = gy - u.y, far = Math.hypot(dx, dy);
      const close = u.moving ? 6 : 34;
      if (far > close) { u.moving = true; const go = Math.min(far, u.d.speed * dt * pace(u)); u.x += (dx / far) * go; u.y += (dy / far) * go; if (Math.abs(dx) > 8) u.dir = dx > 0 ? 1 : -1; }
      else { u.moving = false; u.dir = f.x > u.x ? 1 : -1; if (u.rest <= 0 && free(false)) { set(u, 'attack'); u.hitDone = false; S.events.push({ type: 'swing', t: S.t, by: u.id, kind: u.kind }); } }
    }
    for (const a of units) for (const b of units) if (a.id < b.id && a.side === b.side && a.st !== 'dead' && b.st !== 'dead' && a.st !== 'enter') {   // teammates do not stand inside each other
      const dx = b.x - a.x, dy = (b.y - a.y) * 2, d = Math.hypot(dx, dy) || 1; const gap = a.d.half ? (a.d.half + b.d.half) * 0.8 : B.apart; if (d < gap) { const p = (gap - d) * 0.5 * Math.min(1, dt * 5); a.x -= (dx / d) * p; b.x += (dx / d) * p; a.y -= (dy / d) * p * 0.5; b.y += (dy / d) * p * 0.5; } }
    for (let i = bolts.length - 1; i >= 0; i--) { const b = bolts[i]; b.t += dt; if (b.t >= b.from.d.bolt) { bolts.splice(i, 1); strike(b.from, b.to); } }
    if (!S.over && (!alive(0).length || !alive(1).length || S.t > B.maxTime)) { S.over = true; const h = [0, 1].map((s) => alive(s).reduce((n, u) => n + u.hp / u.d.hp, 0)); S.winner = h[0] >= h[1] ? 0 : 1; S.endT = S.t; S.events.push({ type: 'end', t: S.t, winner: S.winner }); }
    S.finished = S.over && S.t - S.endT > B.endHold;
  }
  let acc = 0;
  S.advance = (dt) => { acc += dt; while (acc >= 1 / 60) { step(1 / 60); acc -= 1 / 60; } };
  S.take = () => S.events.splice(0);
  return S;
}
