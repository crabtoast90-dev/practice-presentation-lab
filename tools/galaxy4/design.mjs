// Writes DESIGN-galaxy4.md: the whole design of the fourth open galaxy in plain words. Numbers and tables come from the game's own data, so run it again after a change: node tools/galaxy4/design.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import * as D from '../../src/galaxy4/data.js';
import { TECHS } from '../../src/galaxy4/tech.js';
import { FIRE, ICE, LIGHT, SHADOW, WATER } from '../../src/galaxy4/elements.js';
import { WORLDS } from '../../src/galaxy4/worlds.js';
import { KEYS } from '../../src/galaxy4/words.js';
const { TIME, RES, RINGS, HOME, POP, HUB, KINDS, BURN, ARMOUR, MEND, CHARGE, PILE, ECHO, TWO, SETS, BUILD, WORKS, WORK, BARRAGE, STEPS, buildLine, CALL, CALLINGS, PRICE, FOES, HEAR, HULL, TECH, TRAVEL, FASTER, PROBE, HINT, FIGHT, RAID, LOOT, LOOSE, MAP, DUST, COMET, RIVALS, BUILDS, WITS, SIZES } = D;
const SPENT = [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0], [6, 0], [6, 1], [6, 3], [6, 6]];   // buildings bought, and how many of them were made Great: what the next one costs then
const pc = (v) => `${+(v * 100).toFixed(1)}%`, row = (...a) => `| ${a.join(' | ')} |`, head = (...a) => `${row(...a)}\n|${a.map(() => '---').join('|')}|`, cap = (t) => t[0].toUpperCase() + t.slice(1);
const N = (r) => WORLDS.filter((w) => w.rarity === r).length, S = MAP.planets, up = ([a, b]) => `${a} + ${b} for each year of the game`, at = ([a, b], y) => Math.round(a + b * y);
const per = MAP.sector, kinds = { 'known by their element at first sight: common worlds': S.common, 'rare worlds': S.rare };
const bal = readFileSync('BALANCE-galaxy4.md', 'utf8').split('\n').slice(2).join('\n').replace(/\n### What each planet is worth\n[\s\S]*?(?=\n## |$)/g, '\nHow often each planet wins: the same place in `BALANCE-galaxy4.md`.\n').replaceAll('\n### What each resource', '\n#### What each resource').replace('\n## The Large map', '\n### The Large map').trim();
// The two sizes of the map side by side, counted from their numbers.
const sides = (Z) => { const M = Z.map, L = M.slots ?? [M.hidden], of = (k) => L.flat().filter((x) => x === k).length, per = M.sector - 1 - M.planets.common - M.planets.rare - 1 - L.length - M.camps - M.moons - M.wrecks - M.beacons; return { places: 1 + 5 * M.sector, common: 5 * M.planets.common + of('common'), rare: 5 * M.planets.rare + of('rare'), legendary: 5 + of('legendary'), camps: 5 * M.camps, moons: 5 * M.moons, wrecks: 5 * M.wrecks, beacons: 5 * M.beacons, empty: 5 * per, dust: Z.dust.map((d) => 5 * ((d.common ?? 0) + (d.rare ?? 0) + (d.hidden ?? 0) * L.length)).join(', '), comet: +(Z.comet ?? COMET.every).toFixed(2), comets: Z.comets ?? COMET.most, raid: +(Z.raid ?? RAID.every).toFixed(2), bands: Z.bands ?? 10, speed: +(TRAVEL.speed * (Z.speed ?? 1)).toFixed(1), across: M.size * 2 }; }, A = sides(SIZES.standard), Q = sides(SIZES.large), two = (t, k) => row(t, A[k], Q[k]);
const sizes = [head('On the whole map', 'Standard', 'Large'), two('Places, with the Heart', 'places'), two('Common worlds', 'common'), two('Rare worlds', 'rare'), two('Legendary worlds, besides the Heart', 'legendary'), two('Raider camps', 'camps'), two('Loose moons', 'moons'), two('Wrecks', 'wrecks'), two('Beacons', 'beacons'), two('Empty places', 'empty'), two(`Worlds that come out of the dust in years ${DUST.map((d) => d.year).join(', ')}`, 'dust'), two('Years between two comets', 'comet'), two('Comets at once, at most', 'comets'), two('Years between two raids', 'raid'), two('Bands of raiders on the move, at most', 'bands'), two('Units across', 'across'), two('How far a system flies in a year', 'speed')].join('\n');
const people = [2, 5, 10, 15, 20].map((n) => row(n, Math.round(POP.cost[0] + POP.cost[1] * (n - 1) ** POP.cost[2]), `+${Math.round((n - 1) * POP.each * 100)}%`)).join('\n');
const tech = (k) => TECHS.filter((t) => t.tag === k).map((t) => row(`**${t.name}**`, t.tag ? (KINDS[t.tag] ?? RES[t.tag]).name : 'any system', t.tier === 2 ? 'strong' : 'early', t.line)).join('\n');
const md = `# Open Galaxy: the full design

**What this is.** A complete description of the game as it stands in its fourth version, written as the reference for a master design conversation. It covers every rule, number and screen. The only thing left out is the list of single planets and their traits, which is in \`PLANETS-galaxy4.md\`.

- **Play it:** https://crabtoast90-dev.github.io/practice-presentation-lab/galaxy-4.html
- **Planets and traits:** \`PLANETS-galaxy4.md\` · **Three designs for the capital:** \`DESIGN-capital-callings.md\` · **Every decision and who made it:** \`DECISIONS.md\` · **Ideas and open questions:** \`IDEAS.md\`, all in the repository \`crabtoast90-dev/practice-presentation-lab\`
- **State:** a browser prototype for laptop and phone, one player against four computer rivals. Version three was scored fun 4.7 and look 4.7 by Kelly. Version four has no scores yet.
- Numbers and tables here are written from the game's own data by \`node tools/galaxy4/design.mjs\`.

## Contents

1. The game in one page
2. What the design is trying to do
3. The course of a game
4. The clock
5. The four resources
6. Your system: rings, climate, people
7. Planets, rarity and traits
8. The five elements
9. Two, four and six of a kind
10. Moons
11. Buildings
12. The capital and its calling
13. Technologies
14. Prices
15. The map and everything on it
16. Probes
17. Travel and chasing
18. Raiders
19. Fights
20. Prestige at stake
21. The Heart
22. Rivals and difficulty
23. The reveal
24. Screens and controls
25. Sound and music
26. Replays: what differs from game to game
27. Balance today
28. Weak spots and open questions
29. What was tried and removed
30. Words of the game
31. How it is made

---

## 1. The game in one page

You are not an empire with borders. You are **one star with up to six planets, always travelling together** through a galaxy you share with four rivals who do the same. You send probes to find worlds, watch them revealed one by one, buy the ones that fit, and arrange them on six rings round your star.

Every planet does two things: one trait **earns**, the other **fights**. Which ones you carry, on which ring and beside whom decides what your system is good at.

After **${TIME.years} years** whoever has the most **Prestige** wins. Planets earn it, and winning a fight takes a share of the loser's. A game takes about 40 minutes to an hour, because time stops whenever something needs you.

The loop, over and over:

1. A probe finds a light. Its colour says the element, nothing more.
2. You reveal it: a short film with music for each trait. Is there another one coming?
3. You decide whether it belongs in your build, and fly there.
4. You buy it, choose its ring, and see at once what gets better and what gets worse.
5. Your planets earn, grow people, get buildings and technologies.
6. Somebody hunts you, or you hunt somebody.

## 2. What the design is trying to do

These are the aims the game has been steered by, most of them in Brian's own words.

- **The next reveal is the reward.** "This should mean every reveal of a trait you are anticipating 'is there going to be another one?!?'". Rare and legendary worlds should feel different in kind: Phaedra's power, a planet that comes back from the dead, was a "holy shit that's OP" moment, and that is the bar for a legendary.
- **You carry it all.** No colonies: "it really degrades the metaphor, at that point I'm effectively carrying around a hologram of the planet with me or something, and building on it doesn't make sense."
- **Builds you grow into.** Traits, neighbours, sets, technologies and the capital should pull in one direction, so that two games end with two different systems.
- **Growth you can read, not runaway multiplication.** Bonuses on a planet are added together. The old Relay was replaced because it was "by far the best late game building due to their muktiplicative nature".
- **Time waits for the player.** Real time with pause: "I'm very bullish on the real time direction", and "I want the game to pause when my system reaches it's destination".
- **Always say why.** Every number can be opened to show what makes it, and dragging a planet shows the result before you let go.
- **The second half must stay worth playing.** Worlds hidden by dust, comets that grow, the Heart in year ${TIME.heart} and Prestige taken in fights all serve that.
- **Surprises stay surprises.** Nothing on the map gives away an unknown legendary world unless there was a rumour about it.
- **Common things are quick, special things take their time.** Commons are revealed without ceremony; rare and legendary worlds wait for your press on their last picture.

## 3. The course of a game

| Year | What happens |
|---|---|
| Before the start | Choose how hard the rivals are, and the first of your planets out of three common worlds of different elements and resources |
| 0 | One planet, one person in it and one in the capital, ${PRICE.start} Energy, ${PROBE.yours} probes that explore by themselves. You see everything within two jumps |
| ${HEAR.map(([a, b]) => `${a} to ${b}`).join(', ')} | A rumour of a legendary world, if one is left that you know nothing of |
| ${RAID.from}, then every ${RAID.every} years | One band of raiders leaves a camp in each sector (these times are Standard's; Large in section 15) |
| ${COMET.from} on | Comets, a new one every ${COMET.every} years |
| ${CALL.from} | Your capital can take its calling |
| ${DUST.map((d) => d.year).join(', ')} | Dust clears and shows ${DUST.map((d) => 5 * ((d.common ?? 0) + (d.rare ?? 0) + (d.hidden ?? 0))).join(', ')} new worlds |
| about 35 | Six planets: from now on a new one replaces an old one |
| ${D.ELITE.from}, then every ${D.ELITE.every} years | Strong raiders appear at the edge of the map, ${D.ELITE.count} times in all, each in front of a legendary world nobody has seen |
| ${TIME.heart} | The Heart opens. If you lead, everybody now turns on you |
| ${TIME.years} | The end. The most Prestige wins, and nothing else counts |

The feel of the three parts: **collecting** (to year 30), **choosing** (swaps, Great buildings, the calling, to year 60), **contesting** (the Heart and the leader, to the end). More than half of all Prestige is earned after year 60.

## 4. The clock

- One year lasts ${1 / TIME.second} seconds at normal speed. There are two faster speeds, twice and four times.
- **Time runs only after you press Go on.** Orders can be given while it stands still.
- It stops by itself when: your system arrives; a probe finds a world; you can afford a building; there is news of a legendary world; a technology is ready; dust clears; the Heart opens; a rival starts opening its gate; somebody hunts you; raiders are a jump away, unless you would beat them easily; a world you were waiting to afford can be paid for. The first four can be switched off in Help.
- **Fights happen outside the years.** The galaxy stands still, the fight plays out in its own seconds, then the years go on. Fights between rivals are settled at once and only reported.
- While something is asked, nothing runs. A fight is never interrupted by a question.
- The game saves itself about once a year in the browser and continues where you left it, paused.

## 5. The four resources

${head('Resource', 'What it does', 'How it is used')}
${row('**Energy**', RES.energy.line, 'Piles up; you spend it')}
${row('**Food**', RES.food.line, 'Shared out at once; it never piles up')}
${row('**Science**', RES.science.line, 'Piles up to the next mark')}
${row('**Prestige**', RES.prestige.line, 'Only grows, except when you lose a fight')}

**How a planet's yearly output is worked out:**

1. Take the number in its trait.
2. Add up all percentages: at home, neighbours, conditions of its trait, sets. They are **added**, never multiplied with each other. Then multiply by its people (${pc(POP.each)} for each after the first), on their own (Brian, 2026-12-31).
3. A Foundry multiplies the result. Gardens and Observatories add their amount.
4. **Technologies come last** and count on everything the place puts out, from whatever source. Two technologies also count on each other. (Brian: "It should apply to all output, all technologies with % bonuses should work this way".)

Pointing at a resource at the top, or tapping it on a phone, lists every place that makes some and every reason with its own amount.

## 6. Your system: rings, climate, people

**Six rings**, from the star outwards. One planet to a ring.

${head('Ring', 'Climate', 'Strikes a second in a fight')}
${RINGS.map((r, i) => row(i + 1 + (i === 0 ? ' (innermost)' : i === 5 ? ' (outermost)' : ''), D.ZONES[r.zone].name, r.strike)).join('\n')}

- **At home:** a planet on a ring of its own climate earns ${pc(HOME)} more. Whoever holds the Heart has every planet at home on every ring, and each earns ${pc(D.homeBase({ prism: 1 }))} more for it (Brian, 2027-01-01; until then ${pc(.5)}, and the Heart made every set count as one step further).
- **Inner planets strike more often. The outermost planet is hit first.** So a ring is a choice between earning, hitting and standing in front.
- **Beside** means the planet on the very next ring, inward and outward. A free ring or a planet that is knocked out breaks the link (Brian, 2027-01-01: "I don't like neighboring skipping empty rings, remove that").
- Planets can be rearranged at any time outside a fight, free, by dragging. Before you let go, the page shows what you gain and lose, in numbers and in words: who helps whom now, who no longer does.

**People.** Every planet and the capital have people. **Each person after the first adds ${pc(POP.each)}** to what the place earns, how hard it strikes and how much Health it has.

- All Food of a year is shared evenly between the planets and the capital. Nobody can send it anywhere else.
- Every next person costs more Food:

${head('Person number', 'Food for that one', 'What the place now has')}
${people}

- A world nobody has taken gains a person every ${POP.wild} years by itself, so late worlds arrive already settled.

## 7. Planets, rarity and traits

There are **${WORLDS.length} worlds**: ${N('common')} common, ${N('rare')} rare, ${N('legendary')} legendary. Each has a name, a kind of place, a look of its own, a home climate and its traits. The same world never appears twice in one game.

${head('Rarity', 'Traits', 'Price before it grows', 'Health')}
${row('Common', 'one that earns, one that fights', PRICE.common + ' Energy', HULL.common)}
${row('Rare', 'the same, and one of the two is of rare strength', PRICE.rare + ' Energy', HULL.rare)}
${row('Legendary', 'one ordinary, one rare, and a **unique** one that changes a rule', PRICE.legendary + ' Energy', HULL.legendary)}

**Traits that earn** make one or two resources, and may add a condition: more beside a certain trait, from a number of people on, as the innermost or outermost planet, for each year with you (up to 100%), for each other planet of a kind; they may also make the planets beside them earn more, each of its own resource, whatever that is, or pay each time you win a fight.

**Traits that fight** have one or two elements and a Strike, and may add conditions: more beside a certain trait, more while outermost, more for its neighbours. Some also have more Health, or one of these, which stand beside the Strike as named keywords:

${['all', 'quick', 'whirl', 'grow', 'grudge', 'surge', 'rage'].map((k) => `- **${KEYS[k][0]}:** ${KEYS[k][2]}`).join('\n')}

**Traits that change during a fight** (about one world in six, so that a fight can turn) are Growth, Frenzy, Revenge and Rally.

**Unique traits** each belong to one legendary world and change a rule: a planet that comes back in every fight, all planets counting as neighbours, Burn that never fades, births that pay. The Heart had a second, faster travel, until Brian took it out on 2026-12-31: "Let's remove the warp drive move speed aspect of the unique."

**When a seventh world arrives** it takes the place of one you choose. It inherits that planet's moon and its people if there were more; the building is lost. A moon of an element the new planet has itself would do nothing there, so it goes back to your spare ones (Brian, 2026-12-31); on Cynosure, which has every element, that is every moon. The old planet stays behind on the map with nothing on it, and anybody can take it.

## 8. The five elements

${head('Element', 'What a strike does besides its damage', 'Strikes compared with the average', 'How to beat it')}
${Object.entries(KINDS).map(([k, v]) => row(`**${v.name}**`, v.line, pc(v.strike), BUILDS[k])).join('\n')}

The numbers behind them:

- **Burn:** ${pc(BURN.leave)} of a Fire hit stays as Burn. Every second ${pc(BURN.tick)} of the Burn hurts, through Armour, and ${pc(BURN.fade)} of it fades. When a planet goes dark, ${pc(FIRE.pass)} of the Burn on it passes to the next one that is hit; with four Fire ${pc(FIRE.four)}, with six ${FIRE.six >= 1 ? 'all of it' : pc(FIRE.six)}.
- **Armour:** each strike puts up ${ARMOUR.put} times its strength on your outermost planet.
- **Shatter:** all your Ice planets count together, and a strike that hits several planets counts once for each. Every ${ICE.every}th Ice hit strikes ${ICE.hit} times as hard (${ICE.four} times with four Ice)${ICE.freeze ? `, and the planet it lands on stands still for ${ICE.freeze === .5 ? 'half a second' : ICE.freeze === 1 ? 'one second' : ICE.freeze + ' seconds'}: it neither turns nor strikes${ICE.rest ? `. Once it has thawed it cannot be frozen again for ${ICE.rest === .25 ? 'a quarter of a second' : ICE.rest + ' seconds'}` : ''}` : ''}. Who holds a shatter ready, and how many hits it still takes, stands beside the planets in a fight.
- **Mending:** each strike mends your most hurt planet, the one with the smallest share of its Health left, by ${MEND.put} times its strength. ${pc(MEND.over)} of what nobody needs goes into its next strike. That planet turns, and so strikes, ${pc(WATER.fast)} faster for ${WATER.last} seconds. If nobody is hurt, one of your planets that has no such speed yet gets it, picked at random. Each further Water planet that mends the same planet in that time adds ${pc(WATER.next)} of what the one before it added. With six Water every strike of a Water planet also mends all your other planets, each by ${pc(WATER.all)} of what it mends the one it chose, and they turn ${pc(WATER.four * WATER.all)} faster for that time, hurt or not. Several Water planets add up as before, the strongest first, so a weaker speed never replaces a stronger one: six of them come to at most ${pc(WATER.four * WATER.all * (1 - WATER.then ** 6) / (1 - WATER.then))} on a planet that is never chosen and ${pc(WATER.four * (1 - WATER.then ** 6) / (1 - WATER.then))} on one that always is.
- **Charge:** ${LIGHT.hold > 1 ? `each strike of a Light planet puts a Charge on the planets beside it. A planet holds up to ${LIGHT.hold} Charges, and its next strike spends them all: each makes it hit ${pc(LIGHT.one - 1)} harder, with four Light ${pc(LIGHT.four - 1)}. With six Light every strike of a Light planet charges all your other planets, and they hold up to ${LIGHT.six}, so three make a strike hit ${+(1 + (LIGHT.four - 1) * 3).toFixed(2)} times as hard. A Light planet that is also Shadow charges once for every planet its strike hits` : `a charged planet's next strike hits ${CHARGE} times as hard`}.
- **Echo:** the strike bounces on to the next enemy planet inward, at ${pc(SHADOW.bounce)} of its strength. It stays the same strike: a Charge, Burn or a shatter in it goes along, and it counts as no strike of its own.
- A planet with two elements does both, and its Strike is the average of the two.

## 9. Two, four and six of a kind

The planets you carry are counted by trait, elements and resources alike. A planet with two elements counts for both. The counters stand beside your rings. Two and four are common goals; six means every planet you have.

${head('Trait', 'Two', 'Four', 'Six')}
${Object.entries(SETS).map(([k, v]) => row(`**${(KINDS[k] ?? RES[k]).name}**`, ...v)).join('\n')}

**Smaller bonuses on Energy** (Brian, 2027-01-01: "lets try and reduce energy scaling throughout the game by about 30%"). Since rules number 47 every bonus that raises Energy is about a fifth to a quarter smaller, so a strong system makes some 12 to 15% less Energy early and about 30% less from year 50 on. Those that raise all four resources give less of all four.

**"You earn more"** (Brian, 2026-12-31: "simplify this to say you gain more of X and have it apply to things like comets and combat"). Whatever says so, a technology, the set of a resource or one of the two worlds that raise everything, raises all you get of that resource: what planets, buildings and the capital earn, comets, wrecks, camps, won fights and Prestige taken from a rival. These lines multiply each other, and each thing is raised once, by the lines of its own resource. The capital's own Shining Capital, Metropolis, being at home and the Foundry raise only the place they name. The Prestige that The Long Loan makes of Energy is raised by nothing more.

Planets that are dark do not count. **In a fight the bonuses hold:** each system, raiders included, keeps from the first second to the last the ones it went in with, whichever planets fall. A world's own Unique rule still ends when that world is knocked out (Brian, 2026-12-28).

## 10. Moons

A moon carries one element. Hung on a planet, it lets that planet fight with that element **as well**, and counts towards the sets. Once hung it stays there; hanging another one on the same planet gives you the first back. It cannot be hung on a planet that has its element already, so never on Cynosure. Moons lie loose on the map (${MAP.moons} in each sector), and one kind of raider camp holds one.

## 11. Buildings

One building to a planet. It can be made **Great** once, for much more. A game holds about ten building decisions, on purpose: "I think we probably want the buildings to cost more and the decisions around them to be less frequent".

**A building does and costs the same on every planet** (Brian, 2027-01-01; from 2026-12-30 until then it went by the rarity of its world). The first costs ${WORK.first} Energy. **Buildings grow dearer by the same rule as worlds** (Brian, the same evening: "Cost scales with gold spent on buildings, just as planet cost scales with gold spent on planets"): for every 100 Energy of buildings ever bought, counted at the first price and not at what was paid, the next one costs ${pc(WORK.climb)} of its first price more. So a building adds ${pc(WORK.climb * WORK.first / 100)}, and making one Great ${pc(WORK.climb * WORK.first * WORK.great / 100)}. One that was taken down or lost still counts. Making one Great costs ${WORK.great} times what a building costs at that moment. Worlds do not make buildings dearer, nor buildings worlds. Bulk Orders and the Energy set take their share off.

${head('Bought before', ...SPENT.map(([n, g]) => (g ? `${n} and ${g} made Great` : n)))}
${[1, WORK.great].map((m, i) => row(i ? 'Making one Great, Energy' : 'The next building, Energy', ...SPENT.map(([n, g]) => Math.round(WORK.first * m * (1 + WORK.climb * WORK.first * (n + g * WORK.great) / 100)).toLocaleString('en-US')))).join('\n')}

${head('Building', 'What it does', 'Great')}
${Object.entries(BUILD).map(([k, b]) => row(`**${b.name}**`, ...[false, true].map((g) => buildLine(k, { rarity: 'rare' }, g)))).join('\n')}

- **Every bonus counts on all the others** (Brian, 2027-01-01): 50% more is 50% more of all the planet has, whether from a trait, its home, a neighbour, a set, a building, a calling, its people or a technology. Something counted ("for each other planet") is added up within its own line first. The card of a planet also says it in numbers: "+470 Health (376 → 846)" (Brian, 2026-12-31).
- **A replaced planet's building moves to the new planet**, Great or not (Brian, 2027-01-01, taking back "a replaced building is lost" of 2026-12-30). So do its people, and its moon unless the new planet has that element already.
- A building can be torn down for nothing back, to make room for another. The next one costs what the next one costs.
- **A Great Foundry and a Great Bastion help only their own planet** (Brian, 2027-01-01). Their numbers were set so that they are worth what they were with the planets beside them: over the systems of 48 played games the best place for a Great Foundry earned the same at 94%, and all the Health a Great Bastion gave came to 391% of its own planet's.
- **The Relay sets others off.** When its planet fires, your planet on the very next ring inward fires too, with a Great one the one on the next ring outward as well. It reaches across no empty ring and no dark planet (Brian, 2027-01-01: "Relay changes too"). What is set off does all a strike does (Burn, the Ice count, Charges, mending, bounces) at that share of its strength, and it sets nothing off itself. On your innermost planet a plain Relay does nothing. It is the third Relay: the first set others off and Relays in a row set each other off, "by far the best late game building due to their muktiplicative nature"; the second borrowed Strike.
- **A Great Arsenal gives Barrage.** Each of several enemy planets takes 1 through the root of their number, at least ${pc(BARRAGE.least)}. On a planet that has Barrage already each takes ${BARRAGE.twice} times that, never more than the whole strike: of six, ${pc(Math.max(BARRAGE.least, 1 / Math.sqrt(6)))} becomes ${pc(BARRAGE.twice * Math.max(BARRAGE.least, 1 / Math.sqrt(6)))}.

## 12. The capital and its calling

The capital is your star. It cannot be attacked, does not fight, and makes the same of everything each year: ${HUB.energy} Energy, Food, Science and Prestige in years 0 to ${HUB.every - 1}, ${HUB.more} more of each every ${HUB.every} years, ${HUB.energy + HUB.more * HUB.most} from year ${HUB.every * HUB.most} on (Brian, 2026-12-30: \"This is the baseline output of your capital.\"). It has people like a planet, and they raise this as they raise a planet.

**In year ${CALL.from}** it takes one calling, for good. What the calling gives **grows with the year by itself**, every ${CALL.every} years until year ${20 + CALL.every * (STEPS - 1)}; no Energy raises it and the people of the capital do not count for it (Brian, 2027-01-01). Sets and technologies raise it with all else the capital puts out. The numbers lie 30% under what his own callings paid him in eleven logged games, in which he raised them for Energy.

${head('Calling', 'What it gives', ...Array.from({ length: STEPS }, (_, i) => `From year ${20 + CALL.every * i}`))}
${Object.values(CALLINGS).map((c) => row(`**${c.name}**`, c.res === 'strike' ? 'more Strike on all planets' : c.res === 'wall' ? 'more Health on all planets' : `${RES[c.res].name} a year`, ...c.by.map((v) => (c.side === 'war' ? pc(v) : v)))).join('\n')}

**Known problem.** Brian: "Right now the system is simple and the correct choice is usually to take the resource you have the least generation of, which is the opposite of what we want from a specialization system". Three designs that answer it are written in \`DESIGN-capital-callings.md\`: The Seventh Planet (rewards what you have), The Furnace (what you earn), The Charter (what you do). None is built.

## 13. Technologies

- Science piles up. The first mark is ${TECH.first}, and each next one is ${pc(TECH.more - 1)} further: ${[0, 1, 2, 4, 6, 9, 12].map((n) => Math.round(TECH.first * TECH.more ** n)).join(', ')} for the first, second, third, fifth, seventh, tenth and thirteenth.
- At each mark you choose **one of three**. With four Science planets, one of four; with six, a second one from the same choice comes along.
- The more of a trait you carry, the likelier its technologies are offered. Never two of the same trait at once, and never two of the general fighting ones.
- Strong ones appear after your third technology.
- A choice can be left open; Science goes on piling up.
- **The dividing line:** a technology makes something you do stronger; only legendary worlds break rules.
- **Five for each element and each resource, the rest for everybody** (Brian, 2027-01-01). The newer ones pay for something you do or own (a world revealed, a birth, a fight won, a legendary world held) rather than adding one more share on top of everything: the game multiplies enough already.

${head('Technology', 'Belongs to', 'When', 'What it does')}
${[...Object.keys(KINDS), ...Object.keys(RES), null].map(tech).join('\n')}

## 14. Prices

- Common world ${PRICE.common}, rare ${PRICE.rare}, legendary ${PRICE.legendary}. Buildings: section 11.
- **Worlds grow dearer with the worlds you took:** for every 100 Energy of worlds taken in this game, counted at the list price and not at what you paid, the next world costs ${pc(PRICE.climb)} of its list price more. A world you gave up still counts, the Heart counts as a legendary one, the world you begin with counts for nothing (Brian, 2026-12-30: "the solve here is to have planets go up in price based on gold that you spend on planets, not on buildings").
- **Common ones are the cheap way:** after four common worlds a rare one costs ${Math.round(PRICE.rare * (1 + PRICE.climb * 4 * PRICE.common / 100))} Energy, after four legendary ones ${Math.round(PRICE.rare * (1 + PRICE.climb * 4 * PRICE.legendary / 100))}.
- Buildings grow dearer with the Energy spent on buildings, by the same rule (see Buildings).
- Four and six Energy planets make everything cheaper, the technology Bulk Orders only buildings.
- If you stand at a world you cannot pay for yet, you can ask to be told: the years run on and stop when you have enough.

## 15. The map and everything on it

**Two sizes, chosen on the start page beside the difficulty.** Standard is the game Brian scored and what you get without asking. Large (2026-12-26) is made of the same worlds, laid out by the same rules; everything not named in this table is the same in both.

${sizes}

What makes the map fair holds on both: every sector has places and lanes of its own but as many of every kind, two common worlds beside each home, rare worlds at least two jumps from a home, the legendary worlds of a sector at least four. On Large that also goes for the second legendary world of a sector, which on Standard may lie three jumps away. On Large six or seven of the ten legendary worlds are spoken of, on Standard three or four of the six.

**Standard in detail.** A round map of **${1 + 5 * per} places** joined by lanes that never cross: the Heart in the middle and five sectors of ${per} places, one for each system. Each is laid out differently, with as many places of every kind, and the homes stand evenly round the Heart.

${head('In each sector', 'How many', 'What it is')}
${row('Home', 1, 'Where that system starts')}
${row('Common worlds', S.common, 'Two of them lie next to every home, which two is chance')}
${row('Rare worlds', S.rare, 'At least two jumps from any home')}
${row('Legendary world', 1, 'At least four jumps away, guarded. In three or four sectors there are rumours of it')}
${row('One more world', 1, 'Of the five on the map one is legendary, two are rare, two common. Nobody ever speaks of it')}
${row('Raider camps', MAP.camps, 'Each of the five holds something else')}
${row('Loose moons', MAP.moons, 'Your system picks one up by passing')}
${row('Wrecks', MAP.wrecks, `Energy: ${MAP.wreck.join(' to ')}, doubled by year 30, tripled by year 60. By passing`)}
${row('Beacons', MAP.beacons, 'A clue to a legendary world, read by a probe or your system')}
${row('Empty places', per - 1 - S.common - S.rare - 2 - MAP.camps - MAP.moons - MAP.wrecks - MAP.beacons, 'Where comets can stop')}

- **What you see:** places within ${TRAVEL.see} jumps of your system and one jump of a probe. An unknown world is a light in the colour of its element. It has to be **revealed** by a probe or your system before it can be bought.
- **Dust** hides ${DUST.reduce((a, d) => a + (d.common ?? 0) + (d.rare ?? 0) + (d.hidden ?? 0), 0)} worlds of each sector until year ${DUST.map((d) => d.year).join(', ')}, never the two beside a home. The map says when a cloud clears.
- **Comets,** on Standard, come from year ${COMET.from} on, one every ${COMET.every} years, at most ${COMET.most} at a time, and stay until a system catches them (Brian, 2027-01-01; until then they burnt out after eight years). Only systems catch them, by passing (Brian, 2026-12-31: "comets can only be picked up by your system and are highly valuable"). The first one there takes: Energy (${up(COMET.gives.energy)}), Science (${up(COMET.gives.science)}) or Prestige (${up(COMET.gives.prestige)}).
- **Rumours.** On Standard three or four of the legendary worlds can be heard of. The first clue draws a wide ring on the map, the second a narrow one, the third shows the place. Clues come by themselves three times, ${HEAR.map(([a, b]) => `between years ${a} and ${b}`).join(', ')}, another year in each game, and from beacons, which speak of the nearest legendary world still open. No clue is about a world further from your home than ${pc(HINT.far)} of the way across the map (Brian, 2026-12-31). No clue is ever about a world that a dust cloud still hides; a rumour that could only be about such a world waits until a cloud clears. (Brian, 2026-12-27, after flying to a hidden one on Large.) Until year ${HINT.early} a beacon has a clue only if the last one, whoever gave it, is at least ${HINT.gap} years old (Brian, 2026-12-31: fewer clues early on). A beacon without a clue gives 10 Science plus 1 for each year.
- A legendary world without a rumour looks like any other light. Its guards are not announced either: flying there can be an ambush. (Brian: "lets remove that symbol and just accept you can get ambushed by raiders at undiscovered legendaries".)

## 16. Probes

Probes are fast, free and cannot be lost. They look; they take nothing, catch no comets and never fight. Everybody has ${PROBE.yours}, and they choose their own way: to the unknown world they reach soonest, or to where most is still dark. Until 2026-12-31 there were three kinds to choose from, two of them steered by hand (Brian: "Let's remove the other 2 modes right now and only have auto probes with 2 probes instead of 3.").

- A probe flies ${TRAVEL.probe} units a year, your system ${TRAVEL.speed}. The map is ${MAP.size * 2} units across.
- Nobody can order them about.

## 17. Travel and chasing

- All five systems can be seen on the map at all times.
- Your system flies along the lanes, at once when told, several stops in a row if you like. Passing a moon, a wreck or a comet is enough to take it.
- **Every system flies faster as the game goes on,** yours and the rivals' alike: ${pc(FASTER.more)} faster from year ${FASTER.from}, and another ${pc(FASTER.more)} of the plain speed from each of the years ${Array.from({ length: FASTER.most - 1 }, (_, k) => FASTER.from + (k + 1) * FASTER.every).join(', ')}. Star Drive multiplies on top. Raiders (${RAID.speed} units a year) and probes keep their speed. The page says so at each step.
- It flies **straight through raiders it would beat** in a trial fight and goes round those it would lose to. A detour of more than a year is announced.
- **Chasing** a rival or a band of raiders: your system works out where to meet them and follows every change of their way. Within ${FIGHT.gain} places of them, counted along the lanes, it flies ${pc(FIGHT.chase - 1)} faster than the quicker of the two; farther off it flies at its ordinary speed. Whoever is between two places counts as standing at the end of its lane that is nearer to the other. Before you begin, the card says when you gain and how long it should take if they hold their course.
- **A chase ends** when you catch them, call it off or fly elsewhere, when they may no longer be fought, or when you lose a fight. Beating somebody else on the way does not end it. Whenever it ends without the fight, the game says why.
- **Two systems in range of each other always fight,** chased or not, you and a rival or two rivals. Range is ${FIGHT.near} units, a little over a third of an ordinary lane. They may not when the two of them fought in the last ${FIGHT.truce} years, or while one of them has no planet lit; a second fight waits until the first is over. Nobody else is bound by a truce.
- **You are told before you confirm a trip** whom you meet on the way and how that should go, and again when a system you can see is about to come within range of you. Your system goes round rivals it would lose to, as it does with raiders, unless you chase them or there is no way round.

## 18. Raiders

Small systems of hollow worlds, all of one element: Cinders (Fire), Shards (Ice), Bloom (Water), Lamps (Light), Husks (Shadow). They start with one or two planets and gain one every ${RAID.size[1]} years, up to six.

**How strong they are.** Trial fights find the strength at which they would be an even match for the **middle one** of the five systems, and they get a share of it. So growing strong pays, and falling behind is dangerous.

${head('Who', 'Share of an even fight', 'What beating them gives')}
${row('Bands on the move', `anything from ${pc(RAID.match.roam[0])} to ${pc(RAID.match.roam[0] + RAID.match.roam[1])}`, `Energy (${up(RAID.prize)}) and one resource (${up(LOOSE)}; if it is Energy ${up(D.LOOSE_ENERGY)})`)}
${row('Camps', `about ${pc(RAID.match.camp)}`, 'the same Energy and 10 more, and what the camp holds')}
${row('Guards of a legendary world', `about ${pc(RAID.match.legend)}, one planet more`, 'the way to that world')}
${row('Strong raiders at the edge of the map', 'by Strength instead: ' + (D.ELITE.share === 1 ? 'that' : pc(D.ELITE.share) + ' of that') + ' of the middle system', 'a legendary world, revealed to whoever beat them')}
${row('Guards of the Heart', `about ${pc(RAID.match.heart)}, one planet more`, 'the way to the gate')}

**What the five camps of a sector hold,** a different one of six things each, shown before you attack: a moon; Energy (${up(LOOT.energy)}); Science (${up(LOOT.science)}); Prestige (${up(LOOT.prestige)}); Food (${up(LOOT.food)}, split evenly among your capital and your planets like the Food of every year); the places of ${LOOT.maps[0]} unknown worlds.

**Strong raiders** (Brian, 2026-12-30: "A legendary that you cannot reveal until you can defeat the raiders."). They are there for whoever is not leading, and for whoever came to discover: a goal late in the game that lies far from the Heart and from the leader.
- **Where:** one at the outer edge of each sector, at the empty place farthest from the Heart that is at least three jumps from every home. ${D.ELITE.count} in a game, on Large ${D.SIZES.large.elite?.count ?? D.ELITE.count}.
- **When:** the first in year ${D.ELITE.from}, then one every ${D.ELITE.every} years${D.SIZES.large.elite?.every ? ` (Large: every ${D.SIZES.large.elite.every})` : ''}, in an order drawn for each game. Everybody is told, and they are marked on the map.
- **How strong:** set once, when they appear: ${D.ELITE.share === 1 ? 'the' : pc(D.ELITE.share) + ' of the'} Strength of the middle one of the five systems, each counted with all its planets lit. It never changes afterwards, so a system that loses can come back stronger.
- **What lies behind them:** one of the legendary worlds not dealt in this game, drawn when they appear, and of those the ones you have not seen in your last games first. Nobody knows which until they are beaten; the rivals know no more than you do.
- **Beating them** reveals the world to you, in full. Then it can be taken ${D.ELITE.free ? 'for nothing' : 'at the price of any legendary world'}${D.ELITE.keep ? `, and for ${D.ELITE.keep} years by nobody else` : ', by whoever stands there with the Energy'}.
- **They never move and never attack.** Flying past them is safe.
- **The rivals** go when a trial fight says they win and it is worth the way. One of Tough or Fierce that is not leading wants it more, and more the farther it lies from the leader.

**Bands** go for the nearest system within ${RAID.eyes} units. If they win they steal ${pc(RAID.theft)} of your Energy, and raiders then leave you alone for ${RAID.rest} years. You can attack any raiders at any time. After losing to guards you can stay beside them without being attacked again until you say so.

## 19. Fights

**You prepare a fight; you do not steer it.** Rings, neighbours, moons, buildings and technologies decide. You watch it, at normal or double speed, pause it, or skip to the end.

1. Every planet turns on its ring and strikes each time it comes round; inner ones more often.
2. A strike hits the enemy's **outermost** planet, unless it has Barrage and hits them all. Then each takes less, but at least ${pc(.4)}.
3. Armour goes first, then Health. Burn ignores Armour.
4. A planet without Health goes **dark**: it neither fights nor counts for anything.
5. Whoever has no planet left loses. After ${FIGHT.tireFrom} seconds every hit grows harder by ${pc(FIGHT.tire)} a second; after ${FIGHT.longest} seconds whoever has more of their Health left wins.

- **Health counts several times over in late fights,** the same for both sides, so that a fight still lasts about ${FIGHT.pace} seconds when strikes have outgrown Health. The page says how many times.
- **Afterwards:** dark planets return after ${FIGHT.dark} years, the winner's like the loser's, with half their Health. Planets mend ${pc(HULL.mend)} of their Health a year. A dark planet earns nothing. **Nobody ever loses a planet, a building or people.**
- **The winner gets** ${FIGHT.spoils} Energy, ${FIGHT.each} more for each planet put out, and part of the loser's Prestige, all of it raised by what says "You earn more". The loser loses the plain amount.
- **The forecast.** Before any fight a trial is run three times: as things stand, and with either side hitting a third harder. Only what comes out the same three times is called certain; otherwise "It could go either way". It also says what hurts you most and what would answer it.
- **After it,** you see who did how much damage, what else each planet put up, what fell first and why.

**Strength** is one number for a whole system: how strong an opponent it can just beat. It is found by trial fights against four fixed systems, each made stronger step by step until winning turns into losing, everybody at full Health; the four results are averaged. The same system always shows the same number, whoever looks. Of two systems from the same year within 2.5 times each other's Strength, the higher one wins at least nine fights in ten; when the two numbers are close, either may win. The rivals use the same number for the systems that exist, and a quick estimate of it for worlds they are only thinking about.

## 20. Prestige at stake

Losing to a rival costs ${pc(FIGHT.share)} of all your Prestige until year ${FIGHT.fade[0]}, then less every year, down to ${+(FIGHT.share * FIGHT.fade[2] * 100).toFixed(1)}% from year ${FIGHT.fade[1]} on, because what raises Prestige grows with the years. The winner gets that much, raised by everything that says "You earn more Prestige". If you are ahead it costs more: ${+(FIGHT.more * 100).toFixed(1)}% more for each time you have as much again as the others on average, up to ${pc(FIGHT.top)} (from year ${FIGHT.fade[1]} on ${+(FIGHT.more * FIGHT.fade[2] * 100).toFixed(1)}% and ${pc(FIGHT.top * FIGHT.fade[2])}). A win never pays more than ${FIGHT.most} times what the loser loses. Both amounts stand on a rival's card before you attack.

This is the main way back for whoever trails, and the reason to be strong when you lead. Raiders never take Prestige.

## 21. The Heart

The world in the middle, **Cynosure**, is the greatest there is: all four resources, all five elements, and two unique traits. Everybody knows it is there from the start.

1. It opens in **year ${TIME.heart}**, under guard.
2. Somebody beats the guard.
3. That system has to **stay ${TIME.gate} years** to open the gate. Everyone is told at once. (Brian: "so other players have some time to react and try and contest you taking it".)
4. Leaving, or losing a fight there, throws the count away. Who lost there has to leave before trying again. One system at a time.
5. With the gate open it can be bought, at the price of a legendary world.

## 22. Rivals and difficulty

**${RIVALS.map((r) => r.name).join(', ')}.** They play by the same rules as you, see only what they have explored, and are readable: their card shows their planets, yearly output, technologies, calling, the element and resource most of their planets carry, where they are flying and how a fight would go.

**There are two ways of thinking.** On **Calm** each rival sets out with a favourite element and a favourite resource and judges worlds by them, which gives clear builds to learn from. On **Tough** and **Fierce** they play by Brian's own rules, taken from how he plays (\`RIVALS-answers.md\`).

What both do, about three times a year:

- What a resource is worth to them shifts over the game: Energy, Food and Science early, Prestige and strength late.
- They try out every planet, ring, building, technology and calling in their head and take the best for its price.
- They weigh every trip by what it brings and how long it takes, and every hunt by a trial fight, the Prestige they would win and how long the chase should take. They begin none that should take more than seven years, but for Tough and Fierce late in the game (below).
- They keep clear of a system they expect to lose to, judged as they judge whom to chase, and fly past the others without minding a fight. One that has just lost leaves the winner\'s range while the truce holds.
- From year 58 on they would rather bring the leader down than fight each other. If that is you, the game says so.

What only Tough and Fierce do:

- **No sitting on commons, legendary worlds first.** From year ${WITS.mid} on, once every ring is full, a rare or legendary world only ever replaces a common one, as long as they hold more than one. A legendary that fits what they hold comes before one that starts something new, and no rare or legendary world is marked down for lying outside the favourite build. They save for such a world before they build.
- **The swap rule.** From year ${WITS.mid} on they look at every world they know for the one that raises their Strength most in place of one of theirs. A trial fight against their own old self has to confirm it.
- **The early game.** They never open on a Prestige planet, judge worlds up to year ${WITS.early} by what they will be worth ${WITS.ahead} years later, and give the capital the resource their planets make least of.
- **The Heart, a weighted chance.** In year ${WITS.decide} each of them draws whether to go: ${pc(WITS.heart[WITS.hearts].clear)} if clearly the strongest, ${pc(WITS.heart[WITS.hearts].close)} in a close field, ${pc(WITS.heart[WITS.hearts].weak)} if clearly weaker. Who goes is standing there when it opens. Who stays away is asked again every ${WITS.again} years, and if nobody would go, the strongest does.
- **Late, no chase is too long.** From about year ${WITS.cross[0] + WITS.cross[1] / 2} on, another year for each rival and each game, they set off after anybody they expect to beat, however far away, if they get there before the end and the fight is worth the years on the way: it has to bring at least ${pc(WITS.worth)} of the Prestige that their own planets, or those of an average system, make in that time. Standing far away is no safe place late in the game; moving on can be.
- **No waiting for nothing.** They leave a world that somebody else has taken. The older thinking sometimes waited there for the rest of the game.

What only Fierce does:

- **Late, fighting first.** From year ${WITS.late} on Strength counts for more, buildings that only earn give way to ones that fight, and they fly much further for a fight they can win, first of all for the ones that pay most Prestige.

Three more of his rules were tried and dropped, because rivals with them won no more often: the favourite build replaced by whatever they hold most of, fighting raiders on the way to a purchase, and taking chances when far behind (\`RIVALS-answers.md\`, parts 5 and 6).

Tough plays on equal terms with you: no extra earnings, the same prices. A strong computer player (it earns more than its planets make) wins 83% of 480 games on Calm, 73% on Tough and 56% on Fierce.

${head('Difficulty', 'They earn more than you would, from the start to year 60', 'Of Energy')}
${Object.values(FOES).map((f) => row(`**${f.name}**, "${f.line}"`, `${pc(f.boost[0])} to ${pc(f.boost[1])}`, `${pc((f.energy ?? f.boost)[0])} to ${pc((f.energy ?? f.boost)[1])}`)).join('\n')}

On the Large map Fierce earns ${pc(SIZES.large.foes.fierce.boost[0])} to ${pc(SIZES.large.foes.fierce.boost[1])} more, and of Energy ${pc(SIZES.large.foes.fierce.energy[0])} to ${pc(SIZES.large.foes.fierce.energy[1])}, because Large gives a good player more to take. Everybody pays the same prices.

Before the rivals learned Brian's rules, Tough earned ${pc(FOES.even.was.boost[0])} to ${pc(FOES.even.was.boost[1])} more and paid ${pc(FOES.even.was.ease)}, Fierce ${pc(FOES.fierce.was.boost[0])} to ${pc(FOES.fierce.was.boost[1])} and ${pc(FOES.fierce.was.ease)}. That game is still there: add \`?rivals=old\` to the address.

## 23. The reveal

The heart of the game's appeal, and the most worked on part.

**Common worlds:** the planet turns in the light, one film of one of its traits passes by, and the card is there after about 7 seconds. No darkening, no flash, no press needed.

**Rare worlds:** two films, the rare trait last. **Legendary worlds:** a film for every trait, the unique one last. The Heart has four.

- Every reveal opens the same way whatever the rarity. Each trait lands on a beat of the music: the first after about ten seconds, each further one about seven seconds later. Then a breath: is there another?
- **The dark, the held breath and the flash come once,** before the last trait of a rare or legendary world.
- The rarity of the world is said only after the last landing. Then the picture stays until you press.
- **The card** at the end: the globe, name, rarity, home climate, every trait with its numbers and what makes it rare, price, and where it would fit in your system.
- A legendary world you had clues about gets one more moment on the map before it starts: everything goes dark except a light over the place.
- Any reveal can be skipped at any time and watched again later, from your own planets, from a rival's, and from the map.
- **Phones held upright get their own narrow films,** a quarter of the size, and the films are fetched while you are still flying.

There are ${new Set(WORLDS.flatMap((w) => w.clips.map((c) => c.src))).size} films, and no two worlds play the same one (Brian, 2026-12-31: "Let's make new clips for all 10 of these cases").

## 24. Screens and controls

**The map** fills the screen. **Top:** the year and four speed buttons, the four resources with stock and yearly output, the four rivals with their Prestige, and buttons for finding your system, the log, help and sound. **Bottom:** your six rings as a board, with planets, people, buildings, moons, yearly output, Strike and Health, lines showing who helps whom, the set counters, the capital, Strength and Health. **Above the board:** your probes (a press shows one of them), your system and Go on.

- **A place on the map** opens a card that says what it is, what a probe could do there and what your system could do, with the years it takes and, for a world, the Energy you will have on arrival. On the map a white arrowhead marks what a probe can do and a gold star what needs your system.
- **A planet of yours, or of a rival,** opens the same card as a world on the map. Without scrolling it shows the name and rarity, its Unique in gold, what it earns, how it fights, and the one thing to do now (fly there, capture, build, chase). Below: buildings, Food, moon, home rings, people, and what each number is made of. Its picture plays its reveal.
- **A rival's name** opens their board under the top line, with the forecast and the chase.
- **Capturing** puts the new world in your hand: choose a ring, see the change, confirm.
- **The log** keeps everything that happened with its amounts, and a press takes you to the place.
- **Tips** come one at a time, the first time each thing matters, beside the thing itself.
- **Keys:** Space stops and starts, F changes the speed, 1 and 2 show a probe, 3 picks up your system, Shift queues, L opens the log, Escape puts things down. A right click sends the system.
- **On a phone:** taps and drags do everything; the board fits the width, set counters have a row of their own, and long panels scroll.

**The ending:** five chapters side by side over the films of your own worlds: who won and by how much, your six planets and the standing; a graph of everybody's Prestige with up to six numbered turning points; your final system; your greatest finds and what they earned; a few totals.

## 25. Sound and music

- Each element has reveal music of its own, each pair of elements a richer one with two leading voices, and the Heart its own: sixteen pieces. They are built in parts so that every landing falls on a beat, whatever the number of traits.
- The map has a quiet background, and small sounds for arriving, finding, building and warnings. Every kind of strike has its own sound in a fight.

## 26. Replays: what differs from game to game

- **${A.common + A.rare + A.legendary + 1} worlds lie on the Standard map** and ${Q.common + Q.rare + Q.legendary + 1} on the Large one, and five more are where the systems start, out of ${WORLDS.length}. The browser remembers what you saw in earlier games and puts those worlds last.
- On Standard about 4 of the 18 rare and legendary worlds were also in the game before; on Large 24 of 30 (19 of its 20 rare and 5 of its 10 legendary ones), because the library holds only 21 and 15. Large pays for its supply with variety until there are more worlds.
- A strong computer player wins more often on Large: 79% of 240 games against Tough, 73% of 480 on Standard. Against Fierce it is about the same on both, 58% and 56%, because Fierce has larger bonuses on Large.
- The whole map is laid out anew, turned by a chance angle, and the five systems are dealt round it.
- On Calm the rivals set out with other favourites; which legendary worlds are spoken of changes; so do the first three planets offered.
- **The Heart is always the same world.**

## 27. Balance today

Whole games between five automatic players. Nobody among them plays as well as a person, so this shows the shape, not the fun.

${bal}

## 28. Weak spots and open questions

**Known weak spots**

- The capital's calling rewards filling a hole (section 12).
- Tough and Fierce still need bonuses, though smaller ones than before (section 22).
- Rivals end the game with thousands of Energy they found no use for (about 6,300 on Tough and 10,100 on Fierce). In the last thirty years there is too little left to buy.
- Fire systems win least often among the elements now (13% of their games, where a fifth is even), and they lose most fights. Before the rivals changed it was Water.
- The Bastion and the Arsenal are hardly ever the best building by the automatic players' reckoning.
- Brian: a build for Prestige is not a way to win against a person. Among the automatic players it now wins as often as the others.

**Open questions**

- **Should planets keep fixed identities, or be made anew each game?** Fixed ones give "very strong identity and thematic resonance for the Legendary/unique bonuses especially", but it "reduces game to game variance pretty meaningfully". On the table: a larger library (about 300 worlds), wholly random planets, or a middle way in which legendary worlds stay fixed and the others roll one of their traits.
- Which of the three designs should replace the callings?
- Do buildings earn their place at all, next to planets, people and technologies?

**Ideas waiting**

- **Elite raider camps:** "Elite raider camps with large resource rewards. Tougher fights to leverage your combat power on".
- **Raising a planet's rarity:** "Have a rare way to increase a planets rarity, no new clips required, but set effects for upgrading a planet to match now being Rare or Legendary (can't upgrade a legendary)". One rank up would be enough.
- **More rules from Brian's own thinking.** The first round is in the game (section 22). Dropped rules could be tried again after the changes to fighting power.
- **Combined sets:** "like having 2 water and 2 fire means you also get 2 Steam, etc.."
- **Stranger worlds:** a few rare and legendary ones that show nothing from Earth; the power does what the picture shows.
- Another world at the Heart each game; legendary worlds that answer each other; a capital that can be besieged late; rivals that talk and offer peace; a second job for probes.

## 29. What was tried and removed

Worth knowing before suggesting them again.

- **Colonies left behind on the map.** They break the picture of one travelling system.
- **Supply, Prosperity and three buildings on a planet** (version one). Too many small decisions.
- **Breaking away from a losing fight.** Removed: "lets just remove Break Away as a mechanic for now".
- **Cheaper prices for whoever trails.** Removed on his word; the leader at year 60 now wins more often.
- **The first Relay, which set off other planets and other Relays.** It multiplied. Since 2027-01-01 a Relay sets planets off again, but never another Relay.
- **Pathfinders you could also steer.** They now fly alone and are three.
- **A symbol for the guards of unknown legendary worlds, element signs over the reveal, and the ceremony for common worlds.** They gave surprises away or stood in the way of the art.

## 30. Words of the game

${head('Word', 'Meaning')}
${row('System', 'A star with its planets, yours or a rival\'s')}
${row('Capital', 'The star itself: earns, has people, takes a calling, cannot be attacked')}
${row('Ring', 'One of six places for a planet')}
${row('At home', 'On a ring of its own climate')}
${row('Beside', 'The planet on the very next ring, inward or outward')}
${row('Dark', 'Out of Health: earns nothing, does not fight, comes back by itself')}
${row('Strike', 'How hard one hit lands')}
${row('Health', 'What a planet can take before it goes dark')}
${row('Strength', 'A whole system in a fight, as one number')}
${row('Reveal', 'Finding out what a world is')}
${row('Capture', 'Buying a revealed world for your system')}
${row('Calling', 'What the capital specializes in')}
${row('Great', 'A building raised to its second and last level')}
${row('The gate', `The ${TIME.gate} years somebody has to hold the Heart before it can be bought`)}

## 31. How it is made

- A web page; nothing to install. It saves in the browser. No accounts, no server, no other players.
- The films live in a public repository of their own, \`planet-clips\`, with its own site.
- Films and planet pictures were made with paid image and video models, about $25 for this version. Music and most sounds are composed in our own code.
- The rules hold no picture, so whole games can be simulated: \`npm run galaxy4-sim\` writes \`BALANCE-galaxy4.md\` (with \`-- --size=large\` its part for the Large map), and \`scripts/galaxy4-maps.mjs\` puts sizes of map side by side. An automatic check plays parts of games on laptop and phone before anything goes live.
- For whoever builds on it: \`HANDOFF-galaxy4.md\`.
`;
writeFileSync('DESIGN-galaxy4.md', md); console.log(md.length, 'letters');
