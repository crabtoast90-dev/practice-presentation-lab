# Open Galaxy: the full design

**What this is.** A complete description of the game as it stands in its fourth version, written as the reference for a master design conversation. It covers every rule, number and screen. The only thing left out is the list of single planets and their traits, which is in `PLANETS-galaxy4.md`.

- **Play it:** https://crabtoast90-dev.github.io/practice-presentation-lab/galaxy-4.html
- **Planets and traits:** `PLANETS-galaxy4.md` · **Three designs for the capital:** `DESIGN-capital-callings.md` · **Every decision and who made it:** `DECISIONS.md` · **Ideas and open questions:** `IDEAS.md`, all in the repository `crabtoast90-dev/practice-presentation-lab`
- **State:** a browser prototype for laptop and phone, one player against four computer rivals. Version three was scored fun 4.7 and look 4.7 by Kelly. Version four has no scores yet.
- Numbers and tables here are written from the game's own data by `node tools/galaxy4/design.mjs`.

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

After **90 years** whoever has the most **Prestige** wins. Planets earn it, and winning a fight takes a share of the loser's. A game takes about 40 minutes to an hour, because time stops whenever something needs you.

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
- **The second half must stay worth playing.** Worlds hidden by dust, comets that grow, the Heart in year 60 and Prestige taken in fights all serve that.
- **Surprises stay surprises.** Nothing on the map gives away an unknown legendary world unless there was a rumour about it.
- **Common things are quick, special things take their time.** Commons are revealed without ceremony; rare and legendary worlds wait for your press on their last picture.

## 3. The course of a game

| Year | What happens |
|---|---|
| Before the start | Choose how hard the rivals are, and the first of your planets out of three common worlds of different elements and resources |
| 0 | One planet, one person in it and one in the capital, 36 Energy, 2 probes that explore by themselves. You see everything within two jumps |
| 2 to 4, 14 to 18, 28 to 33 | A rumour of a legendary world, if one is left that you know nothing of |
| 4, then every 6 years | One band of raiders leaves a camp in each sector (these times are Standard's; Large in section 15) |
| 9 on | Comets, a new one every 1.7 years |
| 20 | Your capital can take its calling |
| 30, 46, 62 | Dust clears and shows 15, 10, 10 new worlds |
| about 35 | Six planets: from now on a new one replaces an old one |
| 50, then every 4 years | Strong raiders appear at the edge of the map, 5 times in all, each in front of a legendary world nobody has seen |
| 60 | The Heart opens. If you lead, everybody now turns on you |
| 90 | The end. The most Prestige wins, and nothing else counts |

The feel of the three parts: **collecting** (to year 30), **choosing** (swaps, Great buildings, the calling, to year 60), **contesting** (the Heart and the leader, to the end). More than half of all Prestige is earned after year 60.

## 4. The clock

- One year lasts 8 seconds at normal speed. There are two faster speeds, twice and four times.
- **Time runs only after you press Go on.** Orders can be given while it stands still.
- It stops by itself when: your system arrives; a probe finds a world; you can afford a building; there is news of a legendary world; a technology is ready; dust clears; the Heart opens; a rival starts opening its gate; somebody hunts you; raiders are a jump away, unless you would beat them easily; a world you were waiting to afford can be paid for. The first four can be switched off in Help.
- **Fights happen outside the years.** The galaxy stands still, the fight plays out in its own seconds, then the years go on. Fights between rivals are settled at once and only reported.
- While something is asked, nothing runs. A fight is never interrupted by a question.
- The game saves itself about once a year in the browser and continues where you left it, paused.

## 5. The four resources

| Resource | What it does | How it is used |
|---|---|---|
| **Energy** | Energy buys planets and buildings. | Piles up; you spend it |
| **Food** | Food grows the population of your planets and your capital. Each person adds 5% to what their planet earns, its Strike and its Health. | Shared out at once; it never piles up |
| **Science** | Science piles up. Each time it reaches the next mark, you choose one of three technologies. | Piles up to the next mark |
| **Prestige** | Prestige is the score. The most after 90 years wins. | Only grows, except when you lose a fight |

**How a planet's yearly output is worked out:**

1. Take the number in its trait.
2. Add up all percentages: at home, neighbours, conditions of its trait, sets. They are **added**, never multiplied with each other. Then multiply by its people (5% for each after the first), on their own (Brian, 2026-12-31).
3. A Foundry multiplies the result. Gardens and Observatories add their amount.
4. **Technologies come last** and count on everything the place puts out, from whatever source. Two technologies also count on each other. (Brian: "It should apply to all output, all technologies with % bonuses should work this way".)

Pointing at a resource at the top, or tapping it on a phone, lists every place that makes some and every reason with its own amount.

## 6. Your system: rings, climate, people

**Six rings**, from the star outwards. One planet to a ring.

| Ring | Climate | Strikes a second in a fight |
|---|---|---|
| 1 (innermost) | Hot | 0.6 |
| 2 | Hot | 0.54 |
| 3 | Mild | 0.47 |
| 4 | Mild | 0.42 |
| 5 | Cold | 0.37 |
| 6 (outermost) | Cold | 0.33 |

- **At home:** a planet on a ring of its own climate earns 50% more. Whoever holds the Heart has every planet at home on every ring, and each earns 100% more for it (Brian, 2027-01-01; until then 50%, and the Heart made every set count as one step further).
- **Inner planets strike more often. The outermost planet is hit first.** So a ring is a choice between earning, hitting and standing in front.
- **Beside** means the planet on the very next ring, inward and outward. A free ring or a planet that is knocked out breaks the link (Brian, 2027-01-01: "I don't like neighboring skipping empty rings, remove that").
- Planets can be rearranged at any time outside a fight, free, by dragging. Before you let go, the page shows what you gain and lose, in numbers and in words: who helps whom now, who no longer does.

**People.** Every planet and the capital have people. **Each person after the first adds 5%** to what the place earns, how hard it strikes and how much Health it has.

- All Food of a year is shared evenly between the planets and the capital. Nobody can send it anywhere else.
- Every next person costs more Food:

| Person number | Food for that one | What the place now has |
|---|---|---|
| 2 | 5 | +5% |
| 5 | 17 | +20% |
| 10 | 56 | +45% |
| 15 | 112 | +70% |
| 20 | 184 | +95% |

- A world nobody has taken gains a person every 9 years by itself, so late worlds arrive already settled.

## 7. Planets, rarity and traits

There are **143 worlds**: 86 common, 34 rare, 23 legendary. Each has a name, a kind of place, a look of its own, a home climate and its traits. The same world never appears twice in one game.

| Rarity | Traits | Price before it grows | Health |
|---|---|---|---|
| Common | one that earns, one that fights | 34 Energy | 150 |
| Rare | the same, and one of the two is of rare strength | 84 Energy | 185 |
| Legendary | one ordinary, one rare, and a **unique** one that changes a rule | 182 Energy | 235 |

**Traits that earn** make one or two resources, and may add a condition: more beside a certain trait, from a number of people on, as the innermost or outermost planet, for each year with you (up to 100%), for each other planet of a kind; they may also make the planets beside them earn more, each of its own resource, whatever that is, or pay each time you win a fight.

**Traits that fight** have one or two elements and a Strike, and may add conditions: more beside a certain trait, more while outermost, more for its neighbours. Some also have more Health, or one of these, which stand beside the Strike as named keywords:

- **Barrage:** Each strike hits all enemy planets at once, not only the outermost. One planet alone takes all of it, each of four takes half, each of six 41%. What the strike leaves behind, such as Burn, is left on every one of them.
- **Haste:** It turns, and so strikes, this much faster than other planets on the same ring.
- **Frenzy:** It turns, and so strikes, this much faster with every second of a fight. At 5%, after 20 seconds it strikes twice as often.
- **Growth:** Each strike it makes in a fight makes all its next ones this much harder. It starts again in the next fight.
- **Revenge:** It strikes this much harder for each of your planets that has gone dark.
- **Rally:** All your planets turn, and so strike, this much faster for each of them that has gone dark. Only while this planet is still lit.
- **Rage:** The more it is hurt, the harder it strikes: up to this much, just before it goes dark.

**Traits that change during a fight** (about one world in six, so that a fight can turn) are Growth, Frenzy, Revenge and Rally.

**Unique traits** each belong to one legendary world and change a rule: a planet that comes back in every fight, all planets counting as neighbours, Burn that never fades, births that pay. The Heart had a second, faster travel, until Brian took it out on 2026-12-31: "Let's remove the warp drive move speed aspect of the unique."

**When a seventh world arrives** it takes the place of one you choose. It inherits that planet's moon and its people if there were more; the building is lost. A moon of an element the new planet has itself would do nothing there, so it goes back to your spare ones (Brian, 2026-12-31); on Cynosure, which has every element, that is every moon. The old planet stays behind on the map with nothing on it, and anybody can take it.

## 8. The five elements

| Element | What a strike does besides its damage | Strikes compared with the average | How to beat it |
|---|---|---|---|
| **Fire** | Its strikes leave Burn. It keeps hurting, Armour does not stop it, and when a planet goes dark half of its Burn passes to the next one. | 125% | Its Burn goes through Armour and grows as your planets fall. Beat it quickly. |
| **Ice** | Each strike puts Armour on your outermost planet. Every fourth Ice hit shatters the planet it lands on, dealing extra damage and freezing it. | 135% | Every fourth hit of its Ice planets shatters, and Armour covers its front. Burn goes straight through that. |
| **Water** | Each strike mends the planet with the smallest share of its Health left. That planet turns and strikes 25% faster for 1.5 seconds. If nobody is hurt, a planet picked at random does. | 120% | It outlasts you, and the planet it mends strikes faster. A few big blows beat it, small ones do not. |
| **Light** | Each strike puts a Charge on the planets beside it. A planet holds up to two, and its next strike spends them all: each makes it hit 70% harder. | 75% | Its strikes charge its other planets. Every planet you put out charges the rest less. |
| **Shadow** | Each strike has an Echo: it bounces on to the next enemy planet inward, at half strength. The planet's other elements do their work once for every planet the strike hits. | 160% | It also hits the planets behind your outermost one. Mending holds against it. |

The numbers behind them:

- **Burn:** 110% of a Fire hit stays as Burn. Every second 17% of the Burn hurts, through Armour, and 11% of it fades. When a planet goes dark, 50% of the Burn on it passes to the next one that is hit; with four Fire 75%, with six all of it.
- **Armour:** each strike puts up 0.85 times its strength on your outermost planet.
- **Shatter:** all your Ice planets count together, and a strike that hits several planets counts once for each. Every 4th Ice hit strikes 2 times as hard (3.5 times with four Ice), and the planet it lands on stands still for half a second: it neither turns nor strikes. Once it has thawed it cannot be frozen again for a quarter of a second. Who holds a shatter ready, and how many hits it still takes, stands beside the planets in a fight.
- **Mending:** each strike mends your most hurt planet, the one with the smallest share of its Health left, by 1.1 times its strength. 70% of what nobody needs goes into its next strike. That planet turns, and so strikes, 25% faster for 1.5 seconds. If nobody is hurt, one of your planets that has no such speed yet gets it, picked at random. Each further Water planet that mends the same planet in that time adds 50% of what the one before it added. With six Water every strike of a Water planet also mends all your other planets, each by 50% of what it mends the one it chose, and they turn 20% faster for that time, hurt or not. Several Water planets add up as before, the strongest first, so a weaker speed never replaces a stronger one: six of them come to at most 39.4% on a planet that is never chosen and 78.8% on one that always is.
- **Charge:** each strike of a Light planet puts a Charge on the planets beside it. A planet holds up to 2 Charges, and its next strike spends them all: each makes it hit 70% harder, with four Light 110%. With six Light every strike of a Light planet charges all your other planets, and they hold up to 3, so three make a strike hit 4.3 times as hard. A Light planet that is also Shadow charges once for every planet its strike hits.
- **Echo:** the strike bounces on to the next enemy planet inward, at 50% of its strength. It stays the same strike: a Charge, Burn or a shatter in it goes along, and it counts as no strike of its own.
- A planet with two elements does both, and its Strike is the average of the two.

## 9. Two, four and six of a kind

The planets you carry are counted by trait, elements and resources alike. A planet with two elements counts for both. The counters stand beside your rings. Two and four are common goals; six means every planet you have.

| Trait | Two | Four | Six |
|---|---|---|---|
| **Fire** | Burn is 75% stronger | When a planet goes dark, three quarters of its Burn passes on | When a planet goes dark, all of its Burn passes on |
| **Ice** | 75% more Armour | Shatters hit 3.5 times as hard | Ice strikes add 1.25% of the Armour on all your planets |
| **Water** | Mending is 75% stronger | Planets you mend turn 40% faster | Every strike of a Water planet also mends and quickens all your other planets, at half: they turn 20% faster |
| **Light** | Light planets strike 60% harder | Each Charge makes a strike 110% harder, not 70% | Strikes of Light planets charge all your other planets, and a planet holds up to three Charges |
| **Shadow** | Echoes bounce on to the next two enemy planets, at three quarters strength | Echoes bounce on to the next four enemy planets | Echoes bounce on to every enemy planet |
| **Energy** | You earn 20% more Energy | Everything costs 15% less | Everything costs 35% less |
| **Food** | You earn 25% more Food | Each person adds 6.5% to earnings, Strike and Health, not 5% | Each person adds 9.5% to earnings, Strike and Health |
| **Science** | You earn 25% more Science | Choose from four technologies | Every technology you choose brings a second one from the same choice |
| **Prestige** | You earn 25% more Prestige | You earn 60% more Prestige | You earn 100% more Prestige |

**Smaller bonuses on Energy** (Brian, 2027-01-01: "lets try and reduce energy scaling throughout the game by about 30%"). Since rules number 47 every bonus that raises Energy is about a fifth to a quarter smaller, so a strong system makes some 12 to 15% less Energy early and about 30% less from year 50 on. Those that raise all four resources give less of all four.

**"You earn more"** (Brian, 2026-12-31: "simplify this to say you gain more of X and have it apply to things like comets and combat"). Whatever says so, a technology, the set of a resource or one of the two worlds that raise everything, raises all you get of that resource: what planets, buildings and the capital earn, comets, wrecks, camps, won fights and Prestige taken from a rival. These lines multiply each other, and each thing is raised once, by the lines of its own resource. The capital's own Shining Capital, Metropolis, being at home and the Foundry raise only the place they name. The Prestige that The Long Loan makes of Energy is raised by nothing more.

Planets that are dark do not count. **In a fight the bonuses hold:** each system, raiders included, keeps from the first second to the last the ones it went in with, whichever planets fall. A world's own Unique rule still ends when that world is knocked out (Brian, 2026-12-28).

## 10. Moons

A moon carries one element. Hung on a planet, it lets that planet fight with that element **as well**, and counts towards the sets. Once hung it stays there; hanging another one on the same planet gives you the first back. It cannot be hung on a planet that has its element already, so never on Cynosure. Moons lie loose on the map (4 in each sector), and one kind of raider camp holds one.

## 11. Buildings

One building to a planet. It can be made **Great** once, for much more. A game holds about ten building decisions, on purpose: "I think we probably want the buildings to cost more and the decisions around them to be less frequent".

**A building does and costs the same on every planet** (Brian, 2027-01-01; from 2026-12-30 until then it went by the rarity of its world). The first costs 80 Energy. **Buildings grow dearer by the same rule as worlds** (Brian, the same evening: "Cost scales with gold spent on buildings, just as planet cost scales with gold spent on planets"): for every 100 Energy of buildings ever bought, counted at the first price and not at what was paid, the next one costs 10% of its first price more. So a building adds 8%, and making one Great 40%. One that was taken down or lost still counts. Making one Great costs 5 times what a building costs at that moment. Worlds do not make buildings dearer, nor buildings worlds. Bulk Orders and the Energy set take their share off.

| Bought before | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 6 and 1 made Great | 6 and 3 made Great | 6 and 6 made Great |
|---|---|---|---|---|---|---|---|---|---|---|
| The next building, Energy | 80 | 86 | 93 | 99 | 106 | 112 | 118 | 150 | 214 | 310 |
| Making one Great, Energy | 400 | 432 | 464 | 496 | 528 | 560 | 592 | 752 | 1,072 | 1,552 |

| Building | What it does | Great |
|---|---|---|
| **Foundry** | This planet earns 35% more resources | This planet earns 117% more resources |
| **Gardens** | +6 Food a year | +24 Food a year |
| **Observatory** | +7 Science a year | +29 Science a year |
| **Arsenal** | +70% Strike | +200% Strike, and it gives Barrage. If it has Barrage already, every enemy planet takes half as much again |
| **Bastion** | +150% Health | +600% Health |
| **Relay** | When this planet fires, your planet on the very next ring inward also fires, at 40%. Relays don't trigger other Relays | When this planet fires, your planets on the very next rings inward and outward also fire, at 60%. Relays don't trigger other Relays |

- **Every bonus counts on all the others** (Brian, 2027-01-01): 50% more is 50% more of all the planet has, whether from a trait, its home, a neighbour, a set, a building, a calling, its people or a technology. Something counted ("for each other planet") is added up within its own line first. The card of a planet also says it in numbers: "+470 Health (376 → 846)" (Brian, 2026-12-31).
- **A replaced planet's building moves to the new planet**, Great or not (Brian, 2027-01-01, taking back "a replaced building is lost" of 2026-12-30). So do its people, and its moon unless the new planet has that element already.
- A building can be torn down for nothing back, to make room for another. The next one costs what the next one costs.
- **A Great Foundry and a Great Bastion help only their own planet** (Brian, 2027-01-01). Their numbers were set so that they are worth what they were with the planets beside them: over the systems of 48 played games the best place for a Great Foundry earned the same at 94%, and all the Health a Great Bastion gave came to 391% of its own planet's.
- **The Relay sets others off.** When its planet fires, your planet on the very next ring inward fires too, with a Great one the one on the next ring outward as well. It reaches across no empty ring and no dark planet (Brian, 2027-01-01: "Relay changes too"). What is set off does all a strike does (Burn, the Ice count, Charges, mending, bounces) at that share of its strength, and it sets nothing off itself. On your innermost planet a plain Relay does nothing. It is the third Relay: the first set others off and Relays in a row set each other off, "by far the best late game building due to their muktiplicative nature"; the second borrowed Strike.
- **A Great Arsenal gives Barrage.** Each of several enemy planets takes 1 through the root of their number, at least 40%. On a planet that has Barrage already each takes 1.5 times that, never more than the whole strike: of six, 40.8% becomes 61.2%.

## 12. The capital and its calling

The capital is your star. It cannot be attacked, does not fight, and makes the same of everything each year: 3 Energy, Food, Science and Prestige in years 0 to 9, 1 more of each every 10 years, 11 from year 80 on (Brian, 2026-12-30: "This is the baseline output of your capital."). It has people like a planet, and they raise this as they raise a planet.

**In year 20** it takes one calling, for good. What the calling gives **grows with the year by itself**, every 10 years until year 80; no Energy raises it and the people of the capital do not count for it (Brian, 2027-01-01). Sets and technologies raise it with all else the capital puts out. The numbers lie 30% under what his own callings paid him in eleven logged games, in which he raised them for Energy.

| Calling | What it gives | From year 20 | From year 30 | From year 40 | From year 50 | From year 60 | From year 70 | From year 80 |
|---|---|---|---|---|---|---|---|---|
| **Exchange** | Energy a year | 4 | 10 | 16 | 28 | 36 | 46 | 60 |
| **Granary** | Food a year | 4 | 10 | 16 | 28 | 36 | 46 | 60 |
| **Academy** | Science a year | 4 | 8 | 14 | 24 | 31 | 40 | 52 |
| **Court** | Prestige a year | 3 | 7 | 12 | 20 | 27 | 35 | 46 |
| **War Council** | more Strike on all planets | 10% | 25% | 45% | 80% | 110% | 140% | 185% |
| **Citadel** | more Health on all planets | 15% | 30% | 55% | 100% | 130% | 170% | 220% |

**Known problem.** Brian: "Right now the system is simple and the correct choice is usually to take the resource you have the least generation of, which is the opposite of what we want from a specialization system". Three designs that answer it are written in `DESIGN-capital-callings.md`: The Seventh Planet (rewards what you have), The Furnace (what you earn), The Charter (what you do). None is built.

## 13. Technologies

- Science piles up. The first mark is 18, and each next one is 35% further: 18, 24, 33, 60, 109, 268, 660 for the first, second, third, fifth, seventh, tenth and thirteenth.
- At each mark you choose **one of three**. With four Science planets, one of four; with six, a second one from the same choice comes along.
- The more of a trait you carry, the likelier its technologies are offered. Never two of the same trait at once, and never two of the general fighting ones.
- Strong ones appear after your third technology.
- A choice can be left open; Science goes on piling up.
- **The dividing line:** a technology makes something you do stronger; only legendary worlds break rules.
- **Five for each element and each resource, the rest for everybody** (Brian, 2027-01-01). The newer ones pay for something you do or own (a world revealed, a birth, a fight won, a legendary world held) rather than adding one more share on top of everything: the game multiplies enough already.

| Technology | Belongs to | When | What it does |
|---|---|---|---|
| **Kindling** | Fire | early | Your Burn is 50% stronger |
| **Wildfire** | Fire | early | Fire planets strike 25% more often |
| **Flashover** | Fire | strong | When an enemy planet goes dark, another 50% of its Burn passes on |
| **Tinderbox** | Fire | early | Every enemy planet starts a fight with Burn worth 25% of its Health |
| **Backdraft** | Fire | strong | When an enemy planet goes dark, all your Fire planets strike at once |
| **Tempered Ice** | Ice | early | You put up twice as much Armour |
| **Glacier Plates** | Ice | early | Every planet starts a fight with Armour worth 50% of its Health |
| **Brittle Cold** | Ice | strong | Every third Ice hit shatters, not every fourth |
| **Cold Snap** | Ice | early | The first hit of every Ice planet in a fight shatters |
| **Shards** | Ice | strong | A shatter also hits the enemy planets beside its target, at 50% strength |
| **Deep Wells** | Water | early | Your mending is 50% stronger |
| **Undertow** | Water | early | Water planets strike 25% more often |
| **Flood** | Water | strong | Planets you mend turn another 30% faster |
| **Spring Tide** | Water | early | For the first 8 seconds of a fight all your planets turn as fast as if just mended |
| **Second Wind** | Water | strong | The first time a planet of yours falls below 30% of its Health in a fight, it is mended by 30% |
| **Great Lenses** | Light | early | Light planets strike 25% more often |
| **Focus** | Light | early | Charged strikes hit 40% harder |
| **First Light** | Light | strong | All your planets start a fight charged, and Light planets strike 40% harder |
| **Overcharge** | Light | early | A planet holds one more Charge, and Light planets give two at a time |
| **Lightspeed** | Light | strong | A planet with a Charge turns 35% faster |
| **Resonance** | Shadow | early | Your Echoes hit 50% harder |
| **Nightfall** | Shadow | early | Shadow planets strike 25% more often |
| **Chorus** | Shadow | strong | Your Echoes bounce on to one more enemy planet |
| **Afterimage** | Shadow | early | Shadow planets strike the moment a fight begins |
| **Twin Strike** | Shadow | strong | Every strike of a Shadow planet is followed by a second one at 40% strength |
| **Star Collectors** | Energy | early | You earn 20% more Energy |
| **Bulk Orders** | Energy | early | Buildings cost 30% less |
| **The Long Loan** | Energy | strong | A quarter of all the Energy you earn comes as Prestige as well |
| **Prospectors** | Energy | early | Each world you reveal brings Energy, more every year |
| **Patrons** | Energy | strong | Every building you buy brings Prestige worth 25% of its price |
| **Irrigation** | Food | early | You earn 25% more Food |
| **Settlers** | Food | early | Every world you take arrives with 4 more people |
| **Metropolis** | Food | strong | A planet or capital with 10 people or more earns 15% more of everything, and such a planet strikes 15% harder |
| **Census** | Food | early | Every person born on your planets or in your capital brings Science, more every year |
| **Jubilee** | Food | strong | In year 10, 20, 30 and so on, each of your planets gains 2 people |
| **Shared Archives** | Science | early | You earn 25% more Science |
| **Survey Corps** | Science | early | Each world you reveal brings Science, more every year |
| **Applied Theory** | Science | strong | You earn 1% more of everything for each technology you have |
| **Field Tests** | Science | early | Winning a fight brings Science, more every year |
| **Breakthrough** | Science | strong | Every fifth technology you learn is free |
| **Famous Skies** | Prestige | early | You earn 25% more Prestige |
| **Heralds** | Prestige | early | Winning a fight brings Prestige, more every year |
| **Monuments** | Prestige | strong | Every Great building brings 6 Prestige a year |
| **Wonders** | Prestige | early | Every legendary world you hold brings 15 Prestige a year |
| **Pageants** | Prestige | strong | Every set bonus you hold brings 4 Prestige a year |
| **Hardened Crust** | any system | early | All your planets have 30% more Health |
| **Siege Craft** | any system | early | All your planets strike 15% harder |
| **Slingshot** | any system | strong | In a fight all your planets turn and strike 4% faster with every second |
| **Ambush** | any system | strong | For the first 6 seconds of a fight you strike twice as often |
| **Star Drive** | any system | early | Your system travels 40% faster |
| **Shining Capital** | any system | early | Your capital earns 45% more of everything |
| **Terraforming** | any system | strong | The traits of planets at home earn 80% more instead of 50% |
| **Arcologies** | any system | strong | You earn 9% more of everything |
| **Salvage** | any system | early | Beating raiders brings Energy, more every year |
| **Comet Catchers** | any system | early | Comets give you twice as much |
| **Veterans** | any system | strong | All your planets strike 3% harder for every fight you have won, up to 30% |
| **Long Watch** | any system | strong | A planet you have held for 30 years earns 20% more and strikes 15% harder |
| **Master Builders** | any system | strong | A Great building costs as much as four buildings, not five, and counts as four towards the next price |

## 14. Prices

- Common world 34, rare 84, legendary 182. Buildings: section 11.
- **Worlds grow dearer with the worlds you took:** for every 100 Energy of worlds taken in this game, counted at the list price and not at what you paid, the next world costs 50% of its list price more. A world you gave up still counts, the Heart counts as a legendary one, the world you begin with counts for nothing (Brian, 2026-12-30: "the solve here is to have planets go up in price based on gold that you spend on planets, not on buildings").
- **Common ones are the cheap way:** after four common worlds a rare one costs 141 Energy, after four legendary ones 390.
- Buildings grow dearer with the Energy spent on buildings, by the same rule (see Buildings).
- Four and six Energy planets make everything cheaper, the technology Bulk Orders only buildings.
- If you stand at a world you cannot pay for yet, you can ask to be told: the years run on and stop when you have enough.

## 15. The map and everything on it

**Two sizes, chosen on the start page beside the difficulty.** Standard is the game Brian scored and what you get without asking. Large (2026-12-26) is made of the same worlds, laid out by the same rules; everything not named in this table is the same in both.

| On the whole map | Standard | Large |
|---|---|---|
| Places, with the Heart | 211 | 256 |
| Common worlds | 52 | 45 |
| Rare worlds | 12 | 20 |
| Legendary worlds, besides the Heart | 6 | 10 |
| Raider camps | 25 | 30 |
| Loose moons | 20 | 25 |
| Wrecks | 20 | 25 |
| Beacons | 15 | 20 |
| Empty places | 55 | 75 |
| Worlds that come out of the dust in years 30, 46, 62 | 15, 10, 10 | 15, 15, 10 |
| Years between two comets | 1.7 | 1.4 |
| Comets at once, at most | 7 | 9 |
| Years between two raids | 6 | 5 |
| Bands of raiders on the move, at most | 10 | 12 |
| Units across | 306 | 338 |
| How far a system flies in a year | 14 | 14 |

What makes the map fair holds on both: every sector has places and lanes of its own but as many of every kind, two common worlds beside each home, rare worlds at least two jumps from a home, the legendary worlds of a sector at least four. On Large that also goes for the second legendary world of a sector, which on Standard may lie three jumps away. On Large six or seven of the ten legendary worlds are spoken of, on Standard three or four of the six.

**Standard in detail.** A round map of **211 places** joined by lanes that never cross: the Heart in the middle and five sectors of 42 places, one for each system. Each is laid out differently, with as many places of every kind, and the homes stand evenly round the Heart.

| In each sector | How many | What it is |
|---|---|---|
| Home | 1 | Where that system starts |
| Common worlds | 10 | Two of them lie next to every home, which two is chance |
| Rare worlds | 2 | At least two jumps from any home |
| Legendary world | 1 | At least four jumps away, guarded. In three or four sectors there are rumours of it |
| One more world | 1 | Of the five on the map one is legendary, two are rare, two common. Nobody ever speaks of it |
| Raider camps | 5 | Each of the five holds something else |
| Loose moons | 4 | Your system picks one up by passing |
| Wrecks | 4 | Energy: 12 to 24, doubled by year 30, tripled by year 60. By passing |
| Beacons | 3 | A clue to a legendary world, read by a probe or your system |
| Empty places | 11 | Where comets can stop |

- **What you see:** places within 2 jumps of your system and one jump of a probe. An unknown world is a light in the colour of its element. It has to be **revealed** by a probe or your system before it can be bought.
- **Dust** hides 7 worlds of each sector until year 30, 46, 62, never the two beside a home. The map says when a cloud clears.
- **Comets,** on Standard, come from year 9 on, one every 1.7 years, at most 7 at a time, and stay until a system catches them (Brian, 2027-01-01; until then they burnt out after eight years). Only systems catch them, by passing (Brian, 2026-12-31: "comets can only be picked up by your system and are highly valuable"). The first one there takes: Energy (56 + 5.2 for each year of the game), Science (48 + 4.8 for each year of the game) or Prestige (40 + 6.4 for each year of the game).
- **Rumours.** On Standard three or four of the legendary worlds can be heard of. The first clue draws a wide ring on the map, the second a narrow one, the third shows the place. Clues come by themselves three times, between years 2 and 4, between years 14 and 18, between years 28 and 33, another year in each game, and from beacons, which speak of the nearest legendary world still open. No clue is about a world further from your home than 70% of the way across the map (Brian, 2026-12-31). No clue is ever about a world that a dust cloud still hides; a rumour that could only be about such a world waits until a cloud clears. (Brian, 2026-12-27, after flying to a hidden one on Large.) Until year 10 a beacon has a clue only if the last one, whoever gave it, is at least 2.5 years old (Brian, 2026-12-31: fewer clues early on). A beacon without a clue gives 10 Science plus 1 for each year.
- A legendary world without a rumour looks like any other light. Its guards are not announced either: flying there can be an ambush. (Brian: "lets remove that symbol and just accept you can get ambushed by raiders at undiscovered legendaries".)

## 16. Probes

Probes are fast, free and cannot be lost. They look; they take nothing, catch no comets and never fight. Everybody has 2, and they choose their own way: to the unknown world they reach soonest, or to where most is still dark. Until 2026-12-31 there were three kinds to choose from, two of them steered by hand (Brian: "Let's remove the other 2 modes right now and only have auto probes with 2 probes instead of 3.").

- A probe flies 30 units a year, your system 14. The map is 306 units across.
- Nobody can order them about.

## 17. Travel and chasing

- All five systems can be seen on the map at all times.
- Your system flies along the lanes, at once when told, several stops in a row if you like. Passing a moon, a wreck or a comet is enough to take it.
- **Every system flies faster as the game goes on,** yours and the rivals' alike: 20% faster from year 50, and another 20% of the plain speed from each of the years 60, 70, 80. Star Drive multiplies on top. Raiders (9 units a year) and probes keep their speed. The page says so at each step.
- It flies **straight through raiders it would beat** in a trial fight and goes round those it would lose to. A detour of more than a year is announced.
- **Chasing** a rival or a band of raiders: your system works out where to meet them and follows every change of their way. Within 2 places of them, counted along the lanes, it flies 30% faster than the quicker of the two; farther off it flies at its ordinary speed. Whoever is between two places counts as standing at the end of its lane that is nearer to the other. Before you begin, the card says when you gain and how long it should take if they hold their course.
- **A chase ends** when you catch them, call it off or fly elsewhere, when they may no longer be fought, or when you lose a fight. Beating somebody else on the way does not end it. Whenever it ends without the fight, the game says why.
- **Two systems in range of each other always fight,** chased or not, you and a rival or two rivals. Range is 7.5 units, a little over a third of an ordinary lane. They may not when the two of them fought in the last 6 years, or while one of them has no planet lit; a second fight waits until the first is over. Nobody else is bound by a truce.
- **You are told before you confirm a trip** whom you meet on the way and how that should go, and again when a system you can see is about to come within range of you. Your system goes round rivals it would lose to, as it does with raiders, unless you chase them or there is no way round.

## 18. Raiders

Small systems of hollow worlds, all of one element: Cinders (Fire), Shards (Ice), Bloom (Water), Lamps (Light), Husks (Shadow). They start with one or two planets and gain one every 24 years, up to six.

**How strong they are.** Trial fights find the strength at which they would be an even match for the **middle one** of the five systems, and they get a share of it. So growing strong pays, and falling behind is dangerous.

| Who | Share of an even fight | What beating them gives |
|---|---|---|
| Bands on the move | anything from 35% to 125% | Energy (12 + 0.6 for each year of the game) and one resource (8 + 0.5 for each year of the game; if it is Energy 7 + 0.43 for each year of the game) |
| Camps | about 55% | the same Energy and 10 more, and what the camp holds |
| Guards of a legendary world | about 72%, one planet more | the way to that world |
| Strong raiders at the edge of the map | by Strength instead: that of the middle system | a legendary world, revealed to whoever beat them |
| Guards of the Heart | about 72%, one planet more | the way to the gate |

**What the five camps of a sector hold,** a different one of six things each, shown before you attack: a moon; Energy (23 + 1.3 for each year of the game); Science (14 + 1.1 for each year of the game); Prestige (12 + 1.3 for each year of the game); Food (26 + 1.5 for each year of the game, split evenly among your capital and your planets like the Food of every year); the places of 3 unknown worlds.

**Strong raiders** (Brian, 2026-12-30: "A legendary that you cannot reveal until you can defeat the raiders."). They are there for whoever is not leading, and for whoever came to discover: a goal late in the game that lies far from the Heart and from the leader.
- **Where:** one at the outer edge of each sector, at the empty place farthest from the Heart that is at least three jumps from every home. 5 in a game, on Large 5.
- **When:** the first in year 50, then one every 4 years, in an order drawn for each game. Everybody is told, and they are marked on the map.
- **How strong:** set once, when they appear: the Strength of the middle one of the five systems, each counted with all its planets lit. It never changes afterwards, so a system that loses can come back stronger.
- **What lies behind them:** one of the legendary worlds not dealt in this game, drawn when they appear, and of those the ones you have not seen in your last games first. Nobody knows which until they are beaten; the rivals know no more than you do.
- **Beating them** reveals the world to you, in full. Then it can be taken at the price of any legendary world, by whoever stands there with the Energy.
- **They never move and never attack.** Flying past them is safe.
- **The rivals** go when a trial fight says they win and it is worth the way. One of Tough or Fierce that is not leading wants it more, and more the farther it lies from the leader.

**Bands** go for the nearest system within 42 units. If they win they steal 20% of your Energy, and raiders then leave you alone for 4 years. You can attack any raiders at any time. After losing to guards you can stay beside them without being attacked again until you say so.

## 19. Fights

**You prepare a fight; you do not steer it.** Rings, neighbours, moons, buildings and technologies decide. You watch it, at normal or double speed, pause it, or skip to the end.

1. Every planet turns on its ring and strikes each time it comes round; inner ones more often.
2. A strike hits the enemy's **outermost** planet, unless it has Barrage and hits them all. Then each takes less, but at least 40%.
3. Armour goes first, then Health. Burn ignores Armour.
4. A planet without Health goes **dark**: it neither fights nor counts for anything.
5. Whoever has no planet left loses. After 16 seconds every hit grows harder by 10% a second; after 40 seconds whoever has more of their Health left wins.

- **Health counts several times over in late fights,** the same for both sides, so that a fight still lasts about 15 seconds when strikes have outgrown Health. The page says how many times.
- **Afterwards:** dark planets return after 3 years, the winner's like the loser's, with half their Health. Planets mend 25% of their Health a year. A dark planet earns nothing. **Nobody ever loses a planet, a building or people.**
- **The winner gets** 14 Energy, 6 more for each planet put out, and part of the loser's Prestige, all of it raised by what says "You earn more". The loser loses the plain amount.
- **The forecast.** Before any fight a trial is run three times: as things stand, and with either side hitting a third harder. Only what comes out the same three times is called certain; otherwise "It could go either way". It also says what hurts you most and what would answer it.
- **After it,** you see who did how much damage, what else each planet put up, what fell first and why.

**Strength** is one number for a whole system: how strong an opponent it can just beat. It is found by trial fights against four fixed systems, each made stronger step by step until winning turns into losing, everybody at full Health; the four results are averaged. The same system always shows the same number, whoever looks. Of two systems from the same year within 2.5 times each other's Strength, the higher one wins at least nine fights in ten; when the two numbers are close, either may win. The rivals use the same number for the systems that exist, and a quick estimate of it for worlds they are only thinking about.

## 20. Prestige at stake

Losing to a rival costs 20% of all your Prestige until year 30, then less every year, down to 10% from year 60 on, because what raises Prestige grows with the years. The winner gets that much, raised by everything that says "You earn more Prestige". If you are ahead it costs more: 4.5% more for each time you have as much again as the others on average, up to 31% (from year 60 on 2.3% and 15.5%). A win never pays more than 3 times what the loser loses. Both amounts stand on a rival's card before you attack.

This is the main way back for whoever trails, and the reason to be strong when you lead. Raiders never take Prestige.

## 21. The Heart

The world in the middle, **Cynosure**, is the greatest there is: all four resources, all five elements, and two unique traits. Everybody knows it is there from the start.

1. It opens in **year 60**, under guard.
2. Somebody beats the guard.
3. That system has to **stay 5 years** to open the gate. Everyone is told at once. (Brian: "so other players have some time to react and try and contest you taking it".)
4. Leaving, or losing a fight there, throws the count away. Who lost there has to leave before trying again. One system at a time.
5. With the gate open it can be bought, at the price of a legendary world.

## 22. Rivals and difficulty

**The Vanth, The Orrery, The Cael, The Ninefold.** They play by the same rules as you, see only what they have explored, and are readable: their card shows their planets, yearly output, technologies, calling, the element and resource most of their planets carry, where they are flying and how a fight would go.

**There are two ways of thinking.** On **Calm** each rival sets out with a favourite element and a favourite resource and judges worlds by them, which gives clear builds to learn from. On **Tough** and **Fierce** they play by Brian's own rules, taken from how he plays (`RIVALS-answers.md`).

What both do, about three times a year:

- What a resource is worth to them shifts over the game: Energy, Food and Science early, Prestige and strength late.
- They try out every planet, ring, building, technology and calling in their head and take the best for its price.
- They weigh every trip by what it brings and how long it takes, and every hunt by a trial fight, the Prestige they would win and how long the chase should take. They begin none that should take more than seven years, but for Tough and Fierce late in the game (below).
- They keep clear of a system they expect to lose to, judged as they judge whom to chase, and fly past the others without minding a fight. One that has just lost leaves the winner's range while the truce holds.
- From year 58 on they would rather bring the leader down than fight each other. If that is you, the game says so.

What only Tough and Fierce do:

- **No sitting on commons, legendary worlds first.** From year 20 on, once every ring is full, a rare or legendary world only ever replaces a common one, as long as they hold more than one. A legendary that fits what they hold comes before one that starts something new, and no rare or legendary world is marked down for lying outside the favourite build. They save for such a world before they build.
- **The swap rule.** From year 20 on they look at every world they know for the one that raises their Strength most in place of one of theirs. A trial fight against their own old self has to confirm it.
- **The early game.** They never open on a Prestige planet, judge worlds up to year 20 by what they will be worth 10 years later, and give the capital the resource their planets make least of.
- **The Heart, a weighted chance.** In year 48 each of them draws whether to go: 95% if clearly the strongest, 55% in a close field, 20% if clearly weaker. Who goes is standing there when it opens. Who stays away is asked again every 4 years, and if nobody would go, the strongest does.
- **Late, no chase is too long.** From about year 65 on, another year for each rival and each game, they set off after anybody they expect to beat, however far away, if they get there before the end and the fight is worth the years on the way: it has to bring at least 70% of the Prestige that their own planets, or those of an average system, make in that time. Standing far away is no safe place late in the game; moving on can be.
- **No waiting for nothing.** They leave a world that somebody else has taken. The older thinking sometimes waited there for the rest of the game.

What only Fierce does:

- **Late, fighting first.** From year 66 on Strength counts for more, buildings that only earn give way to ones that fight, and they fly much further for a fight they can win, first of all for the ones that pay most Prestige.

Three more of his rules were tried and dropped, because rivals with them won no more often: the favourite build replaced by whatever they hold most of, fighting raiders on the way to a purchase, and taking chances when far behind (`RIVALS-answers.md`, parts 5 and 6).

Tough plays on equal terms with you: no extra earnings, the same prices. A strong computer player (it earns more than its planets make) wins 83% of 480 games on Calm, 73% on Tough and 56% on Fierce.

| Difficulty | They earn more than you would, from the start to year 60 | Of Energy |
|---|---|---|
| **Calm**, "Room to look around" | 0% to 10% | 0% to 10% |
| **Tough**, "They keep up with you" | 0% to 0% | 0% to 0% |
| **Fierce**, "They mean to win" | 7% to 22% | 13% to 28% |

On the Large map Fierce earns 10.5% to 33% more, and of Energy 19.5% to 44%, because Large gives a good player more to take. Everybody pays the same prices.

Before the rivals learned Brian's rules, Tough earned 15% to 60% more and paid 90%, Fierce 35% to 110% and 75%. That game is still there: add `?rivals=old` to the address.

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

There are 223 films, and no two worlds play the same one (Brian, 2026-12-31: "Let's make new clips for all 10 of these cases").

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

- **71 worlds lie on the Standard map** and 76 on the Large one, and five more are where the systems start, out of 143. The browser remembers what you saw in earlier games and puts those worlds last.
- On Standard about 4 of the 18 rare and legendary worlds were also in the game before; on Large 24 of 30 (19 of its 20 rare and 5 of its 10 legendary ones), because the library holds only 21 and 15. Large pays for its supply with variety until there are more worlds.
- A strong computer player wins more often on Large: 79% of 240 games against Tough, 73% of 480 on Standard. Against Fierce it is about the same on both, 58% and 56%, because Fierce has larger bonuses on Large.
- The whole map is laid out anew, turned by a chance angle, and the five systems are dealt round it.
- On Calm the rivals set out with other favourites; which legendary worlds are spoken of changes; so do the first three planets offered.
- **The Heart is always the same world.**

## 27. Balance today

Whole games between five automatic players. Nobody among them plays as well as a person, so this shows the shape, not the fun.

Made by `npm run galaxy4-sim`. 32 whole games between five automatic players, all thinking like the rivals of Tough and earning the same, and 16 for each other way of playing. Nobody is perfect here: these show the shape, not the fun.

| Element | Wins its game (a fifth is even) | Prestige at the end |
|---|---|---|
| Fire | 19% | 6941 |
| Ice | 19% | 7242 |
| Water | 16% | 7416 |
| Light | 16% | 8447 |
| Shadow | 31% | 8493 |

| Resource | Wins its game (a fifth is even) | Prestige at the end |
|---|---|---|
| Energy | 32% | 7855 |
| Food | 11% | 8178 |
| Science | 23% | 8269 |
| Prestige | 13% | 6523 |

| Fights between systems: row beats column | Fire | Ice | Water | Light | Shadow |
|---|---|---|---|---|---|
| Fire | - | 67% | 55% | 37% | 37% |
| Ice | 33% | - | 47% | 42% | 30% |
| Water | 45% | 53% | - | 49% | 34% |
| Light | 63% | 58% | 51% | - | 42% |
| Shadow | 63% | 70% | 66% | 58% | - |

| Way of playing (first player) | Wins |
|---|---|
| Brian's rules, like the four rivals | 44% |
| The thinking before them (still that of Calm): prefers its own two traits | 19% |
| The thinking before them, taking the best of everything | 31% |
| The rules, with every planet on its own climate whatever else it costs | 19% |
| The rules, but never moves a planet | 13% |
| The rules, hardly caring for strength | 31% |
| The rules, living for fights | 13% |

| Measure | Now |
|---|---|
| First fight of the first player, middle game | year 11 |
| First fight between two systems, middle game | year 25 |
| Fights of the first player in a game | 17.6 |
| Of those, lost to raiders | 2% |
| Fights between systems in a game | 11.7 |
| Seconds a fight lasts, before year 30, to 60, after | 16, 15, 14 |
| Map unseen at the end | 6% |
| Worlds the first player knows at the end | 55 |
| The strongest at year 60 wins (Strength, every planet lit and at full Health; at a tie the one with more Prestige; the measure since rules number 47) | 47% |
| The leader in Prestige at year 60 wins (the measure until rules number 46, "Leader at year 60 wins") | 44% |
| First beats second by (middle game) | 1.4 times |
| Loser of the first big fight wins (a fifth is even) | 16% |
| Orbit full (six planets) | year 38 |
| Worlds taken, and after year 60 | 10.0, 3.3 |
| Leader at year 45 wins (a fifth is even) | 28% |
| Places seen by the first player at years 30, 45, 60, 75 | 62%, 72%, 80%, 87% |
| Health the winner of a fight between systems keeps, and how many of these fights end with it above 90% | 87%, 69% |
| Worlds the first player knows at years 30, 45, 60, 75 | 22%, 37%, 52%, 66% |
| Worlds its probes and system find after year 45 | 27.3 |
| Comets the first player catches | 2.5 |
| Its fights after year 60 | 7.1 |
| Share of all Prestige earned after year 60 | 68% |
| The Heart is taken | in 100% of games, year 65 in the middle game |
| Callings of the capitals | Exchange 76, Academy 61, Granary 23 |
| Times a capital is raised, all five together | 0.0 |
| What raider camps gave, in a game | food 1.5, maps 1.0, prestige 1.1, energy 1.2, science 1.0, moon 1.3 |
| Buildings standing | Gardens 40%, Observatory 22%, Bastion 21%, Arsenal 8%, Foundry 6%, Relay 3% |
| Technologies most chosen | Applied Theory 3.2, Jubilee 3.0, Settlers 2.7, Census 2.7, Prospectors 2.7, Metropolis 2.7 |
| Least chosen | Siege Craft 0.0, Hardened Crust 0.0, Master Builders 0.2, Shards 0.3, Veterans 0.3, Tempered Ice 0.4 |
| Energy left over, a system | 1839 |

| Year | Energy | Food | Science | Prestige | Strength | Planets | Buildings | Technologies | People in a place | Energy in hand |
|---|---|---|---|---|---|---|---|---|---|---|
| 10 | 13 | 17 | 11 | 7 | 24 | 2.7 | 0 | 3 | 3 | 57 |
| 20 | 19 | 35 | 24 | 13 | 56 | 4.0 | 2 | 6 | 6 | 156 |
| 30 | 34 | 57 | 42 | 25 | 161 | 4.7 | 3 | 9 | 8 | 322 |
| 45 | 55 | 96 | 77 | 64 | 774 | 5.5 | 6 | 12 | 11 | 486 |
| 60 | 79 | 128 | 106 | 96 | 2463 | 5.9 | 8 | 14 | 15 | 886 |
| 75 | 122 | 206 | 151 | 207 | 7804 | 6.0 | 10 | 16 | 18 | 1625 |
| 89 | 146 | 227 | 193 | 264 | 22529 | 6.0 | 11 | 17 | 21 | 2524 |

#### What each resource is worth

From 144 games on 32 maps (numbers 1 to 32), rules number 47. The games are played by the computer players, so this is what a resource is worth to them. A fifth is even.

| Worlds held that earn it | Year | Systems with none or one win | With two or three | With four or more | Goes together with winning | Sure |
|---|---|---|---|---|---|---|
| Energy | 30 | 19% (449) | 23% (237) | 18% (34) | +0.06 ±0.13 | no |
| Energy | 60 | 19% (378) | 22% (302) | 15% (40) | -0.01 ±0.10 | no |
| Food | 30 | 22% (366) | 17% (332) | 23% (22, too few) | -0.08 ±0.10 | no |
| Food | 60 | 24% (295) | 19% (313) | 13% (112) | -0.09 ±0.10 | no |
| Science | 30 | 19% (417) | 21% (282) | 24% (21, too few) | -0.01 ±0.12 | no |
| Science | 60 | 21% (360) | 19% (308) | 23% (52) | -0.05 ±0.10 | no |
| Prestige | 30 | 16% (570) | 35% (146) | 50% (4, too few) | +0.24 ±0.08 | yes |
| Prestige | 60 | 12% (371) | 26% (311) | 42% (38) | +0.26 ±0.08 | yes |

| Earned a year, all four taken together | Year | The winner earned | The others | Ten more a year goes with | The usual gap | That gap goes with | Sure |
|---|---|---|---|---|---|---|---|
| Energy | 30 | 33 | 33 | -0.2 ±2.2 points | 15 | 0 ±3 points | no |
| Energy | 60 | 75 | 80 | -0.5 ±0.9 points | 34 | -2 ±3 points | no |
| Food | 30 | 50 | 59 | -0.6 ±1.1 points | 36 | -2 ±4 points | no |
| Food | 60 | 120 | 134 | -0.3 ±0.5 points | 93 | -2 ±4 points | no |
| Science | 30 | 46 | 47 | -0.3 ±1.4 points | 35 | -1 ±5 points | no |
| Science | 60 | 104 | 118 | -0.3 ±0.5 points | 83 | -2 ±4 points | no |
| Prestige | 30 | 38 | 25 | +3.7 ±1.8 points | 22 | +9 ±5 points | yes |
| Prestige | 60 | 132 | 88 | +1.2 ±0.4 points | 72 | +9 ±3 points | yes |

How the numbers were reached:
- **Worlds held:** how many worlds earning the resource a system had on its rings, awake or not, counted at the start of the year; in brackets how many systems that was. "Goes together with winning" compares the five systems of the same game: 0 is no link at all, +1 would mean that whoever holds most always wins.
- **Earned a year:** what planets, capital and technologies bring in, with every planet awake. Fights, comets and wrecks are left out, and so is the bonus a rival gets from the difficulty, so its extra earnings are not read as worth.
- **Ten more a year:** how many points of chance out of a hundred go with ten more of it, while the other three stay as they are, comparing only systems of the same game. Ten is much in year 30 and little in year 60, so "the usual gap" says how far apart the systems of one game typically are, and what that much more goes with. Prestige is the score itself, so part of its number is no surprise.
- **Sure:** the margin (±) is where 95 of 100 redraws of the maps fall; "no" means that the number could be nothing but chance. Going together is not the same as causing: a system that is winning also has the Energy for more worlds.

How often each planet wins: the same place in `BALANCE-galaxy4.md`.

### The Large map

Made by `npm run galaxy4-sim -- --size=large`. 32 whole games between five automatic players, all thinking like the rivals of Tough and earning the same, and 16 for each other way of playing. Nobody is perfect here: these show the shape, not the fun.

| Element | Wins its game (a fifth is even) | Prestige at the end |
|---|---|---|
| Fire | 22% | 10154 |
| Ice | 31% | 10170 |
| Water | 19% | 9002 |
| Light | 9% | 8623 |
| Shadow | 19% | 7948 |

| Resource | Wins its game (a fifth is even) | Prestige at the end |
|---|---|---|
| Energy | 18% | 9609 |
| Food | 8% | 8231 |
| Science | 21% | 9685 |
| Prestige | 33% | 9113 |

| Fights between systems: row beats column | Fire | Ice | Water | Light | Shadow |
|---|---|---|---|---|---|
| Fire | - | 48% | 45% | 47% | 38% |
| Ice | 52% | - | 47% | 54% | 49% |
| Water | 55% | 53% | - | 34% | 42% |
| Light | 53% | 46% | 66% | - | 60% |
| Shadow | 62% | 51% | 58% | 40% | - |

| Way of playing (first player) | Wins |
|---|---|
| Brian's rules, like the four rivals | 25% |
| The thinking before them (still that of Calm): prefers its own two traits | 44% |
| The thinking before them, taking the best of everything | 31% |
| The rules, with every planet on its own climate whatever else it costs | 25% |
| The rules, but never moves a planet | 31% |
| The rules, hardly caring for strength | 6% |
| The rules, living for fights | 38% |

| Measure | Now |
|---|---|
| First fight of the first player, middle game | year 13 |
| First fight between two systems, middle game | year 27 |
| Fights of the first player in a game | 18.0 |
| Of those, lost to raiders | 1% |
| Fights between systems in a game | 9.9 |
| Seconds a fight lasts, before year 30, to 60, after | 16, 15, 14 |
| Map unseen at the end | 9% |
| Worlds the first player knows at the end | 58 |
| The strongest at year 60 wins (Strength, every planet lit and at full Health; at a tie the one with more Prestige; the measure since rules number 47) | 31% |
| The leader in Prestige at year 60 wins (the measure until rules number 46, "Leader at year 60 wins") | 59% |
| First beats second by (middle game) | 1.4 times |
| Loser of the first big fight wins (a fifth is even) | 9% |
| Orbit full (six planets) | year 39 |
| Worlds taken, and after year 60 | 9.0, 2.9 |
| Leader at year 45 wins (a fifth is even) | 47% |
| Places seen by the first player at years 30, 45, 60, 75 | 56%, 67%, 75%, 82% |
| Health the winner of a fight between systems keeps, and how many of these fights end with it above 90% | 87%, 69% |
| Worlds the first player knows at years 30, 45, 60, 75 | 20%, 33%, 49%, 64% |
| Worlds its probes and system find after year 45 | 30.2 |
| Comets the first player catches | 2.3 |
| Its fights after year 60 | 7.8 |
| Share of all Prestige earned after year 60 | 69% |
| The Heart is taken | in 97% of games, year 65 in the middle game |
| Callings of the capitals | Exchange 72, Academy 61, Granary 27 |
| Times a capital is raised, all five together | 0.0 |
| What raider camps gave, in a game | science 1.3, moon 1.0, energy 1.3, food 1.5, prestige 1.1, maps 1.4 |
| Buildings standing | Gardens 33%, Observatory 23%, Bastion 18%, Arsenal 12%, Foundry 10%, Relay 4% |
| Technologies most chosen | Jubilee 2.9, Applied Theory 2.9, Census 2.8, Settlers 2.8, Survey Corps 2.7, Breakthrough 2.7 |
| Least chosen | Siege Craft 0.1, Tempered Ice 0.2, Veterans 0.3, Master Builders 0.3, Cold Snap 0.5, Brittle Cold 0.6 |
| Energy left over, a system | 2002 |

| Year | Energy | Food | Science | Prestige | Strength | Planets | Buildings | Technologies | People in a place | Energy in hand |
|---|---|---|---|---|---|---|---|---|---|---|
| 10 | 13 | 15 | 15 | 6 | 21 | 2.5 | 0 | 4 | 3 | 49 |
| 20 | 25 | 31 | 28 | 10 | 57 | 3.8 | 2 | 7 | 5 | 143 |
| 30 | 40 | 51 | 48 | 23 | 287 | 4.5 | 4 | 9 | 8 | 350 |
| 45 | 61 | 96 | 87 | 48 | 981 | 5.6 | 6 | 13 | 10 | 512 |
| 60 | 87 | 132 | 112 | 86 | 3388 | 5.9 | 9 | 15 | 14 | 991 |
| 75 | 128 | 211 | 201 | 153 | 96936 | 6.0 | 10 | 16 | 17 | 1778 |
| 89 | 154 | 223 | 226 | 214 | 90714 | 6.0 | 11 | 18 | 21 | 3376 |

#### What each resource is worth

From 144 games on 32 maps (numbers 1 to 32), rules number 47. The games are played by the computer players, so this is what a resource is worth to them. A fifth is even.

| Worlds held that earn it | Year | Systems with none or one win | With two or three | With four or more | Goes together with winning | Sure |
|---|---|---|---|---|---|---|
| Energy | 30 | 20% (437) | 21% (242) | 17% (41) | 0.00 ±0.07 | no |
| Energy | 60 | 22% (351) | 20% (322) | 9% (47) | -0.07 ±0.07 | no |
| Food | 30 | 20% (380) | 19% (307) | 30% (33) | +0.04 ±0.09 | no |
| Food | 60 | 22% (308) | 18% (297) | 20% (115) | -0.04 ±0.10 | no |
| Science | 30 | 19% (388) | 21% (309) | 17% (23, too few) | -0.01 ±0.09 | no |
| Science | 60 | 21% (324) | 20% (334) | 15% (62) | -0.06 ±0.09 | no |
| Prestige | 30 | 16% (568) | 36% (145) | 29% (7, too few) | +0.23 ±0.08 | yes |
| Prestige | 60 | 11% (354) | 26% (313) | 42% (53) | +0.29 ±0.07 | yes |

| Earned a year, all four taken together | Year | The winner earned | The others | Ten more a year goes with | The usual gap | That gap goes with | Sure |
|---|---|---|---|---|---|---|---|
| Energy | 30 | 34 | 34 | +0.4 ±1.5 points | 16 | +1 ±3 points | no |
| Energy | 60 | 89 | 83 | +0.4 ±0.7 points | 43 | +2 ±3 points | no |
| Food | 30 | 51 | 55 | 0.0 ±1.4 points | 34 | 0 ±5 points | no |
| Food | 60 | 129 | 138 | -0.1 ±0.3 points | 101 | -1 ±3 points | no |
| Science | 30 | 50 | 50 | +0.6 ±1.4 points | 35 | +2 ±5 points | no |
| Science | 60 | 123 | 126 | +0.1 ±0.4 points | 84 | +1 ±4 points | no |
| Prestige | 30 | 38 | 26 | +3.4 ±1.3 points | 22 | +8 ±3 points | yes |
| Prestige | 60 | 162 | 92 | +1.4 ±0.3 points | 82 | +13 ±3 points | yes |

How the numbers were reached:
- **Worlds held:** how many worlds earning the resource a system had on its rings, awake or not, counted at the start of the year; in brackets how many systems that was. "Goes together with winning" compares the five systems of the same game: 0 is no link at all, +1 would mean that whoever holds most always wins.
- **Earned a year:** what planets, capital and technologies bring in, with every planet awake. Fights, comets and wrecks are left out, and so is the bonus a rival gets from the difficulty, so its extra earnings are not read as worth.
- **Ten more a year:** how many points of chance out of a hundred go with ten more of it, while the other three stay as they are, comparing only systems of the same game. Ten is much in year 30 and little in year 60, so "the usual gap" says how far apart the systems of one game typically are, and what that much more goes with. Prestige is the score itself, so part of its number is no surprise.
- **Sure:** the margin (±) is where 95 of 100 redraws of the maps fall; "no" means that the number could be nothing but chance. Going together is not the same as causing: a system that is winning also has the Energy for more worlds.

How often each planet wins: the same place in `BALANCE-galaxy4.md`.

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

| Word | Meaning |
|---|---|
| System | A star with its planets, yours or a rival's |
| Capital | The star itself: earns, has people, takes a calling, cannot be attacked |
| Ring | One of six places for a planet |
| At home | On a ring of its own climate |
| Beside | The planet on the very next ring, inward or outward |
| Dark | Out of Health: earns nothing, does not fight, comes back by itself |
| Strike | How hard one hit lands |
| Health | What a planet can take before it goes dark |
| Strength | A whole system in a fight, as one number |
| Reveal | Finding out what a world is |
| Capture | Buying a revealed world for your system |
| Calling | What the capital specializes in |
| Great | A building raised to its second and last level |
| The gate | The 5 years somebody has to hold the Heart before it can be bought |

## 31. How it is made

- A web page; nothing to install. It saves in the browser. No accounts, no server, no other players.
- The films live in a public repository of their own, `planet-clips`, with its own site.
- Films and planet pictures were made with paid image and video models, about $25 for this version. Music and most sounds are composed in our own code.
- The rules hold no picture, so whole games can be simulated: `npm run galaxy4-sim` writes `BALANCE-galaxy4.md` (with `-- --size=large` its part for the Large map), and `scripts/galaxy4-maps.mjs` puts sizes of map side by side. An automatic check plays parts of games on laptop and phone before anything goes live.
- For whoever builds on it: `HANDOFF-galaxy4.md`.
