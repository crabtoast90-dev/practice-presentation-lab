# FOR REVIEW: Kelly's wording for Open Galaxy 4

**Brian said yes on January 1, 2027, and it is in the game since (kickoff 81).** This file is the record: what Kelly proposed, Brian's answers (part 10), and the lines that were written the same way without Kelly having seen them (part 11), for Kelly's yes or change. How a line is written from now on: `WORDING-galaxy4.md`.

- From: Kelly, with his Claude (star-caravan). January 1, 2027.
- Checked against: rules number 40, commit `ef5385d6`. Line numbers are from that commit; if they have moved, search for the text in the "Now" column.
- Kelly has said yes to every line under "New" in parts 2 to 7, except where a row says otherwise. Parts 8 and 9 are notes and questions for Brian.
- **Second version, January 1, 2027, evening.** How to play has no tables any more (Brian). Everything else on it kept its wording. The lines about buildings, the Relay, the capital and Aurelune are new, written for rules number 39 and 40.
- The tables in this file are only for reading it. On the page these are headings with plain text under them.
- This is only the wording. No page was built and no line has been seen on screen yet, so check that long ones fit, on a phone too.

## 1. For the Claude who merges this

1. Get the latest `main`. If the rules number in `src/galaxy4/version.js` is above 40, compare each line with the new rules before using it. Where they disagree, keep the rule and ask.
2. **Numbers in ( ) are live.** Keep filling them in from the code, and leave the brackets out on screen. Other numbers were right at rules number 40: take those from the constants too wherever the game does so today.
3. Names such as (Ashlar) or (the Cael) are examples. Keep the variables, icons, colors and links that are there today.
4. Keep the meaning of every condition around a text. Only the words change, except in part 8.
5. Some words make pop-up links (`WORDS` and `keyed` in `words.js`). They look for "Armour", "mending", "mends" and "charged". They must learn "Armor", "healing" and "heals", or the links disappear.
6. Some checks test wording (`scripts/galaxy4-changes.mjs`, `scripts/galaxy4-lines.mjs`). Update them together with the text.
7. If the old rules can still be switched on (`?earn=old` and the like), leave their texts alone.
8. Parts can be merged one at a time. Part 2 touches everything, so do it last, or together with the rest.

### The rules the lines were written by

- "i want the descriptions to be ACCURATE, but not overly linguistic, it doesnt NEED to be short, if it will sacrifice accuracy, but overly wordy lines will just distract or confuse the player" (Kelly)
- Leave out what a player can't act on. Show the rule, don't point out the trap.
- One word for one thing. Show only the amount a player has now, never the one before it.
- How to play is the page for detail. Everywhere else stays short.

## 2. One word for one thing, everywhere on the page

| Now | New |
|---|---|
| world | planet |
| Armour | Armor |
| mend, mending | heal, healing |
| strikes X% harder | has X% more Strike |
| turns, turns and strikes, strikes more often | attacks faster |
| beside it, neighbours | neighboring planets |
| goes dark, lit, lights again | knocked out, comes back |
| Great (building) | Upgraded |
| calling (of the capital) | specialization |
| take, carry (a planet) | capture |
| fetch, catch (a moon, comet or wreck) | collect |
| the years run, the years wait for you | time runs, time is paused |

"Knocked out" is Kelly's choice until Brian says otherwise (question 1 in part 9).

## 3. Technologies (`tech.js`, the `line` of each)

| Technology | Now | New |
|---|---|---|
| Kindling | Your Burn is 50% stronger | Your Burn is 50% stronger. (no change) |
| Wildfire | Fire planets strike 25% more often | Your Fire planets attack 25% faster. |
| Flashover | When an enemy planet goes dark, another 50% of its Burn passes on | When an enemy planet is knocked out, (100%) of its Burn moves to the next one. |
| Tempered Ice | You put up twice as much Armour | Your Ice planets give twice as much Armor. |
| Glacier Plates | Every planet starts a fight with Armour worth 50% of its Health | All your planets start combat with Armor equal to 50% of their Health. |
| Brittle Cold | Every third Ice hit shatters, not every fourth | Every 3rd Ice hit shatters. |
| Deep Wells | Your mending is 50% stronger | Your healing is 50% stronger. |
| Undertow | Water planets strike 25% more often | Your Water planets attack 25% faster. |
| Flood | Planets you mend turn another 30% faster | Planets you heal attack (55%) faster. |
| Great Lenses | Light planets strike 25% more often | Your Light planets attack 25% faster. |
| Focus | Charged strikes hit 40% harder | Hits that use a Charge are 40% stronger. |
| First Light | All your planets start a fight charged, and Light planets strike 40% harder | All your planets start combat with 1 Charge. Your Light planets have 40% more Strike. |
| Resonance | Your Echoes hit 50% harder | Your Echoes are 50% stronger. |
| Nightfall | Shadow planets strike 25% more often | Your Shadow planets attack 25% faster. |
| Chorus | Your Echoes come back, and hit the outermost enemy planet once more | After bouncing, your Echoes hit the outermost enemy planet one more time. |
| Hardened Crust | All your planets have 30% more Health | All your planets have 30% more Health. (no change) |
| Siege Craft | All your planets strike 25% harder | All your planets have 25% more Strike. |
| Slingshot | In a fight all your planets turn and strike 4% faster with every second | In combat, your planets attack 4% faster for every second that passes. |
| Ambush | For the first 6 seconds of a fight you strike twice as often | Your planets attack twice as fast for the first 6 seconds of combat. |
| Star Collectors | You earn 25% more Energy | You earn 25% more Energy. (no change) |
| Bulk Orders | Buildings cost 30% less | Buildings and their upgrades cost 30% less. |
| The Long Loan | A quarter of all the Energy you earn comes as Prestige as well | For every 4 Energy you earn, you also get 1 Prestige. |
| Irrigation | You earn 25% more Food | You earn 25% more Food. (no change) |
| Settlers | Every world you take arrives with 4 more people | Planets you capture come with 4 extra people. If you replace a planet, you keep whichever population is bigger. |
| Metropolis | A planet or capital with 10 people or more earns 20% more of everything, and such a planet strikes 20% harder | Planets with 10 or more people earn 20% more of every resource (capital included) and have 20% more Strike in combat. |
| Shared Archives | You earn 25% more Science | You earn 25% more Science. (no change) |
| Survey Corps | Each world you reveal brings Science, more every year | Each planet you reveal gives (21) Science. Goes up by 1 every 2 years. |
| Applied Theory | You earn 1.5% more of everything for each technology you have | You earn 1.5% more of every resource for each technology you have. |
| Famous Skies | You earn 25% more Prestige | You earn 25% more Prestige. (no change) |
| Heralds | Winning a fight brings Prestige, more every year | Each fight you win gives (40) Prestige. Goes up by 1 every year. |
| Monuments | Every Great building brings 6 Prestige a year | Each Upgraded building earns 6 Prestige a year. |
| Star Drive | Your system travels 40% faster | Your system travels 40% faster. (no change) |
| Shining Capital | Your capital earns 60% more of everything | Your capital earns 60% more of every resource a year. |
| Terraforming | The traits of planets at home earn 100% more instead of 50% | Planets on a ring that matches their climate get +100% resources. |
| Arcologies | You earn 12% more of everything | You earn 12% more of every resource. |

## 4. Bonuses for 2, 4 and 6 of a kind (`SETS`)

| Kind | Now | New |
|---|---|---|
| 2 Fire | Burn is 75% stronger | Your Burn is 75% stronger. |
| 4 Fire | When a planet goes dark, three quarters of its Burn passes on | When an enemy planet is knocked out, 75% of its Burn moves to the next one. |
| 6 Fire | When a planet goes dark, all of its Burn passes on | When an enemy planet is knocked out, all of its Burn moves to the next one. |
| 2 Ice | 75% more Armour | Your Ice planets give 75% more Armor. |
| 4 Ice | Shatters hit 3.5 times as hard | Hits that shatter are 3.5 times as strong. |
| 6 Ice | Ice strikes add 1.25% of the Armour on all your planets | Your Ice hits also deal damage equal to 1.25% of all your Armor. |
| 2 Water | Mending is 75% stronger | Your healing is 75% stronger. |
| 4 Water | Planets you mend turn 40% faster | Planets you heal attack 40% faster. |
| 6 Water | Every strike of a Water planet also mends and quickens all your other planets, at half: they turn 20% faster | When a Water planet attacks, it also heals all your other planets for half as much. They attack 20% faster. |
| 2 Light | Light planets strike 60% harder | Your Light planets have +60% Strike. |
| 4 Light | Each Charge makes a strike 110% harder, not 70% | Each Charge makes a hit 110% stronger. |
| 6 Light | Strikes of Light planets charge all your other planets, and a planet holds up to three Charges | Your Light planets give Charges to all your other planets, not just neighboring ones. Max Charges: 3. |
| 2 Shadow | Echoes bounce on to the next two enemy planets, at three quarters strength | Your Echoes bounce to the next 2 enemy planets, at 75% strength. |
| 4 Shadow | Echoes bounce on to the next four enemy planets | Your Echoes bounce to the next 4 enemy planets. |
| 6 Shadow | Echoes bounce on to every enemy planet | Your Echoes bounce to every enemy planet. |
| 2 Energy | You earn 25% more Energy | You earn 25% more Energy. (no change) |
| 4 Energy | Everything costs 15% less | Planets, buildings and capital upgrades cost 15% less. |
| 6 Energy | Everything costs 35% less | Planets, buildings and capital upgrades cost 35% less. |
| 2 Food | You earn 25% more Food | You earn 25% more Food. (no change) |
| 4 Food | Each person adds 8% to earnings, Strike and Health, not 6% | Each person adds 8% resources, Strike and Health. |
| 6 Food | Each person adds 12% to earnings, Strike and Health | Each person adds 12% resources, Strike and Health. |
| 2 Science | You earn 25% more Science | You earn 25% more Science. (no change) |
| 4 Science | Choose from four technologies | Gain 1 extra technology to choose from. |
| 6 Science | Every technology you choose brings a second one from the same choice | When you pick a technology, you also get a random one from the other choices. |
| 2 Prestige | You earn 25% more Prestige | You earn 25% more Prestige. (no change) |
| 4 Prestige | You earn 60% more Prestige | You earn 60% more Prestige. |
| 6 Prestige | You earn 100% more Prestige | You earn 100% more Prestige. |

## 5. Pop-up notes on words (`KEYS` in `words.js`; `elements.js` puts newer texts over some of them)

| Word | Now | New |
|---|---|---|
| Strike | How hard one hit lands. Planets further in strike more often. | Damage dealt per hit. Planets closer to your star attack more often. |
| Burn | Left on whatever a Fire planet hits. It hurts every second, Armour does not stop it, and it fades slowly. When the planet goes dark, half of the Burn on it passes to the next one, so Fire grows over a fight. | Damage every second from Fire hits. Ignores Armor and slowly fades. When the planet is knocked out, (50%) of its Burn moves to the next one. |
| Armour → **Armor** | Goes on your outermost planet, the one that is hit first, and takes hits before its Health does. Burn goes straight through it. Every fourth Ice hit shatters the planet it lands on, dealing extra damage and freezing it. | Ice planets put Armor on your outermost planet. Damaged before Health, ignored by Burn. |
| Mending → **Healing** | Each strike repairs your most hurt planet by this much: the one with the smallest share of its Health left. That planet turns and strikes 25% faster for 1.5 seconds. If nobody is hurt, one of your planets without that speed does, picked at random. Each further Water planet that mends the same one adds half as much as the one before. With six Water planets each strike also mends and quickens all your other planets, at half. A weaker speed never replaces a stronger one. | When a Water planet attacks, it also heals your planet with the lowest % Health, for (110%) of its Strike. That planet attacks (25%) faster for 1.5 seconds. |
| Charge | Every time this planet strikes, it puts a Charge on the planets right beside it, inward and outward. A planet holds up to two Charges. Its next strike spends them all, and each makes it hit 70% harder. With four Light planets each Charge is worth 110%. With six, every strike of a Light planet charges all your other planets, and they hold up to three. | Each time a Light planet hits, neighboring planets gain a Charge. A planet's next hit uses all its Charges and is (70%) stronger for each one. Max Charges: (2). |
| Echo | When it strikes, the strike bounces on to the next enemy planet inward, at half strength. A Charge in it goes along. What the planet's other elements do, they do once for every planet hit, by the strength of that hit: each hit leaves Burn, mends, puts up Armour, counts towards the shatter and charges again. | When a Shadow planet hits, the hit bounces to the next enemy planet inward at (50%) strength. Everything the hit does carries over. |
| Barrage | Each strike hits all enemy planets at once, not only the outermost. One planet alone takes all of it, each of four takes half, each of six 41%. What the strike leaves behind, such as Burn, is left on every one of them. | Hits all enemy planets at once. Each takes less damage the more there are, from 100% with one planet down to 41% with six. Burn and bonus damage carry over. |
| Haste | It turns, and so strikes, this much faster than other planets on the same ring. | Attacks (20%) faster. |
| Frenzy | It turns, and so strikes, this much faster with every second of a fight. At 5%, after 20 seconds it strikes twice as often. | Attacks (5%) faster for every second of combat. |
| Growth | Each strike it makes in a fight makes all its next ones this much harder. It starts again in the next fight. | Gains (10%) Strike each time it attacks. Resets after combat. |
| Revenge | It strikes this much harder for each of your planets that has gone dark. | Has (50%) more Strike for each of your planets that's knocked out. |
| Rally | All your planets turn, and so strike, this much faster for each of them that has gone dark. Only while this planet is still lit. | All your planets attack (20%) faster for each one that's knocked out. Stops if this planet is knocked out. |
| Rage | The more it is hurt, the harder it strikes: up to this much, just before it goes dark. | Gains Strike as it loses Health, up to (80%) more. |
| Health | How much a planet can take before it goes dark. In a fight, Armour is used up first. Late in the game strikes outgrow Health, so in a fight the Health on both sides counts several times over; the fight tells you how many. It comes back by itself between fights. | A planet's total hit points. Armor takes damage first, but Burn ignores Armor. Heals on its own between fights. |
| Strength | Your whole system in a fight, as one number: how strong an opponent it can just beat, found by trial fights at full Health. Between two systems of about the same Strength either may win; the forecast on a card plays the very fight. | Your system's total combat power at full Health. |
| Beside → **Neighboring** | The next planet inward and the next one outward. Free rings in between do not matter. | The next planet inward and the next one outward. Empty rings between them don't matter. |
| At home | On a ring of its own climate, hot, mild or cold, the trait of a planet earns 50% more. Terraforming adds to that. | On a ring that matches its climate. Gets +(50%) resources. |
| Shatter | Every fourth Ice hit shatters the planet it lands on, dealing extra damage and freezing it. It hits twice as hard, and for half a second the target neither turns nor strikes. Once it has thawed it cannot be frozen again for a quarter of a second. Every planet an Ice strike hits counts, and the hits of all your Ice planets count together. | Every (4th) Ice hit is (2) times as strong and freezes the planet it hits for half a second. All your Ice planets share one count. |

### The four resources (on hover, not only on a click)

| Resource | Now | New |
|---|---|---|
| Energy | Buys planets and buildings | Buys planets, buildings and capital upgrades. |
| Food | Grows your population | Grows your population. More people means more resources, Strike and Health. |
| Science | Brings new technologies | Unlocks new technologies. |
| Prestige | The score | Your score. The most after 90 years wins. |

How to play shares these lines today. Give it its own text (part 7).

## 6. The 23 unique powers

The short line is `SHORT` in `card.js`; the long one is `RULES` in `words.js`. Kelly's line is meant to replace both.

| Planet | Key | Short line now | New |
|---|---|---|---|
| Valdris | `trophy` | +9% Strike on all planets for each fight you have won | All your planets have +9% Strike for each fight you've won this game. |
| Orpheon | `crown` | Your outermost planet adds 30% of the Strike of all others | Your outermost planet gains 30% of the Strike of all your other planets. |
| Mirador | `thorn` | 30% of the damage to your outermost planet goes back to the attacker | Your outermost planet reflects 30% of damage from hits. |
| Phaedra | `phoenix` | The first planet you lose in a fight returns at 60% Health | In each fight, your first planet to get knocked out instantly revives with 60% Health. |
| Calypso | `bloom` | +8 Prestige and +8 Science for each person born | Each time a person is born, gain 8 Prestige and 8 Science. |
| Eldrane | `temper` | +6% Strike on all planets for each Fire and each Ice planet | All your planets have +6% Strike for each Fire or Ice planet you own. |
| Nivane | `haven` | People add twice as much Health | Each person adds (12%) Health. |
| Celestine | `renown` | +5% Strike on all planets for each Prestige planet | All your planets have +5% Strike for each Prestige planet you own. |
| Thetis | `swell` | +1.5% to all you earn for each technology | You earn 1.5% more of every resource for each technology you know. |
| Perenna | `winters` | +2% Strike on each planet for every year you hold it, up to +80% | Each of your planets gains +2% Strike for every year you've owned it, up to +80%. |
| Proserpine | `tribute` | Prestige planets also earn Energy and Science, 35% of their trait each | Your Prestige planets also earn Energy and Science, each equal to 35% of their Prestige. |
| Gemina | `double` | +1 to each of your elements and resources, towards their sets | Each element and resource you own counts as 1 extra planet toward its set bonuses. |
| Aurelune | `gate` | All your planets count as beside each other: more earnings, Strike and Charges for neighbours reach all, and a trait finds what it asks for beside it on any ring | All your planets count as neighboring planets, except for Relays. |
| Morrow | `deep` | Echoes reach one planet further, at full strength | Your Echoes bounce to 1 more enemy planet, at 100% strength. |
| Corvane | `eclipse` | Your Echoes hit as hard as a strike with one Charge | Your Echoes are (1.7) times as strong. |
| Ondine | `steam` | Your Burn also mends your planets | 50% of your Burn's damage also heals your planet with the lowest % Health. |
| Kharon | `nofade` | Your Burn never fades | Your Burn never fades. |
| Isolde | `homely` | +2.5 Prestige a year for each planet at home | Each of your planets that's at home earns an extra (2.5) Prestige a year. |
| Nereid | `crowd` | +0.5% to all you earn for each person in your system | You earn 0.5% more of every resource for each person in your system. |
| Hestia | `levy` | People add twice as much Strike | Each person adds (12%) Strike. |
| Argent | `chain` | A charged strike gives one Charge to the next planet inward | When a planet uses a Charge, the next planet inward gains 1. |
| Cordelia | `pulse` | A planet you mend is also charged | When a Water planet heals one of your planets, that planet gains a Charge. |
| Cynosure | `prism` | Every planet is at home on every ring and earns 50% more there. Sets of two count as four, sets of four as six | Your planets are always at home. Set bonuses need fewer planets: 1 for the two bonus, 2 for the four, 4 for the six. |

Ondine depends on problem 2 in part 8.

## 7. Messages, buttons and pages

The "Now" column holds a piece of the old text to search for, not always the whole line. Most are in `main.js`.

### On a planet's card, what it does in a fight

| Where | Now (search for this) | New |
|---|---|---|
| `main.js` 190 | `as hard, and freezing` | Every (4th) Ice hit is (2) times as strong and freezes. |
| `main.js` 190 | `on whoever is most hurt, who turns` | Heals your planet with the lowest % Health. It attacks (25%) faster for (1.5) seconds. |
| `main.js` 191 | `o.push([effect('light'` | Gives (Ashlar and Ferrow) a Charge. Each Charge makes their next hit (70%) stronger. |
| `main.js` 191 | `on nobody: ` | No neighboring planets to Charge. |
| `main.js` 191 | `the next enemy planet'}, at ` | Bounces to the next (1) enemy planet at (50%) strength. |
| `main.js` 191 | `who keep it all` | Gains (30%) of the Strike of (Ashlar and Ferrow). |
| `main.js` 191 | `borrows from nobody` | No neighboring planets to gain Strike from. |
| `main.js` 222 | `and does nothing until then` | Knocked out: Does nothing for (3) years, then comes back with 50% Health. |

### The advice before a fight (`why`)

| Where | Now (search for this) | New |
|---|---|---|
| `game.js` 407 | `Their armour stops much of what you throw. Your Burn goes through it` | They have high Armor. More Burn would help. |
| `game.js` 407 | `Burn goes through it, and you have no Fire.` | They have high Armor. More Burn would help. |
| `game.js` 407 | `They mend almost as fast as you hit.` | They have high healing. |
| `game.js` 407 | `planets against your` | They have (5) planets, you have (3). |
| `game.js` 407 | `They strike harder than you. A Bastion` | They deal more damage than you. More Health or Armor would help. |
| `game.js` 407 | `They have more Health than you. You need stronger` | They have more Health than you. |

### Chasing

| Where | Now (search for this) | New |
|---|---|---|
| `main.js` 321 | `so you fly faster than they do and gain on them` | You're close enough to catch up. It takes about (3) years if they don't change course. |
| `main.js` 321 | `You gain on them only within` | They're (5) places away. You fly faster once you're within 2 places. |
| `main.js` 326 | `The fight starts as soon as you are near.` | You're chasing (the Cael). You'll fight once you're close enough. |
| `main.js` 325 | `because you would lose to them: ` | Avoiding (the Vael), since you'd lose to them. This takes (2) years longer. Press to fly straight through instead. |
| `main.js` 432 | `They follow you until they catch you or give up.` | They'll chase you until they catch you or give up. |
| `main.js` 319 | `just fought, and leave each other alone for` | You just fought (the Cael). You can't fight each other for (4) years. |
| `main.js` 319 | `no planet lit. There is nobody to fight just now.` | All of (the Cael's) planets are knocked out. You can't fight them yet. |
| `main.js` 319 (and 1 more) | `None of your planets is lit. Wait until one is.` | All your planets are knocked out. You can't fight until one comes back. |

### Before a fight

| Where | Now (search for this) | New |
|---|---|---|
| `main.js` 481 | `are within range of each other, and then you fight. ${word(f)}` | You'll fight in (2) years. |
| `main.js` 309 | `You come within range of each other, and then you fight.` | You'll run into (the Cael) in (2) years.<br>You'd probably lose. |
| `main.js` 286 (and 1 more) | `On the way you fight ` | You'll fight raiders on the way. You should win.<br>You'll fight raiders on the way. You'd probably lose.<br>You'll fight (2) groups of raiders on the way. |
| `main.js` 286 (and 1 more) | `out of the way to pass round` | Takes (2) years longer to avoid (the Cael). You'd lose to them. |
| `main.js` 481 (and 1 more) | `You can still change your rings, build, or fly away.` | You can still move your planets, build, or fly away. |
| `main.js` 501 | `, because you are far ahead` | Lose: (40) Prestige. |

"You'd probably lose." shows only when it is true. In the two lines about what is on the way, don't say there is no way around: see problem 1 in part 8. In the last row the percentage and the reason go; the number already counts them.

### After a fight

| Where | Now (search for this) | New |
|---|---|---|
| `main.js` 476 | `more Prestige, so you get more than they lost` | (The Cael) lost (40). You get (60%) more from your Prestige bonuses. |
| `main.js` 476 | `` times that, the most a win pays` : `` | (The Cael) lost (40). You get 3 times that, the maximum. |
| `main.js` 476 | `Time ran out, and ` | Time ran out. You had a higher % Health left. |
| `main.js` 476 | ` Your dark planets light again in` | Your knocked out planets come back in 3 years. |
| `main.js` 476 | `and you leave each other alone for ${FIGHT.truce}` | Your planets come back in 3 years. You and (the Cael) can't fight for 6 years. |
| `main.js` 476 | `raiders do not attack you for four years. You can still attack them` | Your planets come back in 3 years. Raiders won't attack you for 4 years. You can still attack them. |

### The Heart

| Where | Now (search for this) | New |
|---|---|---|
| `main.js` 276 | `It holds the greatest world there is, under the strongest guard.` | The strongest planet in the galaxy is here. It opens in year (60). Beat its guards, then stay 5 years to open the gate. |
| `main.js` 444 | `In the middle of the galaxy lies the greatest world there is` | Beat its guards, then stay 5 years to open the gate. Everyone is told when someone starts. |
| `main.js` 385 | `lies here, the greatest world there is.` | You've reached the Heart, home of Cynosure. |
| `main.js` 445 | `Everyone knows, and some will come for you.` | The gate is opening. Stay for 5 years without losing a fight. Rivals know and may attack you. |
| `main.js` 445 | `they can take the greatest world there is` | They can capture the Heart in (5) years. Beat them there to reset their progress. |
| `main.js` 446 | `Your system left. It starts from the beginning when you come back.` | You left. Progress was reset. |
| `main.js` 446 | `You lost a fight there, so leave and come back before you try again.` | You lost a fight here. Leave and come back to try again. |
| `main.js` 261 | `You lost a fight here, so the gate stays shut to you until you leave and come back.` | You lost a fight here. Leave and come back to try again. |
| `main.js` 264 | `can be captured as long as you stay` | The gate is open. You can capture Cynosure. |
| `main.js` 264 | `to go. Stay until then. Leaving, or losing a fight here` | Opening Heart's gate in 3 years. Leaving or losing a fight will reset timer. |
| `main.js` 262 | `Nothing happens here before year` | The Heart opens in (6) years, and its guards appear. |
| `main.js` 263 | `The guards still stand. Nothing counts until somebody has beaten them` | Beat the guards, then stay 5 years to open the gate. |
| `main.js` 265 | `Only one system at a time can open the gate` | Only one system can open the gate at a time. (The Cael) have (3) years left. Beat them here to reset their progress. |
| `main.js` 266 | `The gate waits.${D} Then it starts to open.` | The gate will start opening when one of your planets comes back, in (2) years. |
| `main.js` 443 | `From now on the other systems would rather bring you down than fight each other.` | You're in the lead. From now on, rivals will attack you more often. |

### Things on the map

| Where | Now (search for this) | New |
|---|---|---|
| `main.js` 281 (and 1 more) | `Hang it on one of your planets, and that planet fights as` | Give it to one of your planets. That planet also counts as (Fire). |
| `main.js` 281 (and 1 more) | `Only your system can fetch it. Passing by is enough.` | Only your system can collect it. |
| `main.js` 283 | `Only your system can catch it. Passing by is enough.` | Only your system can collect it. |
| `main.js` 285 | `to you, if yours is the first system that passes.` | About (60 Science). The first system to fly past collects it. |
| `main.js` 284 | `Something may be behind it.` | Clears in year (30). There may be something behind it. |
| `main.js` 277 | `Its light says ` | Element: (Fire) |
| `main.js` 280 | `They hold ${EARN.all` | Beat them for about (50 Energy) and (a moon). Raiders also stop coming from here. |
| `main.js` 279 | `They never leave this place, and they never grow stronger.` | They guard a hidden legendary planet. Beat them to reveal it. They never move or get stronger. |
| `main.js` 440 | `Others like them will come. Everyone is told.` | They guard a hidden legendary planet. Beat them to reveal it. |
| `main.js` 441 (and 1 more) | `The legendary world behind them lies open.` | (The Cael) beat strong raiders. The legendary planet they guarded can now be captured. |
| `main.js` 438 | `and more wait where you have not looked` | (3) new places appeared on your map. There are more in areas you haven't explored. |
| `main.js` 430 | `It lies somewhere in the gold ring on your map. Old beacons know more.` | It's somewhere inside the gold ring on your map. Beacons give more clues. |
| `main.js` 430 | `The search is down to the small gold ring on your map.` | It's inside the smaller gold ring on your map. |
| `main.js` 430 | `You know exactly where it is.` | Its exact location is on your map. |
| `main.js` 251 | `A clue to the hidden legendary world nearest your home.` | Gives a clue to the hidden legendary planet closest to your starting point. If there are none left, gives (60 Science). |

### Planets and capital

| Where | Now (search for this) | New |
|---|---|---|
| `main.js` 310 | `You will be told when you can afford` | The game will pause when you can afford (Eldrane). |
| `main.js` 298 | `The game will pause as soon as you have enough.` | The game will pause when you have enough Energy. |
| `main.js` 148 | `The building of the planet it replaces moves to the new one.` | Its building, moon and people move to the new planet. |
| `main.js` 428 | `` came back to you.`; note(t `` | (Eldrane) is already (Fire), so you get your (Fire) moon back. |
| `main.js` 428 | `A moon to hang again` | Your moon was returned. |
| `main.js` 330 (and 1 more) | `Really take it down? You get nothing back` | Destroy this building? You get nothing back. |
| `main.js` 210 | `and more with its people. Nobody can attack it.` | Your star. Earns (5) of every resource a year, and (6) from year (30). More people earn more. |
| `main.js` 364 | `Your Science reached the next mark. It changes your whole system, for good.` | Choose one. It's permanent. |
| `main.js` 206 | `your capital chooses what it is best at.` | You can choose a specialization in year (20). |
| `main.js` 207 | `One of these, for good. It grows every ten years by itself.` | Choose your capital's specialization. This is permanent. It gets stronger every 10 years. |
| `main.js` 208 | `<b>Your capital is ${/^[aeiou]/i` | Your capital is now a (Monarchy). |

### The capital's specializations (`CALLINGS` in `data.js`)

The numbers are those of year 20. Keep what the page shows today about how each one grows.

| Now | New name | New line |
|---|---|---|
| Exchange | Free Market | Earns (4) Energy a year. |
| Granary | Agrarian State | Earns (4) Food a year. |
| Academy | Technocracy | Earns (4) Science a year. |
| Court | Monarchy | Earns (3) Prestige a year. |
| War Council | Military State | All your planets have (10%) more Strike. |
| Citadel | Protectorate | All your planets have (15%) more Health. |

### Tips for new players

| Where | Now (search for this) | New |
|---|---|---|
| `main.js` 490 | `<b>This is all you have.</b>` | This is your system. Your star and planets travel together across the map. |
| `main.js` 490 | `<b>Four resources.</b> ${` | Energy buys planets and buildings. Food grows your population. Science unlocks technologies. Prestige is your score. |
| `main.js` 490 | `Every planet does one of each.` | (Ashlar) earns (Food) and fights with (Ice). Every planet has a resource and an element. Press it to see its numbers. |
| `main.js` 491 | `Your two probes fly out by themselves` | Its color shows its element. Your 2 probes explore automatically and reveal planets. Only your system can capture them. |
| `main.js` 491 | `Yours find such places by themselves.` | Your probes will explore this. |
| `main.js` 491 | `To take a world, fetch something or fight` | Only your system can capture, collect or fight here. Press it to see what it is. |
| `main.js` 491 | `Beside every world you have revealed stands what it earns.` | Revealed planets show what they earn. Send your system there to capture one. |
| `main.js` 491 | `<b>The years wait for you.</b>` | Time is paused. Press this when you're ready. The game pauses itself when something needs you. |
| `main.js` 492 | `<b>Hot, mild and cold rings.</b>` | Planets earn (50%) more on a ring that matches their climate. In combat, planets closer to your star attack more often, and your outermost planet gets hit first. Drag a planet to move it. |
| `main.js` 493 | `<b>These count your traits.</b>` | You get bonuses for having 2, 4 or 6 planets with the same element or resource. Press one to read it. |
| `main.js` 494 | `<b>These lines show who helps whom.</b>` | These lines show which planets help each other. Most only help neighboring planets. |
| `main.js` 495 | `Probes cannot catch it. The later the year` | The first system to fly past collects it. Gains value each year. |
| `main.js` 496 | `They come for your Energy, and beating them pays.` | They attack to steal your Energy. Beat them to earn Energy. Press them to see your odds. |
| `main.js` 497 | `what they are building towards and how a fight would go` | Press a name to see their planets, their strategy and your odds against them. |

### Pause settings, start page

| Where | Now (search for this) | New |
|---|---|---|
| `main.js` 635 | `<h3>Stop the years</h3>` | Pause the game |
| `main.js` 67 | `when what you were flying for is gone` | when your destination is gone |
| `main.js` 67 | `gone: 'when what you were flying for is gone', probe: 'when a probe finds a world'` | when a probe finds a planet |
| `main.js` 67 | `when there is news of a legendary world` | when you get a clue to a legendary planet |
| `data.js` 90 | `Room to look around` | Easiest. Good for learning the game. |
| `data.js` 90 | `They keep up with you` | Rivals play on equal terms with you. |
| `data.js` 90 | `They mean to win` | Hardest. Rivals earn more than you. |
| `main.js` 580 | `Best with sound. About an hour.` | Takes about an hour. Your game saves on this device, so you can stop anytime. Best with sound. |
| `main.js` 623 | `This game will be lost. Press again to leave` | You'll lose this game. Press again to leave. |

### End screen (`end.js` unless it says otherwise; the page before it in `main.js` has some of the same lines)

| Where | Now (search for this) | New |
|---|---|---|
| `end.js` 43 | `What you carried ${nb('at the end')}` | Your final system |
| `end.js` 43 | `No planet went round your star when the ninety years were over.` | You had no planets at the end. |
| `end.js` 45 | `Your greatest finds, ${nb('and what they earned')}` | Your best planets, and what they earned |
| `end.js` 45 | `No world of yours earned any this time.` | None of your planets earned Prestige. |
| `end.js` 45 | `<p>In fights with rivals you won <b` | Prestige from fighting rivals: won (60), lost (40) |
| `end.js` 46 | `<h2>Your ninety years</h2><ul class="w-tallies">` | Your 90 years |
| `end.js` 41 | `<h2 class="w-h3">What decided it</h2>` | Key moments |
| `main.js` 602 | `led from the first years to the last.` | You led the whole game. |
| `main.js` 603 | `in a fight and took` | You beat (the Cael) in a fight and won (60) Prestige. |
| `main.js` 603 | `opened the Heart of the galaxy.` | (The Cael) captured Cynosure, the planet at the Heart. |
| `main.js` 603 | `` , a legendary world.` `` | You captured (Eldrane), a legendary planet. |
| `end.js` 46 | `<p class="w-you">You learned</p>` | Technologies you learned |
| `end.js` 33 | `Play again in a new galaxy</button><button class="w-log"` | Play again |

The totals: (9) planets captured, (40) planets revealed, of (75), (3) comets collected, (80%) of the galaxy explored. Everything else on that screen stays.

### How to play, the whole page from top to bottom

Line 577 (`HOW`) and line 635 (`$('#help')`) of `main.js`. This replaces all of its text. Headings are ours to suggest; the order is yours.


| Topic | New |
|---|---|
| The goal (new, first on the page) | Earn the most Prestige in 90 years. |
| Your system | You have one star and up to 6 planets. They travel together through a galaxy with 4 rivals. |
| Planets | Every planet has a resource it earns and an element it fights with. You get bonuses for having 2, 4 or 6 of the same kind. |
| Time | Time is paused until you press Go on. It pauses again when something needs you, and during fights. |
| Speed | Every system flies 20% faster in year 50, and another 20% faster in years 60, 70 and 80. |
| Probes | You have 2. They explore automatically, reveal planets, and read beacons for clues. |
| What your system does | Only your system can fight, capture planets, or collect moons, comets and wrecks. |
| When fights start | Systems fight whenever they get close to each other. After a fight, the two can't fight again for 6 years. |
| Chasing | Chase a rival to catch them. Once you're within 2 places, you fly 30% faster than them. |
| In a fight | Planets closer to your star attack more often. Your outermost planet gets hit first. After 16 seconds, all damage increases by 10% every second. After 40 seconds, whoever has the higher % Health left wins. |
| Losing (new) | If you lose to a rival, you lose Prestige. The further ahead you are, the more you lose. |
| Climate | Planets earn (50%) more on a ring that matches their climate. |
| Food and people | Food is split evenly between your planets and capital. Each new person adds (6%) resources, Strike and Health to their planet. |
| Technologies (new) | Choose 1 of 3 each time. Each one costs more Science than the last. |
| Planet prices | Each planet you capture permanently raises your planet prices: common +17%, rare +42%, legendary +91%. Now: (+0%). |
| Bonuses | Different bonuses multiply each other. A planet that matches its ring (+50%) with the 2 Food bonus (+25%) earns 88% more Food, not 75%.<br>Planet bonuses don't affect Gardens or Observatories.<br>"You earn more" bonuses raise everything you get, including from buildings, comets and fights. |
| Fire | Fire hits leave Burn, which deals damage every second. It ignores Armor and slowly fades. When the planet is knocked out, (50%) of its Burn moves to the next one. |
| Ice | Every Ice hit puts Armor on your outermost planet. Every (4th) Ice hit shatters: it's (2) times as strong and freezes the planet it hits for half a second. |
| Water | When a Water planet attacks, it also heals your planet with the lowest % Health. That planet attacks (25%) faster for 1.5 seconds. If no planet is hurt, a random one attacks faster instead. |
| Light | Each time a Light planet hits, neighboring planets gain a Charge. A planet's next hit uses all its Charges and is (70%) stronger for each one. Max Charges: (2). |
| Shadow | When a Shadow planet hits, the hit bounces to the next enemy planet inward at (50%) strength. Everything the hit does carries over. |
| Clues | Some legendary planets are hidden. Each takes 3 clues to find: a large gold ring, a smaller one, then its exact location. You get 3 clues automatically by year 33, and beacons give more. |
| Your capital | Earns 3 of every resource a year, plus 1 more every 10 years. Each new person there adds (6%). In year 20, choose a permanent specialization. It gets stronger every 10 years until year 80. |
| Buildings | One per planet. Each can be upgraded once. If you replace the planet, its building moves to the new one. Every building or upgrade you buy makes the next one cost 15% more. |
| Foundry | Planet earns 35% more resources. Upgraded: 95% more. |
| Gardens | +5 Food a year. Upgraded: +14 Food a year. |
| Observatory | +6 Science a year. Upgraded: +16 Science a year. |
| Arsenal | Planet has +70% Strike. Upgraded: +125% Strike and gains Barrage. |
| Bastion | Planet has +150% Health. Upgraded: +400% Health. |
| Relay | When this planet attacks, the next planet inward also attacks, at 40% strength. Upgraded: the next planets inward and outward both attack, at 60% strength. Relays don't trigger other Relays. |
| Finding planets | Press a resource at the top to highlight planets that earn it. You can also pick an element in the bar below. Press it again to clear. |
| Planet library | Every planet in the game |

Under each element and resource, its bonuses for 2, 4 and 6 as in part 4.

**Marks on the map**

| Mark | New |
|---|---|
| White arrowhead | Your probes will explore this. |
| Small gold ring | Only your system can capture, collect or fight here. |
| Resource icons | What a revealed planet earns. |
| Green star | A new place you haven't looked at yet. |
| Large gold ring with a name | The exact location of a legendary planet. |
| Red star | A raider camp. |
| Small red star next to a planet | Raiders guard this planet. |
| Red star in a gold ring | Strong raiders guarding a hidden legendary planet. |

**Keys**

| Key | New |
|---|---|
| 1, 2 | Show a probe |
| 3 | Select your system, then press where to go. Empty space works too. |
| Right click | Send your system |
| Shift | Hold to add another stop |
| Tab | Jump back to your system |
| Space | Pause or unpause |
| F | Change speed |
| L | Open the log |
| W | See planets you've found |

## 8. Notes for Brian: problems found along the way

Checked again at rules number 40: still there. Not fixed by us.

1. **The pathfinder can turn back through raiders you would lose to, although the way ahead is clear.** It happens when your system is between two places and you send it somewhere new. `route()` through `lead()` in `game.js` compares going on with turning back by distance alone, and never counts that the place behind is guarded. The page then says "There is no way round", which is not true. Seen with game seed 53, standard map, year 74: the system had just left place 158 (guarded) for place 63, and 174 destinations would have sent it back through 158. In 17 whole games with computer players, about 67,000 possible trips, the game said "no way round" 178 times, and 175 of those had one. 174 came from that one moment, so it is rare but real. Not checked: whether those raiders would have left the system alone just then.
2. **Ondine still heals the old way.** Water now heals the planet with the lowest percent of Health. Her healing from Burn (`I.rule.steam` in `core.js`) still picks the planet missing the most Health points. Kelly's line says lowest percent.
3. **Corvane on a Shadow planet's card.** The line shows the normal Echo strength and adds ", charged". Show the real strength and drop ", charged".
4. **Proserpine.** Her 35% leaves out Prestige from the Monuments technology. Kelly's short line says "35% of their Prestige". Could it count all of it? Then the line is fully true.
5. **Texts that were not true,** already right in the new lines: "They mend almost as fast as you hit" shows whenever half their planets are Water, nothing is measured. "An Ice planet on the outside": Ice helps from any ring. "took 60 Prestige" is what the winner got, which can be more than the loser lost. "opened the Heart" shows when Cynosure is captured. "more Health left" at the time limit is the higher percent. The red star has three meanings and How to play explained one.

### Layout wishes that go with the words

- The four resource lines on hover. Today hovering lists only where a resource comes from.
- How to play gets its own text, without tables.
- On the fight screen: drop the line about Health counting several times over. A player can't act on it.
- The capital's choice: earning and fighting in two groups, and a button to confirm, because it is permanent.

## 9. Questions for Brian

1. Is "knocked out" fine for a beaten planet?
2. The advice before a fight: only the reason, the reason and a tip, or less? Today it shows the first reason it finds, not the biggest one.
3. Strength is always worked out at full Health, so after a rough fight it looks higher than you really are. Should it drop while planets are hurt?
4. Is Glacier Plates (Armor worth 50% of Health, full again every fight) meant to be that much better than Hardened Crust (30% more Health)? Both are first-level technologies.

Settled since Kelly asked: bonuses now multiply each other, a shattering hit freezes the planet it hits, Water heals the lowest percent, 4 Food got stronger, Aurelune leaves Relays out on purpose, and an Upgraded Relay is no longer wasted in a small system. Thank you!

## 10. Brian's answers

January 1, 2027, in the design room. In general: "In general let's take his changes and apply their approach to new/ changed content also".

1. "Knocked out" for a beaten planet: "Use". It is in.
2. The advice before a fight: "We should steer light here". It is the one reason that matters most, in one short line, without a tip. So "More Burn would help." and "More Health or Armor would help." are left out.
3. Strength: "No, strength shown to the player should assume all planets active and full health." Nothing changes.
4. Glacier Plates and Hardened Crust: "No need to change."

The four problems in part 8 are solved (kickoff 82, rules numbers 44 and 45). Ondine's line stands as Kelly wrote it, and is true now. Proserpine's got two words more: "Your Prestige planets also earn Energy and Science, each equal to 35% of their Prestige **before bonuses**." Monuments count now; set bonuses and technologies like Heralds do not.

### Kelly's lines that went in changed, because a rule had changed since

- **Siege Craft:** 15% more Strike, not 25%.
- **Chorus** has a new rule: "Your Echoes bounce to 1 more enemy planet."
- **Buildings:** each raises your building prices by 16%, each upgrade by 80% of the first price. **Arsenal:** an upgraded one on a planet that already has Barrage does 50% more.
- **Ice, 6:** Armor of all your planets. **Shatter:** frozen for half a second.
- **The capital** is no longer raised by hand, and comets no longer leave, so the lines about that fell away.
- **Flashover, Flood, the sets of 4 and 6** and the like show today's total, worked out live.
- **Advice:** see answer 2.
- **The marks on the map and the keys** in How to play are lines under a heading, not a table (Brian).

### Kelly's lines that were shortened to fit

- End page: "You captured Proserpine, a legendary planet." is now "You captured legendary Proserpine." It wrapped for one word, and the last moment fell off a small phone.
- The capital's choice: amounts of years already past are not named, so that all six fit on an upright phone.

## 11. Lines Kelly has not seen: yes, or change?

Written by Claude on January 1, 2027, by the rules in part 1. All of them are in the game. Numbers are live.

### The 23 technologies of rules number 41, and Chorus

- Tinderbox: Enemy planets start combat with Burn equal to 25% of their Health.
- Backdraft: When an enemy planet is knocked out, all your Fire planets attack right away.
- Cold Snap: In each fight, the first hit of each of your Ice planets shatters.
- Shards: When a hit shatters, neighboring enemy planets also get hit, at 50% strength.
- Spring Tide: All your planets attack 25% faster for the first 8 seconds of combat.
- Second Wind: In each fight, the first time one of your planets drops below 30% Health, it heals 30% and attacks 25% faster for 1.5 seconds.
- Overcharge: Your Light planets give 2 Charges at a time. Max Charges: 3.
- Lightspeed: Your planets attack 35% faster while they have a Charge.
- Afterimage: Your Shadow planets attack as soon as combat starts.
- Twin Strike: Each time a Shadow planet attacks, it attacks a second time at 40% strength.
- Prospectors: Each planet you reveal gives 7 Energy. Goes up by 6 every 10 years.
- Patrons: Each building or upgrade you buy also gives Prestige, equal to 25% of its price.
- Census: Each time a person is born, gain 3 Science. Goes up by 1 every 4 years.
- Jubilee: Every 10 years, each of your planets gains 2 people.
- Field Tests: Each fight you win gives 15 Science. Goes up by 3 every 2 years.
- Breakthrough: Every 5th technology you learn is free.
- Wonders: Each of your legendary planets earns 15 Prestige a year.
- Pageants: Each set bonus you have earns 4 Prestige a year.
- Salvage: Each time you beat raiders, gain 28 Energy. Goes up by 4 every 2 years.
- Comet Catchers: Comets give you twice as much.
- Veterans: All your planets have +3% Strike for each fight you've won this game, up to +30%.
- Long Watch: Planets you've owned for 30 years earn 20% more of every resource and have 15% more Strike.
- Master Builders: Upgrading a building costs 20% less, and raises your building prices 20% less.
- Chorus: Your Echoes bounce to 1 more enemy planet.

### Words in fights

- Frenzy: Attacks faster for every second of combat.
- Growth: Gains Strike each time it attacks. Resets after combat.
- Revenge: Has more Strike for each of your planets that's knocked out.
- Rally: All your planets attack faster for each one that's knocked out. Stops if this planet is knocked out.
- On the picture of a fight: "Burn knocks out Ferrow", "+22 Burn moved on", "+12 Armor"; on the 3D stage also "Ferrow knocks out Rime", "Ferrow's Echo knocks out Rime", "Mirador reflects the damage and knocks out Rime".
- On the 3D stage, a strip of words the first time a technology or building shows itself in a fight (new since 2027-01-01): "Tinderbox: their planets start with Burn", "Backdraft: all Fire planets attack right away", "Cold Snap: the first hit shatters", "Shards: neighboring planets are hit too", "Spring Tide: your planets attack faster", "Second Wind: Ferrow heals itself", "Lightspeed: Charged, Ferrow attacks faster", "Afterimage: Shadow planets attack right away", "Twin Strike: Ferrow attacks again", "Relay: Rime also attacks", "Ferrow hits all enemy planets, 50% stronger".

### A rival's card: how their kind fights

- Fire: Their Burn ignores Armor, and moves to your next planet when one is knocked out.
- Ice: They put Armor on their outermost planet, and some of their hits shatter.
- Water: They heal during combat, and healed planets attack faster.
- Light: Their Light planets give Charges to neighboring planets, whose next hits are stronger.
- Shadow: Their hits bounce to the planets behind your outermost one.
- You can't capture a planet that belongs to a rival. Fights are about Prestige.

### Buildings and the capital

- The card of a planet: "Planet earns 35% more resources. **Upgraded:** planet earns 130% more resources." The button: "Upgrade its Foundry".
- A Relay with nobody to trigger: "No neighboring planet inward to attack with it" (since rules number 48; "further in" before). A building on a knocked out planet: "Does nothing while its planet is knocked out".
- Arsenal, second sentence: If it already has Barrage, each enemy planet takes 50% more damage.
- News: "**The Foundry on Brasier is upgraded.**" and "You can afford a building. Choose a planet to build on."
- The capital's choice: "Earning" and "Fighting" over the two groups, "28 in year 50, 60 in year 80", the button "Press one to choose it", then "Choose Monarchy".
- The capital's card: "From year 30: 10 a year. It gets stronger every 10 years, up to 60 in year 80." and at the end "It's at its strongest."

### Places on the map

- A probe: "Reveals it for you." "Reads it for you." "Shows what's around it." "A probe is already there." "A probe is on its way." "A probe flies here as soon as time runs." "Your probes choose where to go."
- Your system: "Reveals it too, and can capture it right away." "Reads it too when it flies past." "Nothing to capture or collect here." "You're here." "You're here. Beat the guards first."
- A beacon: "No clue before year 5.5. Your last one came in year 3.0. Right now it gives +14 Science." "Before year 10, you have to wait 2.5 years between clues." "No clue from this beacon: your last one came in year 3.0, less than 2.5 years ago. It gives +14 Science."
- A comet: "It stays until someone collects it." "You collected a comet: +30 Energy." Raised amounts: "Includes your +40% Science."
- A camp: "and the locations of 3 unknown planets"; "The camp's maps: 3 unknown planets"; "They're marked on your map. Press one to reveal it."
- The Heart: "The gate is open to the Cael." "The gate starts opening as soon as time runs. Stay 5 years."
- Chasing: "You won't catch them within 25 years if they don't change course." "On your chase, you're avoiding …" "You're still chasing the Cael."
- Your destination is gone: "The Cael captured Ferrow, the unknown planet your system was heading for." "They left another planet there." "The Cael collected the comet your system was heading for."

### Bonuses and how things add up

- "That gives your planets 2 new links: …" "None of your planets gain from it yet."
- "Why this much?": "At home", "Years you've owned it", "Neighboring Soffia: 1.3 Food a year", "Each counts on everything above it."
- A set in a fight: "6 went into this fight, 2 are knocked out."
- A unique planet before you capture it: "Works right away with …", "You've won 3 fights: +27% Strike right away", "You haven't won a fight yet", "Completes a bonus right away: …".

### After a fight

- "You lose 137 Prestige. They get 192 Prestige, including their bonuses." (Kelly's line covers only a fight you win.)
- "Ferrow was knocked out first."

### How to play: the details that left the pop-up notes

- It comes from test fights. Between two systems of about the same Strength, either can win. The odds you see before a fight come from playing that exact fight.
- Bonuses, added at the end: When a bonus counts something, like each other Fire planet, it is added up first.
- Time and probes, added: You collect something by flying past it. A system with all its planets knocked out can't fight.
- Buildings, added: The first building costs 80 Energy. An upgrade costs 5 times as much as a new building. Percentages are of the first price.
- The winner gets what the loser lost, raised by the winner's own Prestige bonuses, up to 3 times as much.
- Ice: All your Ice planets share one count. Once it thaws, a planet can't be frozen again for a quarter of a second.
- Water: If several Water planets heal the same planet, each extra one adds half as much speed as the one before. A slower boost never replaces a faster one.
- Shadow: A Shadow planet's other elements work once for each planet it hits.
- Late in the game, all Health counts several times over in a fight, on both sides.
- Clues never point further than 70% of the way across the map.
- Raiders and probes keep their speed. Your capital can't be attacked.
- Strong raiders, added to their mark: They appear at the edge of the map from year 50 on, 5 times in all.
- A beacon's clue is about the hidden legendary planet closest to your starting point. A beacon without a clue gives Science.

### Neighboring planets no longer skip anything (rules number 48, January 2, 2027)

- The pop-up note for Neighboring, and the same under a new heading "Neighboring planets" in How to play: The planets on the very next ring inward and outward. An empty ring or a knocked out planet breaks the link.
- Relay: When this planet attacks, the neighboring planet inward also attacks, at 40% strength. Upgraded: the neighboring planets inward and outward both attack, at 60% strength. Relays don't trigger other Relays.
- On a planet with a Relay and nobody beside it: "No neighboring planet inward to trigger." With an upgraded one: "No neighboring planet to trigger."
- The tip about the lines between planets: These lines show which planets help each other. Most only help neighboring planets, on the very next ring.

- Argent, Chain of Light (rules number 50): When a planet uses a Charge, the neighboring planet inward gains 1. On her card: A charged strike gives one Charge to the neighboring planet inward.

### The list of found planets, the end page and the planet library

- "Planets you've found. 12 revealed in this game. Prices are what each costs you now." "Location unknown. Another system left it somewhere you haven't explored."
- The end page's totals with one of something: "planet captured", "comet collected". "Your capital was a Monarchy."
- The library: "Every planet in the game and what it does." "Numbers are those of a fresh planet with one person, away from home, with no neighboring planets." "No planet matches."

### Less Energy late, and the Heart (rules number 47, January 2, 2027)

Most lines only changed their number. These are new or say something else than the ones Kelly has seen:

- The Heart's unique power: All your planets are at home on any ring, and get +100% resources for it. (Before: Your planets are always at home. Set bonuses need fewer planets: 1 for the two bonus, 2 for the four, 4 for the six.)
- The planet library and its card there: All your planets are at home on every ring and earn 100% more there.
- Terraforming, while you hold the Heart: Planets on a ring that matches their climate get +130% resources. (Without the Heart: +80%.)
- A planet that earns more with the years (Tarn): Earns 2.5% more for each year you've owned it, up to 100%.
- Six and four Food planets: Each person adds 6.5% resources, Strike and Health. With six: 9.5%.

### Proserpine counts every bonus (rules number 50, January 2, 2027)

"Before bonuses" is gone. Her line is the one Kelly wrote, with a new number:

- Proserpine: Your Prestige planets also earn Energy and Science, each equal to 20% of their Prestige.
- Details of each of your Prestige planets, while you own her: +3.4 Energy and +3.4 Science: 20% of its 16.8 Prestige, by Proserpine.
- The sum behind your Energy and your Science, at each of those planets: 20% of its Prestige, by Proserpine +3.4
