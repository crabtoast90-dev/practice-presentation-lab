// The birth: shapes flicker inside the light, the species bursts out, then its genes land one at a time. Tap to hurry it along.
import { GRADES, RARITY, SPECIES, STATS } from './data.js';
import { RARE_COLOR, artOf, portrait } from './art.js';

const TIME = { gather: 1.5, flicker: 1.7, show: 1.5, spin: 0.75, gap: 0.35 };
export function playBirth(b, { play, done }) {
  const box = document.createElement('div'); box.id = 'birth'; const S = SPECIES[b.animal.kind], col = RARE_COLOR[S.rarity];
  box.innerHTML = `<canvas class="fxc"></canvas><div class="beastbox"><canvas></canvas></div><h1></h1><div class="sub"></div><div class="slots">${STATS.map((s, i) => `<div class="slot"><span class="t${i}">${s.name}</span><br><span class="g">?</span><small></small></div>`).join('')}</div><div class="foot"></div>`; document.body.append(box);
  const fxc = box.querySelector('.fxc'), pic = box.querySelector('.beastbox canvas'), h1 = box.querySelector('h1'), sub = box.querySelector('.sub'), slots = [...box.querySelectorAll('.slot')], foot = box.querySelector('.foot');
  const shapes = b.preview.list.map((x, i) => (x.kind === b.animal.kind ? b.animal : { id: 9500 + i + b.animal.id * 10, kind: x.kind, genes: [0, 0, 0, 0], look: { hue: 0, light: 0.5, pattern: 0.5, size: 0.5 } })); for (const a of shapes) artOf(a);
  let t = 0, flash = 0, phase = 'gather', gi = -1, gt = 0, fast = 1, dark = true, now = shapes[0], swap = 0, spin = 0, finished = false; const parts = []; sub.textContent = b.preview.loose ? 'Not enough traits for a recipe...' : 'The brew takes hold...';
  function burst(n, c, x = 0.5, y = 0.36, v = 1) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, s = (120 + Math.random() * 420) * v; parts.push({ x, y, dx: 0, dy: 0, vx: Math.cos(a) * s, vy: Math.sin(a) * s, l: 0, m: 0.5 + Math.random() * 0.9, c }); } }
  function reveal() { phase = 'show'; t = 0; dark = false; now = b.animal; flash = 1; burst(60 + S.rarity * 50, col); h1.textContent = S.name; h1.style.color = col; sub.innerHTML = `${RARITY[S.rarity]}${b.fresh ? ' · <span style="color:#FFE27A">New species discovered!</span>' : ''}`; play(S.rarity > 1 ? 'win' : 'sword_strike'); }
  function nextGene() { gi++; gt = 0; if (gi > 3) return finish(); slots[gi].classList.add('on'); play('spell_windup'); }
  function land() { const g = b.animal.genes[gi], el = slots[gi], c = el.querySelector('.g'), od = b.odds.genes[gi], likely = od.indexOf(Math.max(...od)); c.textContent = GRADES[g]; c.className = 'g g' + GRADES[g]; el.classList.add('done'); if (g === 3) { el.classList.add('top'); burst(70, '#FFC83D', (gi + 0.5) / 4 * 0.5 + 0.25, 0.78, 0.8); } el.querySelector('small').textContent = g > likely ? 'Better than expected!' : g < likely ? 'Slipped a grade' : od.from === 'cards' ? 'From your cards' : 'From ' + b.offer.animal.name; play(g === 3 ? 'win' : g > likely ? 'spell_cast' : g < likely ? 'flinch' : 'palm_strike'); gt = -TIME.gap; }
  function finish() { if (finished) return; finished = true; phase = 'end'; sub.innerHTML = `Meet <b style="color:#FFE27A">${b.animal.name}</b>, child of ${b.offer.animal.name}${b.animal.genes.includes(3) ? '. An S grade shows as gold' : ''}`; foot.innerHTML = '<button class="go" data-done>Into the zoo</button>'; foot.querySelector('button').onclick = (e) => { e.stopPropagation(); play('button'); box.remove(); done(); }; foot.querySelector('button').focus({ preventScroll: true }); }
  box.addEventListener('click', () => { fast = 4; });
  function draw(dt) {
    const w = innerWidth, h = innerHeight, d = Math.min(1.5, devicePixelRatio || 1); if (fxc.width !== Math.round(w * d)) { fxc.width = Math.round(w * d); fxc.height = Math.round(h * d); } const g = fxc.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); const r = pic.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height * 0.55, big = Math.min(w, h) * 0.32;
    const heat = phase === 'gather' ? t / TIME.gather * 0.5 : phase === 'flicker' ? 0.5 + t / TIME.flicker * 0.5 : 0.35; g.globalCompositeOperation = 'lighter'; const gr = g.createRadialGradient(cx, cy, 0, cx, cy, big * (0.7 + heat)); const lit = phase === 'gather' || phase === 'flicker' ? '150,170,255' : '110,130,255'; gr.addColorStop(0, `rgba(${lit},${0.75 * heat})`); gr.addColorStop(1, 'rgba(60,80,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    if (phase === 'gather' || phase === 'flicker') for (let i = 0; i < b.preview.list[0] && 0; i++); if (phase === 'gather' || phase === 'flicker') { const T = phase === 'gather' ? t : TIME.gather + t, n = 26; for (let i = 0; i < n; i++) for (const s of [0, Math.PI]) { const p = i / n, a = p * 9 + T * (3 + heat * 5) + s, x = cx + (p - 0.5) * big * 2.4 * (1 - heat * 0.35), y = cy + Math.sin(a) * big * 0.42 * (1 - heat * 0.3), z = Math.cos(a); g.globalAlpha = (0.35 + 0.3 * z) * Math.min(1, T * 2); g.fillStyle = ['#FF8A5C', '#58C8F0', '#7DD069', '#C99BFF'][i % 4]; g.beginPath(); g.arc(x, y, 5 + 3 * z, 0, 6.3); g.fill(); } }   // the double strand winding up
    g.globalAlpha = 1; for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i]; p.l += dt; if (p.l > p.m) { parts.splice(i, 1); continue; } p.vy += 380 * dt; p.vx *= 1 - 1.5 * dt; p.dx += p.vx * dt; p.dy += p.vy * dt; g.globalAlpha = 1 - p.l / p.m; g.fillStyle = p.c; const x = p.x * w + p.dx, y = p.y * h + p.dy; g.fillRect(x - 3, y - 3, 6, 6); }
    g.globalCompositeOperation = 'source-over'; if (flash > 0) { g.globalAlpha = Math.min(1, flash); g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.globalAlpha = 1; }
    pic.style.opacity = phase === 'gather' ? Math.max(0, t / TIME.gather - 0.3) : 1; const sc = phase === 'show' ? 1 + 0.25 * Math.max(0, 1 - t * 4) : phase === 'flicker' ? 0.82 + 0.1 * Math.sin(t * 22) : 1; pic.style.transform = `scale(${sc})`; portrait(pic, now, clock, { red: false, dark: dark ? '#E9EEFF' : false, anim: phase === 'show' && t < 1.2 && !dark ? 'attack' : 'idle' });
  }
  let clock = 0;
  function tick(dt) {
    dt *= fast; clock += dt; t += dt; flash = Math.max(0, flash - dt * 2.2);
    if (phase === 'gather' && t > TIME.gather) { phase = 'flicker'; t = 0; play('spell_windup'); }
    else if (phase === 'flicker') { swap -= dt; if (swap <= 0) { swap = Math.max(0.07, 0.3 - t * 0.14); now = shapes[(shapes.indexOf(now) + 1) % shapes.length]; } if (t > TIME.flicker) reveal(); }
    else if (phase === 'show' && t > TIME.show) { phase = 'genes'; nextGene(); }
    else if (phase === 'genes') { gt += dt; if (gi < 4 && !slots[gi]?.classList.contains('done')) { spin -= dt; if (spin <= 0) { spin = 0.07; const o = b.odds.genes[gi], can = o.map((p, i) => (p > 0.004 ? i : -1)).filter((i) => i >= 0), k = can[Math.floor(Math.random() * can.length)], c = slots[gi].querySelector('.g'); c.textContent = GRADES[k]; c.className = 'g g' + GRADES[k]; } if (gt > TIME.spin) land(); } else if (gt > 0) nextGene(); }
    draw(dt);
  }
  return { tick, state: () => ({ phase, gene: gi, finished }) };
}
