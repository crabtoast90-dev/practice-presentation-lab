// The planet library (planet-library.html): every world of the current open galaxy on one page, to read and to filter.
// Nothing here is written by hand or copied: worlds, numbers and wording come straight from the game's own files,
// so the page changes whenever the game's planets change. When a newer galaxy becomes the current game, change GAME below.
import { WORLDS, HEART } from '../galaxy4/worlds.js';
import { traitLine, listed, chip, icon, homeRings, keyTip, worth } from '../galaxy4/words.js';
import { KINDS, RES, ZONES, PRICE, HULL, BUILDS } from '../galaxy4/data.js';

const GAME = { name: 'The Open Galaxy', version: 'fourth version', play: './galaxy-4.html' };
const fromGame = new URLSearchParams(location.search).get('from') === 'game'; // opened from the game's own menu, beside the game: the way back closes this page, and the game stands there as it was left
const RARITIES = ['legendary', 'rare', 'common'], RARE_NAME = { legendary: 'Legendary', rare: 'Rare', common: 'Common' };
const EK = Object.keys(KINDS), RK = Object.keys(RES), ZK = Object.keys(ZONES);
const KEYWORD = { heat: 'Burn', cold: 'Armour', water: 'Mending', light: 'Charge', shadow: 'Echo' };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const plain = (html) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');

// The game's colours, so the page never drifts from it.
for (const [k, v] of Object.entries({ ...KINDS, ...RES })) document.documentElement.style.setProperty(`--${k}`, v.color);
for (const [k, v] of Object.entries(ZONES)) document.documentElement.style.setProperty(`--zone-${k}`, v.color);

// ---- what the page knows about each world
const LABEL = { eco: 'Earns', war: 'Fights', one: 'Unique' };
const strikeOf = (w) => w.war.pow * w.war.el.reduce((a, k) => a + KINDS[k].strike, 0) / w.war.el.length;
const line = (t) => traitLine(t).replace(/<span class="fxm">(.*?)<\/span>$/, '<span class="fxm">$1.</span>');
const worlds = WORLDS.map((w) => {
  const traits = listed(w).map(([name, told, t]) => ({ name, told, t, html: line(t) }));
  return { w, traits, heart: w.id === HEART, strike: strikeOf(w), earns: worth(w.eco), text: [w.name, w.type, w.rarity, w.climate, ...w.kinds.map((k) => KINDS[k].name), ...w.res.map((k) => RES[k].name), ...traits.flatMap((x) => [x.name, x.told, plain(x.html)])].join(' ').toLowerCase() };
});
const count = (f) => worlds.filter(f).length;

// ---- one card
const traitHtml = ({ name, told, t, html }) => `<div class="trait ${t.type}${t.rare ? ' israre' : ''}">
  <div class="tl"><span class="lab">${LABEL[t.type]}</span>${t.rare ? '<span class="gem">rare trait</span>' : ''}</div>
  <h4>${esc(name)}</h4>
  <p class="told">${esc(told)}</p>
  <p class="does">${html}</p>
</div>`;
const cardHtml = ({ w, traits, heart }) => `<article class="card ${w.rarity}" id="${slug(w.name)}" data-id="${w.id}" style="--a:${KINDS[w.kinds[0]].color};--b:${KINDS[w.kinds.at(-1)].color}">
  <header>
    <img class="globe" src="./space/discs/${w.id}.webp" width="224" height="224" alt="" loading="lazy" decoding="async">
    <div class="who">
      <div class="top"><h3>${esc(w.name)}</h3><span class="rar">${heart ? 'The Heart' : RARE_NAME[w.rarity]}</span></div>
      <p class="type">${esc(heart ? 'The world in the middle of the map' : w.type)}</p>
      <p class="tags">${w.kinds.length === 5 ? '<span class="chip prism">Every element</span>' : w.kinds.map(chip).join('')}<i class="sep"></i>${w.res.length === 4 ? '<span class="chip prism">Every resource</span>' : w.res.map(chip).join('')}</p>
      <p class="facts">${homeRings(w.climate)}<b style="color:${ZONES[w.climate].color}">${cap(w.climate)} rings</b><span>${PRICE[w.rarity]} Energy</span><span>${w.hull} Health</span></p>
    </div>
  </header>
  <div class="traits">${traits.map(traitHtml).join('')}</div>
</article>`;

// ---- the page
const n = Object.fromEntries(RARITIES.map((r) => [r, count((x) => x.w.rarity === r)]));
const pairCount = (r, e) => count((x) => !x.heart && x.w.res.includes(r) && x.w.kinds.includes(e)), most = Math.max(...RK.flatMap((r) => EK.map((e) => pairCount(r, e))));
const button = (group, k, label, extra = '') => `<button type="button" class="pick ${group} ${k}" data-group="${group}" data-k="${k}" aria-pressed="false">${label}${extra}</button>`;
document.title = `Planet library of ${GAME.name}`;
document.getElementById('app').innerHTML = `
<header class="mast">
  <div>
    ${fromGame ? `<a class="ghost back" id="back" href="${GAME.play}">Back to your game</a>` : ''}<p class="eyebrow">${GAME.name}, ${GAME.version}</p>
    <h1>Planet library</h1>
    <p class="lede">Every world in the game and what it does: <b>${worlds.length} worlds</b>, ${n.legendary} legendary, ${n.rare} rare and ${n.common} common. Each has one trait that earns and one that fights. A legendary world also has a unique trait that changes a rule.</p>
  </div>
  <dl class="costs">
    ${RARITIES.map((r) => `<div class="${r}"><dt>${RARE_NAME[r]}</dt><dd>${PRICE[r]} Energy</dd><dd>${HULL[r]} Health</dd></div>`).join('')}
  </dl>
</header>
<p class="small note">Numbers are those of a fresh planet with one person, away from home, with nothing beside it. Prices are before anything makes them dearer. Beside means on the ring next to it. This page reads the game's own data, so it always matches <a href="${GAME.play}">the game as it is now</a>.</p>

<section class="guide">
  <details class="panel" open>
    <summary>The five elements</summary>
    <ul class="els">${EK.map((k) => `<li>${chip(k)}<p><b style="color:${KINDS[k].color}">${KEYWORD[k]}.</b> ${esc(KINDS[k].line)} <span class="soft">${esc(BUILDS[k])}</span></p></li>`).join('')}</ul>
  </details>
  <details class="panel" open>
    <summary>Which pairs exist</summary>
    <p class="small soft">How many worlds carry each resource together with each element. Press a number to see them. The Heart has everything and is not counted.</p>
    <div class="scroll"><table class="pairs">
      <thead><tr><th></th>${EK.map((e) => `<th>${chip(e)}</th>`).join('')}</tr></thead>
      <tbody>${RK.map((r) => `<tr><th>${chip(r)}</th>${EK.map((e) => { const c = pairCount(r, e); return `<td><button type="button" class="pair" data-res="${r}" data-kind="${e}" style="--heat-of:${(c / most).toFixed(2)}" aria-label="${c} worlds with ${RES[r].name} and ${KINDS[e].name}">${c}</button></td>`; }).join('')}</tr>`).join('')}</tbody>
    </table></div>
  </details>
</section>

<div class="bar" id="bar">
  <div class="row first">
    <label class="find"><span class="sr">Search</span><input id="q" type="search" placeholder="Search a name, a trait or a word such as outermost" autocomplete="off" spellcheck="false"></label>
    <button type="button" id="more" class="ghost" aria-expanded="false" aria-controls="filters">Filters</button>
    <p class="tally"><span><b id="shown">${worlds.length}</b> of ${worlds.length} worlds</span><button type="button" id="clear" class="ghost" hidden>Clear</button></p>
  </div>
  <div class="row filters" id="filters">
    <div class="group rarity" role="group" aria-label="Rarity">${RARITIES.map((r) => button('rarity', r, RARE_NAME[r], `<i>${n[r]}</i>`)).join('')}</div>
    <div class="group kinds" role="group" aria-label="Element. Pick two to find worlds with both">${EK.map((k) => button('kinds', k, icon(k) + KINDS[k].name)).join('')}</div>
    <div class="group res" role="group" aria-label="Resource. Pick two to find worlds with both">${RK.map((k) => button('res', k, icon(k) + RES[k].name)).join('')}</div>
    <div class="group climate" role="group" aria-label="Home rings">${ZK.map((k) => button('climate', k, cap(k) + ' rings')).join('')}</div>
    <label class="sort">Order <select id="sort"><option value="name">A to Z</option><option value="strike">Strike, highest first</option><option value="earns">Earns most first</option></select></label>
  </div>
</div>

<main id="list">
${RARITIES.map((r) => `<section class="tier ${r}" id="${r}" data-rarity="${r}">
  <h2>${RARE_NAME[r]} worlds <span class="of"></span></h2>
  <div class="grid"></div>
</section>`).join('')}
<p id="none" hidden>No world fits. <button type="button" class="ghost" id="clear2">Clear the filters</button></p>
</main>
<footer class="small soft">${sameNames()}</footer>`;

function sameNames() {
  const by = new Map(); for (const { w, traits } of worlds) for (const t of traits) by.set(t.name, [...(by.get(t.name) ?? []), w.name]);
  const twice = [...by].filter(([, l]) => l.length > 1); return twice.length ? `Trait names used on more than one world: ${twice.map(([t, l]) => `<b>${esc(t)}</b> (${l.map(esc).join(', ')})`).join('; ')}.` : '';
}

// ---- filtering
const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const state = { q: '', rarity: new Set(), kinds: new Set(), res: new Set(), climate: new Set(), sort: 'name' };
const cards = new Map(); // made once, then only moved and hidden
for (const x of worlds) { const t = document.createElement('template'); t.innerHTML = cardHtml(x).trim(); cards.set(x, t.content.firstChild); }
const SORT = { name: (a, b) => a.w.name.localeCompare(b.w.name), strike: (a, b) => b.strike - a.strike || a.w.name.localeCompare(b.w.name), earns: (a, b) => b.earns - a.earns || a.w.name.localeCompare(b.w.name) };
const fits = (x) => (!state.rarity.size || state.rarity.has(x.w.rarity)) && (!state.climate.size || state.climate.has(x.w.climate)) && [...state.kinds].every((k) => x.w.kinds.includes(k)) && [...state.res].every((k) => x.w.res.includes(k)) && state.q.split(/\s+/).every((word) => x.text.includes(word));
function draw() {
  let shown = 0;
  for (const tier of $$('.tier')) {
    const all = worlds.filter((x) => x.w.rarity === tier.dataset.rarity).sort(SORT[state.sort]), on = all.filter(fits), grid = tier.querySelector('.grid');
    grid.replaceChildren(...on.map((x) => cards.get(x))); tier.hidden = !on.length; tier.querySelector('.of').textContent = on.length === all.length ? `${all.length}` : `${on.length} of ${all.length}`; shown += on.length;
  }
  const any = !!(state.q || state.rarity.size || state.kinds.size || state.res.size || state.climate.size);
  $('#shown').textContent = shown; $('#clear').hidden = !any; $('#none').hidden = shown > 0;
  for (const b of $$('.pick')) b.setAttribute('aria-pressed', state[b.dataset.group].has(b.dataset.k));
  for (const b of $$('.pair')) b.classList.toggle('on', state.res.size === 1 && state.kinds.size === 1 && state.res.has(b.dataset.res) && state.kinds.has(b.dataset.kind));
  const picked = state.rarity.size + state.kinds.size + state.res.size + state.climate.size; $('#more').textContent = picked ? `Filters (${picked})` : 'Filters';
}
const clear = () => { state.q = ''; $('#q').value = ''; for (const k of ['rarity', 'kinds', 'res', 'climate']) state[k].clear(); draw(); };
document.addEventListener('click', (e) => {
  const pick = e.target.closest('.pick'), pair = e.target.closest('.pair');
  if (pick) { const s = state[pick.dataset.group], k = pick.dataset.k; s.has(k) ? s.delete(k) : s.add(k); draw(); }
  else if (pair) { const same = pair.classList.contains('on'); state.res.clear(); state.kinds.clear(); if (!same) { state.res.add(pair.dataset.res); state.kinds.add(pair.dataset.kind); } draw(); if (!same) $('#bar').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); }
  else if (e.target.closest('#clear, #clear2')) clear();
  else if (e.target.closest('#more')) { const open = $('#bar').classList.toggle('open'); $('#more').setAttribute('aria-expanded', open); }
});
$('#q').addEventListener('input', (e) => { state.q = e.target.value.trim().toLowerCase(); draw(); });
$('#sort').addEventListener('change', (e) => { state.sort = e.target.value; draw(); });
addEventListener('keydown', (e) => { if (e.key === '/' && document.activeElement !== $('#q')) { e.preventDefault(); $('#q').focus(); } if (e.key === 'Escape' && document.activeElement === $('#q')) { $('#q').blur(); } });
if (matchMedia('(max-width: 760px)').matches) for (const d of $$('.guide details')) d.open = false;

// ---- the game's keywords explain themselves, as in the game
const tip = $('#tip'); let tipFor = null;
const showTip = (el) => { tipFor = el; tip.innerHTML = keyTip(el.dataset.kw); tip.hidden = false; const r = el.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight; tip.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + 'px'; tip.style.top = (r.top - h - 8 < 8 ? r.bottom + 8 : r.top - h - 8) + 'px'; };
const hideTip = () => { tipFor = null; tip.hidden = true; };
document.addEventListener('pointerover', (e) => { const k = e.target.closest?.('.kw'); if (k && e.pointerType === 'mouse') showTip(k); });
document.addEventListener('pointerout', (e) => { if (e.target.closest?.('.kw') && e.pointerType === 'mouse') hideTip(); });
document.addEventListener('focusin', (e) => { const k = e.target.closest?.('.kw'); if (k) showTip(k); });
document.addEventListener('focusout', (e) => { if (e.target.closest?.('.kw')) hideTip(); });
document.addEventListener('pointerdown', (e) => { const k = e.target.closest?.('.kw'); if (e.pointerType === 'mouse') return; if (k && tipFor !== k) { showTip(k); } else hideTip(); });
addEventListener('scroll', hideTip, { passive: true });

$('#back')?.addEventListener('click', (e) => { if (!window.opener || window.opener.closed) return; e.preventDefault(); window.opener.focus(); window.close(); }); // with no game beside it, the link opens the game, which is kept on the device

draw();
if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView();
window.__library = { ready: true, worlds: worlds.length, shown: () => $$('#list .card').length, state: () => ({ q: state.q, rarity: [...state.rarity], kinds: [...state.kinds], res: [...state.res], climate: [...state.climate], sort: state.sort }) };
