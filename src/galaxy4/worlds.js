// Every world of the fourth open galaxy. Globes, clips and sounds come from the older pages. Here: its climate and its traits.
// A trait: [name, its story, { type: 'eco', earn: { energy: 4.5 }, ...twist }] or { type: 'war', el: ['heat'], pow: 8, ...twist } or { type: 'one', rule: 'gate' }. rare: 1 marks a rare trait. The order follows the clips.
// Twists of an economic trait: near [trait, share] (beside such a planet), city [people, share], inner, outer (share, on the innermost or outermost of your planets), age (share for each year since you took it, up to 100%), many [trait, share] (for each other such planet), lend (planets beside it earn this much more), win { food: 6 } (for each fight you win), gift { energy: 18 } (at once).
// Twists of a combat trait: near, city, many; front (share, while outermost), burn, armour, mend (share), quick (share), all (hits every enemy planet), hull (share), lend (planets beside it strike harder), shelter (their walls), rage (up to this share as it gets hurt), pay (Energy for each planet it puts out). Ones that grow during a fight: grow (this much harder with every strike it makes), grudge (for each of your planets that is dark), whirl (turns and strikes this much faster with every second), surge (all your planets turn faster for each one that is dark).
import { WORLDS as ONE } from '../planets/worlds.js';
import { WORLDS_2 } from '../planets/worlds-2.js';
import { NEW_WORLDS } from '../space/new-worlds.js';
import { MORE_WORLDS } from '../system/more-worlds.js';
import { HYBRIDS } from '../galaxy/hybrids.js';
import { HYBRIDS_3 } from './hybrids.js';
import { HYBRIDS_4 } from './hybrids-4.js';
import { HULL } from './data.js';
const E = (earn, more = {}) => ({ type: 'eco', earn, ...more }), C = (el, pow, more = {}) => ({ type: 'war', el: el.split(' '), pow, ...more }), U = (rule) => ({ type: 'one', rule }), R = { rare: 1 };
const W = {
  // Fire
  twochain: ['hot', ['Volcano Chain', 'One wakes the next.', C('heat', 8, { near: ['heat', .5] })], ['Black Glass', 'Every lens in the Reach starts here.', E({ science: 5 })]],
  io: ['hot', ['Acid Lakes', 'Pressure builds, then finds a way out.', C('heat', 8, { burn: .4 })], ['Restless Ground', 'It throws up ore by the hour.', E({ energy: 4.5 })]],
  twoash: ['hot', ['Ash Veil', 'Its storms are let off the leash all at once.', C('heat', 8, { all: 1 })], ['Lightning Lake', 'Ships cross the dark to watch it.', E({ prestige: 5 }, { city: [5, .5] })]],
  tworift: ['hot', ['Open Rift', 'It is coming apart, and it aims the pieces.', C('heat', 8, { whirl: .05 })], ['The Long Fall', 'Nobody forgets standing at the edge.', E({ prestige: 5 })]],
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
  // The thirty-five added for the fourth open galaxy
  frostmere: ['cold', ['Striped Glacier', 'Its meltwater feeds half a dozen farms on the way down.', E({ food: 5 })], ['Slow Weight', 'It moves a metre a day, and nothing stops it.', C('cold', 8, { hull: .3 })]],
  hibernia: ['cold', ['Pillars of Light', 'Still air, cold enough to stand the light on end.', E({ prestige: 5 }, { outer: .5 })], ['Long Night', 'The ice has nothing to do but grow.', C('cold', 8, { armour: .4 })]],
  kelda: ['cold', ['Burning Ice', 'Gas leaks from the sea bed and never goes out.', E({ energy: 4.5 })], ['Ice Fleet', 'Mountains that drift wherever you need them.', C('cold', 8, { near: ['water', .5] })]],
  pallas: ['cold', ['Tablet Dunes', 'The wind turns another page every night.', E({ science: 3.5 }, { age: .03 })], ['Drift', 'The snow gets into everything.', C('cold', 8, { quick: .2 })]],
  citrine: ['hot', ['Glass Waves', 'Lightning made them, and people pay to walk through.', E({ prestige: 5 }, { near: ['light', .5] })], ['Burning Crest', 'Stand in the wrong place at noon and see.', C('light', 8, { near: ['heat', .5] })]],
  elysia: ['mild', ['Lamplit Meadows', 'You can bring in the harvest at midnight.', E({ food: 4 }, { near: ['light', .6] })], ['Drifting Lights', 'They settle on whoever stands closest.', C('light', 8, { lend: .2 })]],
  opaline: ['mild', ['Opal Shore', 'The fire inside the stone can be tapped.', E({ energy: 4.5 })], ['Broken Colours', 'Each one arrives a moment after the last.', C('light', 8, { quick: .2 })]],
  aubade: ['cold', ['The Thaw Line', 'Spring crosses the whole planet, and you can walk beside it.', E({ science: 5 })], ['First Sun', 'After a winter that long, it means it.', C('light', 8, { near: ['cold', .5] })]],
  marisol: ['mild', ['The Spiral', 'Someone laid these islands out, or something did.', E({ science: 4 }, { near: ['water', .5] })], ['Lagoon', 'Calm water, until it starts to turn.', C('water', 8, { whirl: .05 })]],
  corrin: ['mild', ['Arch Roots', 'The tide turns wheels between them all day.', E({ energy: 3.5 }, { many: ['energy', .2] })], ['Drowned Wood', 'What falls in here grows back.', C('water', 8, { mend: .4 })]],
  lorelei: ['mild', ['Glowing Falls', 'You can hear them singing from orbit.', E({ prestige: 5.5 })], ['Undercut', 'The whole cliff comes down on whoever is outside.', C('water', 8, { front: .5 })]],
  tephra: ['hot', ['Ash Terraces', 'The best soil there is, if you sleep lightly.', E({ food: 5 })], ['Falling Ash', 'It is still hot when it lands.', C('heat', 8, { burn: .4 })]],
  sirocco: ['hot', ['Seven Fires', 'They walk the same road every evening, and crowds watch.', E({ prestige: 5 }, { inner: .5 })], ['Fire Wind', 'It is already on the way back.', C('heat', 7, { quick: .25 })]],
  hollowell: ['mild', ['Under Sky', 'The gardens down here have never seen a sun.', E({ food: 5 })], ['Hollow Ground', 'Every sound comes back, louder.', C('shadow', 8, { grudge: .5 })]],
  obsid: ['hot', ['Night Glass', 'The heat below runs the whole grid.', E({ energy: 4.5 })], ['Black Sails', 'You see yourself in it, and then you do not.', C('shadow', 8, { near: ['heat', .5] })]],
  calder: ['hot', ['Crater Farms', 'Every crater is a garden with its own stove.', E({ food: 4 }, { city: [5, .5] })], ['Short Fuse', 'It was quiet for a whole week once.', C('heat', 8, { grudge: .5 })]],
  pyrrha: ['hot', ['Lava Lake', 'It is the best view into a planet anywhere.', E({ science: 5 })], ['Rolling Boil', 'The pressure has to go somewhere.', C('heat', 8, { front: .5 })]],
  embry: ['hot', ['Burning Night', 'The cracks draw a new picture every evening.', E({ prestige: 5 }, { near: ['shadow', .5] })], ['Embers', 'You think it is out.', C('heat', 8, { burn: .4 })]],
  hoar: ['cold', ['Frost Forest', 'The trees froze standing, with every ring readable.', E({ science: 4 }, { near: ['food', .5] })], ['Needle Frost', 'It grows inward.', C('cold', 8, { grow: .09 })]],
  tarn: ['cold', ['Black Ice', 'There is fuel under it as far as anyone has drilled.', E({ energy: 3.5 }, { age: .03 })], ['Pressure Ridge', 'Two plates, neither giving way.', C('cold', 8, { surge: .2 })]],
  isfell: ['cold', ['Blue Arches', 'Ships fly through them for luck.', E({ prestige: 5.5 })], ['Falling Arch', 'Sometimes it is not luck.', C('cold', 8, { front: .5 })]],
  merrow: ['mild', ['Kelp Towers', 'The forest reaches from the sea floor to the sun.', E({ food: 5 })], ['Tangle', 'It holds on to what it is given.', C('water', 8, { hull: .3 })]],
  pelagia: ['mild', ['The Whole Sea', 'No land at all, and a great deal to write down.', E({ science: 3.5 }, { age: .03 })], ['Long Waves', 'They have been building up for a whole planet.', C('water', 8, { near: ['water', .5] })]],
  rill: ['mild', ['River Lace', 'From above it looks like somebody drew it.', E({ prestige: 5 }, { lend: .1 })], ['Quick Water', 'It never stands still long enough to be hit.', C('water', 8, { quick: .2 })]],
  heliodor: ['hot', ['Sun Pillars', 'They charge all day and hum all night.', E({ energy: 4.5 })], ['Noon', 'There is no shade anywhere, and it is only getting brighter.', C('light', 8, { grow: .09 })]],
  candela: ['mild', ['Fire Lilies', 'They open one after another, exactly on time.', E({ science: 5 })], ['Lantern Drift', 'They carry the light where it is needed.', C('light', 8, { lend: .2 })]],
  auric: ['mild', ['Gold Rivers', 'It is only the mud. The harvest is real.', E({ food: 4 }, { lend: .15 })], ['Glare', 'You see nothing else for a minute.', C('light', 8, { front: .5 })]],
  umber: ['hot', ['The Long Shade', 'People book years ahead to walk one canyon.', E({ prestige: 5 }, { city: [5, .5] })], ['Ambush Country', 'It is always the canyon behind you.', C('shadow', 8, { quick: .2 })]],
  gloam: ['mild', ['Endless Dusk', 'The stars never set, so nobody stops counting.', E({ science: 5 })], ['Afterimage', 'It is gone, and it still hits.', C('shadow', 8, { front: .5 })]],
  dusken: ['mild', ['Night Moss', 'It grows best when nobody looks.', E({ food: 3.5 }, { many: ['food', .2] })], ['Deep Dark', 'It closes over whatever is fired in.', C('shadow', 8, { hull: .4 })]],
  corvane: ['mild', ['The Black Sun', 'Its moon hides the star, and lets the best of it past.', C('light shadow', 11, R)], ['Needle Forest', 'Every needle points at something nobody has found.', E({ science: 5 })]],
  lucerne: ['cold', ['Crystal Towers', 'They drink the skyfire down to their roots.', E({ prestige: 5.5 })], ['The Great Lens', 'It lights whoever stands beside it.', C('light', 12, { lend: .4, ...R })]],
  nocturne: ['cold', ['The Buried City', 'It goes down further than anyone has.', C('shadow', 9, { hull: .4 })], ['Lantern Fields', 'They farm by its light, and dig between harvests.', E({ food: 5, science: 5 }, R)]],
  argent: ['mild', ['Mirror Fields', 'A plain full of mirrors, all facing the sun.', E({ energy: 7 })], ['The Burning Point', 'A thousand mirrors, one spot.', C('light', 15, { lend: .3, ...R })], ['Chain of Light', 'It never strikes only once.', U('chain')]],
  hestia: ['hot', ['Ember Fields', 'The ground is warm all winter.', E({ food: 7 })], ['Umbrella of Fire', 'It comes down everywhere at once.', C('heat', 13, { all: 1, burn: .3, ...R })], ['The Great Hearth', 'Every fire down there is a home, and every home fights.', U('levy')]],
  // Thirty more, so that games in a row need not share worlds
  scoria: ['hot', ['Spark Geysers', 'It throws a new hill every afternoon.', C('heat', 8, { grow: .09 })], ['Cinder Works', 'The sparks turn the wheels.', E({ energy: 4.5 })]],
  kindle: ['mild', ['Burning Grass', 'It burns every year, and comes back thicker.', E({ food: 3.5 }, { age: .03 })], ['Running Fire', 'It jumps from hill to hill.', C('heat', 8, { near: ['heat', .5] })]],
  brasier: ['hot', ['Singing Stones', 'They ring as they cool, and crowds sit up all night to listen.', E({ prestige: 5 }, { near: ['heat', .5] })], ['Red Hail', 'It arrives before the sound does.', C('heat', 8, { front: .5 })]],
  crevane: ['cold', ['The Crevasse', 'Every century has its own shade of blue.', E({ science: 5 })], ['Falling Walls', 'Both sides come down together.', C('cold', 8, { grow: .09 })]],
  halcyon: ['mild', ['Hail Gardens', 'The plants here close like shutters, then open again.', E({ food: 5 })], ['White Hail', 'As big as houses, and never late.', C('cold', 8, { near: ['cold', .5] })]],
  snowmere: ['cold', ['Frozen Waves', 'The sea stopped in the middle of a storm.', E({ prestige: 5.5 })], ['The Next Wave', 'It is still coming, very slowly.', C('cold', 8, { front: .5 })]],
  cenote: ['mild', ['Blue Wells', 'Nobody has found the bottom of a single one.', E({ science: 4 }, { near: ['water', .5] })], ['Deep Spring', 'Whatever it loses, it finds again.', C('water', 8, { mend: .4 })]],
  varuna: ['mild', ['Endless Rain', 'The rain runs the turbines, all year long.', E({ energy: 4.5 })], ['The Flood', 'It rises a little more with every hour.', C('water', 8, { grow: .09 })]],
  marigold: ['mild', ['Turning Fields', 'The whole planet follows its sun.', E({ food: 4 }, { near: ['light', .6] })], ['Every Face', 'Ten million of them, all looking at you.', C('light', 8, { near: ['light', .5] })]],
  glasswing: ['mild', ['Glass Leaves', 'Each leaf bends the light its own way.', E({ science: 4 }, { city: [5, .5] })], ['Shimmer', 'You cannot tell which one is real.', C('light', 8, { whirl: .05 })]],
  dawnmere: ['cold', ['Morning Columns', 'You can read by them all winter.', E({ energy: 3.5 }, { many: ['energy', .2] })], ['Long Dawn', 'It is brighter every time you look.', C('light', 8, { hull: .3 })]],
  ravel: ['hot', ['Black Threads', 'Woven by the wind, worn on a hundred worlds.', E({ prestige: 5 }, { near: ['shadow', .5] })], ['Snare', 'The more you pull, the tighter it holds.', C('shadow', 8, { grow: .09 })]],
  cypress: ['mild', ['Still Marsh', 'It feeds you well, if you do not stay late.', E({ food: 4 }, { near: ['shadow', .6] })], ['Black Water', 'Things that sink here come back up.', C('shadow', 8, { near: ['water', .5] })]],
  hush: ['cold', ['Silent Snow', 'The best place in the galaxy to listen to it.', E({ science: 5 })], ['White Dark', 'No sound, no edge, no way out.', C('shadow', 8, { front: .5 })]],
  bellona: ['hot', ['The Smoke Crown', 'It wears its own war on its head.', C('heat shadow', 11, { grudge: .5, ...R })], ['Red Forges', 'Every engine in the sector was poured here.', E({ energy: 4.5 })]],
  cascada: ['hot', ['The Boiling Falls', 'A river falls into fire, and fire climbs the river.', C('heat water', 11, R)], ['Steam Gardens', 'Warm rain, every hour, on the hour.', E({ food: 5 })]],
  aurelle: ['cold', ['Diamond Dust', 'The air itself is full of small suns.', C('cold light', 11, R)], ['Halo Fields', 'Three suns in the sky, and only one is real.', E({ prestige: 5.5 })]],
  morwen: ['mild', ['The Black Tide', 'It comes in without a sound.', C('water shadow', 11, { mend: .3, ...R })], ['Lights Below', 'Something down there keeps count.', E({ science: 5 })]],
  zephyrine: ['mild', ['Quick Skies', 'Nothing up here holds still.', C('light', 9, { quick: .2 })], ['The Floating Isles', 'They sail, they pay, and everybody wants to live on one.', E({ energy: 4.5, prestige: 4.5 }, R)]],
  magnolia: ['mild', ['Deep Sap', 'Cut it, and it closes.', C('water', 9, { mend: .4 })], ['The Great Tree', 'One tree, and it feeds a continent.', E({ food: 5, prestige: 4.5 }, { lend: .1, ...R })]],
  anvil: ['hot', ['Iron Rivers', 'It pours what others have to dig.', E({ energy: 4.5 })], ['The Hammering', 'Each blow lands harder than the last.', C('heat', 12, { grow: .15, ...R })]],
  silvane: ['cold', ['Ice Needles', 'They ring before they break.', C('cold', 9, { armour: .4 })], ['Frozen Lightning', 'It struck, and stayed, and it can still be tapped.', E({ energy: 4.5, science: 5 }, R)]],
  mirage: ['hot', ['The False Sea', 'Ships have landed on it. None have floated.', E({ prestige: 5.5 })], ['A Thousand Suns', 'You only ever see the one that is not there.', C('light', 12, { quick: .35, ...R })]],
  umbriel: ['cold', ['Dark Harvest', 'Fuel, scooped from the edge of the whirl.', E({ energy: 4.5 })], ['The Whirling Dark', 'Once it starts to turn, nothing slows it.', C('shadow', 12, { whirl: .09, ...R })]],
  phaedra: ['hot', ['Ash Orchards', 'Nothing grows like what grows after a fire.', E({ food: 7 })], ['Wings of Fire', 'It opens them, and the night is over.', C('heat light', 14, { burn: .3, ...R })], ['The Second Life', 'It has gone out before. It did not stay out.', U('phoenix')]],
  orpheon: ['cold', ['Echo Halls', 'Every sound ever made here can still be heard.', E({ science: 7 })], ['The Long Shadow', 'At sunset it covers half the planet.', C('cold shadow', 14, { grow: .1, ...R })], ['The Spire', 'All of it points one way.', U('crown')]],
  calypso: ['mild', ['Petal Tides', 'The whole sea flowers twice a year.', E({ food: 6, prestige: 5 }, R)], ['The Undertow', 'It gives back more than it takes.', C('water', 14, { mend: .4 })], ['The Great Flowering', 'Every new life is a feast here.', U('bloom')]],
  valdris: ['hot', ['Iron Rain', 'It rains weapons, more or less.', E({ energy: 6.5 })], ['The Red March', 'It only knows one direction.', C('heat', 16, { rage: .8, ...R })], ['Field of Trophies', 'It remembers every victory, and stands on them.', U('trophy')]],
  mirador: ['cold', ['The Sun Mirror', 'One mirror, as wide as a country.', E({ prestige: 6.5 })], ['Ice Lances', 'Clear, straight, and a kilometre long.', C('cold', 15, { armour: .4, ...R })], ['What You Give', 'It gives back.', U('thorn')]],
  gemina: ['mild', ['Shared Skies', 'Two worlds, one harvest.', E({ energy: 5, science: 5 }, R)], ['Fire and Tide', 'One burns, one drowns.', C('heat water', 14)], ['The Twin', 'Everything here comes in pairs.', U('double')]],
  // Rare: one of the two is a rare trait
  cinder: ['hot', ['Molten Core', 'Lava runs straight up from the middle of it.', E({ energy: 4.5 })], ['Dirty Thunder', 'Its ash storms strike everything in reach.', C('heat', 12, { all: 1, burn: .4, ...R })]],
  helion: ['hot', ['Touch of the Star', 'The flare reaches out and touches the ground.', C('heat', 9, { near: ['heat', .5] })], ['Red Horizon', 'It burns, it pays, and nobody forgets it.', E({ energy: 4.5, prestige: 4.5 }, R)]],
  boreas: ['cold', ['Endless Gale', 'A storm wall as high as the sky.', C('cold', 9, { armour: .4 })], ['Skyfire Poles', 'Half the visitors come to stare, half to measure.', E({ prestige: 4.5, science: 5 }, R)]],
  thalor: ['mild', ['The Lifted Oceans', 'Whole oceans, lifted to where they are needed.', E({ food: 5, energy: 3.5 }, { lend: .15, ...R })], ['The Launching Storm', 'It throws the sea at them, faster every time.', C('water', 9, { whirl: .06 })]],
  cairn: ['cold', ['Black River', 'It runs under the ice all winter, full of fish.', E({ food: 5 })], ['The Frozen Fires', 'The ice has never reached the peaks.', C('heat cold', 11, R)]],
  solenne: ['hot', ['The Burning Edge', 'The star fills half the sky.', C('heat light', 11, R)], ['Lamplit Sea', 'By night the water gives the daylight back.', E({ prestige: 5.5 })]],
  skerry: ['cold', ['The Mile-High Ice', 'Walls of ice a mile high, and a sea behind them.', C('cold water', 11, R)], ['Parted Sea', 'The other half falls off the edge of itself.', E({ energy: 4.5 })]],
  pellucid: ['mild', ['The Upward Rain', 'It rains upward here, and it glows.', C('water light', 11, R)], ['Lamplit Sea', 'Everything that grows here is new to someone.', E({ science: 5 })]],
  tenebra: ['cold', ['The Black Gale', 'You hear it long before you see it.', C('shadow cold', 11, { surge: .3, ...R })], ['The Cracked Moon', 'It has already survived the worst, and it kept a record.', E({ science: 5 })]],
  // Legendary: one rare trait, and a third that nothing else has
  vesper: ['mild', ['Lantern Sea', 'The ocean stores daylight and works all night.', E({ prestige: 6.5, food: 6 }, R)], ['Breathing Tide', 'The sea opens to its floor, and shines.', C('light', 14)], ['The Drowned Gate', 'Every place is now next door.', U('gate')]],
  morrow: ['cold', ['Falling Sky', 'It drops pieces of its moon on them.', C('shadow', 16, { all: 1, ...R })], ['Glass Craters', 'Each strike leaves a lake of light to study.', E({ science: 7 })], ['The Broken Moon', 'Its heart is open, and it feeds all you have.', U('deep')]],
  ondine: ['hot', ['Shore of Fire', 'Lava walks into the sea and the sea stands up.', C('heat water', 15, { burn: .3, ...R })], ['Pillars of the Sea', 'Whole oceans, lifted within reach.', E({ food: 7 })], ['The Opened Sea', 'Under the water, everything is still being made.', U('steam')]],
  kharon: ['hot', ['Falling Fuel', 'It has more moons than it can hold, and they are made of fuel.', E({ energy: 6.5 })], ['Ash Column', 'The smoke never clears. Neither does the fire.', C('heat shadow', 14, { grow: .1, ...R })], ['Leash of the Star', 'Its fire does not go out.', U('nofade')]],
  isolde: ['cold', ['The Lit Gale', 'A wall of weather, lit from behind.', C('cold light', 15, { armour: .3, ...R })], ['Lantern Shallows', 'Half of it never freezes, and never goes dark.', E({ science: 7 })], ['The Pilgrim Lights', 'People cross the stars to stand under it.', U('homely')]],
  nereid: ['mild', ['Drowned Streets', 'Someone built a city here, and then a sea.', E({ prestige: 6.5 })], ['The Drowning Storm', 'It throws the sea into the sky.', C('water shadow', 15, R)], ['The Answering Gate', 'What happens to one happens to all.', U('crowd')]],
  cynosure: ['mild', ['The Undying River', 'Ice, and a river that never froze.', E({ energy: 3.5, food: 4, science: 4, prestige: 6.5 }, R)], ['Rivers of Fire', 'On the far side of the same mountains.', C('heat cold water light shadow', 15, R)], ['The Storm at the Middle', 'Seas thrown high enough to snow back down.', U('storm')], ['The First Gate', 'Everything started here, and still remembers it.', U('prism')]],
};
const SEEN = { twolight: { src: 'light-2', snd: 'boreas-2', trait: 1 }, twogate: { src: 'gate-2', snd: 'vesper-3', trait: 1 } };
const FILM = { morrow: [['morrow-1', 'boreas-1', 0], ['morrow-2', 'cinder-1', 1], ['morrow-3', 'vesper-3', 2]], helion: [['helion-1', 'boreas-1', 1], ['helion-2', 'cinder-1', 0]], thalor: [['thalor-1', 'vesper-2', 0], ['thalor-2', 'cinder-2', 1]] };
// Worlds that borrowed footage until now have their own (tools/galaxy4/shots.py): file <world>-<n>, n counting the traits above. The sound of each clip is still a borrowed one.
const OWN = { ondine: ['cinder-1', 'thalor-1', 'vesper-2'], kharon: ['morrow-1', 'cinder-2', 'helion-1'], isolde: ['boreas-1', 'vesper-1', 'boreas-2'], nereid: ['vesper-3', 'thalor-2', 'vesper-3'], cairn: ['boreas-2', 'cinder-1'], solenne: ['helion-2', 'vesper-1'], skerry: ['boreas-2', 'vesper-2'], pellucid: ['thalor-1', 'vesper-1'], tenebra: ['boreas-1', 'morrow-3'], solfa: ['thalor-1'], ashlar: ['cinder-1'],
  argent: ['helion-1', 'helion-2', 'boreas-2'], hestia: ['cinder-1', 'cinder-2', 'cinder-1'], corvane: ['boreas-2', 'morrow-2'], lucerne: ['boreas-2', 'helion-2'], nocturne: ['vesper-3', 'vesper-1'], frostmere: ['boreas-1'], hibernia: ['boreas-2'], kelda: ['cinder-1'], pallas: ['boreas-1'], citrine: ['helion-2'], elysia: ['vesper-1'], opaline: ['vesper-2'], aubade: ['boreas-1'], marisol: ['vesper-2'], corrin: ['thalor-1'], lorelei: ['thalor-1'], tephra: ['cinder-2'], sirocco: ['cinder-2'], hollowell: ['vesper-1'], obsid: ['cinder-1'],
  calder: ['cinder-2'], pyrrha: ['cinder-1'], embry: ['helion-1'], hoar: ['boreas-2'], tarn: ['boreas-1'], isfell: ['boreas-1'], merrow: ['vesper-2'], pelagia: ['thalor-2'], rill: ['thalor-1'], heliodor: ['helion-2'], candela: ['vesper-1'], auric: ['thalor-1'], umber: ['morrow-2'], gloam: ['boreas-2'], dusken: ['vesper-1'],
  scoria: ['cinder-2'], kindle: ['cinder-1'], brasier: ['cinder-1'], crevane: ['boreas-2'], halcyon: ['boreas-1'], snowmere: ['boreas-1'], cenote: ['vesper-2'], varuna: ['thalor-2'], marigold: ['vesper-2'], glasswing: ['vesper-1'], dawnmere: ['boreas-2'], ravel: ['morrow-2'], cypress: ['vesper-1'], hush: ['boreas-1'], bellona: ['cinder-2', 'cinder-1'], cascada: ['cinder-1', 'thalor-1'], aurelle: ['boreas-2', 'helion-2'], morwen: ['vesper-3', 'vesper-1'], zephyrine: ['boreas-1', 'thalor-1'], magnolia: ['vesper-1', 'vesper-2'], anvil: ['cinder-1', 'morrow-1'], silvane: ['boreas-1', 'cinder-2'], mirage: ['helion-2', 'helion-1'], umbriel: ['morrow-2', 'morrow-3'],
  phaedra: ['vesper-1', 'helion-1', 'cinder-1'], orpheon: ['vesper-3', 'morrow-2', 'boreas-2'], calypso: ['vesper-1', 'thalor-2', 'vesper-2'], valdris: ['cinder-2', 'morrow-1', 'cinder-1'], mirador: ['helion-2', 'boreas-1', 'boreas-2'], gemina: ['thalor-1', 'cinder-1', 'vesper-3'] };
const rank = (t) => (t.type === 'one' ? 4 : t.rare ? 2 : 0) + (t.type === 'war' ? 1 : 0); // the star of the show comes last: what earns, what fights, the rare one, the unique one
const old = Object.fromEntries([...ONE, ...WORLDS_2, ...NEW_WORLDS, ...MORE_WORLDS, ...HYBRIDS, ...HYBRIDS_3, ...HYBRIDS_4].map((w) => [w.id, w])), clips = (w) => OWN[w.id]?.map((snd, i) => ({ src: `${w.id}-${i + 1}`, snd, trait: i })) ?? FILM[w.id]?.map(([src, snd, trait]) => ({ src, snd, trait })) ?? (w.id === 'twoash' ? [{ ...w.clips[0], trait: 1 }] : SEEN[w.id] ? [...w.clips, SEEN[w.id]] : w.clips ?? []);
export const ALL = Object.entries(W).map(([id, [climate, ...told]]) => {
  const w = old[id], traits = told.slice().sort((a, b) => rank(a[2]) - rank(b[2])), film = clips(w).map((c, i) => ({ ...c, trait: traits.indexOf(told[c.trait ?? i]) })).sort((a, b) => a.trait - b.trait), of = (t) => traits.find((x) => x[2].type === t)[2], eco = of('eco'), war = of('war'); return { ...w, clips: film, climate, traits, eco, war, kinds: war.el, res: Object.keys(eco.earn), rules: traits.filter((t) => t[2].type === 'one').map((t) => t[2].rule), hull: HULL[w.rarity] };
});
export const byId = Object.fromEntries(ALL.map((w) => [w.id, w]));
export const WORLDS = ALL, HEART = 'cynosure';
