import { sfx } from './sfx.js';
// Vesper Hall: three-screen academy UI. Fixed 1920x1200 stage, scaled to fit the window.
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const stage = $('#stage'), view = $('#view'), Q = new URLSearchParams(location.search);

// ---------- art ----------
const ART = { // trimmed cutouts: size and head centre (0..1 across)
  'sorceress-hi': [1183, 1800, .525], 'knight-hi': [985, 1800, .494], 'sorceress-release': [845, 1017, .442], 'knight-guard': [746, 1022, .393],
  'sorceress-windup': [564, 1014, .526], 'knight-charge': [652, 1011, .396], 'knight-release': [889, 1010, .571], 'sorceress-idle': [612, 1018, .485],
  'knight-windup': [884, 1028, .547], 'knight-idle': [841, 1018, .439],
};
const src = a => `assets/${a}.webp`;
const face = (a, s, z = 4.6) => { const [w, h, hx] = ART[a], H = s * z, k = H / h, W = w * k; return `background-image:url(${src(a)});background-size:${W.toFixed(1)}px auto;background-position:${(s / 2 - hx * W).toFixed(1)}px ${(z > 5 ? -s * .12 : -s * .02).toFixed(1)}px`; };
// a figure that fills a box, bottom-centred
const fig = (a, cls = '') => `<div class="fig ${cls}"><div class="breath"><img src="${src(a)}" alt="" style="object-fit:contain;object-position:50% 0"></div></div>`;

// ---------- data ----------
const STATS = [['arcana', 'Arcana', 'ARC'], ['valor', 'Valor', 'VAL'], ['poise', 'Poise', 'POI'], ['insight', 'Insight', 'INS'], ['charm', 'Charm', 'CHA'], ['resolve', 'Resolve', 'RES']];
const IC = {
  arcana: '<path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z"/>',
  valor: '<path d="M5 19L19 5M15 4h5v5M7 14l3 3M4 20l3-3"/>',
  poise: '<path d="M20 4C10 4 5 10 4 20c4-6 8-8 12-9M9 15c3-3 6-4 9-4"/>',
  insight: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  charm: '<path d="M12 21s-8-5.2-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 10c0 5.8-8 11-8 11z"/>',
  resolve: '<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z"/><path d="M12 7v10M8 11h8"/>',
};
const icon = k => `<svg viewBox="0 0 24 24" class="ic">${IC[k]}</svg>`;
const HOUSES = [{ id: 'raven', n: 'Raven', c: '#6d8cff', p: 5110 }, { id: 'flame', n: 'Flame', c: '#ff6a3d', p: 4820, me: 1 }, { id: 'tide', n: 'Tide', c: '#38c9b8', p: 4390 }, { id: 'thorn', n: 'Thorn', c: '#9bd35a', p: 3970 }];
const HC = Object.fromEntries(HOUSES.map(h => [h.n, h.c]));
const S = (a, v, p, i, c, r) => ({ arcana: a, valor: v, poise: p, insight: i, charm: c, resolve: r });
const FELLOWS = [
  { id: 'seraphine', f: 'Seraphine', l: 'Vale', art: 'sorceress-hi', disc: 'Hex Arcanist', year: 'Fifth Year', age: 23, s: S(19, 8, 15, 16, 17, 12),
    ab: [['Nightglass Hex', 'Curse · 2 turns', 'Marks a foe; every spell that lands on it deals <b>+30% damage</b>.'], ['Velvet Eclipse', 'Signature · once per duel', 'Blots out the field. Allies vanish from sight and recover <b>2 Resolve</b>.']],
    fam: { gm: ['Ysolde Vale', 'Flame'], gf: ['Corin Marrow', 'Tide'], m: ['Liria Vale', 'Flame'], fa: ['Aurel Dane', 'Raven'] }, trait: ['Ember-blooded', '+2 Arcana from the Vale line'],
    need: ['Bond Rite offered', 'House Raven asks for her hand in a rite', '#e9c47c'] },
  { id: 'aurelie', f: 'Aurélie', l: 'Dorne', art: 'knight-hi', disc: 'Warden Knight', year: 'Fifth Year', age: 24, s: S(9, 18, 14, 11, 13, 19),
    ab: [['Oathbound Aegis', 'Ward · 1 turn', 'Takes every blow aimed at a bonded ally and <b>halves</b> it.'], ['Dawnbreak Charge', 'Signature · once per duel', 'Crosses the field in a line of light, striking all foes for <b>Valor ×3</b>.']],
    fam: { gm: ['Maud Dorne', 'Flame'], gf: ['Edric Dorne', 'Flame'], m: ['Ilse Dorne', 'Flame'], fa: ['Garran Holt', 'Thorn'] }, trait: ['Sworn Line', '+2 Resolve; never breaks an oath'] },
  { id: 'isolde', f: 'Isolde', l: 'Marrow', art: 'sorceress-release', disc: 'Stormcaller', year: 'Fourth Year', age: 22, s: S(17, 10, 11, 14, 12, 9),
    ab: [['Chain Tempest', 'Storm · 3 targets', 'Lightning leaps between foes, <b>+1 jump</b> for each Arcana above 15.'], ['Eye of the Gale', 'Signature', 'Becomes untouchable for a turn, then releases it all.']],
    fam: { gm: ['Wren Marrow', 'Tide'], gf: ['Osric Marrow', 'Tide'], m: ['Hela Marrow', 'Flame'], fa: ['Tam Ashe', 'Flame'] }, trait: ['Storm-touched', '+1 Arcana, −1 Resolve'],
    need: ['Exhausted', 'Rest her this week or risk injury', '#ff7a5c'] },
  { id: 'maelis', f: 'Maelis', l: 'Thorne', art: 'knight-guard', disc: 'Aegis Adept', year: 'Third Year', age: 21, s: S(10, 15, 16, 12, 10, 17),
    ab: [['Mirror Ward', 'Ward', 'Reflects the next spell back at its caster for <b>60%</b>.'], ['Unbroken', 'Signature', 'Cannot fall below 1 vigour for two turns.']],
    fam: { gm: ['Odile Thorne', 'Thorn'], gf: ['Bram Thorne', 'Thorn'], m: ['Senna Thorne', 'Flame'], fa: ['Rook Ellery', 'Flame'] }, trait: ['Thornwall', '+2 Poise'] },
  { id: 'corvina', f: 'Corvina', l: 'Ashgrove', art: 'sorceress-windup', disc: 'Witchfire Adept', year: 'Third Year', age: 21, s: S(16, 9, 12, 13, 15, 11),
    ab: [['Witchfire', 'Burn · 3 turns', 'Green fire that <b>spreads</b> to the nearest foe each turn.'], ['Ashen Waltz', 'Signature', 'Swaps places with any foe, leaving fire behind.']],
    fam: { gm: ['Mira Ashgrove', 'Flame'], gf: ['Hale Ashgrove', 'Flame'], m: ['Thea Ashgrove', 'Flame'], fa: ['Fen Crowe', 'Raven'] }, trait: ['Ashborn', '+1 Arcana, +1 Charm'],
    need: ['Examination tomorrow', 'Pyromancy finals; her Insight is borderline', '#7fb4ff'] },
  { id: 'brielle', f: 'Brielle', l: 'Haverick', art: 'knight-charge', disc: 'Lance Adept', year: 'Fourth Year', age: 23, s: S(8, 19, 13, 10, 12, 15),
    ab: [['Spearline', 'Strike', 'Pierces the front foe and the one behind for <b>Valor ×1.5</b>.'], ['Banner Charge', 'Signature', 'Every ally gains <b>+3 Valor</b> for the turn.']],
    fam: { gm: ['Ida Haverick', 'Flame'], gf: ['Joss Haverick', 'Flame'], m: ['Rhea Haverick', 'Flame'], fa: ['Col Haverick', 'Flame'] }, trait: ['Old Flame', '+1 Valor, +1 Resolve'] },
  { id: 'liane', f: 'Liane', l: 'Sorrel', art: 'knight-release', disc: 'Mirrorblade', year: 'Fourth Year', age: 22, s: S(13, 15, 17, 12, 11, 10),
    ab: [['Glass Riposte', 'Counter', 'After a dodge, strikes back at <b>double</b> speed.'], ['Shatterstep', 'Signature', 'Leaves three reflections; foes strike the wrong one.']],
    fam: { gm: ['Noor Sorrel', 'Raven'], gf: ['Piet Sorrel', 'Raven'], m: ['Cass Sorrel', 'Flame'], fa: ['Arno Lisle', 'Flame'] }, trait: ['Quickglass', '+2 Poise'] },
  { id: 'odette', f: 'Odette', l: 'Vayne', art: 'sorceress-idle', disc: 'Veilweaver', year: 'Fifth Year', age: 24, s: S(15, 7, 14, 18, 16, 12),
    ab: [['Silken Veil', 'Illusion', 'Hides one ally; their next strike is a <b>certain hit</b>.'], ['Thousand Doors', 'Signature', 'Rewinds the last turn for the whole party.']],
    fam: { gm: ['Esme Vayne', 'Raven'], gf: ['Ivo Vayne', 'Raven'], m: ['Lune Vayne', 'Raven'], fa: ['Sol Draycott', 'Flame'] }, trait: ['Raven-sighted', '+2 Insight'] },
  { id: 'rosalind', f: 'Rosalind', l: 'Kestrel', art: 'knight-windup', disc: 'Duelist', year: 'Third Year', age: 21, s: S(9, 17, 16, 11, 14, 12),
    ab: [['Feint and Fall', 'Strike', 'If the foe guarded last turn, this <b>breaks</b> the guard.'], ['Kestrel Dive', 'Signature', 'Falls from above for <b>Valor ×2.5</b>; cannot be blocked.']],
    fam: { gm: ['Vey Kestrel', 'Tide'], gf: ['Lor Kestrel', 'Tide'], m: ['Anwen Kestrel', 'Flame'], fa: ['Dov Marr', 'Flame'] }, trait: ['Hawk-eyed', '+1 Poise, +1 Insight'],
    need: ['Challenged to a duel', 'Tide’s champion, at dawn on Friday', '#38c9b8'] },
  { id: 'elowen', f: 'Elowen', l: 'Faire', art: 'knight-idle', disc: 'Lightwarden', year: 'Second Year', age: 20, s: S(14, 12, 13, 14, 15, 14),
    ab: [['Lantern Rite', 'Blessing', 'Heals the party for <b>Charm + Resolve</b>.'], ['First Light', 'Signature', 'Ends every curse on the field.']],
    fam: { gm: ['Bea Faire', 'Flame'], gf: ['Tobin Faire', 'Flame'], m: ['Gwen Faire', 'Flame'], fa: ['Nate Faire', 'Tide'] }, trait: ['Even-tempered', 'No weak stat'] },
];
const byId = Object.fromEntries(FELLOWS.map(f => [f.id, f]));
const need = f => f.need && !(f.id === 'seraphine' && G.bonds.some(b => b.includes('seraphine'))) ? f.need : null;
const best = f => STATS.reduce((b, [k]) => f.s[k] > f.s[b] ? k : b, 'arcana');
const name = f => `${f.f} ${f.l}`;

// ---------- state ----------
const G = { screen: 'house', hot: 'seraphine', cur: 'seraphine', a: 'seraphine', b: 'aurelie', bonds: [], renown: 4820, gold: 1260, busy: false };
G.houses = HOUSES.map(h => ({ ...h }));
const flame = () => G.houses.find(h => h.me);
const ranked = () => [...G.houses].sort((x, y) => y.p - x.p);
const bonded = id => G.bonds.some(b => b.includes(id));
const ord = n => n + (['th', 'st', 'nd', 'rd'][n] || 'th');

// ---------- pairing maths ----------
function rite(A, B) {
  let comp = 0; // complementary: one partner covers the other's weak stats
  for (const [k] of STATS) comp += Math.abs(A.s[k] - B.s[k]);
  const lift = STATS.reduce((t, [k]) => t + Math.max(A.s[k], B.s[k]), 0), floor = Math.min(...STATS.map(([k]) => Math.max(A.s[k], B.s[k])));
  let pct = Math.round(38 + comp * 1.15 + (floor - 12) * 3 + (lift - 90) * .6);
  if (A.fam.m[1] === B.fam.m[1]) pct -= 6; // same maternal house: less to gain
  pct = Math.max(22, Math.min(97, pct));
  const word = pct >= 85 ? 'Resonant' : pct >= 70 ? 'Harmonious' : pct >= 50 ? 'Workable' : 'Discordant';
  const gain = Math.round(pct * 3.4 + 20);
  const duet = duetOf(A, B);
  const blurb = pct >= 85 ? `Each covers the other’s weakness. ${A.f}’s ${STATS.find(s => s[0] === worst(A))[1]} rises to ${Math.max(A.s[worst(A)], B.s[worst(A)])}.` : pct >= 70 ? 'A steady match. Most of the pair’s gaps are covered.' : pct >= 50 ? 'They overlap more than they complete each other.' : 'Too alike to lift each other. The House gains little.';
  return { pct, word, gain, duet, blurb };
}
const worst = f => STATS.reduce((b, [k]) => f.s[k] < f.s[b] ? k : b, 'arcana');
function duetOf(A, B) {
  const P = { arcana: ['Starfire', 'Arcane'], valor: ['Twin-blade', 'Valiant'], poise: ['Mirror', 'Graceful'], insight: ['Seer’s', 'Far-seeing'], charm: ['Rose', 'Beguiling'], resolve: ['Iron', 'Unbending'] };
  const N = { arcana: 'Comet', valor: 'Vanguard', poise: 'Waltz', insight: 'Vigil', charm: 'Serenade', resolve: 'Bastion' };
  const a = best(A), b = best(B);
  return [`${P[a][0]} ${N[b]}`, `Duet · ${STATS.find(s => s[0] === a)[1]} + ${STATS.find(s => s[0] === b)[1]}`, `${A.f} and ${B.f} act as one: <b>${STATS.find(s => s[0] === a)[1]} + ${STATS.find(s => s[0] === b)[1]}</b> combined, once per duel.`];
}

// ---------- drawn pieces ----------
const GLYPH = {
  eye: 'M-17 0Q0-15 17 0Q0 15-17 0Z M5 0A5 5 0 1 1-5 0A5 5 0 1 1 5 0',
  moon: 'M7-15A16 16 0 1 0 7 15A12 12 0 1 1 7-15Z',
  shield: 'M0-17L13-12V0C13 9 6 14 0 17C-6 14-13 9-13 0V-12Z M0-10V10M-7-2H7',
  sun: 'M0-18V-11M0 11V18M-18 0H-11M11 0H18M-13-13L-8-8M8 8L13 13M-13 13L-8 8M8-8L13-13 M6 0A6 6 0 1 1-6 0A6 6 0 1 1 6 0',
  bolt: 'M5-18L-10 3H0L-5 18L10-3H0Z',
  mirror: 'M0-17L12 0L0 17L-12 0Z M0-9L6 0L0 9L-6 0Z',
  flame: 'M0-18C7-9 12-5 12 3A12 12 0 0 1-12 3C-12-2-9-6-6-9C-6-3-3-1 0-1C-2-7-1-13 0-18Z',
  spiral: 'M0 0A3 3 0 0 1 6 0A6 6 0 0 1-6 0A9 9 0 0 1 12 0A12 12 0 0 1-12 0A15 15 0 0 1 18 0',
  spear: 'M0-18L5-9H1.5V18H-1.5V-9H-5Z M-8 8H8',
  banner: 'M-9-17V18M-9-16H12L6-8L12 0H-9',
  sword: 'M-14 14L10-10L14-14L13-8M10-10L4-13M-10 6L-6 10M-13 10L-10 13',
  shards: 'M-13-13L-2-4L-9 6Z M2-15L13-6L4 2Z M-4 8L11 4L6 16Z',
  veil: 'M-16-13Q0-19 16-13V12Q8 6 0 12Q-8 6-16 12Z M-7-7V8M0-8V8M7-7V8',
  door: 'M-10 16V-6A10 10 0 0 1 10-6V16Z M-10 16H10 M4 4L5 4',
  feint: 'M-15-5H9M4-10L9-5L4 0M15 6H-9M-4 1L-9 6L-4 11',
  dive: 'M-16-9L0 5L16-9M-10 1L0 14L10 1',
  lantern: 'M-7-12H7L9 10H-9Z M-3-17H3V-12M-9 10H9V15H-9Z M0-5A3 4 0 1 0 0 3A3 4 0 1 0 0-5',
  star: 'M0-17L4.5-4.5L17 0L4.5 4.5L0 17L-4.5 4.5L-17 0L-4.5-4.5Z',
  pillar: 'M-11-16H11M-11 16H11M-6-16V16M6-16V16M-13-12H13M-13 12H13',
  heart: 'M0 15S-15 6-15-4A7.5 7.5 0 0 1 0-8A7.5 7.5 0 0 1 15-4C15 6 0 15 0 15Z',
  rings: 'M2 0A8 8 0 1 1-14 0A8 8 0 1 1 2 0 M14 0A8 8 0 1 1-2 0A8 8 0 1 1 14 0',
  drop: 'M0-16C6-6 10 0 10 5A10 10 0 0 1-10 5C-10 0-6-6 0-16Z',
  book: 'M-15-12H-2Q0-12 0-10V14Q0 12-2 12H-15Z M15-12H2Q0-12 0-10V14Q0 12 2 12H15Z',
  swords: 'M-14-14L14 14M14-14L-14 14M-14-8L-8-14M14-8L8-14M-10 14L-14 10M10 14L14 10',
};
const AB_GLYPH = { 'Nightglass Hex': 'eye', 'Velvet Eclipse': 'moon', 'Oathbound Aegis': 'shield', 'Dawnbreak Charge': 'sun', 'Chain Tempest': 'bolt', 'Eye of the Gale': 'spiral', 'Mirror Ward': 'mirror', 'Unbroken': 'pillar', 'Witchfire': 'flame', 'Ashen Waltz': 'spiral', 'Spearline': 'spear', 'Banner Charge': 'banner', 'Glass Riposte': 'sword', 'Shatterstep': 'shards', 'Silken Veil': 'veil', 'Thousand Doors': 'door', 'Feint and Fall': 'feint', 'Kestrel Dive': 'dive', 'Lantern Rite': 'lantern', 'First Light': 'star' };
const STAT_GLYPH = { arcana: 'star', valor: 'sword', poise: 'feint', insight: 'eye', charm: 'heart', resolve: 'shield' };
const glyph = (k, sz = 24, cls = '') => `<svg class="gl ${cls}" viewBox="-20 -20 40 40" width="${sz}" height="${sz}"><path d="${GLYPH[k]}"/></svg>`;
const crest = (c = '#ff6a3d') => `<svg class="crest" viewBox="0 0 60 60"><path d="M30 3l23 8v17c0 14-10 24-23 29C17 52 7 42 7 28V11z" fill="#140a10" stroke="#e9c47c" stroke-width="2.5"/><path d="M30 14c5 7 10 10 10 18a10 10 0 01-20 0c0-4 2-7 4-9 0 4 2 6 4 6-1-6 0-10 2-15z" fill="${c}"/></svg>`;
function astro(cls, size, k = 1) { // astrolabe rings with degree ticks
  const r = size / 2, ticks = (rad, n, len) => Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), L = i % (n / 12) === 0 ? len * 2.2 : len; return `M${(c * rad).toFixed(1)} ${(s * rad).toFixed(1)}L${(c * (rad - L)).toFixed(1)} ${(s * (rad - L)).toFixed(1)}`; }).join('');
  return `<div class="astro ${cls}"><svg viewBox="${-r} ${-r} ${size} ${size}"><g class="spin" style="opacity:${.55 * k}"><circle r="${r * .98}" fill="none" stroke="#e9c47c" stroke-width="1.5"/><path d="${ticks(r * .98, 120, 10)}" stroke="#e9c47c" stroke-width="1.5"/></g>
  <g class="spin r" style="opacity:${.35 * k}"><circle r="${r * .8}" fill="none" stroke="#e9c47c" stroke-width="1" stroke-dasharray="2 10"/><circle r="${r * .74}" fill="none" stroke="#e9c47c" stroke-width="3"/>${[0, 1, 2, 3, 4, 5].map(i => `<circle r="7" cx="${(Math.cos(i * 1.047) * r * .74).toFixed(1)}" cy="${(Math.sin(i * 1.047) * r * .74).toFixed(1)}" fill="#e9c47c"/>`).join('')}</g>
  <g style="opacity:${.22 * k}"><path d="M0 ${-r * .98}L0 ${r * .98}M${-r * .98} 0L${r * .98} 0" stroke="#e9c47c" stroke-width="1"/><circle r="${r * .5}" fill="none" stroke="#e9c47c" stroke-width="1"/></g></svg></div>`;
}
function sigil(name, size = 96, k = null) { // the school ring with the ability's own glyph
  const g = GLYPH[k || AB_GLYPH[name] || 'star'], r = 44;
  const ticks = Array.from({ length: 24 }, (_, i) => { const a = i / 24 * Math.PI * 2; return `M${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}L${(Math.cos(a) * (r - (i % 6 ? 3 : 7))).toFixed(1)} ${(Math.sin(a) * (r - (i % 6 ? 3 : 7))).toFixed(1)}`; }).join('');
  return `<svg class="sig" viewBox="-48 -48 96 96" width="${size}" height="${size}"><circle r="${r}" fill="rgba(233,196,124,.1)" stroke="#e9c47c" stroke-width="2"/><path d="${ticks}" stroke="#e9c47c" stroke-width="1.5"/><circle r="31" fill="#120c1e" stroke="rgba(233,196,124,.5)" stroke-width="1"/><path d="${g}" transform="scale(1.25)" fill="none" stroke="#fff0c8" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
}
function radar(sets, R = 100) { // sets: [[stats, cls]]
  const ax = STATS.map((_, i) => { const a = -Math.PI / 2 + i * Math.PI / 3; return [Math.cos(a), Math.sin(a)]; });
  const poly = (f) => ax.map(([c, s], i) => `${(c * R * f(i)).toFixed(1)},${(s * R * f(i)).toFixed(1)}`).join(' ');
  return `<svg class="radar" viewBox="${-R - 34} ${-R - 30} ${2 * R + 68} ${2 * R + 60}">${[.25, .5, .75, 1].map(k => `<polygon class="grid" points="${poly(() => k)}"/>`).join('')}${ax.map(([c, s]) => `<line class="axis" x2="${c * R}" y2="${s * R}"/>`).join('')}
  ${sets.map(([st, cls]) => `<g class="shape ${cls}"><polygon points="${poly(i => st[STATS[i][0]] / 20)}"/>${ax.map(([c, s], i) => `<circle r="5" cx="${(c * R * st[STATS[i][0]] / 20).toFixed(1)}" cy="${(s * R * st[STATS[i][0]] / 20).toFixed(1)}"/>`).join('')}</g>`).join('')}${ax.map(([c, s], i) => `<text x="${c * (R + 20)}" y="${s * (R + 16)}">${STATS[i][2]}</text>`).join('')}</svg>`;
}

// ---------- top bar & hints ----------
function top() {
  const sc = G.screen, cur = byId[G.cur], step = ['house', 'student', 'pair'].indexOf(sc), names = ['House', cur.f, 'Bond Rite'];
  $('#top').innerHTML = `<div class="lock">${crest()}<div><div class="academy">VESPER HALL</div><div class="trail">${names.map((n, i) => `<button data-go="${['house', 'student', 'pair'][i]}" class="${i === step ? 'on' : i < step ? 'past' : ''}"><i></i>${i === step ? n : ''}</button>`).join('')}</div></div></div>
  <div class="plaque"><div><b class="num" id="renown">${flame().p.toLocaleString()}</b><span>House standing</span></div><div><b class="num">${G.gold.toLocaleString()}</b><span>Crowns</span></div><div class="wk"><b>Week 9</b><span>Eve of the Moot</span></div>
  <button class="mute" id="mute" aria-label="Sound on or off" aria-pressed="${G.muted ? 'true' : 'false'}">${G.muted ? '<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4zM17 9l5 6M22 9l-5 6"/></svg>' : '<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4zM17 8a5 5 0 010 8M19.5 5.5a9 9 0 010 13"/></svg>'}</button></div>`;
  $('#mute').onclick = () => { G.muted = !G.muted; sfx.mute(G.muted); top(); };
  const H = { house: [['↑ ↓', 'Choose'], ['Enter', 'Open'], ['B', 'Bond Rite']], student: [['Q E', 'Fellows'], ['B', 'Bond Rite'], ['Esc', 'House']], pair: [['Q E', 'Partner'], ['Hold Enter', 'Seal'], ['Esc', 'Back']] }[sc];
  $('#hints').innerHTML = H.map(([k, t]) => `<span><b>${k}</b>${t}</span>`).join('');
}

// ---------- screens ----------
const NEED_ICON = { seraphine: ['rings', 'Rite offered'], isolde: ['drop', 'Exhausted'], corvina: ['book', 'Exam tomorrow'], rosalind: ['swords', 'Duel on Friday'] };
function house() {
  const hot = byId[G.hot], R = ranked(), rk = R.findIndex(h => h.me) + 1, me = flame();
  const ladder = R.map((h, i) => `<div class="rung ${h.me ? 'me' : ''}" style="--c:${h.c}"><i></i><span class="hn">${h.n}</span><span class="num">${h.p.toLocaleString()}</span>${i < R.length - 1 ? `<em class="gap num">−${(h.p - R[i + 1].p).toLocaleString()}</em>` : ''}</div>`).join('');
  return `<div class="abs h-title" data-in="l"><div class="k">THE HOUSE OF</div><div class="serif">House <em>Flame</em></div></div>
  <div class="abs stand" data-in="l"><div class="medal"><svg viewBox="-100 -100 200 200"><circle r="92" class="o"/><circle r="80" class="d"/><circle r="70" class="i"/></svg><div class="serif num">${rk}<sup>${ord(rk).slice(-2)}</sup></div><span>of four</span></div>
    <div class="ladder"><div class="label">HOUSE STANDING</div>${ladder}<div class="note">${rk === 1 ? `Leading the Hall by <b>${(me.p - R[1].p).toLocaleString()}</b>` : `<b>${(R[rk - 2].p - me.p).toLocaleString()}</b> behind ${R[rk - 2].n} · 3 weeks to the Moot`}</div></div></div>
  <div class="abs attn" data-in="l"><div class="label">NEEDS YOUR WORD</div>
    ${FELLOWS.filter(need).slice(0, 4).map(f => `<button class="task" data-open="${f.id}" style="--c:${f.need[2]}"><span class="ic">${glyph(NEED_ICON[f.id][0], 34)}</span><div><b>${f.need[0]}</b><span>${f.f} · ${f.need[1]}</span></div><i class="face" style="${face(f.art, 58, 6.4)}"></i></button>`).join('')}</div>
  ${astro('feat-astro', 840)}
  <div class="abs feat" data-in="fig"><div class="feat-swap">${fig(hot.art, 'rim')}</div><i class="cover"></i></div>
  <div class="abs plate" data-in="u">${plate(hot)}</div>
  <div class="abs roster" data-in="r"><div class="label">FELLOWS OF THE HOUSE · 10</div>
    ${FELLOWS.map((f, i) => { const b = best(f), n = need(f); return `<button class="row ${f.id === G.hot ? 'hot' : ''}" data-hot="${f.id}" data-open="${f.id}" style="--o:${Math.round((i - 4.5) ** 2 * 3.4)}px"><i class="face" style="${face(f.art, 76, 6.4)}"></i>${bonded(f.id) ? `<i class="bondmark">${glyph('rings', 22)}</i>` : ''}<div><div class="nm">${name(f)}</div><div class="ds">${f.disc}${n ? ` <span class="st" style="--c:${n[2]}">${glyph(NEED_ICON[f.id][0], 16)}${NEED_ICON[f.id][1]}</span>` : ''}</div></div><div class="top">${STATS.find(s => s[0] === b)[1]}<b class="num">${f.s[b]}</b></div></button>`; }).join('')}</div>`;
}
const plate = f => `<div class="serif">${f.f}<br><span>${f.l}</span></div><div class="sub"><span>${f.disc}</span><b>${f.year} · ${f.age}</b></div>`;
function student() {
  const f = byId[G.cur], i = FELLOWS.indexOf(f), b = best(f), F = f.fam;
  const node = (x, y, [n, h], cls = '', rel = '') => `<div class="tn ${cls}" style="left:${x}px;top:${y}px;--c:${HC[h]}"><i class="d"></i><b>${n}</b><span>${rel || 'House ' + h}</span></div>`;
  const mates = FELLOWS.filter(o => o.id !== f.id && !bonded(o.id)).map(o => [o, rite(f, o).pct]).sort((x, y) => y[1] - x[1]).slice(0, 3);
  return `<div class="abs s-num serif" data-in="l">${['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'][i]}</div>${astro('s-astro', 980, 1.1)}<div class="abs s-fig" data-in="fig">${fig(f.art, 'rim')}</div>
  <div class="abs s-name" data-in="l"><div class="serif">${f.f}</div><div class="serif l2">${f.l}</div><div class="meta"><span class="tag g">${f.disc}</span><span class="tag">${f.year} · age ${f.age}</span></div></div>
  <div class="abs pager" data-in="l"><button data-step="-1" aria-label="Previous fellow"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><span class="num">${i + 1} / ${FELLOWS.length}</span><button data-step="1" aria-label="Next fellow"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></div>
  <div class="abs panel family" data-in="l"><div class="label">FAMILY LINE</div>
    <div class="tree"><svg><path d="M125 11H295M210 11V90H105V110M125 121H295M210 121V188"/></svg>
    ${node(105, 0, F.gm, '', 'Grandmother')}${node(315, 0, F.gf, '', 'Grandfather')}${node(105, 110, F.m, '', 'Mother · ' + F.m[1])}${node(315, 110, F.fa, '', 'Father · ' + F.fa[1])}${node(210, 186, [name(f), 'Flame'], 'me', 'House Flame')}</div>
    <div class="trait">Inherited: <b>${f.trait[0]}</b> · ${f.trait[1]}</div></div>
  <div class="abs panel sheet" data-in="r"><div class="label">ATTRIBUTES</div>
    <div class="statwrap">${radar([[f.s, '']])}<div>${STATS.map(([k, n]) => `<div class="srow ${k === b ? 'best' : ''}">${icon(k)}<span>${n}</span><span class="v num">${f.s[k]}</span><span class="pip"><i style="width:${f.s[k] / 20 * 100}%"></i></span></div>`).join('')}</div></div>
    <div class="label" style="margin-top:20px">ABILITIES</div>
    ${f.ab.map(([n, k, d]) => `<div class="ab">${sigil(n, 92)}<div><h4>${n}</h4><div class="k">${k}</div><p>${d}</p></div></div>`).join('')}
    <div class="label" style="margin-top:20px">${bonded(f.id) ? 'BOND SEALED' : 'BEST RITE PARTNERS'}</div>
    <div class="mates">${bonded(f.id) ? `<div class="sealed">${glyph('rings', 30)} Sworn to <b>${name(byId[G.bonds.find(x => x.includes(f.id)).find(x => x !== f.id)])}</b></div>` : mates.map(([o, p]) => `<button class="mate" data-mate="${o.id}"><i class="face" style="${face(o.art, 54, 6.4)}"></i><span>${o.f}</span><b class="num">${p}%</b></button>`).join('')}</div></div>
  <div class="abs s-act" data-in="u"><button class="btn gold" data-rite="${f.id}">${bonded(f.id) ? 'Already bonded' : 'Propose a Bond Rite'}<kbd>B</kbd></button></div>`;
}
function pair() {
  const A = byId[G.a], B = byId[G.b], r = rite(A, B), C = 2 * Math.PI * 104;
  return `<div class="abs p-a" data-in="figl">${fig(A.art, 'rim')}</div><div class="abs p-b" data-in="figr">${fig(B.art, 'rim')}</div>
  <div class="abs p-who a" data-in="l"><div class="serif">${A.f}<br>${A.l}</div><div class="sub">${A.disc} · <b>${STATS.find(s => s[0] === best(A))[1]} ${A.s[best(A)]}</b></div></div>
  <div class="abs p-who b" data-in="r"><div class="serif">${B.f}<br>${B.l}</div><div class="sub">${B.disc} · <b>${STATS.find(s => s[0] === best(B))[1]} ${B.s[best(B)]}</b></div></div>
  <div class="abs p-core" data-in="u"><div class="head"><div class="serif">The Bond Rite</div><span>Sworn partners for the rest of their studies</span></div>
    <div class="compat"><div class="dial"><svg viewBox="-125 -125 250 250"><circle r="104" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="14"/><circle class="arc" r="104" fill="none" stroke="url(#dg)" stroke-width="14" stroke-linecap="round" transform="rotate(-90)" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - r.pct / 100)}" style="--c:${C}"/><circle r="118" fill="none" stroke="#e9c47c" stroke-width="1" stroke-dasharray="2 6" opacity=".6"/><defs><linearGradient id="dg"><stop offset="0" stop-color="#b48cff"/><stop offset="1" stop-color="#ffe7b0"/></linearGradient></defs></svg><div class="serif num" id="pct">${r.pct}<small>%</small></div><div class="cap">AFFINITY</div></div>
      <div class="verdict"><div class="serif">${r.word}</div><p>${r.blurb}</p><p class="gainp">House Flame <b>+${r.gain}</b> standing</p></div></div>
    <div class="cmp">${STATS.map(([k, n]) => { const a = A.s[k], b = B.s[k]; return `<div class="crow"><span class="va num ${a > b ? 'win' : ''}">${a}</span><span class="ba ${a >= b ? 'w' : ''}"><i style="width:${a / 20 * 100}%"></i></span><span class="nm">${icon(k)}${n}</span><span class="bb ${b >= a ? 'w' : ''}"><i style="width:${b / 20 * 100}%"></i></span><span class="vb num ${b > a ? 'win' : ''}">${b}</span></div>`; }).join('')}</div>
    <div class="duet">${sigil('', 80, STAT_GLYPH[best(A)])}<div><div class="k">DUET UNLOCKED</div><h4>${r.duet[0]}</h4><p>${r.duet[2]}</p></div></div></div>
  <div class="abs dock" data-in="u"><div class="pick">${FELLOWS.filter(f => f.id !== G.a).map(f => `<button class="${f.id === G.b ? 'on' : ''} ${bonded(f.id) ? 'dis' : ''}" data-b="${f.id}" aria-label="${name(f)}" style="${face(f.art, 66, 6.4)}"></button>`).join('')}</div>
  <div class="pick-l" id="pick-l">Partner · <b>${name(B)}</b></div>
  <div class="seal"><button class="btn gold" id="seal"><i class="fill"></i><svg class="ring" viewBox="-20 -20 40 40"><circle r="15" class="bg"/><circle r="15" class="fg" transform="rotate(-90)"/></svg><span>Hold to seal the rite</span><kbd>Enter</kbd></button></div></div>`;
}
const SCREENS = { house, student, pair };

// ---------- render & enter ----------
function bg(sc, instant) {
  const old = $$('#bgs .bg'), d = document.createElement('div'); d.className = 'bg ' + sc;
  d.innerHTML = `<img src="assets/bg-${{ house: 'house', student: 'student', pair: 'pair' }[sc]}.webp" alt="">`;
  $('#bgs').append(d); old.forEach(o => instant ? o.remove() : o.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 10, delay: 0, fill: 'forwards' }).finished.then(() => o.remove()));
}
const E = 'cubic-bezier(.16,1,.3,1)', BOUNCE = 'cubic-bezier(.3,1.45,.5,1)';
function enter(root, base = 0) {
  let i = 0;
  for (const el of $$('[data-in]', root)) {
    const k = el.dataset.in, d = base + (k.startsWith('fig') ? 30 : 110 + i++ * 40);
    const from = { l: 'translateX(-90px)', r: 'translateX(90px)', u: 'translateY(50px)', fig: 'translateX(140px) scale(1.06)', figl: 'translateX(-220px)', figr: 'translateX(220px)' }[k];
    el.animate([{ transform: from, opacity: 0, filter: k.startsWith('fig') ? 'brightness(3) blur(6px)' : 'none' }, { transform: 'none', opacity: 1, filter: 'none' }], { duration: k.startsWith('fig') ? 520 : 340, delay: d, easing: k.startsWith('fig') ? BOUNCE : E, fill: 'backwards' });
  }
  $$('.astro', root).forEach(a => a.animate([{ transform: 'scale(.6) rotate(-40deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 1000, delay: base, easing: E, fill: 'backwards' }));
  $$('.radar .shape', root).forEach(s => s.animate([{ transform: 'scale(0)' }, { transform: 'scale(1)' }], { duration: 700, delay: base + 380, easing: BOUNCE, fill: 'backwards' }));
  $$('.dial .arc', root).forEach(s => s.animate([{ strokeDashoffset: s.style.getPropertyValue('--c') }, {}], { duration: 900, delay: base + 300, easing: E, fill: 'backwards' }));
}
function render(sc, base) {
  G.screen = sc; stage.dataset.screen = sc; view.innerHTML = SCREENS[sc](); top(); bind(); if (base !== undefined) enter(view, base); motes.mode(sc);
}
const WC = { house: '#2c0609', student: '#081634', pair: '#170830' }, WORD = { house: 'House Flame', student: null, pair: 'The Bond Rite' };
async function go(sc, opt = {}) {
  if (G.busy || (sc === G.screen && !opt.force)) return;
  G.busy = true; sfx.play(opt.back ? 'back' : 'select'); sfx.play('wipe'); const w = $('#wipe'), ink = $('.ink', w), word = $('.word', w), back = !!opt.back;
  w.classList.toggle('back', back); w.style.visibility = 'visible'; w.style.setProperty('--wc', WC[sc]);
  word.textContent = WORD[sc] || byId[G.cur].f;
  const X = back ? -1 : 1;
  // 1. old screen snaps away while a skewed ink band, gold-edged, slams across (cover ~0.2s, like the bars)
  $$('[data-in]', view).forEach((el, i) => el.animate([{ opacity: 1 }, { opacity: 0, transform: `translateX(${-X * 140}px)` }], { duration: 150, delay: i * 10, easing: 'cubic-bezier(.55,0,.8,.2)', fill: 'forwards' }));
  ink.animate([{ transform: 'translateX(0) skewX(-14deg)' }, { transform: 'translateX(2720px) skewX(-14deg)' }], { duration: 220, easing: 'cubic-bezier(.6,0,.3,1)', fill: 'forwards' });
  word.animate([{ transform: 'translateX(420px)', opacity: 0 }, { transform: 'translateX(0)', opacity: 1, offset: .4 }, { transform: 'translateX(-50px)', opacity: 1, offset: .75 }, { transform: 'translateX(-260px)', opacity: 0 }], { duration: 520, easing: 'cubic-bezier(.2,.7,.4,1)', fill: 'forwards' });
  $('.ink2', w).animate([{ transform: 'translateX(0) skewX(-14deg)' }, { transform: 'translateX(2900px) skewX(-14deg)', offset: .45 }, { transform: 'translateX(5400px) skewX(-14deg)' }], { duration: 520, easing: 'linear', fill: 'forwards' });
  await wait(280);
  bg(sc, true); render(sc, 40);
  // 2. the band carries on off the far side, uncovering the new screen
  await ink.animate([{ transform: 'translateX(2720px) skewX(-14deg)' }, { transform: 'translateX(5600px) skewX(-14deg)' }], { duration: 320, easing: 'cubic-bezier(.55,0,.25,1)', fill: 'forwards' }).finished;
  w.style.visibility = 'hidden'; G.busy = false;
}
const wait = ms => new Promise(r => setTimeout(r, ms));

// ---------- interactions ----------
let swapN = 0;
async function setHot(id) {
  if (G.hot === id || G.screen !== 'house') return; G.hot = id; const f = byId[id], n = ++swapN;
  $$('.row').forEach(r => r.classList.toggle('hot', r.dataset.hot === id)); sfx.play('tick'); setTimeout(() => sfx.play('swap'), 20);
  const box = $('.feat-swap'), cov = $('.feat .cover'), pl = $('.plate');
  // a gold-edged panel cuts across the portrait, the new fellow snaps in behind it (about 0.4s in all)
  cov.getAnimations().forEach(a => a.cancel());
  cov.animate([{ transform: 'translateX(900px) skewX(-14deg)' }, { transform: 'translateX(0) skewX(-14deg)' }], { duration: 110, easing: 'cubic-bezier(.5,0,.6,1)', fill: 'forwards' });
  pl.animate([{ opacity: 1 }, { opacity: 0, transform: 'translateX(-30px)' }], { duration: 90, fill: 'forwards' });
  await wait(115); if (n !== swapN) return;
  box.innerHTML = fig(f.art, 'rim');
  pl.innerHTML = plate(f);
  cov.animate([{ transform: 'translateX(0) skewX(-14deg)' }, { transform: 'translateX(-1100px) skewX(-14deg)' }], { duration: 170, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' });
  box.firstElementChild.animate([{ opacity: 0, transform: 'translateX(90px)', filter: 'brightness(2.6)' }, { opacity: 1, transform: 'none', filter: 'none' }], { duration: 300, easing: BOUNCE });
  pl.getAnimations().forEach(a => a.cancel());
  pl.animate([{ opacity: 0, transform: 'translateX(40px)' }, { opacity: 1, transform: 'none' }], { duration: 260, delay: 90, easing: E, fill: 'backwards' });
  $('.feat-astro svg').animate([{ transform: 'rotate(-10deg) scale(.97)' }, { transform: 'none' }], { duration: 500, easing: BOUNCE });
}
function bind() {
  $$('.btn, .task, .pager button, .trail button, .pick button, .mate').forEach(b => b.addEventListener('mouseenter', () => sfx.play('tick')));
  $$('[data-go]').forEach(b => b.onclick = () => go(b.dataset.go, { back: ['house', 'student', 'pair'].indexOf(b.dataset.go) < ['house', 'student', 'pair'].indexOf(G.screen) }));
  $$('[data-hot]').forEach(b => { b.onmouseenter = () => setHot(b.dataset.hot); b.onfocus = () => setHot(b.dataset.hot); });
  $$('[data-open]').forEach(b => b.onclick = () => { G.cur = b.dataset.open; G.hot = b.dataset.open; go('student'); });
  $$('[data-step]').forEach(b => b.onclick = () => step(+b.dataset.step));
  $$('[data-rite]').forEach(b => b.onclick = () => openRite(b.dataset.rite));
  $$('[data-mate]').forEach(b => b.onclick = () => { G.a = G.cur; G.b = b.dataset.mate; go('pair'); });
  $$('[data-b]').forEach(b => { b.onclick = () => setB(b.dataset.b); b.onmouseenter = () => { const f = byId[b.dataset.b]; $('#pick-l').innerHTML = bonded(f.id) ? `${name(f)} · already bonded` : `${name(f)} · ${f.disc} · affinity <b>${rite(byId[G.a], f).pct}%</b>`; }; b.onmouseleave = () => { $('#pick-l').innerHTML = `Partner · <b>${name(byId[G.b])}</b>`; }; });
  const s = $('#seal'); if (s) holdable(s);
}
async function step(d) {
  if (G.stepping) return; G.stepping = true; sfx.play('swap');
  const i = (FELLOWS.findIndex(f => f.id === G.cur) + d + FELLOWS.length) % FELLOWS.length; G.cur = FELLOWS[i].id; G.hot = G.cur;
  // a gold-edged band cuts across the portrait and name; panels stay put and only their values change
  const band = $('#band'); band.style.visibility = 'visible'; band.getAnimations().forEach(a => a.cancel());
  const x0 = d > 0 ? 1500 : -1500;
  band.animate([{ transform: `translateX(${x0}px) skewX(-14deg)` }, { transform: 'translateX(0) skewX(-14deg)' }], { duration: 120, easing: 'cubic-bezier(.5,0,.6,1)', fill: 'forwards' });
  $$('.sheet .srow, .sheet .ab, .family .tree, .family .trait', view).forEach(e => e.animate([{ opacity: 1 }, { opacity: .15 }], { duration: 100, fill: 'forwards' }));
  await wait(125);
  view.innerHTML = student(); top(); bind();
  band.animate([{ transform: 'translateX(0) skewX(-14deg)' }, { transform: `translateX(${-x0}px) skewX(-14deg)` }], { duration: 200, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' }).finished.then(() => band.style.visibility = 'hidden');
  $('.s-fig').animate([{ transform: `translateX(${d * 110}px)`, filter: 'brightness(2.2)' }, { transform: 'none', filter: 'none' }], { duration: 340, easing: BOUNCE });
  $$('.s-name, .s-num', view).forEach((e, k) => e.animate([{ transform: `translateX(${d * 60}px)` }, { transform: 'none' }], { duration: 260, delay: 0, easing: E }));
  $$('.sheet .srow, .sheet .ab, .family .tree, .family .trait', view).forEach((e, k) => e.animate([{ opacity: .15 }, { opacity: 1 }], { duration: 220, delay: 60 + k * 18, fill: 'backwards' }));
  $$('.radar .shape', view).forEach(s => s.animate([{ transform: 'scale(.4)' }, { transform: 'scale(1)' }], { duration: 420, easing: BOUNCE }));
  G.stepping = false;
}
function openRite(id) {
  if (bonded(id)) { sfx.play('deny'); const b = $('[data-rite]'); b?.animate([{ transform: 'translateX(-10px)' }, { transform: 'translateX(10px)' }, { transform: 'none' }], { duration: 240 }); return; }
  G.a = id; if (G.b === id || bonded(G.b)) G.b = FELLOWS.find(f => f.id !== id && !bonded(f.id))?.id; go('pair');
}
function setB(id) {
  if (id === G.b || bonded(id)) return; sfx.play('swap'); const old = rite(byId[G.a], byId[G.b]).pct; G.b = id;
  view.innerHTML = pair(); bind();
  $('.p-b').animate([{ transform: 'translateX(200px)', opacity: 0, filter: 'brightness(2.5)' }, { transform: 'none', opacity: 1, filter: 'none' }], { duration: 560, easing: BOUNCE });
  $('.p-who.b').animate([{ transform: 'translateX(60px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 400, easing: E });
  const nu = rite(byId[G.a], byId[G.b]).pct, el = $('#pct'), arc = $('.dial .arc'), C = 2 * Math.PI * 104;
  arc.animate([{ strokeDashoffset: C * (1 - old / 100) }, { strokeDashoffset: C * (1 - nu / 100) }], { duration: 700, easing: E });
  count(el, old, nu, 700, v => `${v}<small>%</small>`);
  $$('.crow, .verdict, .duet', view).forEach((e, k) => e.animate([{ opacity: .2, transform: 'translateX(14px)' }, { opacity: 1, transform: 'none' }], { duration: 300, delay: k * 30, easing: E }));
  $('.pick').animate([{ opacity: 1 }, { opacity: 1 }], { duration: 1 });
}
function count(el, a, b, ms, fmt = v => v.toLocaleString(), tick) { const t0 = performance.now(); let n = 0; const f = t => { const k = Math.min(1, (t - t0) / ms), e = 1 - (1 - k) ** 3; el.innerHTML = fmt(Math.round(a + (b - a) * e)); if (tick && ++n % 4 === 0 && k < 1) sfx.play('count'); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); }

// hold-to-confirm: the gold fill sweeps across; letting go early drains it
function holdable(btn) {
  let t0 = 0, raf = 0, k = 0; const fill = $('.fill', btn), fg = $('.ring .fg', btn), need = 900, L = 2 * Math.PI * 15;
  fg.style.strokeDasharray = L; fg.style.strokeDashoffset = L;
  const charge = k => { const a = $('.p-a'), b = $('.p-b'), e = k * k; if (a) { a.style.transform = `translateX(${e * 40}px) scale(${1 + e * .02})`; b.style.transform = `translateX(${-e * 40}px) scale(${1 + e * .02})`; a.style.filter = b.style.filter = k ? `brightness(${1 + e * .5}) drop-shadow(0 0 ${e * 30}px rgba(255,220,150,${e * .8}))` : ''; } const d = $('.dial'); if (d) d.style.transform = `scale(${1 + e * .08}) rotate(${e * 8}deg)`; const c = $('.p-core'); if (c) c.style.opacity = 1 - k * .5; sfx.charge(k >= 1 ? 0 : k); };
  const paint = k => { fill.style.width = k * 100 + '%'; fg.style.strokeDashoffset = L * (1 - k); btn.classList.toggle('holding', k > 0); const j = k > .78 ? (Math.random() - .5) * 2.4 : 0; btn.style.transform = `translate(${j}px, ${j * .6}px) scale(${1 + k * .04})`; charge(k); };
  const tick = t => { k = Math.min(1, (t - t0) / need); paint(k); if (k >= 1) { done(); return; } raf = requestAnimationFrame(tick); };
  const down = e => { if (G.busy) return; e.preventDefault?.(); t0 = performance.now() - k * need; cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); };
  const up = () => { if (k >= 1 || !k) return; cancelAnimationFrame(raf); const k0 = k, s0 = performance.now(); const drain = t => { const q = Math.min(1, (t - s0) / 150); k = k0 * (1 - q); paint(k); if (q < 1) raf = requestAnimationFrame(drain); else { k = 0; paint(0); btn.style.transform = ''; } }; raf = requestAnimationFrame(drain); };
  const done = () => { btn.style.transform = ''; [$('.p-a'), $('.p-b')].forEach(e => e.style.filter = ''); payoff(); };
  btn.onpointerdown = down; btn.onpointerup = btn.onpointerleave = up; btn.hold = { down, up };
}
// ---------- the payoff ----------
async function payoff() {
  if (G.busy) return; G.busy = true;
  const A = byId[G.a], B = byId[G.b], r = rite(A, B), before = ranked().findIndex(h => h.me) + 1, from = flame().p;
  $('.seal').classList.add('done');
  const chrome = [$('#top'), $('#hints')]; chrome.forEach((c, i) => c.animate([{ transform: 'none', opacity: 1 }, { transform: `translateY(${i ? 80 : -120}px)`, opacity: 0 }], { duration: 180, easing: 'cubic-bezier(.5,0,.8,.2)', fill: 'forwards' }));
  // 1. impact: a hard white-gold hit, a jolt
  const fl = $('#flash'), T = stage.style.transform; fl.getAnimations().forEach(a => a.cancel());
  fl.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 60, fill: 'forwards' });
  stage.animate([{ transform: T }, { transform: T + ' translate(-10px,6px)' }, { transform: T + ' translate(8px,-5px)' }, { transform: T + ' translate(-3px,2px)' }, { transform: T }], { duration: 260 });
  motes.burst(960, 560, 260); sfx.charge(0); sfx.play('seal');
  await wait(150);
  // 2. under the flash: clear the panels and frame the pair waist-up, overlapping
  $$('.p-core, .p-who, .dock', view).forEach(e => e.remove());
  stage.dataset.rite = '1';
  const pa = $('.p-a'), pb = $('.p-b'), FA = 'translateX(360px) translateY(250px) scale(1.3)', FB = 'translateX(-360px) translateY(250px) scale(1.3)';
  pa.style.transform = FA; pb.style.transform = FB; pa.style.filter = pb.style.filter = '';
  const back = document.createElement('div'); back.className = 'pay-back';
  const R = 470, spokes = Array.from({ length: 24 }, (_, i) => { const a = i * Math.PI / 12, r0 = i % 2 ? 300 : 250; return `<line x1="${(Math.cos(a) * r0).toFixed(1)}" y1="${(Math.sin(a) * r0).toFixed(1)}" x2="${(Math.cos(a) * (R - 30)).toFixed(1)}" y2="${(Math.sin(a) * (R - 30)).toFixed(1)}"/>`; }).join('');
  const star = Array.from({ length: 8 }, (_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 7 * 3; return `${(Math.cos(a) * 410).toFixed(1)} ${(Math.sin(a) * 410).toFixed(1)}`; });
  back.innerHTML = `<div class="rays"></div><div class="shafts"><i></i><i></i><i></i></div><svg class="sigil" viewBox="-500 -500 1000 1000"><g class="sg"><circle r="${R}" stroke-width="3"/><circle r="${R - 16}" stroke-dasharray="2 10" stroke-width="6"/><circle r="250"/><circle r="160" stroke-width="5"/>${spokes}<path d="M${star.join('L')}" stroke-width="3"/></g></svg>`;
  view.insertBefore(back, view.firstChild);
  const rkTxt = n => `${n}<sup>${ord(n).slice(-2)}</sup>`;
  const pay = document.createElement('div'); pay.className = 'pay';
  pay.innerHTML = `<div class="shade"></div><div class="names">${A.f.toUpperCase()} &amp; ${B.f.toUpperCase()}</div><h1>Bond Sealed</h1>
  <div class="gain"><div class="card l"><div class="k">HOUSE STANDING</div><div class="v num" id="g-st">${from.toLocaleString()}</div><div class="s">+${r.gain} from the rite</div></div>
  <div class="card r"><div class="k">DUET UNLOCKED</div><div class="v serif">${r.duet[0]}</div><div class="s">${r.duet[1]}</div></div>
  <div class="card l rk"><div class="k">HALL RANK</div><div class="v"><span class="old serif num">${rkTxt(before)}</span><span class="new serif num"></span></div><div class="s" id="g-rk">of four Houses</div></div></div>
  <div class="out"><button class="btn gold" id="to-house">Return to the House<kbd>Enter</kbd></button></div>`;
  view.append(pay);
  // 3. the hit clears: the pair slams in from the edges, the sigil draws itself behind them
  fl.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, easing: 'cubic-bezier(.2,.6,.3,1)', fill: 'forwards' });
  pa.animate([{ transform: 'translateX(-120px) translateY(250px) scale(1.38)' }, { transform: 'translateX(400px) translateY(250px) scale(1.29)', offset: .7 }, { transform: FA }], { duration: 340, easing: 'cubic-bezier(.2,.9,.3,1)' });
  pb.animate([{ transform: 'translateX(120px) translateY(250px) scale(1.38)' }, { transform: 'translateX(-400px) translateY(250px) scale(1.29)', offset: .7 }, { transform: FB }], { duration: 340, easing: 'cubic-bezier(.2,.9,.3,1)' });
  [pa, pb].forEach(p => p.firstElementChild.animate([{ filter: 'brightness(3.2) saturate(0)' }, { filter: 'brightness(1.4) saturate(.7)', offset: .35 }, { filter: 'none' }], { duration: 800, easing: 'ease-out' }));
  const sg = $('.sigil', back);
  $$('circle, line, path', sg).forEach((p, i) => { const L = Math.ceil(p.getTotalLength()); p.animate([{ strokeDasharray: `0 ${L}` }, { strokeDasharray: `${L} 0` }], { duration: 350, delay: 150 + i * 8, easing: E, fill: 'backwards' }); });
  sg.animate([{ transform: 'scale(.7) rotate(-40deg)', opacity: 0 }, { transform: 'scale(1) rotate(0)', opacity: 1 }], { duration: 700, delay: 150, easing: E, fill: 'backwards' });
  $('.sg', sg).animate([{ transform: 'rotate(0)' }, { transform: 'rotate(360deg)' }], { duration: 80000, iterations: Infinity });
  $('.rays', back).animate([{ opacity: 0, transform: 'scale(.6)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 800, delay: 100, easing: E, fill: 'backwards' });
  $('.shade', pay).animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500, delay: 200, fill: 'backwards' });
  // 4. the title stamps down at 450 ms with its own jolt and a glint sweeping across
  const h1 = $('h1', pay);
  h1.animate([{ opacity: 0, transform: 'scale(1.45)', filter: 'blur(6px) drop-shadow(0 0 0 transparent)' }, { opacity: 1, transform: 'scale(1)', filter: 'blur(0) drop-shadow(0 0 40px rgba(255,220,150,.9))' }], { duration: 130, delay: 450, easing: 'cubic-bezier(.5,0,.9,.6)', fill: 'backwards' });
  h1.animate([{ backgroundPosition: '120% 0' }, { backgroundPosition: '-60% 0' }], { duration: 700, delay: 620, easing: 'ease-in-out', fill: 'backwards' });
  setTimeout(() => { stage.animate([{ transform: T }, { transform: T + ' translate(0,6px)' }, { transform: T + ' translate(0,-4px)' }, { transform: T }], { duration: 110 }); motes.burst(960, 820, 140); sfx.play('stamp'); }, 580);
  $('.names', pay).animate([{ opacity: 0, letterSpacing: '.9em' }, { opacity: 1 }], { duration: 700, delay: 560, easing: E, fill: 'backwards' });
  $$('.card', pay).forEach((c, i) => c.animate([{ opacity: 0, transform: `translateX(${c.classList.contains('l') ? -260 : 260}px) skewX(-10deg)` }, { opacity: 1, transform: 'skewX(-10deg)' }], { duration: 300, delay: 760 + i * 120, easing: 'cubic-bezier(.2,.9,.3,1.15)', fill: 'backwards' }));
  $('.out', pay).animate([{ opacity: 0, transform: 'translate(-50%, 24px)' }, { opacity: 1, transform: 'translate(-50%, 0)' }], { duration: 360, delay: 2500, easing: E, fill: 'backwards' });
  motes.burst(960, 480, 380);
  // 5. standing counts up, then the rank gets its own beat
  G.bonds.push([G.a, G.b]); flame().p += r.gain; const after = ranked().findIndex(h => h.me) + 1;
  await wait(1150);
  count($('#g-st', pay), from, flame().p, 800, undefined, 1); count($('#renown'), from, flame().p, 800);
  await wait(900);
  const rk = $('.card.rk', pay), old = $('.old', rk), nu = $('.new', rk);
  if (after < before) {
    old.classList.add('x'); old.animate([{ opacity: 1 }, { opacity: .45 }], { duration: 160, fill: 'forwards' });
    nu.innerHTML = rkTxt(after); nu.animate([{ opacity: 0, transform: 'scale(2.4) rotate(-12deg)' }, { opacity: 1, transform: 'scale(1) rotate(-6deg)' }], { duration: 140, delay: 160, easing: 'cubic-bezier(.5,0,.9,.6)', fill: 'backwards' });
    setTimeout(() => { sfx.play('stamp'); sfx.play('rise'); motes.burst(1360, 1020, 160); rk.animate([{ boxShadow: '0 0 60px 10px rgba(255,220,150,.7)' }, { boxShadow: '0 0 0 0 rgba(255,220,150,0)' }], { duration: 900 }); }, 300);
    $('#g-rk', pay).innerHTML = `<b class="rise">House Flame leads the Hall</b>`;
  } else { nu.innerHTML = ''; $('#g-rk', pay).textContent = `still ${ord(after)} of four`; }
  $('#to-house').onclick = () => { delete stage.dataset.rite; chrome.forEach(c => c.getAnimations().forEach(a => a.cancel())); G.hot = G.a; go('house', { back: true }); };
  G.busy = false; G.sealed = true;
}

// ---------- ambient motes: embers, moon dust, stars ----------
const motes = (() => {
  const cv = $('#motes'), x = cv.getContext('2d'); let P = [], mode = 'house', last = performance.now();
  const C = { house: ['255,140,70', -1], student: ['180,210,255', -.4], pair: ['230,200,255', -.6] };
  const add = (n, burst) => { for (let i = 0; i < n; i++) P.push(burst ? { ...burst, ...(() => { const a = Math.random() * 6.283, v = 200 + Math.random() * 900; return { vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: .7 + Math.random() * 1.1, s: 1.5 + Math.random() * 3.5, t: 0, gold: 1 }; })() } : { x: Math.random() * 1920, y: 1220 + Math.random() * 100, vx: (Math.random() - .5) * 20, vy: -20 - Math.random() * 60, l: 8 + Math.random() * 10, s: .8 + Math.random() * 2.6, t: 0, ph: Math.random() * 6 }); };
  for (let i = 0; i < 90; i++) { add(1); P[i].y = Math.random() * 1200; P[i].t = Math.random() * 6; }
  const frame = (t) => {
    const dt = Math.min(.05, (t - last) / 1000); last = t; x.clearRect(0, 0, 1920, 1200); x.globalCompositeOperation = 'lighter';
    if (P.filter(p => !p.gold).length < 90) add(1);
    const [rgb, dir] = C[mode];
    P = P.filter(p => { p.t += dt; if (p.t > p.l) return false; p.x += p.vx * dt + (p.gold ? 0 : Math.sin(p.t * 1.3 + p.ph) * 12 * dt); p.y += p.vy * dt * (p.gold ? 1 : -dir); if (p.gold) { p.vx *= .955; p.vy = p.vy * .955 + 30 * dt; }
      const a = p.gold ? (1 - p.t / p.l) : Math.min(1, p.t / 2, (p.l - p.t) / 2) * .7, s = p.s;
      x.fillStyle = `rgba(${p.gold ? '255,226,160' : rgb},${a})`; x.beginPath(); x.arc(p.x, p.y, s, 0, 6.283); x.fill();
      x.fillStyle = `rgba(${p.gold ? '255,200,120' : rgb},${a * .18})`; x.beginPath(); x.arc(p.x, p.y, s * 3.5, 0, 6.283); x.fill(); return true; });
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
  return { mode: m => mode = m, burst: (bx, by, n) => add(n, { x: bx, y: by }) };
})();

// ---------- keys, scaling, parallax ----------
addEventListener('keydown', e => {
  const k = e.key, sc = G.screen; if (e.repeat && k === 'Enter') return;
  if (sc === 'house') {
    const i = FELLOWS.findIndex(f => f.id === G.hot);
    if (k === 'ArrowDown' || k === 's') { setHot(FELLOWS[(i + 1) % 10].id); e.preventDefault(); }
    if (k === 'ArrowUp' || k === 'w') { setHot(FELLOWS[(i + 9) % 10].id); e.preventDefault(); }
    if (k === 'Enter') { G.cur = G.hot; go('student'); }
    if (k === 'b') openRite(G.hot);
  } else if (sc === 'student') {
    if (k === 'q' || k === 'ArrowLeft') step(-1); if (k === 'e' || k === 'ArrowRight') step(1);
    if (k === 'Escape') go('house', { back: true }); if (k === 'b') openRite(G.cur);
  } else if (sc === 'pair') {
    if ($('.pay')) { if (k === 'Enter') $('#to-house')?.click(); return; }
    const L = FELLOWS.filter(f => f.id !== G.a && !bonded(f.id)), i = L.findIndex(f => f.id === G.b);
    if (k === 'q' || k === 'ArrowLeft') setB(L[(i - 1 + L.length) % L.length].id); if (k === 'e' || k === 'ArrowRight') setB(L[(i + 1) % L.length].id);
    if (k === 'Escape') { G.cur = G.a; go('student', { back: true }); } if (k === 'Enter') $('#seal')?.hold.down({});
  }
});
addEventListener('keyup', e => { if (e.key === 'Enter' && G.screen === 'pair') $('#seal')?.hold?.up(); });
function fit() { const s = Math.min(innerWidth / 1920, innerHeight / 1200); stage.style.transform = `translate(-50%, -50%) scale(${s})`; }
addEventListener('resize', fit); fit();
addEventListener('pointermove', e => { const r = stage.getBoundingClientRect(); stage.style.setProperty('--mx', ((e.clientX - r.left) / r.width - .5).toFixed(3)); stage.style.setProperty('--my', ((e.clientY - r.top) / r.height - .5).toFixed(3)); });

// ---------- start ----------
const start = Q.get('screen') || location.hash.slice(1) || 'house';
if (Q.get('a')) G.a = Q.get('a'); if (Q.get('b')) G.b = Q.get('b'); if (Q.get('cur')) G.cur = G.hot = Q.get('cur');
document.fonts.ready.then(() => { bg(SCREENS[start] ? start : 'house', true); render(SCREENS[start] ? start : 'house', 200); });
window.__ui = { G, go, setHot, step, setB, payoff, state: () => ({ screen: G.screen, busy: G.busy, bonds: G.bonds, flame: flame().p }) };
