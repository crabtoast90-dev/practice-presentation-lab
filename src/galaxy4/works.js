// What a building does for one planet, in one line, worked out by the rules themselves: the same system is read with and without it (Brian, 2026-12-31, of the Bastion: "It says increases health by 3 times, but when I actually buy it, it only increases health by less than 100%. Let's fix the tooltip."). A share is only ever told without a planet (buildLine in data.js, for the help page and the documents), and there it says of what. scripts/galaxy4-lines.mjs holds both against the rules.
import { ADDS, buildLine, RES, worksOf } from './data.js';
import { read } from './core.js';
import { fmt, list, pc } from './words.js';
import { byId } from './worlds.js';

const full = (v) => (v >= 1000 && v < 10000 ? Math.round(v).toLocaleString('en-US') : fmt(v)), RK = Object.keys(RES);
const as = (sys, r, o) => read({ ...sys, rings: sys.rings.map((p, i) => (i === r ? { ...p, ...o } : p)), dirty: true, info: null });
// how: new (what it would do on a free planet), great (what making it Great adds to the plain one), has (what the one that stands there does now).
export function worksNow(sys, r, b, how) {
  const p = sys.rings[r], had = as(sys, r, how === 'great' ? { b, great: false } : { b: null, great: false }), has = as(sys, r, { b, great: how === 'great' || (how === 'has' && p.great) }), a = had.at[r], z = has.at[r];
  return { a, z, big: how === 'great' || (how === 'has' && p.great), near: z.near ?? [], others: has.L.filter((x) => x.r !== r).map((x) => { const y = had.at[x.r]; return { name: x.w.name, wall: x.wall - y.wall, earn: Object.fromEntries(RK.map((k) => [k, (x.earn[k] ?? 0) - (y.earn[k] ?? 0)])) }; }) };
}
const earned = (o) => RK.filter((k) => o[k] > .05).map((k) => `${fmt(o[k])} ${RES[k].name}`).join(', ');
// Who else gains: by name while they are few, together when every planet counts as beside it.
function beside(L, say, sum, tail = '') { const on = L.filter((q) => say(q)); return !on.length ? '; no planet beside it gains' : on.length < 3 ? `; beside it ${list(on.map((q) => `${q.name} gains ${say(q)}`))}${tail}` : `; the ${on.length} others gain ${sum(on)}${tail} together`; }
const walls = (L) => beside(L, (q) => (q.wall > .5 ? full(q.wall) : ''), (on) => full(on.reduce((a, q) => a + q.wall, 0))), earns = (L) => beside(L, (q) => earned(q.earn), (on) => earned(Object.fromEntries(RK.map((k) => [k, on.reduce((a, q) => a + q.earn[k], 0)]))), ' a year');
export function workLine(sys, r, b, how) {
  const { a, z, big, near, others } = worksNow(sys, r, b, how), more = how === 'great' ? ' more' : '', grown = (v, w, name, f = fmt) => (how === 'has' ? `${f(w - v)} of its ${f(w)} ${name} come from it` : `+${f(w - v)}${more} ${name} (${f(v)}\u00a0→\u00a0${f(w)})`);
  if (b === 'bastion') return grown(Math.round(a.wall), Math.round(z.wall), 'Health', full) + (big ? walls(others) : '');
  if (b === 'arsenal') return grown(a.strike, z.strike, 'Strike', full) + (big ? ', and it hits every enemy planet' : '');
  if (b === 'relay') { if (sys.rings[r].dark) return 'Nobody lends it Strike while it is dark'; const l = big ? 'all your other planets' : list(near.map((x) => x.w.name)); return z.strike - a.strike < .05 && !near.length ? 'No planet is beside it to lend it Strike' : `${grown(a.strike, z.strike, 'Strike', full)}, lent by ${sys.side ? l.replace('your', 'its') : l}`; }
  if (ADDS[b]) { const k = ADDS[b], d = (z.earn[k] ?? 0) - (a.earn[k] ?? 0); return how === 'has' ? `${fmt(d)} ${RES[k].name} a year come from it` : `+${fmt(d)}${more} ${RES[k].name} a year`; }
  if (!big) return buildLine(b, z.w); return `It earns ${pc(worksOf(b, z.w)[1])} more on top of everything${how === 'great' ? ` (now ${pc(worksOf(b, z.w)[0])})` : ''}${earns(others)}`;
}
// ---- A world whose planets beside it earn more of their own resource (eco.lend) or strike harder (war.lend), on a planet: what they really gain, not the share (Brian, 2026-12-31: "15% more" of what? 2027-01-01: "Strike in numbers too"). Worked out like a building: the same system is read with and without that trait. part: eco or war.
function unlent(sys, id, part) { const w = byId[id], t = w[part]; w[part] = { ...t, lend: 0 }; try { return read({ ...sys, dirty: true, info: null }); } finally { w[part] = t; } }
const gained = (part, o) => (part === 'war' ? (o.strike > .05 ? `${full(o.strike)} Strike` : '') : earned(o));
// What each planet beside the lender on ring r gains from it, what a Relay or the Crown makes of that included.
export function lends(sys, r, part = 'eco') { const I = read(sys), x = I.at[r]; if (!x?.w[part]?.lend || x.p.dark) return []; const O = unlent(sys, x.w.id, part); return x.near.map((y) => ({ name: y.w.name, r: y.r, got: part === 'war' ? { strike: y.strike - O.at[y.r].strike } : Object.fromEntries(RK.map((k) => [k, (y.earn[k] ?? 0) - (O.at[y.r].earn[k] ?? 0)])) })).filter((q) => gained(part, q.got)); }
// In one line; '' where nobody gains, and then the card keeps the rule. would: for a world you do not have yet.
export function lendLine(sys, r, would = false, part = 'eco') { const L = lends(sys, r, part), g = would ? 'would gain' : 'gains', yr = part === 'eco' ? ' a year' : ''; return !L.length ? '' : L.length < 3 ? `Beside it, ${list(L.map((q) => `${q.name} ${g} ${gained(part, q.got)}`))}${yr}` : `The ${L.length} others ${would ? g : 'gain'} ${gained(part, Object.fromEntries(Object.keys(L[0].got).map((k) => [k, L.reduce((a, q) => a + q.got[k], 0)])))}${yr} together`; }
// The other way round: what the planet on ring r gains from each lender beside it, by the reason that stands in its sum (core.js).
export const lentTo = (sys, r, part = 'eco') => new Map((read(sys).at[r]?.near ?? []).filter((y) => y.w[part]?.lend).map((y) => [`beside ${y.w.name}`, gained(part, lends(sys, y.r, part).find((q) => q.r === r)?.got ?? {})]));
