// Small pictures and wording shared by the page of the open galaxy.
import { BUILD, KINDS } from './data.js';

export const ICONS = {
  heat: { fill: 'M12.500 1.500c1 4 5.800 6 5.800 12a6.300 6.300 0 0 1-12.600 0c0-3 1.600-4.700 2.700-6.700.7 1.500 1.300 2.200 2.200 2.700C10.300 6.500 11 3.800 12.500 1.500z' }, cold: { stroke: 'M12 2v20 M3.300 7l17.400 10 M20.700 7L3.300 17' }, water: { fill: 'M12 1.500C15 6.500 19 10.500 19 15a7 7 0 0 1-14 0c0-4.500 4-8.500 7-13.500z' },
  light: { fill: 'M12 1l2.600 8.400L23 12l-8.400 2.600L12 23l-2.600-8.400L1 12l8.400-2.600z' }, shadow: { fill: 'M15.500 2a10 10 0 1 0 6 13.500A8.500 8.500 0 0 1 15.500 2z' },
  supply: { fill: 'M12 1.500 L21 6.700 V17.300 L12 22.500 L3 17.300 V6.700 Z' }, prosper: { fill: 'M12 1.500l3.100 7 7.400.7-5.600 5 1.700 7.500L12 17.800l-6.600 3.900 1.700-7.500-5.600-5 7.400-.7z' }, might: { stroke: 'M4 20 L20 4 M13 4h7v7 M4 13l7 7' }, wall: { fill: 'M12 2 L21 6 V12 C21 17 17 21 12 22.500 C7 21 3 17 3 12 V6 Z' },
  foundry: { stroke: 'M5 13l7-7 7 7 M5 20l7-7 7 7' }, accelerator: { fill: 'M3 4l9 8-9 8z M12 4l9 8-9 8z' }, relay: { stroke: 'M3 12h16 M13 5l7 7-7 7' }, kinship: { stroke: 'M9 6a6 6 0 1 0 0 12a6 6 0 1 0 0-12z M15 6a6 6 0 1 0 0 12a6 6 0 1 0 0-12z' }, vault: { fill: 'M12 1.500 L21 6.700 V17.300 L12 22.500 L3 17.300 V6.700 Z' }, bastion: { fill: 'M3 21V5h4v4h3V5h4v4h3V5h4v16z' },
};
const paths = {};
export function drawIcon(g, k, x, y, size, color) { const p = paths[k] ??= { fill: ICONS[k].fill && new Path2D(ICONS[k].fill), stroke: ICONS[k].stroke && new Path2D(ICONS[k].stroke) }; g.save(); g.translate(x - size / 2, y - size / 2); g.scale(size / 24, size / 24); if (p.fill) { g.fillStyle = color; g.fill(p.fill); } if (p.stroke) { g.strokeStyle = color; g.lineWidth = 3; g.lineCap = 'round'; g.stroke(p.stroke); } g.restore(); }
export const icon = (k, color = 'currentColor', cls = '') => `<svg class="ji ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[k].fill ? `<path d="${ICONS[k].fill}" fill="${color}"/>` : ''}${ICONS[k].stroke ? `<path d="${ICONS[k].stroke}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round"/>` : ''}</svg>`;
export const fmt = (n) => { const a = Math.abs(n); return a >= 9950 ? Math.round(n / 1000) + 'k' : a >= 1000 ? (n / 1000).toFixed(1).replace('.0', '') + 'k' : a >= 9.95 || a < .05 ? String(Math.round(n)) : n.toFixed(1).replace('.0', ''); };
export const signed = (n) => (n >= 0 ? '+' : '−') + fmt(Math.abs(n));
const one = (k, n, name) => `<bdi class="n ${k}" title="${name}">${icon(k)}${n}<span class="sr"> ${name}</span></bdi>`;
export const S_ = (n) => one('supply', n, 'Supply'), P_ = (n) => one('prosper', n, 'Prosperity'), M_ = (n) => one('might', n, 'Strength'), W_ = (n) => one('wall', n, 'Walls');
export const chip = (k) => `<span class="chip ${k}">${icon(k)}${KINDS[k].name}</span>`;
export const kinds = (w) => (w.kinds.length === 5 ? '<span class="chip prism">Every kind at once</span>' : w.kinds.map(chip).join(' '));
export const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
export const yrs = (n) => (n < .95 ? 'under a year' : n < 9.95 ? `${n.toFixed(1).replace('.0', '')} ${n.toFixed(1) === '1.0' ? 'year' : 'years'}` : `${Math.round(n)} years`);
const pc = (v) => Math.round(v * 100) + '%';
const FX = {
  hull: (v) => `Its walls are ${pc(v)} thicker`, quick: (v) => `It acts ${pc(v)} more often`, gift: (v) => `${S_('+' + v)} when you take it`, gp: (v) => `${P_('+' + v)} when you take it`, built: (v) => `Comes with ${/^[aeiou]/.test(v) ? 'an' : 'a'} ${BUILD[v].name}`, front: (v) => `Does ${pc(v)} more while it is outermost`, inner: (v) => `Does ${pc(v)} more while it is innermost`,
  lend: (v) => `The planets beside it do ${pc(v)} more`, shelter: (v) => `The planets beside it have ${pc(v)} thicker walls`, all: () => 'Its hits strike every enemy planet', war: (v) => `Hits ${pc(v)} harder`, calm: (v) => `Earns ${pc(v)} more outside a fight`, pay: (v) => `${S_('+' + v)} each time it puts out an enemy planet`, near: ([k, v]) => `Does ${pc(v)} more beside a ${KINDS[k].name} planet`,
  burn: (v) => `Leaves ${pc(v)} more Burn`, armour: (v) => `Puts on ${pc(v)} more Armour`, grow: (v) => `Grows ${pc(v)} faster`, speed: (v) => `Your whole system travels ${pc(v - 1)} faster`,
  nofade: () => 'Your Burn never fades', gate: () => 'All your planets count as being beside each other', deep: () => 'Your echoes reach one planet further inward', steam: () => 'The damage your Burn does mends your planets', glint: () => 'The Armour you put on earns Prosperity', shared: () => 'Mending, Armour and Growth reach all your planets', prism: () => 'All your planets are at home everywhere, and every pair counts',
};
export const RULE = ['nofade', 'gate', 'deep', 'steam', 'glint', 'shared', 'prism'];
export const extra = (f = {}) => Object.entries(f).map(([k, v]) => FX[k](v)).join('<br>');
export const traitWords = (w, i) => extra(w.traits[i][2]);
export const what = (w) => w.kinds.length === 5 ? ['It burns, armours, grows, charges and echoes, all in one act.'] : w.kinds.map((k) => KINDS[k].line);
export const list = (l) => (l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' and ' + l.at(-1));
