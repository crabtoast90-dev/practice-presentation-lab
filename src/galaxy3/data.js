// Every number of the third open galaxy (galaxy-3.html). Worlds are in worlds.js, technologies in tech.js, what a planet earns and how it fights in core.js, the map in map.js, the game in game.js, rivals in brain.js.
export const TIME = { years: 90, second: .125, tick: .02, heart: 58 };   // length of a game; years that pass in one second at normal speed; one step of the rules, in years; when the Heart opens
export const RES = {
  energy: { name: 'Energy', color: '#ffc53d', short: 'Buys planets and buildings', line: 'Energy buys planets and buildings.' },
  food: { name: 'Food', color: '#9fdc62', short: 'Grows your population', line: 'Food grows the population of your planets and your capital. Each person adds 10% to everything that place does.' },
  science: { name: 'Science', color: '#6fd3ff', short: 'Brings new technologies', line: 'Science piles up. Each time it reaches the next mark, you choose one of three technologies.' },
  prestige: { name: 'Prestige', color: '#fff0c2', short: 'The score', line: 'Prestige is the score. The most after 90 years wins.' },
};
// Six rings, inside to outside. laps: rounds a year (only for the eye: a planet earns the same wherever it is); strike: strikes a second in a fight.
export const RINGS = [{ zone: 'hot', laps: 1.5, strike: .6 }, { zone: 'hot', laps: 1.4, strike: .54 }, { zone: 'mild', laps: 1.2, strike: .47 }, { zone: 'mild', laps: 1.1, strike: .42 }, { zone: 'cold', laps: 1, strike: .37 }, { zone: 'cold', laps: .9, strike: .33 }];
export const ZONES = { hot: { name: 'Hot', color: '#ff7a4a' }, mild: { name: 'Mild', color: '#5fd6b0' }, cold: { name: 'Cold', color: '#74b4ff' } };
export const HOME = .5;            // a planet on a ring of its own climate earns this much more
export const POP = { each: .1, cost: [3.5, 1.4, 1.65], wild: 9, fav: .5 };   // what one person adds; food for the next person: first number plus second times the people there to the power of the third; a world nobody took gains a person every this many years; this share of all Food goes to the place you favour, and the others share the rest
export const HUB = { energy: 4, food: 3, science: 2.5, prestige: 2 };  // what the capital makes in a year
export const KINDS = {
  heat: { name: 'Fire', color: '#ff6a3d', word: 'Burn', strike: 1, short: 'Leaves Burn', line: 'Its strikes leave Burn: it keeps hurting, and armour does not stop it.' },
  cold: { name: 'Ice', color: '#5aaeff', word: 'Armour', strike: .85, short: 'Puts up Armour', line: 'Each strike puts Armour on your outermost planet, and hits harder for all the Armour you have.' },
  water: { name: 'Water', color: '#3fd9a0', word: 'Mending', strike: 1, short: 'Mends', line: 'Each strike mends your most hurt planet. Mending nobody needs goes into its next strike.' },
  light: { name: 'Light', color: '#ffd35c', word: 'Charge', strike: .73, short: 'Charges neighbours', line: 'Each strike charges the planets beside it: their next strike hits twice as hard.' },
  shadow: { name: 'Shadow', color: '#b48cff', word: 'Echo', strike: 1.1, short: 'Echoes inward', line: 'Each strike makes the next planet inward strike again at once.' },
};
export const BURN = { leave: .5, tick: .17, fade: .11 };   // share of a hit that stays as Burn; share of the Burn that hurts each second; share that fades each second
export const ARMOUR = { put: 1.25, hit: .05 };              // Armour for each point of strike; share of all your Armour an Ice strike adds
export const MEND = { put: 1.6, over: .7 };                // mending for each point of strike; share of unneeded mending that goes into the next strike
export const CHARGE = 2, ECHO = .75;
export const TWO = { eco: .4, el: .75, light: .4, shadow: .35, four: .6, fold: .14 };  // what the second planet of a trait adds: resources, Fire/Ice/Water, Light, Shadow; then the fourth of Prestige and what each person adds with four Food
const p = (x) => `${Math.round(x * 100)}%`;
// Two and four planets of the same trait. Elements first, then resources.
export const SETS = {
  heat: [`Burn is ${p(TWO.el)} stronger`, 'All your planets leave Burn'], cold: [`${p(TWO.el)} more Armour`, 'Armour counts double in your strikes'], water: [`Mending is ${p(TWO.el)} stronger`, 'Mending reaches all your planets'],
  light: [`Light planets strike ${p(TWO.light)} harder`, 'Charged strikes hit three times as hard'], shadow: [`Shadow planets strike ${p(TWO.shadow)} harder`, 'Echoes reach two planets inward'],
  energy: [`${p(TWO.eco)} more Energy`, 'Everything costs 15% less'], food: [`${p(TWO.eco)} more Food`, `Each person adds ${p(TWO.fold)} instead of 10%`], science: [`${p(TWO.eco)} more Science`, 'Choose from four technologies'], prestige: [`${p(TWO.eco)} more Prestige`, `${p(TWO.four)} more on top`],
};
// One building to a planet. It can be made Great once, for much more Energy.
export const BUILD = {
  foundry: { name: 'Foundry', side: 'eco', short: 'This planet earns 35% more, on top of everything', great: 'It earns 65% more on top of everything, and the planets beside it 30% more' },
  gardens: { name: 'Gardens', side: 'eco', short: '+5 Food a year', great: '+14 Food a year' },
  observatory: { name: 'Observatory', side: 'eco', short: '+6 Science a year', great: '+16 Science a year' },
  arsenal: { name: 'Arsenal', side: 'war', short: 'This planet strikes 60% harder', great: 'It strikes 100% harder, and hits every enemy planet' },
  bastion: { name: 'Bastion', side: 'war', short: 'Its walls are two and a half times as thick', great: 'Four times as thick, and 40% thicker beside it' },
  relay: { name: 'Relay', side: 'war', short: 'It sets off the next planet out', great: 'It sets off every planet further out' },
};
export const ADDS = { gardens: ['food', 5, 14], observatory: ['science', 6, 16] }, FOUNDRY = [1.35, 1.65];  // what the building adds in a year, and when Great; the Foundry multiplies what the trait earns
export const RELAY = .5;           // how hard a planet strikes when a Relay sets it off
export const PRICE = { common: 34, rare: 70, legendary: 130, build: 48, great: 115, more: 1.12, start: 36 };  // more: each planet and building you own makes the next this many times dearer
export const EASE = { most: .4, from: 12 };  // whoever trails pays up to this much less, from this year on
export const FOES = { calm: { name: 'Calm', line: 'Room to look around', ease: 1.1, boost: [0, .1] }, even: { name: 'Tough', line: 'They keep up with you', ease: .9, boost: [.15, .6] }, fierce: { name: 'Fierce', line: 'They mean to win', ease: .75, boost: [.35, 1.1] } };  // how hard the rivals play: what they pay beside you, and how much more they earn at the start and from year 60 on (even between)
export const HULL = { common: 150, rare: 185, legendary: 235, mend: .25 };  // walls; share mended by itself in a year
export const TECH = { first: 18, more: 1.35, tier: 3 };      // Science for the first technology, how much more each time, and after how many the strong ones appear
export const TRAVEL = { speed: 14, probe: 30, probes: 2, see: 2 };
export const FIGHT = { longest: 40, tireFrom: 16, tire: .1, pace: 15, dark: 3.5, won: .8, back: .5, truce: 6, chase: 1.25, spoils: 14, each: 6, share: .2, more: .06, top: .35, leave: .06, reach: 5 };   // seconds a fight can last; from when every hit grows harder, and how fast; pace: walls are thickened for both sides so that hard hitters still need about this many seconds; years a planet stays dark for the loser and for the winner; its walls when it returns; years the two who fought leave each other alone, and raiders leave the loser alone; how much faster a system flies while it chases; Energy for winning and for each planet put out; share of the loser's Prestige that changes hands, how much more for each time the loser has as much as the others have on average, and at most; share when you break away
export const RAID = { from: 4, every: 6, speed: 9, eyes: 42, match: { keep: .93, roam: [.35, .9], camp: .55, legend: .72, heart: .72 }, power: [5, .1], hull: [80, 1.6], size: [1, 24], camp: .85, legend: 1.6, old: 34, heart: 1.9, prize: [14, .7], theft: .2 };
export const MAP = { size: 153, home: 125, sector: 42, gap: 14.2, planets: { common: 10, rare: 2 }, camps: 5, moons: 4, wrecks: 4, beacons: 3, wreck: [12, 24], hidden: ['legendary', 'rare', 'rare', 'common', 'common'] };   // five equal sectors; per sector: how many of each, plus one legendary world with rumours and one more place, which holds one of these in each sector
export const DUST = [{ year: 30, common: 2, rare: 1 }, { year: 46, common: 1, hidden: 1 }, { year: 62, common: 2 }];   // dust clouds: which worlds of each sector stay hidden until which year, so that there is something to find all game
export const COMET = { from: 9, every: 1.7, life: 8, most: 7, gives: { energy: [8, .75], science: [6, .6], prestige: [5, .8] } };   // comets: first year, years between two, years each one stays, how many at once, and what the first probe or system there gets: so much, and more for each year of the game
export const RIVALS = [{ id: 1, name: 'The Vanth', color: '#ff7ac8' }, { id: 2, name: 'The Orrery', color: '#c6f06a' }, { id: 3, name: 'The Cael', color: '#ff9a4d' }, { id: 4, name: 'The Ninefold', color: '#7fb4ff' }];
export const SIDES = RIVALS.length + 1;
export const BUILDS = {
  heat: 'Goes through armour. Hit hard and fast before it adds up.', cold: 'Harder to hurt the longer it lasts. Burn goes straight through it.', water: 'It outlasts you. A few big blows beat it, small ones do not.', light: 'One charged planet does most of the work. Put that one out.', shadow: 'Many strikes, each of them small. Armour holds against it.',
};
