// Every number of the open galaxy (galaxy.html). Worlds are in worlds.js, what a planet's act does in core.js, the map in map.js, the game in game.js, rivals in brain.js.
export const TIME = { years: 90, second: .125, tick: .02, heart: 58, fight: .6 };   // length of a game; years that pass in one second at normal speed; one step of the rules, in years; when the Heart opens; how fast the clock runs while you watch your own fight
// Six rings, inside to outside. laps: how often a planet acts in a year.
export const RINGS = [{ zone: 'hot', laps: 1.5 }, { zone: 'hot', laps: 1.5 }, { zone: 'mild', laps: 1.2 }, { zone: 'mild', laps: 1.2 }, { zone: 'cold', laps: 1 }, { zone: 'cold', laps: 1 }];
export const ZONES = { hot: { name: 'Hot rings', color: '#ff7a4a' }, mild: { name: 'Mild rings', color: '#5fd6b0' }, cold: { name: 'Cold rings', color: '#74b4ff' } };
export const HOME = 2;             // a planet on a ring of its own climate counts this many times
export const KINDS = {
  heat: { name: 'Heat', color: '#ff6a3d', zone: 'hot', word: 'Burn', strike: 1, short: 'Burns the enemy', line: 'Its hits leave Burn. Burn hurts again each time any of your planets acts, and goes through armour.' },
  cold: { name: 'Cold', color: '#5aaeff', zone: 'cold', word: 'Armour', strike: 1, short: 'Piles up armour', line: 'It puts Armour on your outermost planet. Armour stays and piles up, and Cold planets hit harder for all the armour you hold.' },
  water: { name: 'Water', color: '#3fd9a0', zone: 'mild', word: 'Growth', strike: .75, short: 'Mends, then grows', line: 'It mends your most hurt planet. When nobody is hurt, it and its neighbours grow for good.' },
  light: { name: 'Light', color: '#ffd35c', zone: null, word: 'Charge', strike: .75, short: 'Charges neighbours', line: 'It charges the planets on both sides. A charged planet does its next act twice as hard.' },
  shadow: { name: 'Shadow', color: '#b48cff', zone: null, word: 'Echo', strike: 1.35, short: 'Echoes inward', line: 'The next planet inward acts again at once.' },
};
export const BURN = { leave: .42, keep: .92 };        // share of a hit that stays as Burn; share of Burn left after it has hurt once
export const ARMOUR = { put: 2.6, hit: .034, rest: 1 };  // how much a Cold act puts on; share of all your armour a Cold hit adds; in peace armour piles up to this share of a planet's walls
export const GROW = { act: .024, mend: 1.6, cap: 2, other: .5 };         // growth for each act, before home and the like; mending for each point of power; how much a planet can grow at most (1 = twice its size), and planets of other kinds
export const CHARGE = { one: 2, four: 2.5 }, PAIR = { light: .25, shadow: .15 };  // how hard a charged planet acts, and with four Light worlds; what a pair adds to each
// Two and four of a kind.
export const SETS = {
  heat: ['Burn is half as strong again', 'Everything you hit with leaves Burn'], cold: ['Half as much Armour again', 'Armour counts twice in your hits'],
  water: ['Growth is half as fast again', 'All your planets grow together'], light: ['Light planets do 25% more', 'Charged planets act two and a half times as hard'],
  shadow: ['Shadow planets do 15% more', 'Echoes reach two planets inward'],
};
export const BUILD = {
  foundry: { name: 'Foundry', short: '+50% to all it does', line: 'Everything it does is half as big again.', wonder: 'It does two and a half times what it did at first, on top of that.', up: .5, big: 1.5 },
  accelerator: { name: 'Accelerator', short: '+1 act every 3 years', line: 'It acts once more every three years.', wonder: 'It acts half as often again.', up: .35, big: 1.5 },
  relay: { name: 'Relay', short: 'Sets off the next planet out', line: 'When it acts, the next planet outward acts too, at half strength.', wonder: 'When it acts, every planet further out acts too, at half strength.', up: .5 },
  kinship: { name: 'Kinship', short: '+25% per planet of its kind', line: 'A quarter more for every other planet of its kind.', wonder: 'All your planets of its kind count half as much again.', up: .25 },
  vault: { name: 'Vault', short: '+3 Supply each act', line: 'Three more Supply each time it acts, however it was set off.', wonder: 'It earns Prosperity as well, half as much as its Supply.', up: 3, big: .5 },
  bastion: { name: 'Bastion', short: 'Neighbours feel at home', line: 'Thicker walls, and both neighbours count as being in their own climate.', wonder: 'Every planet you have counts as being in its own climate.', up: .5 },
};
export const PRICE = { common: 26, rare: 60, legendary: 120, build: [16, 22, 30], more: 1.23, world: 1.15, start: 34, rich: 600, richer: 1.25 };
export const RICH = .12, WILD = 6, EASE = { most: .55, from: 12, rival: .7 }; // a planet with three buildings can be enriched again and again: this much more each time. rich, richer: the first price, and how many times dearer each next one is, over your whole system. WILD: a world nobody has taken is enriched once more every this many years, so late finds are worth fetching. EASE: whoever trails the leader pays up to this much less, from this year on
export const HULL = { common: 300, rare: 390, legendary: 520, home: 310, mend: .14, built: .6 };     // walls; share mended by itself in a year of peace; how much every building adds
// more: every planet and building you already have makes the next one, this many times dearer; world: the same for worlds.
export const ROOM = { start: 3, marks: [60, 400, 1600] };           // planets you can hold at first, and the Prosperity that opens each further place
export const TRAVEL = { speed: 14, probe: 30, probes: 2, see: 2 };    // map units a year; how many jumps ahead you see
export const FIGHT = { dark: 3, back: .45, truce: 6, spoils: 12, each: 5, share: .15, leave: .06, longest: 5, tire: .5, tireFrom: 1, reach: 4 };   // years a planet stays dark, its walls when it returns; years nobody can touch the loser; Supply for winning and for each planet put out; share of the loser's Prosperity that changes hands, and when they break away; longest fight in years
export const RAID = { from: 3, every: 5, speed: 9, eyes: 46, match: { keep: .93, roam: [.45, 1], camp: .6, legend: .7, heart: .7 }, power: [4.2, .075], hull: [100, 2.6], size: [1, 24], camp: .85, legend: 1.6, old: 34, heart: 1.9, prize: [10, .35], theft: .2 }; // from which year, how often; travel speed; how far they notice you; a raider planet's power and walls at year 0 and more each year; planets at first and years for one more; old: a legendary world's guards are never weaker than this year's; how strong camps, a legendary world's guards and the Heart's are beside roaming raiders; Supply for beating them (first, and more each year); share of your Supply they take
export const MAP = { size: 100, home: 82, sector: 30, gap: 14.2, planets: { common: 9, rare: 3, legendary: 1 }, camps: 5, moons: 4, wrecks: 3, beacons: 2, wreck: [10, 22] };   // three equal thirds; per third: how many of each
export const RIVALS = [{ id: 1, name: 'The Vanth', color: '#ff7ac8' }, { id: 2, name: 'The Orrery', color: '#c6f06a' }];
export const BUILDS = {
  burn: { name: 'Burn', kinds: ['heat'], line: 'Goes through armour. Fades against planets that grow.', likes: ['accelerator', 'kinship', 'foundry'], you: 'Works from the first day, and nothing stops it.' },
  armour: { name: 'Armour', kinds: ['cold'], line: 'Harder to hurt every year. Burn goes straight through it.', likes: ['foundry', 'kinship', 'bastion'], you: 'Slow to start, and harder to hurt every year.' },
  growth: { name: 'Growth', kinds: ['water'], line: 'Weak early, huge late. Hit it soon.', likes: ['accelerator', 'foundry', 'bastion'], you: 'Small early, huge late.' },
  charge: { name: 'Charge', kinds: ['light'], line: 'One charged planet does most of the work. Put that one out.', likes: ['foundry', 'accelerator', 'bastion'], you: 'Makes one great planet do the work of three.' },
  echo: { name: 'Echo', kinds: ['shadow'], line: 'Many acts, each of them small. Armour holds against it.', likes: ['relay', 'vault', 'foundry'], you: 'Many small acts that add up, for income as well.' },
};
