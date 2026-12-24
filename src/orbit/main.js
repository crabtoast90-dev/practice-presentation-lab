// The page: choose a matchup and a version, move your planets, start, watch, read what happened.
//   ?m=speed|shield|cannon  ?v=A|B|C|D  ?order=cinder,boreas,... (inner to outer)   ?go starts at once   ?bare hides every control (for recordings)   ?test: the clock moves only on window.__orbit.advance(ms)   ?debug shows frames a second
import { JOBS, LAPS, BEAT, MATCHUPS, MOMENT, SIDE, WORLDS } from './data.js';
import { simulate } from './sim.js';
import { explain } from './explain.js';
import { Playback } from './play.js';
import { View } from './view.js';
import { Sound } from './sound.js';
import { iconSvg } from './icons.js';

const $ = (id) => document.getElementById(id), Q = new URLSearchParams(location.search), TEST = Q.has('test'), BARE = Q.has('bare');
const view = new View($('back'), $('front')), sound = new Sound();
let match, version = 'ABCD'.includes(Q.get('v') || '-') ? Q.get('v') : 'C', order, mode = 'setup', picked, drag = null, fight = null, play = null, paused = false, speed = 1, ready = false;
const kept = {}; // your arrangement, remembered per matchup
const tall = () => innerHeight > innerWidth * 1.05, small = () => innerWidth <= 760 || innerHeight <= 520;
const secs = (ring) => (match.rings.mine[ring]?.lap ?? LAPS[ring] * BEAT).toFixed(1).replace('.0', '');

// ---- words
function output(id, ring) { const j = JOBS[WORLDS[id].job], n = j.out[ring]; return j.growth ? `${j.unit} ${n}, then ${n + j.growth}, ${n + 2 * j.growth}…` : `${j.unit} ${n}`; }
function told(act, landed) { // one action in a sentence, for version D: the deed as it leaves, the result once it lands
  const n = (id) => WORLDS[id].name, a = n(act.id), h = act.hits[0], b = (k) => `${k} building${k === 1 ? '' : 's'}`;
  if (act.job === 'shield') return act.on === act.id ? `${a} shields itself` : `${a} shields ${n(act.on)}`;
  if (act.job === 'repair') return !act.gained ? `${a} has nothing to rebuild` : landed ? `${a} rebuilds ${b(act.gained)} on ${n(act.on)}` : `${a} repairs ${n(act.on)}`;
  if (act.job === 'pulse') return `${a} pulses every enemy planet${landed ? `: ${b(act.hits.reduce((s, x) => s + x.lost, 0))}` : ''}`;
  const deed = `${a} ${{ beam: 'burns', grow: 'strikes', cannon: 'hurls a shot at' }[act.job]} ${n(h.to)}`; if (!landed) return deed;
  return h.dark ? `${deed} and knocks it out` : h.blocked ? `${deed}: the shield stops ${h.blocked}${h.lost ? `, ${b(h.lost)} lost` : ''}` : `${deed}: ${b(h.lost)}`;
}

// ---- modes
function pads() {
  const s = small(), top = tall() && s ? 104 : innerHeight <= 520 ? 42 : 58, panel = mode === 'setup' && !BARE && innerHeight > 520 ? innerHeight - $('card').getBoundingClientRect().top : 0; // the outer ring stays clear of the help panel
  view.layout(order.mine.length, mode === 'setup' ? { top, bottom: BARE ? 20 : innerHeight <= 520 ? 54 : Math.max(s ? 146 : 152, panel + (s ? 12 : 4)) } : { top: (BARE ? 40 : top) + (s ? 36 : 50), bottom: BARE ? (version === 'D' ? 52 : 6) : innerHeight <= 520 ? (version === 'D' ? 40 : 8) : version === 'D' ? (s ? 88 : 104) : s ? 62 : 68 });
  view.paintBack();
}
async function choose(id) { match = MATCHUPS.find((m) => m.id === id) ?? MATCHUPS[0]; order = { mine: kept[match.id] ?? [...match.mine], theirs: match.theirs }; await arrange(); }
async function arrange() {
  mode = 'setup'; play = fight = null; paused = false; picked = null; drag = null; view.clear(); $('end').hidden = true; $('say').textContent = ''; bar(); buttons(); card(); pads();
  const want = match.id; document.body.classList.remove('ready'); ready = false;
  try { await Promise.all([...match.mine, ...match.theirs].map((w) => view.load(w))); } catch (e) { $('wait').textContent = 'A planet did not load. Reload the page to try again.'; throw e; }
  if (match.id !== want) return; ready = true; document.body.classList.add('ready');
}
function begin() {
  if (!ready) return; sound.wake(); fight = simulate(match, order); mode = 'fight'; paused = false; picked = null; view.clear(); $('end').hidden = true; $('say').textContent = '';
  play = new Playback(fight, version, { onfire, onland, onend: finish }); pads(); bar(); buttons(); card(); sound.play('start');
}
function setVersion(v) { version = v; buttons(); if (mode !== 'setup') begin(); }
const pan = (id) => { const p = view.spot?.[id]; return p ? Math.max(-.7, Math.min(.7, (p.x / view.w - .5) * 1.4)) : 0; };
function onfire(a) {
  const { act } = a; view.fired(act); if (version === 'D') $('say').textContent = told(act);
  const n = { grow: 'forge' }[act.job] ?? act.job, power = act.job === 'grow' ? Math.min(1.7, .65 + act.amount * .13) : act.job === 'beam' ? .8 + act.amount * .08 : 1;
  sound.play(n, { gain: power, rate: act.job === 'grow' ? Math.max(.7, 1.15 - act.amount * .05) : 1, pan: pan(act.id) });
}
function onland(a) {
  view.landed(a); bar(); if (version === 'D') $('say').textContent = told(a.act, true); const lost = a.act.hits.reduce((s, h) => s + h.lost, 0), h = a.act.hits.find((x) => x.dark && x.lost) ?? a.act.hits[0]; if (!h) return; const p = { pan: pan(h.to) };
  if (h.dark && h.lost) { sound.play('bighit', { ...p, gain: .8 }); sound.play('dark', p); } else if (a.act.hits.some((x) => x.blocked >= 2)) sound.play('block', p); if (h.dark) return;
  if (lost >= MOMENT.bigHit && a.act.hits.length === 1) sound.play('bighit', { ...p, gain: .85 }); else if (lost) sound.play('hit', { ...p, gain: .7 + lost * .1 });
}
function finish() {
  if (mode !== 'fight') return; mode = 'over'; const e = explain(fight); sound.play(fight.winner === 'mine' ? 'win' : 'lose'); buttons(); if (BARE) return;
  const top = Math.max(...e.table.map((p) => p.worth), 1), side = (p) => SIDE[p.side].color;
  $('end').innerHTML = `<div><h1 class="${fight.winner}">${e.title}</h1><p>${e.line}</p><dl><dt>Did the most</dt><dd>${e.most}</dd><dt>Turning point</dt><dd>${e.turning}</dd><dt>${fight.winner === 'mine' ? 'Why they lost' : 'Why you lost'}</dt><dd>${e.why}</dd></dl>
    <table>${e.table.map((p) => `<tr><td>${iconSvg(p.job, JOBS[p.job].color)}</td><td class="${p.side}">${WORLDS[p.id].name}</td><td><i style="width:${p.worth / top * 100}%;background:${side(p)}"></i></td><td>${p.worth}</td></tr>`).join('')}</table><p class="foot">Buildings knocked out, stopped by a shield, or rebuilt.</p>
    <div class="row"><button class="go" data-act="arrange">Rearrange</button><button data-act="again">Watch again</button>${[...'ABCD'].filter((v) => v !== version).map((v) => `<button data-v="${v}">Watch in ${v}</button>`).join('')}</div></div>`;
  $('end').hidden = false;
}

// ---- the page around the picture
function buttons() {
  $('matches').innerHTML = MATCHUPS.map((m) => `<button data-m="${m.id}" aria-pressed="${m === match}">${m.name}</button>`).join('');
  $('versions').innerHTML = [...'ABCD'].map((v) => `<button data-v="${v}" aria-pressed="${v === version}" aria-label="Version ${v}">${v}</button>`).join('');
  $('controls').innerHTML = mode === 'setup' ? `<button data-act="reset">Reset</button><button class="go" data-act="start">Start</button>` : mode === 'fight' ? `<button data-act="arrange">Rearrange</button><button data-act="pause" aria-pressed="${paused}">${paused ? 'Resume' : 'Pause'}</button><span id="speeds" role="group" aria-label="Speed">${[[.5, '½×'], [1, '1×'], [2, '2×'], [4, '4×']].map(([n, t]) => `<button data-speed="${n}" aria-pressed="${speed === n}" aria-label="${n === .5 ? 'Half' : n} speed">${t}</button>`).join('')}</span>` : '';
  $('mute').innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/>${sound.on ? '<path d="M16.500 9a4 4 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/>' : '<path d="M17 9l5 6M22 9l-5 6"/>'}</svg>`; $('mute').setAttribute('aria-pressed', !sound.on);
  if (BARE) document.body.classList.add('bare'); if (BARE) for (const id of ['top', 'controls']) $(id).hidden = true;
}
function bar() {
  $('score').hidden = mode === 'setup'; if (!fight) return; const full = (s) => fight.order[s].reduce((n, id) => n + WORLDS[id].hp, 0), now = play.score ?? { mine: full('mine'), theirs: full('theirs') }, most = Math.max(full('mine'), full('theirs'));
  $('nMine').textContent = now.mine; $('nTheirs').textContent = now.theirs; $('barMine').style.width = now.mine / most * 49 + '%'; $('barTheirs').style.width = now.theirs / most * 49 + '%';
}
function card() {
  $('card').hidden = mode !== 'setup' || BARE; if (mode !== 'setup') return;
  if (!picked) { $('card').innerHTML = `${iconSvg(WORLDS[match.mine.find((i) => match.hint.startsWith(WORLDS[i].name))].job, '#eef2ff')}<h2>Arrange your planets</h2><p>Drag a planet to another ring, or tap it and then tap a ring. Tap any planet to see what it does.</p><p class="lore">${match.hint}</p>`; return; }
  const w = WORLDS[picked], j = JOBS[w.job], mine = order.mine.includes(picked), ring = (mine ? order.mine : order.theirs).indexOf(picked);
  $('card').innerHTML = `${iconSvg(w.job, j.color)}<h2>${w.name}<small>${w.type}, ${w.hp} buildings${mine ? '' : ', enemy'}</small></h2><p>${j.does}. ${mine ? 'On this ring' : 'There'}: ${secs(ring)} s a lap, ${output(picked, ring)}${j.growth ? '' : '.'}</p><p class="lore">${w.lore}</p>`;
}
function rings(g) { // the picked planet's numbers on every ring
  if (mode !== 'setup' || !picked || !order.mine.includes(picked) || BARE) return; const [cx, cy] = view.hub.mine, at = drag?.moved ? drag.ring : order.mine.indexOf(picked), size = small() ? 11 : 14;
  for (let r = 0; r < view.rings; r++) { const y = cy - view.radius(r), text = `${secs(r)} s a lap · ${output(picked, r)}`, on = r === at; g.font = `${on ? 700 : 600} ${size}px Figtree, system-ui, sans-serif`; const w = g.measureText(text).width + size * 1.4, h = size * 1.75, x = Math.max(6, cx - w / 2); g.fillStyle = on ? '#e9eeff' : 'rgba(16,20,40,.94)'; g.beginPath(); g.roundRect(x, y - h / 2, w, h, 6); g.fill(); g.fillStyle = on ? '#0b0e1c' : JOBS[WORLDS[picked].job].color; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(text, x + size * .7, y + 1); }
}
function move(id, ring) { const m = [...order.mine], i = m.indexOf(id); if (ring == null || ring === i) return; [m[i], m[ring]] = [m[ring], m[i]]; order = { ...order, mine: m }; kept[match.id] = m; sound.play('hit', { gain: .8 }); }

document.addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return; sound.wake(); const { m, v, act } = b.dataset;
  if (m) choose(m); else if (v) setVersion(v); else if (b.id === 'mute') { sound.toggle(); buttons(); }
  else if (act === 'start' || act === 'again') begin(); else if (act === 'arrange') arrange(); else if (act === 'reset') { delete kept[match.id]; choose(match.id); }
  else if (act === 'pause') { paused = !paused; buttons(); } if (b.dataset.speed) { speed = +b.dataset.speed; buttons(); }
});
addEventListener('keydown', (e) => { if (e.code === 'Space' && mode === 'fight' && e.target.tagName !== 'BUTTON') { e.preventDefault(); paused = !paused; buttons(); } });
const front = $('front');
front.addEventListener('pointerdown', (e) => {
  sound.wake(); if (mode !== 'setup' || !ready) return; const p = view.planetAt(e.clientX, e.clientY);
  if (p) { const same = picked === p.id; if (p.side === 'mine') { drag = { id: p.id, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, moved: false, ring: p.ring, was: picked, same }; front.setPointerCapture(e.pointerId); } else { picked = same ? null : p.id; card(); } return; }
  const ring = view.ringAt(e.clientX, e.clientY); if (picked && order.mine.includes(picked) && ring != null) move(picked, ring); else picked = null; card();
});
front.addEventListener('pointermove', (e) => { if (!drag) return; drag.x = e.clientX; drag.y = e.clientY; if (!drag.moved && Math.hypot(drag.x - drag.x0, drag.y - drag.y0) > 8) { drag.moved = true; picked = drag.id; card(); } if (drag.moved) drag.ring = view.ringAt(drag.x, drag.y); });
const drop = (e) => { if (!drag) return; const d = drag; drag = null; if (d.moved) { if (e.type === 'pointerup') move(d.id, d.ring); } else if (d.was && d.was !== d.id && order.mine.includes(d.was)) { move(d.was, order.mine.indexOf(d.id)); picked = d.was; } else picked = d.same ? null : d.id; card(); };
front.addEventListener('pointerup', drop); front.addEventListener('pointercancel', drop);
addEventListener('resize', () => { view.resize(); pads(); });

// ---- the clock
let last = performance.now(), frames = [], still = null;
function frame(dt) {
  if (mode === 'fight' && !paused) { play.step(dt, speed); if (version === 'D' && play && !play.solo) $('say').textContent = ''; }
  if (!order || !ready) return; if (mode === 'setup' && !still) still = null;
  const setup = mode === 'setup', state = setup ? [...order.mine, ...order.theirs].map((id) => ({ id, hp: WORLDS[id].hp, shield: 0, dark: false })) : play.shown;
  view.draw({ version, order, match, t: setup ? 0 : play.t, state, setup, picked, drag, live: setup ? [] : play.live, moment: play?.moment ?? null, solo: play?.solo ?? null, over: !setup && play.tail > .15 ? fight.winner : null }, paused ? 0 : dt * (setup ? 1 : Math.min(1, speed))); rings(view.g);
}
function loop(now) { const dt = Math.min(.05, (now - last) / 1000); last = now; if (!TEST) frame(dt); if (Q.has('debug')) { frames.push(now); frames = frames.filter((x) => now - x < 1000); view.g.fillStyle = '#fff'; view.g.font = '12px monospace'; view.g.textAlign = 'left'; view.g.fillText(frames.length + ' fps', 10, innerHeight - 10); } requestAnimationFrame(loop); }
window.__orbit = {
  get ready() { return ready; }, sound, view, begin, arrange, explain: () => fight && explain(fight), get fight() { return fight; },
  state: () => ({ mode, version, match: match.id, order: order.mine, t: play?.t ?? 0, real: play?.real ?? 0, acted: play?.next ?? 0, total: fight?.acts.length ?? 0, paused, speed, picked, moment: play?.moment?.kind ?? null, live: play?.live.length ?? 0, winner: fight?.winner ?? null, score: play?.score ?? null, sounds: sound.log }),
  where: (id) => { const p = view.spot[id]; return p && [p.x, p.y]; }, ringSpot: (r) => { const [x, y] = view.hub.mine; return [x - view.radius(r) * .7071, y + view.radius(r) * .7071]; },
  advance: (ms, step = 1000 / 60) => { for (let k = 0; k < ms - 1e-6; k += step) frame(Math.min(step, ms - k) / 1000); },
};
if (Q.get('order')) { const m = MATCHUPS.find((x) => x.id === Q.get('m')) ?? MATCHUPS[0], o = Q.get('order').split(','); if ([...o].sort().join() === [...m.mine].sort().join()) kept[m.id] = o; }
await choose(Q.get('m') ?? MATCHUPS[0].id); if (Q.has('go')) begin(); requestAnimationFrame(loop);
