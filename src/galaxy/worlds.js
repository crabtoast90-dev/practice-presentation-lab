// Every world of the open galaxy: its kinds, what it does, and its traits. Globes, clips and sounds come from the older pages and from hybrids.js.
import { WORLDS as ONE } from '../planets/worlds.js';
import { WORLDS_2 } from '../planets/worlds-2.js';
import { NEW_WORLDS } from '../space/new-worlds.js';
import { MORE_WORLDS } from '../system/more-worlds.js';
import { HYBRIDS } from './hybrids.js';
import { HULL, PRICE } from './data.js';
// id: [kinds, power, Supply an act, Prosperity an act, then traits: name, line, what it changes]
// What a trait can change: hull (walls, share), quick (acts, share), gift and gp (Supply and Prosperity at once), built (comes with a building), front (more while outermost), inner (more while innermost), lend (neighbours get this much more), shelter (neighbours' walls), all (hits every enemy planet), war (more in a fight), calm (earns more outside a fight), pay (Supply for each enemy planet put out), near [kind, share], burn, armour, grow, speed (travel), probe (probes).
// Rule breakers, one to a legendary world: nofade, gate, deep, steam, glint, shared, prism.
const W = {
  // Heat
  cinder: ['heat', 9, 1, 1, ['Molten Core', 'Lava runs straight up from the middle of it.', { burn: .5 }], ['Dirty Thunder', 'Its ash storms strike everything in reach.', { all: 1 }]],
  helion: ['heat', 9, 2, 1, ['Touch of the Star', 'The flare reaches out and touches the ground.', { front: .5 }], ['Red Horizon', 'Whatever burns here, pays.', { pay: 6 }]],
  twochain: ['heat', 6, 1, 1, ['Volcano Chain', 'One wakes the next.', { near: ['heat', .4] }], ['Black Glass', 'Nearly unbreakable.', { hull: .4 }]],
  io: ['heat', 6, 2, 0, ['Acid Lakes', 'Pressure builds, then finds a way out.', { burn: .4 }], ['Restless Ground', 'It throws up ore by the hour.', { gift: 8 }]],
  twoash: ['heat', 5, 1, 1, ['Ash Veil', 'Its storms are let off the leash all at once.', { all: 1 }], ['Lightning Lake', 'Power enough to start at once.', { built: 'accelerator' }]],
  tworift: ['heat', 8, 1, 1, ['Open Rift', 'It is coming apart, and it aims the pieces.', { war: .5 }], ['Restless Crust', 'Dig straight to the core.', { gift: 8 }]],
  sahel: ['heat', 4, 2, 1, ['Endless Noon', 'Mirrors of melted sand, and no night at all.', { quick: .25 }], ['Glass Sands', 'Half the work was done by the sun.', { built: 'foundry' }]],
  // Cold
  boreas: ['cold', 10, 1, 2, ['Endless Gale', 'A storm wall as high as the sky.', { armour: .5 }], ['Skyfire Poles', 'Its light covers whoever flies beside it.', { shelter: .4 }]],
  eyeball: ['cold', 7, 1, 2, ['Two Faces', 'The frozen half is quarried for ice walls.', { armour: .3 }], ['Twilight Belt', 'One narrow ring of perfect weather.', { gp: 10 }]],
  rime: ['cold', 9, 1, 1, ['Drifting Plates', 'Slabs of ice, lifted into orbit.', { front: .5 }], ['Deep Ice', 'Ten miles of it, and no way through.', { hull: .5 }]],
  twolight: ['cold', 7, 2, 1, ['Skyfire Canyon', 'Its light hides whoever flies beside it.', { shelter: .5 }], ['Black River', 'Water that never freezes.', { near: ['water', .4] }]],
  cyan: ['cold', 7, 2, 1, ['Ring Harvest', 'Ring ice, enough to plate a fleet.', { gift: 8 }], ['Calm Depths', 'Floating yards that never see a storm.', { built: 'foundry' }]],
  // Water
  thalor: ['water', 9, 2, 1, ['Pillars of the Sea', 'Whole oceans, lifted to where they are needed.', { grow: .5 }], ['The Launching Storm', 'It throws your star ahead of itself.', { speed: 1.3 }]],
  thessaly: ['water', 6, 2, 1, ['Deep Topsoil', 'Things grow back here, and it exports the habit.', { grow: .3 }], ['Mild Seasons', 'People want to live here.', { gp: 10 }]],
  twolamp: ['water', 6, 1, 2, ['Lamplit Sea', 'The sea mends what is dipped in it.', { near: ['light', .4] }], ['Deep Swell', 'It has work crews to spare.', { built: 'accelerator' }]],
  bracken: ['water', 8, 1, 1, ['Wild Growth', 'Cut it down and it is back by morning.', { grow: .5 }], ['Deep Roots', 'It never stays down for long.', { hull: .3 }]],
  twosplit: ['water', 6, 3, 0, ['Parted Sea', 'Twice a day the sea floor lies open to mine.', { calm: .3 }], ['High Water', 'The tide has already dug for you.', { gift: 10 }]],
  // Light
  vesper: ['light', 11, 2, 3, ['Lantern Sea', 'The ocean stores daylight and works all night.', { lend: .25 }], ['Breathing Tide', 'The sea opens to its floor, and gives.', { gp: 30 }], ['The Drowned Gate', 'Every place is now next door.', { gate: 1 }]],
  selene: ['light', 6, 1, 1, ['Mirror Plains', 'Every lens in the Reach is cut here.', { lend: .2 }], ['Brine Pools', 'Rare salts, there for the taking.', { gift: 8 }]],
  saffron: ['light', 4, 0, 2, ['Gilded Rings', 'People cross the stars to see them.', { calm: .3 }], ['Easy Winds', 'Floating cities go up fast here.', { built: 'vault' }]],
  nacre: ['light', 6, 1, 1, ['Pearl Sky', 'No one who lands here goes home.', { gp: 10 }], ['Soft Light', 'It carries further than it should.', { quick: .2 }]],
  tansy: ['light', 5, 2, 0, ['Golden Plains', 'Grain to the horizon, three times a year.', { calm: .3 }], ['Open Country', 'Room for everyone.', { near: ['water', .4] }]],
  // Shadow
  morrow: ['shadow', 14, 2, 3, ['Falling Sky', 'It drops pieces of its moon on them.', { all: 1 }], ['Glass Craters', 'Each strike leaves a lake of light.', { pay: 8 }], ['The Broken Moon', 'Its heart is open, and it feeds all you have.', { deep: 1 }]],
  maw: ['shadow', 9, 1, 1, ['The Great Storm', 'It has been going for a thousand years.', { war: .4 }], ['Bottomless', 'There is a great deal of it to hit.', { hull: .4 }]],
  lodestar: ['shadow', 7, 1, 1, ['Great Magnet', 'Shots bend away from whoever flies beside it.', { shelter: .5 }], ['Iron Ground', 'The metal lies where it fell.', { gift: 8 }]],
  verdane: ['shadow', 6, 1, 1, ['Living Clouds', 'Something in there answers back.', { near: ['water', .4] }], ['Heavy Air', 'Most of what is fired at it never lands.', { hull: .4 }]],
  jove: ['shadow', 7, 2, 0, ['Fuel Seas', 'Scoop it straight from the clouds.', { calm: .3 }], ['Heavy Shadow', 'You would need a lot of guns.', { hull: .6 }]],
  mare: ['shadow', 7, 1, 1, ['Open Veins', 'Old impacts left the metal on the surface.', { gift: 8 }], ['Quiet Ground', 'Nothing here to slow the builders.', { built: 'relay' }]],
  titan: ['shadow', 7, 1, 1, ['Rain of Fuel', 'Refineries here need no workers.', { quick: .2 }], ['Closed Sky', 'It shows them nothing, until it is outside.', { front: .5 }]],
  twogate: ['shadow', 6, 0, 2, ['The Old Gate', 'Someone was here first. Word spreads.', { near: ['light', .4] }], ['Quiet Shore', 'Whoever built it built it to last.', { hull: .4 }]],
  // Two kinds at once
  ondine: ['heat water', 14, 2, 3, ['Shore of Fire', 'Lava walks into the sea and the sea stands up.', { burn: .4 }], ['Pillars of the Sea', 'Whole oceans, lifted within reach.', { grow: .5 }], ['The Opened Sea', 'Under the water, everything is still being made.', { steam: 1 }]],
  kharon: ['heat shadow', 15, 2, 3, ['Falling Sky', 'It has more moons than it can hold.', { all: 1 }], ['Ash Column', 'The smoke never clears. Neither does the fire.', { burn: .4 }], ['Leash of the Star', 'Its fire does not go out.', { nofade: 1 }]],
  isolde: ['cold light', 13, 1, 4, ['Endless Gale', 'A wall of weather, lit from behind.', { armour: .5 }], ['Lantern Sea', 'Half of it never freezes, and never goes dark.', { lend: .25 }], ['Skyfire Canyon', 'People cross the stars to stand under it.', { glint: 1 }]],
  nereid: ['water shadow', 14, 2, 3, ['Drowned Streets', 'Someone built a city here, and then a sea.', { gp: 25 }], ['The Launching Storm', 'It throws the sea into the sky.', { grow: .4 }], ['The Answering Gate', 'What happens to one happens to all.', { shared: 1 }]],
  cynosure: ['heat cold water light shadow', 18, 3, 6, ['Skyfire Canyon', 'Ice, and a river that never froze.', { shelter: .5 }], ['Rivers of Fire', 'On the far side of the same mountains.', { burn: .5 }], ['The Launching Storm', 'Seas thrown high enough to snow back down.', { grow: .5 }], ['The First Gate', 'Everything started here, and still remembers it.', { prism: 1 }]],
  cairn: ['heat cold', 9, 1, 1, ['Black River', 'It runs under the ice all winter.', { hull: .3 }], ['Volcano Chain', 'The ice has never reached the peaks.', { war: .5 }]],
  solenne: ['heat light', 8, 1, 2, ['Red Horizon', 'The star fills half the sky.', { near: ['heat', .5] }], ['Lamplit Sea', 'By night the water gives the daylight back.', { quick: .2 }]],
  skerry: ['cold water', 9, 2, 1, ['Skyfire Canyon', 'Walls of ice a mile high.', { armour: .4 }], ['Parted Sea', 'The other half falls off the edge of itself.', { calm: .4 }]],
  pellucid: ['water light', 8, 1, 2, ['Pillars of the Sea', 'It rains upward here.', { grow: .4 }], ['Lamplit Sea', 'Everything that grows here glows.', { lend: .2 }]],
  tenebra: ['shadow cold', 10, 2, 1, ['Endless Gale', 'You hear it long before you see it.', { front: .5 }], ['The Cracked Moon', 'It has already survived the worst.', { hull: .5 }]],
  solfa: ['heat water', 5, 1, 1, ['Hot Springs', 'The rift warms half the farms.', { near: ['water', .4] }], ['Soft Ground', 'It gives up what it has.', { gift: 6 }]],
  ashlar: ['heat shadow', 6, 1, 0, ['Glass Crater', 'The fire came from above, and stayed.', { burn: .4 }], ['Old Scars', 'It has been hit before.', { hull: .3 }]],
  hollin: ['water shadow', 5, 2, 0, ['The Green Line', 'It moves a mile every year.', { grow: .3 }], ['Quarried Half', 'Nobody minds if you dig there.', { gift: 6 }]],
  vitrine: ['light cold', 6, 0, 2, ['Clear Ice', 'It carries light the way wire carries power.', { near: ['light', .4] }], ['Cut Glass', 'Every window in the Reach comes from here.', { gp: 8 }]],
  amberley: ['heat light', 5, 2, 0, ['Long Summer', 'The dunes store it, the fields spend it.', { calm: .3 }], ['Open Country', 'Room for everyone.', { gp: 8 }]],
  dewlight: ['water light', 4, 1, 1, ['Mist Gardens', 'Nobody planted them.', { grow: .3 }], ['Soft Morning', 'It lasts most of the day.', { lend: .15 }]],
  hearth: ['', 5, 2, 0, ['Home', 'Everyone you know was born here.', {}]],
};
const SEEN = { twolight: { src: 'light-2', snd: 'boreas-2', trait: 1 }, twogate: { src: 'gate-2', snd: 'vesper-3', trait: 1 } };
const FILM = { morrow: [['morrow-1', 'boreas-1', 0], ['morrow-2', 'cinder-1', 1], ['morrow-3', 'vesper-3', 2]], helion: [['helion-1', 'boreas-1', 1], ['helion-2', 'cinder-1', 0]], thalor: [['thalor-1', 'vesper-2', 0], ['thalor-2', 'cinder-2', 1]] };
const old = Object.fromEntries([...ONE, ...WORLDS_2, ...NEW_WORLDS, ...MORE_WORLDS, ...HYBRIDS].map((w) => [w.id, w])), clips = (w) => FILM[w.id]?.map(([src, snd, trait]) => ({ src, snd, trait })) ?? (w.id === 'twoash' ? [{ ...w.clips[0], trait: 1 }] : SEEN[w.id] ? [...w.clips, SEEN[w.id]] : w.clips ?? []);
export const ALL = Object.entries(W).map(([id, [k, power, s, p, ...traits]]) => { const w = old[id], kinds = k.split(' ').filter(Boolean), rarity = w.rarity; return { ...w, clips: clips(w), kinds, power, s, p, traits, fx: Object.assign({}, ...traits.map((t) => t[2] ?? {})), hull: w.home === undefined ? HULL[rarity] : HULL.home, cost: PRICE[rarity] }; });
export const byId = Object.fromEntries(ALL.map((w) => [w.id, w]));
export const WORLDS = ALL.filter((w) => w.id !== 'hearth'), HEART = 'cynosure';
export const RAIDERS = [];
