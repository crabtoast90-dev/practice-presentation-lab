// The technologies: one of three at each mark of Science. tag: the trait it belongs to (an element or a resource), or null; the more of that trait you carry, the likelier it is offered. tier 2 ones appear later. Technologies make what you have stronger; only legendary worlds break a rule.
import { FIRE, HITS, ICE, NEW, OLD, SHADOW, WATER } from './elements.js';
import { EARN, HOME, LESS } from './data.js';
export const TECHS = [
  { id: 'kindling', tag: 'heat', tier: 1, name: 'Kindling', line: 'Your Burn is 50% stronger', fx: { burn: .5 } }, { id: 'wildfire', tag: 'heat', tier: 1, name: 'Wildfire', line: 'Fire planets strike 25% more often', fx: { quick: ['heat', .25] } }, { id: 'flashover', tag: 'heat', tier: 2, name: 'Flashover', line: 'When an enemy planet goes dark, its Burn jumps to the next one, twice as strong', fx: { jump: 2 } },
  { id: 'temper', tag: 'cold', tier: 1, name: 'Tempered Ice', line: 'You put up 50% more Armour', fx: { armour: .5 } }, { id: 'glacier', tag: 'cold', tier: 1, name: 'Glacier Plates', line: 'Every planet starts a fight with Armour worth 25% of its Health', fx: { plated: .25 } }, { id: 'shatter', tag: 'cold', tier: 2, name: 'Shatter', line: 'Your Armour counts for twice as much in your Ice strikes', fx: { ram: 1 } },
  { id: 'wells', tag: 'water', tier: 1, name: 'Deep Wells', line: 'Your mending is 50% stronger', fx: { mend: .5 } }, { id: 'undertow', tag: 'water', tier: 1, name: 'Undertow', line: 'Water planets strike 25% more often', fx: { quick: ['water', .25] } }, { id: 'flood', tag: 'water', tier: 2, name: 'Flood', line: 'All your mending also goes into your next strike', fx: { flood: 1 } },
  { id: 'lenses', tag: 'light', tier: 1, name: 'Great Lenses', line: 'Light planets strike 25% more often', fx: { quick: ['light', .25] } }, { id: 'focus', tag: 'light', tier: 1, name: 'Focus', line: 'Charged strikes hit 40% harder', fx: { charge: .4 } }, { id: 'dawn', tag: 'light', tier: 2, name: 'First Light', line: 'All your planets start a fight charged, and Light planets strike 40% harder', fx: { dawn: 1, el: ['light', .4] } },
  { id: 'resonance', tag: 'shadow', tier: 1, name: 'Resonance', line: 'Echoed strikes hit 25% harder', fx: { echo: .25 } }, { id: 'nightfall', tag: 'shadow', tier: 1, name: 'Nightfall', line: 'Shadow planets strike 25% more often', fx: { quick: ['shadow', .25] } }, { id: 'chorus', tag: 'shadow', tier: 2, name: 'Chorus', line: 'Every echo happens twice', fx: { chorus: 1 } },
  { id: 'hulls', tag: null, tier: 1, war: 1, name: 'Hardened Crust', line: 'All your planets have 30% more Health', fx: { hull: .3 } }, { id: 'guns', tag: null, tier: 1, war: 1, name: 'Siege Craft', line: 'All your planets strike 25% harder', fx: { strike: .25 } }, { id: 'sling', tag: null, tier: 2, war: 1, name: 'Slingshot', line: 'In a fight all your planets turn and strike 4% faster with every second', fx: { spin: .04 } }, { id: 'ambush', tag: null, tier: 2, war: 1, name: 'Ambush', line: 'For the first 6 seconds of a fight you strike twice as often', fx: { ambush: 6 } },
  { id: 'collectors', tag: 'energy', tier: 1, name: 'Star Collectors', line: 'Your planets and your capital earn 35% more Energy. What you win or find is not raised', fx: { earn: ['energy', .35] } }, { id: 'bulk', tag: 'energy', tier: 1, name: 'Bulk Orders', line: 'Buildings cost 30% less', fx: { cheap: .3 } }, { id: 'bank', tag: 'energy', tier: 2, name: 'The Long Loan', line: 'A quarter of the Energy your planets and your capital earn comes as Prestige as well', fx: { bank: .25 } },
  { id: 'irrigation', tag: 'food', tier: 1, name: 'Irrigation', line: 'Your planets and your capital earn 35% more Food', fx: { earn: ['food', .35] } }, { id: 'settlers', tag: 'food', tier: 1, name: 'Settlers', line: 'Every world you take arrives with 4 more people', fx: { settle: 4 } }, { id: 'metropolis', tag: 'food', tier: 2, name: 'Metropolis', line: 'A planet or capital with 10 people or more earns 20% more of everything, and such a planet strikes 20% harder', fx: { metro: .2 } },
  { id: 'archives', tag: 'science', tier: 1, name: 'Shared Archives', line: 'Your planets and your capital earn 35% more Science. What you win or find is not raised', fx: { earn: ['science', .35] } }, { id: 'survey', tag: 'science', tier: 1, name: 'Survey Corps', line: 'Each world you reveal brings Science, more every year', fx: { survey: 1 } }, { id: 'theory', tag: 'science', tier: 2, name: 'Applied Theory', line: 'Your planets and your capital earn 2% more of everything for each technology you have', fx: { theory: .02 } },
  { id: 'fame', tag: 'prestige', tier: 1, name: 'Famous Skies', line: 'Your planets and your capital earn 35% more Prestige. What you win or find is not raised', fx: { earn: ['prestige', .35] } }, { id: 'heralds', tag: 'prestige', tier: 1, name: 'Heralds', line: 'Winning a fight brings Prestige, more every year', fx: { herald: 1 } }, { id: 'monuments', tag: 'prestige', tier: 2, name: 'Monuments', line: 'Every Great building brings 6 Prestige a year', fx: { monument: 6 } },
  { id: 'drive', tag: null, tier: 1, name: 'Star Drive', line: 'Your system travels 40% faster', fx: { speed: 1.4 } }, { id: 'capital', tag: null, tier: 1, name: 'Shining Capital', line: 'Your capital earns 60% more of everything', fx: { capital: .6 } }, { id: 'terraform', tag: null, tier: 2, name: 'Terraforming', line: 'The traits of planets at home earn 100% more instead of 50%', fx: { home: .5 } }, { id: 'arcology', tag: null, tier: 2, name: 'Arcologies', line: 'Your planets and your capital earn 20% more of everything. What you win or find is not raised', fx: { all: .2 } },
];
export const techBy = Object.fromEntries(TECHS.map((t) => [t.id, t]));
// The technologies that leaned on the old rules of an element have new effects in the same spirit (2026-12-30, elements.js); an element that is put back keeps its own.
const p = (x) => `${Math.round(x * 100)}%`, now = (id, o) => Object.assign(techBy[id], o);
if (NEW.heat) now('flashover', { line: `When an enemy planet goes dark, another ${p(FIRE.flash)} of its Burn passes on`, fx: { flash: FIRE.flash } });
if (NEW.cold) { now('temper', { line: 'You put up twice as much Armour', fx: { armour: ICE.temper } }); now('glacier', { line: `Every planet starts a fight with Armour worth ${p(ICE.plates)} of its Health`, fx: { plated: ICE.plates } }); now('shatter', { name: 'Brittle Cold', line: `Every ${{ 1: 'third', 2: 'second' }[ICE.crack]} Ice ${HITS ? 'hit' : 'strike'} shatters, not every fourth`, fx: { crack: ICE.crack } }); }
if (NEW.water) now('flood', { line: `Planets you mend turn another ${p(WATER.flood)} faster`, fx: { flow: WATER.flood } });
if (NEW.shadow) { now('resonance', { line: `Your Echoes hit ${p(SHADOW.echo)} harder`, fx: { echo: SHADOW.echo } }); now('chorus', { line: 'Your Echoes come back, and hit the outermost enemy planet once more' }); }
// What raises a resource raises everything you get of it (Brian, 2026-12-31, EARN in data.js); the words above are those of the game before.
// Their numbers came down with it: 35, 20 and 2% until 2027-01-01 (Brian: "you can build your numbers").
if (EARN.all) { for (const t of TECHS) if (t.fx.earn) t.fx.earn = [t.fx.earn[0], .25]; techBy.arcology.fx.all = .12; techBy.theory.fx.theory = .015; for (const t of TECHS) if (t.fx.earn) now(t.id, { line: `You earn ${p(t.fx.earn[1])} more ${t.fx.earn[0][0].toUpperCase()}${t.fx.earn[0].slice(1)}` }); now('arcology', { line: `You earn ${p(techBy.arcology.fx.all)} more of everything` }); now('theory', { line: `You earn ${+(techBy.theory.fx.theory * 100).toFixed(1)}% more of everything for each technology you have` }); now('bank', { line: 'A quarter of all the Energy you earn comes as Prestige as well' }); }

// ---- The 23 of 2027-01-01 (Brian: "I really just want more of them"; DECISIONS.md, "More technologies"): five for each element and each resource.
// ?techs=old on the page, TECHS=old before a script: the 35 before them, with Chorus and Siege Craft as they were. An element that is put back keeps only its old three; with all five put back none of the new ones is there.
const old = (new URLSearchParams(globalThis.location?.search ?? '').get('techs') ?? globalThis.process?.env?.TECHS) === 'old' || OLD;
export const MORE = { on: !old, patron: .25 /* Patrons: this share of a building's price comes back as Prestige */,
  // what comes at once: so much, and more for each year of the game (then raised like all a system gets, get in game.js)
  prospect: [8, .7], census: [3, .25], field: [15, 1.5], salvage: [30, 2.5],
  jubilee: { every: 10, people: 2 }, free: 5 /* every so many-th technology costs nothing */, comets: 2,
  low: .3 /* Second Wind: below this share of its Health */, watch: { years: 30, earn: .25, strike: .15 }, vets: .3 /* Veterans: at most */ };
export const grows = (q, t) => Math.round(q[0] + q[1] * t);
if (MORE.on) {
  const add = (tag, tier, id, name, line, fx, war) => { if (tag in NEW && !NEW[tag]) return; const t = { id, tag, tier, ...(war ? { war: 1 } : {}), name, line, fx }; TECHS.push(t); techBy[id] = t; };
  add('heat', 1, 'tinder', 'Tinderbox', `Every enemy planet starts a fight with Burn worth ${p(.25)} of its Health`, { tinder: .25 });
  add('heat', 2, 'draft', 'Backdraft', 'When an enemy planet goes dark, all your Fire planets strike at once', { draft: 1 });
  add('cold', 1, 'snap', 'Cold Snap', 'The first hit of every Ice planet in a fight shatters', { snap: 1 });
  add('cold', 2, 'shards', 'Shards', `A shatter also hits the enemy planets beside its target, at ${p(.5)} strength`, { shard: .5 });
  add('water', 1, 'tide', 'Spring Tide', 'For the first 8 seconds of a fight all your planets turn as fast as if just mended', { tide: 8 });
  add('water', 2, 'wind', 'Second Wind', `The first time a planet of yours falls below ${p(MORE.low)} of its Health in a fight, it is mended by ${p(.3)}`, { wind: .3 });
  add('light', 1, 'overcharge', 'Overcharge', 'A planet holds one more Charge, and Light planets give two at a time', { hold: 1, give: 1 });
  add('light', 2, 'lightspeed', 'Lightspeed', `A planet with a Charge turns ${p(.35)} faster`, { rush: .35 });
  add('shadow', 1, 'afterimage', 'Afterimage', 'Shadow planets strike the moment a fight begins', { after: 1 });
  add('shadow', 2, 'twin', 'Twin Strike', `Every strike of a Shadow planet is followed by a second one at ${p(.4)} strength`, { twin: .4 });
  add('energy', 1, 'prospectors', 'Prospectors', 'Each world you reveal brings Energy, more every year', { prospect: 1 });
  add('energy', 2, 'patrons', 'Patrons', `Every building you buy brings Prestige worth ${p(MORE.patron)} of its price`, { patron: MORE.patron });
  add('food', 1, 'census', 'Census', 'Every person born on your planets or in your capital brings Science, more every year', { census: 1 });
  add('food', 2, 'jubilee', 'Jubilee', `In year 10, 20, 30 and so on, each of your planets gains ${MORE.jubilee.people} people`, { jubilee: 1 });
  add('science', 1, 'field', 'Field Tests', 'Winning a fight brings Science, more every year', { field: 1 });
  add('science', 2, 'breakthrough', 'Breakthrough', 'Every fifth technology you learn is free', { free: 1 });
  add('prestige', 1, 'wonders', 'Wonders', 'Every legendary world you hold brings 15 Prestige a year', { wonder: 15 });
  add('prestige', 2, 'pageants', 'Pageants', 'Every set bonus you hold brings 4 Prestige a year', { pageant: 4 });
  add(null, 1, 'salvage', 'Salvage', 'Beating raiders brings Energy, more every year', { salvage: 1 });
  add(null, 1, 'catchers', 'Comet Catchers', 'Comets give you twice as much', { comets: 1 });
  add(null, 2, 'veterans', 'Veterans', `All your planets strike ${p(.03)} harder for every fight you have won, up to ${p(MORE.vets)}`, { vet: .03 }, 1);
  add(null, 2, 'watch', 'Long Watch', `A planet you have held for ${MORE.watch.years} years earns ${p(MORE.watch.earn)} more and strikes ${p(MORE.watch.strike)} harder`, { watch: 1 });
  add(null, 2, 'master', 'Master Builders', 'A Great building costs as much as four buildings, not five, and counts as four towards the next price', { master: 1 });
  now('guns', { line: 'All your planets strike 15% harder', fx: { strike: .15 } });
  if (NEW.shadow) now('chorus', { line: 'Your Echoes bounce on to one more enemy planet', fx: { chorus: 1, far: 1 } }); // chorus alone: as it was, for the systems of the ladder (once in core.js)
}
// What raises Energy gives about a fifth to a quarter less (LESS in data.js): Star Collectors, all that raises everything, and what Prospectors and Salvage bring at once. [technology, effect, number]
export const THIN = [['collectors', 'earn', ['energy', .2]], ['metropolis', 'metro', .15], ['arcology', 'all', .09], ['theory', 'theory', .01], ['capital', 'capital', .45], ['terraform', 'home', .35]];
if (LESS.on) {
  for (const [id, k, v] of THIN) techBy[id].fx = { ...techBy[id].fx, [k]: v };
  MORE.watch.earn = .2; MORE.prospect = [7, .6]; MORE.salvage = [28, 2];
}
if (EARN.all) { const f = (id) => techBy[id].fx; now('collectors', { line: `You earn ${p(f('collectors').earn[1])} more Energy` }); now('arcology', { line: `You earn ${p(f('arcology').all)} more of everything` }); now('theory', { line: `You earn ${+(f('theory').theory * 100).toFixed(1)}% more of everything for each technology you have` }); now('metropolis', { line: `A planet or capital with 10 people or more earns ${p(f('metropolis').metro)} more of everything, and such a planet strikes ${p(f('metropolis').metro)} harder` }); now('capital', { line: `Your capital earns ${p(f('capital').capital)} more of everything` }); now('terraform', { line: `The traits of planets at home earn ${p(HOME + f('terraform').home)} more instead of ${p(HOME)}` }); if (techBy.watch) now('watch', { line: `A planet you have held for ${MORE.watch.years} years earns ${p(MORE.watch.earn)} more and strikes ${p(MORE.watch.strike)} harder` }); }
for (const s of (globalThis.process?.env?.TECHS_SET ?? '').split(',').filter(Boolean)) { const [k, v] = s.split(':'), [id, f] = k.split('.'); if (id === 'MORE') MORE[f] = v.includes('/') ? v.split('/').map(Number) : +v; else techBy[id].fx[f] = +v; } // for tuning: TECHS_SET=tinder.tinder:.3,MORE.field:20/2
