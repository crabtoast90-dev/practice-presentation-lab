// Small things every screen of the Registry page uses. Grown from src/spy/ui.js; that page stays as it is.
import { audio } from './audio.js'; import * as N from './night.js'; import { PRESS } from './data.js';
export const $ = (s, el = document) => el.querySelector(s);
export function h(tag, props = {}, ...kids) { const [t, ...cls] = tag.split('.'), e = document.createElement(t || 'div'); if (cls.length) e.className = cls.join(' '); for (const [k, v] of Object.entries(props ?? {})) { if (v === null || v === undefined || v === false) continue; if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'html') e.innerHTML = v; else if (k.startsWith('data-')) e.setAttribute(k, v); else if (k in e && k !== 'style' && k !== 'width' && k !== 'height') e[k] = v; else e.setAttribute(k, v === true ? '' : v); } e.append(...kids.flat(9).filter((x) => x !== null && x !== undefined && x !== false)); return e; }
export const pic = (n) => `registry-night/${n}.webp`;
const got = {}; export const load = (n) => (got[n] ??= new Promise((ok) => { const i = new Image(); i.onload = () => i.decode().catch(() => {}).then(() => ok(i)); i.onerror = () => ok(null); i.src = pic(n); }));
// where the face is, in hundredths of the picture's width and height, so that a narrow screen crops to it
export const AT = { 'sayo-corridor': [42, 10], 'sayo-lunge': [83, 14], 'sayo-cut': [59, 14], 'sayo-rain': [53, 14], 'sayo-beam': [57, 14], 'mikage-walk': [49, 14], 'mikage-aim': [68, 20], 'mikage-roof': [31, 16], 'mikage-park': [64, 18], 'mikage-chair': [24, 16], 'akane-draw': [49, 12], 'akane-blade': [50, 14], 'akane-side': [51, 12], 'akane-kneel': [49, 14] };
let shown = null;
export async function back(n, { at = null, dim = 0, still = false, zoom = null, cut = false } = {}) { // the picture behind everything; the next one fades over it
  const bg = $('#bg'), p = at ?? (AT[n] ? `${AT[n][0]}% ${AT[n][1]}%` : '50% 40%'), key = n + p; bg.style.setProperty('--dim', dim); if (shown === key) return; shown = key; if (!n) { bg.replaceChildren(); return; } await load(n); if (shown !== key) return;
  const i = h('img', { src: pic(n), alt: '', className: `${still ? 'still' : ''}${cut ? ' cut' : ''}`, style: `object-position:${p}${zoom ? `;scale:${zoom};transform-origin:${p}` : ''}` }); i.dataset.name = n; bg.append(i); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); i.classList.add('on'); setTimeout(() => { while (bg.firstChild && bg.firstChild !== i && bg.contains(i)) bg.firstChild.remove(); }, cut ? 60 : 900);
}
export function show(screen, ...kids) { document.body.dataset.screen = screen; const s = $('#stage'); s.replaceChildren(h(`div.screen.${screen}`, {}, ...kids)); s.scrollTop = 0; window.scrollTo(0, 0); return s.firstChild; }
export function button(label, on, { cls = '', note = null, id = null, disabled = false, sound = 'tick' } = {}) { return h(`button.b${cls ? '.' + cls : ''}`, { type: 'button', id, disabled, onclick: (e) => { audio.play(sound); on(e); } }, h('span', {}, label), note && h('small', {}, note)); }
export const press = (label, o) => { let b; const p = new Promise((ok) => { b = button(label, ok, o); }); return [b, p]; };
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// ?hand: the games' clocks move only as far as __registry.hand.at says, for somebody who plays from single pictures.
// A clock that stands still while the page is hidden. fn(seconds, step, stop)
export function run(fn) { const from = window.__registry?.hand?.at ?? 0; let last = performance.now(), t = 0, on = true; const stop = () => { on = false; }; const f = (now) => { if (!on) return; const hand = window.__registry?.hand; let dt = document.hidden ? 0 : Math.max(0, Math.min(.1, (now - last) / 1000)); if (hand) dt = Math.max(0, Math.min(.034, hand.at - from - t)); last = now; t += dt; fn(t, dt, stop); if (on) requestAnimationFrame(f); }; requestAnimationFrame(f); return { stop, since: () => (window.__registry?.hand ? 0 : (performance.now() - last) / 1000) }; }
export const tell = (s) => { $('#say').textContent = s; };
// A canvas that is always sharp. fit() returns [context, width, height]
export function canvas(cls, most = 2) { const c = h(`canvas.${cls}`), x = c.getContext('2d'); c.fit = () => { const r = Math.min(most, devicePixelRatio || 1), w = c.clientWidth, hh = c.clientHeight; if (c.width !== Math.round(w * r) || c.height !== Math.round(hh * r)) { c.width = Math.round(w * r); c.height = Math.round(hh * r); } x.setTransform(r, 0, 0, r, 0, 0); x.clearRect(0, 0, w, hh); return [x, w, hh]; }; return c; }
export const easeOut = (t) => 1 - (1 - Math.min(1, Math.max(0, t))) ** 3; export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)); export const lerp = (a, b, t) => a + (b - a) * t;
// The one press: a ring closes on a mark. Resolves with { p, grade }. fade: from here on the ring cannot be seen. aim(canvas) gives the mark.
export function ring(root, { w, speed = 1, steady = false, fade = null }, { aim = null, hint = '', color = '#fff', hold = .55 + Math.random() * .4, size = .125 } = {}) {
  const c = canvas('ring'), tip = hint ? h('p.hint', {}, hint) : null, o = { steady, speed }; root.append(c, ...(tip ? [tip] : [])); audio.play('heart', .7);
  return new Promise((ok) => {
    let over = false, at = 0; const now = () => N.ringAt(Math.max(0, at + loop.since() - hold), o);
    const end = (p) => { if (over) return; over = true; loop.stop(); draw(p, true); removeEventListener('pointerdown', tap, true); removeEventListener('keydown', key, true); const g = N.grade(p, w); if (tip) tip.style.opacity = 0; setTimeout(() => { c.remove(); tip?.remove(); ok({ p, grade: g }); }, 230); };
    function draw(p, still) {
      const [x, W, H] = c.fit(), [cx, cy] = aim ? aim(c) : [W / 2, H * .46], Q = Math.min(W, H) * (W < H ? size * 1.35 : size), G = 2.5, r = Math.max(2, Q * (1 + (1 - p) * G)); if (tip) { tip.style.top = `${cy + Q * 1.35 + 60 > H ? cy - Q * 1.35 - 44 : cy + Q * 1.35}px`; tip.style.left = `${clamp(cx, 130, W - 130)}px`; } const g = N.grade(p, w), col = still ? (g === 'clean' ? '#bff5cf' : g === 'close' ? '#ffd9a0' : '#ff7a66') : p > PRESS.slowFrom ? '#ffe2b0' : color;
      const v = x.createRadialGradient(cx, cy, Q * .9, cx, cy, Q * 4.6); v.addColorStop(0, 'rgba(6,8,12,0)'); v.addColorStop(1, 'rgba(6,8,12,.46)'); x.fillStyle = v; x.fillRect(0, 0, W, H);
      const band = (a, k) => { x.strokeStyle = k; x.lineWidth = Math.max(2, 2 * a * Q * G); x.beginPath(); x.arc(cx, cy, Q, 0, 7); x.stroke(); }; band(w * PRESS.close, 'rgba(236,240,240,.16)'); band(w, 'rgba(236,240,240,.6)');
      x.fillStyle = 'rgba(236,240,240,.9)'; x.beginPath(); x.arc(cx, cy, 2.2, 0, 7); x.fill();
      if (fade === null || p < fade || still) { x.globalAlpha = fade !== null && !still ? clamp((fade - p) / .14) : 1; x.strokeStyle = col; x.lineWidth = still ? 5 : 3.5; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke(); x.lineWidth = 1.5; for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 2 + .78; x.beginPath(); x.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); x.lineTo(cx + Math.cos(a) * (r + 13), cy + Math.sin(a) * (r + 13)); x.stroke(); } x.globalAlpha = 1; }
    }
    const tap = (e) => { if (e.target.closest?.('#top button')) return; e.preventDefault(); e.stopPropagation(); if (at + loop.since() < hold * .7) return; end(now()); }, key = (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) tap(e); } };
    const loop = run((t) => { at = t; const p = now(); draw(p); if (p >= PRESS.end) end(p); }); c.left = () => hold + N.secondsTo(1, o) - at - loop.since(); setTimeout(() => { addEventListener('pointerdown', tap, true); addEventListener('keydown', key, true); }, 50);
  });
}
export const NC = { sight: '#7fd0f2', guile: '#b79bf4', force: '#ff8656' };
// the three natures as small drawn marks: an eye, a slipping crescent, a breaking wedge
const MARK = { sight: '<path d="M2 12Q12 3 22 12Q12 21 2 12Z"/><circle cx="12" cy="12" r="3.2" fill="currentColor"/>', guile: '<path d="M15 3A9.5 9.5 0 1 0 15 21A12 12 0 0 1 15 3Z"/><path d="M19 7A8 8 0 0 1 19 17" />', force: '<path d="M12 2L21 20L12 15.5L3 20Z"/><path d="M12 15.5V22"/>' };
export const mark = (n) => h(`i.mark.${n}`, { html: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${MARK[n]}</svg>` });
