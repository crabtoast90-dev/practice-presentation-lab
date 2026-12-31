# Quiet rules of the open galaxy

Rules of the current game (`galaxy-4.html`, rules number 23, 2026-12-31, with the elements as reworked, one kind of probe, systems that fly faster from year 50 and no moon on a planet of its own element) that change how a game goes and that **the page never tells the player**, or that **no record shows Brian or Kelly deciding**. Written for Brian (2026-12-30: "tell me if there's any other unsaid rules like this that have been put in"). Nothing here was changed; the list is his to go through.

**How to read it.** *Told:* where a player can read it; "no" means nowhere. "Session" under *Who decided* means a Claude session's own call that the records mark as such; "no record" means nobody wrote down a decision. V2, V3 and V4 are the second to fourth version (2026-12-25). *Weight* is my judgment from the rules, not a measurement, unless a number is given: **decides** games, **tilts** them, **small**.

**Read for it:** `data.js`, `core.js`, `game.js`, `map.js`, `brain.js` and `wits.js`, all to the end; for the reworked elements also `elements.js` and what they changed in the others. Not in it: what single worlds and technologies do (each says so on its card), and rules about looks.

## The five I would look at first

1. **Raiders grow with the middle system (rule 1).** It touches every game and is told nowhere. It works against whoever is behind: a system below the middle meets raiders made for somebody stronger. When you once heard of guards that adjust, your first words were "they should have static combat power".
2. **The leader loses more in a fight, up to 35% (rule 2).** The largest swing in the game, and nobody ever asked you. I would keep the idea and have you choose the numbers.
3. **Rivals prefer the leader as a target from the first year (rule 3).** The game says so once, in year 58, and only if you lead. I would tell it, or start it in year 58.
4. **Rivals see every comet on the map (rule 8).** Done on 2026-12-31: comets are for systems now, and a rival's system goes only for comets on places it has seen, as yours does.
5. **The winner's planets are back after 0.8 years, the loser's after 3.5 (rule 13).** Whoever wins once can win again at once, while the loser earns only from its capital. It feeds the late runs of one system beating everybody.

## Who is ahead, who is behind, and stronger opponents

| | The rule | Number | Told | Who decided | Weight |
|---|---|---|---|---|---|
| 1 | Raiders are made as strong as a share of what the **middle one of the five systems** could just beat, never the one they meet. Whoever leads finds them easy, whoever trails finds them hard. They keep that strength for good, and are never weaker than a floor that rises with the years | Bands on the move 35% to 125%, by chance; camps 55%; guards of legendary worlds and of the Heart 72% | No; only how a fight would go | No record of the middle system (V2 on). Brian, 2026-12-28, of the guards of legendary worlds: "those guard rules are fine". Bands and camps: no record | Decides early, tilts later |
| 2 | Whoever loses a fight to a system gives it a share of all his Prestige, and more the further he is ahead of the others' average | 20%, and 6 points more for each time he has that average again; most 35%, at three and a half times | Card of a rival, before and in a fight: the share, and "because you are far ahead". Not how it grows | Session, V3 | Decides |
| 3 | Rivals would rather fight whoever leads in Prestige: the prize counts for more, they accept worse odds, and from year 58 they also think their chances better than they are | Counts 1.4 times, from year 58 2.2 times; .06 worse odds; .1 better in their eyes | One message in year 58, only if you lead | Session, V3 (year 58), and in the first version for the years before | Tilts |
| 4 | Fierce rivals earn more Energy, Science and Prestige than you would (not Food), rising until year 60 | Standard 7% to 22%, Large 10.5% to 33% | A rival's card, today's number | Brian, 2026-12-26; that Food is left out: no record | Decides |
| 5 | Difficulty also changes what rivals pay for everything | Fierce 5% less, on Large 7.5% less; Calm 10% more | No | Brian for Fierce, 2026-12-26 (as a share of the old bonuses); Calm: session | Tilts |
| 6 | Calm rivals also earn a little more than you | 0 to 10%, rising until year 60 | A rival's card, from 2% on | Session, V3 | Small |
| 7 | A Tough or Fierce rival that is not leading wants the strong raiders of the late game more, and more the farther they stand from the leader | Up to 1.8 times | No | The idea Brian, 2026-12-30; the number a session | Small |

## What rivals know and do that you are not told

| | The rule | Number | Told | Who decided | Weight |
|---|---|---|---|---|---|
| 8 | Gone since rules number 17. A rival's system goes for a comet on a place it has seen, if it gets there before the comet leaves, and weighs what it brings like the same amount spread over some years (`WITS.comet`) | 12 years | No | That rivals want them as much as they are worth: Brian, 2026-12-31. The number: session | Small |
| 9 | From a year drawn for each rival, Tough and Fierce chase you however far away you are | Year 61 to 69; has to bring 70% of the Prestige the years on the way would make | No, on purpose | The rule Brian, 2026-12-28; both numbers a session | Decides late games |
| 10 | Before that they begin no chase that should take longer than this, and give up after a time | 7 years; 9 years | No | Session, 2026-12-28 (the 9 is older) | Tilts |
| 11 | In year 48 Tough and Fierce rivals draw whether they go for the Heart, and again every 4 years; if nobody would, the strongest goes | 95% if clearly strongest (one and a half times the next), 55% if close, 20% if weaker | No | A weighted chance: Brian. The numbers: session; two other sets lie in `RIVALS-answers.md` and were never chosen between. They played alike | Tilts |
| 12 | From year 66 Fierce puts fighting first: rebuilds for it, takes closer fights, goes in half hurt | Strength counts 1.3 times; fights from 45% Health, before 85% | No | The rule Brian, 2026-12-26; the numbers a session | Tilts |

Smaller ones: Tough and Fierce never begin with a Prestige planet (Brian). Rivals fly two probes that explore by themselves, as you do (Brian, 2026-12-31), and get nothing from beacons or rumours; those only ever help you (no record). Rivals keep out of the way of systems and raiders they would lose to (session, 2026-12-28; told in part).

## Fights

| | The rule | Number | Told | Who decided | Weight |
|---|---|---|---|---|---|
| 13 | Planets put out in a fight return with half their Health, the winner's much sooner | Winner 0.8 years, loser 3.5 | The loser's years, after a lost fight. Not the winner's, nor the half | No record, V2 | Decides late games |
| 14 | Planets get Health back by themselves between fights | A quarter of it each year | That it happens, not how fast | No record, V2 | Tilts |
| 15 | From second 16 every hit grows harder; at second 40 whoever has the larger share of Health left wins | 10% a second | Help; not the 10% | Session, V2 | Tilts |
| 16 | Two systems that fought leave each other alone, and raiders leave alone whoever they beat | 6 years; 4.2 years | Help and after the fight | That a truce is between the two who fought: Brian. The years: session, V2 and V4 | Tilts |
| 17 | Each element has a hidden factor in its Strike | Shadow 1.6, Ice 1.35, Fire 1.25, Water 1.2, Light .75 | No; it is inside the Strike you see | Session, with the reworked elements (kickoff 47); Light's from before | Tilts |
| 18 | How the elements work inside: how much of a hit stays as Burn and how it fades, how much Armour and Mending a strike makes | 110% of a hit stays, 17% of it hurts each second, 11% fades; Armour .85 and Mending 1.1 times the strike | In words, without the numbers | Session, kickoff 47; how Burn hurts and fades V2 | Tilts |
| 19 | A Shadow planet whose strikes hit every enemy planet also bounces, so the planets behind the outermost one are hit twice by one strike | The usual strength of an Echo | No | Session, kickoff 47 | Small |
| 20 | Whoever is chasing strikes first in every moment of the fight. If neither chases the other, you do | One twentieth of a second | No | No record | Small |
| 43 | **A set bonus is kept through a fight:** planets that go dark still count for the sets the system went in with | All sets | No longer, by Brian's choice (2026-12-31: "We don't need to tell the player this."). While planets are dark in a fight the tooltip of a set says how many went in and how many still shine | Brian | Tilts |
| 21 | Beating a system pays Energy | 14, and 6 for each planet put out | Only afterwards | No record, V2 | Small |

## Raiders

| | The rule | Number | Told | Who decided | Weight |
|---|---|---|---|---|---|
| 22 | Raiders that beat you take Energy | A fifth of all you have | That they come for it, and afterwards how much | No record, V2 | Tilts |
| 23 | New bands set out, one from each side of the map that still has a camp. Clearing camps stops them | From year 4, every 6 years (Large 5); at most 10 (Large 12) | No | No record | Tilts |
| 24 | The first wave comes for you from any distance; later bands only if you are near. They go for the nearest system and never enter the Heart | 42 units, about two lanes | No | No record | Small |
| 25 | A band that has beaten a system rests before it attacks again | 8 years | No | No record | Small |
| 26 | What beating raiders pays, and what a camp holds, grows with the years | 14 and .7 a year, guards 10 more; bands also 8 and .5 a year of one resource | Both prizes of a camp before, raised by what raises yours; those of bands on the move afterwards | Six kinds of prize: session, V4. Food in the place of people, and all of it raised: Brian, 2026-12-31. How much Food (as much as a camp of Energy holds Energy): session | Small |
| 27 | Raiders have more planets as the years go by; guards of legendary worlds one more, and never fewer than in year 34 | One more every 24 years, at most 6 | No | No record | Small |
| 28 | Strong raiders: "as strong as the middle system" counts that system with all its planets lit | 100% of its Strength | No; their Strength is shown | Brian; the way of counting a session, 2026-12-30 | Small |

## Earning and growing

| | The rule | Number | Told | Who decided | Weight |
|---|---|---|---|---|---|
| 29 | **Technology offers lean to what you own.** Beside a technology that belongs to no trait, one for a trait you do not own is rare; one for a trait you own often comes much more easily | None .2 times as likely, one planet 1.7, two 4, four 10 | No | Session, V2 | Tilts |
| 30 | Strong technologies only come after the third, and then half again as often. Never two of one trait in an offer, at most one that only fights | 3; 1.5 times | No | Session, V2 (in part no record) | Tilts |
| 31 | Each technology costs more Science than the last. The last three are never offered | 18, then 35% more each | The next price | No record | Tilts |
| 32 | A world nobody has taken gains people by itself, so late finds start stronger | One every 9 years; the Heart starts with 6 | Its people are shown, not that they grow | Session, first version | Small |
| 33 | A world that replaces another keeps the larger number of people of the two | - | The new number, before you take it | Session, first version | Small |
| 34 | A world you give up keeps one person, and you cannot take it back for a while. Others can at once | 3 years | Its card | No record | Small |
| 35 | Each person costs more Food than the last | 3.5 + 1.4 × people to the power of 1.65 | When the next one comes | No record; Brian saw it on 2026-12-30 and called it "a powerful tuning lever" | Tilts |
| 36 | Wrecks are worth more with the years; so is a beacon with nothing to tell | Doubled by year 30, tripled by 60; 10 Science and 1 a year; both raised by what raises your Energy and Science | A wreck's worth before, a beacon's afterwards | No record | Small |
| 44 | The Prestige The Long Loan makes of Energy is raised by no line of Prestige, whether the Energy came by the year or at once. The Energy was raised already | A quarter | "A quarter of all the Energy you earn"; not that nothing raises it again | As before; for Energy that comes at once: Brian, 2026-12-31 | Small |

## The map

| | The rule | Number | Told | Who decided | Weight |
|---|---|---|---|---|---|
| 37 | Dust hides worlds near every home until three fixed years | Years 30, 46, 62 | Each cloud's year on the map | Session, V3 | Tilts |
| 38 | A comet appears at fixed intervals and stays a while | From year 9, every 1.7 years (Large 1.4), 8 years, at most 7 (Large 9) | How long one stays, on its card | Session, V3 (that only systems catch them, and twice the amount: Brian, 2026-12-31) | Small |
| 39 | Every sector is laid out the same: two unlike common worlds beside each home, rare ones two jumps away or more, the first legendary one four or more | - | No | No record | Tilts, for everybody alike |
| 40 | Worlds you saw in your last games come last, so games in a row differ. That includes the ones behind strong raiders | - | No | Session, V4 | Small |
| 41 | Rumours come by themselves and from beacons, always about the legendary world nearest your home that is still open and not further away than 70% of the way across the map. Those further out are never spoken of | Years 2, 16, 30; 70% | When they come; not the 70% | The 70%: Brian, 2026-12-31. The years: no record. That a beacon measures from your home and not from itself: session | Small |
| 42 | Your system goes round raiders and rivals it would lose to, however long that takes | No limit | A detour is announced | Session, 2026-12-28 | Small |

## Told on the page, but a session chose it

No record shows Brian or Kelly deciding these, though a player can read them.

- **Decide or tilt games:** worlds grow dearer by 60% for every 100 Energy of worlds taken (the rule is Brian's; the 60%, 50% until 2026-12-31, a session's, reported to him); lines that say "You earn more" multiply each other instead of adding up (Brian, 2026-12-31, asked for lines that are true everywhere; that they multiply is a session's); what buildings cost and do on each rarity (the same); each person adds 6%, 7% with four Food worlds, 10% with six (that people multiply everything else, and that Food comes down for it, is Brian's, 2026-12-31; the three numbers a session's, reported to him); one building to a planet, made Great once; the capital cannot be attacked; the capital's calling in year 22, its six kinds and the prices of its levels (160, 430, 850, 1,600; 130, 300, 600, 1,100 until 2026-12-31); what two and six of a kind do; the numbers of the reworked elements (the ideas are Brian's; how strong, and that a shatter freezes the front planet for a second, a session's, kickoff 47, waiting for his game); the Heart opens in year 58 and takes 5 years (that it takes time: Brian).
- **Small:** 36 Energy to start with; at most three Charges on a planet with six Light.

## Left out, because Brian has ruled on them

No planet carries a moon of an element it has itself, and Cynosure, which has all five, none at all: when such a planet replaces one with that moon, the moon goes back to the spare ones (Brian, 2026-12-31: "we should also kick off any moon that overlaps with the planet that already has that moon type"). That none can be put there by hand follows from it (for Cynosure the design room's call, for the others the session's). The page tells the first before and after it happens, and does not offer the second. The same for rivals. Every system flies 20% faster from year 50 and another 20% from each of years 60, 70 and 80, and raiders and probes do not (Brian, 2026-12-31): the page tells all of it, each step when it comes and the whole in How to play. Every planet's Health is multiplied before a fight so that it lasts ("let's just keep the health rule for now", 2026-12-30). Guards of legendary worlds keep growing with the middle system (rule 1). Prices of rare and legendary worlds, the capital's base income, the strong raiders themselves, the 30% speed of a chase within two places. Gone: whoever trails pays less (Brian, 2026-12-25), and Energy left at the end counting as Prestige (Brian, 2026-12-30, rules number 15).

## Two lines in the first list that were wrong

The first list (`DECISIONS.md`, 2026-12-30, the design room) said raiders are sized to whoever they meet; it is the middle system (rule 1). And it said the winner's planets are dark for four fifths of 3.5 years; it is 0.8 years (rule 13).
