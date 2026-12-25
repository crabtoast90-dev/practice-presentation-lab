// The page of the space 4X prototype: start, star map, orders, the rival's cuts, results. Numbers are in data.js, rules in rules.js, the rival's choices in rival.js, the reveal in reveal.js.
// Hooks: ?mode=alone|rival (skips the start), ?seed=N, ?taste=heat|water|light|shadow, ?turn=N (plays itself that far), ?new (the three new worlds before their footage), ?test (nothing moves unless __space.advance(ms)), ?q=high|mid|low, ?debug.
import { Stage } from '../planets/stage.js';
import { Sound } from '../planets/sound.js';
import { SOUND } from '../planets/sounds.js';
import { RARITY } from '../planets/worlds.js';
import { GAME as G, WORLDS, byId, SIGNALS } from './data.js';
import * as R from './rules.js';
import { think, worth } from './rival.js';
import { makeReveal, HTML, clipFiles } from './reveal.js';
import { S_, P_, SUP, PRO, fxWords, gain } from './words.js';
import { CLIPS } from '../planets/clip-home.js';

const q = new URLSearchParams(location.search), $ = (s, r = document) => r.querySelector(s), test = q.has('test'), ui = $('#ui'), RIV = G.rival.name, plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const stage = new Stage($('#cv')), sound = new Sound(SOUND), foe = think({ taste: 'state' });
let S = null, mode = 'start', open = null, ship = null, pics = {}, mapAmb = null, tMap = 0, fps = 60, again = false, busy = false, news = '', kind = 'rival', timers = [];
const later = (ms, f) => timers.push({ ms, f });

ui.innerHTML = `
<section id="sky" aria-label="Star map" hidden><svg id="routes" aria-hidden="true"></svg><div id="dots"></div><div id="ships"></div></section>
<header id="hud" hidden><div class="turn" id="turn"></div><div id="score"></div></header>
<nav id="tools"><button id="help">How to play</button><button id="sound" aria-label="Sound"></button></nav>
<footer id="orders" hidden><div id="word" aria-live="polite"></div><button id="build"></button><button id="end"></button></footer>
<div id="pop" hidden></div>
<aside id="cut" aria-live="polite" hidden></aside>
${HTML}<section id="sheet" hidden></section>`;
const reveal = makeReveal({ stage, sound, test, onEnd: after });

// ---- Places on the screen. A tall screen turns the map, with home at the bottom.
const tall = () => innerHeight > innerWidth, small = () => tall() || innerHeight < 520;
function spot({ x, y }) { const W = innerWidth, H = innerHeight; if (tall()) return [38 + y / 56 * (W - 76), 118 + (1 - x / 100) * (H - 118 - 176)]; const top = H < 520 ? 58 : 92, low = H < 520 ? 66 : 138, sx = Math.min(100, W * .075); return [sx + x / 100 * (W - 2 * sx), top + y / 56 * (H - top - low)]; }
const disc = (id) => pics[id]?.disc ?? `./space/discs/${id}.webp`, pic = (id) => pics[id]?.pic ?? disc(id);
const known = (w) => w.seen[0] || w.owner >= 0, mine = () => S.sides[0], idle = () => mine().ships.filter((s) => !s.to), openWorlds = () => S.worlds.filter((w) => w.owner < 0 && !w.seen[0]);
const coming = (i, id) => { const l = (S.sides[i]?.ships ?? []).filter((s) => s.to === id).map((s) => R.turnsTo(S, i, s, R.world(S, id))); return l.length ? Math.min(...l) : 0; };

// ---- The star map
function draw() {
  if (!S) return; const me = mine(), inc = R.income(S, 0), him = S.sides[1], hinc = him && R.income(S, 1), here = S.worlds.filter((w) => R.canSurvey(S, 0, w.id)), last = S.turn === G.turns, done = S.worlds.every((w) => w.owner >= 0);
  $('#turn').innerHTML = `<b>Turn ${S.turn}</b> of ${G.turns}`;
  $('#score').innerHTML = `<div class="tally you"><span>${S_(me.supply)}<small>+${inc.s}</small></span><span>${P_(me.score)}<small>+${inc.p}</small></span></div>` + (him ? `<div class="tally foe"><span>${RIV}</span><span>${S_(him.supply)}<small>+${hinc.s}</small></span><span>${P_(him.score)}<small>+${hinc.p}</small></span></div>` : `<div class="tally goal"><span>Target ${P_(G.target)}</span></div>`);
  $('#dots').innerHTML = homes() + S.worlds.map((w, i) => {
    const d = byId[w.id], [x, y] = spot(w), c = R.settleCost(S, 0, w.id), sig = SIGNALS[d.signal], g = w.owner >= 0 && R.gives(S, w.owner, w), cls = ['dot', known(w) ? 'known ' + d.rarity : 'sig-' + d.signal, w.owner === 0 ? 'mine' : w.owner === 1 ? 'his' : '', here.includes(w) ? 'here' : '', open === w.id ? 'open' : '', S.plan?.id === w.id && w.owner < 0 ? 'wanted' : ''].join(' ');
    const under = here.includes(w) ? '<strong class="go">Survey</strong>' : w.owner >= 0 ? `<small>${gain(g.s, g.p)}</small>` : w.seen[0] ? `<small class="price ${me.supply >= c ? 'can' : ''}">${me.supply >= c ? 'Settle ' : ''}${S_(c)}</small><small class="pays">${gain(d.fx.s, d.fx.p) || gain(d.fx.gs, d.fx.gp)}</small>` : '';
    return `<button class="${cls}" data-id="${w.id}" style="left:${x}px;top:${y}px;--d:${(i * .71 % 3).toFixed(2)}s">${known(w) ? `<img src="${disc(w.id)}" alt=""><b>${d.name}</b>` : `<i></i><b>${sig.name}</b><span>${w.tease}</span>`}${under}${S.sides[1] && w.seen[1] && w.owner < 0 ? `<em class="eye" title="${RIV} have surveyed this world"></em>` : ''}</button>`;
  }).join('');
  drawShips(); $('#word').innerHTML = news + (him ? `<p class="foe">${wants()}</p>` : '');
  const cost = R.shipCost(S, 0), full = me.ships.length >= G.maxShips; $('#build').innerHTML = full ? 'No more ships' : `New ship ${S_(cost)}`; $('#build').disabled = !R.canBuild(S, 0);
  const free = idle().filter((s) => !(s.at && s.at !== 'home' && here.some((w) => w.id === s.at))).length, todo = here.length ? `${plural(here.length, 'world')} to survey` : free && openWorlds().length ? `${plural(free, 'ship')} waiting` : ''; $('#end').innerHTML = `${last ? 'Finish the game' : done ? 'Finish the game<small>Every world is taken</small>' : 'End turn'}${todo && !done ? `<small>${todo}</small>` : ''}`; $('#end').classList.toggle('ready', !todo);
  if (open) popover(open);
}
function homes() { return S.sides.map((s, i) => { const [x, y] = spot(s.home), g = G.home; return `<button class="dot home ${i ? 'his' : 'mine'}" data-home="${i}" style="left:${x}px;top:${y}px"><i></i><b>${i ? RIV : 'Home'}</b><small>${gain(g.s, g.p)}</small></button>`; }).join(''); }
const SHIP = '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M12 2l6.500 18L12 16.200 5.500 20z"/></svg>';
function drawShips() {
  const el = $('#ships'), want = []; let lines = '';
  S.sides.forEach((side, i) => side.ships.forEach((s) => {
    const key = i + '-' + s.n, [x, y] = spot(s), docked = s.at, mates = side.ships.filter((o) => o.at && o.at === docked), k = mates.indexOf(s), to = s.to && spot(R.world(S, s.to)); let e = el.querySelector(`[data-k="${key}"]`); want.push(key);
    if (!e) { e = document.createElement('button'); e.dataset.k = key; e.innerHTML = SHIP; e.setAttribute('aria-label', (i ? RIV + ' ship ' : 'Your ship ') + (s.n + 1)); el.append(e); }
    const away = docked ? small() ? 21 : 29 : 0, ang = to ? Math.atan2(to[1] - y, to[0] - x) : i ? Math.PI : 0; e.className = (i ? 'his' : 'mine') + (s.to ? ' going' : ' idle') + (!i && ship === s.n ? ' picked' : ''); e.style.left = x + (docked ? (i ? away : -away) : 0) + 'px'; e.style.top = y + (docked ? -12 + k * 19 : 0) + 'px'; e.style.setProperty('--a', (docked && !to ? 0 : ang * 180 / Math.PI + 90) + 'deg');
    if (to) { const n = R.turnsTo(S, i, s, R.world(S, s.to)), f = Math.min(.5, 30 / Math.hypot(to[0] - x, to[1] - y)), mx = x + (to[0] - x) * f, my = y + (to[1] - y) * f; lines += `<g class="${i ? 'his' : 'mine'}"><line x1="${x}" y1="${y}" x2="${to[0]}" y2="${to[1]}"/><circle cx="${mx}" cy="${my}" r="10"/><text x="${mx}" y="${my + 4.500}">${n}</text></g>`; }
  })); el.querySelectorAll('[data-k]').forEach((e) => { if (!want.includes(e.dataset.k)) e.remove(); }); $('#routes').innerHTML = lines;
}
// The rival's mind, in one line.
function wants() {
  const p = S.plan, sig = SIGNALS[S.taste].name.toLowerCase(); if (!p) return `${RIV} follow ${sig}. They will cross the map for it.`; const w = p.id && R.world(S, p.id), d = w && byId[w.id], nm = w && (known(w) ? d.name : `the circled ${SIGNALS[d.signal].name.toLowerCase()} signal`); if (w?.owner === 0) return `${RIV} wanted ${d.name}. It is gone.`;
  if (p.k === 'save') return `${RIV} want ${nm} and are saving up: about ${plural(Math.max(1, p.wait), 'turn')}.`; if (p.k === 'go') { const n = coming(1, p.id); return n ? `${RIV} are heading for ${nm}: ${plural(n, 'turn')}${p.liked ? `. They follow ${sig}` : ''}.` : `${RIV} have reached ${nm}.`; } return `${RIV} have nothing left to look for.`;
}

// ---- One world's card, beside its dot
const best = (w) => { const l = (ship != null ? mine().ships.filter((s) => s.n === ship) : idle().length ? idle() : mine().ships).filter((s) => s.at !== w.id && s.to !== w.id); return l.sort((a, b) => R.turnsTo(S, 0, a, w) - R.turnsTo(S, 0, b, w))[0]; };
const traitList = (d) => `<dl>${d.traits.map(([a, , f]) => `<dt>${a}</dt><dd>${fxWords(f)}</dd>`).join('')}</dl>`;
function popover(id) {
  const p = $('#pop'), w = R.world(S, id), d = byId[id], sig = SIGNALS[d.signal], me = mine(), his = coming(1, id), my = coming(0, id), here = R.canSurvey(S, 0, id), s = best(w), act = []; let h = '';
  const go = (label) => { if (s) { const n = R.turnsTo(S, 0, s, w); act.push(`<button data-act="send" data-n="${s.n}">${s.to ? 'Turn a ship round' : label}: ${plural(n, 'turn')}</button>`); } };
  if (!known(w)) { h = `<h3>${sig.name} signal</h3><p>${w.tease}</p><p class="soft">${sig.hint}</p>`; if (here) act.push('<button class="main" data-act="survey">Survey this world</button>'); else if (my) h += `<p class="mineT">Your ship arrives in ${plural(my, 'turn')}.</p>`; else go('Send a ship'); }
  else { const g = w.owner >= 0 && R.gives(S, w.owner, w); h = `<div class="top"><img src="${disc(id)}" alt=""><div><h3>${d.name}</h3><p class="soft">${d.rarity === 'common' ? '' : RARITY[d.rarity] + '. '}${d.type}</p></div></div>${traitList(d)}`; if (g) h += `<p class="${w.owner ? 'foeT' : 'mineT'}">${w.owner ? RIV + ' own it' : 'Yours'}. It gives ${gain(g.s, g.p) || 'its bonus'} every turn.</p>`; else { const c = R.settleCost(S, 0, id), ok = me.supply >= c; act.push(`<button class="main" data-act="settle" ${ok ? '' : 'disabled'}>Settle for ${S_(c)}</button>`); if (!ok) h += `<p class="soft">${short(c)}</p>`; }
    if (w.seen[0]) act.push('<button class="quiet" data-act="again">Watch the reveal again</button>'); else if (here) act.push('<button data-act="survey">Survey it anyway' + (R.sum(S, 0, 'perSurvey') ? ` ${P_('+' + R.sum(S, 0, 'perSurvey'))}` : '') + '</button>'); else if (!my) go('Send a ship to look'); }
  if (his) h += `<p class="foeT">${RIV} arrive in ${plural(his, 'turn')}.</p>`; else if (S.sides[1] && w.seen[1] && w.owner < 0) h += `<p class="foeT">${RIV} have surveyed it too.</p>`;
  p.className = d.rarity !== 'common' && known(w) ? d.rarity : ''; p.innerHTML = h + (act.length ? `<div class="acts">${act.join('')}</div>` : ''); place(p, w);
}
const short = (c) => { const me = mine(), i = R.income(S, 0).s, n = Math.ceil((c - me.supply) / i); return S.turn + n > G.turns ? `You have ${me.supply}. Out of reach before the end.` : `You have ${me.supply}. Enough in ${plural(n, 'turn')} at this rate.`; };
function place(p, at) { p.hidden = false; if (tall()) { p.style.cssText = ''; return; } const [x, y] = spot(at), w = p.offsetWidth, h = p.offsetHeight, right = x + 56 + w < innerWidth - 10; p.style.left = (right ? x + 56 : x - 56 - w) + 'px'; p.style.top = Math.max(innerHeight < 520 ? 10 : 76, Math.min(innerHeight - h - 12, y - h / 2)) + 'px'; }
function homeCard(i) { const p = $('#pop'); open = null; p.className = ''; const g = G.home; p.innerHTML = i ? `<h3>${RIV}</h3><p>${wants()}</p><p class="soft">They pay what you pay and see what you see. A world belongs to whoever settles it first.</p>` : `<h3>Home</h3><p>It gives ${gain(g.s, g.p)} every turn. New ships launch from here.</p>`; place(p, S.sides[i].home); }
const shut = () => { open = null; $('#pop').hidden = true; };

$('#sky').addEventListener('click', (e) => {
  if (mode !== 'map' || busy) return; sound.wake(); ambient(); const dot = e.target.closest('.dot'), sh = e.target.closest('#ships button');
  if (sh) { if (sh.classList.contains('mine')) { const n = +sh.dataset.k.split('-')[1]; const s = mine().ships[n]; if (s.at && s.at !== 'home' && R.canSurvey(S, 0, s.at) && (ship === n || (small() || matchMedia('(pointer: coarse)').matches) && !known(R.world(S, s.at)))) return act('survey', s.at); ship = ship === n ? null : n; sound.any('tick', { gain: .3 }); news = ship == null ? '' : '<p>Ship chosen. Pick where it goes.</p>'; shut(); draw(); } return; }
  if (dot) { if (dot.dataset.home) { homeCard(+dot.dataset.home); return; } const id = dot.dataset.id; if (R.canSurvey(S, 0, id) && !(known(R.world(S, id)))) return act('survey', id); sound.any('tick', { gain: .25 }); open = open === id ? null : id; if (!open) shut(); draw(); return; }
  shut(); ship = null; news = ''; draw();
});
$('#pop').addEventListener('click', (e) => { const b = e.target.closest('[data-act]'); if (b && mode === 'map' && !busy) { sound.wake(); act(b.dataset.act, open, b); } });
function act(a, id, b) {
  if (a === 'send') { const s = mine().ships[+b.dataset.n]; R.send(S, 0, s, id); ship = null; news = ''; sound.any('survey', { gain: .3 }); shut(); draw(); }
  if (a === 'survey') { const r = R.survey(S, 0, id); if (!r) return; again = false; news = r.bonus ? `<p>Skyfire: ${P_('+' + r.bonus)}</p>` : ''; go(id); }
  if (a === 'again') { again = true; go(id); }
  if (a === 'settle') { settle(id); shut(); draw(); }
}
function settle(id) { const r = R.settle(S, 0, id); if (!r) return false; const d = byId[id]; sound.any(d.rarity === 'common' ? 'name' : 'sting', { gain: .6 }); news = `<p>${d.name} is yours.${r.gs ? ' ' + S_('+' + r.gs) : ''}${r.gp ? ' ' + P_('+' + r.gp) : ''}</p>`; return true; }
$('#build').onclick = () => { if (mode !== 'map' || busy) return; sound.wake(); const s = R.build(S, 0); if (s) { sound.any('name', { gain: .5 }); ship = null; news = '<p>A new ship waits at home.</p>'; shut(); draw(); } };

// ---- The reveal, and the choice after it
function go(id) {
  const [x, y] = spot(R.world(S, id)); mode = 'reveal'; document.body.dataset.mode = 'reveal'; shut(); $('#cut').hidden = true; cuts = []; $('#sky').style.transformOrigin = `${x}px ${y}px`; $('#sky').classList.add('leaving'); mapAmb?.stop?.(1.2); mapAmb = null; reveal.play(byId[id], x, y);
}
function after(d) {
  const w = R.world(S, d.id), el = $('#after'); if (again || w.owner >= 0) el.innerHTML = `<p class="nm">${d.name}</p><p class="soft">${w.owner === 1 ? RIV + ' already own this world.' : w.owner === 0 ? 'Yours.' : 'Not settled yet.'}</p><div class="acts"><button class="main" data-do="back">Back to the map</button></div>`;
  else { const c = R.settleCost(S, 0, d.id), ok = mine().supply >= c, n = coming(1, d.id); el.innerHTML = `<p class="nm">${d.name}</p>${S.sides[1] ? w.seen[1] ? `<p class="foeT">${RIV} know about it too.</p>` : n ? `<p class="foeT">${RIV} arrive in ${plural(n, 'turn')}.</p>` : '' : ''}<p class="soft">${ok ? `You have ${S_(mine().supply)}` : short(c)}</p><div class="acts"><button class="main" data-do="settle" ${ok ? '' : 'disabled'}>Settle for ${S_(c)}</button><button data-do="back">${ok ? 'Not now' : 'Back to the map'}</button></div>`; }
  el.querySelector('button:not(:disabled)').focus({ preventScroll: true });
}
$('#after').addEventListener('click', (e) => { const b = e.target.closest('[data-do]'); if (!b || !reveal.now?.finished) return; const id = reveal.now.w.id, p = reveal.portrait(); if (p) pics[id] = p; if (b.dataset.do === 'settle') settle(id); toMap(); });
function toMap() { reveal.close(); mode = 'map'; document.body.dataset.mode = 'map'; const k = $('#sky'); k.hidden = false; k.className = 'entering'; draw(); requestAnimationFrame(() => requestAnimationFrame(() => { k.className = ''; })); ambient(); }
function ambient() { if (!sound.ctx || mapAmb || mode === 'reveal') return; const h0 = mapAmb = { stop: () => {} }; sound.play('map', { gain: .32, loop: true, fade: 3 }).then((h) => { if (mapAmb === h0) mapAmb = h ?? h0; else h?.stop(.5); }); }

// ---- The end of a turn
function endTurn() {
  if (mode !== 'map' || busy) return; sound.wake(); ambient(); shut(); ship = null; busy = true; $('#end').disabled = true; sound.any('tick', { gain: .5 }); const from = S.events.length; if (S.worlds.every((w) => w.owner >= 0)) while (!S.over) R.endTurn(S, foe); else R.endTurn(S, foe); const his = S.events.slice(from).filter((e) => e.i === 1); news = '';
  const seen = his.filter((e) => e.k === 'survey' && !his.some((x) => x.k === 'settle' && x.id === e.id)); if (seen.length) news = `<p class="foe">${RIV} surveyed ${seen.map((e) => (R.world(S, e.id).seen[0] ? byId[e.id].name : `the ${SIGNALS[byId[e.id].signal].name.toLowerCase()} signal`)).join(' and ')}.</p>`; if (his.some((e) => e.k === 'ship')) news += `<p class="foe">${RIV} built a ship.</p>`;
  drawShips(); $('#routes').innerHTML = ''; document.body.classList.add('flying'); seen.forEach((e) => ping(e.id));
  later(850, () => { document.body.classList.remove('flying'); busy = false; $('#end').disabled = false; if (S.over) return result(); draw(); his.filter((e) => e.k === 'settle').forEach((e) => cut(e.id)); fetchAhead(); if (S.worlds.some((w) => R.canSurvey(S, 0, w.id))) sound.any('signal', { gain: .4 }); });
}
function ping(id) { const [x, y] = spot(R.world(S, id)), e = document.createElement('div'); e.className = 'ping'; e.style.cssText = `left:${x}px;top:${y}px`; $('#sky').append(e); setTimeout(() => e.remove(), 1700); }
$('#end').onclick = endTurn;
// The rival settles something: a short cut in the corner. It never stops play.
let cuts = [], cutOn = false; function cut(id) { cuts.push(id); if (!cutOn) nextCut(); }
function nextCut() { const id = cuts.shift(), c = $('#cut'); if (!id || mode !== 'map') { cutOn = false; c.hidden = true; c.innerHTML = ''; return; } cutOn = true; const d = byId[id], g = R.gives(S, 1, R.world(S, id)), clip = d.clips?.[d.clips.length - 1]; c.className = d.rarity; c.innerHTML = `${clip ? `<video muted playsinline autoplay poster="${CLIPS}${clip.src}.jpg" src="${CLIPS}${clip.src}.mp4"></video>` : `<div class="globe"><img src="${disc(id)}" alt=""></div>`}<p><b>${RIV} settled ${d.name}</b><span>${d.rarity === 'common' ? '' : RARITY[d.rarity] + '. '}${d.type} ${gain(g.s, g.p)}</span></p>`; c.hidden = false; sound.any(d.rarity === 'common' ? 'stamp' : 'sting', { gain: .35 }); later(d.rarity === 'common' ? 3200 : 5000, nextCut); }
// Pictures and footage of a world a ship is about to reach are fetched on the way, so its reveal starts at once.
const got = new Set(); function fetchAhead() { if (test) return; for (const s of mine().ships) { const id = s.to && R.turnsTo(S, 0, s, R.world(S, s.to)) <= 1 ? s.to : s.at; if (!id || id === 'home' || got.has(id) || R.world(S, id).seen[0]) continue; got.add(id); const d = byId[id], g = d.globe; [...clipFiles(d), ...['c', 'n', ...(g.cloudOn === 0 ? [] : ['k'])].flatMap((k) => [`${id}-${k}`, ...(g.gas || k === 'k' ? [] : [`${id}-${k}-s`])]).map((n) => `./planets/maps/${n}.webp`)].forEach((u) => fetch(u).then((r) => r.blob()).catch(() => got.delete(id))); } }

// ---- Start, help, result
const sheet = (html, cls = '') => { mode = 'sheet'; document.body.dataset.mode = 'sheet'; const s = $('#sheet'); s.className = cls; s.innerHTML = html; s.hidden = false; s.scrollTop = 0; };
const HOW = (r) => `<ul class="how"><li><b>Send ships</b> to unknown signals. Each one hides a world.</li><li><b>Survey</b> a world when a ship reaches it, to see what it is.</li><li><b>Settle</b> worlds with Supply ${SUP}. Each one pays you every turn, and makes the next one dearer. The first costs about 12.</li><li><b>Signals</b> are clues: heat usually means Supply, light usually means Prosperity.</li><li><b>Prosperity ${PRO} is your score.</b> ${r ? `After ${G.turns} turns, the higher score wins.` : `Reach ${G.target} in ${G.turns} turns.`}</li>${r ? `<li>A world belongs to whoever settles it first. ${RIV} pay what you pay, and their ships are always in sight.</li>` : ''}</ul>`;
function start() { S = null; $('#sky').hidden = $('#hud').hidden = $('#orders').hidden = true; sheet(`<div class="open"><h1>The Quiet Reach</h1><p class="lead">${WORLDS.length} unknown worlds and ${G.turns} turns. Most are ordinary. A few are not.</p>${HOW(true)}<div class="pick2"><button class="main" data-act="alone">Alone<small>Beat a target of ${G.target}</small></button><button class="main" data-act="rival">With a rival<small>Race ${RIV} for the same worlds</small></button></div><p class="soft">Best with sound. 20 to 30 minutes.</p></div>`, 'start'); $('#sheet').scrollTop = 0; }
function begin(k, seed = q.has('seed') ? +q.get('seed') : Math.floor(Math.random() * 1e6)) {
  kind = k; S = R.newGame({ seed, rival: k === 'rival', taste: q.get('taste') ?? undefined }); pics = {}; news = ''; open = ship = null; busy = false; timers = []; cuts = []; cutOn = false; $('#cut').hidden = true; $('#ships').innerHTML = ''; const bot = think({ taste: null }); for (let t = +q.get('turn') || 1; S.turn < t && !S.over;) { bot(S, 0); R.endTurn(S, foe); }
  if (S.turn === 1) news = '<p>Pick a signal to send a ship.</p>'; $('#sheet').hidden = true; mode = 'map'; document.body.dataset.mode = 'map'; for (const e of ['#sky', '#hud', '#orders']) $(e).hidden = false; $('#sky').className = ''; $('#end').disabled = false; if (S.over) return result(); draw(); ambient(); fetchAhead();
}
function result() {
  const me = mine(), him = S.sides[1], win = him ? me.score > him.score : me.score >= G.target, tie = him && me.score === him.score, own = R.owned(S, 0).sort((a, b) => byId[b.id].cost - byId[a.id].cost), seen = S.worlds.filter((w) => w.seen[0]), rank = { legendary: 3, rare: 2, common: 1 }, top = seen.sort((a, b) => rank[byId[b.id].rarity] - rank[byId[a.id].rarity] || byId[b.id].cost - byId[a.id].cost)[0]; shut(); $('#cut').hidden = true; cuts = [];
  const card = (w) => { const d = byId[w.id]; return `<article class="post ${d.rarity}"><div class="pic"><img src="${pic(w.id)}" alt=""></div><div class="txt"><h3>${d.name}</h3><p class="ty">${d.rarity === 'common' ? '' : RARITY[d.rarity] + '. '}${d.type}</p>${w.owner === 0 ? `<p class="ty">${gain(R.gives(S, 0, w).s, R.gives(S, 0, w).p)} a turn, since turn ${w.when}</p>` : ''}</div></article>`; };
  const d = top && byId[top.id]; sheet(`<header><h2>${tie ? 'A tie' : win ? (him ? 'You won the race' : 'Target beaten') : him ? `${RIV} won the race` : 'Short of the target'}</h2></header><div class="final2"><div class="you"><span>You</span><b>${P_(me.score)}</b><small>${plural(own.length, 'world')} settled, ${seen.length} surveyed</small></div>${him ? `<div class="foe"><span>${RIV}</span><b>${P_(him.score)}</b><small>${plural(R.owned(S, 1).length, 'world')} settled. They followed ${SIGNALS[S.taste].name.toLowerCase()}</small></div>` : `<div><span>Target</span><b>${P_(G.target)}</b></div>`}</div><div class="againRow"><button class="main" data-act="${kind}">Play again on a new map</button><button data-act="start">Change the game</button></div>
  ${d ? `<h3 class="hd">The best world you found</h3><div class="bestW ${d.rarity}"><img src="${pic(d.id)}" alt=""><div><h3>${d.name}</h3><p class="soft">${d.rarity === 'common' ? '' : RARITY[d.rarity] + '. '}${d.type}. ${top.owner === 0 ? 'Yours.' : top.owner === 1 ? RIV + ' took it.' : 'Nobody settled it.'}</p>${traitList(d)}</div></div>` : ''}${own.length ? `<h3 class="hd">Your worlds</h3><div class="grid">${own.map(card).join('')}</div>` : ''}`, 'end'); sound.wake(); sound.any(win ? 'sting' : 'name', { gain: .6 });
}
$('#sheet').addEventListener('click', (e) => { const a = e.target.closest('[data-act]')?.dataset.act; if (!a) return; sound.wake(); if (a === 'alone' || a === 'rival') begin(a); if (a === 'start') start(); if (a === 'close') { $('#sheet').hidden = true; mode = 'map'; document.body.dataset.mode = 'map'; draw(); } if (a === 'quit') { if (e.target.dataset.sure) start(); else { e.target.dataset.sure = 1; e.target.textContent = 'This game will be lost. Press again to leave'; } } });
$('#help').onclick = () => { if (busy) return; shut(); sheet(`<header><h2>How to play</h2><button data-act="close">Back to the map</button></header>${HOW(!!S.sides[1])}<ul class="how">${Object.values(SIGNALS).slice(1).filter((s) => s.wants !== 'light').map((s) => `<li>${s.hint}</li>`).join('')}${S.sides[1] ? `<li>A red dot beside a world: ${RIV} have surveyed it. A red circle: the one they are after.</li>` : ''}</ul><footer><button class="quiet" data-act="quit">Leave this game</button></footer>`); };
const snd = () => { $('#sound').innerHTML = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/>${sound.on ? '<path d="M15.500 9a4 4 0 0 1 0 6M18 6.500a7.500 7.500 0 0 1 0 11"/>' : '<path d="M16 9.500l5 5M21 9.500l-5 5"/>'}</svg>`; $('#sound').setAttribute('aria-pressed', sound.on); $('#sound').title = sound.on ? 'Turn sound off' : 'Turn sound on'; }; snd(); $('#sound').onclick = () => { sound.wake(); sound.toggle(); snd(); ambient(); };
addEventListener('resize', () => { if (mode === 'map') draw(); });
addEventListener('keydown', (e) => { if (e.key === 'Escape') { if (mode === 'reveal' && !reveal.now.finished) reveal.finish(true); else if (mode === 'map') { shut(); draw(); } else if (mode === 'sheet') $('#sheet [data-act=close]')?.click(); } if (e.key === 'e' && mode === 'map') endTurn(); });

// ---- The clock
function frame(dt) {
  for (const x of [...timers]) { x.ms -= dt * 1000; if (x.ms <= 0 && timers.includes(x)) { timers = timers.filter((y) => y !== x); x.f(); } }
  let film = false; if (mode === 'reveal') film = reveal.tick(dt); else { tMap += dt; const a = tMap * .006, c = stage.camera; c.position.set(Math.sin(a) * 5, .6, Math.cos(a) * 5); c.lookAt(0, 0, 0); stage.offset.set(0, 0); stage.sunSize = 0; stage.sky.dim(2.4, .6); stage.exposure = 1; }
  if (film && !stage.baker.busy) return; stage.render(dt);
}
const trouble = (text, label, f) => { $('#trouble')?.remove(); const d = document.createElement('div'); d.id = 'trouble'; d.setAttribute('role', 'alert'); d.innerHTML = `<p>${text}</p><button>${label}</button>`; $('button', d).onclick = () => { d.remove(); f(); }; document.body.append(d); };
stage.baker.onfail = (p) => { if (reveal.now?.planet === p && !reveal.now.finished) { const id = p.world.id; toMap(); trouble(`The footage did not arrive, but the survey counts: this is ${byId[id].name}.`, 'Try the reveal again', () => { if (mode === 'map') { again = true; go(id); } }); } };
stage.renderer.domElement.addEventListener('webglcontextlost', () => trouble('Your graphics card stopped drawing this page.', 'Start again, lighter', () => { const u = new URL(location); u.searchParams.set('q', 'low'); location.href = u; }));
let prev = performance.now(), slow = 0, hid = false; const dbg = q.has('debug') ? Object.assign(document.body.appendChild(document.createElement('pre')), { id: 'dbg' }) : null;
function loop() { const now = performance.now(), dt = Math.min((now - prev) / 1000, mode === 'reveal' && !hid ? 1 : .1); hid = false; prev = now; if (!document.hidden) { stage.skipped = false; frame(dt); fps += (1 / Math.max(dt, .001) - fps) * .05; if (!stage.baker.busy && mode === 'reveal' && !q.has('q')) { slow = dt > .034 || stage.skipped ? slow + dt : Math.max(0, slow - dt * .5); if (slow > 1.2 && stage.scale > .5) { stage.scale = Math.max(.5, stage.scale * .8); stage.resize(); slow = 0; } } } if (dbg) dbg.textContent = `${fps.toFixed(0)} fps  scale ${stage.scale.toFixed(2)}`; requestAnimationFrame(loop); }
document.addEventListener('visibilitychange', () => { hid = true; prev = performance.now(); if (document.hidden) sound.ctx?.suspend(); else sound.ctx?.resume(); });

window.__space = { ready: true, get S() { return S; }, state: () => ({ mode, busy, turn: S?.turn, over: S?.over, sides: S?.sides.map((s, i) => ({ supply: s.supply, score: s.score, ships: s.ships, income: R.income(S, i) })), worlds: S?.worlds, taste: S?.taste, plan: S?.plan, reveal: reveal.now && { world: reveal.now.w.id, t: reveal.now.t, finished: !!reveal.now.finished, ready: reveal.now.planet.ready, clips: reveal.now.clips.map((c) => ({ ok: c.ok, failed: !!c.failed, at: c.v.currentTime })), plan: { a: reveal.now.P.a, l: reveal.now.P.l, last: reveal.now.P.last, drop: reveal.now.P.drop, end: reveal.now.P.end }, dropErr: reveal.now.dropErr, dropDt: reveal.now.dropDt }, audio: sound.ctx?.state, fps }), advance: (ms, step = 33) => { for (let k = 0; k < ms; k += step) frame(step / 1000); }, worth: (id) => worth(S, 0, id), stage, sound };
document.body.dataset.mode = 'sheet'; if (['alone', 'rival'].includes(q.get('mode'))) begin(q.get('mode')); else start(); if (!test) loop(); else frame(.016);
