// Every world of the second open galaxy. Globes, clips and sounds come from the older pages. Here: its climate and its traits.
// A trait: [name, its story, { type: 'eco', earn: { energy: 4.5 }, ...twist }] or { type: 'war', el: ['heat'], pow: 8, ...twist } or { type: 'one', rule: 'gate' }. rare: 1 marks a rare trait. The order follows the clips.
// Twists of an economic trait: near [trait, share] (beside such a planet), city [people, share], inner, outer (share, on the innermost or outermost of your planets), age (share for each year since you took it, up to 100%), many [trait, share] (for each other such planet), lend (planets beside it earn this much more), win { food: 6 } (for each fight you win), gift { energy: 18 } (at once).
// Twists of a combat trait: near, city, many; front (share, while outermost), burn, armour, mend (share), quick (share), all (hits every enemy planet), hull (share), lend (planets beside it strike harder), shelter (their walls), rage (up to this share as it gets hurt), pay (Energy for each planet it puts out).
import { WORLDS as ONE } from '../planets/worlds.js';
import { WORLDS_2 } from '../planets/worlds-2.js';
import { NEW_WORLDS } from '../space/new-worlds.js';
import { MORE_WORLDS } from '../system/more-worlds.js';
import { HYBRIDS } from '../galaxy/hybrids.js';
import { HULL } from './data.js';
const E = (earn, more = {}) => ({ type: 'eco', earn, ...more }), C = (el, pow, more = {}) => ({ type: 'war', el: el.split(' '), pow, ...more }), U = (rule) => ({ type: 'one', rule }), R = { rare: 1 };
const W = {
  // Fire
  twochain: ['hot', ['Volcano Chain', 'One wakes the next.', C('heat', 8, { near: ['heat', .5] })], ['Black Glass', 'Every lens in the Reach starts here.', E({ science: 5 })]],
  io: ['hot', ['Acid Lakes', 'Pressure builds, then finds a way out.', C('heat', 8, { burn: .4 })], ['Restless Ground', 'It throws up ore by the hour.', E({ energy: 4.5 })]],
  twoash: ['hot', ['Ash Veil', 'Its storms are let off the leash all at once.', C('heat', 8, { all: 1 })], ['Lightning Lake', 'Ships cross the dark to watch it.', E({ prestige: 5 }, { city: [5, .5] })]],
  tworift: ['hot', ['Open Rift', 'It is coming apart, and it aims the pieces.', C('heat', 10)], ['The Long Fall', 'Nobody forgets standing at the edge.', E({ prestige: 5 })]],
  sahel: ['hot', ['Endless Noon', 'Mirrors of melted sand, and no night at all.', E({ energy: 4.5 }, { inner: .4 })], ['Glass Sands', 'It never cools down between shots.', C('heat', 7, { quick: .25 })]],
  ashlar: ['hot', ['Glass Crater', 'The fire came from above, and stayed.', C('heat', 8, { burn: .4 })], ['Old Scars', 'You can read its whole past in the rock.', E({ science: 4 }, { near: ['shadow', .5] })]],
  amberley: ['hot', ['Long Summer', 'The dunes store the sun, the fields spend it.', E({ food: 5 })], ['Burning Dunes', 'Best not to be downwind.', C('heat', 8, { near: ['light', .5] })]],
  // Ice
  eyeball: ['cold', ['Two Faces', 'The frozen half is quarried for ice walls.', C('cold', 8, { armour: .4 })], ['Twilight Belt', 'One narrow ring of perfect weather.', E({ food: 5 })]],
  rime: ['cold', ['Drifting Plates', 'Slabs of ice, lifted into orbit.', C('cold', 8, { front: .5 })], ['Deep Ice', 'A million years of weather, in order.', E({ science: 5 })]],
  twolight: ['cold', ['Skyfire Canyon', 'People cross the stars to stand under it.', E({ prestige: 5 }, { near: ['prestige', .5] })], ['Black River', 'Water that never freezes, under walls that never melt.', C('cold', 8, { hull: .3 })]],
  cyan: ['cold', ['Ring Harvest', 'Ring ice, enough to fuel a fleet.', E({ energy: 4.5 }, { outer: .4 })], ['Calm Depths', 'Nothing reaches the bottom.', C('cold', 9)]],
  vitrine: ['cold', ['Clear Ice', 'It carries light the way wire carries power.', E({ science: 4 }, { near: ['light', .5] })], ['Cut Glass', 'Every edge of it is sharp.', C('cold', 9)]],
  // Water
  thessaly: ['mild', ['Deep Topsoil', 'Things grow here that grow nowhere else.', E({ food: 4 }, { lend: .15 })], ['Mild Seasons', 'Wounds close overnight.', C('water', 8, { mend: .4 })]],
  twolamp: ['mild', ['Lamplit Sea', 'By night the water gives the daylight back.', E({ prestige: 5 }, { near: ['light', .5] })], ['Deep Swell', 'It mends whatever is dipped in it.', C('water', 9)]],
  bracken: ['mild', ['Wild Growth', 'Cut it down and it is back by morning.', C('water', 8, { mend: .4 })], ['Deep Roots', 'Every year the harvest is bigger.', E({ food: 3.5 }, { age: .03 })]],
  twosplit: ['mild', ['Parted Sea', 'Twice a day the sea floor lies open to mine.', E({ energy: 4.5 })], ['High Water', 'The tide comes in on whoever is outside.', C('water', 8, { front: .5 })]],
  solfa: ['mild', ['Hot Springs', 'The rift warms half the farms.', E({ food: 4 }, { near: ['heat', .6] })], ['Soft Ground', 'It swallows what is fired at it.', C('water', 8, { hull: .3 })]],
  hollin: ['mild', ['The Green Line', 'It moves a mile every year, and nobody knows why.', E({ science: 4 }, { near: ['food', .5] })], ['Rainwall', 'It rains hardest where it hurts.', C('water', 9)]],
  // Light
  selene: ['mild', ['Mirror Plains', 'They turn the whole sky into one eye.', E({ science: 4 }, { city: [5, .5] })], ['Brine Mirrors', 'They hand the light on.', C('light', 8, { lend: .2 })]],
  saffron: ['cold', ['Gilded Rings', 'People cross the stars to see them.', E({ prestige: 5.5 })], ['Easy Winds', 'They carry the light a long way.', C('light', 8, { quick: .2 })]],
  nacre: ['hot', ['Pearl Sky', 'No one who lands here goes home.', E({ prestige: 5 }, { city: [5, .5] })], ['Soft Light', 'It carries further than it should.', C('light', 8, { lend: .2 })]],
  tansy: ['mild', ['Golden Plains', 'Grain to the horizon, three times a year.', E({ food: 5 })], ['Open Country', 'Nothing stands in the way of the sun.', C('light', 9)]],
  dewlight: ['hot', ['Mist Gardens', 'Every drop is a lens.', C('light', 8, { near: ['water', .5] })], ['Soft Morning', 'It lasts most of the day, and it feeds the grid.', E({ energy: 4.5 })]],
  // Shadow
  maw: ['mild', ['The Great Storm', 'It has been going for a thousand years. People come to look.', E({ prestige: 5 }, { outer: .5 })], ['Bottomless', 'There is a great deal of it to hit.', C('shadow', 8, { hull: .4 })]],
  lodestar: ['cold', ['Great Magnet', 'Every compass in the galaxy argues with it.', E({ science: 5 })], ['Iron Ground', 'It throws back what it catches.', C('shadow', 8, { rage: .8 })]],
  verdane: ['mild', ['Living Clouds', 'Something in there answers back. It is also delicious.', E({ food: 5 })], ['Heavy Air', 'Whatever is said here is said twice.', C('shadow', 9)]],
  jove: ['cold', ['Fuel Seas', 'Scoop it straight from the clouds.', E({ energy: 3.5 }, { many: ['energy', .2] })], ['Heavy Shadow', 'You would need a lot of guns.', C('shadow', 8, { hull: .4 })]],
  mare: ['hot', ['Open Veins', 'The oldest carvings anywhere are on these rocks.', E({ prestige: 5 }, { age: .03 })], ['Quiet Ground', 'You never see where it came from.', C('shadow', 8, { quick: .2 })]],
  titan: ['cold', ['Rain of Fuel', 'Refineries here need no workers.', E({ energy: 4.5 })], ['Closed Sky', 'It shows them nothing, until it is outside.', C('shadow', 8, { front: .5 })]],
  twogate: ['mild', ['The Old Gate', 'Someone was here first. They left notes.', E({ science: 4 }, { win: { science: 8 } })], ['Quiet Shore', 'Whoever built it built it to last.', C('shadow', 8, { hull: .4 })]],
  // Rare: one of the two is a rare trait
  cinder: ['hot', ['Molten Core', 'Lava runs straight up from the middle of it.', E({ energy: 4.5 })], ['Dirty Thunder', 'Its ash storms strike everything in reach.', C('heat', 12, { all: 1, burn: .4, ...R })]],
  helion: ['hot', ['Touch of the Star', 'The flare reaches out and touches the ground.', C('heat', 9, { near: ['heat', .5] })], ['Red Horizon', 'It burns, it pays, and nobody forgets it.', E({ energy: 4.5, prestige: 4.5 }, R)]],
  boreas: ['cold', ['Endless Gale', 'A storm wall as high as the sky.', C('cold', 9, { armour: .4 })], ['Skyfire Poles', 'Half the visitors come to stare, half to measure.', E({ prestige: 4.5, science: 5 }, R)]],
  thalor: ['mild', ['Pillars of the Sea', 'Whole oceans, lifted to where they are needed.', E({ food: 5, energy: 3.5 }, { lend: .15, ...R })], ['The Launching Storm', 'It throws the sea at them.', C('water', 9, { quick: .2 })]],
  cairn: ['cold', ['Black River', 'It runs under the ice all winter, full of fish.', E({ food: 5 })], ['Volcano Chain', 'The ice has never reached the peaks.', C('heat cold', 11, R)]],
  solenne: ['hot', ['Red Horizon', 'The star fills half the sky.', C('heat light', 11, R)], ['Lamplit Sea', 'By night the water gives the daylight back.', E({ prestige: 5.5 })]],
  skerry: ['cold', ['Skyfire Canyon', 'Walls of ice a mile high, and a sea behind them.', C('cold water', 11, R)], ['Parted Sea', 'The other half falls off the edge of itself.', E({ energy: 4.5 })]],
  pellucid: ['mild', ['Pillars of the Sea', 'It rains upward here, and it glows.', C('water light', 11, R)], ['Lamplit Sea', 'Everything that grows here is new to someone.', E({ science: 5 })]],
  tenebra: ['cold', ['Endless Gale', 'You hear it long before you see it.', C('shadow cold', 11, R)], ['The Cracked Moon', 'It has already survived the worst, and it kept a record.', E({ science: 5 })]],
  // Legendary: one rare trait, and a third that nothing else has
  vesper: ['mild', ['Lantern Sea', 'The ocean stores daylight and works all night.', E({ prestige: 6.5, food: 6 }, R)], ['Breathing Tide', 'The sea opens to its floor, and shines.', C('light', 14)], ['The Drowned Gate', 'Every place is now next door.', U('gate')]],
  morrow: ['cold', ['Falling Sky', 'It drops pieces of its moon on them.', C('shadow', 16, { all: 1, ...R })], ['Glass Craters', 'Each strike leaves a lake of light to study.', E({ science: 7 })], ['The Broken Moon', 'Its heart is open, and it feeds all you have.', U('deep')]],
  ondine: ['hot', ['Shore of Fire', 'Lava walks into the sea and the sea stands up.', C('heat water', 15, { burn: .3, ...R })], ['Pillars of the Sea', 'Whole oceans, lifted within reach.', E({ food: 7 })], ['The Opened Sea', 'Under the water, everything is still being made.', U('steam')]],
  kharon: ['hot', ['Falling Sky', 'It has more moons than it can hold, and they are made of fuel.', E({ energy: 6.5 })], ['Ash Column', 'The smoke never clears. Neither does the fire.', C('heat shadow', 15, R)], ['Leash of the Star', 'Its fire does not go out.', U('nofade')]],
  isolde: ['cold', ['Endless Gale', 'A wall of weather, lit from behind.', C('cold light', 15, { armour: .3, ...R })], ['Lantern Sea', 'Half of it never freezes, and never goes dark.', E({ science: 7 })], ['Skyfire Canyon', 'People cross the stars to stand under it.', U('homely')]],
  nereid: ['mild', ['Drowned Streets', 'Someone built a city here, and then a sea.', E({ prestige: 6.5 })], ['The Launching Storm', 'It throws the sea into the sky.', C('water shadow', 15, R)], ['The Answering Gate', 'What happens to one happens to all.', U('crowd')]],
  cynosure: ['mild', ['Skyfire Canyon', 'Ice, and a river that never froze.', E({ energy: 3.5, food: 4, science: 4, prestige: 6.5 }, R)], ['Rivers of Fire', 'On the far side of the same mountains.', C('heat cold water light shadow', 15, R)], ['The Launching Storm', 'Seas thrown high enough to snow back down.', U('storm')], ['The First Gate', 'Everything started here, and still remembers it.', U('prism')]],
};
const SEEN = { twolight: { src: 'light-2', snd: 'boreas-2', trait: 1 }, twogate: { src: 'gate-2', snd: 'vesper-3', trait: 1 } };
const FILM = { morrow: [['morrow-1', 'boreas-1', 0], ['morrow-2', 'cinder-1', 1], ['morrow-3', 'vesper-3', 2]], helion: [['helion-1', 'boreas-1', 1], ['helion-2', 'cinder-1', 0]], thalor: [['thalor-1', 'vesper-2', 0], ['thalor-2', 'cinder-2', 1]] };
const old = Object.fromEntries([...ONE, ...WORLDS_2, ...NEW_WORLDS, ...MORE_WORLDS, ...HYBRIDS].map((w) => [w.id, w])), clips = (w) => FILM[w.id]?.map(([src, snd, trait]) => ({ src, snd, trait })) ?? (w.id === 'twoash' ? [{ ...w.clips[0], trait: 1 }] : SEEN[w.id] ? [...w.clips, SEEN[w.id]] : w.clips ?? []);
export const ALL = Object.entries(W).map(([id, [climate, ...traits]]) => {
  const w = old[id], of = (t) => traits.find((x) => x[2].type === t)[2], eco = of('eco'), war = of('war'); return { ...w, clips: clips(w), climate, traits, eco, war, kinds: war.el, res: Object.keys(eco.earn), rules: traits.filter((t) => t[2].type === 'one').map((t) => t[2].rule), hull: HULL[w.rarity] };
});
export const byId = Object.fromEntries(ALL.map((w) => [w.id, w]));
export const WORLDS = ALL, HEART = 'cynosure';
