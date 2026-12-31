// Every number of the fourth open galaxy (galaxy-4.html). Worlds are in worlds.js, technologies in tech.js, what a planet earns and how it fights in core.js, the map in map.js, the game in game.js, rivals in brain.js.
export const TIME = { years: 90, second: .125, tick: .02, heart: 58, gate: 5 };   // length of a game; years that pass in one second at normal speed; one step of the rules, in years; when the Heart opens; how long a system has to stay there to open its gate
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
export const POP = { each: .1, cost: [3.5, 1.4, 1.65], wild: 9 };   // what one person adds; food for the next person: first number plus second times the people there to the power of the third; a world nobody took gains a person every this many years; Food is always shared evenly
// What the capital makes in a year, whatever else you have: this much at the start, and `more` of each every `every` years, `most` times (Brian, 2026-12-30: "start everything at 3 per year and increase it by 1 per year every 10 years. This is the baseline output of your capital."). Until then 4 Energy, 3 Food, 2.5 Science and 2 Prestige for the whole game (more: 0).
export const HUB = { energy: 3, food: 3, science: 3, prestige: 3, more: 1, every: 10, most: 8 };
export const decade = (year) => Math.max(0, Math.min(HUB.most, Math.floor((year ?? 0) / HUB.every + 1e-9))), hubOf = (k, year) => HUB[k] + HUB.more * decade(year);
export const KINDS = {
  heat: { name: 'Fire', color: '#ff6a3d', word: 'Burn', strike: 1.07, short: 'Leaves Burn', line: 'Its strikes leave Burn: it keeps hurting, and armour does not stop it.' },
  cold: { name: 'Ice', color: '#5aaeff', word: 'Armour', strike: .83, short: 'Puts up Armour', line: 'Each strike puts Armour on your outermost planet, and hits harder for all the Armour you have.' },
  water: { name: 'Water', color: '#3fd9a0', word: 'Mending', strike: 1, short: 'Mends', line: 'Each strike mends your most hurt planet. Mending nobody needs goes into its next strike.' },
  light: { name: 'Light', color: '#ffd35c', word: 'Charge', strike: .75, short: 'Charges neighbours', line: 'Each strike puts a Charge on the planets beside it: their next strike hits twice as hard.' },
  shadow: { name: 'Shadow', color: '#b48cff', word: 'Echo', strike: 1.06, short: 'Echoes inward', line: 'Each strike makes the next planet inward strike again at once.' },
};
export const BURN = { leave: .55, tick: .17, fade: .11 };   // share of a hit that stays as Burn; share of the Burn that hurts each second; share that fades each second
export const ARMOUR = { put: 1.25, hit: .05 };              // Armour for each point of strike; share of all your Armour an Ice strike adds
export const MEND = { put: 1.7, over: .7 };                // mending for each point of strike; share of unneeded mending that goes into the next strike
export const PILE = { most: 3, each: 1 };       // six Light: Charges pile up, a planet holds at most so many, and each one adds this much of a Charge's bonus (Brian, 2026-12-29). most: 0 plays the older rule, a Charge that lasts for two strikes
export const CHARGE = 2, ECHO = .67;
export const TWO = { eco: .4, el: .75, light: .6, shadow: .3, four: 1.5, fold: .13 };  // what the second planet of a trait adds: resources, Fire/Ice/Water, Light, Shadow; then the fourth of Prestige and what each person adds with four Food (.16 until 2026-12-30, Brian: "the at least 4-piece food bonus is too powerful. Let's simply nerf it.")
export const SIX = { spread: .5, plate: .25, drown: .35, cost: [.85, .65], fold: .2, fame: 1 };  // what the sixth planet of a trait adds. plate: .5 until 2026-12-29 (Brian: "Lets nerf Ice 6 pretty meaningfully for now")
const p = (x) => `${Math.round(x * 100)}%`;
// Two, four and six planets of the same trait. Elements first, then resources.
export const SETS = {
  heat: [`Burn is ${p(TWO.el)} stronger`, 'All your planets leave Burn', `Burn you leave on one enemy planet spreads to all the others, at ${p(SIX.spread)}`], cold: [`${p(TWO.el)} more Armour`, 'Armour counts double in your strikes', `The Armour you put up goes on every one of your planets, at ${p(SIX.plate)}`], water: [`Mending is ${p(TWO.el)} stronger`, 'Mending reaches all your planets', `All your Mending also hits the enemy, at ${p(SIX.drown)}`],
  light: [`Light planets strike ${p(TWO.light)} harder`, 'Charged strikes hit three times as hard', 'Charges pile up on a planet, up to three. Its next strike spends them all: two hit five times as hard, three seven times'], shadow: [`Shadow planets strike ${p(TWO.shadow)} harder`, 'Echoes reach two planets inward', 'Echoes reach every planet inward'],
  energy: [`${p(TWO.eco)} more Energy`, `Everything costs ${p(1 - SIX.cost[0])} less`, `Everything costs ${p(1 - SIX.cost[1])} less`], food: [`${p(TWO.eco)} more Food`, `Each person adds ${p(TWO.fold)} instead of 10%`, `Each person adds ${p(SIX.fold)}`], science: [`${p(TWO.eco)} more Science`, 'Choose from four technologies', 'Every technology you choose brings a second one from the same choice'], prestige: [`${p(TWO.eco)} more Prestige`, `${p(TWO.four)} more on top`, `${p(SIX.fame)} more on top of that`],
};
// One building to a planet. It can be made Great once, for much more Energy.
export const BUILD = { foundry: { name: 'Foundry', side: 'eco' }, gardens: { name: 'Gardens', side: 'eco' }, observatory: { name: 'Observatory', side: 'eco' }, arsenal: { name: 'Arsenal', side: 'war' }, bastion: { name: 'Bastion', side: 'war' }, relay: { name: 'Relay', side: 'war' } };
// What a building does goes by the rarity of the world it stands on, and so does what it costs (Brian, 2026-12-30: "Common world buildings are cheaper and less impactful. Legendary world buildings are more expensive and more impactful. The same goes for their greater buildings."). Each: the building, then Great, then what a Great one gives the planets beside it (Foundry, Bastion) or takes from all the others (Relay).
// Foundry: multiplies what the trait earns. Gardens, Observatory: so much a year. Arsenal: Strike. Bastion: Health on top. Relay: the share of their Strength that the planets beside it lend it; nobody loses what it lends, and a Great one is never worse than a plain one (Brian, 2026-12-29).
export const WORKS = {
  common: { foundry: [.25, .4, .2], gardens: [4, 10], observatory: [5, 12], arsenal: [.5, .95], bastion: [1.1, 2.25, .3], relay: [.22, .22, .09] },
  rare: { foundry: [.35, .55, .3], gardens: [5, 14], observatory: [6, 16], arsenal: [.7, 1.25], bastion: [1.5, 3, .4], relay: [.3, .3, .12] },
  legendary: { foundry: [.45, .75, .4], gardens: [7, 19], observatory: [8, 21], arsenal: [.95, 1.65], bastion: [2, 4, .55], relay: [.4, .4, .16] },
};
// SITE: what a building and making it Great cost by the rarity of the world, whatever else you own. on: 0 plays the older rule: every building as on a rare world, 48 and 115, and dearer with everything you own. lost: a planet you give up takes its building with it (Brian, 2026-12-30: "It can be a sunk cost to give up a planet that you put a building on"); 0: it moved to the new planet, as its moon still does.
export const SITE = { on: 1, lost: 1, common: [80, 290], rare: [115, 390], legendary: [160, 540] };
export const siteOf = (w) => (SITE.on ? w.rarity : 'rare');
export const worksOf = (b, w) => WORKS[siteOf(w)][b];
export const ADDS = { gardens: 'food', observatory: 'science' };   // the resource such a building makes
// What a building does on a world of this rarity, in words.
export function buildLine(b, w, great = false) {
  const [a, g, o] = worksOf(b, w), x = 1 + (great ? g : a), more = x === 2 ? 'twice as much' : x === 3 ? 'three times as much' : x === 4 ? 'four times as much' : x === 5 ? 'five times as much' : x === 2.5 ? 'two and a half times as much' : `${+x.toFixed(2)} times as much`;
  if (b === 'foundry') return great ? `It earns ${p(g)} more on top of everything, and the planets beside it earn ${p(o)} more` : `This planet earns ${p(a)} more, on top of everything`;
  if (ADDS[b]) return `+${great ? g : a} ${RES[ADDS[b]].name} a year`; if (b === 'arsenal') return great ? `It strikes ${p(g)} harder, and hits every enemy planet` : `This planet strikes ${p(a)} harder`;
  if (b === 'bastion') return great ? `It has ${more} Health, and the planets beside it ${p(o)} more` : `It has ${more} Health`; return great ? `The planets beside it still lend it ${p(g)} of their Strength, and all your other planets ${p(o)}` : `The planets beside it lend it ${p(a)} of their Strength`;
}
// The calling of your capital: chosen once, in year `from`, then raised four times for Energy. Everything it does grows with the people living in the capital. per: how much for each person, level by level.
export const CALL = { from: 22, cost: [0, 130, 300, 600, 1100] };
export const CALLINGS = {
  market: { name: 'Exchange', res: 'energy', side: 'eco', per: [.8, 1.5, 2.4, 3.6, 5.2], line: (v) => `${v} Energy a year for each person in your capital` },
  granary: { name: 'Granary', res: 'food', side: 'eco', per: [.8, 1.5, 2.4, 3.6, 5.2], line: (v) => `${v} Food a year for each person in your capital` },
  academy: { name: 'Academy', res: 'science', side: 'eco', per: [.7, 1.3, 2.1, 3.1, 4.5], line: (v) => `${v} Science a year for each person in your capital` },
  court: { name: 'Court', res: 'prestige', side: 'eco', per: [.6, 1.1, 1.8, 2.7, 4], line: (v) => `${v} Prestige a year for each person in your capital` },
  arms: { name: 'War Council', res: 'strike', side: 'war', per: [.02, .04, .07, .11, .16], line: (v) => `All your planets strike ${p(v)} harder for each person in your capital` },
  shield: { name: 'Citadel', res: 'wall', side: 'war', per: [.025, .05, .085, .13, .19], line: (v) => `All your planets have ${p(v)} more Health for each person in your capital` },
};
// Rare and legendary worlds were 70 and 130 until 2026-12-27 (Brian: good worlds cost too little for Energy to matter). The Heart is priced as a legendary world.
// climb: for every 100 Energy of worlds you have taken in this game, counted at the price here and not at what you paid, the next world costs this share more (Brian, 2026-12-30: "planet prices increase by 10% per 100 gold you spend on planets", his example to start from). A world you give up still counts, the Heart counts as a legendary one, the world you begin with counts for nothing. 0 plays the older rule: everything you own, buildings too, makes the next world 12% dearer (more).
export const PRICE = { common: 34, rare: 84, legendary: 182, build: 48, great: 115, more: 1.12, start: 36, climb: .5 };
export const FOES = { calm: { name: 'Calm', line: 'Room to look around', ease: 1.1, boost: [0, .1] }, even: { name: 'Tough', line: 'They keep up with you', ease: 1, boost: [0, 0], was: { ease: .9, boost: [.15, .6] } }, fierce: { name: 'Fierce', line: 'They mean to win', ease: .95, boost: [.07, .22], was: { ease: .75, boost: [.35, 1.1] } } };  // how hard the rivals play: what they pay beside you, and how much more they earn at the start and from year 60 on (even between); Tough plays on equal terms with you; was: the same for the rivals of the game as Brian scored it (?rivals=old)
export const HULL = { common: 150, rare: 185, legendary: 235, mend: .25 };  // Health; share mended by itself in a year
export const TECH = { first: 18, more: 1.35, tier: 3 };      // Science for the first technology, how much more each time, and after how many the strong ones appear
export const TRAVEL = { speed: 14, probe: 30, probes: 2, see: 2 };
// How your probes work, chosen once at the start. auto: they look for work by themselves and take no orders; count: how many, if not the usual two; speed: times the usual; straight: they leave the lanes; see: how far they look; pay: what each world they reveal brings, at first and more for each year; comet: how much more a comet gives.
export const PROBES = {
  path: { name: 'Pathfinders', line: 'Three of them, and they explore by themselves', more: 'Three probes instead of two. They find unknown worlds, beacons and comets on their own, and you never give them an order.', auto: true, count: 3, speed: 1, see: 1, comet: 1 },
  leap: { name: 'Leapers', line: 'They fly straight, off the lanes', more: 'Any place in a straight line, 15% faster, and they see one place further. They wait for your orders.', straight: true, speed: 1.15, see: 2, comet: 1 },
  mine: { name: 'Prospectors', line: 'They bring something home', more: 'Every world they reveal pays Energy, more each year, and comets they catch give 40% more. They wait for your orders.', speed: 1, see: 1, pay: [5, .35], comet: 1.4 },
};
export const FIGHT = { step: .05, longest: 40, tireFrom: 16, tire: .1, pace: 15, dark: 3.5, won: .8, back: .5, truce: 6, chase: 1.3, spoils: 14, each: 6, share: .2, more: .06, top: .35, reach: 5, near: 7.5, meet: true, hold: true, gain: 2, direct: 2 };   // the seconds in which every fight moves on, the real one and every trial fight alike, because a coarser step can turn a close one (year 87.5 of Brian's game, 2026-12-28); seconds a fight can last; from when every hit grows harder, and how fast; pace: Health is raised for both sides so that hard hitters still need about this many seconds; years a planet stays dark for the loser and for the winner; its Health when it returns; years the two who fought leave each other alone, and raiders leave the loser alone; how much faster a system flies while it chases; Energy for winning and for each planet put out; share of the loser's Prestige that changes hands, how much more for each time the loser has as much as the others have on average, and at most; reach: how near raiders attack; near: how near two systems fight, whoever they are; meet: any two in that range fight, chased or not, and everybody minds it on their way (Brian, 2026-12-28; off: only a chaser gets a fight); hold: a chase outlives a fight its owner wins against somebody else (the same day); gain: within how many places of its prey, along the lanes, a chaser gets its extra speed (Brian, 2026-12-28; until then it had it at any distance: 99); direct: who chases by the shortest way to where its prey is now (Brian, 2026-12-29): 2 everybody, 1 the first player only, 0 nobody
export const RAID = { from: 4, every: 6, speed: 9, eyes: 42, match: { keep: .93, roam: [.35, .9], camp: .55, legend: .72, heart: .72 }, power: [5, .1], hull: [80, 1.6], size: [1, 24], camp: .85, legend: 1.6, old: 34, heart: 1.9, prize: [14, .7], theft: .2 };
// Strong raiders at the edge of the map, each in front of a legendary world nobody has seen (Brian, 2026-12-30). on: false turns all of it off, and nothing else in a game changes (scripts/galaxy4-same.mjs). from, every: the year the first appear, and years between two; count: how many in a game (one place in each sector, so five at most for each row of places; a size of the map may say otherwise); share: how strong they are when they appear, as a share of the Strength of the middle one of the five systems, never changed afterwards; planets: how many more than a camp of that year; free: the world costs whoever beats them nothing; keep: years in which only the winner can take it.
export const ELITE = { on: true, from: 50, every: 4, count: 5, share: 1, planets: 2, free: false, keep: 0 };
// What a raider camp holds, seen on its card before you attack. Each sector gets five different ones. [at first, more for each year]
export const LOOT = { moon: null, energy: [26, 1.5], science: [14, 1.1], prestige: [12, 1.3], people: [2, .035], maps: [3, 0] };
export const ROAMERS = ['energy', 'science', 'prestige', 'food'];   // what a band of raiders on the move carries besides its Energy, one of these at random
export const LOOSE = [8, .5];        // how much of that
export const MAP = { size: 153, home: 125, sector: 42, gap: 14.2, planets: { common: 10, rare: 2 }, camps: 5, moons: 4, wrecks: 4, beacons: 3, wreck: [12, 24], hidden: ['legendary', 'rare', 'rare', 'common', 'common'] };   // five equal sectors; per sector: how many of each, plus one legendary world with rumours and one more place, which holds one of these in each sector
export const DUST = [{ year: 30, common: 2, rare: 1 }, { year: 46, common: 1, hidden: 1 }, { year: 62, common: 2 }];   // dust clouds: which worlds of each sector stay hidden until which year, so that there is something to find all game
export const COMET = { from: 9, every: 1.7, life: 8, most: 7, gives: { energy: [48, 4.5], science: [36, 3.6], prestige: [30, 4.8] } };   // comets: first year, years between two, years each one stays, how many at once, and what the first probe or system there gets: so much, and more for each year of the game (three times what it was until 2026-12-28, Brian)
// The two sizes of the map, chosen on the start page. Standard is the game as Brian scored it, but for the prices of 2026-12-27, and says nothing of its own here: it takes MAP, DUST, COMET, RAID and TRAVEL as they stand. Anything a size does say counts for that size only. slots: more places of each sector, each a list that is dealt round the five; apart: the least jumps from a home to a legendary world among them; hush: how many legendary worlds nobody speaks of, at least; reach: how far out a legendary world may lie; speed: how fast systems fly, times the usual; raid, bands, comet, comets: years between two raids and two comets, and how many at once.
export const SIZES = {
  standard: { name: 'Standard', line: '211 places', map: MAP, dust: DUST },
  large: { name: 'Large', line: '256 places, more rare worlds', map: { ...MAP, sector: 51, size: 169, home: 138, reach: 152, apart: 4, hush: 3, planets: { common: 9, rare: 4 }, slots: [Array(5).fill('legendary')], camps: 6, moons: 5, wrecks: 5, beacons: 4 }, dust: [{ year: 30, common: 2, rare: 1 }, { year: 46, common: 1, rare: 1, hidden: 1 }, { year: 62, common: 2 }], raid: 5, bands: 12, comet: 1.4, comets: 9,
    foes: { fierce: { ease: .925, boost: [.105, .33] } } }, // foes: Large gives a good player more to take, so Fierce keeps 30% of its old bonuses there and not 20% (Brian, 2026-12-26). Otherwise a fifth bigger, found in simulated games on 2026-12-26 (scripts/galaxy4-maps.mjs)
};
export const RIVALS = [{ id: 1, name: 'The Vanth', color: '#ff7ac8' }, { id: 2, name: 'The Orrery', color: '#c6f06a' }, { id: 3, name: 'The Cael', color: '#ff9a4d' }, { id: 4, name: 'The Ninefold', color: '#7fb4ff' }];
export const SIDES = RIVALS.length + 1;
export const BUILDS = {
  heat: 'Goes through armour. Hit hard and fast before it adds up.', cold: 'Harder to hurt the longer it lasts. Burn goes straight through it.', water: 'It outlasts you. A few big blows beat it, small ones do not.', light: 'One charged planet does most of the work. Put that one out.', shadow: 'Many strikes, each of them small. Armour holds against it.',
};

export const ONES = { trophy: .09, crown: .3, thorn: .3, phoenix: .6, bloom: 8,
  temper: .06, haven: 2, renown: .05, swell: .03, winters: [.02, .8], tribute: .35 };   // the unique traits of the worlds added for variety: Strike for every fight won, the share of the others' Strike your outermost planet gets, the share of damage thrown back, the Health a planet returns with, and what every birth brings. Of 2026-12-28, each of which adds to the others and never multiplies: Strike for each Fire and each Ice planet, how many times each person counts for Health, Strike for each Prestige planet, earnings for each technology, Strike for each year a planet is yours and the most of it, and the share of a planet's Prestige it also earns in Energy and Science

// How the rivals of Tough and Fierce think (wits.js).
export const WITS = {
  bill: 1,   // a world taken while it saves for a better one has to bring at least this share of what that one brings for each Energy, counting what it adds to that one's price
  mid: 20, from: 10, save: 8, legendary: [2, 1.5], rare: [1.2, .9], few: .12, hold: .6,   // no sitting on commons: from which year; years it is ready to save for such a world; what a legendary and a rare one count at least, if they fit and if they do not; how much of everything a swap of a common may cost; how much less another common counts
  up: 1.1, pull: .5, lose: .15,                    // the swap rule: least gain in Strength, how much it counts, and how much of everything else it may cost
  early: 20, ahead: 10, prestige: .3,              // the early game: until when, how many years ahead it judges, and what Prestige counts
  late: 66, end: 15, war: 1.3, arm: 1.15, dare: .05, far: 200, rest: .45, give: .3,   // late: combat first, and the last years; how much more strength counts; least gain for rebuilding; margin of a fight worth starting; how far it goes for one; how whole it has to be; how much of everything else a stronger planet may cost by then
  cross: [61, 8], worth: .7,   // late, Tough and Fierce: from when on a rival begins a chase however far away (Brian, 2026-12-28): the earliest year and how many years later at most, drawn for each rival of each game (crossFrom in wits.js); and what a chase of more than seven years has to bring: for each year on the way this share of the Prestige its own planets and capital make in a year, or those of the average system if that is more
  elite: [.3, .2], behind: 1.8, away: 160,   // strong raiders: what the unknown legendary world behind them counts, next to everything the system has, with a free ring and with none (measured: .2 to .4 on the average, up to 1 for the best of them); how much more for a rival that is not leading, because it needs the luck; and how far from the leader, in places on the map, the goal counts in full for it
  decide: 48, again: 4, before: 1, clear: 1.5, hearts: 'B', heart: { A: { clear: .9, close: .4, weak: .1 }, B: { clear: .95, close: .55, weak: .2 }, C: { clear: 1, close: .75, weak: .35 } },   // the Heart: year of the draw, years until those who stayed away are asked again, years there before it opens, what clearly stronger is, and the chances
};
