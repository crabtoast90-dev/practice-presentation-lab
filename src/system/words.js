// Small pictures and wording shared by the page: one icon per job, the badge that says what a planet does each lap, and what each trait adds.
import { ICONS as OLD } from '../orbit/icons.js';
import { FAMILY, JOBS, GAME as G, byId } from './data.js';
import { number } from './fight.js';

export const ICONS = { ...OLD, supply: { fill: 'M12 1.500 L21 6.700 V17.300 L12 22.500 L3 17.300 V6.700 Z' }, prosper: { fill: 'M12 1.500l3.100 7 7.400.700-5.600 5 1.700 7.500L12 17.800l-6.600 3.900 1.700-7.500-5.600-5 7.400-.700z' }, hull: { fill: 'M4 21V10h3V6h3V2h4v4h3v4h3v11z' } };
const paths = {};
export function drawIcon(g, job, x, y, size, color) {
  const p = paths[job] ??= { fill: ICONS[job].fill && new Path2D(ICONS[job].fill), stroke: ICONS[job].stroke && new Path2D(ICONS[job].stroke) };
  g.save(); g.translate(x - size / 2, y - size / 2); g.scale(size / 24, size / 24); if (p.fill) { g.fillStyle = color; g.fill(p.fill); } if (p.stroke) { g.strokeStyle = color; g.lineWidth = 3; g.lineCap = 'round'; g.stroke(p.stroke); } g.restore();
}
export const icon = (job, color = 'currentColor') => `<svg class="ji" viewBox="0 0 24 24" aria-hidden="true">${ICONS[job].fill ? `<path d="${ICONS[job].fill}" fill="${color}"/>` : ''}${ICONS[job].stroke ? `<path d="${ICONS[job].stroke}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round"/>` : ''}</svg>`;
export const SUP = '<svg class="ic sup" viewBox="0 0 24 24" aria-hidden="true"><path d="' + ICONS.supply.fill + '"/></svg>', PRO = '<svg class="ic pro" viewBox="0 0 24 24" aria-hidden="true"><path d="' + ICONS.prosper.fill + '"/></svg>';
export const S_ = (n) => `<bdi class="n">${SUP}${n}<span class="sr"> Supply</span></bdi>`, P_ = (n) => `<bdi class="n">${PRO}${n}<span class="sr"> Prosperity</span></bdi>`, gain = (s, p) => [s ? S_('+' + s) : '', p ? P_('+' + p) : ''].join('');
export const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`, times = (n) => (n === 1 ? 'once a turn' : n === 2 ? 'twice a turn' : `${n} times a turn`);

// The one badge: family colour, job icon, one number.
export const says = (job, n) => (job === 'pulse' ? n + ' all' : JOBS[job].growth ? n + '+' : String(n));
export const badge = (id, n = byId[id].n, cls = '') => { const j = JOBS[byId[id].job]; return `<span class="bdg ${j.family} ${cls}" title="${j.name}">${icon(byId[id].job)}${says(byId[id].job, n)}</span>`; };
export const does = (id, n) => JOBS[byId[id].job].does(n);
const EXTRA = {
  s: (n) => `${S_('+' + n)} at once`, p: (n) => `${P_('+' + n)} at once`, tough: () => 'Every building on it is harder to knock out', built: () => 'Comes with a second building', quick: () => 'If it goes dark, it relights a turn sooner',
  leap: () => 'Its shot runs on to the next planet in, for half', self: () => 'Its shield covers itself as well', loot: () => 'Fights you win pay half as much again', speed: (n) => (n >= 2 ? 'Your system and probes fly twice as far' : 'Your system and probes fly further'), carry: () => 'Damage left over goes on to the next planet in', feed: () => 'Every other planet you hold does a quarter more',
};
export const extra = (f = {}) => Object.entries(f).map(([k, v]) => EXTRA[k](v)).join('<br>');
// A trait's effect in words. The first trait of a world is always its job.
export const traitWords = (w, i) => { const j = JOBS[w.job]; return i ? extra(w.traits[i][2]) : `${badge(w.id)} ${j.name}. Each lap it ${j.does(w.n)}`; };
export const traitList = (w, n) => `<dl>${w.traits.map(([a, , f], i) => `<dt>${a}</dt><dd>${i ? extra(f) : `Each lap it ${does(w.id, n ?? w.n)}`}</dd>`).join('')}</dl>`;
// What a building would add to a planet, for the two buttons.
export function adds(p, ring, k, feed) {
  const w = byId[p.id], j = JOBS[w.job], slot = p.b.findIndex((b) => !b || b.ruin), now = number(p, ring, feed), then = number({ ...p, b: p.b.map((b, i) => (i === slot ? { k, paid: 0 } : b)) }, ring, feed);
  if (then !== now) return `<span class="step">${icon(w.job)}${says(w.job, now)} <i>to</i> ${says(w.job, then)}</span>`; return k === 'econ' ? `<span>${S_('+' + G.econ.flat)} a turn</span>` : '<span>Thicker walls, no more income</span>';
}
export const color = (id) => FAMILY[byId[id].family].color;
