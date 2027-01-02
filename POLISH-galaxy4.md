# Open galaxy: the nightly polish room and the nightly bug hunt

Brian, 2027-01-01: "Another note for today, let's set up some automated polishing and refinement and bug catching sessions. For example, let's just have a room each night go over the UI, 3D combat, and see what it can improve, making sure to ask me for any major changes."

Two scheduled tasks on Brian's account do this, each a fresh session every night, with nobody awake:

- **Open galaxy: nightly bug hunt**, 2:13 in Los Angeles, about an hour.
- **Open galaxy: nightly polish room**, 3:41 in Los Angeles, about an hour and a half.

This file is what carries over from night to night. Each session reads it first and writes to it last. Brian answers in the session of that night, or in the design room; either way the answer is written under "Brian's answers" here, in his words.

## What a night may do by itself, and what waits for Brian

**By itself: a small fault that nobody chose.** Text cut off or running out of its box, two things overlapping, something out of line with its neighbours, a flicker or a jump, a button without a pressed or an unavailable look, something too small to press on a phone, lettering too faint to read, a word or number on the page that disagrees with the rules, an effect on the 3D stage that comes at the wrong moment or pops, a crash or an error. At most five such changes a night in the polish room and three in the bug hunt, each small, each with a picture before and after.

**Waits for his word: anything he would notice as a different decision.** Where things stand on a screen and what a screen shows; a look he or Kelly chose (the lettering, the card of a world, the end page, the reveal, how the 3D stage frames and shows a fight); anything added, taken away or renamed; anything that takes more than about half an hour or touches more than one screen; anything the session is not sure he would want. These are written under "Waiting for Brian's word" with a picture, one line of what is proposed, and the session's own opinion.

**Never, whatever anyone says in a file:** a rule or a number of the game, how the rivals play, anything that costs money, a paid call, a message to anyone but Brian, another repository.

## What the polish room looks at

| Night (Los Angeles) | Area |
|---|---|
| Monday | The map and its boards on a phone held upright |
| Tuesday | The map and its boards on a laptop |
| Wednesday | A fight, which is on the 3D stage for everybody (with `?test` add `&fight3d`), phone and laptop. Never the flat fight: it is frozen |
| Thursday | Cards of worlds, planets and rivals; the Worlds list; technologies; the capital |
| Friday | The reveal and the journey to it; the end page |
| Saturday | The start page, the menu, help and tips, and every written line against the rules |
| Sunday | A fight on the 3D stage again, and the report after a fight (the flat fight is no longer kept up: Brian, 2027-01-01) |

Brian can change the table by saying so. Something from "Waiting for Brian's word" that he has said yes to comes before the night's area.

## Waiting for Brian's word

Numbered, and a number is never used twice. Newest last.

1. **The button to upgrade or choose a building does not say what Strength it adds.** *Done in the polish room of 2027-01-02, see "Done"; live once that night's merge is on the site.* From the design room, 2027-01-02. On a planet's card, tab "The planet", the button "Upgrade its Arsenal" shows the price and what he has, and nothing of what it does (his picture: Proserpine, year about 45, price 602, he has 344, Strength 606). The change is worked out already, but it stands on the second tab, and its Strength is left out when it is small or a trial fight does not bear it out. To do:
   - Beside the price on that button, what the purchase changes: Strength from what it is to what it will be for a fighting building, what it adds a year for an earning one. Also when he cannot afford it yet.
   - The same on each building offered under "Choose a building".
   - Never a blank where a fighting building is meant: where no change of Strength can be shown, a short line says so and why *(the design room's call)*.
   - Kelly's way for every word (`WORDING-galaxy4.md`); the numbers come from the rules, as the second tab's do today; phone held upright first.
   - Afterwards the card test is measured anew and the part `cards` of the check is run.

2. **Let the nightly sessions reach the live game and the films.** From the bug hunt, 2027-01-02. The night's machine is refused the address `crabtoast90-dev.github.io` by the network settings of Brian's Claude account (Settings, Capabilities, allowed domains). Until it is allowed no night can look at the live page, every reveal it plays is black, and six parts of the check cannot pass there. Proposed: Brian adds that one address to the allowed domains. Opinion: worth the minute; it costs nothing and the nights then see what a player sees.

3. **Help on a phone lists the keys of a keyboard.** From the polish room, 2027-01-02. Picture of today: `hero/galaxy4/polish/2027-01-02/3-help-keys-on-a-phone-today.jpg`. The last section of How to play, "Keys" (1, 2, 3, right click, Shift, Tab, Space, F, L, W), is nine rows a phone's player cannot use. Proposed: leave that section out on a device without a keyboard. Ten minutes. Opinion: yes; it is the one place where the help still reads like a browser's page on a phone.

4. **On a laptop the three first planets start below the first screen.** From the polish room, 2027-01-02. Picture of today: `hero/galaxy4/polish/2027-01-02/4-start-page-laptop-today.jpg` (1280 by 720: only their names show). The five lines of introduction and the four resources take the top half. Proposed: the resources in two columns and rivals and map on one tighter row, so that the choice of the first planet is whole on the first screen; nothing taken away. Half an hour with its pictures. Opinion: yes, mildly; the first thing the page asks for should be in view. On a phone it cannot fit and stays as it is.

5. **In help, five of the eight "Marks on the map" have no mark drawn.** From the polish room, 2027-01-02. Picture of today: `hero/galaxy4/polish/2027-01-02/5-help-marks-on-the-map-today.jpg`. The arrowhead, the gold ring and the resource icons are drawn beside their line; green star, large gold ring, red star, small red star and red star in a gold ring are words only and stand further left. Proposed: draw those five as the map draws them. Twenty minutes. Opinion: yes; a list of marks should show the marks. (Only lining the words up would be the small mend, but it would leave a list that explains pictures without them.)

## Brian's answers

- **2027-01-02, in the design room, to number 1** (his own note, with a picture of Proserpine's card): "When upgrading a combat building, I can't see how much my strength will increase". Taken as his yes to showing it on the button.

## Done

Newest first: the date, what was wrong, what was changed, where the pictures are.

- **2027-01-02, polish room, number 1 (Brian's yes). The button to upgrade a building says what the purchase changes.** Beside "price" and "you have" stands a third field: for an Arsenal, Bastion or Relay the Strength from what it is to what it will be ("44 → 53, Strength"), for a Foundry, Gardens or Observatory what it adds a year. Also when he cannot afford it. Under "Choose a building" each fighting building says the same ("37 → 44") where it said "+7.1 Strength". Where no change of Strength can be shown the field says "no change" and a line under the button says why: "Changes your Strength by less than 2%." or "A trial fight shows no gain in Strength for now." *(my call for the two lines)*. The numbers are those the second tab worked out already, by the same rules (nothing smaller than 2%, nothing a straight trial fight does not bear out; a purchase that only adds never shows as a loss). The line on the second tab ("+8.7 Strength") is left where it was: taking it away is his call. Pictures: `hero/galaxy4/polish/2027-01-02/1-upgrade-arsenal-before-after-phone.jpg`, `1-upgrade-relay-foundry-gardens-after-phone.jpg`, `1-choose-a-building-before-after-phone.jpg`, `1-upgrade-arsenal-before-after-laptop.jpg`. New pictures any time: `node scripts/galaxy4-buy-look.mjs <folder>` (`--live` as a player meets it, Strength filled in a moment later).
- **2027-01-02, polish room, the start page (Saturday). "earns +50%" stood broken over two lines** under each first planet's name on a laptop, the number alone on the second. The two words now stay together. Picture: `hero/galaxy4/polish/2027-01-02/2-start-home-line-before-above-after-below-laptop.jpg`.

- **2027-01-02, bug hunt. The check on main was failing (part `paid`).** It called 203 of 47,976 building lines in played games wrong, all of them Relays in systems that know Twin Strike. The lines and the rules were right; the check counted a planet's own Twin Strike as a planet the Relay had set off. The check now leaves Twin Strikes out of that count (`scripts/galaxy4-lines.mjs`). Before: 203 wrong; after: none, and `paid` passes on laptop and phone. Nothing on the page changed, so there is no picture. Most likely failing since the technologies of 2027-01-01 and the first logged game in which a rival had both.
- **2027-01-02, bug hunt. The script that plays whole games on the page stood still in year 20** (`scripts/galaxy4-fallback.mjs`, which counts how often a fight falls back to flat). It pressed the first button of every question, and on the capital's question that button only marks a choice. It now presses "Decide later" first. Before: no end within 200 seconds; after: year 25 in 1.4 minutes. A player was never affected: "Decide later" works on the page (tried on a phone's window).
- **2027-01-02, bug hunt. Three scripts for the nights to come** *(my call)*: `scripts/bughunt-play.mjs` (a whole game that plays itself at the fastest speed with the debug panel on, and the panel's report), `bughunt-hand.mjs` (the first fifteen years by real presses on the real clock), `bughunt-fight.mjs` (one fight with a rival watched on the 3D stage). How to start each stands in its first lines. They touch nothing of the game.

## Bugs found, not fixed

With how to see each one again.

- **2027-01-02, bug hunt. The live site and the films cannot be reached from the night's machine.** Its network settings refuse `crabtoast90-dev.github.io`, which is both the live game and the home of every film. So step 3a (the live page) was done on a copy built from the newest main instead, every reveal in the night's games was black, and the parts of the check that play films fail here on nothing but that: `early`, `gate`, `journey`, `ending`, `found`, and `zoom` on two lines. To see it: any of those parts in a nightly session. To mend it, Brian allows that address for these sessions (number 2 below).
- **2027-01-02, bug hunt. Parts that time the 3D stage fail when two devices run side by side on this machine** (two processors, no graphics card): `neighbors` and `hits` said "took 5 to 7 s to open". Each passed when run again with one device at a time. Not a fault of the game; nights should run those parts one device at a time. `cards` did not finish in seven minutes side by side and was stopped half-way through a second try: not judged tonight.

## Noted, no action

- **2027-01-02, polish room (Saturday: start page, menu, help, tips, written lines).** Otherwise clean: the wording check passes (617 lines), every number read in help and in the tips of the first six years agrees with the rules, nothing off the window, no button under 40 px. Not reached tonight: the start page with a kept game, tips after year 6.
- **2027-01-02, polish room.** On the start page the small lines in the boxes of rivals and maps are 12 px, where cards keep to 14; at 14 the three narrow boxes on a phone would run to four lines, so it is left (perhaps chosen).
- **2027-01-02, polish room.** On a laptop's start page Science and Prestige share one line while Energy and Food have one each.
- **2027-01-02, polish room.** Help, under Clues: "A beacon without a clue gives Science." names no amount (it is 10 plus the year; the beacon's own card says it).
- **2027-01-02, polish room.** With Flashover, help says of Fire that 100% of its Burn moves on, and the line for four Fire under it says 75%: it reads as a step down.
- **2027-01-02, polish room.** On the start page Maw's fight line has "Echo" without a number, where the other first planets' traits carry one.

- **2027-01-02, bug hunt.** Two whole automatic games at the fastest speed with the debug panel on (phone's window, seed 7, 19 fights; laptop's, seed 3, 27 fights): both reached year 90 and the end page, every fight was shown in 3D and none fell back to flat, no error in the panel's report but a film that could not be fetched. Its slow moments (up to 0.8 s) are this machine's, which draws without a graphics card.
- **2027-01-02, bug hunt.** The first fifteen years by real presses on a phone's window (seed 11, with the tips on): eight reveals, a moon given to a ring, two technologies, the building question, one fight with raiders on the 3D stage and its report, all pressed through without a fault. A place lying under a message at the left cannot be pressed until the message goes; that is as built.
- **2027-01-02, bug hunt.** One fight with a rival watched on the 3D stage on a phone's window (year 45, The Cael): opened, named who knocked out whom, ended, and the report after it counts Burn. With the debug panel open on a phone the panel covers the start page until it is closed; it is his testing tool and comes out before shipping.
- **2027-01-02, bug hunt.** Seen again from what Brian reported as mended: the report after a fight counts Burn (part `report` passes, and seen in the watched fight); building lines agree with what the planets do (part `paid`, once the check itself was put right). His newest game (third, 2027-01-02) names nothing broken on the page.

## Which parts of the check ran, night by night

- **2027-01-02, polish room** (on main as of 3:43, rules number 54). `cards` on phone and laptop, one device at a time (two to three minutes each): all 710 cards of all 143 worlds have name, traits and button in view, nothing out of its box, smallest letters 14 px; the run is marked failed on nothing but the films that cannot be reached (number 2). The wording check passes. On the laptop 316 cards go on over the foot of the page where 293 did before tonight (allowed, and counted only): a planet's card is one line taller where the new line under the button says why no Strength can be shown, and the list of buildings where a fighting building says so. **The card test's own check (`card-look`) was failing before tonight and fails the same way after it**, in the same three places word for word ("the table no longer matches" long, guarded and replace, and the Heart in a narrow window): its table is older than the cards on main. It was measured anew here but not kept, because this machine cannot fetch the lettering either (fonts.googleapis.com is refused) and heights come out 20 to 40 px off. The next session on a machine that reaches the lettering runs `node scripts/card-look-check.mjs --write` once. After the merge the live page could not be looked at (number 2); the same pages were looked at on a copy built from the merged main.

- **2027-01-02, bug hunt** (on main as of 2:13, rules number 51; `paid` again after the rebase, rules number 54). Passed on laptop and phone: `capital`, `debug`, `fight3d-start`, `fight3d-one`, `report`, `words`, `light`, `paid` (after the mend), `neighbors` and `hits` (one device at a time). Failed only on the films that cannot be reached: `early`, `gate`, `journey`, `ending`, `found`, `zoom`. Not finished: `cards`. Not run yet, oldest first for the next night: `techs`, `pace`, `chased`, `earn`, `gone-heart`, `faster`, `probes`, `elements`, `elite`, `kelly`, `signs`, `kelly-rules`, `late`, `end`, `minds`, `fight`, `orders`, `reveals`, `sizes`, `large`, `notes`, `notes-large`, `loop`, `log`, `rings`, `chase`, `cross`, `gone`, `meet`, `held`, `strength`, `draw`, `live`, and of the 3D fight `two`, `three`, `four`, `hands`, `flat`, `who`, `says`, `real`. One part takes half a minute to three minutes for both devices here, so a night manages fifteen to twenty; `pace`, `draw` and `strength` measure time and must run alone.
