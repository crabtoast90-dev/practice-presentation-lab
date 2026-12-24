// Every number and word of the wandering system (system.html). Planets themselves (globe, clips, sound) come from src/planets, src/space/new-worlds.js and more-worlds.js; here each gets its job.
import { WORLDS as ONE } from '../planets/worlds.js';
import { WORLDS_2 } from '../planets/worlds-2.js';
import { NEW_WORLDS } from '../space/new-worlds.js';
import { MORE_WORLDS } from './more-worlds.js';

export const GAME = {
  turns: 30, start: 18, star: 4,                       // star: Supply your star gives every turn, whatever happens to your planets
  speed: 10, probe: 14, probes: 2, reach: 7, near: 2.5, // how far a system and a probe move in a turn; how close two systems must come to fight; how close to a world counts as there
  laps: [3, 3, 2, 2, 1, 1],                            // laps a turn, innermost ring first. A planet does its job once a lap
  room: [4, 5, 6], marks: [100, 300],                   // planets you can hold, and the Prosperity that opens the fifth and the sixth place
  cost: { common: 20, rare: 46, legendary: 80 },
  slots: 3, build: [0, 20, 40], mend: .25, refund: .5,  // the first building comes with the world; mend: share of the price to put a ruin back; refund: share of building costs you get back when you release a world
  econ: { flat: 2, hull: 16 }, army: { hull: 26 },      // economy: +1 to an income world's number, elsewhere this much Supply a turn. hull: what it takes to knock the building out
  pride: 1,                                            // Prosperity every standing building gives a turn
  relight: 2, truce: 4, fallBack: 14,                  // turns a dark planet stays dark; turns before two systems can fight again; how far the loser is thrown back
  spoils: { win: 10, each: 2 }, ending: 4,             // Supply for winning a fight, and for every building you knocked out in it; how many Supply make one Prosperity when the game ends
};
export const FIGHT = {
  year: 16, years: 2, gap: .42,                     // seconds a full turn of laps takes at normal speed; how many a fight lasts at most; the short queue: no two planets ever act closer together than this
  phase: { 0: [.458, .719, .705, .887, .516, .382], 1: [.217, .939, .362, .411, .773, .6] }, // where on its lap each ring starts (found by scripts/system-tune.mjs), so that crossings hardly ever coincide
};
// Colour by family, everywhere.
export const FAMILY = {
  red: { name: 'Damage', color: '#ff5a43', soft: '#ffb3a5' }, blue: { name: 'Protection', color: '#4fa8ff', soft: '#b5dcff' },
  green: { name: 'Repair', color: '#4fdc7c', soft: '#b9f3ca' }, gold: { name: 'Income', color: '#f5bd3d', soft: '#ffe5a6' },
};
export const JOBS = {
  beam: { family: 'red', name: 'Beam', word: 'Hits the front', up: 4, does: (n) => `hits the front planet for ${n}` },
  grow: { family: 'red', name: 'Forge', word: 'Front, and grows', up: 3, does: (n) => `hits the front planet for ${n}, and 2 more each time it fires in a fight`, growth: 2 },
  cannon: { family: 'red', name: 'Cannon', word: 'Heavy front hit', up: 4, does: (n) => `hits the front planet for ${n}. The further out it flies, the harder it hits`, ring: 3 },
  pulse: { family: 'red', name: 'Pulse', word: 'Hits everyone', up: 1, does: (n) => `hits every enemy planet for ${n}` },
  shield: { family: 'blue', name: 'Shield', word: 'Shields next', up: 5, does: (n) => `shields the next planet outward, stopping ${n}` },
  repair: { family: 'green', name: 'Repair', word: 'Repairs damage', up: 4, does: (n) => `rebuilds ${n} on your most damaged planet` },
  supply: { family: 'gold', name: 'Supply', word: 'Earns Supply', up: 0, does: (n) => `earns ${n} Supply` },
  prosper: { family: 'gold', name: 'Prosperity', word: 'Earns Prosperity', up: 0, does: (n) => `earns ${n} Prosperity` },
};

// What a signal hints at. The Vanth have a taste for one of the first four.
export const SIGNALS = {
  heat: { name: 'Heat', hint: 'Heat is usually a weapon.', family: 'red' }, cold: { name: 'Cold', hint: 'Cold is usually a shield.', family: 'blue' },
  water: { name: 'Water', hint: 'Water usually means repair.', family: 'green' }, light: { name: 'Light', hint: 'Light usually means income.', family: 'gold' },
  shadow: { name: 'Shadow', hint: 'Shadow could be anything.', family: null },
};
// The line under a signal, drawn at random within its kind each game.
export const TEASERS = {
  heat: ['Heat, where there should be none.', 'A glow on the night side. It moves.', 'Hot, and getting hotter.', 'The colour is wrong. We checked twice.', 'We can feel it from here.', 'Something down there is burning.', 'Warm ground. No sun to warm it.'],
  cold: ['The signal fades, then returns.', 'Colder than the dark around it.', 'White from pole to pole.', 'It cracks. We can hear it.', 'It never once looks away.'],
  water: ['A great deal of water.', 'Clouds, and something under them.', 'The tides are far too large.', 'It ripples when we look at it.', 'Something here is growing.'],
  light: ['A pulse. The same pulse, over and over.', 'Every pulse comes back brighter.', 'Brighter by night than by day.', 'It shines, and we do not know why.', 'It can be seen from everywhere.'],
  shadow: ['It is bending the light.', 'Quiet, and hit many times.', 'No surface found. Still looking.', 'One straight edge.', 'It blocks four stars, not one.', 'The probe slowed down by itself.', 'Something is falling there.', 'Our compass points at it.'],
};

// One line per world: signal, job, its number before any building, then its traits [name, line, extra]. The first trait is always the job.
// Extras: s, p = Supply or Prosperity at once; tough = more hull on every building; built = comes with a second building; quick = relights a turn sooner.
// Only rare and legendary worlds have the rest: leap = the shot runs on to the next planet in for this share; self = the shield covers it too; loot = spoils times this; speed = your system and probes move this many times as far; carry = damage left over goes on to the next planet; feed = every other planet's number times this.
const W = {
  cinder: ['heat', 'beam', 8, ['Molten Core', 'Lava wells feed one long burning lance.'], ['Dirty Thunder', 'Lightning runs on from whatever it strikes.', { leap: .5 }]],
  helion: ['heat', 'pulse', 3, ['Touch of the Star', 'The flare reaches out and touches everyone.'], ['Red Horizon', 'Whatever burns here, pays.', { loot: 1.5 }]],
  boreas: ['cold', 'shield', 9, ['Endless Gale', 'A storm wall goes up in front of its neighbour.'], ['Skyfire Poles', 'Its own sky is armour too.', { self: 1 }]],
  thalor: ['water', 'repair', 8, ['Pillars of the Sea', 'Whole oceans, lifted to where they are needed.'], ['The Launching Storm', 'It throws your ships ahead of you.', { speed: 1.4 }]],
  morrow: ['shadow', 'cannon', 6, ['Falling Sky', 'It drops pieces of its moon on them.'], ['Glass Craters', 'One strike is never enough for one world.', { carry: 1 }], ['The Broken Moon', 'Its heart is open, and it feeds all you have.', { feed: 1.25 }]],
  vesper: ['light', 'prosper', 2, ['Lantern Sea', 'The ocean stores daylight and works all night.'], ['Breathing Tide', 'The sea opens to its floor, and gives.', { p: 20 }], ['The Drowned Gate', 'Every place is now next door.', { speed: 2 }]],
  twochain: ['heat', 'grow', 2, ['Volcano Chain', 'Every firing leaves the forges hotter.'], ['Black Glass', 'Nearly unbreakable.', { tough: 4 }]],
  io: ['heat', 'beam', 5, ['Acid Lakes', 'Pressure builds, then finds a way out.'], ['Restless Ground', 'It throws up ore by the hour.', { s: 8 }]],
  twoash: ['heat', 'pulse', 1, ['Ash Veil', 'Its storms are let off the leash all at once.'], ['Lightning Lake', 'Power enough to start at once.', { built: 1 }]],
  tworift: ['heat', 'cannon', 3, ['Open Rift', 'It is coming apart, and it aims the pieces.'], ['Restless Crust', 'Dig straight to the core.', { s: 8 }]],
  sahel: ['heat', 'beam', 5, ['Endless Noon', 'Mirrors of melted sand turn noon into a weapon.'], ['Glass Sands', 'Half the work was done by the sun.', { built: 1 }]],
  maw: ['shadow', 'grow', 2, ['The Great Storm', 'It feeds on every shot it throws.'], ['Bottomless', 'There is a great deal of it to hit.', { tough: 4 }]],
  eyeball: ['cold', 'shield', 6, ['Two Faces', 'The frozen half is quarried for ice walls.'], ['Twilight Belt', 'One narrow ring of perfect weather.', { p: 8 }]],
  rime: ['cold', 'shield', 6, ['Drifting Plates', 'Slabs of ice, lifted into orbit.'], ['Deep Ice', 'Ten miles of it, and no way through.', { tough: 4 }]],
  twolight: ['cold', 'shield', 6, ['Skyfire Canyon', 'Its light hides whoever flies beside it.'], ['Black River', 'Water that never freezes.', { quick: 1 }]],
  cyan: ['cold', 'shield', 6, ['Ring Harvest', 'Ring ice, enough to plate a fleet.'], ['Calm Depths', 'Floating yards that never see a storm.', { built: 1 }]],
  lodestar: ['shadow', 'shield', 6, ['Great Magnet', 'Shots bend away from whoever flies beside it.'], ['Iron Ground', 'The metal lies where it fell.', { s: 8 }]],
  thessaly: ['water', 'repair', 5, ['Deep Topsoil', 'Things grow back here, and it exports the habit.'], ['Mild Seasons', 'People want to live here.', { p: 8 }]],
  twolamp: ['water', 'repair', 5, ['Lamplit Sea', 'The sea mends what is dipped in it.'], ['Deep Swell', 'It has work crews to spare.', { built: 1 }]],
  bracken: ['water', 'repair', 5, ['Wild Growth', 'Cut it down and it is back by morning.'], ['Deep Roots', 'It never stays down for long.', { quick: 1 }]],
  verdane: ['shadow', 'repair', 5, ['Living Clouds', 'Its rain closes cracks in anything.'], ['Heavy Air', 'Most of what is fired at it never lands.', { tough: 4 }]],
  twosplit: ['water', 'supply', 1, ['Parted Sea', 'Twice a day the sea floor lies open to mine.'], ['High Water', 'The tide has already dug for you.', { s: 8 }]],
  jove: ['shadow', 'supply', 1, ['Fuel Seas', 'Scoop it straight from the clouds.'], ['Heavy Shadow', 'You would need a lot of guns.', { tough: 6 }]],
  mare: ['shadow', 'supply', 1, ['Open Veins', 'Old impacts left the metal on the surface.'], ['Quiet Ground', 'Nothing here to slow the builders.', { built: 1 }]],
  titan: ['shadow', 'supply', 1, ['Rain of Fuel', 'Refineries here need no workers.'], ['Closed Sky', 'Nobody can see what to aim at.', { tough: 4 }]],
  tansy: ['light', 'supply', 1, ['Golden Plains', 'Grain to the horizon, three times a year.'], ['Open Country', 'Room for everyone.', { p: 8 }]],
  selene: ['light', 'prosper', 1, ['Mirror Plains', 'Every lens in the Reach is cut here.'], ['Brine Pools', 'Rare salts, there for the taking.', { s: 8 }]],
  saffron: ['light', 'prosper', 1, ['Gilded Rings', 'People cross the stars to see them.'], ['Easy Winds', 'Floating cities go up fast here.', { built: 1 }]],
  nacre: ['light', 'prosper', 1, ['Pearl Sky', 'No one who lands here goes home.'], ['Soft Light', 'It was famous before you came.', { p: 8 }]],
  twogate: ['shadow', 'prosper', 1, ['The Old Gate', 'Someone was here first. Word spreads.'], ['Quiet Shore', 'Whoever built it built it to last.', { tough: 4 }]],
  hearth: [null, 'supply', 1, ['Home', 'Everyone you know was born here.']],
  kor: [null, 'supply', 1, ['Home', 'The Vanth were born here.']],
};
// Footage of the three newest worlds, listed here once it exists: src, the sound under it, and which trait it shows.
export const FILMED = {
  morrow: [{ src: 'morrow-1', snd: 'boreas-1', trait: 0 }, { src: 'morrow-2', snd: 'cinder-1', trait: 1 }, { src: 'morrow-3', snd: 'vesper-3', trait: 2 }],
  helion: [{ src: 'helion-1', snd: 'boreas-1', trait: 1 }, { src: 'helion-2', snd: 'cinder-1', trait: 0 }],
  thalor: [{ src: 'thalor-1', snd: 'vesper-2', trait: 0 }, { src: 'thalor-2', snd: 'cinder-2', trait: 1 }],
};
// A second clip for two common worlds whose first one Brian has seen.
export const SECOND = { twolight: { src: 'light-2', snd: 'boreas-2', trait: 1 }, twogate: { src: 'gate-2', snd: 'vesper-3', trait: 1 } };
const old = Object.fromEntries([...ONE, ...WORLDS_2.map((w) => SECOND[w.id] ? { ...w, clips: [...w.clips, SECOND[w.id]] } : w), ...NEW_WORLDS.map((w) => ({ ...w, clips: FILMED[w.id] ?? [] })), ...MORE_WORLDS].map((w) => [w.id, w.id === 'twoash' ? { ...w, clips: [{ ...w.clips[0], trait: 1 }] } : w]));
export const ALL = Object.entries(W).map(([id, [signal, job, n, ...traits]]) => ({ ...old[id], signal, job, n, family: JOBS[job].family, traits, fx: Object.assign({}, ...traits.map((t) => t[2] ?? {})), cost: GAME.cost[old[id].rarity] }));
export const byId = Object.fromEntries(ALL.map((w) => [w.id, w]));
export const WORLDS = ALL.filter((w) => w.home === undefined);
export const HOMEWORLD = ['hearth', 'kor'];
// Worlds whose footage Brian has already watched: their reveal is short, with a button for the whole one.
export const SEEN_CLIPS = ['cinder', 'boreas', 'vesper', ...WORLDS_2.map((w) => w.id)];
export const RIVAL = { name: 'The Vanth', taste: 1.6, dare: .12, war: 1, love: 1.35 }; // taste: how much more it likes its own kind of signal; dare: how far ahead a test fight must come out before it attacks; war: how much it values worlds that fight; love: how much more it values a world of its own kind

// The map: 120 wide, 64 high. Homes left and right; every place on one half has its twin on the other, so neither side starts better. The middle is the rich region.
export const MAP = { w: 120, h: 64, homes: [[9, 32], [111, 32]], rich: { x: 60, y: 32, rx: 19, ry: 34, name: 'The Shoals', line: 'Rare worlds gather here' } };
const twin = ([x, y]) => [120 - x, 64 - y], half = (list) => list.flatMap((p) => [p, twin(p)]);
export const SPOTS = { rich: half([[51, 27], [58.5, 15], [45, 40], [43, 54.5], [44.5, 3]]), out: half([[24, 45], [12, 57], [25, 19.5], [24.5, 31], [24.5, 6.5], [6.5, 16], [28, 61], [40.5, 15.5], [4, 3.5], [7, 43.5]]) };
