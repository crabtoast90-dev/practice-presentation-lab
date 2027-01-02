// The worlds found in this game (Brian, 2026-12-29, note 7): every world you have revealed in it and no other, to read, to narrow down and to find again on the map. Belongs to the page: it only looks at the game, no rule reads it.
// Nothing out of sight is given away. Who carries a world stands on that rival's own board, which can be opened at any time; a world somebody left where you have never looked is only "left somewhere".
import { KINDS, RES } from './data.js';
import { byId } from './worlds.js';
import { EK } from './core.js';
import { homeOf, icon, kinds, num, res, traitRows } from './words.js';
import * as R from './game.js';
import { RARITY } from '../planets/worlds.js';

const ORDER = ['legendary', 'rare', 'common'], WHO = { free: 'Free', mine: 'Yours', theirs: "Rivals'" };
export const LIBRARY = './planet-library.html?from=game';
export const foundIn = (stats) => [...new Set(stats?.seen ?? [])].filter((id) => byId[id]);
// Where a world is now, as far as you may know: { sys } with somebody, { node } free on your map, or {} left where you have not looked.
export function whereIs(G, id) { const s = G.sys.find((q) => q.rings.some((p) => p?.id === id)); if (s) return { sys: s }; const n = G.nodes.find((x) => x.world === id && x.taken < 0 && x.known[0]); return n ? { node: n.id } : {}; }
const whoOf = (at) => (at.sys ? (at.sys.side ? 'theirs' : 'mine') : 'free');

// Whether a world earns all of these resources and is of all of these elements: the same question in the list and on the map.
export const fitsAll = (w, res, kind) => [...res].every((k) => w.res.includes(k)) && [...kind].every((k) => w.kinds.includes(k));

export class Found {
  constructor() { this.clear(); }
  clear() { this.pick = { rarity: new Set(), res: new Set(), kind: new Set(), who: new Set() }; }
  list(G, stats) { const L = foundIn(stats).map((id, i) => ({ id, i, w: byId[id], at: whereIs(G, id) })); for (const x of L) x.who = whoOf(x.at); return L.sort((a, b) => ORDER.indexOf(a.w.rarity) - ORDER.indexOf(b.w.rarity) || b.i - a.i); } // the rarest first, among equals the last one found first
  fits(x) { const { rarity, res, kind, who } = this.pick; return (!rarity.size || rarity.has(x.w.rarity)) && (!who.size || who.has(x.who)) && fitsAll(x.w, res, kind); }
  press(group, k) { if (group === 'all') return this.clear(); const s = this.pick[group]; if (s.has(k)) s.delete(k); else s.add(k); }
  // look: a rival's colour; disc: the small globe of a world.
  html(G, stats, { look, disc, gives }) {
    const L = this.list(G, stats), on = L.filter((x) => this.fits(x)), me = G.sys[0], picked = Object.values(this.pick).some((s) => s.size), n = (f) => L.filter(f).length, first = byId[G.homes?.[0]];
    const b = (group, k, label, c) => `<button data-pick="${group}" data-k="${k}" class="${k}" aria-pressed="${this.pick[group].has(k)}">${label}<i>${c}</i></button>`;
    const tag = ({ at }) => (at.sys ? (at.sys.side ? `<b class="hold theirs">Belongs to ${at.sys.name.replace(/^The /, 'the ')}</b>` : '<b class="hold mine">Yours</b>') : at.node != null ? '<b class="hold free">Free</b>' : '<b class="hold lost">Location unknown</b>');
    const card = (x) => { const { w, at, who } = x, c = R.priceOf(w.id, me), show = at.node == null && !at.sys ? '' : `<button data-find="${w.id}">Show on map</button>`; return `<article class="${w.rarity} ${who}${show ? ' can' : ''}" data-world="${w.id}"${at.sys?.side ? ` style="--c:${look(at.sys).color}"` : ''}>${tag(x)}<div class="top"><img src="${disc(w.id)}" width="60" height="60" alt="" loading="lazy"><div><h3>${w.name}</h3><p><b class="rar">${RARITY[w.rarity]}</b> <span class="price">${num('energy', c)}${who === 'free' && at.node != null ? (me.energy >= c ? ' <small>enough now</small>' : '') : ''}</span></p></div></div><p class="is">${res(w)} ${kinds(w)}</p><p class="hm">${homeOf(w, gives(w))}</p>${traitRows(w)}${show || '<p class="soft">Another system left it somewhere you haven\'t explored.</p>'}</article>`; };
    return `<header><div><h2>Planets you've found</h2><p class="soft">${L.length ? `${L.length} revealed in this game${first && !L.some((x) => x.id === first.id) ? `, besides ${first.name}, your first planet` : ''}. Prices are what each costs you now.` : 'Every planet you reveal in this game shows up here.'}</p></div><button data-act="close">Back to the map</button></header>
<div class="picks"><div role="group" aria-label="Who has it">${Object.entries(WHO).map(([k, t]) => b('who', k, t, n((x) => x.who === k))).join('')}</div><div role="group" aria-label="Rarity">${ORDER.map((k) => b('rarity', k, RARITY[k], n((x) => x.w.rarity === k))).join('')}</div><div class="signs" role="group" aria-label="Resource, two for planets that earn both">${Object.keys(RES).map((k) => b('res', k, `${icon(k, RES[k].color)}<span>${RES[k].name}</span>`, n((x) => x.w.res.includes(k)))).join('')}</div><div class="signs" role="group" aria-label="Element, two for planets with both">${EK.map((k) => b('kind', k, `${icon(k)}<span>${KINDS[k].name}</span>`, n((x) => x.w.kinds.includes(k)))).join('')}</div></div>
<p class="count">${picked ? `${on.length} of ${L.length} <button class="quiet" data-pick="all" data-k="all">Show all</button>` : ''}</p>
<div class="worlds">${on.map(card).join('') || (L.length ? '<p class="soft">None of them match.</p>' : '<p class="soft">You haven\'t revealed any yet. Your probes look for them, and your system can fly to any place on the map.</p>')}</div>
<footer><a class="lib" href="${LIBRARY}" target="_blank" rel="opener" data-act="library">Planet library: every planet in the game</a></footer>`;
  }
}
