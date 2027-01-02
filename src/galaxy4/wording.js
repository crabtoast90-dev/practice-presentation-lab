// What a player reads, in Kelly's words (2027-01-01; the rules they are written by and the list of words: WORDING-galaxy4.md). Every line about a technology, a set, a keyword, a Unique, a building, an element, a resource or the capital stands here and nowhere else, and every number in it comes from the rules.
// The words before stay where they were (data.js, tech.js, words.js, card.js): the documents written from the data use them, and the page does too as soon as an old rule is played (?earn=old, ?elements=old and the like), because these lines only tell the rules of today. That is NOWADAYS.
// A line may take N, the numbers a system has now (numbersOf in works.js), so that a player only ever sees the amount he has. Without N it tells those of a system with nothing that changes them.
import { BARRAGE, BONUS, CALL, CALLINGS, EARN, HEART_IS, HOME, homeBase, KINDS, moreOf, NEXT, ONES, POP, RES, SAME, SETS, SIX, TWO, WORKS, SHARES } from './data.js';
import { BACK, FIRE, HITS, ICE, LIGHT, SHADOW, WATER } from './elements.js';
import { MORE, techBy } from './tech.js';

const pc = (v) => `${+(v * 100).toFixed(v * 100 % 1 > .04 && v < .1 ? 1 : 0)}%`, nr = (v) => +(+v).toFixed(2), th = (n) => `${n}${{ 1: 'st', 2: 'nd', 3: 'rd' }[n] ?? 'th'}`, secs = (s) => (s === .5 ? 'half a second' : s === 1 ? 'a second' : `${s} seconds`);
export const NOWADAYS = !BACK.length && HITS && ICE.freeze === .5 && ICE.rest > 0 && !!WATER.all && !!WATER.part && !!WATER.idle && LIGHT.hold > 1 && MORE.on && EARN.all && SAME.on && BONUS.times && POP.apart;
// What a system has that nothing has changed yet.
export const PLAIN = { pass: FIRE.pass, every: ICE.every, hit: ICE.hit, heal: WATER.put, fast: WATER.fast, charge: LIGHT.one - 1, hold: LIGHT.hold, give: 1, reach: SHADOW.reach, echo: SHADOW.bounce, each: POP.each, home: HOME, heart: homeBase({ prism: 1 }), base: HOME, bounceCharge: LIGHT.one, burn: 1, year: 0, got: (k, v) => v };
const pass0 = (N) => N.pass0 ?? N.pass, fast0 = (N) => N.fast0 ?? N.fast, hold0 = (N) => N.hold0 ?? N.hold, got = (N, k, v) => Math.round((N.got ?? PLAIN.got)(k, v));
const enemies = (n) => (n > 4 ? 'every enemy planet' : n > 1 ? `the next ${n} enemy planets` : 'the next enemy planet');

// ---- The technologies, by id. Each ends with a full stop.
const T = {
  kindling: () => `Your Burn is ${pc(techBy.kindling.fx.burn)} stronger.`, wildfire: () => quick('wildfire'), flashover: (N) => `When an enemy planet is knocked out, ${pc(pass0(N) + FIRE.flash)} of its Burn moves to the next one.`,
  temper: () => `Your Ice planets give ${1 + ICE.temper === 2 ? 'twice' : `${1 + ICE.temper} times`} as much Armor.`, glacier: () => `All your planets start combat with Armor equal to ${pc(ICE.plates)} of their Health.`, shatter: () => `Every ${th(ICE.every - ICE.crack)} Ice hit shatters.`,
  wells: () => `Your healing is ${pc(techBy.wells.fx.mend)} stronger.`, undertow: () => quick('undertow'), flood: (N) => `Planets you heal attack ${pc(fast0(N) + WATER.flood)} faster.`,
  lenses: () => quick('lenses'), focus: () => `Hits that use a Charge are ${pc(techBy.focus.fx.charge)} stronger.`, dawn: () => `All your planets start combat with 1 Charge. Your Light planets have ${pc(techBy.dawn.fx.el[1])} more Strike.`,
  resonance: () => `Your Echoes are ${pc(SHADOW.echo)} stronger.`, nightfall: () => quick('nightfall'), chorus: () => 'Your Echoes bounce to 1 more enemy planet.',
  hulls: () => `All your planets have ${pc(techBy.hulls.fx.hull)} more Health.`, guns: () => `All your planets have ${pc(techBy.guns.fx.strike)} more Strike.`, sling: () => `In combat, your planets attack ${pc(techBy.sling.fx.spin)} faster for every second that passes.`, ambush: () => `Your planets attack twice as fast for the first ${techBy.ambush.fx.ambush} seconds of combat.`,
  collectors: () => earn('collectors'), irrigation: () => earn('irrigation'), archives: () => earn('archives'), fame: () => earn('fame'),
  bulk: () => `Buildings and their upgrades cost ${pc(techBy.bulk.fx.cheap)} less.`, bank: () => `For every ${nr(1 / techBy.bank.fx.bank)} Energy you earn, you also get 1 Prestige.`,
  settlers: () => `Planets you capture come with ${techBy.settlers.fx.settle} extra people. If you replace a planet, you keep whichever population is bigger.`, metropolis: () => `Planets with 10 or more people earn ${pc(techBy.metropolis.fx.metro)} more of every resource (capital included) and have ${pc(techBy.metropolis.fx.metro)} more Strike in combat.`,
  survey: (N) => `Each planet you reveal gives ${got(N, 'science', Math.round(6 + N.year * .5))} Science. Goes up by 1 every 2 years.`, theory: () => `You earn ${pc(techBy.theory.fx.theory)} more of every resource for each technology you have.`,
  heralds: (N) => `Each fight you win gives ${got(N, 'prestige', Math.round(10 + N.year))} Prestige. Goes up by 1 every year.`, monuments: () => `Each Upgraded building earns ${techBy.monuments.fx.monument} Prestige a year.`,
  drive: () => `Your system travels ${pc(techBy.drive.fx.speed - 1)} faster.`, capital: () => `Your capital earns ${pc(techBy.capital.fx.capital)} more of every resource a year.`, terraform: (N) => `Planets on a ring that matches their climate get +${pc((N.base ?? HOME) + techBy.terraform.fx.home)} resources.`, arcology: () => `You earn ${pc(techBy.arcology.fx.all)} more of every resource.`,
  // the 23 of 2027-01-01, in the same words; Kelly has not seen these (WORDING-galaxy4.md)
  tinder: () => `Enemy planets start combat with Burn equal to ${pc(techBy.tinder.fx.tinder)} of their Health.`, draft: () => 'When an enemy planet is knocked out, all your Fire planets attack right away.',
  snap: () => 'In each fight, the first hit of each of your Ice planets shatters.', shards: () => `When a hit shatters, neighboring enemy planets also get hit, at ${pc(techBy.shards.fx.shard)} strength.`,
  tide: (N) => `All your planets attack ${pc(N.fast)} faster for the first ${techBy.tide.fx.tide} seconds of combat.`, wind: (N) => `In each fight, the first time one of your planets drops below ${pc(MORE.low)} Health, it heals ${pc(techBy.wind.fx.wind * (N.mended ?? 1))} and attacks ${pc(N.fast)} faster for ${WATER.last} seconds.`,
  overcharge: (N) => `Your Light planets give ${1 + techBy.overcharge.fx.give} Charges at a time. Max Charges: ${hold0(N) + techBy.overcharge.fx.hold}.`, lightspeed: () => `Your planets attack ${pc(techBy.lightspeed.fx.rush)} faster while they have a Charge.`,
  afterimage: () => 'Your Shadow planets attack as soon as combat starts.', twin: () => `Each time a Shadow planet attacks, it attacks a second time at ${pc(techBy.twin.fx.twin)} strength.`,
  prospectors: (N) => `Each planet you reveal gives ${got(N, 'energy', grow(MORE.prospect, N))} Energy. Goes up by ${nr(MORE.prospect[1] * 10)} every 10 years.`, patrons: () => `Each building or upgrade you buy also gives Prestige, equal to ${pc(MORE.patron)} of its price.`,
  census: (N) => `Each time a person is born, gain ${got(N, 'science', grow(MORE.census, N))} Science. Goes up by 1 every ${nr(1 / MORE.census[1])} years.`, jubilee: () => `Every ${MORE.jubilee.every} years, each of your planets gains ${MORE.jubilee.people} people.`,
  field: (N) => `Each fight you win gives ${got(N, 'science', grow(MORE.field, N))} Science. Goes up by ${nr(MORE.field[1] * 2)} every 2 years.`, breakthrough: () => `Every ${th(MORE.free)} technology you learn is free.`,
  wonders: () => `Each of your legendary planets earns ${techBy.wonders.fx.wonder} Prestige a year.`, pageants: () => `Each set bonus you have earns ${techBy.pageants.fx.pageant} Prestige a year.`,
  salvage: (N) => `Each time you beat raiders, gain ${got(N, 'energy', grow(MORE.salvage, N))} Energy. Goes up by ${nr(MORE.salvage[1] * 2)} every 2 years.`, catchers: () => `Comets give you ${MORE.comets === 2 ? 'twice' : `${MORE.comets} times`} as much.`,
  veterans: () => `All your planets have +${pc(techBy.veterans.fx.vet)} Strike for each fight you've won this game, up to +${pc(MORE.vets)}.`, watch: () => `Planets you've owned for ${MORE.watch.years} years earn ${pc(MORE.watch.earn)} more of every resource and have ${pc(MORE.watch.strike)} more Strike.`,
  master: () => 'Upgrading a building costs 20% less, and raises your building prices 20% less.', // four first prices, not five, in both
};
const quick = (id) => `Your ${KINDS[techBy[id].fx.quick[0]].name} planets attack ${pc(techBy[id].fx.quick[1])} faster.`, earn = (id) => `You earn ${pc(techBy[id].fx.earn[1])} more ${RES[techBy[id].fx.earn[0]].name}.`, grow = (q, N) => Math.round(q[0] + q[1] * N.year);
export const TECH_LINES = T, techLine = (t, N = PLAIN) => (NOWADAYS && T[t.id] ? T[t.id](N) : `${t.line}.`);
// Technologies whose line already tells what they come to today.
export const TOLD = new Set(NOWADAYS ? ['survey', 'heralds', 'prospectors', 'census', 'field', 'salvage'] : []);

// ---- Two, four and six of a kind
const S = {
  heat: () => [`Your Burn is ${pc(TWO.el)} stronger.`, `When an enemy planet is knocked out, ${pc(FIRE.four)} of its Burn moves to the next one.`, `When an enemy planet is knocked out, ${FIRE.six === 1 ? 'all' : pc(FIRE.six)} of its Burn moves to the next one.`],
  cold: () => [`Your Ice planets give ${pc(TWO.el)} more Armor.`, `Hits that shatter are ${ICE.four} times as strong.`, `Your Ice hits also deal damage equal to ${nr(ICE.share * 100)}% of all your Armor.`],
  water: () => [`Your healing is ${pc(TWO.el)} stronger.`, `Planets you heal attack ${pc(WATER.four)} faster.`, `When a Water planet attacks, it also heals all your other planets for ${WATER.all === .5 ? 'half' : pc(WATER.all)} as much. They attack ${pc(WATER.four * WATER.all)} faster.`],
  light: () => [`Your Light planets have +${pc(TWO.light)} Strike.`, `Each Charge makes a hit ${pc(LIGHT.four - 1)} stronger.`, `Your Light planets give Charges to all your other planets, not just neighboring ones. Max Charges: ${LIGHT.six}.`],
  shadow: () => [`Your Echoes bounce to ${enemies(SHADOW.two)}, at ${pc(SHADOW.pair)} strength.`, `Your Echoes bounce to ${enemies(SHADOW.more)}.`, 'Your Echoes bounce to every enemy planet.'],
  energy: () => [`You earn ${pc(moreOf('energy', 1))} more Energy.`, ...SIX.cost.map((v) => `Planets and buildings cost ${pc(1 - v)} less.`)],
  food: () => [`You earn ${pc(moreOf('food', 1))} more Food.`, ...[TWO.fold, SIX.fold].map((v) => `Each person adds ${pc(v)} resources, Strike and Health.`)],
  science: () => [`You earn ${pc(moreOf('science', 1))} more Science.`, 'Gain 1 extra technology to choose from.', 'When you pick a technology, you also get a random one from the other choices.'],
  prestige: () => [1, 2, 3].map((n) => `You earn ${pc(moreOf('prestige', n))} more Prestige.`),
};
export const setLines = (k) => (NOWADAYS ? S[k]() : SETS[k].map((t) => `${t}.`));

// ---- The notes that open on a word. v: the amount that stands beside the word. null: the word has no note of today's (then words.js has it).
const with_ = (v, t) => (v == null ? '' : ` ${t}`), N0 = PLAIN;
const K = {
  strike: () => ['Strike', 'Damage dealt per hit. Planets closer to your star attack more often.'],
  burn: (N) => ['Burn', `Damage every second from Fire hits. Ignores Armor and slowly fades. When the planet is knocked out, ${pc(N.pass)} of its Burn moves to the next one.`],
  armour: () => ['Armor', 'Ice planets put Armor on your outermost planet. Damaged before Health, ignored by Burn.'],
  mending: (N) => ['Healing', `When a Water planet attacks, it also heals your planet with the lowest % Health, for ${pc(N.heal)} of its Strike. That planet attacks ${pc(N.fast)} faster for ${WATER.last} seconds.`],
  charge: (N) => ['Charge', `Each time a Light planet hits, neighboring planets gain ${N.give > 1 ? `${N.give} Charges` : 'a Charge'}. A planet's next hit uses all its Charges and is ${pc(N.charge)} stronger for each one. Max Charges: ${N.hold}.`],
  echo: (N) => ['Echo', `When a Shadow planet hits, the hit bounces to ${enemies(N.reach)}${N.reach > 4 ? '' : ' inward'} at ${pc(N.echo)} strength. Everything the hit does carries over.`],
  all: () => ['Barrage', `Hits all enemy planets at once. Each takes less damage the more there are, from 100% with one planet down to ${pc(Math.max(BARRAGE.least, 1 / Math.sqrt(6)))} with six. Burn and bonus damage carry over.`],
  quick: (N, v) => ['Haste', `Attacks ${v ? `${v}% ` : ''}faster.`], whirl: (N, v) => ['Frenzy', `Attacks ${v ? `${v}% ` : ''}faster for every second of combat.`], grow: (N, v) => ['Growth', `Gains ${v ? `${v}% ` : ''}Strike each time it attacks. Resets after combat.`],
  grudge: (N, v) => ['Revenge', `Has ${v ? `${v}% ` : ''}more Strike for each of your planets that's knocked out.`], surge: (N, v) => ['Rally', `All your planets attack ${v ? `${v}% ` : ''}faster for each one that's knocked out. Stops if this planet is knocked out.`], rage: (N, v) => ['Rage', `Gains Strike as it loses Health${v ? `, up to ${v}% more` : ''}.`],
  health: () => ['Health', "A planet's total hit points. Armor takes damage first, but Burn ignores Armor. Heals on its own between fights."], strength: () => ['Strength', "Your system's total combat power at full Health."],
  beside: () => ['Neighboring', NEXT.on ? "The planets on the very next ring inward and outward. An empty ring or a knocked out planet breaks the link." : "The next planet inward and the next one outward. Empty rings between them don't matter."], home: (N) => ['At home', `On a ring that matches its climate. Gets +${pc(N.home)} resources.`],
  shatter: (N) => ['Shatter', `Every ${th(N.every)} Ice hit is ${N.hit} times as strong and freezes the planet it hits for ${secs(ICE.freeze)}. All your Ice planets share one count.`],
};
export const noteOf = (k, N, v) => (NOWADAYS ? K[k]({ ...N0, ...N }, v) : null), NOTES = Object.keys(K);
// What a power does, in the few words that stand beside it on a card.
export const powerTold = (k, v) => { const t = K[k](N0, v)[1].replace(/ (Burn and bonus damage carry over|Resets after combat|Stops if this planet is knocked out)\.$/, ''); return k === 'all' ? 'hits all enemy planets at once' : t.replace(/\.$/, '').replace(/^[A-Z]/, (c) => c.toLowerCase()); };

// ---- The Uniques, one line each, the same on the card and under Details
const U = {
  trophy: () => `All your planets have +${pc(ONES.trophy)} Strike for each fight you've won this game.`, crown: () => `Your outermost planet gains ${pc(ONES.crown)} of the Strike of all your other planets.`, thorn: () => `Your outermost planet reflects ${pc(ONES.thorn)} of damage from hits.`, phoenix: () => `In each fight, your first planet to get knocked out instantly revives with ${pc(ONES.phoenix)} Health.`, bloom: () => `Each time a person is born, gain ${ONES.bloom} Prestige and ${ONES.bloom} Science.`,
  temper: () => `All your planets have +${pc(ONES.temper)} Strike for each Fire or Ice planet you own.`, haven: (N) => `Each person adds ${pc(N.each * ONES.haven)} Health.`, renown: () => `All your planets have +${pc(ONES.renown)} Strike for each Prestige planet you own.`, swell: () => `You earn ${pc(ONES.swell)} more of every resource for each technology you know.`, winters: () => `Each of your planets gains +${pc(ONES.winters[0])} Strike for every year you've owned it, up to +${pc(ONES.winters[1])}.`,
  tribute: () => `Your Prestige planets also earn Energy and Science, each equal to ${pc(ONES.tribute)} of their Prestige${SHARES.on ? '' : ' before bonuses'}.`, double: () => 'Each element and resource you own counts as 1 extra planet toward its set bonuses.', gate: () => 'All your planets count as neighboring planets, except for Relays.', deep: () => `Your Echoes bounce to 1 more enemy planet, at ${pc(SHADOW.full)} strength.`, eclipse: (N) => `Your Echoes are ${nr(N.bounceCharge)} times as strong.`,
  steam: () => `${pc(FIRE.steam)} of your Burn's damage also heals your planet with the lowest % Health.`, nofade: () => 'Your Burn never fades.', homely: () => "Each of your planets that's at home earns an extra 2.5 Prestige a year.", crowd: () => `You earn ${pc(ONES.crowd)} more of every resource for each person in your system.`, levy: (N) => `Each person adds ${pc(N.each * 2)} Strike.`, chain: () => (NEXT.on ? 'When a planet uses a Charge, the neighboring planet inward gains 1.' : 'When a planet uses a Charge, the next planet inward gains 1.'), pulse: () => 'When a Water planet heals one of your planets, that planet gains a Charge.', prism: (N) => (HEART_IS.step ? 'Your planets are always at home. Set bonuses need fewer planets: 1 for the two bonus, 2 for the four, 4 for the six.' : `All your planets are at home on any ring, and get +${pc(N.heart)} resources for it.`),
};
export const UNIQUES = Object.keys(U), uniqueLine = (r, N) => (NOWADAYS && U[r] ? U[r]({ ...N0, ...N }) : null);

// ---- Elements and resources, a few sentences each. whole: on How to play, which also tells what a note leaves out.
const E = {
  heat: (N) => `Fire hits leave Burn, which deals damage every second. It ignores Armor and slowly fades. When the planet is knocked out, ${pc(N.pass)} of its Burn moves to the next one.`,
  cold: (N) => `Every Ice hit puts Armor on your outermost planet. Every ${th(N.every)} Ice hit shatters: it's ${N.hit} times as strong and freezes the planet it hits for ${secs(ICE.freeze)}.`,
  water: (N, whole) => `When a Water planet attacks, it also heals your planet with the lowest % Health. That planet attacks ${pc(N.fast)} faster for ${WATER.last} seconds.${whole ? ' If no planet is hurt, a random one attacks faster instead.' : ''}`,
  light: (N) => K.charge(N)[1], shadow: (N) => K.echo(N)[1],
};
export const elementLine = (k, N, whole = false) => (NOWADAYS ? E[k]({ ...N0, ...N }, whole) : KINDS[k].line);
const R = { energy: 'Buys planets and buildings.', food: 'Grows your population. More people means more resources, Strike and Health.', science: 'Unlocks new technologies.', prestige: 'Your score. The most after 90 years wins.' };
export const resLine = (k) => (NOWADAYS ? R[k] : RES[k].line);
// How a rival fights, in one line beside the name of its build. Kelly has not seen these.
const B = { heat: 'Their Burn ignores Armor, and moves to your next planet when one is knocked out.', cold: 'They put Armor on their outermost planet, and some of their hits shatter.', water: 'They heal during combat, and healed planets attack faster.', light: 'Their Light planets give Charges to neighboring planets, whose next hits are stronger.', shadow: 'Their hits bounce to the planets behind your outermost one.' };
export const styleLine = (k, was) => (NOWADAYS && B[k] ? B[k] : was);

// ---- Buildings. Upgraded: what the rules call Great.
export const upped = (p, name) => (p.great ? `${SAME.on ? 'Upgraded' : 'Great'} ${name}` : name);
const W = {
  foundry: (a, g) => `Planet earns ${pc(a)} more resources. Upgraded: ${pc(g)} more.`, gardens: (a, g) => `+${a} Food a year. Upgraded: +${g} Food a year.`, observatory: (a, g) => `+${a} Science a year. Upgraded: +${g} Science a year.`,
  arsenal: (a, g) => `Planet has +${pc(a)} Strike. Upgraded: +${pc(g)} Strike and gains Barrage. If it already has Barrage, each enemy planet takes ${pc(BARRAGE.twice - 1)} more damage.`, bastion: (a, g) => `Planet has +${pc(a)} Health. Upgraded: +${pc(g)} Health.`,
  relay: (a, g) => (NEXT.on ? `When this planet attacks, the neighboring planet inward also attacks, at ${pc(a)} strength. Upgraded: the neighboring planets inward and outward both attack, at ${pc(g)} strength. Relays don't trigger other Relays.` : `When this planet attacks, the next planet inward also attacks, at ${pc(a)} strength. Upgraded: the next planets inward and outward both attack, at ${pc(g)} strength. Relays don't trigger other Relays.`),
};
export const buildingLine = (b) => W[b](...WORKS[b]);

// ---- The capital's specializations
const C = { market: ['Free Market', (v) => `Earns ${v} Energy a year`], granary: ['Agrarian State', (v) => `Earns ${v} Food a year`], academy: ['Technocracy', (v) => `Earns ${v} Science a year`], court: ['Monarchy', (v) => `Earns ${v} Prestige a year`], arms: ['Military State', (v) => `All your planets have ${pc(v)} more Strike`], shield: ['Protectorate', (v) => `All your planets have ${pc(v)} more Health`] };
export const callName = (k) => (SAME.on ? C[k][0] : CALLINGS[k].name), callLine = (k, v) => (SAME.on ? C[k][1](v) : CALLINGS[k].line(v)), CALL_TO = 20 + CALL.every * (CALLINGS.market.by.length - 1);

// ---- Why a number is what it is. The rules (core.js) name their reasons in their own words, which the night's tables and the logs read too; here they become the page's.
const WAS = new Map(Object.keys(C).map((k) => [CALLINGS[k].name, C[k][0]])), NUMBER = { two: 2, four: 4, six: 6 }, ONE = new Set([...Object.values(KINDS), ...Object.values(RES)].map((q) => q.name)), SAID = { 'its years with you': "years you've owned it", 'a Great building, by technology': 'an Upgraded building, by Monuments', 'a legendary world, by Wonders': 'a legendary planet, by Wonders', 'its Energy, by technology': 'its Energy, by The Long Loan', innermost: 'as your innermost planet', outermost: 'as your outermost planet' };
export function reason(t) {
  if (!SAME.on) return t; if (SAID[t]) return SAID[t]; if (WAS.has(t)) return WAS.get(t); let m; if ((m = /^(\w+), level/.exec(t)) && WAS.has(m[1])) return t.replace(m[1], WAS.get(m[1]));
  if ((m = /^beside (.+)$/.exec(t))) return ONE.has(m[1]) ? `a neighboring ${m[1]} planet` : `neighboring ${m[1]}`; if ((m = /^(two|four|six) (\w+)( planets)?$/.exec(t))) return `${NUMBER[m[1]]} ${m[2]} planets`; if ((m = /^(\d+) other (\w+)$/.exec(t))) return `${t} planet${m[1] === '1' ? '' : 's'}`; return t.replace(/\bGreat (?=Foundry|Gardens|Observatory|Arsenal|Bastion|Relay)/, 'Upgraded ');
}

// ---- The start page: how strong the rivals are
const F = { calm: 'Easiest. Good for learning the game.', even: 'Rivals play on equal terms with you.', fierce: 'Hardest. Rivals earn more than you.' };
export const foesLine = (k) => F[k], ordinal = th;
