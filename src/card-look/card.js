// The card of the test, inside the game's own page. Today's card is the game's (#pop) and is only shown or hidden; the new ones are drawn here from the same moment.
import './card.css';
import { cardOf } from './layouts.js';
import { factsOf } from './facts.js';
import { WORLDS } from '../galaxy4/worlds.js';
import { measure } from './measure.js';
const g = window.__galaxy, body = document.body, wide = () => innerWidth > innerHeight, clamp = (x, a, b) => Math.max(a, Math.min(b, x));
let F = null, layout = 'today', at = { tab: 'world', more: false }, spot = null, c = null, note = 0, pass = false;
const el = document.createElement('div'); el.id = 'look'; el.setAttribute('role', 'dialog'); el.hidden = true; const say = document.createElement('p'); say.id = 'say'; say.hidden = true; document.querySelector('#ui').append(el, say);
// Only the card can be used: the rest of the page is a still backdrop, and a button that would change the game says what it would do.
const DOES = { go: 'In the game, this sets off right away.', reveal: 'In the game, this plays its reveal again.', close: 'The card stays open in this test.', other: 'In the game, this does it right away.' }, tell = (t) => { say.textContent = t; say.hidden = false; clearTimeout(note); note = setTimeout(() => { say.hidden = true; }, 2200); };
for (const t of ['pointerdown', 'pointermove', 'pointerup', 'click', 'dblclick', 'contextmenu', 'wheel']) addEventListener(t, (e) => { if (!F || pass) return; const p = e.target.closest?.('#pop, #look, #kw'); if (!p) { e.stopImmediatePropagation(); return; } if (p.id === 'pop' && t === 'click') { const b = e.target.closest('button'); if (b && !b.matches('[data-rest]')) { e.stopImmediatePropagation(); e.preventDefault(); tell(b.matches('.x') ? DOES.close : b.matches('.again') ? DOES.reveal : DOES.other); } } }, { capture: true, passive: true });
addEventListener('keydown', (e) => { if (!F || pass || e.key === 'Tab') return; if ((e.key === 'Enter' || e.key === ' ') && e.target.closest?.('#look, #pop')) { if (e.target.closest('#look')) e.stopImmediatePropagation(); return; } e.stopImmediatePropagation(); if (e.key === 'Escape' && at.more) turn({ more: false }); parent.postMessage({ key: e.key }, location.origin); }, true);
el.addEventListener('click', (e) => { const b = e.target.closest('[data-do]'), a = b?.dataset.do; if (!a) return; if (a === 'tab') turn(b.dataset.t === 'more' ? { more: true } : { tab: b.dataset.t, more: false }); else if (a === 'more') turn({ more: true }); else if (a === 'back') turn({ more: false }); else tell(DOES[a]); });
function turn(o) { const had = document.activeElement?.dataset?.do; at = { ...at, ...o }; draw(); el.scrollTop = 0; const to = (s) => [...el.querySelectorAll(s)].find((e) => e.offsetWidth)?.focus({ preventScroll: true }); if (had === 'tab') to('[role=tab][aria-selected=true]'); else if (had) to(at.more ? '[data-do=back], [role=tab][aria-selected=true]' : '[data-do=more]'); }
function draw() {
  body.dataset.look = layout; el.hidden = layout === 'today'; if (el.hidden) { g.fitCard(); return; } el.className = `l-${layout} ${F.w.rarity} ${F.kind}${at.more ? ' all' : ''}`; el.innerHTML = cardOf(layout, F, at); el.style.cssText = ''; if (!at.more && el.scrollHeight - el.clientHeight > 1) el.classList.add('over'); if (!wide()) return;
  const w = el.offsetWidth, h = el.offsetHeight, foot = innerHeight - document.querySelector('#mine').offsetHeight; let x, y; if (F.kind === 'mine') { const b = document.querySelector(`#mine .slot[data-r="${spot}"]`).getBoundingClientRect(); x = b.left + b.width / 2 - w / 2; y = foot - h - 6; } else { const [px, py] = g.where(spot); x = px + 34; y = py - h / 2; } el.style.left = clamp(x, 10, innerWidth - w - 10) + 'px'; el.style.top = (el.classList.contains('over') ? clamp(innerHeight - h - 7, 7, 66) : clamp(y, 66, Math.max(66, foot - h - 6))) + 'px';
}
function today() { pass = true; if (F.kind === 'mine') { const s = document.querySelector(`#mine .slot[data-r="${spot}"]`); if (document.querySelector('#pop').hidden) { s.focus(); s.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); s.blur(); } } else g.nodeCard(spot); pass = false; }
const frames = (n) => new Promise((ok) => { const f = () => (n-- ? requestAnimationFrame(f) : ok()); f(); });
export async function open(which, o, first) {
  c = which; await document.fonts.ready; document.querySelector('[data-act=again]').click(); spot = o.node ?? o.ring; await frames(2); document.querySelector('#feed').hidden = true;
  if (o.node != null) { const n = g.G.nodes[o.node], z = g.view.cam.z; g.goto(o.node); if (wide()) g.view.cam.x = n.x + 210 / z; else g.view.cam.y = n.y; } /* on a wide window the place stands left of the middle, so that every card fits beside it */
  await frames(3); F = await factsOf(g, o); today(); await frames(2); show(first); window.__card.ready = true; parent.postMessage({ ready: c.id }, location.origin);
}
export function show(id) { layout = id; at = { tab: 'world', more: false }; draw(); }
addEventListener('resize', () => { if (F) { if (layout === 'today') today(); draw(); } });
// Another world in the same place, for the check that every one of them fits.
async function swap(id) { g.G.nodes[spot].world = id; F = await factsOf(g, { node: spot }); today(); draw(); }
const worlds = () => WORLDS.filter((w) => w.id !== 'cynosure' && !g.G.sys.some((s) => s.rings.some((p) => p?.id === w.id))).map((w) => w.id);
window.__card = { worlds, ready: false, show, turn, swap, get facts() { return F; }, get layout() { return layout; }, measure: () => measure(layout, F, c), el };
