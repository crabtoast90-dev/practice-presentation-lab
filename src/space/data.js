// Every number and word of the space 4X prototype (space.html). The planets themselves (globe, teaser, clips, sound) come from src/planets; here each gets what it is worth in the game.
import { WORLDS as ONE } from '../planets/worlds.js';
import { WORLDS_2 } from '../planets/worlds-2.js';
import { NEW_WORLDS } from './new-worlds.js';

export const GAME = {
  turns: 25, speed: 8.2, start: 10, home: { s: 3, p: 1 }, ships: 2, shipCost: 6, shipStep: 6, maxShips: 5,
  cost: { common: 12, rare: 22, legendary: 34 }, costStep: 3, // a world may name its own; every world you already own adds the step to the next one's price
  targets: { 19: 250, 22: 330 }, // alone: the score to beat, by how many worlds are on the map (from BALANCE-space.md)
  rival: { name: 'The Vanth', taste: 1.9, love: 1.8, save: 5, third: 3 }, // taste: how much more it likes its own kind of signal when it sends a ship; love: how much more it values such a world once surveyed; save: longest it saves up for one world, in turns; third: first turn it may build a ship
};

// What a signal hints at. The rival has a taste for one of the first four; the words are what the player is told.
export const SIGNALS = {
  heat: { name: 'Heat', hint: 'Heat usually means Supply.', wants: 'heat' },
  water: { name: 'Water', hint: 'Water usually means a bit of both.', wants: 'water' },
  light: { name: 'Light', hint: 'Light usually means Prosperity.', wants: 'light' },
  shadow: { name: 'Shadow', hint: 'Shadow could be anything.', wants: 'shadow' },
};

// The line under a signal. Drawn at random within its kind each game, so a second game does not give away what the first one found.
export const TEASERS = {
  heat: ['Heat, where the maps say there should be none.', 'A glow on the night side. It moves.', 'Hot, and getting hotter.', 'The colour is wrong. We checked twice.', 'It can be felt from two stars away.', 'Something down there is burning.', 'Warm ground. No sun to warm it.', 'Radio noise. Loud, and very close together.'],
  water: ['Water vapour. A great deal of it.', 'The signal fades every nine minutes, then returns.', 'Clouds, and something under them.', 'The tides are far too large.', 'It ripples when we look at it.', 'Salt in the air, at this distance.'],
  light: ['A pulse. The same pulse, over and over.', 'No sun behind it. Yet it is lit.', 'Every pulse we send comes back brighter.', 'Brighter at night than it is by day.', 'It was not here on the last survey.'],
  shadow: ['Something large is bending the light.', 'Cold, quiet, and hit many times.', 'No surface found. We are still looking.', 'One straight edge. Nature does not make those.', 'It blocks four stars. It should block one.', 'The probe slowed down. We did not tell it to.', 'Nothing. A very exact nothing.'],
};

// fx: s, p = Supply and Prosperity every turn; gs, gp = once, on settling. The rest only rare and legendary worlds have:
// each = Supply from every other world; speed = ships this many times faster; perSurvey = Prosperity for each world surveyed, before or after; gate = ships arrive next turn and worlds cost half;
// hoard = 1 Prosperity a turn for this much Supply held; ships = free ships; double = every other world gives this many times as much Prosperity.
const W = {
  thessaly: ['water', null, ['Deep Topsoil', 'Farms here feed two worlds.', { s: 2 }], ['Mild Seasons', 'People want to live here.', { p: 1 }]],
  sahel: ['heat', null, ['Endless Noon', 'Solar farms that never go dark.', { s: 2 }], ['Glass Sands', 'Traders cross the stars for it.', { p: 1 }]],
  jove: ['shadow', 12, ['Fuel Seas', 'Scoop it straight from the clouds.', { s: 3 }], ['Heavy Shadow', 'It hid four small moons, ready to mine.', { gs: 5 }]],
  mare: ['shadow', 13, ['Open Veins', 'Old impacts left the metal on the surface.', { gs: 6 }], ['Long Silence', 'The best listening post in the Reach.', { p: 2 }]],
  titan: ['shadow', 12, ['Rain of Fuel', 'Refineries here need no workers.', { s: 2 }], ['Closed Sky', 'Cities no one can see into.', { p: 1 }]],
  eyeball: ['water', 13, ['Twilight Belt', 'One narrow ring of perfect weather.', { p: 2 }], ['Two Faces', 'Hot harvests and cold harvests at once.', { s: 1 }]],
  selene: ['light', 14, ['Mirror Plains', 'Every lens in the Reach is cut here.', { p: 3 }], ['Brine Pools', 'Rare salts, there for the taking.', { gs: 3 }]],
  io: ['heat', 9, ['Acid Lakes', 'Refineries here work at double speed.', { s: 2 }], ['Restless Ground', 'It throws up ore by the hour.', { gs: 5 }]],
  cyan: ['shadow', 12, ['Ring Harvest', 'Ice enough for a whole fleet.', { s: 2 }], ['Calm Depths', 'Floating cities that never see a storm.', { p: 1 }]],
  twochain: ['heat', 15, ['Volcano Chain', 'Forges here never need fuel.', { s: 3 }], ['Black Glass', 'Beautiful, and nearly unbreakable.', { p: 1 }]],
  twosplit: ['water', 14, ['Parted Sea', 'Twice a day the sea floor lies open.', { gs: 7 }], ['High Water', 'People come to watch it close.', { p: 2 }]],
  twolight: ['light', 13, ['Skyfire Canyon', 'No one who sees it goes home.', { p: 2 }], ['Black River', 'Water that never freezes.', { s: 1 }]],
  twoash: ['heat', 12, ['Lightning Lake', 'Power for the whole system.', { s: 3 }], ['Ash Veil', 'Rich ash, ankle deep.', { gs: 5 }]],
  twolamp: ['light', 15, ['Lamplit Sea', 'Cities here work through the night.', { p: 3 }], ['Deep Swell', 'Tides that turn a thousand mills.', { s: 1 }]],
  twogate: ['shadow', 13, ['The Old Gate', 'Someone was here first. Word spreads fast.', { gp: 12 }], ['Quiet Shore', 'Settlers here never leave.', { p: 1 }]],
  tworift: ['heat', 11, ['Open Rift', 'Dig straight to the core.', { gs: 8 }], ['Restless Crust', 'Costly to hold, but it pays.', { s: 2 }]],
  cinder: ['heat', null, ['Molten Core', 'Forges here produce double.', { s: 3 }], ['Dirty Thunder', 'Ash storms charge the sky, enough for everyone.', { each: 1, p: 2 }]],
  boreas: ['water', null, ['Endless Gale', 'Ships launched into it never slow down.', { speed: 2, p: 3 }], ['Skyfire Poles', 'The light that calls explorers home with stories.', { perSurvey: 3 }]],
  vesper: ['light', null, ['Lantern Sea', 'The ocean stores daylight and works all night.', { s: 3, p: 4 }], ['Breathing Tide', 'The sea opens to its floor, and gives.', { gp: 15 }], ['The Drowned Gate', 'Every world is now next door.', { gate: 1 }]],
};
const old = Object.fromEntries([...ONE, ...WORLDS_2].map((w) => [w.id, w]));
const make = (w, [signal, cost, ...traits]) => ({ ...w, signal, cost: cost ?? GAME.cost[w.rarity], traits, fx: traits.reduce((a, [, , f]) => { for (const k in f) a[k] = (a[k] ?? 0) + f[k]; return a; }, {}) });
// A new world joins the map once its footage exists (its `ready` flag in new-worlds.js); ?new shows them before that.
const wantNew = typeof location !== 'undefined' ? new URLSearchParams(location.search).has('new') : process.argv.includes('--new');
export const WORLDS = [...Object.entries(W).map(([id, d]) => make(old[id], d)), ...NEW_WORLDS.filter((w) => w.ready || wantNew).map((w) => make(w, w.game))];
GAME.target = GAME.targets[WORLDS.length] ?? 250;
export const byId = Object.fromEntries(WORLDS.map((w) => [w.id, w]));

// The map, 100 wide and 56 high. Your home is on the left, the rival's on the right; each half is the other turned round, so neither side has the better start.
export const HOMES = [[7, 28], [93, 28]];
const turned = (a) => a.flatMap(([x, y]) => [[x, y], [100 - x, 56 - y]]);
export const SPOTS = {
  19: [...turned([[9, 9], [6.5, 47], [20.5, 36.5], [22.5, 16], [23.5, 52], [36, 28], [36, 6], [37, 44], [49.5, 12.5]]), [50, 28]],
  22: turned([[9, 9], [6.5, 47], [20.5, 36.5], [22.5, 17], [23, 52], [34, 35.5], [36.5, 4], [37.5, 20], [36.5, 51.5], [50, 4.5], [48.5, 36]]),
};
