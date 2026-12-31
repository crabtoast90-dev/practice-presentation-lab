// The card of a world, "Two sides" (Brian, 2026-12-31, chosen in card-look.html): what it is on one side, what it does for you on the other, everything else under Details. Beside each other on a wide window, tabs on one held upright. Can I get it stands inside the button; under it a line only where something is wrong or a fight waits on the way.
// Only the shape and the short wording live here. main.js gives the facts, for a world on the map, one of yours and one with a rival. Trait names stay off the card (Brian).
import { ARMOUR, BURN, KINDS, MEND, ONES, RES } from './data.js';
import { RARITY } from '../planets/worlds.js';
import { effect, fmt, homeRings, icon, key, keyed, num, pc, powersOf, powerWord, ruleOf, signed } from './words.js';
const name = (k) => (RES[k] ?? KINDS[k]).name, a = (k) => `${/^[aeiou]/i.test(name(k)) ? 'an' : 'a'} ${name(k)} planet`, S = 'Strike', cap = (t) => t[0].toUpperCase() + t.slice(1), disc = (id) => `./space/discs/${id}.webp`;
// The Unique in one short line; the whole sentence (ruleOf in words.js) stands under Details. A new Unique needs its line here.
export const SHORT = {
  trophy: `+${pc(ONES.trophy)} ${S} on all planets for each fight you have won`, crown: `Your outermost planet adds ${pc(ONES.crown)} of the ${S} of all others`, thorn: `${pc(ONES.thorn)} of the damage to your outermost planet goes back to the attacker`, phoenix: `The first planet you lose in a fight returns at ${pc(ONES.phoenix)} Health`,
  bloom: `+${ONES.bloom} Prestige and +${ONES.bloom} Science for each person born`, temper: `+${pc(ONES.temper)} ${S} on all planets for each Fire and each Ice planet`, haven: 'People add twice as much Health', renown: `+${pc(ONES.renown)} ${S} on all planets for each Prestige planet`, swell: `+${pc(ONES.swell)} to all you earn for each technology`,
  winters: `+${pc(ONES.winters[0])} ${S} on each planet for every year you hold it, up to +${pc(ONES.winters[1])}`, tribute: `Prestige planets also earn Energy and Science, ${pc(ONES.tribute)} of their trait each`, double: '+1 to each of your elements and resources, towards their sets', gate: 'All your planets count as beside each other', deep: 'Echoes reach one planet further, at full strength',
  eclipse: 'Planets set off by your Echoes strike charged', steam: 'Your Burn also mends your planets', nofade: 'Your Burn never fades', homely: '+2.5 Prestige a year for each planet at home', crowd: '+1% to all you earn for each person in your system', storm: '+50% travel speed', levy: 'People add twice as much Strike', chain: 'A spent Charge passes to the next planet inward', prism: 'Every planet is at home on every ring, and your sets of two and four are stronger',
};
// When a trait gives more than its plain number.
const ecoIf = (t) => [t.near && `+${pc(t.near[1])} beside ${a(t.near[0])}`, t.city && `+${pc(t.city[1])} from ${t.city[0]} people`, t.inner && `+${pc(t.inner)} innermost`, t.outer && `+${pc(t.outer)} outermost`, t.age && `+${pc(t.age)} each year with you, up to 100%`, t.many && `+${pc(t.many[1])} for each other ${name(t.many[0])} planet`, t.lend && `+${pc(t.lend)} for planets beside it`, t.win && `${Object.entries(t.win).map(([k, v]) => `+${v} ${name(k)}`).join(', ')} for each fight you win`].filter(Boolean);
const warIf = (t) => [t.near && `+${pc(t.near[1])} beside ${a(t.near[0])}`, t.front && `+${pc(t.front)} outermost`, t.many && `+${pc(t.many[1])} for each other ${name(t.many[0])} planet`, t.city && `+${pc(t.city[1])} from ${t.city[0]} people`, t.lend && `+${pc(t.lend)} for planets beside it`].filter(Boolean);
export const strike = (v) => `<span class="fx">${icon('strike', '#ff8f7a')}${fmt(v)} ${key('strike')}</span>`, health = (v) => `<span class="fx">${icon('wall', '#c6d0e4')}${v} ${key('health')}</span>`;
export const earns = (o) => Object.entries(o).filter(([, v]) => v > .05).map(([k, v]) => num(k, '+' + fmt(v), true)).join(' ');
// How it fights by its trait alone, for a world nobody of yours carries yet.
const warWords = (t) => { const hit = t.pow * t.el.reduce((q, k) => q + KINDS[k].strike, 0) / t.el.length, V = { heat: hit * BURN.leave * (1 + (t.burn ?? 0)), cold: hit * ARMOUR.put * (1 + (t.armour ?? 0)), water: hit * MEND.put * (1 + (t.mend ?? 0)) }; return [strike(hit), ...powersOf(t).map((q) => powerWord(q, true)), ...t.el.map((k) => effect(k, V[k], true)), ...(t.hull ? [health('+' + pc(t.hull))] : [])]; };
// ---- What it is: name, how rare, its element; the Unique; what it earns; how it fights. The same shape on every card.
const head = ({ w, sub = '' }) => `<header><button class="disc" data-watch="${w.id}" title="Watch its reveal again" aria-label="Watch its reveal again"><img src="${disc(w.id)}" alt=""></button><div><h3>${w.name}</h3><p><b class="rar">${RARITY[w.rarity]}</b>${w.war.el.length > 2 ? '<span>All five elements</span>' : w.war.el.map((k) => `<span class="m ${k}">${icon(k)} ${KINDS[k].name}</span>`).join('')}${sub}</p></div><button class="x" data-a="shut" aria-label="Close">×</button></header>`;
const row = (t, label, rare, big, small) => `<div class="row" data-trait="${t}"><b class="lab ${rare ? 'rare' : ''}">${label}${rare ? '<span class="sr">, rare</span>' : ''}</b><div><p class="big">${big}</p>${small.length ? `<small>${small.join('<br>')}</small>` : ''}</div></div>`;
const yearly = (h) => { const i = h.lastIndexOf('<bdi'); return i < 0 ? h || 'Nothing now' : `${h.slice(0, i)}<span class="last">${h.slice(i)} <span class="yr">a year</span></span>`; };
// earn, war: the numbers of now, for a planet of yours; without them the world's own.
const world = ({ w, earn, war }) => `${w.rules.map((r) => `<div class="uni" data-trait="one"><p><em>Unique</em> ${keyed(SHORT[r] ?? ruleOf(r))}</p></div>`).join('')}${row('eco', 'Earns', w.eco.rare, yearly(earns(earn ?? w.eco.earn)), ecoIf(w.eco))}${row('war', 'Fights', w.war.rare, (war ?? warWords(w.war)).join(' '), warIf(w.war))}`;
// ---- Should I want it: five signed numbers, always in the same places. L: [{ k, was, will, d }], d null while Strength is still being measured.
const full = (v) => (v >= 1000 && v < 10000 ? Math.round(v).toLocaleString('en-US') : fmt(v)); // written out up to 9,999, so that the sum can be followed
export const ledger = (L, wait = '') => `<div class="led" ${wait}>${L.map(({ k, was, will, d }) => `<p class="${d > 0 ? 'up' : d < 0 ? 'down' : 'same'}">${sign(k)}<span class="nm">${k === 'might' ? 'Strength' : RES[k].name}</span><b>${d == null ? '…' : d ? signed(d) : '0'}</b><span class="to">${d ? `${full(was)} → ${full(will)}` : ''}</span></p>`).join('')}</div>`;
const sign = (k) => `<span class="sg ${k}">${icon(k)}</span>`;
export const title = (t, old) => `<div class="ttl"><h4>${old ? `<img src="${disc(old)}" alt="">` : ''}${t}</h4><button class="addup" data-tab="more">How it adds up</button></div>`;
// up, down: sets (two, four or six of a kind) it completes or breaks, as [kind, how many].
export const setMark = (up, down) => { const n = up.length + down.length, one = ([k, c]) => `<span class="set ${k}">${icon(k)}${c}<span class="${n > 2 ? 'sr' : ''}"> ${name(k)}</span></span>`, side = (c, t, l) => (l.length ? `<span class="${c}"><b>${t}</b> ${l.map(one).join('')}</span>` : ''); return n ? `<p class="setm">${side('up', 'Completes', up)}${side('down', 'Breaks', down)}</p>` : ''; };
// ---- Can I get it: all of it inside the button. cells: [number, what it is, 'short' where it is not enough].
export const energy = (v, live = false) => `${sign('energy')}<span ${live ? 'data-have' : ''}>${fmt(v)}</span>`;
export const go = (act, label, cells = [], off = false) => `<button class="go main" ${act} ${off ? 'disabled' : ''}><b>${label}</b>${cells.length ? `<span class="cells">${cells.map(([v, t, c = '']) => `<span class="${c}"><b>${v}</b><small>${t}</small></span>`).join('')}</span>` : ''}</button>`;
// how: bad (you would lose, or cannot), odd (it could go either way), ok (you should know).
export const warn = (how, k, big, small = '') => `<p class="${how}">${icon(k)}<span><b>${big}</b>${small ? `: ${small}` : ''}</span></p>`;
// ---- Everything else, one press away.
export const sec = (h, b) => (b ? `<section>${h ? `<h4>${h}</h4>` : ''}${b}</section>` : '');
export const adds = (what, base, L, M = []) => (L.length || M.length ? `<ul><li><span>${what}</span><b>${base}</b></li>${L.map(([t, v]) => `<li><span>${cap(t)}</span><b>+${pc(v)}</b></li>`).join('')}${M.map(([t, v]) => `<li><span>Then ${t}, on all of it</span><b>+${pc(v)}</b></li>`).join('')}</ul>` : '');
export const uniques = (w) => sec(w.rules.length > 1 ? 'Its Uniques' : 'Its Unique', w.rules.map((r) => `<p>${keyed(ruleOf(r))}.</p>`).join(''));
export { homeRings };
// ---- The whole card. you: the second side; folk: people and Food, for a planet of yours; names: what the tabs are called; act: the button; warns: lines under it.
export function cardOf(F, tab = 'world') {
  const T = [['world', 'The world'], ['you', F.names?.you ?? 'For you'], ...(F.folk ? [['folk', 'People']] : []), ['more', 'Details']], t = T.some(([k]) => k === tab) ? tab : 'world';
  return { tab: t, html: `${head(F)}<nav class="tabs" role="tablist">${T.map(([k, n]) => `<button role="tab" data-tab="${k}" aria-selected="${k === t}">${n}</button>`).join('')}</nav><div class="sides"><div class="s1">${world(F)}</div><div class="s2">${F.you}</div>${F.folk ? `<div class="s3">${F.folk}</div>` : ''}</div><div class="act">${F.act}${F.warns ? `<div class="warns">${F.warns}</div>` : ''}</div><div class="adds"><button class="back" data-tab="world">Back to the card</button>${F.more}</div>` };
}
