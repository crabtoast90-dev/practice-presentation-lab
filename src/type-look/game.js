// Runs inside type-look-game.html, beside the game's own code (src/galaxy4/main.js, untouched): brings the game to one of the moments, and exchanges its two typefaces and the lettering over the films.
import FILE from '../../hero/galaxy4/fight-look/fight.json';
import { FILMS, SETS, TREATMENTS } from './data.js';
const g = window.__galaxy, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], wait = (ms) => new Promise((r) => setTimeout(r, ms));
const T = window.__type = { ready: false, set: null, treat: null, at: null, over: null };

// The game's own links to the two faces go, and the same two names are given to the faces of the chosen set, so everything the game draws, on the map too, comes in them.
for (const s of document.styleSheets) { try { for (let i = s.cssRules.length - 1; i >= 0; i--) if (/fonts\.googleapis/.test(s.cssRules[i].href ?? '')) s.deleteRule(i); } catch { /* a sheet of another address */ } }
const NAMES = []; { const walk = (rules) => { for (const r of rules) { if (r.style && /Marcellus/.test(r.style.fontFamily)) NAMES.push({ s: r.style, w: r.style.fontWeight }); if (r.cssRules) walk(r.cssRules); } }; for (const s of document.styleSheets) try { walk(s.cssRules); } catch { /* the same */ } }
const faces = document.head.appendChild(document.createElement('style')), film = document.head.appendChild(document.createElement('style')), pic = document.head.appendChild(document.createElement('style'));
const face = (family, file, w, scale) => `@font-face { font-family: ${family}; src: url(./type-look/fonts/${file}.woff2) format('woff2'); font-weight: ${w}; size-adjust: ${Math.round(scale * 1000) / 10}%; font-display: block; }`;
T.sets = async (id) => {
  const { name: n, text: t } = SETS.find((s) => s.id === id); T.set = id;
  // today: the three weights the game asks Google for and no others, so its bold (700, 800) comes out as semi-bold, exactly as in the game
  faces.textContent = [face('Marcellus', n.file, n.range ?? n.weight, n.scale), ...(n.more ?? []).map(([f, w]) => face('Marcellus', f, w, n.scale)), ...(Array.isArray(t.range) ? t.range : [t.range]).map((w) => face('Figtree', t.file, w, t.scale))].join('\n') + (t.columns ? '\n* { font-variant-numeric: tabular-nums; }' : '') + `\n:root { --heavy: ${n.heavy}; } #stamp b, #onward b { font-synthesis: none; } #title { transition: none; }`;
  for (const r of NAMES) { r.s.fontWeight = id === 'today' ? r.w : n.weight; r.s.letterSpacing = n.track ?? ''; }
  await Promise.all([document.fonts.load(`${n.weight} 40px Marcellus`), document.fonts.load(`${n.heavy} 40px Marcellus`), ...[400, 500, 600, 700, 800].map((w) => document.fonts.load(`${w} 16px Figtree`))]);
  if (T.set !== id) return; g.view.fonts++; again();
};
T.treats = (id) => { T.treat = id; film.textContent = TREATMENTS.find((t) => t.id === id).css; if (T.at) return T.show(T.at.moment, T.at.world, T.at.step); };
// Everything that measures its own words is laid out once more.
function again() { if (T.at?.moment === 'fight') return; if (['card', 'map', 'tech'].includes(T.at?.moment)) { dispatchEvent(new Event('resize')); g.advance(60, 20); } try { g.fitCard(); } catch { /* no card is open */ } if (['legend', 'common'].includes(T.at?.moment)) return T.show(T.at.moment, T.at.world, T.at.step); }

const tall = () => innerWidth / innerHeight < .6, still = (src) => `./type-look/film/${tall() ? 't' : 'w'}-${src}.webp`;
const settle = () => { for (let i = 0; i < 20; i++) { const b = $('#ask:not([hidden]) .acts button:last-child') ?? $('#ask:not([hidden]) button'); if (!b || !g.state().asking) break; b.click(); } };
const esc = () => dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
function toMap() { const { G } = g; if (T.peeked) { g.reveal(T.peeked); T.peeked = null; $('#skip').click(); } /* a look at the lettering alone has no way out of its own */ const back = $('#plate [data-do=back]'); if (g.state().mode === 'reveal') { if (g.state().reveal?.finished && back) back.click(); else { $('#skip').click(); $('#plate [data-do=back]')?.click(); } } settle(); esc(); esc(); $('#vids').style.background = ''; pic.textContent = ''; return G; }
// The world is laid on a place on the map, as scripts/galaxy4-cards.mjs does it.
function place(id) { const { G, R } = g, me = G.sys[0], c = (T.was ??= { nodes: G.nodes.map((n) => ({ world: n.world, guardK: n.guardK, done: n.done, taken: n.taken })), spot: G.nodes.find((n) => n.world && n.taken < 0 && !n.heart && !n.dust && n.id !== me.at && R.years(G, me, n.id) > 3).id }), n = G.nodes[c.spot]; G.nodes.forEach((m, i) => Object.assign(m, c.nodes[i])); G.rumours.length = 0; for (const m of G.nodes) if (m.world === id) m.world = null; for (const s of G.sys) if (s.rings.some((p) => p?.id === id)) { s.rings = s.rings.map((p) => (p?.id === id ? null : p)); s.dirty = true; } Object.assign(n, { world: id, taken: -1, guardK: 0, done: true }); n.seen[0] = n.known[0] = true; me.energy = 210; g.fresh(me); return n; }
let turn = 0;
const curl = () => { $$('#stamp b, #plate h3, #stamp .what').forEach((e) => { const w = document.createTreeWalker(e, 4); while (w.nextNode()) w.currentNode.data = w.currentNode.data.replace(/'/g, '’'); }); };
// Over the still: what the game shows as a trait lands, with the picture as light as it is at that moment.
function lay(src, cls) { $('#film').className = cls; $('#film').style.setProperty('--cut', '0px'); $('#vids').style.background = `url(${new URL(still(src), location.href)}) center/cover`; $('#under').style.backgroundImage = `url(${new URL(still(src), location.href)})`; }
T.show = async (moment, world, step = 0) => {
  const my = ++turn, was = T.at?.moment, me = g.G.sys[0]; T.at = { moment, world, step }; T.busy = true;
  if (moment !== 'fight' && T.fought) { T.busy = false; return 'reload'; } // a fight changes the game it is fought in
  if (moment === 'legend' || moment === 'common') {
    const src = FILMS[world], last = moment === 'legend' ? 5 : 1, w = g.byId[world];
    if (step === 0 || step === last) { toMap(); const n = place(world); g.goto(n.id); g.advance(40, 20); g.reveal1(n.id); g.advance(20, 20); }
    if (step === 0) { for (let i = 0; i < 300 && my === turn && !(g.state().reveal?.t > -1); i++) { g.advance(100, 50); await wait(20); } if (my !== turn) return; g.advance(3500, 50); $('#hint').className = ''; }
    else if (step === last) { $('#skip').click(); g.advance(100, 50); lay(src.at(-1), 'on loop'); if (g.stage.portrait) $('#film').style.setProperty('--cut', `${innerHeight - $('#plate').offsetTop - 26}px`); }
    else { const i = Math.min(step, 3) - 1, clip = w.clips[i], big = clip.trait === w.traits.length - 1; $('#onward').className = ''; $('#onward').textContent = ''; $('#hint').className = ''; $('#skip').hidden = false; $('#skip').textContent = 'Skip'; $('#title').className = ''; g.peek(world, clip.trait); T.peeked = world; document.body.dataset.rarity = 'unknown'; lay(src[i], big ? 'on lit' : 'on'); if (step === 4) { document.body.dataset.rarity = 'legendary'; $('#film').className = 'on told'; $('#onward').innerHTML = '<b>Legendary world</b><span>Click to go on</span>'; $('#onward').className = 'on'; $('#skip').textContent = 'Go on ▶'; } }
    if (T.treat !== 'today') curl();
  } else if (moment === 'card') { toMap(); const n = place(world); g.goto(n.id); g.nodeCard(n.id); g.advance(100, 50); }
  else if (moment === 'tech') { toMap(); me.offer = ['flashover', 'bank', 'arcology']; g.advance(60, 20); $('[data-res=science]').click(); g.advance(40, 20); }
  else if (moment === 'map') { toMap(); me.offer = null; g.view.cam.x = me.x; g.view.cam.y = me.y; g.advance(120, 40); }
  else if (moment === 'fight') { if (was !== 'fight') toMap(); settle(); T.fought = true; fight(); }
  T.busy = false;
};
// What the smallest lettering is, and what stands out of its box now, for the checks.
T.look = () => {
  const small = [], out = [];
  for (const e of $$('#ui *')) {
    if (e.classList.contains('sr') || !e.offsetHeight || !e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) || ![...e.childNodes].some((n) => n.nodeType === 3 && n.data.trim())) continue;
    const c = getComputedStyle(e), b = e.getBoundingClientRect(); if (b.right < 0 || b.left > innerWidth || b.bottom < 0 || b.top > innerHeight) continue;
    if (/[0-9]/.test(e.textContent)) small.push(parseFloat(c.fontSize));
    if (c.display !== 'inline' && e.clientWidth && e.scrollWidth > e.clientWidth + 1) out.push(`${e.id || e.className || e.tagName}: ${e.textContent.trim().slice(0, 40)} (${e.scrollWidth - e.clientWidth})`);
  }
  const p = [$('#plate'), $('#pop')].find((e) => e?.offsetHeight), card = p?.offsetHeight ? { fit: p.dataset.fit ?? '', over: Math.max(0, p.scrollHeight - p.clientHeight) } : null, b = $('#stamp.in b');
  return { small: Math.min(...small), out, card, rows: b ? Math.round(b.offsetHeight / parseFloat(getComputedStyle(b).lineHeight)) : null };
};
// The fight of the look tests, by the game's rules, over and over.
const KEYS = ['tech', 'hub', 'call', 'won', 'rings'];
function fight() { const { G } = g, me = G.sys[0], foe = G.sys[FILE.rival.side]; settle(); for (const [s, o] of [[me, FILE.you], [foe, FILE.rival]]) { for (const k of KEYS) s[k] = structuredClone(o[k]); s.year = o.year; s.burnt = null; s.thick = 1; s.dirty = true; } me.offer = null; G.t = FILE.year; T.n = G.stats.fights.length; g.fight(FILE.rival.side); g.advance(60, 20); }
let prev = performance.now(), rest = 0; T.run = true;
(function loop() { const t = performance.now(), dt = Math.min(60, t - prev); prev = t; if (T.at?.moment === 'fight' && T.run && !document.hidden) { g.advance(dt, dt); if (g.G.stats.fights.length > T.n) { rest += dt; if (rest > 2600) { rest = 0; fight(); } } } requestAnimationFrame(loop); })();
await Promise.all([...FILE.you.rings, ...FILE.rival.rings].map((p) => g.view.load(p.id)));
document.body.classList.add('set'); T.ready = true;
