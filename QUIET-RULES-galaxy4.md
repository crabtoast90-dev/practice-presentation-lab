# Quiet rules of the open galaxy

Rules of the current game (`galaxy-4.html`, rules number 39, 2027-01-01, with buildings and the capital as Brian reworked them that day, the elements as reworked, one kind of probe, systems that fly faster from year 50 and no moon on a planet of its own element) that change how a game goes and that **the page never tells the player**, or that **no record shows Brian or Kelly deciding**. Written for Brian (2026-12-30: "tell me if there's any other unsaid rules like this that have been put in"). **He went through the first 42 on 2026-12-31; his answer stands in the last column of every table.** Ten were changed or taken out with rules number 24 (4, 5, 8, 13, 20, 25, 34, 39, 40, 41), and half of number 44, which he found himself; three were explained to him and wait for a word (18, 23, 24); the others stay as they are.

**How to read it.** *Told:* where a player can read it; "no" means nowhere. "Session" under *Who decided* means a Claude session's own call that the records mark as such; "no record" means nobody wrote down a decision. V2, V3 and V4 are the second to fourth version (2026-12-25). *Weight* is my judgment from the rules, not a measurement, unless a number is given: **decides** games, **tilts** them, **small**.

**Read for it:** `data.js`, `core.js`, `game.js`, `map.js`, `brain.js` and `wits.js`, all to the end; for the reworked elements also `elements.js` and what they changed in the others. Not in it: what single worlds and technologies do (each says so on its card), and rules about looks.

## Who is ahead, who is behind, and stronger opponents

| | The rule | Number | Told | Who decided | Weight | Brian, 2026-12-31 |
|---|---|---|---|---|---|---|
| 1 | Raiders are made as strong as a share of what the **middle one of the five systems** could just beat, never the one they meet. Whoever leads finds them easy, whoever trails finds them hard. They keep that strength for good, and are never weaker than a floor that rises with the years | Bands on the move 35% to 125%, by chance; camps 55%; guards of legendary worlds and of the Heart 72% | No; only how a fight would go | No record of the middle system (V2 on). Brian, 2026-12-28, of the guards of legendary worlds: "those guard rules are fine". Bands and camps: no record | Decides early, tilts later | Fine |
| 2 | Whoever loses a fight to a system gives it a share of all his Prestige, and more the further he is ahead of the others' average | 15%, and 4.5 points more for each time he has that average again; most 26%. From year 30 to year 60 all of it shrinks to half: 7.5%, 2.25 points, most 13%. The winner gets it raised by his lines of Prestige, but never more than 3 times what the loser loses (no such limit, and 20%, 6 and 35% in every year until 2027-01-01, Brian: "nerf it to account for how this scales late game"; the numbers a session's) | Card of a rival, before and in a fight: the share, and "because you are far ahead". The limit of 3 times where it cuts. Not how it grows, nor that it shrinks | Session, V3 | Decides | Fine. Later that day, after a game in which The Vanth lost 30.0% and 25.4% to him: "I didn't realize there was a rule that leaders lost more prestige. I don't think I like that. Let's note it for now." Noted; not changed |
| 3 | Rivals would rather fight whoever leads in Prestige: the prize counts for more, they accept worse odds, and from year 60 (the year the Heart opens) they also think their chances better than they are | Counts 1.4 times, from year 60 2.2 times; .06 worse odds; .1 better in their eyes | One message in year 60, only if you lead | Session, V3 (then year 58), and in the first version for the years before | Tilts | Fine |
| 4 | Fierce rivals earn more of every resource than you would, rising until year 60, and of Energy still more | Standard 7% to 22%, Energy 13% to 28%; Large 10.5% to 33%, Energy 19.5% to 44% | A rival's card, today's numbers | Brian, 2026-12-26 and 2026-12-31 | Decides | **Changed:** Food too, the same share of all |
| 5 | Everybody pays the same prices. Until rules number 23 Fierce paid 5% less (Large 7.5%) and Calm 10% more | - | - | Brian, 2026-12-31 | Gone | **Taken out,** rolled into more Energy |
| 6 | Calm rivals also earn a little more than you | 0 to 10%, rising until year 60 | A rival's card, from 2% on | Session, V3 | Small | Fine for now |
| 7 | A Tough or Fierce rival that is not leading wants the strong raiders of the late game more, and more the farther they stand from the leader | Up to 1.8 times | No | The idea Brian, 2026-12-30; the number a session | Small | Fine |

## What rivals know and do that you are not told

| | The rule | Number | Told | Who decided | Weight | Brian, 2026-12-31 |
|---|---|---|---|---|---|---|
| 8 | Gone since rules number 17. A rival's system goes for a comet on a place it has seen, if it gets there before the comet leaves, and weighs what it brings like the same amount spread over some years (`WITS.comet`) | 12 years | No | That rivals want them as much as they are worth: Brian, 2026-12-31. The number: session | Small | **Changed:** they see only what you see; the same day comets became for systems alone |
| 9 | From a year drawn for each rival, Tough and Fierce chase you however far away you are | Year 61 to 69; has to bring 70% of the Prestige the years on the way would make | No, on purpose | The rule Brian, 2026-12-28; both numbers a session | Decides late games | Fine |
| 10 | Before that they begin no chase that should take longer than this, and give up after a time | 7 years; 9 years | No | Session, 2026-12-28 (the 9 is older) | Tilts | Fine |
| 11 | In year 48 Tough and Fierce rivals draw whether they go for the Heart, and again every 4 years; if nobody would, the strongest goes | 95% if clearly strongest (one and a half times the next), 55% if close, 20% if weaker | No | A weighted chance: Brian. The numbers: session; two other sets lie in `RIVALS-answers.md` and were never chosen between. They played alike | Tilts | Fine |
| 12 | From year 66 Fierce puts fighting first: rebuilds for it, takes closer fights, goes in half hurt | Strength counts 1.3 times; fights from 45% Health, before 85% | No | The rule Brian, 2026-12-26; the numbers a session | Tilts | Fine, as long as being hurt counts in its chance to win (checked: it does) |

Since rules number 38 (2027-01-01):

| | The rule | Number | Told | Who decided | Weight | Brian |
|---|---|---|---|---|---|---|
| 51 | **A rival you are chasing buys nothing that makes it stronger at once:** no building that fights, nor the choice of a War Council or a Citadel (a capital is no longer raised since 2027-01-01, and a calling that grows with the years grows in a chase too). What only earns it may buy, and worlds, technologies, moons and people can still make it stronger. It ends with your chase. Only for your chases, not for those of rivals | No limit in years or distance | No | Brian, 2027-01-01; that a planet where it wants a building that fights stays free until then, and that it tears nothing down for one: session, kickoff 76 | Tilts a little | "that strength advantage only changes from visible actions like taking a planet" |

Smaller ones: Tough and Fierce never begin with a Prestige planet (Brian). Rivals fly two probes that explore by themselves, as you do (Brian, 2026-12-31; until rules number 26 theirs only went to lights they had already seen), and get nothing from beacons or rumours; those only ever help you (no record). Rivals keep out of the way of systems and raiders they would lose to (session, 2026-12-28; told in part).

## Fights

| | The rule | Number | Told | Who decided | Weight | Brian, 2026-12-31 |
|---|---|---|---|---|---|---|
| 13 | Planets put out in a fight return with half their Health, the winner's as late as the loser's | 3 years (until rules number 23 the winner's .8, the loser's 3.5) | After a fight; not the half | Brian, 2026-12-31; the half: no record | Tilts | **Changed:** 3 years for everybody |
| 14 | Planets get Health back by themselves between fights | A quarter of it each year | That it happens, not how fast | No record, V2 | Tilts | Fine |
| 15 | From second 16 every hit grows harder; at second 40 whoever has the larger share of Health left wins | 10% a second | Help; not the 10% | Session, V2 | Tilts | Fine |
| 16 | Two systems that fought leave each other alone, and raiders leave alone whoever they beat | 6 years; 4 years | Help and after the fight | That a truce is between the two who fought: Brian. The years: session, V2 and V4 | Tilts | Fine; the 4.2 years became 4 with rule 25 |
| 17 | Each element has a hidden factor in its Strike | Shadow 1.6, Ice 1.35, Fire 1.25, Water 1.2, Light .75 | No; it is inside the Strike you see | Session, with the reworked elements (kickoff 47); Light's from before | Tilts | Fine, "a useful tuning lever" |
| 18 | How the elements work inside: how much of a hit stays as Burn and how it fades, how much Armour and Mending a strike makes | 110% of a hit stays, 17% of it hurts each second, 11% fades; Armour .85 and Mending 1.1 times the strike | In words, without the numbers | Session, kickoff 47; how Burn hurts and fades V2 | Tilts | Asked what it means; answered, open |
| 19 | A Shadow planet whose strikes hit every enemy planet also bounces, so the planets behind the outermost one are hit twice by one strike. Since rules number 33 each of those hits also counts for its other elements, by its own strength | The usual strength of an Echo | No | Session, kickoff 47 | Small | Fine |
| 46 | What a Shadow planet's other elements do for the planets its strike hits after the first, they do when all blows of that moment have landed: a mending can no longer save a planet put out by a blow of the same moment, and a planet put out in that moment still does its work | A twentieth of a second | The line of Shadow says once for every planet hit; not when | Session, kickoff 63 | Small | - |
| 47 | A bounce mends and puts Armour by its own strength, counted without what makes single planets take more or less (a shatter, a shield) | Two Shadow 75% for each bounce, the usual Echo otherwise | No | By the strength of the hit: Brian, 2026-12-31. What it is counted without: session, kickoff 63 | Small | - |
| 48 | The further bounce that Chorus gives is a hit of its own for the other elements (until 2027-01-01 Chorus sent the Echo back to the front planet) | - | No | Session, kickoff 63 | Small | - |
| 52 | The 23 technologies of 2027-01-01, what their lines leave out: Tinderbox's Burn counts as nobody's, so no bonus of a single Fire planet raises it, Kindling does; Cold Snap's shatter does not use up the count of Ice hits; Shards' half hits do nothing else, no Burn and no shatter; Twin Strike's second strike spends no Charge; Second Wind also quickens the planet as any mending does, once a fight for each planet | As on the cards | No | Session, kickoff 78 | Small | - |
| 53 | Backdraft makes your Fire planets strike in the next twentieth of a second; each then starts a fresh turn from where it stood, so no strike is lost | - | No | Session, kickoff 78 | Small | - |
| 54 | How much Energy or Science Prospectors, Census, Field Tests and Salvage bring: 8, 3, 15 and 30, and each year 0.7, 0.25, 1.5 and 2.5 more, before "you earn more" | - | The amount of the moment stands on the card, its growth as "more every year" | Session, kickoff 78 | Tilts | - |
| 49 | A planet frozen by a shatter that is hit by another shatter stands still for half a second from then on; the two do not add up | Half a second | That it stands still for half a second; not this | The half second: Brian, 2026-12-31. Not adding up: session, kickoffs 47 and 63 | Small | - |
| 50 | When one Ice strike hits several planets, the hits are counted from the outermost planet inward, so which planet shatters depends on where the count stood | Every fourth | That every hit counts and the fourth shatters the planet it lands on; not the order | That every hit counts: Brian, 2027-01-01. The order: session, kickoff 63 | Small | - |
| 20 | Both sides strike in the same moment. A planet put out in it has still struck. If the last planets of both go out at once, whoever put out more wins, then whoever is bigger | One twentieth of a second | No | Brian, 2026-12-31; who wins a double knockout: session | Small | **Changed:** both at the same moment |
| 43 | **A set bonus is kept through a fight:** planets that go dark still count for the sets the system went in with | All sets | No longer, by Brian's choice (2026-12-31: "We don't need to tell the player this."). While planets are dark in a fight the tooltip of a set says how many went in and how many still shine | Brian | Tilts | - |
| 21 | Beating a system pays Energy | 14, and 6 for each planet put out | Only afterwards | No record, V2 | Small | Fine |

## Raiders

| | The rule | Number | Told | Who decided | Weight | Brian, 2026-12-31 |
|---|---|---|---|---|---|---|
| 22 | Raiders that beat you take Energy | A fifth of all you have | That they come for it, and afterwards how much | No record, V2 | Tilts | Fine |
| 23 | New bands set out, one from each side of the map that still has a camp. Clearing camps stops them | From year 4, every 6 years (Large 5); at most 10 (Large 12) | No | No record | Tilts | Asked what it means; answered, open |
| 24 | The first wave comes for you from any distance; later bands only if you are near. They go for the nearest system and never enter the Heart | 42 units, about two lanes | No | No record | Small | Asked what it means; answered, open |
| 25 | A band that has beaten a system rests before it attacks again, as long as raiders leave the system it beat alone | 4 years (until rules number 23: 8) | No | Brian, 2026-12-31 | Small | "Let's just make both 4 years": **changed** |
| 26 | What beating raiders pays, and what a camp holds, grows with the years | 14 and .7 a year, guards 10 more; bands also 8 and .5 a year of one resource | Both prizes of a camp before, raised by what raises yours; those of bands on the move afterwards | Six kinds of prize: session, V4. Food in the place of people, and all of it raised: Brian, 2026-12-31. How much Food (as much as a camp of Energy holds Energy): session | Small | Fine |
| 27 | Raiders have more planets as the years go by; guards of legendary worlds one more, and never fewer than in year 34 | One more every 24 years, at most 6 | No | No record | Small | Fine |
| 28 | Strong raiders: "as strong as the middle system" counts that system with all its planets lit | 100% of its Strength | No; their Strength is shown | Brian; the way of counting a session, 2026-12-30 | Small | Fine |

## Earning and growing

| | The rule | Number | Told | Who decided | Weight | Brian, 2026-12-31 |
|---|---|---|---|---|---|---|
| 29 | **Technology offers lean to what you own.** Beside a technology that belongs to no trait, one for a trait you do not own is rare; one for a trait you own often comes much more easily | None .2 times as likely, one planet 1.7, two 4, four 10 | No | Session, V2 | Tilts | Fine |
| 30 | Strong technologies only come after the third, and then half again as often. Never two of one trait in an offer, at most one that only fights | 3; 1.5 times | No | Session, V2 (in part no record) | Tilts | Fine |
| 31 | Each technology costs more Science than the last. Nobody gets near the last of the 58 (until 2027-01-01, with 35, the last three were never offered) | 18, then 35% more each | The next price | No record | Tilts | Fine |
| 32 | A world nobody has taken gains people by itself, so late finds start stronger | One every 9 years; the Heart starts with 6 | Its people are shown, not that they grow | Session, first version | Small | Fine |
| 33 | A world that replaces another keeps the larger number of people of the two | - | The new number, before you take it | Session, first version | Small | Fine |
| 34 | A world you give up keeps one person, and anybody can take it at once, you too | - | Its card | Brian, 2026-12-31 (until then closed to you for 3 years); the one person: no record | Small | **Taken out** |
| 35 | Each person costs more Food than the last | 3.5 + 1.4 × people to the power of 1.65 | When the next one comes | No record; Brian saw it on 2026-12-30 and called it "a powerful tuning lever" | Tilts | Fine |
| 36 | Wrecks are worth more with the years; so is a beacon with nothing to tell | Doubled by year 30, tripled by 60; 10 Science and 1 a year; both raised by what raises your Energy and Science | A wreck's worth before, a beacon's afterwards | No record | Small | Fine |
| 45 | The Prestige The Long Loan makes of Energy is raised by no line of Prestige, whether the Energy came by the year or at once. The Energy was raised already | A quarter | "A quarter of all the Energy you earn"; not that nothing raises it again | As before; for Energy that comes at once: Brian, 2026-12-31 | Small | - |

## The map

| | The rule | Number | Told | Who decided | Weight | Brian, 2026-12-31 |
|---|---|---|---|---|---|---|
| 37 | Dust hides worlds near every home until three fixed years | Years 30, 46, 62 | Each cloud's year on the map | Session, V3 | Tilts | Fine |
| 38 | A comet appears at fixed intervals and stays until a system catches it (Brian, 2027-01-01; eight years before). While as many lie there as there is room for, no new one comes | From year 9, every 1.7 years (Large 1.4), at most 7 (Large 9) | That it stays, on its card; not how many there can be | Session, V3 (that only systems catch them, and twice the amount: Brian, 2026-12-31) | Small | Fine |
| 39 | Every sector has places and lanes of its own (until rules number 23 one sector was made and turned five times). What still holds for all: as many places of every kind, homes evenly round the Heart, two common worlds and mostly a moon one lane from home, rare worlds, camps and beacons two lanes away or more, the first legendary one four or more, and no home with a way to the Heart much longer than another's (13% at most on 120 maps) | - | No | Brian, 2026-12-31 | Tilts a little, by luck of the map | "I don't want everything to be the same in every sector": **changed** |
| 40 | The browser remembers the worlds you have met, and they come last in the next game, but only until you have met 90 of the 142 (about two games). From then on chance alone deals the worlds | 90 | No | Brian, 2026-12-31 | Small | "Useful when the player is first starting out": **changed** |
| 41 | Rumours come by themselves and from beacons, never about a legendary world further from your home than 70% of the way across the map; a beacon speaks of the one nearest your home that is still hidden and has a clue left. Until year 10 a beacon has a clue only if your last one, whoever gave it, is at least 2.5 years old; otherwise it brings Science | By themselves once between years 2 and 4, 14 and 18, 28 and 33, drawn for each game; 70%; 2.5 years until year 10 | Yes since rules number 28: on the card of a beacon, in its news, and all of it in How to play under "Clues to legendary worlds" | Brian, 2026-12-31 (the 70%; fewer clues early on). The 2.5 years and year 10, and that a beacon measures from your home and not from itself: session | Small | **Changed twice:** another year in each game; fewer early clues |
| 42 | Your system goes round raiders and rivals it would lose to, however long that takes; sent somewhere new between two places, it goes on or turns back by the same rule (since rules number 44) | No limit | A detour is announced | Session, 2026-12-28 | Small | Fine |
| 44 | **Every home has at least two common worlds one lane away,** a year or two of flight, never in dust and never guarded, with a loose moon as the next nearest place. Which two is chance alone; until rules number 23 they were meant to differ in element and in resource, which a fault mostly prevented | Two; three or four in a quarter of games | No; they are there as unknown lights from the start | Brian, 2026-12-31 | Tilts the start, for everybody alike | Two common worlds: "I think this is a good rule." That they differ: **taken out** |

## Told on the page, but a session chose it

No record shows Brian or Kelly deciding these, though a player can read them.

- **Decide or tilt games:** worlds grow dearer by 50% for every 100 Energy of worlds taken (the rule is Brian's, the 50% a session's, reported to him); every bonus of a planet counts on all its others (Brian, 2027-01-01), and so do lines that say "You earn more" (a session's, 2026-12-31); what a line counts, such as each other Fire planet, is added up within that line (a session's); what the Great fighting buildings give, 200%, 600% (that they help no others, and that they were raised, is Brian's, 2027-01-01; the numbers a session's, proposed to him first); what the earning ones give is Brian's own since rules number 46, Great ones 117%, +24 Food, +29 Science (he said 28.8, which the page cannot show); that buildings grow dearer by 10% for every 100 Energy of buildings bought (Brian, 2027-01-01; 20% until rules number 45), a Great step counting as five buildings, with Master Builders as four (Brian); what all other buildings do and cost is Brian's; each person adds 6%, 8% with four Food worlds, 12% with six (that people multiply everything else, and that Food comes down for it, is Brian's, 2026-12-31; the three numbers a session's, reported to him); one building to a planet, made Great once; the capital cannot be attacked; the six kinds of calling (that it comes in year 20, grows with the year and gives about 30% under what he got is Brian's, 2027-01-01; the steps on round years and the single numbers the design room's and kickoff 77's); what two and six of a kind do; the numbers of the reworked elements (the ideas are Brian's; how strong, and that a shatter freezes the front planet for a second, a session's, kickoff 47, waiting for his game); the Heart's gate takes 5 years (that it takes time, and that it opens in year 60: Brian).
- **Buildings and the capital (kickoff 77, 2027-01-01), all told on the page:** a Relay skips an empty ring and a dark planet, and a planet set off sets nobody off (design room); a Great Arsenal on a planet with Barrage never does more than the whole strike to one planet (design room).
- **Not told, small:** a game kept from before that day counts the buildings standing in it as the ones bought, at their first price; the rivals weigh a calling as it will be in year 40 when they choose theirs in year 20 (both kickoff 77). Aurelune, beside whom everybody is beside everybody, spreads what traits give to the planets beside them and Light's Charges, and no building any more; a Relay goes by the rings, with her as without her.
- **Small:** 36 Energy to start with.

## Left out, because Brian has ruled on them

No planet carries a moon of an element it has itself, and Cynosure, which has all five, none at all: when such a planet replaces one with that moon, the moon goes back to the spare ones (Brian, 2026-12-31: "we should also kick off any moon that overlaps with the planet that already has that moon type"). That none can be put there by hand follows from it (for Cynosure the design room's call, for the others the session's). The page tells the first before and after it happens, and does not offer the second. The same for rivals. Every system flies 20% faster from year 50 and another 20% from each of years 60, 70 and 80, and raiders and probes do not (Brian, 2026-12-31): the page tells all of it, each step when it comes and the whole in How to play. Every planet's Health is multiplied before a fight so that it lasts ("let's just keep the health rule for now", 2026-12-30). Guards of legendary worlds keep growing with the middle system (rule 1). Prices of rare and legendary worlds, the capital's base income, the strong raiders themselves, the 30% speed of a chase within two places. Gone: whoever trails pays less (Brian, 2026-12-25), and Energy left at the end counting as Prestige (Brian, 2026-12-30, rules number 15).

## What Kelly's wording moved or left out (kickoff 81, 2027-01-01)

Brian's order: what a pop-up note no longer says stands in How to play; what then stands nowhere is listed here. No rule changed.

**Moved to How to play:** that the planets closer in attack more often, how each further Water planet adds half as much speed and a slower boost never replaces a faster one, whom Water quickens when nobody is hurt, that all Ice planets share one count, the quarter second in which a thawed planet can't be frozen, that a Shadow planet's other elements work once for each planet hit, that all Health counts several times over late in the game (it also left the fight screen, Kelly's wish), how Strength is measured, that what a bonus counts is added up first, the limit of 3 times on the Prestige of a win.

**No longer told anywhere:**
- Barrage: what each planet takes with one to six of them there. The note names both ends, 100% and 41%.
- Frenzy: the example ("at 5%, after 20 seconds twice as often").
- In which years the three free clues come (2 to 4, 14 to 18, 28 to 33). The page says "by year 33".
- Echo: that the other elements work by the strength of each hit. The page says "Everything the hit does carries over."
- Chase: that it is 30% faster than the quicker of the two. The page says "30% faster than them".
- Before a fight: why you would lose so much (being far ahead), and by how many percent. The amount counts it, and How to play says that it grows.
- That a planet which helps the ones beside it gains nothing from that itself.

## Two lines in the first list that were wrong

The first list (`DECISIONS.md`, 2026-12-30, the design room) said raiders are sized to whoever they meet; it is the middle system (rule 1). And it said the winner's planets are dark for four fifths of 3.5 years; it is 0.8 years (rule 13).
