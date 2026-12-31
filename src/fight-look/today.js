// The fight exactly as the game draws it today: this is the game's own page (src/galaxy4/main.js, untouched), given the two systems of the file and told to let them fight.
import './rules-then.js';
import FILE from '../../hero/galaxy4/fight-look/fight.json';
const g = window.__galaxy, T = window.__today = { ready: false, over: null }, KEYS = ['tech', 'hub', 'call', 'won', 'rings'];
const settle = () => { for (let i = 0; i < 12; i++) { const b = document.querySelector('#ask:not([hidden]) .acts button, #ask:not([hidden]) button'); if (!b) break; b.click(); } };
T.play = () => {
  const { G } = g, me = G.sys[0], foe = G.sys[FILE.rival.side]; T.over = null; settle(); for (const [s, o] of [[me, FILE.you], [foe, FILE.rival]]) { for (const k of KEYS) s[k] = structuredClone(o[k]); s.year = o.year; s.burnt = null; s.thick = 1; s.dirty = true; } me.offer = null; G.t = FILE.year; T.n = G.stats.fights.length; g.fight(FILE.rival.side); document.body.classList.add('set');
};
T.wake = () => { g.sound.wake(); g.fx.wake(); };
const look = () => { const { G } = g, f = G.stats.fights; if (T.n != null && !T.over && f.length > T.n) { const x = f[T.n]; T.over = { win: x.win === 0 ? 0 : 1, t: +x.len.toFixed(2), left: x.left, dark: [0, 0] }; T.done?.(T.over); } requestAnimationFrame(look); };
Promise.all([...FILE.you.rings, ...FILE.rival.rings].map((p) => g.view.load(p.id))).then(() => { T.ready = true; look(); });
