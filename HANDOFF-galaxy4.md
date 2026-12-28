# Handoff: the open galaxy, fourth version (galaxy-4.html)

Kelly scored the third version fun 4.7, look 4.7. This one builds his notes and Brian's, adds 30 worlds and lets the start move. Their words and every call: `DECISIONS.md`, "The open galaxy, fourth version". `galaxy-3.html` and `src/galaxy3/` are scored and stay as they are. Spent $19.12 of $20, then $6.17 for 22 clips he asked for; no more paid calls.

## Where things are
- As in version three (`HANDOFF-galaxy3.md`), in `src/galaxy4/`. New in `data.js`: `PROBES`, `CALLINGS`, `SIX`, `ONES`, `LOOT`. New worlds `hybrids-4.js` with traits in `worlds.js`.
- `map.js` turns the map, deals the five sides and puts worlds seen in earlier games last (`stale`; the page keeps the list in the browser as `galaxy4.seen`).
- `main.js`: `take(who)` holds a probe or the system, `watch` replays a reveal, `fitTitle` shrinks the lettering of a world with four traits on small screens, a watchdog ends a fight nobody saw end.
- The masters of clips, stills and globes are not in the repository. The web copies are.

## State (newest last)
- 2026-12-25: rules, page, worlds, clips, check, records.
- When waking planets in a test, use `__galaxy.fresh(system)`: setting `dark` to 0 alone leaves them at no health.
- The bug behind most of Brian's reports: the truce after a fight also stopped fights a player asked for, and a raider band that had left its camp was no place on the map. Both have a check (`--part=orders`).
- Names: a new world called Scoria clashed with a set of the same name, so it shows as Fumara.
- Tools that open the page must not run while files are edited (the page reloads); use a second port.
- 2026-12-25, after Brian's playtest notes: Pathfinders take no orders and are three (`PROBES.path.count`, `flyAlone()`); `wish` in `game.js` stops the years when the world the system waits at can be paid for; Break Away and `EASE` are gone.
- **The card at the end of a reveal** (`plate` in `reveal.js`, `#plate` in `style.css`, its lower part `after` and `fitPlate` in `main.js`): parts of it may only fade in, a part that moves counts as text that does not fit.
- **The gate of the Heart** (`gate`, `shutGate`, `gateLeft` in `game.js`, `TIME.gate`): `nodes[0].gate = { side, t, open }`; `barred` on a system that lost there. Rivals: `opens` and `gate` in `brain.js`.
- **Raiders on the way** (`beats`, `danger`, `through` in `game.js`): side 0 flies through raiders a trial fight beats; camps not met yet are judged by a stand-in of the same kind, kept for a year.
- **Reveals** (`reveal.js`): one timing for every rarity, `plan(w)`: first landing 9.6 s, each further one 7.2 s later, the answer 2.4 s after the last. How many clips: `SHOWN` and `ONCE` in `worlds.js`. Nothing may show the rarity before `told`; the check looks (`--part=reveals`).
- **Music:** `tools/galaxy4/music.py` writes all of `public/planets/sound/g4/` (parts a to d, endings e1 to e4 by number of landings). The picture follows the music's clock.
- A test that sets a rumour's `clue` by hand must use 3: 1 and 2 need the ring's place too.
- Clips live in the repository `planet-clips` (own site; address in `src/planets/clip-home.js`, copy new ones into its `clips/` and push that first). Common worlds: `plan(w).quick` in `reveal.js`.
- 2026-12-25, the polish round he approved (`PLAN.md`, P1 to P10):
  - **Percentages of technologies** come last and count on everything: `onAll`, `onRes`, `times` in `core.js`; per planet `x.M` (resources), `x.MC` (Strike), `x.MH` (Health). `sources()` has to add up to `read()`; the check compares them.
  - **The Relay lends Strength** (`RELAY` in `data.js`, the block after the planets in `read`). Lent Strength is taken from `own`, so nothing feeds itself.
  - **Clips:** `once.js` must stay the first import of `main.js`. Phones held upright take `tall/` from the planet-clips repository: after a new clip run `tools/galaxy4/clips-tall.sh` and look at the framing. `fetchAhead()` fetches in the last two years of a flight.
  - **The phone layout** is the last block of `style.css`. `--board` is the height of your board; the panels above are measured from it.
  - **Rivals think in one go, and that must stay cheap:** `R.thinking()` remembers for one thought what they fly round, `guardOf` hands out one stand-in for each kind of guard for about a year. What still pauses the page for 30 ms and more are trial fights (`trial`, `toughen`).
  - **Documents:** `node tools/galaxy4/content.mjs` writes `PLANETS-galaxy4.md`, `node tools/galaxy4/design.mjs` writes `DESIGN-galaxy4.md` (it takes in `BALANCE-galaxy4.md`, so run the balance first). `DESIGN-capital-callings.md` is written by hand; nothing of it is built, Brian has to pick.
- **The planet library** (`planet-library.html`, `src/library/main.js` and `style.css`; Brian, 2026-12-25): a reference page of every world for Brian and Kelly, at https://crabtoast90-dev.github.io/practice-presentation-lab/planet-library.html. It reads this version's `worlds.js`, `words.js` and `data.js` directly, so there is nothing to regenerate after a change to planets; run `npm run check -- --only=library` (it fails when a world has no card or no globe in `public/space/discs/`) and look at its pictures. A next version of the galaxy has to repoint the three imports at the top of `main.js`.
- **Rivals by Brian's rules (2026-12-26):**
  - `think` in `brain.js` sends Tough and Fierce to `ponder` in `wits.js`; Calm keeps `mull`. Rules are switches in `st.rules` (`ALL`: commons, swap, early, heart, late, awake), numbers in `WITS`. With all switches off `ponder` plays exactly like `mull`: test that after touching either.
  - `?rivals=old` plays the scored game's rivals with their bonuses (`FOES.*.was`, `G.old`). A game saved before this change goes on with them.
  - The Heart: `drawHeart`, `G.hearts` (who goes), three sets of chances `WITS.heart`, in use `WITS.hearts`.
  - Tests: `scripts/galaxy4-rivals.mjs --a=all --b=old --n=200` (40% means no difference), `scripts/galaxy4-foes.mjs --hand=1.4,2.5 --foes=fierce --rivals=old|new --boost=.2,.6`. Mend on one stretch of seeds, judge on another (`--from=`): first drafts looked up to 10 points better on the games they were made on. A batch of 40 games moves by 15 points.
  - Dropped rules and why: `RIVALS-answers.md`, part 5.
  - Bonuses now: Tough none, pays 100% (Brian: "Lower Tough"; a strong player wins 83% on Calm, 73% on Tough, 56% on Fierce, 480 games each); Fierce 7 to 22%, pays 95%, and it alone has the rule `late` (`wits(foes)`). Brian, 2026-12-26: "lets add the late rule and give them the 20% share of the old bonuses for now". Measured in `RIVALS-answers.md`, part 6; `galaxy4-rivals.mjs --xa=.2 --xb=1` gives each side its own share of the old bonuses.
  - Open: Brian picks one of the three sets of chances for the Heart; one game on Fierce for a fun score. Known and small: a rival on its way to the Heart starts out even with its planets dark; the old thinking (Calm) can wait for ever at a world somebody took.
  - Run the check in parts, two at a time (`--no-build --device= --part=`): all at once overloads a small machine and reports slow loads and cards off the screen that are not there.
- **Two sizes of map (2026-12-26):**
  - `SIZES` in `data.js`: `standard` only points at `MAP` and `DUST`; `large` brings its own. Read them through `R.sizeOf(G)`, never `MAP` directly. `G.size` is kept with a saved game; one without it is Standard. The page keeps the choice as `galaxy4.size`; `?size=large`.
  - Standard may not change: `node scripts/galaxy4-same.mjs --old=<an older checkout>` compares whole games, `--part=sizes` of the check holds three maps by their sum. If its map is ever changed on purpose, those sums have to be made anew. After a number is changed on purpose, give the older copy that number: `--set=PRICE.rare:84,PRICE.legendary:182`; "all the same" then means that nothing else changed.
  - Maps side by side: `scripts/galaxy4-maps.mjs --maps=standard,large,rich,fifth,third --n=200 --out=<folder>` (200 games of one map take about 6 minutes on four cores; `--repeat` counts worlds that come again). `scripts/galaxy4-foes.mjs --size=large`, `npm run galaxy4-sim -- --size=large` (writes only its part of the balance).
  - A place in a dust cloud has no `world`, only `hid`. On Large, worlds that can be spoken of lie in dust; since 2026-12-27 nobody speaks of them before the cloud clears.
  - The check's part `large` plays seed 4. The card at the end of a reveal could be too tall for the window (Gemina, Orpheon): since 2026-12-27 a last step, `brief` in `fitPlate`, keeps only the names of the completed sets; seeds 9 and 33 were not played again since. The tester now and then builds almost nothing (seeds 9 and 12): systems of the simulated games build as much on Large as on Standard.
  - A strong computer player wins about 8 points more often on Large than on Standard, on Tough and on Fierce (`DECISIONS.md`). With the bonuses of 2026-12-26: 79% on Tough, 65% on Fierce (73 and 56% on Standard). Since then Fierce on Large has its own numbers (`SIZES.large.foes`, 30% of the old bonuses): 58%. More money does not raise the rivals' Strength (`RIVALS-answers.md`, part 7): the next step is what they build. Nothing was changed for it.
  - Brian, 2026-12-26, one game on Large against Fierce: fun **4.8**; common worlds at the end: "0, I had 5 legendaries and demolished the enemies on Fierce". Open: did travelling feel long. Why it is this map: `DECISIONS.md`, "The Large map".
- **Kelly's notes, watched by Brian (2026-12-26, session 46):** the fourteen notes and what was made of each: `DECISIONS.md`, "Kelly's game on the fourth version".
  - The Heart: `heartSay()` in `main.js` gives [short for the board, long for the card], null once it is taken. A new reason goes there and nowhere else.
  - Marks on the map: `stats.marks` (ids, kept with the game), `markAll`, `looked`, `showAll(ids)`; drawn by `pointAt` in `view.js`. A log line with `{ ids }` shows all of them again. The event `dust` carries `ids` for the page; no rule reads them.
  - Fighting keywords: `POWERS` and `powersOf` in `words.js`, their explanations in `KEYS`, their icons beside the others. A new one needs all three and its colour class in `style.css`; `power()` puts them on the reveal. The numbers in the explanations were worked out from `strike` and `fight1` in `core.js`.
  - The film behind a common card: `loopOn` and `loopStep` in `reveal.js`, class `loop` on `#film`.
  - Check: `--part=notes` (Standard), `notes-large`, `loop`. A test at the Heart has to clear `G.raiders` as well: guards that were made stay there although the place is marked done.
  - Water music: "The tide" was picked and plays for every world of Water alone. `PICK` in `tools/galaxy4/music.py` says which piece `water` makes. The pieces for two elements with Water in them are as they were. The page for choosing and the other candidates are out; the tool can make them again (`deep`, `storm`).
  - A world becomes ready without a prompt in two more ways: with the stop "A probe finds a world" switched off there is only a short line at the edge and in the log; and prompts still waiting when the page is closed do not come back with the kept game (its light still says "Press to reveal").
  - The card after a reveal uses `heartSay()` too, and never offers to fly to where you already are. The Heart's card is wider on a laptop while you are there (`#pop.heart`), or its guards slide under the text.

## The log of a game, and the rings after dust (session of Dec 26, 2026, kickoff 27)

- **The log**: `src/galaxy4/log.js` writes it (it listens through `listen` at the end of `game.js`, which only wraps the player's calls), `log-keep.js` keeps it entry by entry in the browser's storage and hands it over, `version.js` holds the number of the rules (never by hand: `node scripts/galaxy4-version.mjs`, and the check fails if it was forgotten after a change of rules).
- **Proofs**: `node scripts/galaxy4-log.mjs --game=0|1|2` (same game with and without the log; first, middle and last moment play on to year 90), parts `log`, `rings` and `end` of the check, `galaxy4-same.mjs`.
- **Rings**: `rings` in `main.js` (five seconds after Show me), the small green mark `marks()` in `view.js`; pictures `node scripts/galaxy4-rings.mjs <folder>`.
- **The reader**: `node scripts/galaxy4-read.mjs <log.txt> <page.html>`.

## Dearer rare and legendary worlds (session of Dec 27, 2026, kickoff 28)

- **Prices:** `PRICE` in `data.js`, rare 84 (was 70), legendary and the Heart 182 (was 130). Rules number 2. Nothing else in the rules changed: `galaxy4-same.mjs` with `--set` says so (514 comparisons).
- **Measuring prices:** `scripts/galaxy4-prices.mjs --out=<folder>` plays the same maps with each set of prices and says of every difference whether it is larger than chance; it goes on where it stopped, `--table` only counts. Kinds: `five` equals, `fierce` and `even` with the strong player, `purse` (one system with half, one with a quarter of the Energy). About 2.7 s a game on four cores.
- **It can go faster:** in this session `read()` in `core.js` was replaced, in a scratch copy only, by one that leaves out the words of why a number is what it is. The same games to the last byte, about a third faster. Not in the game.
- **Results and what they mean:** `DECISIONS.md`, "Dearer rare and legendary worlds".
- **Rivals:** unchanged. A poor rival can still be drawn to the Heart, open its gate and then not be able to pay (seen only among systems made poor on purpose: 3 of 100 games on Standard end without the Heart).
- **Brian played it:** fun 4.8, "Legendary pricing felt reasonable". The game after that he came second: "Fierce on Large feels like it's in a good spot, I'm getting legitimately challenged now".
- **No clue about a world in dust** (his bug report, rules number 3): `clue` in `game.js` refuses a place with `dust`, beacons skip it, and a rumour that found nothing else to speak of waits in `G.owed` until a cloud clears. The check tries it in part `sizes`. To compare Large with an older copy, expect differences from here on; Standard is the same.
- The example page of a log was made with rules number 1 and still says so; made again now, it would leave out the comparison with a rival.

## Two systems in range always fight, and a chase that holds (session of Dec 28, 2026)

- **The rule** (Brian's word, both sizes, every level): `FIGHT.meet` in `data.js`. Two systems within `FIGHT.near` (7.5, the distance at which a chaser always got its fight) fight, whether or not either chases; not within the truce of the pair, not while one is all dark, and one fight at a time. The pairs are looked at in `tick`, before raiders.
- **A chase holds:** `FIGHT.hold`. Beating somebody else leaves it standing; losing any fight ends it (`lost`, why `beaten`). `FIGHT.gain`: the extra speed only within two places along the lanes (`places`, `close`). Somebody between two places counts as standing at the end of its lane nearer to the other one.
- **Switches:** the game as it was is `FIGHT.meet:0, FIGHT.hold:0, FIGHT.gain:99` and the old comets. `scripts/galaxy4-same.mjs --here=... --set=...` proves that nothing else changed (the call stands in its header).
- **Who is on the way:** block "Systems on the way" in `game.js`. `fears` (a rival judges with the same nerve as when it chooses whom to chase; the player's system fears only what it can see), `scare` (places and lanes to go round), `ahead` (who meets whom, where, when, if all keep their course), `trip` (what the card of a place says), `chaseTime` (played through on stand-ins: when a chase would end), `dodge` (the search in time for a way round), `mind` (turning in mid-flight: only for a meeting under two and a half years off, and not again for three years; without that two systems sent each other to and fro), `chances` (what the warnings show: both sides as they will be once lit again), `reach` (rivals begin only chases that should take seven years at most; they give up after nine).
- **The page:** warnings on the card of a place, a question for an order given straight on the map, and `danger()` when somebody in sight is about to come within range.
- **Measuring:** `node scripts/galaxy4-meet.mjs --out=<folder>`, three states of the same maps; it goes on where it stopped, `--table` only counts. About two hours for all 2,400 games on four cores.
- **Check:** parts `chase` and `meet`. The moment of Brian's game (entry 171 of its log in `hero/galaxy4/logs/`) is played in `chase`.
- Story lines of reveals stay in `worlds.js`, shown nowhere.
- 2026-12-28, **a world's card at a glance** (Brian: name, every trait and the one thing to do without scrolling, the Unique strongest, one order everywhere):
  - **Order:** `ORDER` and `listed(w)` in `words.js` (Unique, earns, fights: Brian chose the Unique first after seeing both). Never list `w.traits` itself: that is the order of the reveal, and the clips count by it.
  - **The card** (`#pop.world`, last block of `style.css`): `headOf` (picture = watch the reveal again), guards, `.must` (the traits, `traitRows`), `.acts` (the main button, the price line `costs`, then any warning about the way), `.low` (everything else). `nodeCard` for a world on the map, `planetCard` for yours, `rivalCard` for a rival's. Warnings about the way belong at the end of `acts`; the check adds one of two lines to every card to keep that room.
  - **Making room:** `fitCard` tries the steps in `FITS` in turn: taller or wider, smaller type, over your planets.
  - **Check** `--part=cards`: every world on the map and with you (and a part of them with a rival, behind raiders, beside your system) upright on a phone, in a window of 415 by 650 and at 1280 by 720. Pictures of any card: `node scripts/galaxy4-cards.mjs <folder> --size=phone --ids=nereid --as=map,mine,rival`.

## Thirty more worlds (session of Dec 28, 2026, kickoff 29)

- **What:** twelve rare, six legendary, twelve common worlds in both pools. The counts a map holds are unchanged. Traits in `worlds.js` under "Thirty more on 2026-12-28", one line a world, so a changed trait costs one line and no clip. The six new unique rules: numbers last in `ONES` (`data.js`), wording in `RULES` (`words.js`), effect in `read()` and `sources()` (`core.js`), what it would do for you today in `helps` (`main.js`). Each adds to the others in the same sum and multiplies nothing.
- **Globes:** `hybrids-5.js`, two older surfaces in new colours: `tone` gives each its colour, how much of it and how bright (`toned` in `tools/galaxy4/blend.py`).
- **Pictures and clips:** `tools/galaxy4/shots-5.py` (words) and `gen-5.py` (paid calls, only the two models Brian allowed, own ledger `hero/galaxy4/calls-worlds.jsonl`). The masters are not in the repository; the clips are in planet-clips.
- **Measuring:** `scripts/galaxy4-worlds.mjs` (whole games before and after, how often each world is taken, `--meet`), `scripts/galaxy4-peak.mjs` (the strongest six planets anybody could put together, seconds). Proof that nothing else changed on Standard: `scripts/galaxy4-same.mjs --old=<copy> --without=new`.
- **State:** all thirty in, 54 clips live on the clips' site, rules number 4. Results and calls: `DECISIONS.md`, "Thirty more worlds for the open galaxy". Waiting for Brian's pass over the thirty and a look score.
- **On the page:** `scripts/galaxy4-new.mjs <folder> laptop|phone <address> <worlds>` finds, reveals and takes each world given in a real game, with pictures.
- **To change one of the thirty:** edit its line in `worlds.js`, run `galaxy4-peak.mjs` and a few games of `galaxy4-worlds.mjs`, then the version stamp and the documents. If the pool itself changes (a world dropped), the three sums `GOLD` in the check's part `sizes` change too: work them out anew on purpose.
- **Names:** Meloria is `rosmere` and Dandelle is `soffia` in every file name.
- **Known, not fixed (it was there before):** the log keeps times rounded, so in about one moment in a hundred a planet that lights up again in that very instant reads as lit in one and dark in the other. Found with `scripts/galaxy4-log.mjs`, which now compares every moment and accepts only this.

## What each resource and each planet is worth (session of Dec 28, 2026, kickoff 32)

- **Where:** the last two sections of each map size in `BALANCE-galaxy4.md`, written by every whole balance run. `--quick` (40 games of each way of playing, 80 of the usual one, about 15 minutes a size on four cores) replaces only these two and leaves the other tables. Runs with `--foes=fierce` write `WORTH-galaxy4.md` instead. The check fails when a section is missing (`lacks`).
- **How:** `scripts/galaxy4-record.mjs` writes down a game while it is played, always looking at copies (a game with and without it is the same to the last byte: tried). `scripts/galaxy4-worth.mjs` makes the tables. The four resources are taken together with a conditional logit inside each game; margins come from drawing whole maps again, since the ways of playing share maps. Tried on made-up games where only Food and Prestige counted: it found both and gave Energy and Science nothing.
- **The pile:** `hero/galaxy4/planet-wins.json` holds counts, no games, one part for each size and difficulty. It starts again when the number of the rules or its sum changes. A run without `--from` goes on with the next maps, so run it again and the pile grows; a game is never counted twice. Nothing is added when a number was set (`--set`, `--hand`) or when the rules play differently from their number (run `galaxy4-version.mjs` first).
- **Long runs:** `--keep=<file>` takes every game as it ends; the same command goes on where it stopped, or only makes the tables again (add `--from=1`, or it goes on with new maps).
- **Played games:** `node scripts/galaxy4-worth.mjs` reads every log in `hero/galaxy4/logs/`; older rules go into tables of their own.
- **State:** the balance file is on rules number 5 with half the games of a `--quick` run (`--quick --n=20`), so its planets are thin; the next plain run adds to them. `WORTH-galaxy4.md` (against Fierce, 400 games a size) is on rules number 4, and its pile for Fierce starts again with the next Fierce run. The Food set switched off was measured on rules 3 in a scratch copy: `--set=TWO.fold:.1,SIX.fold:.14`.
- **How many games:** a resource table is steady from about 400 games; a single planet needs about 100 games in which someone took it for a margin of 8 points, about 400 for 4.
