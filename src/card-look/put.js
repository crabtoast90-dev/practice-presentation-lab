// Runs before the game inside card-look-game.html: puts the chosen moment where the game looks for a kept one (only in this page's own memory), opens the game on it, and then lays the card of the test over the game's own.
import { CASES } from './data.js';
const q = new URLSearchParams(location.search), c = CASES.find((x) => x.id === q.get('case')) ?? CASES[0];
const o = await (await fetch(`./card-look/${c.id}.json`)).json(); localStorage.setItem('galaxy4.game.1', JSON.stringify(o.game)); localStorage.setItem('planets.sound', 'off'); localStorage.setItem('orbit.sound', 'off');
await import('../galaxy4/main.js'); const { open } = await import('./card.js'); await open(c, o, q.get('layout') ?? 'today');
