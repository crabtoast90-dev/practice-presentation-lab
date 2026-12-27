// Small things every screen of the spy page uses.
import { audio } from './audio.js';
export const $ = (s, el = document) => el.querySelector(s);
export function h(tag, props = {}, ...kids) { const [t, ...cls] = tag.split('.'), e = document.createElement(t || 'div'); if (cls.length) e.className = cls.join(' '); for (const [k, v] of Object.entries(props ?? {})) { if (v === null || v === undefined || v === false) continue; if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'html') e.innerHTML = v; else if (k in e && k !== 'style' && k !== 'width' && k !== 'height') e[k] = v; else e.setAttribute(k, v === true ? '' : v); } e.append(...kids.flat(9).filter((x) => x !== null && x !== undefined && x !== false)); return e; }
export const pic = (n) => `spy/${n}.webp`;
const got = {}; export const load = (n) => (got[n] ??= new Promise((ok) => { const i = new Image(); i.onload = () => i.decode().catch(() => {}).then(() => ok(i)); i.onerror = () => ok(null); i.src = pic(n); }));
// where the face is, so that a narrow screen crops to it
const AT = { 'marg-desk': 78, 'marg-keys': 92, 'marg-low': 72, 'marg-burned': 88, verrek: 78, lena: 88, 'lena-pleased': 88, 'lena-afraid': 88, 'lena-tempted': 88, 'lena-suspicious': 88, 'lena-leaving': 88, 'm-hotel-corridor': 49, 'm-waiting-forward': 47, 'm-armchair': 24, 'm-aiming-close': 68, 'm-rooftop-aim': 33, 'm-corridor-walk': 49, 'm-car-park': 64 };
let shown = null; export async function back(n, { at = '50% 50%', dim = 0, still = false } = {}) { if (AT[n]) at = `${AT[n]}% 20%`; // the picture behind everything; the next one fades over it
  const bg = $('#bg'), key = n + at; bg.style.setProperty('--dim', dim); if (shown === key) return; shown = key; if (!n) { bg.replaceChildren(); return; } await load(n); if (shown !== key) return; const i = h('img', { src: pic(n), alt: '', className: still ? 'still' : '', style: `object-position:${at}` }); i.dataset.name = n; bg.append(i); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); i.classList.add('on'); setTimeout(() => { while (bg.firstChild && bg.firstChild !== i && bg.contains(i)) bg.firstChild.remove(); }, 900); }
// once a choice is made the old screen is dead until the next one stands
export function leave(x) { document.body.dataset.busy = '1'; const s = $('.screen'); if (s) s.inert = true; return x; }
export function show(screen, ...kids) { delete document.body.dataset.busy; document.body.dataset.screen = screen; const s = $('#stage'); s.replaceChildren(h(`div.screen.${screen}`, {}, ...kids)); s.scrollTop = 0; window.scrollTo(0, 0); return s.firstChild; }
export function button(label, on, { cls = '', note = null, id = null, disabled = false, sound = 'tick' } = {}) { return h(`button.b${cls ? '.' + cls : ''}`, { type: 'button', id, disabled, onclick: (e) => { audio.play(sound); on(e); } }, h('span', {}, label), note && h('small', {}, note)); }
export const press = (label, o) => { let b; const p = new Promise((ok) => { b = button(label, ok, o); }); return [b, p]; };
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// A clock that stands still while the page is hidden. fn(seconds, step, stop)
export function run(fn) { let last = performance.now(), t = 0, on = true; const stop = () => { on = false; }; const f = (now) => { if (!on) return; const dt = document.hidden ? 0 : Math.max(0, Math.min(.25, (now - last) / 1000)); last = now; t += dt; fn(t, dt, stop); if (on) requestAnimationFrame(f); }; requestAnimationFrame(f); return { stop, since: () => (performance.now() - last) / 1000 }; }
export const tell = (s) => { $('#say').textContent = s; };
// A canvas that is always sharp. draw(ctx, width, height)
export function canvas(cls) { const c = h(`canvas.${cls}`), x = c.getContext('2d'); c.fit = () => { const r = Math.min(2, devicePixelRatio || 1), w = c.clientWidth, hh = c.clientHeight; if (c.width !== Math.round(w * r) || c.height !== Math.round(hh * r)) { c.width = Math.round(w * r); c.height = Math.round(hh * r); } x.setTransform(r, 0, 0, r, 0, 0); x.clearRect(0, 0, w, hh); return [x, w, hh]; }; return c; }
