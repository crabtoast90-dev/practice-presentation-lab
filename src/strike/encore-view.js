// Version I: how a streak move looks. The plan (encore.js) says when each blow lands and what it does; this only stages it.
// 2: she blinks from side to side under a first light. 3: the enemy goes up into a night sky and is struck in the air. 4: a black sun, eight blades of light
// that fly in one by one, and a great blade to end it. 5: everything, with four of her, and a blade as tall as the sky.
const lerp = (a, b, t) => a + (b - a) * t, cl = (x) => Math.max(0, Math.min(1, x)), out3 = (x) => 1 - (1 - x) ** 3, in2 = (x) => x * x;
const POSES = ['strike', 'rising', 'backfist', 'release', 'slam'];
export function createEncoreView(D, now, K) { // K = the view's own tools (view.js)
  const $ = (id) => document.getElementById(id), { units, tween, addFx, ring, spark, burst, glowFlash, speedLines, slash, softPillar, set, reduce } = K;
  let S = null, tok = 0; const ghosts = new Set();
  const tally = () => $('tally');
  function clean() { for (const g of ghosts) g.remove(); ghosts.clear(); $('sky').style.opacity = 0; $('sun').style.transform = 'translate(-50%,120%)'; tally().hidden = true; $('stage').classList.remove('encore'); S = null; }
  function stop() { tok++; if (S) clean(); }
  // a fading copy of her where she just was, or a second her striking from the other side
  function ghost(pose, x, y, flip, ms, a = 0.55) {
    if (reduce || ghosts.size > 7) return; const u = units.hero, L = K.L(), e = document.createElement('div'), i = u.imgs[pose].cloneNode(); i.classList.add('on'); e.className = 'unit ghost'; e.append(i); const s = L.size * u.base;
    e.style.cssText = `left:${L.heroX}px;top:${L.groundY}px;transform:translate(${x}px,${y}px) scale(${flip ? -s : s},${s});opacity:${a}`; ghosts.add(e); $('units').prepend(e);
    tween(ms, (p) => { e.style.opacity = (a * (1 - in2(p))).toFixed(2); }).then(() => { e.remove(); ghosts.delete(e); });
  }
  // a blade of light: point at (x, y), `len` long, coming from angle `an`
  function blade(g, x, y, len, an, col, a = 1) {
    const w = len * 0.055; g.save(); g.translate(x, y); g.rotate(an); g.globalAlpha = a * 0.5; g.fillStyle = `rgb(${col})`;
    for (const [k, f] of [[2.1, 0.35], [1.3, 0.6]]) { g.globalAlpha = a * f; g.beginPath(); g.moveTo(0, 0); g.lineTo(-w * k, -len * 0.12); g.lineTo(-w * k * 0.8, -len * 0.8); g.lineTo(w * k * 0.8, -len * 0.8); g.lineTo(w * k, -len * 0.12); g.closePath(); g.fill(); }
    g.globalAlpha = a; g.fillStyle = '#fff'; g.beginPath(); g.moveTo(0, 0); g.lineTo(-w * 0.62, -len * 0.12); g.lineTo(-w * 0.5, -len * 0.8); g.lineTo(w * 0.5, -len * 0.8); g.lineTo(w * 0.62, -len * 0.12); g.closePath(); g.fill();
    g.fillStyle = `rgb(${col})`; g.beginPath(); g.moveTo(-w * 3.2, -len * 0.8); g.lineTo(0, -len * 0.765); g.lineTo(w * 3.2, -len * 0.8); g.lineTo(0, -len * 0.835); g.closePath(); g.fill(); g.fillRect(-w * 0.35, -len, w * 0.7, len * 0.18); g.restore();
  }
  function place(pose, flip, y = 0) { const u = units.hero, L = K.L(), off = (u.reach[pose] * u.base + 105) * L.size, ex = L.enemyX + S.ex; u.x = ex - L.heroX + (flip ? off : -off); u.y = y; u.sx = flip ? -1 : 1; }
  // every frame: the enemy hangs in the air, sinks a little, and is knocked back up by each blow
  function frame(d) {
    if (!S) return; const e = units.enemy, k = 1 - Math.exp(-d / 90); if (!S.held) return;
    S.ey += (S.eyT - S.ey) * k; S.kx *= Math.exp(-d / 110); S.rot += (S.rotT - S.rot) * k; const q = K.L().size / 0.42;
    e.x = S.ex + S.kx; e.y = S.ey + (reduce ? 0 : 7 * q * Math.sin(now() / 170)) * S.air; e.rot = S.rot; if (S.eyT < 0) S.eyT = Math.min(-S.lift * 0.6, S.eyT + d * 0.05);
    if (S.count !== S.shown) { S.shown = S.count - S.shown < 2 ? S.count : Math.ceil(lerp(S.shown, S.count, 1 - Math.exp(-d / 45))); tally().querySelector('b').textContent = S.shown.toLocaleString('en'); }
  }
  function hud(tier, X) { const t = tally(); t.hidden = false; t.dataset.n = tier; t.style.color = X.color; t.innerHTML = `<span>${document.body.classList.contains('vK') ? X.name : `${tier} drops in a row`}</span><b>0</b>`; }
  async function play(plan, tier, T, until, alive, onHit) {
    const my = ++tok, X = D.encore[tier], L = K.L(), q = L.size / 0.42, B = D.beatMs, u = units.hero, e = units.enemy, at = (b) => T + b * B, ok = () => alive() && my === tok, tall = K.tall(), n = plan.hits.length - 1;
    const mid = L.W * (tall ? 0.52 : 0.54) - L.enemyX; // centre stage: room on both sides of her for the hero
    S = { ex: 0, kx: 0, ey: 0, eyT: 0, rot: 0, rotT: 0, lift: X.lift * q, air: 0, held: false, count: 0, shown: 0, fan: [] }; const Z = S; K.cam({ z: 1.05, x: L.W / 2 });
    await until(at(0.9)); if (!ok()) return;
    // ---- 1. the sky answers, she steps back into the light, the name
    $('stage').classList.add('encore'); $('stage').style.setProperty('--enc', X.color); $('sky').dataset.n = tier; $('sun').dataset.n = tier; e.hit = (e.hit || 0) + 1; e.sx = e.sy = 1; const ex0 = e.x, ey0 = e.y, er0 = e.rot, hx0 = u.x, back = tall ? -10 : -30 * q;
    const sky0 = +$('sky').style.opacity || 0, sun0 = sky0 ? 58 : 120; // version K: the sky is already on its way
    tween(B * 1.6, (p) => { $('sky').style.opacity = lerp(sky0, X.sky, p).toFixed(3); }); tween((plan.first - 1) * B, (p) => { $('sun').style.transform = `translate(-50%,${(sun0 - sun0 * p).toFixed(1)}%)`; }, out3); tween(300, (p) => { e.x = ex0 * (1 - p); e.y = ey0 * (1 - p); e.rot = er0 * (1 - p); }, out3); set(e, 'recoil');
    ghost(u.pose, u.x, u.y, false, 320); set(u, 'recoil'); u.dash = false; tween(B * 0.7, (p) => { u.x = lerp(hx0, back, p); u.y = -110 * q * Math.sin(p * Math.PI); u.rot = 0; u.glow = p; }, out3).then(() => { if (ok()) { set(u, 'charge'); ring(L.heroX + u.x, L.groundY, 20, 260 * q, X.color, 420, 9 * q, 0.22); } });
    const title = Math.min(3.2, plan.first - 1.8) * B; until(at(1.2)).then(() => ok() && K.title(X.name, tier, title));
    for (let b = 2; b < plan.first - 0.6; b++) until(at(b)).then(() => { if (!ok()) return; const [x, y] = K.chest(u); ring(x, y, 40 * q, (180 + 50 * tier) * q, X.color, 380, 8 * q); spark(x, y, 10 + 6 * tier, X.color, 500 * q, 600, -300); K.kick(0.02 + 0.008 * tier); });
    // from 4 up: blades of light open behind her like a fan, one every half beat
    if (tier >= 4) { const N = 8, t0 = at(2), hold = at(plan.last) - t0; for (let i = 0; i < N; i++) Z.fan.push({ on: t0 + (i * (plan.first - 2.6) * B) / N, gone: false, an: lerp(-1.25, 1.25, i / (N - 1)) });
      until(t0).then(() => ok() && addFx(hold, () => { if (S !== Z) return; const cx = L.heroX + back, cy = L.groundY - 330 * q; for (const f of Z.fan) { const a = cl((now() - f.on) / 160); if (a <= 0 || f.gone) continue; const r = (tall ? 200 : 250) * q, z = 1 + 0.04 * Math.sin(now() / 130 + f.an * 4); blade(K.g, cx + Math.sin(f.an) * r * 0.62 * z, cy - Math.cos(f.an) * r * 0.62 * z, 210 * q * out3(a), f.an, X.glow, 0.85 * a); } })); }
    // ---- 2. the blows
    let side = false;
    for (const [i, h] of plan.hits.entries()) {
      if (h.last) break; const pose = POSES[(i + (tier === 2 ? 1 : 0)) % POSES.length], t = at(h.b), up = tier === 2 ? 0 : 1; side = i === 0 ? false : !side; const flip = side;
      await until(t - 70); if (!ok()) return;
      if (i === 0) { ghost('charge', u.x, 0, false, 420); Z.held = true; Z.ex = 0; Z.air = up; tween(260, (p) => { Z.ex = mid * p; }, out3); hud(tier, X); } else ghost(POSES[(i - 1 + (tier === 2 ? 1 : 0)) % POSES.length], u.x, u.y, u.sx < 0, 260 + 40 * tier, 0.5);
      if (i === 0) Z.ex = mid * 0.5; place(pose, flip, i ? Z.ey * 0.8 : 0); set(u, 'windup'); u.glow = 0.7;
      await until(t); if (!ok()) return;
      if (i === 0) Z.ex = mid; place(pose, flip, i || !up ? Math.min(0, Z.ey * 0.85) : 0); set(u, pose); e.flash = 0.55; tween(170, (p) => { e.flash = 0.55 * (1 - p); }); set(e, 'recoil');
      const f = i / n, [x, y] = [L.enemyX + Z.ex, L.groundY + Z.ey - 250 * q], dir = flip ? -1 : 1; Z.kx = dir * (26 + 20 * f) * q; Z.eyT = -Z.lift * (0.75 + 0.35 * ((i % 3) / 2)); Z.rotT = dir * (up ? 9 + 7 * f : 5);
      slash(x, y, (120 + 60 * f) * q, flip ? 0.9 : 2.2, flip ? 5 : -1.6, X.color); burst(x, y, '#fff', 8, (90 + 60 * f) * q, q); spark(x, y, 16 + 4 * tier, X.color, (600 + 300 * f) * q, 460, 700); ring(x, y, 20 * q, (130 + 110 * f) * q, h.hard > 6 ? '#fff' : X.color, 340, (7 + h.hard) * q);
      if (tier >= 4) { const b = Z.fan.find((z) => !z.gone); if (b && i % (tier === 5 ? 2 : 1) === 0) { b.gone = true; const an = -dir * (0.7 + 0.5 * Math.random()), sx = x - Math.sin(-an) * 700 * q, sy = y - Math.cos(an) * 700 * q; addFx(230, (p) => { const z = out3(cl(p * 2.4)); blade(K.g, lerp(sx, x, z), lerp(sy, y + 60 * q, z), 330 * q, an, X.glow, p < 0.45 ? 1 : 1 - (p - 0.45) / 0.55); }); } }
      if (tier === 5 && i > n * 0.35) for (const k of [1, 2]) { const p2 = POSES[(i + k * 2) % 5], off = (u.reach[p2] * u.base + 105 + 120 * k) * L.size, fl = k === 1 ? !flip : flip; ghost(p2, L.enemyX + Z.ex - L.heroX + (fl ? off : -off), Z.ey * (0.5 + 0.4 * k), fl, 300, 0.75); }
      K.shake(4 + 6 * f + (h.hard > 6 ? 5 : 0)); K.kick(0.02 + 0.03 * f); K.hold(h.hard > 6 ? 30 : 0); Z.count += h.dmg; onHit(h.dmg, false); K.heat(0.4 + 0.6 * f);
      K.pop(x + dir * 120 * q, y - (90 + 30 * (i % 3)) * q, String(h.dmg), X.color, (40 + 10 * f) * (tall ? 1.1 : 1), 480);
    }
    // ---- 3. the held breath: she rises, everything goes dark and quiet
    const hush = at(plan.last) - now(), top = -(tier === 2 ? 90 : 105 + 9 * tier) * q; ghost(u.pose, u.x, u.y, u.sx < 0, 300); Z.eyT = tier === 2 ? 0 : -Z.lift * 0.75; Z.rotT = 0; Z.air = 0.4; const x0 = u.x, y0 = u.y, x1 = L.enemyX + mid - L.heroX - (tall ? 175 : 235) * q;
    await until(now() + 110); if (!ok()) return; set(u, 'leap'); u.sx = 1; K.heat(0); K.cam({ z: tier >= 4 ? 1 : 1.03, x: L.W / 2 });
    tween(hush * 0.45, (p) => { u.x = lerp(x0, x1, p); u.y = lerp(y0, top, p); u.glow = 0.7 + 0.3 * p; }, out3); tween(hush * 0.6, (p) => { $('dim').style.opacity = (0.45 * p).toFixed(3); });
    const [hx, hy] = [L.heroX + x1 + 5 * q, L.groundY + top - 400 * q], ey = () => L.groundY + Z.ey - 230 * q;
    if (tier >= 3) { const big = { 3: 420, 4: 720, 5: 1250 }[tier] * q, ms = hush - 110; // light gathers into the blade over her hands, then comes down on the beat
      addFx(ms + 130, (p) => { if (S !== Z) return; const t = p * (ms + 130), grow = out3(cl(t / (ms * 0.7))), fall = in2(cl((t - ms + 150) / 150)), an = lerp(tall ? -0.75 : -0.98, 2.2, fall); K.g.save(); K.g.translate(lerp(hx, hx + 60 * q, fall), lerp(hy, ey(), fall)); K.g.rotate(an); blade(K.g, 0, -big * grow, big * grow, Math.PI, X.glow, cl(1 - (t - ms) / 130)); K.g.restore(); });
      for (let i = 0; i < (reduce ? 6 : 16 + 10 * tier); i++) { const a = Math.random() * 6.28, r = (260 + 420 * Math.random()) * q, d = Math.random() * ms * 0.6; addFx(ms * 0.95, (p) => { const z = cl((p * ms - d) / (ms * 0.35)); if (z <= 0 || z >= 1) return; const k = 1 - in2(z), x = hx + Math.cos(a) * r * k, y = hy + Math.sin(a) * r * k; K.g.globalAlpha = z; K.g.strokeStyle = i % 3 ? X.color : '#fff'; K.g.lineWidth = 4 * q; K.g.lineCap = 'round'; K.g.beginPath(); K.g.moveTo(x, y); K.g.lineTo(x + Math.cos(a) * 34 * q * k, y + Math.sin(a) * 34 * q * k); K.g.stroke(); }); } }
    // ---- 4. the last blow
    const last = plan.hits[n]; await until(at(last.b)); if (!ok()) return; const cx = L.enemyX + mid, cy = L.groundY - 250 * q;
    ghost('leap', u.x, u.y, false, 360, 0.7); set(u, 'slam'); place('slam', false, 0); u.glow = 0.5; Z.eyT = Z.ey = 0; Z.air = 0; Z.rotT = Z.rot = 13; Z.kx = 70 * q; set(e, 'recoil'); e.flash = 0.2; tween(260, (p) => { e.flash = 0.2 * (1 - p); }); K.clear(1100);
    tween(500, (p) => { $('dim').style.opacity = (0.45 * (1 - p)).toFixed(3); }); K.shake(20 + 6 * tier); K.kick(reduce ? 0 : 0.14 + 0.045 * tier); K.hold(reduce ? 0 : 60 + 35 * tier); K.heat(1); K.cam({ z: 1.06, x: cx - 60 * q }); speedLines(cx, cy, 0.5 + 0.08 * tier);
    glowFlash(cx + 60 * q, cy, (200 + 45 * tier) * q, 0.28, 300); burst(cx, cy, X.color, 22, (200 + 34 * tier) * q, 1.2 * q); spark(cx, cy, 60 + 25 * tier, X.color, (1300 + 200 * tier) * q, 900, 800); spark(cx, L.groundY - 10, 30 * tier, '#fff', 1300 * q, 1000, 1500);
    for (let i = 0; i < tier; i++) ring(cx, L.groundY - 6, 40 * q, (380 + 230 * i) * q, i % 2 ? '#fff' : X.color, 600 + 170 * i, (24 - 3 * i) * q, 0.24); for (let i = 1; i < tier; i++) ring(cx, cy, 50 * q, (330 + 240 * i) * q, i % 2 ? X.color : '#fff', 560 + 180 * i, 16 * q);
    // columns of light run out from the blow, one pair each half beat
    softPillar(cx + 40 * q, L.groundY + 8, X.glow); for (let i = 1; i < tier; i++) K.wait(110 * i).then(() => { if (!ok()) return; for (const s of tier > 2 ? [-1, 1] : [1]) softPillar(cx + s * (150 + 175 * i) * q, L.groundY + 8, X.glow); K.shake(8 + 3 * tier); });
    Z.count = plan.total; Z.shown = Math.min(Z.shown, plan.total); onHit(last.dmg, true); tally().classList.remove('end'); void tally().offsetWidth; tally().classList.add('end');
    // ---- 5. the light goes, she stands
    await until(at(plan.end - 1.6)); if (!ok()) return; tween(B * 1.5, (p) => { $('sky').style.opacity = (X.sky * (1 - p)).toFixed(3); $('sun').style.opacity = 1 - p; }); K.heat(0); Z.rotT = 0;
    tween(B * 1.4, (p) => { Z.ex = mid * (1 - p); }); const ux = u.x; tween(B, (p) => { u.x = lerp(ux, 0, out3(p)); u.y = -90 * L.size * Math.sin(p * Math.PI); u.glow = 0.5 * (1 - p); }); set(u, 'recoil');
    await until(at(plan.end)); if (!ok()) return; Object.assign(u, { x: 0, y: 0, rot: 0, sx: 1, glow: 0 }); set(u, 'idle'); Object.assign(e, { x: 0, y: 0, rot: 0 }); clean(); $('sun').style.opacity = 1; K.cam(null); if (!e.down) set(e, 'idle');
  }
  return { play, frame, stop: () => { stop(); $('sun').style.opacity = 1; }, get on() { return !!S; } };
}
