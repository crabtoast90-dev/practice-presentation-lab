import { sfx } from './sfx.js';
import { runPayoff } from './payoff.js';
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
const EYES = {"sorceress-hi": [43.364, 4.5, 18.259, 12.0], "knight-hi": [38.376, 4.5, 21.929, 12.0], "sorceress-release": [36.923, 4.425, 14.438, 11.996], "knight-guard": [30.965, 4.403, 16.354, 11.937], "sorceress-windup": [41.667, 4.438, 21.454, 11.933], "knight-charge": [30.215, 4.451, 18.558, 11.968], "knight-release": [50.281, 4.455, 13.611, 11.98], "sorceress-idle": [38.399, 4.42, 19.935, 11.984], "knight-windup": [47.624, 4.475, 13.914, 11.965], "knight-idle": [36.623, 4.42, 14.507, 11.984]}; // where each closed-eye patch sits, in % of the cutout: left, top, width, height
// A living figure. The cutout is cut at the hips and the collar into three nested pieces that lean against each other, so she shifts her weight,
// breathes and tilts her head with cheap transforms only; a baked patch closes the eyes. Fills its box, or stands at an exact place with `at`.
let figN = 0;
const fig = (a, at) => {
  const [w, h] = ART[a], im = `<img src="${src(a)}" alt="">`, e = EYES[a], n = ++figN;
  const box = at ? `left:${(at.x - (at.flip ? 1 - ART[a][2] : ART[a][2]) * at.H * w / h).toFixed(1)}px;top:${at.y}px;width:${(at.H * w / h).toFixed(1)}px;height:${at.H}px` : `aspect-ratio:${w}/${h};height:min(100cqh, ${(100 * h / w).toFixed(2)}cqw);left:50%;translate:-50% 0`;
  return `<div class="fig ${at ? '' : 'fill'}"><div class="rig ${at?.flip ? 'flip' : ''}" style="${box};--d:${-(n * 1.7 % 7).toFixed(1)}s"><i class="glow" style="-webkit-mask-image:url(assets/glow/${a}.webp);mask-image:url(assets/glow/${a}.webp);inset:-18.18% ${(-40 / (w * 220 / h) * 100).toFixed(2)}%"></i>
    <div class="seg low">${im}<div class="seg mid">${im}<div class="seg head" style="--hx:${ART[a][2] * 100}%">${im}<i class="lids" style="left:${e[0]}%;top:${e[1]}%;width:${e[2]}%;height:${e[3]}%;background-image:url(assets/eyes/${a}.webp)"></i></div></div></div></div></div>`;
};
// blinks: each visible figure on its own rhythm, now and then twice; smile() holds the eyes softly shut
const shut = (el, ms) => el?.animate([{ opacity: 0 }, { opacity: 1, offset: Math.min(.4, 50 / ms) }, { opacity: 1, offset: 1 - Math.min(.4, 80 / ms) }, { opacity: 0 }], { duration: ms });
const smile = (root, ms = 1100) => $$('.lids', root).forEach(l => shut(l, ms));
(function blink() { const L = $$('.lids'), l = L[Math.floor(Math.random() * L.length)]; if (l && !matchMedia('(prefers-reduced-motion: reduce)').matches) { shut(l, 170); if (Math.random() < .2) setTimeout(() => shut(l, 150), 260); } setTimeout(blink, (1500 + Math.random() * 2600) / Math.max(1, L.length * .7)); })();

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
    need: ['Bond Rite due', 'Still unsworn, and the Moot is near', '#e9c47c'] },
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
function duetOf(A, B) { // one name per pair, whichever of the two proposes
  const P = { seraphine: ['Starfire'], aurelie: ['Dawnsworn', 'Bastion'], isolde: ['Tempest', 'Gale'], maelis: ['Thornwall', 'Ward'], corvina: ['Ashen', 'Pyre'], brielle: ['Lionheart', 'Vanguard'], liane: ['Glasswing', 'Mirror'], odette: ['Moonveil', 'Vigil'], rosalind: ['Kestrel', 'Dive'], elowen: ['', 'Lantern'] };
  const [a, b] = [A, B].sort((x, y) => FELLOWS.indexOf(x) - FELLOWS.indexOf(y)); const st = f => STATS.find(x => x[0] === best(f))[1]; return [`${P[a.id][0]} ${P[b.id][1]}`, st(a) === st(b) ? `Doubles their ${st(a)}, once per duel` : `Joins ${st(a)} and ${st(b)}, once per duel`];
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
  feather: 'M-13 17L7-7M-9 11C-15-2 0-18 15-17C16-4 5 10-9 11Z M-3 4L-4-3M2-1L8-2',
  wave: 'M-17 5C-13-10 4-13 9-3C11 3 4 6 1 2M-17 13C-9 6-3 14 4 11S13 7 17 11',
  thorn: 'M0 18V-4M0 6C-11 5-14-5-13-13C-4-12 0-5 0 6M0-3C2-10 7-15 14-16C14-7 9-2 0 2',
  lock: 'M-10-2H10V14H-10Z M-6-2V-8A6 6 0 0 1 6-8V-2 M0 4V8',
  swords: 'M-14-14L14 14M14-14L-14 14M-14-8L-8-14M14-8L8-14M-10 14L-14 10M10 14L14 10',
};
const AB_GLYPH = { 'Nightglass Hex': 'eye', 'Velvet Eclipse': 'moon', 'Oathbound Aegis': 'shield', 'Dawnbreak Charge': 'sun', 'Chain Tempest': 'bolt', 'Eye of the Gale': 'spiral', 'Mirror Ward': 'mirror', 'Unbroken': 'pillar', 'Witchfire': 'flame', 'Ashen Waltz': 'spiral', 'Spearline': 'spear', 'Banner Charge': 'banner', 'Glass Riposte': 'sword', 'Shatterstep': 'shards', 'Silken Veil': 'veil', 'Thousand Doors': 'door', 'Feint and Fall': 'feint', 'Kestrel Dive': 'dive', 'Lantern Rite': 'lantern', 'First Light': 'star' };
const HOUSE_GLYPH = { raven: 'feather', flame: 'flame', tide: 'wave', thorn: 'thorn' };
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
  <div class="plaque"><div><b class="num" id="renown">${flame().p.toLocaleString()}</b><span>House standing</span></div><div><b class="num">${G.gold.toLocaleString()}</b><span>Crowns</span></div><div class="wk"><b>Week 9</b><span>3 weeks to the Moot</span></div>
  <button class="mute" id="mute" aria-label="Sound on or off" aria-pressed="${G.muted ? 'true' : 'false'}">${G.muted ? '<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4zM17 9l5 6M22 9l-5 6"/></svg>' : '<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4zM17 8a5 5 0 010 8M19.5 5.5a9 9 0 010 13"/></svg>'}</button></div>`;
  $('#mute').onclick = () => { G.muted = !G.muted; sfx.mute(G.muted); top(); };
  const H = { house: [['↑ ↓', 'Choose'], ['Enter', 'Open'], ['B', 'Bond Rite']], student: [['Q E', 'Fellows'], ['B', 'Bond Rite'], ['Esc', 'House']], pair: [['Q E', 'Partner'], ['C', 'Both scores'], ['Esc', 'Back']] }[sc];
  $('#hints').innerHTML = H.map(([k, t]) => `<span><b>${k}</b>${t}</span>`).join('');
}

// ---------- screens ----------
const NEED_ICON = { seraphine: ['rings', 'Rite due'], isolde: ['drop', 'Exhausted'], corvina: ['book', 'Exam tomorrow'], rosalind: ['swords', 'Duel on Friday'] };
function house() {
  const hot = byId[G.hot], R = ranked(), rk = R.findIndex(h => h.me) + 1, me = flame();
  const ladder = R.map((h, i) => `<div class="rung ${h.me ? 'me' : ''}" style="--c:${h.c}"><i></i><span class="hn">${h.n}</span><span class="num">${h.p.toLocaleString()}</span>${i < R.length - 1 ? `<em class="gap num">−${(h.p - R[i + 1].p).toLocaleString()}</em>` : ''}</div>`).join('');
  return `<div class="abs h-title" data-in="l"><div class="k">YOUR HOUSE</div><div class="serif">House <em>Flame</em></div></div>
  <div class="abs stand" data-in="l"><div class="medal"><svg viewBox="-100 -100 200 200"><circle r="92" class="o"/><circle r="80" class="d"/><circle r="70" class="i"/></svg><div class="serif num">${rk}<sup>${ord(rk).slice(-2)}</sup></div><span>of four</span></div>
    <div class="ladder"><div class="label">HOUSE STANDING</div>${ladder}<div class="note">${rk === 1 ? `Leading the Hall by <b>${(me.p - R[1].p).toLocaleString()}</b>` : `<b>${(R[rk - 2].p - me.p).toLocaleString()}</b> behind ${R[rk - 2].n} at the top`}</div></div></div>
  <div class="abs attn" data-in="l"><div class="label">NEEDS YOUR WORD</div>
    ${FELLOWS.filter(need).slice(0, 4).map(f => `<button class="task" data-open="${f.id}" style="--c:${f.need[2]}"><span class="ic">${glyph(NEED_ICON[f.id][0], 34)}</span><div><b>${f.need[0]}</b><span>${f.f} · ${f.need[1]}</span></div><i class="face" style="${face(f.art, 58, 6.4)}"></i></button>`).join('')}</div>
  ${astro('feat-astro', 840)}
  <div class="abs feat" data-in="fig"><div class="feat-swap">${fig(hot.art)}</div><i class="cover"></i></div>
  <div class="abs plate" data-in="u">${plate(hot)}</div>
  <div class="abs roster" data-in="r"><div class="label">FELLOWS OF THE HOUSE · 10</div>
    ${FELLOWS.map((f, i) => { const b = best(f), n = need(f); return `<button class="row ${f.id === G.hot ? 'hot' : ''}" data-hot="${f.id}" data-open="${f.id}" style="--o:${Math.round((i - 4.5) ** 2 * 1.7)}px"><i class="face" style="${face(f.art, 76, 6.4)}"></i>${bonded(f.id) ? `<i class="bondmark">${glyph('rings', 22)}</i>` : ''}<div><div class="nm">${name(f)}</div><div class="ds">${f.disc}${n ? ` <span class="st" style="--c:${n[2]}">${glyph(NEED_ICON[f.id][0], 16)}${NEED_ICON[f.id][1]}</span>` : ''}</div></div><div class="top">${STATS.find(s => s[0] === b)[1]}<b class="num">${f.s[b]}</b></div></button>`; }).join('')}</div>`;
}
const plate = f => `<div class="serif">${f.f}<br><span>${f.l}</span></div><div class="sub"><span>${f.disc}</span><b>${f.year} · ${f.age}</b></div>`;
const LEAN = { 'sorceress-release': 135, 'knight-charge': 90, 'knight-release': 20, 'knight-guard': 70, 'knight-windup': 60, 'sorceress-windup': 40 }; // poses that reach toward the name stand further right
function student() {
  const f = byId[G.cur], i = FELLOWS.indexOf(f), b = best(f), F = f.fam;
  const node = (x, y, [n, h], cls = '', rel = '') => `<div class="tn ${cls}" style="left:${x}px;top:${y}px;--c:${HC[h]}"><i class="d"></i><b>${n}</b><span>${rel || 'House ' + h}</span></div>`;
  const mates = FELLOWS.filter(o => o.id !== f.id && !bonded(o.id)).map(o => [o, rite(f, o).pct]).sort((x, y) => y[1] - x[1]).slice(0, 3);
  return `<div class="abs s-num serif" data-in="l">${['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'][i]}</div>${astro('s-astro', 980, 1.1)}<div class="abs s-fig" data-in="fig" style="margin-left:${LEAN[f.art] || 0}px">${fig(f.art)}</div>
  <div class="abs s-name" data-in="l"><div class="serif">${f.f}</div><div class="serif l2">${f.l}</div><div class="meta"><span class="tag g">${f.disc}</span><span class="tag">${f.year} · age ${f.age}</span></div></div>
  <div class="abs pager" data-in="l"><button data-step="-1" aria-label="Previous fellow"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><span class="num">${i + 1} / ${FELLOWS.length}</span><button data-step="1" aria-label="Next fellow"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></div>
  <div class="abs panel family" data-in="l"><div class="label">FAMILY LINE</div>
    <div class="tree"><svg><path d="M125 11H295M210 11V90H105V110M125 121H295M210 121V188"/></svg>
    ${node(105, 0, F.gm, '', 'Grandmother')}${node(315, 0, F.gf, '', 'Grandfather')}${node(105, 110, F.m, '', 'Mother · ' + F.m[1])}${node(315, 110, F.fa, '', 'Father · ' + F.fa[1])}${node(210, 186, [name(f), 'Flame'], 'me', 'House Flame')}</div>
    <div class="trait"><b>${f.trait[0]}</b> · ${f.trait[1]}</div></div>
  <div class="abs panel sheet" data-in="r"><div class="label">ATTRIBUTES</div>
    <div class="statwrap">${radar([[f.s, '']])}<div>${STATS.map(([k, n]) => `<div class="srow ${k === b ? 'best' : ''}">${icon(k)}<span>${n}</span><span class="v num">${f.s[k]}</span><span class="pip"><i style="width:${f.s[k] / 20 * 100}%"></i></span></div>`).join('')}</div></div>
    <div class="label" style="margin-top:20px">ABILITIES</div>
    ${f.ab.map(([n, k, d]) => `<div class="ab">${sigil(n, 92)}<div><h4>${n}</h4><div class="k">${k}</div><p>${d}</p></div></div>`).join('')}
    <div class="label" style="margin-top:20px">${bonded(f.id) ? 'BOND SEALED' : 'BEST RITE PARTNERS'}</div>
    <div class="mates">${bonded(f.id) ? `<div class="sealed">${glyph('rings', 30)} Sworn to <b>${name(byId[G.bonds.find(x => x.includes(f.id)).find(x => x !== f.id)])}</b></div>` : mates.map(([o, p]) => `<button class="mate" data-mate="${o.id}"><i class="face" style="${face(o.art, 58, 6.4)}"></i><span>${o.f}</span><b class="num">${p}%</b></button>`).join('')}</div></div>
  <div class="abs s-act" data-in="u">${bonded(f.id) ? '' : `<button class="btn gold" data-rite="${f.id}">Propose a Bond Rite<kbd>B</kbd></button>`}</div>`;
}
// The Bond Rite: one thing to look at. The ring is what the two are together: their affinity, and the better of each attribute, coloured by who brings it.
const RING = 214, NODE = 276, CIRC = 2 * Math.PI * RING;
const pairFig = (f, side) => { // the head sits 300 in from the edge; a pose that reaches wide moves out, and shrinks a little rather than losing the face
  const [w, h, hx] = ART[f.art], r0 = (side ? hx : 1 - hx) * w / h; let H = 1250, x = Math.min(300, 672 - r0 * H); if (x < 230) { H = Math.max(1090, 475 / r0); x = 705 - r0 * H; } return fig(f.art, { x: side ? 1920 - x : x, y: 150, H, flip: !!side && 1 }); };
const tier = r => r.pct >= 85 ? 'hi' : r.pct >= 50 ? 'mid' : 'low', partners = a => FELLOWS.filter(f => f.id !== a).map(f => [f, rite(byId[a], f).pct]).sort((x, y) => y[1] - x[1]);
const who = (f, c) => `<div class="serif">${f.f}</div><div class="serif l2">${f.l}</div><div class="sub">${f.disc}</div>`;
function nodeHTML(A, B, k) { const a = A.s[k], b = B.s[k]; return `<b class="num"><i class="na">${a}</i><i class="nb">${b}</i></b>`; }
const stake = r => { const R = ranked(), i = R.findIndex(h => h.me), me = R[i], up = R[i - 1], to = me.p + r.gain; return !up ? `Extends your lead over ${R[1].n}` : to > up.p ? `Enough to overtake <em style="--c:${up.c}">${up.n}</em>` : `Still ${(up.p - to).toLocaleString()} short of <em style="--c:${up.c}">${up.n}</em>`; };
function pair() {
  const A = byId[G.a], B = byId[G.b], r = rite(A, B);
  const nodes = STATS.map(([k, n], i) => { const t = -Math.PI / 2 + i * Math.PI / 3, x = Math.cos(t) * NODE, y = Math.sin(t) * NODE, a = A.s[k], b = B.s[k]; return `<div class="node ${a > b ? 'a' : b > a ? 'b' : 'ab'}" data-k="${k}" style="left:${(330 + x).toFixed(1)}px;top:${(330 + y).toFixed(1)}px;--i:${i}"><i class="disc"></i>${icon(k)}${nodeHTML(A, B, k)}<span>${n}</span></div>`; }).join('');
  const thread = STATS.map((_, i) => { const t = -Math.PI / 2 + i * Math.PI / 3; return `<line class="thread" x1="${(Math.cos(t) * NODE).toFixed(1)}" y1="${(Math.sin(t) * NODE).toFixed(1)}" x2="${(Math.cos(t) * 205).toFixed(1)}" y2="${(Math.sin(t) * 205).toFixed(1)}" pathLength="1"/>`; }).join('');
  const ticks = Array.from({ length: 72 }, (_, i) => { const t = i / 72 * Math.PI * 2, q = i % 6 ? 6 : 12; return `M${(Math.cos(t) * 190).toFixed(1)} ${(Math.sin(t) * 190).toFixed(1)}L${(Math.cos(t) * (190 - q)).toFixed(1)} ${(Math.sin(t) * (190 - q)).toFixed(1)}`; }).join('');
  return `<div class="p-a" data-in="figl">${pairFig(A, 0)}</div><div class="p-b" data-in="figr">${pairFig(B, 1)}</div><div class="p-dim"></div>
  <div class="abs p-who a" data-in="l">${who(A)}</div><div class="abs p-who b" data-in="r">${who(B)}</div>
  <div class="abs ring-wrap ${tier(r)}" data-in="ring" id="ring"><i class="well"></i><svg viewBox="-330 -330 660 660"><defs><linearGradient id="dg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe7b0"/><stop offset="1" stop-color="#b48cff"/></linearGradient></defs>
      <g class="slow"><path d="${ticks}" class="tk"/></g><circle r="${NODE}" class="orbit"/><circle r="${RING}" class="track"/><circle class="arc" r="${RING}" transform="rotate(-90)" stroke-dasharray="${CIRC}" stroke-dashoffset="${CIRC * (1 - r.pct / 100)}" style="--c:${CIRC}"/>${thread}</svg>
    <div class="mid"><div class="cap">AFFINITY</div><div class="serif num" id="pct">${r.pct}<small>%</small></div><div class="serif word">${r.word}</div></div>${nodes}</div>
  <div class="abs stake" data-in="u"><div class="serif">${stake(r)}</div><div class="line"><span><b class="num" id="gain">+${r.gain}</b> House standing</span><i></i><span class="lk">${glyph('lock', 24)}<span id="duet">Duet to earn: <b>${r.duet[0]}</b></span></span></div></div>
  <div class="abs dock" data-in="u"><div class="pick">${partners(G.a).map(([f, p], i) => `<button class="${f.id === G.b ? 'on' : ''} ${bonded(f.id) ? 'dis' : ''}" data-b="${f.id}" aria-label="${name(f)}"><i style="${face(f.art, 76, 6.4)}"></i><em>${f.f}</em><span class="num">${i ? '' : '<u></u>'}${p}%</span></button>`).join('')}</div>
  <div class="seal"><button class="btn gold" id="seal"><i class="fill"></i><svg class="ring" viewBox="-20 -20 40 40"><circle r="15" class="bg"/><circle r="15" class="fg" transform="rotate(-90)"/></svg><span>Hold to seal the bond</span><kbd>Enter</kbd></button></div></div>`;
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
    const from = { l: 'translateX(-90px)', r: 'translateX(90px)', u: 'translateY(50px)', fig: 'translateX(140px) scale(1.06)', figl: 'translateX(-220px)', figr: 'translateX(220px)', ring: 'scale(.7) rotate(-14deg)' }[k];
    el.animate([{ transform: from, opacity: 0, filter: k.startsWith('fig') ? 'brightness(3) blur(6px)' : 'none' }, { transform: 'none', opacity: 1, filter: 'none' }], { duration: k.startsWith('fig') ? 520 : 340, delay: d, easing: k.startsWith('fig') ? BOUNCE : E, fill: 'backwards' });
  }
  $$('.astro', root).forEach(a => a.animate([{ transform: 'scale(.6) rotate(-40deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 1000, delay: base, easing: E, fill: 'backwards' }));
  $$('.radar .shape', root).forEach(s => s.animate([{ transform: 'scale(0)' }, { transform: 'scale(1)' }], { duration: 700, delay: base + 380, easing: BOUNCE, fill: 'backwards' }));
  $$('.ring-wrap .arc', root).forEach(s => s.animate([{ strokeDashoffset: s.style.getPropertyValue('--c') }, {}], { duration: 900, delay: base + 300, easing: E, fill: 'backwards' }));
  $$('.node', root).forEach((s, i) => s.animate([{ scale: 0, opacity: 0 }, { scale: 1, opacity: 1 }], { duration: 380, delay: base + 260 + i * 45, easing: BOUNCE, fill: 'backwards' }));
}
function render(sc, base) {
  G.screen = sc; stage.dataset.screen = sc; view.innerHTML = SCREENS[sc](); top(); bind(); if (base !== undefined) enter(view, base); motes.mode(sc); if (sc === 'house' && G.climbed) climbed();
}
// back in the House after a rite: the ladder shows the change, our rung climbing past the one above it, and the medal is struck again
function climbed() {
  const was = G.climbed; G.climbed = null; const now = ranked(), rungs = $$('.rung'), H = rungs[0].offsetHeight, me = now.findIndex(h => h.me), old = was.findIndex(h => h.me);
  rungs.forEach((r, i) => { const from = was.findIndex(h => h.id === now[i].id), y = `translateY(${(from - i) * H}px)`; if (from !== i) r.animate([{ transform: y }, { transform: y, offset: .35 }, { transform: 'none' }], { duration: 1500, easing: 'cubic-bezier(.6,0,.2,1)' }); });
  count($('.num', rungs[me]), was[old].p, now[me].p, 1300);
  if (me !== old) { const m = $('.medal .serif'), t = m.innerHTML; m.innerHTML = `${old + 1}<sup>${ord(old + 1).slice(-2)}</sup>`; setTimeout(() => { if (!m.isConnected) return; m.innerHTML = t; m.animate([{ transform: 'scale(2) rotate(-10deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 180, easing: 'cubic-bezier(.5,0,.9,.6)' }); $('.medal svg').animate([{ transform: 'rotate(-60deg) scale(1.12)' }, { transform: 'none' }], { duration: 700, easing: E }); sfx.play('stamp'); }, 1150); }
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
  opt.under?.(); bg(sc, true); render(sc, 40);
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
  cov.animate([{ transform: 'translateX(1500px) skewX(-14deg)' }, { transform: 'translateX(0) skewX(-14deg)' }], { duration: 110, easing: 'cubic-bezier(.5,0,.6,1)', fill: 'forwards' });
  pl.animate([{ opacity: 1 }, { opacity: 0, transform: 'translateX(-30px)' }], { duration: 90, fill: 'forwards' });
  await wait(115); if (n !== swapN) return;
  box.innerHTML = fig(f.art);
  pl.innerHTML = plate(f);
  cov.animate([{ transform: 'translateX(0) skewX(-14deg)' }, { transform: 'translateX(-1500px) skewX(-14deg)' }], { duration: 170, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' });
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
  $$('[data-b]').forEach(b => { b.onclick = () => setB(b.dataset.b); });
  const ring = $('#ring'); if (ring) { ring.onpointerenter = () => compare(true); ring.onpointerleave = () => compare(false); }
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
  band.animate([{ transform: 'translateX(0) skewX(-14deg)' }, { transform: `translateX(${-x0}px) skewX(-14deg)` }], { duration: 200, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' }).finished.then(() => band.style.visibility = 'hidden').catch(() => {});
  $('.s-fig').animate([{ transform: `translateX(${d * 110}px)`, filter: 'brightness(2.2)' }, { transform: 'none', filter: 'none' }], { duration: 340, easing: BOUNCE });
  $$('.s-name, .s-num', view).forEach((e, k) => e.animate([{ transform: `translateX(${d * 60}px)` }, { transform: 'none' }], { duration: 260, delay: 0, easing: E }));
  $$('.sheet .srow, .sheet .ab, .family .tree, .family .trait', view).forEach((e, k) => e.animate([{ opacity: .15 }, { opacity: 1 }], { duration: 220, delay: 60 + k * 18, fill: 'backwards' }));
  $$('.radar .shape', view).forEach(s => s.animate([{ transform: 'scale(.4)' }, { transform: 'scale(1)' }], { duration: 420, easing: BOUNCE }));
  G.stepping = false;
}
function openRite(id) {
  if (bonded(id)) { sfx.play('deny'); const b = $('[data-rite]'); b?.animate([{ transform: 'translateX(-10px)' }, { transform: 'translateX(10px)' }, { transform: 'none' }], { duration: 240 }); return; }
  G.a = id; G.b = partners(id).find(([f]) => !bonded(f.id))?.[0].id; go('pair');
}
function setB(id) {
  if (id === G.b || bonded(id) || G.busy) return; sfx.play('swap'); const A = byId[G.a], old = rite(A, byId[G.b]), B = byId[id], r = rite(A, B); G.b = id;
  // only her side changes: the old partner slips out as the new one lands, and the ring re-reads the pair
  const pb = $('.p-b'), was = pb.lastElementChild; [...pb.children].forEach(e => e !== was && e.remove()); pb.insertAdjacentHTML('beforeend', pairFig(B, 1)); const nu = pb.lastElementChild; was?.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateX(260px)', opacity: 0 }], { duration: 170, easing: 'cubic-bezier(.5,0,.8,.3)', fill: 'forwards' }).finished.then(() => was.remove()).catch(() => {});
  nu.animate([{ transform: 'translateX(240px)', opacity: 0, filter: 'brightness(2.5)' }, { transform: 'none', opacity: 1, filter: 'none' }], { duration: 460, delay: 70, easing: BOUNCE, fill: 'backwards' });
  const w = $('.p-who.b'); w.innerHTML = who(B); w.animate([{ transform: 'translateX(70px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 380, delay: 60, easing: E, fill: 'backwards' });
  $$('.pick button').forEach(b => b.classList.toggle('on', b.dataset.b === id));
  $$('.node').forEach((n, i) => { const k = n.dataset.k, a = A.s[k], b = B.s[k]; setTimeout(() => { n.className = `node ${a > b ? 'a' : b > a ? 'b' : 'ab'}`; $('.nb', n).textContent = b; }, 90 + i * 35); n.animate([{ scale: 1 }, { scale: .8, offset: .35 }, { scale: 1 }], { duration: 300, delay: 40 + i * 35, easing: BOUNCE }); });
  $('.ring-wrap .arc').style.strokeDashoffset = CIRC * (1 - r.pct / 100); $('.ring-wrap .arc').animate([{ strokeDashoffset: CIRC * (1 - old.pct / 100) }, { strokeDashoffset: CIRC * (1 - r.pct / 100) }], { duration: 700, easing: E });
  count($('#pct'), old.pct, r.pct, 600, v => `${v}<small>%</small>`); count($('#gain'), old.gain, r.gain, 600, v => '+' + v);
  $('#ring').classList.remove('hi', 'mid', 'low'); $('#ring').classList.add(tier(r)); const word = $('.ring-wrap .word'); if (word.textContent !== r.word) { word.textContent = r.word; word.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 320, delay: 120, easing: E, fill: 'backwards' }); }
  $('.stake .serif').innerHTML = stake(r); $('#duet b').textContent = r.duet[0]; $('.stake').animate([{ opacity: .1, transform: 'translateX(18px)' }, { opacity: 1, transform: 'none' }], { duration: 320, delay: 100, easing: E, fill: 'backwards' });
}
const compare = v => $('#ring')?.classList.toggle('both', v ?? !$('#ring').classList.contains('both'));
function count(el, a, b, ms, fmt = v => v.toLocaleString(), tick) { const t0 = performance.now(); let n = 0; const f = t => { const k = Math.min(1, (t - t0) / ms), e = 1 - (1 - Math.max(0, k)) ** 3; el.innerHTML = fmt(Math.round(a + (b - a) * e)); if (tick && ++n % 4 === 0 && k < 1) sfx.play('count'); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); }

// hold-to-confirm: the gold fill sweeps across; letting go early drains it
function holdable(btn) {
  let t0 = 0, raf = 0, k = 0; const fill = $('.fill', btn), fg = $('.ring .fg', btn), need = 900 / (window.__rate || 1), L = 2 * Math.PI * 15;
  fg.style.strokeDasharray = L; fg.style.strokeDashoffset = L;
  // the pair leans in, the six attributes light one after another and run into the ring, and the hall dims around them
  const charge = k => { const a = $('.p-a'), b = $('.p-b'), r = $('#ring'), e = k * k; if (!r) return; a.style.transform = k ? `translateX(${e * 60}px) scale(${1 + e * .03})` : ''; b.style.transform = k ? `translateX(${-e * 60}px) scale(${1 + e * .03})` : '';
    r.style.transform = k ? `scale(${1 + e * .07})` : ''; r.style.setProperty('--k', k); $('.p-dim').style.opacity = k * .75; $('.stake').style.opacity = $('.pick').style.opacity = 1 - k; $$('.p-who').forEach(w => w.style.opacity = 1 - k * .7);
    $$('.node', r).forEach((n, i) => { const on = k > (i + .5) / 7; if (on !== n.classList.contains('lit')) { n.classList.toggle('lit', on); if (on) sfx.play('node' + i); } }); $$('.thread', r).forEach((t, i) => t.style.strokeDashoffset = 1 - Math.max(0, Math.min(1, (k - (i + .5) / 7) * 4))); sfx.charge(k >= 1 ? 0 : k); };
  const paint = k => { fill.style.width = k * 100 + '%'; fg.style.strokeDashoffset = L * (1 - k); btn.classList.toggle('holding', k > 0); const j = k > .78 ? (Math.random() - .5) * 2.4 : 0; btn.style.transform = `translate(${j}px, ${j * .6}px) scale(${1 + k * .04})`; charge(k); };
  const tick = () => { k = Math.max(0, Math.min(1, (performance.now() - t0) / need)); paint(k); if (k >= 1) { done(); return; } raf = requestAnimationFrame(tick); };
  const down = e => { if (G.busy) return; e.preventDefault?.(); t0 = performance.now() - k * need; cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); };
  const up = () => { if (k >= 1 || !k) return; cancelAnimationFrame(raf); const k0 = k, s0 = performance.now(); const drain = () => { const q = Math.max(0, Math.min(1, (performance.now() - s0) / 150)); k = k0 * (1 - q); paint(k); if (q < 1) raf = requestAnimationFrame(drain); else { k = 0; paint(0); btn.style.transform = ''; } }; raf = requestAnimationFrame(drain); };
  const done = () => { btn.style.transform = ''; payoff(); };
  btn.onpointerdown = down; btn.onpointerup = btn.onpointerleave = up; btn.hold = { down, up };
}
// ---------- the payoff (payoff.js) ----------
let scene = null;
function payoff() {
  if (G.busy || scene) return; G.busy = true;
  const A = byId[G.a], B = byId[G.b], r = rite(A, B), before = ranked().map(h => ({ ...h })); G.bonds.push([G.a, G.b]); flame().p += r.gain;
  $('.seal').classList.add('done');
  scene = runPayoff({ $, $$, A, B, r, before, after: ranked().map(h => ({ ...h })), stage, fig, ART, smile, sfx, glyph, sigil, GLYPH, HOUSE_GLYPH, STAT_GLYPH, best, ord, motes, E, BOUNCE, tier: tier(r), onReady: () => { G.busy = false; G.sealed = true; }, onLeave: () => { G.busy = false; G.hot = G.a; G.cur = G.a; G.climbed = before; const s = scene; scene = null; return go('house', { back: true, under: () => s.close() }); } });
}

// ---------- ambient motes: embers, moon dust, stars ----------
const motes = (() => {
  const cv = $('#motes'), x = cv.getContext('2d'); let P = [], mode = 'house', last = performance.now(), bx = 0, by = 0;
  const spr = rgb => { const c = document.createElement('canvas'); c.width = c.height = 48; const g = c.getContext('2d'), r = g.createRadialGradient(24, 24, 0, 24, 24, 24); r.addColorStop(0, `rgba(${rgb},1)`); r.addColorStop(.16, `rgba(${rgb},.85)`); r.addColorStop(.32, `rgba(${rgb},.22)`); r.addColorStop(1, `rgba(${rgb},0)`); g.fillStyle = r; g.fillRect(0, 0, 48, 48); return c; };
  const SP = { house: spr('255,150,80'), student: spr('190,215,255'), pair: spr('235,210,255') }, W = () => 1920 + 2 * bx, H = () => 1200 + 2 * by;
  const add = () => P.push({ x: Math.random(), y: 1.04, vx: (Math.random() - .5) * 20, vy: 18 + Math.random() * 46, l: 8 + Math.random() * 10, s: 5 + Math.random() ** 2 * 15, t: 0, ph: Math.random() * 6, tw: 1 + Math.random() * 3 });
  for (let i = 0; i < 80; i++) { add(); P[i].y = Math.random(); P[i].t = Math.random() * 6; }
  const frame = t => {
    requestAnimationFrame(frame); const dt = Math.min(.05, (t - last) / 1000); last = t; if (mode === 'off') return;
    x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, cv.width, cv.height); x.globalCompositeOperation = 'lighter'; if (P.length < 80) add();
    const w = cv.width, h = cv.height, up = mode === 'house' ? 1 : .5, S = SP[mode];
    P = P.filter(p => { p.t += dt; if (p.t > p.l) return false; p.x += (p.vx + Math.sin(p.t * 1.3 + p.ph) * 14) * dt / 1920; p.y -= p.vy * up * dt / 1200; x.globalAlpha = Math.max(0, Math.min(1, p.t / 2, (p.l - p.t) / 2) * (.55 + .4 * Math.sin(p.t * p.tw + p.ph))); const s = p.s; x.drawImage(S, p.x * w - s / 2, p.y * h - s / 2, s, s); return true; });
  };
  requestAnimationFrame(frame);
  return { mode: m => { mode = m; cv.style.visibility = m === 'off' ? 'hidden' : ''; }, fit: (a, b) => { bx = a; by = b; cv.width = Math.round(Math.min(2600, W()) / 2); cv.height = Math.round(Math.min(2600, H()) / 2); } };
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
    if (scene) { if (k === 'Enter' || k === ' ' || k === 'Escape') scene.advance(); return; }
    if (k === 'c' && !e.repeat) compare();
    const L = partners(G.a).map(x => x[0]).filter(f => !bonded(f.id)), i = L.findIndex(f => f.id === G.b);
    if (k === 'q' || k === 'ArrowLeft') setB(L[(i - 1 + L.length) % L.length].id); if (k === 'e' || k === 'ArrowRight') setB(L[(i + 1) % L.length].id);
    if (k === 'Escape') { G.cur = G.a; go('student', { back: true }); } if (k === 'Enter') $('#seal')?.hold.down({});
  }
});
addEventListener('keyup', e => { if (e.key === 'Enter' && G.screen === 'pair') $('#seal')?.hold?.up(); });
// The interface keeps its 1920x1200 layout; the world behind it (hall, light, embers, wipes) bleeds past it to the window's edges, whatever its shape.
function fit() { const s = Math.min(innerWidth / 1920, innerHeight / 1200), bx = Math.max(0, (innerWidth / s - 1920) / 2), by = Math.max(0, (innerHeight / s - 1200) / 2), st = stage.style; st.transform = `translate(-50%, -50%) scale(${s})`;
  st.setProperty('--bx', bx.toFixed(1) + 'px'); st.setProperty('--by', by.toFixed(1) + 'px'); st.setProperty('--wx', ((1920 + 2 * bx) / 1920).toFixed(3)); st.setProperty('--wy', ((1200 + 2 * by) / 1200).toFixed(3)); motes.fit(bx, by); }
addEventListener('resize', fit); fit();
addEventListener('pointermove', e => { const r = stage.getBoundingClientRect(); stage.style.setProperty('--mx', ((e.clientX - r.left) / r.width - .5).toFixed(3)); stage.style.setProperty('--my', ((e.clientY - r.top) / r.height - .5).toFixed(3)); });

// ---------- start ----------
const start = Q.get('screen') || location.hash.slice(1) || 'house';
if (Q.get('a')) G.a = Q.get('a'); if (Q.get('b')) G.b = Q.get('b'); if (Q.get('cur')) G.cur = G.hot = Q.get('cur');
document.fonts.ready.then(() => { bg(SCREENS[start] ? start : 'house', true); render(SCREENS[start] ? start : 'house', 200); });
window.__ui = { redraw: () => { view.innerHTML = pair(); bind(); }, t: () => scene?.t, get scene() { return scene; }, G, go, setHot, step, setB, payoff, state: () => ({ screen: G.screen, busy: G.busy, bonds: G.bonds, flame: flame().p, cur: G.cur, rank: ranked().findIndex(h => h.me) + 1 }) };
