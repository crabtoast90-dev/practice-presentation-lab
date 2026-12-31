// One version of the end screen with one ending, alone on its page: ?v=today|system|worlds|race&e=won|last|close|kelly|hard. The outer page (main.js) holds it in a frame; the check opens it by itself.
import CASES from './cases.json';
import { sounds } from './sound.js';
const q = new URLSearchParams(location.search), v = q.get('v') ?? 'system', e = q.get('e') ?? 'won', F = CASES[e], t0 = performance.now();
const E = window.__end = { v, e, F, ready: false, first: null, at: {}, sound: sounds(q.has('quiet')), debug: q.has('debug'), test: q.has('test'), q: q.get('q') };
document.body.dataset.v = v; document.documentElement.classList.add(innerHeight > innerWidth ? 'tall' : 'wide');
const make = { today: () => import('./today.js'), system: () => import('./system.js'), worlds: () => import('./worlds.js'), race: () => import('./race.js') }[v];
const M = await make(); await M.open(F, E);
// Counted from the moment the page has its data: what stands on the screen in the next picture can be read.
await new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(ok))); E.first = performance.now() - t0;
document.addEventListener('click', (ev) => { const a = ev.target.closest('[data-act]')?.dataset.act; if (!a) return; if (a === 'start') say('In the game, this opens a new galaxy.'); if (a === 'log') say('In the game, this saves one file with every decision of this game. Nothing is sent by itself.'); });
let box; function say(t) { box ??= document.body.appendChild(Object.assign(document.createElement('p'), { id: 'say', role: 'status' })); box.textContent = t; box.classList.add('on'); clearTimeout(say.t); say.t = setTimeout(() => box.classList.remove('on'), 3200); E.said = t; }
addEventListener('resize', () => { const tall = innerHeight > innerWidth; if (tall !== document.documentElement.classList.contains('tall')) location.reload(); });
E.sound.play('sting', .6); E.ready = true; parent !== window && parent.postMessage({ end: 'ready', v, e }, location.origin);
