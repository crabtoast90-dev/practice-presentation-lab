// Getting in, the picture: the floor plan from above. On a phone held upright the whole plan is turned a quarter.
import { SNEAK } from './data.js'; import { h, $, run, load, canvas, sleep, tell, button } from './ui.js'; import { audio } from './audio.js';
import * as R from './sneak.js';
const NAMES = { porter: 'the porter', patrol: 'the patrol', desk: 'the guard at the monitors' };
export async function play(s, root) {
  const img = await load('plan'), c = canvas('plan'), goal = h('p.goal'), left = h('p.count'), eyes = h('p.eyes'), news = h('p.news', { ariaLive: 'polite' });
  const wait = button('Wait', () => go(s.me.x, s.me.y), { cls: 'wait', note: 'or space bar', sound: 'none' });
  root.append(h('div.board', {}, c), h('aside.side', {}, h('h2', {}, 'Getting in'), goal, h('div.nums', {}, left, eyes), news, wait));
  let tall = false, K = 40, ox = 0, oy = 0, from = null, t0 = 0, flash = 0, done; const over = new Promise((r) => { done = r; });
  const spot = (x, y) => (tall ? [ox + (R.H - 1 - y + .5) * K, oy + (x + .5) * K] : [ox + (x + .5) * K, oy + (y + .5) * K]);
  const cellAt = (px, py) => { const a = Math.floor((px - ox) / K), b = Math.floor((py - oy) / K); return tall ? [b, R.H - 1 - a] : [a, b]; };
  const turn = (dx, dy) => (tall ? [-dy, dx] : [dx, dy]);
  const mix = (a, b, k) => a + (b - a) * k;
  function draw(now) {
    const [x, w, hh] = c.fit(); tall = hh > w; K = tall ? Math.min(w / R.H, hh / R.W) : Math.min(w / R.W, hh / R.H); const pw = (tall ? R.H : R.W) * K, ph = (tall ? R.W : R.H) * K; ox = (w - pw) / 2; oy = (hh - ph) / 2;
    if (img) { x.save(); if (tall) { x.translate(ox + pw, oy); x.rotate(Math.PI / 2); x.drawImage(img, 0, 0, ph, pw); } else x.drawImage(img, ox, oy, pw, ph); x.restore(); }
    const k = from ? Math.min(1, (now - t0) / 170) : 1, e = 1 - (1 - k) ** 3;
    if (s.plan) for (const g of s.guards) { const L = R.routeOf(g.id); x.beginPath(); L.forEach((p, i) => { const [a, b] = spot(p.x, p.y); if (i) x.lineTo(a, b); else x.moveTo(a, b); }); x.closePath(); x.strokeStyle = 'rgba(158,200,235,.75)'; x.lineWidth = 2; x.setLineDash([5, 6]); x.stroke(); x.setLineDash([]); const n = R.step(g.hold ? R.guardAt(g, g.i - g.way) : g); for (const q of R.cone(n)) { const [a, b] = spot(q.x, q.y); x.strokeStyle = 'rgba(240,180,95,.5)'; x.lineWidth = 1; x.strokeRect(a - K / 2 + 4, b - K / 2 + 4, K - 8, K - 8); } }
    else for (const g of s.guards) for (const i of s.known[g.id]) { const p = R.routeOf(g.id)[i], [a, b] = spot(p.x, p.y); x.fillStyle = 'rgba(158,200,235,.5)'; x.beginPath(); x.arc(a, b, 2.4, 0, 7); x.fill(); }
    for (const g of s.guards) for (const q of R.cone(g)) { const [a, b] = spot(q.x, q.y), d = Math.abs(q.x - g.x) + Math.abs(q.y - g.y); x.fillStyle = `rgba(246,178,84,${(.44 - d * .05) * e})`; x.fillRect(a - K / 2, b - K / 2, K, K); }
    const T = s.copied < SNEAK.copy ? [[12, 1], [12, 2]] : [[R.EXIT.x, R.EXIT.y]], pulse = .5 + .5 * Math.sin(now / 380); for (const [a, b] of T) { const [p, q] = spot(a, b); x.strokeStyle = `rgba(190,226,255,${.45 + .5 * pulse})`; x.lineWidth = 2.5; x.strokeRect(p - K / 2 + 3, q - K / 2 + 3, K - 6, K - 6); }
    if (!s.over) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (R.canGo(s, s.me.x + dx, s.me.y + dy)) { const [a, b] = spot(s.me.x + dx, s.me.y + dy); x.strokeStyle = 'rgba(255,255,255,.8)'; x.lineWidth = 1.5; x.beginPath(); x.arc(a, b, K * .13, 0, 7); x.stroke(); }
    s.guards.forEach((g, i) => { const o = from?.guards[i] ?? g; body(x, mix(o.x, g.x, e), mix(o.y, g.y, e), g.dx, g.dy, '#e2a552', '#3a2a18'); if (g.hold) { const [a, b] = spot(g.x, g.y); x.fillStyle = '#ffdca0'; x.font = `600 ${K * .5}px Antonio`; x.textAlign = 'center'; x.fillText('?', a, b - K * .5); } });
    const m = from?.me ?? s.me; const [fx, fy] = from && (m.x !== s.me.x || m.y !== s.me.y) ? [s.me.x - m.x, s.me.y - m.y] : s.face ?? [1, 0]; s.face = [fx, fy]; const [mx, my] = spot(mix(m.x, s.me.x, e), mix(m.y, s.me.y, e)); x.strokeStyle = flash > now ? '#ff6a5a' : '#eaf4ff'; x.lineWidth = 2; x.beginPath(); x.arc(mx, my, K * .46, 0, 7); x.stroke(); body(x, mix(m.x, s.me.x, e), mix(m.y, s.me.y, e), fx, fy, '#dfe8f2', '#4a2a26');
  }
  function body(x, gx, gy, dx, dy, coat, hair) { const [a, b] = spot(gx, gy), [u, v] = turn(dx, dy); x.save(); x.translate(a, b); x.rotate(Math.atan2(v, u)); x.shadowColor = 'rgba(0,0,0,.7)'; x.shadowBlur = K * .2; x.fillStyle = coat; x.beginPath(); x.ellipse(0, 0, K * .16, K * .33, 0, 0, 7); x.fill(); x.shadowBlur = 0; x.fillStyle = hair; x.beginPath(); x.arc(0, 0, K * .17, 0, 7); x.fill(); x.fillStyle = '#f0cfb0'; x.beginPath(); x.arc(K * .09, 0, K * .09, 0, 7); x.fill(); x.restore(); }
  function say() { goal.textContent = s.copied >= SNEAK.copy ? 'Copied. Now leave by the guest lift, like a guest.' : R.at(s.me.x, s.me.y) === 'O' ? `At the monitors. Wait here ${SNEAK.copy - s.copied} more turn${SNEAK.copy - s.copied > 1 ? 's' : ''} to copy.` : 'Reach the monitors in the security office.'; left.replaceChildren(h('b', {}, String(SNEAK.moves - s.turn)), ' moves left'); left.classList.toggle('low', SNEAK.moves - s.turn < 10); eyes.replaceChildren(h('b', {}, `${s.seen}/${SNEAK.strikes}`), ' seen'); eyes.classList.toggle('low', s.seen > 0); }
  let mine = false;
  function go(x, y) { if (s.over || mine || !R.canGo(s, x, y)) return; const was = { me: { ...s.me }, guards: s.guards }; const ev = R.act(s, x, y); from = was; t0 = performance.now(); audio.play(ev.copied ? 'copy' : 'step'); news.textContent = ''; if (ev.seenBy) { flash = t0 + 900; audio.play('seen'); news.textContent = `Seen by ${NAMES[ev.seenBy]}. He looks twice: move.`; tell(news.textContent); } say(); if (s.over) { mine = true; sleep(650).then(done); } }
  const key = (e) => { const d = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1], d: [1, 0], a: [-1, 0], s: [0, 1], w: [0, -1], ' ': [0, 0], '.': [0, 0] }[e.key]; if (!d) return; e.preventDefault(); const [dx, dy] = tall ? [d[1], -d[0]] : d; go(s.me.x + dx, s.me.y + dy); };
  c.addEventListener('pointerdown', (e) => { const b = c.getBoundingClientRect(); const [x, y] = cellAt(e.clientX - b.left, e.clientY - b.top); go(x, y); }); addEventListener('keydown', key);
  c.spot = (x, y) => { const b = c.getBoundingClientRect(), [a, d] = spot(x, y); return [a + b.left, d + b.top]; };
  say(); const loop = run(() => draw(performance.now())); await over; loop.stop(); removeEventListener('keydown', key);
}
