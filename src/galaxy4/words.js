// Small pictures and wording shared by the page of the fourth open galaxy. Every number is shown with its name or its sign, and every sign means one thing.
import { ARMOUR, BURN, CHARGE, ECHO, HOME, KINDS, MEND, ONES, POP, RES, RINGS, ZONES } from './data.js';
import { FIRE, ICE, NEW, SHADOW, WATER } from './elements.js';
export const ICONS = {
  heat: { fill: 'M12.500 1.500c1 4 5.800 6 5.800 12a6.300 6.300 0 0 1-12.600 0c0-3 1.600-4.700 2.700-6.700.7 1.500 1.300 2.200 2.200 2.700C10.300 6.500 11 3.800 12.500 1.500z' }, cold: { stroke: 'M12 2v20 M3.300 7l17.400 10 M20.700 7L3.300 17' }, water: { fill: 'M12 1.500C15 6.500 19 10.500 19 15a7 7 0 0 1-14 0c0-4.500 4-8.500 7-13.500z' },
  light: { fill: 'M12 7a5 5 0 1 0 0 10a5 5 0 1 0 0-10z', stroke: 'M12 1v2.500 M12 20.500V23 M1 12h2.500 M20.500 12H23 M4.200 4.200l1.800 1.800 M18 18l1.800 1.800 M4.200 19.800L6 18 M18 6l1.800-1.800' }, shadow: { fill: 'M15.500 2a10 10 0 1 0 6 13.500A8.500 8.500 0 0 1 15.500 2z' },
  energy: { fill: 'M14 1L4 14h6.500L9 23l11-14h-7z' }, food: { stroke: 'M12 23V8', fill: 'M12 9C12 4 9 2 9 2s-1 6 3 7z M12 9c0-5 3-7 3-7s1 6-3 7z M12 15c-1-5-6-5-7-5 0 5 4 6 7 5z M12 15c1-5 6-5 7-5 0 5-4 6-7 5z M12 21c-1-5-6-5-7-5 0 5 4 6 7 5z M12 21c1-5 6-5 7-5 0 5-4 6-7 5z' }, science: { fill: 'M8.500 1.500h7v2.500H14.500v5.500l6 10c1 1.700 0 3-1.800 3H5.300c-1.800 0-2.800-1.300-1.800-3l6-10V4H8.500z' }, prestige: { fill: 'M12 1.500l3.100 7 7.400.7-5.600 5 1.700 7.500L12 17.800l-6.600 3.900 1.700-7.500-5.600-5 7.400-.7z' },
  people: { fill: 'M12 2a5 5 0 1 0 0 10a5 5 0 1 0 0-10z M2.500 22.500c0-6 4-9 9.500-9s9.500 3 9.500 9z' }, strike: { stroke: 'M4 20 L20 4 M13 4h7v7 M4 13l7 7' }, might: { fill: 'M12 1.5l2.6 5.300 5.900-1.300-1.300 5.900L23 12.500l-5.300 2.600 1.300 5.900-5.900-1.300L12 23l-2.600-4.800-5.900 1.300 1.300-5.900L1 12.500l5.300-2.600-1.300-5.900 5.900 1.300z' }, wall: { fill: 'M12 2 L21 6 V12 C21 17 17 21 12 22.500 C7 21 3 17 3 12 V6 Z' },
  spin: { stroke: 'M20 12a8 8 0 1 1-2.600-5.900 M20.500 2v5h-5' }, people2: { fill: 'M12 2a5 5 0 1 0 0 10a5 5 0 1 0 0-10z' }, globe: { stroke: 'M12 6.500a5.500 5.500 0 1 0 .01 0z M4.500 16.500C1 20 3 21.500 8 18.500 M19.500 7.500C23 4 21 2.500 16 5.500' }, book: { stroke: 'M5 4h14v16H5z M9 9h6 M9 13h6' },
  all: { stroke: 'M3 12h18 M15 7l6 5-6 5 M5 12L17 2 M5 12l12 10' }, shatter: { stroke: 'M12 2v20 M3.300 7l17.400 10 M20.700 7L3.300 17 M9 4l3 3 3-3 M9 20l3-3 3 3' }, quick: { stroke: 'M4 4l8 8-8 8 M12 4l8 8-8 8' }, whirl: { stroke: 'M12 12a2.500 2.500 0 0 1 4 2a5 5 0 0 1-9 1a7 7 0 0 1 8-10a8.500 8.500 0 0 1 6 5' }, grow: { stroke: 'M4 21v-4 M9.500 21v-8 M15 21V8.500 M20.500 21V3' }, grudge: { stroke: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z M8.500 8.500l7 7 M15.500 8.500l-7 7' }, surge: { stroke: 'M5 23V3 M5 4h14l-4 4.500 4 4.500H5' }, rage: { stroke: 'M5 3l3 18 M11 2l3 20 M17 3l3 18' },
  foundry: { stroke: 'M5 13l7-7 7 7 M5 20l7-7 7 7' }, gardens: { stroke: 'M12 22V9 M12 14c-6 0-8-4-8-8 5 0 8 3 8 8z M12 11c0-5 3-8 8-8 0 5-3 8-8 8z' }, observatory: { stroke: 'M3 14L17 5l3 5L6 18z M11 16l-3 6 M12 15l5 7' }, arsenal: { stroke: 'M12 1v6 M12 17v6 M1 12h6 M17 12h6 M12 5a7 7 0 1 0 0 14a7 7 0 1 0 0-14z' }, relay: { stroke: 'M3 12h16 M13 5l7 7-7 7' }, bastion: { fill: 'M3 21V5h4v4h3V5h4v4h3V5h4v16z' },
};
const paths = {};
export function drawIcon(g, k, x, y, size, color) { const p = paths[k] ??= { fill: ICONS[k].fill && new Path2D(ICONS[k].fill), stroke: ICONS[k].stroke && new Path2D(ICONS[k].stroke) }; g.save(); g.translate(x - size / 2, y - size / 2); g.scale(size / 24, size / 24); if (p.fill) { g.fillStyle = color; g.fill(p.fill); } if (p.stroke) { g.strokeStyle = color; g.lineWidth = 3; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(p.stroke); } g.restore(); }
export const icon = (k, color = 'currentColor', cls = '') => `<svg class="ji ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[k].fill ? `<path d="${ICONS[k].fill}" fill="${color}"/>` : ''}${ICONS[k].stroke ? `<path d="${ICONS[k].stroke}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>` : ''}</svg>`;
export const fmt = (n) => { const a = Math.abs(n); return a >= 9950 ? Math.round(n / 1000) + 'k' : a >= 1000 ? (n / 1000).toFixed(1).replace('.0', '') + 'k' : a >= 9.95 || a < .05 ? String(Math.round(n)) : n.toFixed(1).replace('.0', ''); };
export const signed = (n) => (n >= 0 ? '+' : '−') + fmt(Math.abs(n)), pc = (v) => Math.round(v * 100) + '%';
const NAMES = { might: 'Strength', strike: 'Strike', wall: 'Health', people: 'People' }, nameOf = (k) => (RES[k] ?? KINDS[k])?.name ?? NAMES[k];
// A number with its sign; said: with its name as well.
export const num = (k, n, said = false) => `<bdi class="n ${k}" title="${nameOf(k)}">${icon(k)}${n}${said ? ` ${nameOf(k)}` : `<span class="sr"> ${nameOf(k)}</span>`}</bdi>`;
export const chip = (k) => `<span class="chip ${k}">${icon(k)}${nameOf(k)}</span>`;
export const kinds = (w) => (w.kinds.length === 5 ? '<span class="chip prism">Every element at once</span>' : w.kinds.map(chip).join(' '));
export const res = (w) => (w.res.length === 4 ? '<span class="chip prism">Every resource at once</span>' : w.res.map(chip).join(' '));
export const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
export const yrs = (n) => (n < .95 ? 'under a year' : n < 9.95 ? `${n.toFixed(1).replace('.0', '')} ${n.toFixed(1) === '1.0' ? 'year' : 'years'}` : `${Math.round(n)} years`);
export const list = (l) => (l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' and ' + l.at(-1));
// ---- Keywords: a short line on the card, and the whole story when you point at the word (or press it).
export const KEYS = {
  strike: ['Strike', 'strike', 'How hard one hit lands. Planets further in strike more often.'],
  burn: ['Burn', 'heat', 'Left on whatever a Fire planet hits. It keeps hurting every second, and Armour does not stop it. It fades slowly.'],
  armour: ['Armour', 'cold', 'Goes on your outermost planet, the one that is hit first, and takes hits before its Health does. Burn goes straight through it. Ice strikes hit harder for all the Armour you have.'],
  mending: ['Mending', 'water', 'Each strike repairs your most hurt planet by this much. What nobody needs goes into its next strike.'],
  charge: ['Charge', 'light', `Every time this planet strikes, it charges the planets right beside it, inward and outward. The next strike of a charged planet hits ${CHARGE === 2 ? 'twice' : CHARGE + ' times'} as hard, and then the Charge is gone.`],
  echo: ['Echo', 'shadow', `When it strikes, the next planet inward strikes again at once, at ${Math.round(ECHO * 100)}% strength.`],
  // what makes one planet fight unlike the others: named, and beside its Strike, like the five above (Brian, 2026-12-26)
  all: ['Barrage', 'all', 'Each strike hits all enemy planets at once, not only the outermost. One planet alone takes all of it, each of four takes half, each of six 41%. What the strike leaves behind, such as Burn, is left on every one of them.'],
  quick: ['Haste', 'quick', 'It turns, and so strikes, this much faster than other planets on the same ring.'],
  whirl: ['Frenzy', 'whirl', 'It turns, and so strikes, this much faster with every second of a fight. At 5%, after 20 seconds it strikes twice as often.'],
  grow: ['Growth', 'grow', 'Each strike it makes in a fight makes all its next ones this much harder. A strike set off by an Echo counts too. It starts again in the next fight.'],
  grudge: ['Revenge', 'grudge', 'It strikes this much harder for each of your planets that has gone dark.'],
  surge: ['Rally', 'surge', 'All your planets turn, and so strike, this much faster for each of them that has gone dark. Only while this planet is still lit.'],
  rage: ['Rage', 'rage', 'The more it is hurt, the harder it strikes: up to this much, just before it goes dark.'],
  health: ['Health', 'wall', 'How much a planet can take before it goes dark. In a fight, Armour is used up first. Late in the game strikes outgrow Health, so in a fight the Health on both sides counts several times over; the fight tells you how many. It comes back by itself between fights.'],
  strength: ['Strength', 'might', 'Your whole system in a fight, as one number: how strong an opponent it can just beat, found by trial fights at full Health. Between two systems of about the same Strength either may win; the forecast on a card plays the very fight.'],
  beside: ['Beside', null, 'The next planet inward and the next one outward. Free rings in between do not matter.'],
  home: ['At home', null, `On a ring of its own climate, hot, mild or cold, a planet earns ${Math.round(HOME * 100)}% more. Terraforming adds to that.`],
};
export const key = (k, text) => `<span class="kw k-${k}" data-kw="${k}" tabindex="0">${text ?? KEYS[k][0]}</span>`;
export const keyTip = (k) => `<b>${KEYS[k][1] ? icon(KEYS[k][1]) : ''}${KEYS[k][0]}</b><span>${KEYS[k][2]}</span>`;
const WORDS = [[/\b(Burn)\b/, 'burn'], [/\b(Armour)\b/, 'armour'], [/\b([Mm]ending|[Mm]ends)\b/, 'mending'], [/\b(Charged?|charged?|charges)\b/, 'charge'], [/\b(Echo(?:ed|es)?|echo(?:ed|es)?)\b/, 'echo'], [/\b(Health)\b/, 'health'], ...(NEW.cold ? [[/\b([Ss]hatter(?:s|ed)?)\b/, 'shatter']] : [])];
export const keyed = (t) => { for (const [re, k] of WORDS) { const m = re.exec(t); if (m) return keyed(t.slice(0, m.index)) + key(k, m[1]) + keyed(t.slice(m.index + m[1].length)); } return t; }; // makes the fight words in a plain sentence pressable
const SHOW = { heat: 'burn', cold: 'armour', water: 'mending', light: 'charge', shadow: 'echo' };
// What one element adds to a strike, in two words: "4 Burn". v: the number, worked out from its trait or from how it stands now.
export const effect = (k, v, card = false) => `<span class="fx ${k}">${icon(k, card ? KINDS[k].color : undefined)}${k === 'light' || k === 'shadow' ? '' : fmt(v) + ' '}${key(SHOW[k])}${k === 'light' || k === 'shadow' ? (v ? ' ' + v : '') : ''}</span>`;
const a = (k) => `${/^[aeiou]/i.test(nameOf(k)) ? 'an' : 'a'} ${nameOf(k)} planet`;
// The keywords that make one planet fight unlike others: which, how much in percent (null where there is no number), and what it does in a few words.
const POWERS = { all: 'every strike hits all enemy planets', quick: 'it strikes that much faster', whirl: 'it strikes that much faster with every second', grow: 'every strike makes its next ones that much harder', grudge: 'it strikes that much harder for each of your planets that is dark', surge: 'all your planets strike that much faster for each one that is dark, while this one is lit', rage: 'up to that much harder the more it is hurt' };
export const powersOf = (t) => (t.type === 'war' ? Object.keys(POWERS).filter((k) => t[k]).map((k) => ({ k, v: k === 'all' ? null : Math.round(t[k] * 100), told: POWERS[k] })) : []);
const FORCE = '#ffc2ad';
export const powerWord = ({ k, v }, card = false) => `<span class="fx pw">${icon(k, card ? FORCE : undefined)}${v == null ? '' : v + '% '}${key(k)}</span>`;
const RULES = {
  trophy: `All your planets strike ${pc(ONES.trophy)} harder for every fight you have won, before or after you found it`, crown: `Your outermost planet adds ${pc(ONES.crown)} of the Strike of all your other planets to its own`, thorn: `${pc(ONES.thorn)} of the damage your outermost planet takes goes back to whoever dealt it`, phoenix: `In every fight, the first planet you lose comes back at once with ${pc(ONES.phoenix)} of its Health`, bloom: `Every person born anywhere in your system brings ${ONES.bloom} Prestige and ${ONES.bloom} Science`, temper: `All your planets strike ${pc(ONES.temper)} harder for each Fire and each Ice planet you have. One that is both counts twice`, haven: 'Every person adds twice as much to the Health of their planet', renown: `All your planets strike ${pc(ONES.renown)} harder for each Prestige planet you have`, swell: `Every planet and the capital earn ${pc(ONES.swell)} more for each technology you have`,
  winters: `Each of your planets strikes ${+(ONES.winters[0] * 100).toFixed(1)}% harder for every year since you took it, up to ${pc(ONES.winters[1])}`, tribute: `Each Prestige planet you have also earns Energy and Science, each worth ${pc(ONES.tribute)} of its trait's Prestige`, double: 'Every element and every resource you have counts as one more planet of its kind towards its bonuses',
  gate: 'All your planets count as being beside each other, so whatever helps a neighbour helps all of them', deep: 'Your Echoes reach one planet further inward, and strike at full strength', eclipse: 'Every planet that an Echo of yours sets off strikes charged', steam: 'The damage your Burn does mends your planets', nofade: 'Your Burn never fades', homely: 'Each planet on a ring of its own climate also earns 2.5 Prestige a year', crowd: 'Every planet and the capital earn 1% more for each person in your whole system', storm: 'Your system travels 50% faster', levy: 'Every person adds twice as much to your strikes', chain: 'When a charged planet strikes, its Charge passes on to the next planet inward', prism: 'All your planets are at home on every ring, and each pair or four of a kind counts for more',
};
export const ruleOf = (r) => RULES[r];
// A trait in one or two sentences.
export function traitLine(t) {
  if (t.type === 'one') return `<span class="rule">${keyed(RULES[t.rule])}.</span>`; const o = [];
  if (t.type === 'eco') { o.push(`${Object.entries(t.earn).map(([k, v]) => num(k, '+' + v, true)).join(' ')} a year.`); const m = 'more';
    if (t.near) o.push(`${pc(t.near[1])} ${m} beside ${a(t.near[0])}.`); if (t.city) o.push(`${pc(t.city[1])} ${m} from ${t.city[0]} people.`); if (t.inner) o.push(`${pc(t.inner)} ${m} as your innermost planet.`); if (t.outer) o.push(`${pc(t.outer)} ${m} as your outermost planet.`); if (t.age) o.push(`${pc(t.age)} ${m} for each year with you, up to 100%.`); if (t.many) o.push(`${pc(t.many[1])} ${m} for each other ${nameOf(t.many[0])} planet you have.`); if (t.lend) o.push(`The planets beside it earn ${pc(t.lend)} more.`); if (t.win) o.push(`${Object.entries(t.win).map(([k, v]) => num(k, '+' + v, true)).join(' ')} each time you win a fight.`); return o.join(' '); }
  const n = t.el.length, hit = t.pow * t.el.reduce((q, k) => q + KINDS[k].strike, 0) / n, V = { heat: hit * BURN.leave * (1 + (t.burn ?? 0)), cold: hit * ARMOUR.put * (1 + (t.armour ?? 0)), water: hit * MEND.put * (1 + (t.mend ?? 0)) };
  o.push(`<span class="fx">${icon('strike', '#ff8f7a')}${fmt(hit)} ${key('strike')}</span>`, ...powersOf(t).map((q) => powerWord(q, true)), ...t.el.map((k) => effect(k, V[k], true))); const m = [], b = key('beside', 'beside'); if (n > 1) m.push(n > 2 ? 'fights as all five elements at once' : `fights as ${nameOf(t.el[0])} and ${nameOf(t.el[1])} at once`); // what only rare and legendary worlds can do, so it is said
  if (t.hull) o.push(`<span class="fx">${icon('wall', '#c6d0e4')}+${pc(t.hull)} ${key('health')}</span>`); if (t.near) m.push(`+${pc(t.near[1])} ${b} ${a(t.near[0])}`); if (t.front) m.push(`+${pc(t.front)} while outermost`); if (t.many) m.push(`+${pc(t.many[1])} for each other ${nameOf(t.many[0])} planet you have`); if (t.city) m.push(`+${pc(t.city[1])} from ${t.city[0]} people`); if (t.lend) m.push(`+${pc(t.lend)} for planets ${b} it`);
  return `<span class="fxs">${o.join(' ')}</span>${m.length ? `<span class="fxm">${m.join(', ').replace(/^[a-z]/, (c) => c.toUpperCase())}</span>` : ''}`;
}
// ---- For the big moment of a reveal: the numbers of a trait, its colour, and how it measures against an ordinary one of the same sort.
const COMMON = { eco: 5.2, war: 10 }, COLORS = { energy: '#ffc53d', food: '#9fdc62', science: '#6fd3ff', prestige: '#fff0c2' };
export function setCommon(eco, war) { COMMON.eco = eco; COMMON.war = war; }
export const worth = (t) => (t.type === 'eco' ? Object.values(t.earn).reduce((a, b) => a + b, 0) : t.type === 'war' ? t.pow : 0);
export function power(t) {
  if (t.type === 'one') return { color: '#f2c572', list: [], more: '', ratio: 0 }; const rest = traitLine(t);
  if (t.type === 'eco') { const k = Object.keys(t.earn); return { color: COLORS[k[0]], list: k.map((x) => [icon(x, COLORS[x]), t.earn[x], `<span class="nw">${nameOf(x)} a year</span>`]), more: rest.replace(/^.*? a year\.\s*/, ''), ratio: worth(t) / COMMON.eco }; }
  const n = t.el.length, hit = t.pow * t.el.reduce((q, k) => q + KINDS[k].strike, 0) / n, V = { heat: hit * BURN.leave * (1 + (t.burn ?? 0)), cold: hit * ARMOUR.put * (1 + (t.armour ?? 0)), water: hit * MEND.put * (1 + (t.mend ?? 0)) }, m = /<span class="fxm">(.*)<\/span>$/.exec(rest); const tidy = (v) => Math.round(v * (v < 10 ? 10 : 1)) / (v < 10 ? 10 : 1);
  return { color: KINDS[t.el[0]].color, list: [[icon('strike', '#ff8f7a'), tidy(hit), key('strike')], ...powersOf(t).map(({ k, v }) => [icon(k, FORCE), v, key(k), '% ']), ...t.el.map((k) => [icon(k, KINDS[k].color), V[k] == null ? null : tidy(V[k]), key(SHOW[k])]), ...(t.hull ? [[icon('wall', '#c6d0e4'), Math.round(t.hull * 100), key('health'), '% more ']] : [])], more: [...powersOf(t).map(({ told }) => told.replace(/^./, (c) => c.toUpperCase())), ...(m ? [m[1]] : [])].join('. '), ratio: t.pow / COMMON.war };
}
export const emblem = (t) => (t.type === 'one' ? '<svg viewBox="0 0 100 100"><path d="M50 4 61 36 95 37 68 57 78 90 50 70 22 90 32 57 5 37 39 36Z" fill="currentColor"/></svg>' : (t.type === 'eco' ? Object.keys(t.earn).map((k) => icon(k, COLORS[k])) : t.el.map((k) => icon(k, KINDS[k].color))).slice(0, 5).join(''));
// One order wherever a world's traits are listed (Brian, 2026-12-28): its Unique, what it earns, how it fights. Never list w.traits itself: that is the order of the reveal, the rarest last.
export const ORDER = ['one', 'eco', 'war'], listed = (w) => w.traits.slice().sort((a, b) => ORDER.indexOf(a[2].type) - ORDER.indexOf(b[2].type));
export const traitTag = (t) => (t.type === 'one' ? '<b class="tt one">Unique</b>' : t.type === 'eco' ? `<b class="tt eco">Earns${t.rare ? ', rare' : ''}</b>` : `<b class="tt war">Fights${t.rare ? ', rare' : ''}</b>`);
export const traitWords = (w, i) => traitLine(w.traits[i][2]);
// What a trait does besides its plain numbers: the part that makes a rare one rare.
export const traitMore = (t) => (t.type === 'eco' ? traitLine(t).replace(/^.*? a year\.\s*/, '') : (/<span class="fxm">(.*)<\/span>$/.exec(traitLine(t))?.[1] ?? '') && /<span class="fxm">(.*)<\/span>$/.exec(traitLine(t))[1] + '.');
// The traits on a world's card: sign, name and numbers share a line where they can, and the Unique has a box of its own. say: other words for a trait, for a planet whose numbers are those of now.
export const traitRows = (w, say = traitLine) => listed(w).map((x) => { const [n, , t] = x; return `<div class="t ${t.type}${t.rare ? ' rare' : ''}" data-trait="${t.type}"><p class="tn">${t.type === 'one' ? `<i class="star">${emblem(t)}</i>` : traitTag(t)}<b>${n}</b>${t.type === 'one' ? traitTag(t) : ''}</p><div class="tw">${say(t, x)}</div></div>`; }).join('');
// The six rings as six small bars, inside to outside, with the ones of a climate lit.
export const homeRings = (c) => (c ? `<span class="hr" aria-hidden="true">${RINGS.map((q) => `<i class="${q.zone === c ? 'on' : ''}" style="--z:${ZONES[q.zone].color}"></i>`).join('')}</span>` : '');
export const homeLine = (c) => (c ? `${homeRings(c)}<b style="color:${ZONES[c].color}">Home: the ${c} rings</b>` : '');
export { ARMOUR, BURN, CHARGE, ECHO, MEND };
// ---- The words of the elements as reworked on 2026-12-30 (elements.js); an element that is put back keeps the old ones above.
{ const part = (x) => (x === .5 ? 'half' : x === .75 ? 'three quarters' : pc(x)), N = { 3: 'third', 4: 'fourth', 5: 'fifth' }, as = (x) => ({ 2: 'twice', 3: 'three times' }[x] ?? `${x} times`);
  if (NEW.heat) KEYS.burn[2] = `Left on whatever a Fire planet hits. It hurts every second, Armour does not stop it, and it fades slowly. When the planet goes dark, ${part(FIRE.pass)} of the Burn on it passes to the next one, so Fire grows over a fight.`;
  if (NEW.cold) { KEYS.armour[2] = 'Goes on your outermost planet, the one that is hit first, and takes hits before its Health does. Burn goes straight through it.'; KEYS.shatter = ['Shatter', 'shatter', `Every ${N[ICE.every]} strike of all your Ice planets together shatters: it hits ${as(ICE.hit)} as hard${ICE.freeze ? `, and the planet it hits stands frozen for ${ICE.freeze === 1 ? 'a second' : ICE.freeze + ' seconds'}: it neither turns nor strikes` : ''}.`]; }
  if (NEW.water) KEYS.mending[2] = `Each strike repairs your most hurt planet by this much. A planet it really repairs turns and strikes ${pc(WATER.fast)} faster for ${WATER.last} seconds. Each further Water planet that mends the same one adds ${part(WATER.next)} as much as the one before.`;
  if (NEW.shadow) { KEYS.echo[2] = `When it strikes, the strike bounces on to the next enemy planet inward, at ${part(SHADOW.bounce)} strength. A Charge, Burn or a shatter in it goes along. It does not count as a strike of its own.`; Object.assign(RULES, { deep: 'Your Echoes reach one enemy planet further, and hit at full strength', eclipse: 'Every Echo of yours is charged: it hits twice as hard' }); }
}
