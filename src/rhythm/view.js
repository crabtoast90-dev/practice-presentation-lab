// Rhythm fight picture. One canvas: the battlefield, the note lanes and the bars. It shows what main.js and the rules decided and never decides a hit.
// Two layouts share everything (lanes, notes, units, timing); only where the lanes and the battlefield sit differs.
import { frameAt } from '../sprites/atlas.js';
import { createFx } from '../sprites/fx.js';
import { loadUnits, put } from './units.js';
import { barsLeft, resting, meter } from './sim.js';
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), mixv = (a, b, t) => a + (b - a) * t, out3 = (x) => 1 - (1 - x) ** 3, io = (x) => (x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2), FONT = '"Barlow Condensed","Arial Narrow",sans-serif';
const picture = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('picture failed to load: ' + src)); i.src = src; });

export function createView(D, cv) {
  const g = cv.getContext('2d'), R = matchMedia('(prefers-reduced-motion: reduce)').matches, fx = createFx(g, R);
  let V = D.view, U, bg, L = null, layout = 'split', S = 1, W = 1440, H = 810, tall = false, shake = 0, kick = 0, flash = 0, emb = [], lastBeat = -1, drops, builds;
  const times = () => { V = D.view; drops = D.song.stages.map((s) => (s.drop - D.song.fromBar) * D.barMs); builds = D.song.stages.map((s) => (s.build - D.song.fromBar) * D.barMs); }; times();
  let v = null; // what the picture remembers of this fight
  const reset = () => { v = { brk: null, hitAt: [-1e9, -1e9, -1e9, -1e9], hitN: [0, 0, 0, 0], hurtAt: [-1e9, -1e9, -1e9, -1e9], word: [], pressed: [-1e9, -1e9, -1e9, -1e9], strayAt: [-1e9, -1e9, -1e9, -1e9], bossLit: 0, bossHitAt: -1e9, bossBig: -1e9, pay: null, fell: null, hp: 1, lagHp: 1, lagBoss: 1, blows: 0, held: [0, 0, 0, 0], jobAt: [-1e9, -1e9, -1e9, -1e9], did: [{}, {}, {}, {}], guard: 0, guardAt: -1e9, blockAt: -1e9, critAt: -1e9, chargeAt: -1e9, charge: 0, blow: [], brokeAt: [-1e9, -1e9, -1e9, -1e9] }; fx.clear(); emb = []; shake = kick = flash = 0; lastBeat = -99; };
  reset();
  const pics = {}, scene = (d) => Promise.all(d.view.bg.map((s) => (pics[s] ||= picture(s))));
  async function load() { [U, bg] = await Promise.all([loadUnits(D), scene(D)]); }
  async function use(d) { const [u, b] = await Promise.all([loadUnits(d), scene(d)]); D = d; U = u; bg = b; times(); reset(); }

  // ---- where things sit
  function fit(which = layout) {
    layout = which; const cw = cv.clientWidth, ch = cv.clientHeight, dpr = Math.min(2, devicePixelRatio || 1); tall = ch > cw; S = tall ? cw / 820 : ch / 810; W = cw / S; H = ch / S; cv.width = Math.round(cw * dpr); cv.height = Math.round(ch * dpr);
    const top = ((document.getElementById('hud')?.offsetHeight || 48) + 4) / S, sp = V.spacing, split = layout === 'split', world = 1010;
    if (!tall) {
      if (split) { const lw = sp * 4 * Math.min(1, W / 1240), x = 34, fx0 = x + lw + 84, s = Math.min(1, (W - fx0) / world); L = { lane: { x, w: lw / 4, hit: top + 70, end: H }, gauge: { x: x + lw + 16, y: top + 60, w: 30, h: H - top - 100 }, f: { x: fx0, y: 0, w: W - fx0, h: H, s, ox: fx0 + (W - fx0 - world * s) / 2 + 88 * s, gy: H * 0.72 }, top }; }
      else { const s = Math.min(1, (W - 40) / world), ox = (W - world * s) / 2 + 92 * s, gy = top + 372 * s + (H - top - 372 * s) * 0.06, hit = gy + 50; L = { lane: { x: ox - (sp / 2) * s, w: sp * s, hit, end: H }, gauge: { x: ox + 3.5 * sp * s + 16, y: hit - 6, w: 30, h: H - hit - 34 }, f: { x: 0, y: 0, w: W, h: H, s, ox, gy }, top }; }
    } else {
      const s = 0.8, gy = top + 400, hit = gy + (split ? 150 : 84), w = 175; L = { lane: { x: 30, w, hit, end: H }, gauge: { x: 30 + w * 4 + 14, y: hit, w: 34, h: H - hit - 60 }, f: { x: 0, y: 0, w: W, h: split ? gy + 74 : H, s, ox: 82 * s + 6, gy }, top };
    }
    L.px = (L.lane.end - L.lane.hit) / D.approachMs; L.split = split;
  }
  const laneX = (l) => L.lane.x + (l + 0.5) * L.lane.w, tileY = (q, T) => L.lane.hit + (q.t - T) * L.px;
  const laneAt = (px, py, finger) => { const x = (px / S - L.lane.x) / L.lane.w, room = finger ? 0.6 : 0.05; return x < -room || x > 4 + room || py / S < L.lane.hit - (finger ? 160 : 40) ? -1 : cl(Math.floor(x), 0, 3); }; // a click on the battlefield is not a press

  // ---- things that happen
  const chest = (i) => [i * V.spacing + 20, -95];
  const say = (lane, text, col, T) => { v.word = v.word.filter((w) => w.lane !== lane); v.word.push({ lane, text, col, T }); };
  function hit(q, verdict, T, did = {}) {
    const c = D.party[q.lane].color, y = -90 - ((q.lane * 53 + v.hitN[q.lane] * 37) % 150), x = V.bossX - 110 + ((q.lane * 41 + v.hitN[q.lane] * 29) % 130), [ax, ay] = chest(q.lane); v.hitAt[q.lane] = T; v.hitN[q.lane]++; v.bossLit = Math.max(v.bossLit, 0.35);
    say(q.lane, did.crit ? 'Critical' : verdict === 'perfect' ? 'Perfect' : 'Good', did.crit ? '#FFFFFF' : verdict === 'perfect' ? '#FFF3B0' : '#DDE6FF', T); v.did[q.lane] = did; v.jobAt[q.lane] = T; const run = did.job === 'striker' ? Math.min(1, (did.run - 1) / 10) : 0;
    if (did.crit) { v.critAt = T; v.critXY = [x, y]; fx.ring(x, y, 4, 96, '#fff', 0.3, 9); fx.spark(x, y, 26, '#EFFFF4', 430, 0.35, 260); } if (did.job === 'guardian') v.guardAt = T; if (did.job === 'spark') v.motes = [...(v.motes || []).filter((m) => T - m.T < 260).slice(-5), { T, lane: q.lane }];
    fx.burst(x, y, c, verdict === 'perfect' ? 8 : 5, 30 + 40 * run); if (D.party[q.lane].kind === 'sword') fx.slash(x, y, 46 + 62 * run, v.hitN[q.lane] % 2 ? 1 : -1, c); else { fx.spark(x, y, 16, c, 230, 0.35, 260); fx.ring(x, y, 6, 40, c, 0.25, 5); } v.streak = { x0: ax + 40, y0: ay, x, y, c, T }; (v.streaks ||= []).push(v.streak); if (v.streaks.length > 8) v.streaks.shift();
  }
  const missed = (lane, T, early, did = {}) => { say(lane, early ? 'Too early' : 'Miss', '#FF9A8F', T); if (did.job === 'striker' && did.broke > 1) v.brokeAt[lane] = T; v.did[lane] = {}; };
  const press = (lane, T) => { v.pressed[lane] = T; }; const stray = (lane, T) => { v.strayAt[lane] = T; };
  function bossHits(at, lanes = []) { v.bossHitAt = at; v.blow = lanes; } // the stomp lands at `at`
  function hurt(lanes, T, blocked) { if (blocked) { v.blockAt = T; const [gx, gy] = wall(); fx.ring(gx, gy, 16, 150, '#BFEBFF', 0.4, 10); fx.spark(gx, gy, 26, '#BFEBFF', 320, 0.45, 300); } for (const l of lanes) { v.hurtAt[l] = T; const [x, y] = chest(l); fx.burst(x, y, '#FF6B5E', 7, 34); fx.spark(x, y, 14, '#FF8A70', 220, 0.4, 400); } if (D.boss.kind !== 'serpent') for (let i = 0; i < 7; i++) fx.dust(V.bossX - 170 - i * 60, 4); shake = Math.max(shake, 3); }
  const wall = () => [3 * V.spacing + 92, -96];                                      // where the Guardian's shield stands, in front of the party
  function payoff(p) { v.pay = p; } // { stage, tier, leader, T, win, damage, acc }: known just before the drop, damage once it lands
  function land(T) { // the drop itself
    const p = v.pay, x = V.bossX - 60, y = -150, big = p.tier === 2; shake = V.shake[p.tier]; flash = R ? 0 : [0, 0.25, 0.55][p.tier]; v.bossLit = 1; v.bossBig = T; const c = D.party[p.leader].color;
    fx.burst(x, y, '#fff', big ? 14 : 9, big ? 100 : 70); fx.spark(x, y, [26, 60, 120][p.tier], big ? '#FFE27A' : c, big ? 620 : 380, 0.7, 420);
    if (p.tier) { fx.ring(x, y, 20, big ? 760 : 330, '#FFF1C4', big ? 0.8 : 0.5, big ? 18 : 11); fx.ring(x, y, 12, big ? 520 : 220, c, big ? 0.65 : 0.45, 10); } if (big) { fx.ring(x, y, 5, 1100, '#fff', 1, 12); for (let i = 0; i < 4; i++) fx.slash(x + (i - 1.5) * 26, y + (i % 2 ? 24 : -24), 150 + i * 16, i % 2 ? 1 : -1, D.party[i].color); } else fx.slash(x, y, p.tier ? 110 : 70, 1, c);
    for (let i = -4; i < 5; i++) fx.dust(V.bossX + i * 40, 4); v.brk = { T, from: p.from }; fx.pop(V.bossX - 330, big ? -212 : -190, String(p.damage), big ? '#FFE27A' : '#fff', [44, 64, 96][p.tier]);
  }
  function blow(k, T) { for (const i of V.bigBlows[k][1]) { const [sx, sy] = spot(i), x = mixv(sx, V.bossX, 0.55), y = sy - 80; fx.slash(x, y, 84, i === 3 ? -1 : 1, D.party[i].color); fx.burst(x, y, '#fff', 9, 60); fx.spark(x, y, 24, D.party[i].color, 360, 0.5, 420); } if (k === 3) { fx.ring(V.bossX, -140, 10, 520, '#FFE27A', 0.7, 14); flash = R ? 0 : 0.25; } shake = Math.max(shake, k === 3 ? 12 : 5); v.bossLit = 0.8; v.bossBig = T; }
  function fall(T) { v.fell = T; shake = 10; }
  const calm = (to = -1e9) => { v.brk = null; v.guardAt = v.blockAt = v.critAt = -1e9; v.motes = []; for (const k of ['hitAt', 'hurtAt', 'pressed', 'strayAt', 'jobAt', 'brokeAt']) v[k] = [-1e9, -1e9, -1e9, -1e9]; v.word = []; v.streaks = []; v.bossHitAt = v.bossBig = -1e9; if (v.fell === null && v.pay && !v.pay.win && v.pay.T > to) v.pay = null; }; // after a pause the song steps back, so forget what just happened

  // ---- where a unit is and which drawing it shows
  const backOf = (p) => V.backAt[p.tier], fallAt = (p) => (p.tier === 2 ? V.bigBlows[3][0] : 160); // on a winning burst the boss goes down with the last blow
  const spot = (i) => [[V.bossX - 268, -104], [V.bossX - 208, 4], [V.bossX - 40, -150], [V.bossX + 188, 8]][i];
  const strike = (a, t) => a.anims.attack.first + (t < 90 ? a.anims.attack.hit : t < 200 ? a.anims.attack.hit + 1 : a.anims.attack.hit + 2);
  const anim = (a, n, ms) => frameAt(a, n, ms / 1000), wind = (a, p) => frameAt(a, 'attack', p * a.anims.attack.hitT * 0.98);
  function pose(i, T, f, notes, res) {
    const a = U.party[i], home = i * V.spacing, idle = () => ({ x: home, y: 0, fr: anim(a, 'idle', T + i * 170 + 4000), rim: 0.55 });
    if (v.fell !== null && T >= v.fell) return { x: home, y: 0, fr: anim(a, 'defeat', T - v.fell - i * 90 < 0 ? 0 : T - v.fell - i * 90), rim: 0 };
    const p = v.pay; if (p) { const t = T - p.T, IN = V.payIn, back = backOf(p), end = back + V.backMs, solo = p.tier === 0 && i !== p.leader; if (t > -IN && t < end && !solo) {
      const sword = D.party[i].kind === 'sword', fz = V.freeze[p.tier]; let to = p.tier === 2 ? spot(i) : sword ? (p.tier && i === 1 ? [V.bossX - 236, 10] : [V.bossX - (p.tier ? 150 : 215), p.tier ? -96 : 6]) : [home + 34, 0]; const move = to[0] - home > 60, flip = p.tier === 2 && i === 3;
      if (t < 0) { const k = cl((t + IN) / (IN - 70)), e = io(k), arc = move ? Math.sin(3.1416 * k) * (p.tier === 2 ? 84 : to[1] < 0 ? 8 : 40) : 0; return { x: mixv(home, to[0], e), y: mixv(0, to[1], e) - arc, fr: wind(a, cl((t + IN) / IN)), rim: 1, front: move, flip: flip && k > 0.7 }; }
      if (t < back) { if (p.tier === 2) { for (const [bt, who] of V.bigBlows) if (who.includes(i)) { if (t > bt - 170 && t < bt) return { x: to[0], y: to[1] - 6, fr: wind(a, cl((t - bt + 170) / 170) * 0.6 + 0.4), rim: 1, front: true, flip }; if (t >= bt && t < bt + 210) return { x: to[0] + (flip ? -12 : 12), y: to[1], fr: strike(a, t - bt), rim: 1, front: true, flip }; } }
        return { x: to[0], y: to[1] + Math.sin(t / 130 + i) * (to[1] < -50 ? 5 : 0), fr: t < 90 + fz ? strike(a, 0) : t < 330 + fz ? strike(a, 120) : p.tier === 2 ? wind(a, 0.35) : strike(a, 300), rim: 1, front: move, flip }; }
      const k = cl((t - back) / V.backMs), e = io(k); return { x: mixv(to[0], home, e), y: mixv(to[1], 0, e) - (move ? Math.sin(3.1416 * k) * 60 : 0), fr: move ? anim(a, 'walk', T) : anim(a, 'idle', T), rim: 0.8, front: k < 0.6 && move, flip: move && k < 0.9 && !flip };
    } }
    if (T >= v.hurtAt[i] && T - v.hurtAt[i] < 340) return { x: home - 14 * Math.sin((3.1416 * (T - v.hurtAt[i])) / 340), y: 0, fr: anim(a, 'flinch', T - v.hurtAt[i]), rim: 0.4 };
    if (p?.win && T > p.T) { const k = (((T - p.T) / D.beatMs + (i % 2) * 0.5) % 1), up = R ? 0 : Math.abs(Math.sin(3.1416 * k)); return { x: home, y: -34 * up, fr: wind(a, 0.3 + 0.3 * up), rim: 1 }; } // the party cheers on the beat
    const h = T - v.hitAt[i]; if (h >= 0 && h < V.strikeMs) { const fr = strike(a, h); return { x: home + V.lunge * (1 - (h / V.strikeMs) ** 2) - Math.max(0, a.shadow[fr][0]) * V.unitZoom * 0.85, y: 0, fr, rim: 1 }; } // the drawn lunge steps far forward; keep the feet in their own lane
    const q = notes.find((n) => n.lane === i && !res[n.id] && n.t > T - 60); if (q && q.t - T < V.windupMs) return { x: home - 6, y: 0, fr: wind(a, 0.45 + 0.5 * cl(1 - (q.t - T) / V.windupMs)), rim: 0.7 };
    return idle();
  }
  function bossPose(T, f) {
    const a = U.boss, won = f.over === 'win' && v.pay && T >= v.pay.T + fallAt(v.pay); if (won) return { x: V.bossX + 26, y: 0, fr: anim(a, 'defeat', T - v.pay.T - fallAt(v.pay)) }; if (T - v.bossBig < 330 && T >= v.bossBig) return { x: V.bossX + 26 * Math.sin((3.1416 * (T - v.bossBig)) / 330), y: 0, fr: anim(a, 'flinch', T - v.bossBig) };
    const t = T - v.bossHitAt; if (t > -340 && t < 460) return { x: V.bossX - 26 * cl((t + 340) / 340) * cl((460 - t) / 200), y: 0, fr: frameAt(a, 'attack', (t + 340) / 1000, 0.34, 0.8) };
    return { x: V.bossX + v.bossLit * 5, y: 0, fr: anim(a, 'idle', T + 9000) };
  }

  // ---- drawing
  const text = (s, x, y, size, col, { align = 'center', edge = 0.2, alpha = 1, italic = true, max } = {}) => { g.font = `${italic ? 'italic ' : ''}800 ${size}px ${FONT}`; g.textAlign = align; g.textBaseline = 'middle'; g.globalAlpha = alpha; g.lineJoin = 'round'; if (edge) { g.lineWidth = size * edge; g.strokeStyle = '#0A0C24'; g.strokeText(s, x, y, max); } g.fillStyle = col; g.fillText(s, x, y, max); g.globalAlpha = 1; };
  const coarse = matchMedia('(pointer: coarse)').matches, arrow = (l, x, y, r, col) => { g.save(); g.translate(x, y); g.rotate((D.arrows[l] * Math.PI) / 180); g.fillStyle = col; g.beginPath(); for (const [i, p] of [[1, 0], [0, -1], [0, -0.38], [-1, -0.38], [-1, 0.38], [0, 0.38], [0, 1]].entries()) g[i ? 'lineTo' : 'moveTo'](p[0] * r, p[1] * r); g.fill(); g.restore(); };
  const box = (x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
  function phase(T) { let s = drops.findIndex((d) => T < d + 2600); if (s < 0) s = drops.length - 1; return { s, build: T >= builds[s] && T < drops[s], p: cl((T - builds[s]) / (drops[s] - builds[s])), pay: T >= drops[s] - V.payIn, since: T - drops[s] }; }
  function draw(T, dt, f, notes, res, phaseName) {
    const dpr = cv.width / (W * S), k = S * dpr, P = phase(T), live = phaseName === 'play' || phaseName === 'over', beat = Math.floor(T / D.beatMs); if (!L) return;
    const setCam = (sx = 0, sy = 0) => g.setTransform(k, 0, 0, k, sx * k, sy * k); setCam(); g.clearRect(0, 0, W, H);
    // slow-changing amounts
    const e = cl(dt / 1000 * 6), decay = Math.pow(0.002, dt / 1000); shake *= decay; flash *= Math.pow(0.0006, dt / 1000); v.bossLit *= Math.pow(0.003, dt / 1000); if (beat !== lastBeat) { lastBeat = beat; if (P.build && live) kick = 0.006 + 0.014 * P.p; } kick *= Math.pow(0.01, dt / 1000);
    const F = L.f, pay = v.pay, tp = pay ? T - pay.T : 1e9, inPay = pay && tp > -V.payIn && tp < backOf(pay) + 200, payK = inPay ? cl((tp + V.payIn) / 300) * cl((backOf(pay) + 200 - tp) / 300) : 0;
    const dim = live ? mixv(P.build ? mixv(V.dim.groove, V.dim.build, P.p) : V.dim.groove, V.dim.pay, payK * (pay?.tier ?? 0) / 2) : 0.3, zoom = R ? 1 : 1 + (P.build ? 0.035 * P.p : 0) + kick + (inPay ? (V.zoom[pay.tier] - 1) * payK : 0);
    g.save(); g.beginPath(); g.rect(F.x, F.y, F.w, F.h); g.clip();
    const jx = R ? 0 : (Math.random() - 0.5) * 2 * shake, jy = R ? 0 : (Math.random() - 0.5) * 2 * shake, cx = mixv(F.ox + 330 * F.s, F.ox + (V.bossX - 90) * F.s, payK * 0.7), cy = F.gy - 100 * F.s, Z = zoom, keep = F.x + 84 * F.s - cx - (F.ox - cx) * Z, pan0 = payK * cl(F.x + F.w / 2 - (F.ox + (V.bossX - 60) * F.s), -260, 0) * [0.3, 0.6, 1][pay?.tier ?? 0], pan = inPay && pay.tier < 2 ? Math.max(pan0, Math.min(0, keep)) : pan0;
    g.translate(cx + jx + pan, cy + jy); g.scale(Z, Z); g.translate(-cx, -cy);
    // the painted field: its open ground sits under the feet
    const bh = Math.max((H - F.gy) / 0.3, F.gy / 0.7, (F.w * 1.08 + 300) / 1.7778), bw = bh * 1.7778, bx = F.x - Math.min(30, (bw - F.w) / 2), by = F.gy - bh * 0.7; g.imageSmoothingEnabled = true; g.drawImage(bg[1], bx + (R ? 0 : Math.sin(T / 9000) * 7), by, bw, (bw * 600) / 1920); g.drawImage(bg[0], bx, by, bw, bh);
    g.fillStyle = `rgba(14,12,40,${dim})`; g.fillRect(F.x - 200, -200, F.w + 400, H + 400);
    if (P.build && live) { const q = g.createLinearGradient(0, F.gy + 60, 0, F.gy - 420); q.addColorStop(0, `rgba(255,120,60,${0.34 * P.p})`); q.addColorStop(1, 'rgba(255,120,60,0)'); g.fillStyle = q; g.fillRect(F.x - 100, 0, F.w + 200, H); if (!R && Math.random() < dt / 1000 * (12 + 60 * P.p)) emb.push({ x: F.x + Math.random() * F.w, y: F.gy + 60, vy: 90 + 260 * P.p * Math.random() + 60, l: 0, s: 2 + Math.random() * 3 }); }
    g.globalCompositeOperation = 'lighter'; emb = emb.filter((q) => { q.l += dt / 1000; q.y -= (q.vy * dt) / 1000; q.x += Math.sin(q.l * 5 + q.s) * 0.7; g.globalAlpha = cl(1.8 - q.l) * 0.9; g.fillStyle = '#FFA04D'; g.fillRect(q.x, q.y, q.s, q.s * 1.6); return q.l < 1.8; }); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    g.translate(F.ox, F.gy); g.scale(F.s, F.s);
    if (inPay && pay.tier === 2 && tp > 0 && !R) { g.save(); g.translate(V.bossX - 60, -150); g.globalAlpha = 0.18 * payK; g.fillStyle = '#FFE9A8'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283 + tp / 5200; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * 1300, Math.sin(a) * 1300); g.lineTo(Math.cos(a + 0.13) * 1300, Math.sin(a + 0.13) * 1300); g.fill(); } g.restore(); }
    const ps = [0, 1, 2, 3].map((i) => pose(i, T, f, notes, res)), B = bossPose(T, f), a4 = (i, fr) => U.party[i].shadow[fr][0] * V.unitZoom, air = (y) => cl(1 + y / 420, 0.35);
    const shadow = (x, w, a, col) => { g.globalAlpha = a; g.fillStyle = 'rgba(8,8,24,.5)'; g.beginPath(); g.ellipse(x, 3, w, w * 0.2, 0, 0, 6.283); g.fill(); if (col) { g.globalAlpha = a * 0.9; g.strokeStyle = col; g.lineWidth = 3; g.stroke(); } g.globalAlpha = 1; };
    shadow(B.x, 165, 1); ps.forEach((q, i) => shadow(q.x + a4(i, q.fr) * (q.flip ? -1 : 1), 44, air(q.y), D.party[i].color));
    const unit = (q, i) => put(g, U.party[i], q.fr, q.x, q.y, V.unitZoom, q.flip, { rim: q.rim, lit: T - v.hurtAt[i] < 90 && T >= v.hurtAt[i] ? 0.8 : 0 });
    ps.forEach((q, i) => !q.front && unit(q, i)); put(g, U.boss, B.fr, B.x, B.y, D.boss.zoom, true, { rim: 0.35 + (P.build ? 0.4 * P.p : 0), lit: Math.min(0.75, v.bossLit * 0.8) }); [0, 2, 1, 3].forEach((i) => ps[i].front && unit(ps[i], i));
    // the thin line from a unit to where its hit landed, and the mages' bolts on a payoff
    for (const s of v.streaks || []) { const a = 1 - (T - s.T) / 130; if (a <= 0 || a > 1) continue; g.globalAlpha = a; g.strokeStyle = s.c; g.lineCap = 'round'; g.lineWidth = 9 * a; g.beginPath(); g.moveTo(mixv(s.x0, s.x, 1 - a), mixv(s.y0, s.y, 1 - a)); g.lineTo(s.x, s.y); g.stroke(); g.globalAlpha = 1; }
    if (pay && tp > -270 && tp < 0) for (const i of [0, 2]) if (pay.tier === 1 || (pay.tier === 0 && pay.leader === i)) { const p = (tp + 270) / 270, [x0, y0] = chest(i); fx.bolt(mixv(x0 + 60, V.bossX - 90, p), mixv(y0, -150, p) - Math.sin(p * 3.14) * 60, D.party[i].color, '#fff'); }
    jobsOver(T, f, ps, live, inPay, P); fx.draw(dt / 1000); motes(T, k); g.setTransform(k, 0, 0, k, 0, 0);
    if (inPay && tp < -40) text('Watch!', F.x + F.w * (L.split || tall ? 0.5 : 0.72), F.gy + (L.split || tall ? 56 * F.s : 190), 62 * Math.min(1, F.w / 760), '#fff', { alpha: cl((tp + V.payIn) / 80) * cl((-40 - tp) / 60) });
    if (inPay && tp > -60) { const t = cl((tp + 60) / 160), tier = D.rules.tiers[pay.tier], sz = [44, 62, 88][pay.tier] * (tall ? 0.9 : Math.min(1, F.w / 760)); text(tier.name + (pay.tier === 2 ? '!' : ''), F.x + F.w * (L.split || tall ? 0.5 : 0.72), F.gy + (L.split || tall ? 56 * F.s : 190), sz * mixv(1.7, 1, out3(t)), ['#E8ECFF', '#FFF3B0', '#FFD24D'][pay.tier], { alpha: t * cl((backOf(pay) + 200 - tp) / 250), max: F.w * (L.split || tall ? 0.92 : 0.5) }); }
    if (flash > 0.02) { const q = g.createRadialGradient(F.x + F.w / 2, F.gy - 100, 60, F.x + F.w / 2, F.gy - 100, F.w * 0.75); q.addColorStop(0, `rgba(255,244,214,${flash * 0.15})`); q.addColorStop(1, `rgba(255,214,120,${flash})`); g.fillStyle = q; g.fillRect(F.x, F.y, F.w, F.h); } // bright at the edges only, so nobody is hidden
    hud(f, F, dt, T); g.restore(); lanes(T, notes, res, P, live, phaseName); gauge(T, f, P, live);
  }
  // ---- what each job shows. Small on purpose: the eyes are on the notes
  function jobsOver(T, f, ps, live, inPay, P) {
    if (D.boss.kind === 'serpent' && v.blow.length) { const t = T - v.bossHitAt; if (t > -260 && t < 0) for (const l of v.blow) { const p = (t + 260) / 260, [x1, y1] = chest(l); fx.bolt(mixv(V.bossX - 120, x1, p), mixv(-250, y1, p) - Math.sin(p * 3.14) * 50, '#C6F03C', '#F6FFD0'); } } // venom
    if (!f.party_) return; const resting = T < 0 || inPay || (P.since > 0 && P.since < 2600), [wx, wy] = wall();
    // Guardian: a shield in front of the party, as bright as the guard it holds
    if (f.guardMax) { v.guard += (f.guard / f.guardMax - v.guard) * 0.25; const q = v.guard, add = cl(1 - (T - v.guardAt) / 200), hitK = cl(1 - (T - v.blockAt) / 320), a = cl(q * 1.6) * 0.8 + hitK * 0.5; if (a > 0.02 && !(inPay && v.pay.tier === 2)) { const r = 128 + 6 * add + 10 * hitK; g.save(); g.translate(wx - 96, wy); g.lineCap = 'round';
      for (const [w, col, al] of [[20, '#5CC8FF', 0.2], [5 + 8 * q + 5 * add + 8 * hitK, hitK > 0.1 ? '#fff' : '#8ADAFF', 0.95]]) { g.globalAlpha = cl(a) * al; g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.ellipse(0, 0, r * 0.82, r, 0, -1.02, 1.02); g.stroke(); }
      g.globalAlpha = cl(a) * 0.5; g.strokeStyle = '#CFF1FF'; g.lineWidth = 2; for (const d of [-0.62, 0, 0.62]) { g.beginPath(); g.moveTo(Math.cos(d) * r * 0.62, Math.sin(d) * r * 0.78); g.lineTo(Math.cos(d) * r * 0.8, Math.sin(d) * r * 0.98); g.stroke(); } g.restore(); g.globalAlpha = 1; } }
    if (T - v.critAt < 170 && T >= v.critAt) { const t = (T - v.critAt) / 170, [x, y] = v.critXY; g.save(); g.translate(x, y); g.rotate(0.5); g.globalCompositeOperation = 'lighter'; g.globalAlpha = 1 - t; g.fillStyle = '#fff'; for (const [w, h] of [[150, 9], [9, 150], [70, 5], [5, 70]]) { g.beginPath(); g.ellipse(0, 0, w * (0.5 + t), h * (1 - t * 0.7), 0, 0, 6.283); g.fill(); } g.restore(); g.globalAlpha = 1; } // Marksman: a white star where the shot lands
    D.party.forEach((p, i) => { const q = ps[i], top = q.y - 214;
      if (p.job === 'striker' && !inPay) { const run = f.run[i], full = run > D.jobs.striker.cap, h = cl(1 - (T - v.jobAt[i]) / 160), b = T - v.brokeAt[i]; if (b >= 0 && b < 520) text('Streak lost', q.x + 12, top - 8 + 26 * cl(b / 520), 26, '#FF9A8F', { alpha: cl((520 - b) / 200) }); else if (run > 1) { text('×' + run, q.x + 16, top, (full ? 48 : 32 + run * 1.2) * (1 + 0.28 * h), full ? '#FF7A3D' : '#FFD9A0'); if (!R && run > 4 && Math.random() < 0.25 + run * 0.03) fx.spark(q.x + 10 + (Math.random() - 0.5) * 40, q.y - 60 - Math.random() * 90, 1, full ? '#FF7A3D' : '#FFB347', 70, 0.6, -240); } }
      if (resting && live && !(inPay && v.pay.tier === 2)) text(D.jobs[p.job].name, i * V.spacing + 4, 24, 25, p.color, { alpha: T < 0 ? 1 : cl((2600 - P.since) / 300) * cl(P.since / 200) }); });
  }
  function motes(T, k) { // Spark: a mote flies from the hero to the build meter, which jumps when it lands
    const G = L.gauge, F = L.f; g.setTransform(k, 0, 0, k, 0, 0); for (const m of v.motes || []) { const p = (T - m.T) / 200; if (p < 0) continue; if (p >= 1) { if (!m.done) { m.done = true; v.chargeAt = T; } continue; } const [cx, cy] = chest(m.lane), x0 = F.ox + cx * F.s, y0 = F.gy + cy * F.s, st = v.meterY || G.y + G.h; fx.bolt(mixv(x0, G.x + G.w / 2, p), mixv(y0, st, p * p) - Math.sin(p * 3.14) * 46, '#B58CFF', '#fff'); } g.globalAlpha = 1;
  }
  function hud(f, F, dt, T) {
    // when a drop breaks a bar, first show that bar emptying, then the next one filling
    const now = barsLeft(f), K = v.brk, broke = K && K.from.left > now.left && T >= K.T, since = broke ? T - K.T : 1e9, b = since < V.breakMs ? { left: K.from.left, fill: 0 } : since < V.breakMs + 300 && now.left ? { left: now.left, fill: now.fill * cl((since - V.breakMs) / 300) } : now, pf = f.party / f.partyMax, y = L.top + 22, gap = 24, wB = Math.min(440, (F.w - gap * 3) * 0.55), wP = Math.min(340, (F.w - gap * 3) * 0.45), xB = F.x + F.w - gap - wB, xP = F.x + gap, e = cl(dt / 260); v.lagHp += (pf - v.lagHp) * e; const bn = b.left ? b.left - 1 + b.fill : 0; v.lagBoss = Math.abs(v.lagBoss - bn) > 4 || (broke && since >= V.breakMs && since < V.breakMs + 300) ? bn : v.lagBoss + (bn - v.lagBoss) * e;
    const bar = (x, w, now, lag, col) => { g.fillStyle = 'rgba(10,12,36,.88)'; box(x - 4, y + 8, w + 8, 26, 8); g.fill(); g.fillStyle = '#fff'; box(x, y + 12, Math.max(0, w * cl(lag)), 18, 5); g.fill(); g.fillStyle = col; box(x, y + 12, Math.max(0, w * cl(now)), 18, 5); g.fill(); };
    bar(xP, wP, pf, v.lagHp, pf < 0.3 ? '#FF6B5E' : '#59D98C'); text('Party', xP, y - 6, 24, '#fff', { align: 'left' }); if (f.guardMax && f.guard > 0.05) { const w = Math.min(wP, (wP * 0.45 * f.guard) / f.guardMax); g.fillStyle = 'rgba(10,12,36,.88)'; box(xP - 4, y + 34, w + 8, 13, 6); g.fill(); g.fillStyle = '#8ADAFF'; box(xP, y + 36, w, 7, 3); g.fill(); } if (pf < 0.3) text('Danger', xP + wP, y - 6, 22, '#FF9A8F', { align: 'right' });
    bar(xB, wB, b.left ? b.fill : 0, b.left ? cl(v.lagBoss - (b.left - 1)) : 0, '#EE5A57'); text(D.boss.name, xB + wB, y - 6, 24, '#fff', { align: 'right' });
    for (let i = 0; i < f.bars.length; i++) { const x = xB + 10 + i * 24; g.fillStyle = i < b.left ? '#EE5A57' : 'rgba(10,12,36,.8)'; g.strokeStyle = '#0A0C24'; g.lineWidth = 4; g.beginPath(); g.arc(x, y - 6, 8, 0, 6.283); g.stroke(); g.fill(); }
  }
  function lanes(T, notes, res, P, live, phaseName) {
    const A = L.lane, w4 = A.w * 4, rest = resting(D, T), prev = drops.findLast((d) => d <= T), next = notes.find((n) => n.t > T), ready = next ? cl(1 - (next.t - T - D.approachMs) / 300) : 0, dimmed = rest && live && T > 0 ? mixv(0.28, 1, ready) : 1;
    if (L.split) { g.fillStyle = 'rgba(16,14,42,.96)'; g.fillRect(0, tall ? L.f.h : 0, tall ? W : L.f.x, H); g.fillStyle = 'rgba(255,255,255,.14)'; if (tall) g.fillRect(0, L.f.h, W, 3); else g.fillRect(L.f.x - 3, 0, 3, H); }
    g.globalAlpha = dimmed; const q = g.createLinearGradient(0, A.hit - 40, 0, A.end); q.addColorStop(0, 'rgba(12,10,36,.86)'); q.addColorStop(1, 'rgba(12,10,36,.62)'); g.fillStyle = q; box(A.x - 8, A.hit - 34, w4 + 16, A.end - A.hit + 60, 14); g.fill();
    if (P.build && live) { g.strokeStyle = `rgba(255,170,80,${0.35 + 0.6 * P.p})`; g.lineWidth = 3 + 3 * P.p; g.stroke(); }
    for (let l = 0; l < 4; l++) { const x = A.x + l * A.w, c = D.party[l].color, hit = cl(1 - (T - v.hitAt[l]) / 220), on = Math.max(v.held[l], cl(1 - (T - v.pressed[l]) / 120)), bad = cl(1 - (T - v.strayAt[l]) / 200); if (l) { g.fillStyle = 'rgba(255,255,255,.1)'; g.fillRect(x - 1, A.hit, 2, A.end - A.hit); }
      if (on > 0 || hit > 0) { const z = g.createLinearGradient(0, A.hit, 0, A.end); z.addColorStop(0, c); z.addColorStop(1, 'rgba(0,0,0,0)'); g.globalAlpha = dimmed * 0.3 * Math.max(on * 0.7, hit); g.fillStyle = z; g.fillRect(x, A.hit, A.w, A.end - A.hit); g.globalAlpha = dimmed; } if (bad > 0 && !hit) { g.globalAlpha = 0.25 * bad * dimmed; g.fillStyle = '#FF6B5E'; g.fillRect(x, A.hit - 20, A.w, 40); g.globalAlpha = dimmed; } }
    for (let b = Math.ceil(T / D.beatMs); b * D.beatMs < T + D.approachMs; b++) { if (b < 0) continue; const y = A.hit + (b * D.beatMs - T) * L.px; g.fillStyle = b % 4 ? 'rgba(255,255,255,.07)' : 'rgba(255,255,255,.2)'; g.fillRect(A.x, y - 1, w4, 2); }
    // the targets, then the notes rising to them
    for (let l = 0; l < 4; l++) { const x = laneX(l), c = D.party[l].color, h = cl(1 - (T - v.hitAt[l]) / 200), on = Math.max(v.held[l], cl(1 - (T - v.pressed[l]) / 120)), w = A.w - 18 + h * 10; g.lineWidth = 4 + h * 4; g.strokeStyle = c; g.fillStyle = on ? c : 'rgba(10,12,36,.9)'; box(x - w / 2, A.hit - 20 - h * 3, w, 40 + h * 6, 10); g.globalAlpha = dimmed * (on ? 0.9 : 1); g.fill(); g.stroke(); g.globalAlpha = dimmed; if (coarse) arrow(l, x, A.hit, 13, on ? '#0A0C24' : '#fff'); else { arrow(l, x - 15, A.hit, 11, on ? '#0A0C24' : '#fff'); text(D.keyNames[l], x + 17, A.hit + 2, 26, on ? '#0A0C24' : '#fff', { edge: 0, italic: false, alpha: dimmed }); } g.globalAlpha = dimmed; }
    g.globalAlpha = 1; for (const w of v.word) { const t = T - w.T; if (t < 0 || t > 420) continue; text(w.text, laneX(w.lane), A.hit - 38 - 8 * out3(cl(t / 120)), 27, w.col, { alpha: cl((420 - t) / 160), max: A.w }); }
    if (live && v.combo > 4 && !(rest && T > 0)) { text(String(v.combo), A.x + w4 / 2, A.hit + (A.end - A.hit) * 0.5, 120, '#fff', { edge: 0, alpha: 0.2 }); text('in a row', A.x + w4 / 2, A.hit + (A.end - A.hit) * 0.5 + 66, 30, '#fff', { edge: 0, alpha: 0.28 }); } // behind the notes
    const cx = A.x + w4 / 2, my = A.hit + (A.end - A.hit) * 0.5; 
    if (!live) { /* no words */ } else if (T < 0) { const n = Math.ceil(-T / D.beatMs); text(n > 4 ? 'Get ready' : n === 4 ? 'Ready' : String(n), cx, my, n > 4 ? 54 : 96, '#fff'); }
    else if (P.build && T - builds[P.s] < 1100) { const t = T - builds[P.s]; text(P.s === drops.length - 1 ? 'Final build' : 'Build', cx, A.hit + 120, 62 * mixv(1.5, 1, out3(cl(t / 180))), '#FFC36B', { alpha: 0.9 * cl((1100 - t) / 300) }); }
    else if (rest && ready > 0 && prev !== undefined) text('Ready', cx, A.hit + 120, 54, '#fff', { alpha: 0.9 * ready });
    g.globalAlpha = 1; let pair = null;
    for (const q of notes) { if (q.t < T - 260) continue; if (q.t > T + D.approachMs + 40) break; const r = res[q.id]; if (r && r.v !== 'miss') continue; const y = tileY(q, T), x = laneX(q.lane), w = A.w - 24, gone = r || q.t < T - D.press.goodMs, a = gone ? cl(1 - (T - q.t - 60) / 200) * 0.5 : 1, hh = V.noteH; g.globalAlpha = a;
      if (pair && pair.t === q.t && !gone) { g.fillStyle = 'rgba(255,255,255,.75)'; g.fillRect(laneX(pair.lane) + w / 2, y - 2.5, Math.max(0, x - laneX(pair.lane) - w), 5); } pair = gone ? null : q;
      g.fillStyle = '#0A0C24'; box(x - w / 2 - 4, y - hh / 2 - 4, w + 8, hh + 8, 11); g.fill(); g.fillStyle = gone ? '#7A7C94' : D.party[q.lane].color; box(x - w / 2, y - hh / 2, w, hh, 8); g.fill(); g.fillStyle = 'rgba(255,255,255,.78)'; box(x - w / 2 + 6, y - hh / 2 + 5, w - 12, 7, 4); g.fill(); arrow(q.lane, x, y, 12, '#0A0C24'); if (q.build && !gone) { g.strokeStyle = '#FFF3B0'; g.lineWidth = 3; box(x - w / 2, y - hh / 2, w, hh, 8); g.stroke(); } }
  }
  function gauge(T, f, P, live) { // how clean this build has been so far, and what it has earned
    const G = L.gauge, st = f.stages[P.s], tiers = D.rules.tiers, acc = meter(st), possible = Math.min(1, 1 - st.buildMiss / st.build + st.charge), charged = Math.min(1, st.charge), sparks = !!f.party_?.includes('spark'), jump = sparks ? cl(1 - (T - v.chargeAt) / 200) : 0, on = P.build || (P.since >= 0 && P.since < 1600) || (sparks && live && P.since < 0 && charged > 0), y = (a) => G.y + G.h * (1 - a); g.globalAlpha = on ? 1 : 0.4;
    g.fillStyle = 'rgba(10,12,36,.9)'; box(G.x - 4, G.y - 4, G.w + 8, G.h + 8, 10); g.fill(); if (on) { g.fillStyle = 'rgba(255,255,255,.16)'; box(G.x, y(possible), G.w, G.h * possible, 6); g.fill(); g.fillStyle = acc >= tiers[2].from ? '#FFD24D' : acc >= tiers[1].from ? '#FFF3B0' : '#9FB4FF'; box(G.x, y(acc), G.w, G.h * acc, 6); g.fill(); if (charged > 0) { g.fillStyle = '#B58CFF'; box(G.x, y(charged), G.w, G.h * charged, 6); g.fill(); } if (jump > 0) { g.globalAlpha = jump; g.strokeStyle = '#fff'; g.lineWidth = 3 + 5 * jump; box(G.x - 4 - 5 * jump, y(acc) - 5 * jump, G.w + 8 + 10 * jump, Math.max(12, G.h * acc) + 10 * jump, 8); g.stroke(); g.fillStyle = '#fff'; g.fillRect(G.x - 6, y(acc) - 4, G.w + 12, 8); g.globalAlpha = 1; } } v.meterY = y(acc);
    for (const [i, name] of [[1, 'Team'], [2, 'Burst']]) { g.fillStyle = '#fff'; g.fillRect(G.x - 4, y(tiers[i].from) - 1.5, G.w + 8, 3); text(name, G.x + G.w / 2, y(tiers[i].from) + (i === 2 ? -13 : 15), 19, on && acc >= tiers[i].from ? '#FFD24D' : on && possible < tiers[i].from ? '#8A8CA6' : '#fff', { edge: 0.25, alpha: g.globalAlpha }); g.globalAlpha = on ? 1 : 0.4; } g.globalAlpha = 1;
  }
  return { load, use, fit, reset, draw, hit, missed, press, stray, bossHits, hurt, payoff, land, blow, fall, calm, laneAt, held: (l, on) => { v.held[l] = on ? 1 : 0; }, combo: (n) => { v.combo = n; }, get layout() { return layout; }, get busy() { return v.pay; }, spot,
    state: () => ({ layout, tall, W, H, S, L, pay: v.pay, laneCss: [0, 1, 2, 3].map((l) => [laneX(l) * S, L.lane.hit * S]) }),
    boxes: (T, f, notes, res) => { const F = L.f, B = bossPose(T, f), at = (x, y, w, h) => ({ x: (F.ox + (x - w / 2) * F.s) * S, y: (F.gy + (y - h) * F.s) * S, w: w * F.s * S, h: h * F.s * S }); return { boss: at(B.x, B.y, 340, 306), ...Object.fromEntries([0, 1, 2, 3].map((i) => { const q = pose(i, T, f, notes, res); return [D.party[i].name, at(q.x, q.y, 70, 183)]; })) }; } };
}
