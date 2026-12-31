// The one sound today's end screen has, and under the new versions the game's own quiet music. A browser lets sound out only after the first press on the page; until then this stays silent.
import { SOUND } from './data.js';
export function sounds(quiet) {
  const live = new Set(); let on = !quiet && localStorage.getItem('end-look.sound') !== 'off';
  const S = { get on() { return on; }, play(n, gain = .6, loop = false) { const a = new Audio(`${SOUND}${n}${n === 'sting' ? '-1' : ''}.mp3`); a.volume = gain; a.loop = loop; a.gain = gain; if (loop) live.add(a); if (!on) return a; a.play().catch(() => { if (loop) addEventListener('pointerdown', () => on && a.play().catch(() => {}), { once: true }); }); return a; },
    set(v) { on = v; localStorage.setItem('end-look.sound', v ? 'on' : 'off'); for (const a of live) if (v) a.play().catch(() => {}); else a.pause(); } };
  addEventListener('pagehide', () => { for (const a of live) a.pause(); }); document.addEventListener('visibilitychange', () => { for (const a of live) if (document.hidden) a.pause(); else if (on) a.play().catch(() => {}); }); return S;
}
