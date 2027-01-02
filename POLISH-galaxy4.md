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

1. **The button to upgrade or choose a building does not say what Strength it adds.** *Brian has said yes: see his answers. It comes before the night's area.* From the design room, 2027-01-02. On a planet's card, tab "The planet", the button "Upgrade its Arsenal" shows the price and what he has, and nothing of what it does (his picture: Proserpine, year about 45, price 602, he has 344, Strength 606). The change is worked out already, but it stands on the second tab, and its Strength is left out when it is small or a trial fight does not bear it out. To do:
   - Beside the price on that button, what the purchase changes: Strength from what it is to what it will be for a fighting building, what it adds a year for an earning one. Also when he cannot afford it yet.
   - The same on each building offered under "Choose a building".
   - Never a blank where a fighting building is meant: where no change of Strength can be shown, a short line says so and why *(the design room's call)*.
   - Kelly's way for every word (`WORDING-galaxy4.md`); the numbers come from the rules, as the second tab's do today; phone held upright first.
   - Afterwards the card test is measured anew and the part `cards` of the check is run.

2. **Let the nightly sessions reach the live game and the films.** From the bug hunt, 2027-01-02. The night's machine is refused the address `crabtoast90-dev.github.io` by the network settings of Brian's Claude account (Settings, Capabilities, allowed domains). Until it is allowed no night can look at the live page, every reveal it plays is black, and six parts of the check cannot pass there. Proposed: Brian adds that one address to the allowed domains. Opinion: worth the minute; it costs nothing and the nights then see what a player sees.

## Brian's answers

- **2027-01-02, in the design room, to number 1** (his own note, with a picture of Proserpine's card): "When upgrading a combat building, I can't see how much my strength will increase". Taken as his yes to showing it on the button.

## Done

Newest first: the date, what was wrong, what was changed, where the pictures are.

- **2027-01-02, bug hunt. The check on main was failing (part `paid`).** It called 203 of 47,976 building lines in played games wrong, all of them Relays in systems that know Twin Strike. The lines and the rules were right; the check counted a planet's own Twin Strike as a planet the Relay had set off. The check now leaves Twin Strikes out of that count (`scripts/galaxy4-lines.mjs`). Before: 203 wrong; after: none, and `paid` passes on laptop and phone. Nothing on the page changed, so there is no picture. Most likely failing since the technologies of 2027-01-01 and the first logged game in which a rival had both.
- **2027-01-02, bug hunt. The script that plays whole games on the page stood still in year 20** (`scripts/galaxy4-fallback.mjs`, which counts how often a fight falls back to flat). It pressed the first button of every question, and on the capital's question that button only marks a choice. It now presses "Decide later" first. Before: no end within 200 seconds; after: year 25 in 1.4 minutes. A player was never affected: "Decide later" works on the page (tried on a phone's window).
- **2027-01-02, bug hunt. Three scripts for the nights to come** *(my call)*: `scripts/bughunt-play.mjs` (a whole game that plays itself at the fastest speed with the debug panel on, and the panel's report), `bughunt-hand.mjs` (the first fifteen years by real presses on the real clock), `bughunt-fight.mjs` (one fight with a rival watched on the 3D stage). How to start each stands in its first lines. They touch nothing of the game.

## Bugs found, not fixed

With how to see each one again.

- **2027-01-02, bug hunt. The live site and the films cannot be reached from the night's machine.** Its network settings refuse `crabtoast90-dev.github.io`, which is both the live game and the home of every film. So step 3a (the live page) was done on a copy built from the newest main instead, every reveal in the night's games was black, and the parts of the check that play films fail here on nothing but that: `early`, `gate`, `journey`, `ending`, `found`, and `zoom` on two lines. To see it: any of those parts in a nightly session. To mend it, Brian allows that address for these sessions (number 2 below).
- **2027-01-02, bug hunt. Parts that time the 3D stage fail when two devices run side by side on this machine** (two processors, no graphics card): `neighbors` and `hits` said "took 5 to 7 s to open". Each passed when run again with one device at a time. Not a fault of the game; nights should run those parts one device at a time. `cards` did not finish in seven minutes side by side and was stopped half-way through a second try: not judged tonight.

## Noted, no action

- **2027-01-02, bug hunt.** Two whole automatic games at the fastest speed with the debug panel on (phone's window, seed 7, 19 fights; laptop's, seed 3, 27 fights): both reached year 90 and the end page, every fight was shown in 3D and none fell back to flat, no error in the panel's report but a film that could not be fetched. Its slow moments (up to 0.8 s) are this machine's, which draws without a graphics card.
- **2027-01-02, bug hunt.** The first fifteen years by real presses on a phone's window (seed 11, with the tips on): eight reveals, a moon given to a ring, two technologies, the building question, one fight with raiders on the 3D stage and its report, all pressed through without a fault. A place lying under a message at the left cannot be pressed until the message goes; that is as built.
- **2027-01-02, bug hunt.** One fight with a rival watched on the 3D stage on a phone's window (year 45, The Cael): opened, named who knocked out whom, ended, and the report after it counts Burn. With the debug panel open on a phone the panel covers the start page until it is closed; it is his testing tool and comes out before shipping.
- **2027-01-02, bug hunt.** Seen again from what Brian reported as mended: the report after a fight counts Burn (part `report` passes, and seen in the watched fight); building lines agree with what the planets do (part `paid`, once the check itself was put right). His newest game (third, 2027-01-02) names nothing broken on the page.

## Which parts of the check ran, night by night

- **2027-01-02, bug hunt** (on main as of 2:13, rules number 51; `paid` again after the rebase, rules number 54). Passed on laptop and phone: `capital`, `debug`, `fight3d-start`, `fight3d-one`, `report`, `words`, `light`, `paid` (after the mend), `neighbors` and `hits` (one device at a time). Failed only on the films that cannot be reached: `early`, `gate`, `journey`, `ending`, `found`, `zoom`. Not finished: `cards`. Not run yet, oldest first for the next night: `techs`, `pace`, `chased`, `earn`, `gone-heart`, `faster`, `probes`, `elements`, `elite`, `kelly`, `signs`, `kelly-rules`, `late`, `end`, `minds`, `fight`, `orders`, `reveals`, `sizes`, `large`, `notes`, `notes-large`, `loop`, `log`, `rings`, `chase`, `cross`, `gone`, `meet`, `held`, `strength`, `draw`, `live`, and of the 3D fight `two`, `three`, `four`, `hands`, `flat`, `who`, `says`, `real`. One part takes half a minute to three minutes for both devices here, so a night manages fifteen to twenty; `pace`, `draw` and `strength` measure time and must run alone.
