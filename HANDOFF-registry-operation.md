# Handoff: The Registry, an operation in Seattle (`registry-operation.html`)

**Started 2026-12-29 11:48 UTC; ten hours at most, so everything is in by 21:45 UTC.** Kickoff and design: KellyNToast1 `prototypes/2026-12-29-registry-operation/` (`KICKOFF.md`, `SHEET.md`). Re-read both after a memory compression, then this page, then carry on. Compression is not a reason to stop.

## Where it stands
- 2026-12-29 12:21 UTC: **step 2 is live**: the city plain, all three meetings, all four nights, the last page. Every kind of night plays to its end by itself on the page (`scripts/registry-operation-nights.mjs`). Figures are still the old ones; Kaya is being remade.
- 12:45 UTC: moving and enemy turns done. The group order plans each spy's whole crossing against the patrols' exact timetable (`plan`, `timetable` in `rules.js`), and when there is no way further it stops at the furthest good point with no time lost. `node scripts/registry-operation-measure.mjs both 1,2`: terminal crossed until Reyes joins, in fog, 27 clicks and 51 s before, 1 click (middle of five) and 12 s now; an enemy turn with shots 3.1 s before, about 2 s now; nothing fired: 1 to 2.4 s a wait, longest under 5.
- How to look: `node scripts/registry-operation-page.mjs steps.txt outdir` runs lines of script on the page and takes a picture after each (`W`, `H`, `PORT` in the environment); `node scripts/registry-operation-nights.mjs outdir extract:reyes:sneak back:sayo:loud:4:full` plays whole nights.
- Check: `npm run check -- --only=registry-operation` (add `--no-build --part=city|night|whole`).

## The question (Brian)
With clean figures, a loop that leads into the mission, and a fight that is less work to play: is this something he would play again?

## Limits
- `registry-squad.html` and `src/registry-squad/`, `public/registry-squad/` stay exactly as scored. Royal Squad is only read. Kelly's folders in KellyNToast1 are only read; Mara and Tom are not used.
- Own branch `claude/determined-lovelace-y8dqcn`, merged to main when each step passes.
- **Money: about $12 planned, $20 a hard stop** (`tools/registry-operation/gen.py` refuses past it; ledger `hero/registry-operation/calls.jsonl`, a line each in `COSTS.md`).

## Money plan (written before the first paid call)
| What | Calls | Each | Sum |
|---|---|---|---|
| Kaya, body and head, detailed geometry and textures | 2 | $0.65 | $1.30 |
| Seven more figures, body and head, only if Kaya wins | 14 | $0.65 | $9.10 |
| Imani and Teddy: head pictures and heads (shared civilian body from what exists if possible) | 4 | $0.07, $0.65 | $1.45 |
| Portraits: Imani and Teddy for the meeting, the next ace | about 8 | $0.07 | $0.56 |
| Sounds | about 20 | $0.003 | $0.06 |
| **Planned** | | | **$12.47** |
| Held back for parts that come out wrong | | | up to $5 |

## Where each step stands
1. Figures: done, fourteen (Imani's own body last). 2. City, meetings, four nights, last page: done. 3. Moving, enemy turns, sneaking that pays: done. 4. Carrying, more opponents, close shots, sound: done. 5. First fresh player: done, answers in the report, fixes made. 6. Second fresh player, report: see the end of `LOG.md`.

**After the first fresh player:** `G.missed`, `G.missedHeard`, `G.wary` in `data.js`; the mark `missed` and the ace's answer to an ambush in `rules.js`; Health of the aces in `city.js`; how much trust a meeting needs in `RULE` in `meet.js`.

If time runs short, cut in this order: the third lead, burning a contact, the openings, more kinds of opponent.

## The design as it is being built (all *my calls* where the sheet is open)

**Files.** Entry `src/registry-operation/app.js` (city, meeting, nights, last page; light, no 3D) which loads the fight `main.js` only when a night starts: `fight(setup, onEnd)`. Pure rules, no picture: `city.js` (all numbers and words of the city), `op.js` (operation rules), `meet.js` (meeting rules), `rules.js`/`data.js`/`map.js` (the fight). Pictures: `city-view.js`, `meet-view.js`, `op.css`; `view.js`, `scene.js`, `people.js` for the fight. Scripted players `op-bots.js`, `bots.js`; quick check `scripts/registry-operation-sim.mjs`.

**Operation state** `O`: seed, day 1 to 10, nights 0 to 2, heat 0 to 10; spies (wound, free or held, which lead she looks like taking); gifts owned (counts; second copies allowed); leads `reyes`, `imani`, `teddy` (traced, read 0-2, trust, last day before Lantern takes them, state rumour/open/yes/no/held/home); place (walk 0-2, entry, cache, exit 0-2); ace (shadow 0-3, listened, thinned, generation, extra gifts); contacts (bond 0-3, favour, burned); training per gift; today's opening; a log of every job.

**Heat:** 0-2 nothing. 3-5 two more watchers. 6-8 Hollis close by (comes 25 after an alarm, not 60). 9-10 Hollis already waiting there, and Lantern's clocks run twice as fast. Falls only by lying low (2 a day) or some gifts.

**A day:** every free spy gets one job, all shown on one board with its heat and pay for the chosen spy; "End the day" plays them, the pay is shown on the board, clocks move, one opening for tomorrow. Calling a night takes the day.

**Four nights**
- Walk them out: yes + way out laid (exit 1+) + watch blind (thinned to nothing, drawn off that day, moved off shift by the steward at 3, or Borrowed Face standing in). A picture and a few lines made from what was done.
- Extraction: yes, watch still there. Reyes in the north-east office, Imani in the aid post (west office) with two guards at her door, Teddy out in the lanes.
- Take them back: held person (lead or spy) in the customs shed; guards there from the start; ace near.
- Hunt: shadow 3. The ace on the moored ferry's deck with a small guard; ends when she falls, or you leave.

**Way out on the night:** exit 0 the shed door must be forced (whoever gets there first spends 60 points); 1 it opens at once; 2 a closer door at the head of the pier. Clerk at 3: a boat on the north quay, a second way out. Take-back nights: Lantern sits on the shed door, so the road (0), the pier's south landing (1) or the pier head (2).
**Way in:** without one the squad starts at the west front. With one, choose west front, north quay, south road or the pier.
**The ace** never comes by herself: only the alarm, or heat, brings her. Next ace: Hollis's figure in other colours, keeps most of Hollis's gifts, one of her own (a far shot), plus the gift of anyone Lantern holds.
**What you cannot see:** enemies nobody of yours sees are not drawn. "Walk it" 1 draws the routes, 2 draws every watch post and its sight from the start.
**Group order** `['g', x, y]`: while unseen, everybody walks by the real rules turn after turn, only through tiles nobody watches, waits up to three rounds for a gap, then stops and says why. The escort follows. Played back together and fast.
**Enemy turns:** unseen people move at once and instantly, seen ones together; the camera goes only to a shot at yours, the alarm, an arrival, the ace. Space held: three times as fast.
**Fallen spies** lie for two of their turns; somebody beside her can lift her (25 points), steps cost her more, both go through the door. Otherwise captured, held in the shed.
**New gifts to press:** Mend, Bank Shot, Ten Ahead; from an ace Hush and Last Breath, or a second copy of Ear, Iron Skin, Quick.
**More opponents:** Caller (watcher in other colours, calls it in at once), Marksman (soldier, long reach, shows his line first), Shield (soldier, hard from the front).
**Measuring:** before = `registry-squad.html` played by its sneaking script on the test clock; after = the new page the same way. Clicks and seconds until the squad and Reyes are out of the terminal; seconds waited in an enemy turn with and without shots.
**The meeting:** five things that hold them back, four ways in. Truth needs Listen in, or True Ear on the spy sent. A bargain needs Read their life. Asylum is worth more with the way out laid. Seduction lands or not by who was sent (known beforehand from Read 2): landing wins at once, failing closes that way.
**After the second fresh player:** `SECOND` in `map.js` holds two people who stand only on the second night, whatever was thinned out. A group order never walks into sight (`why = 'closing'`), and asks for a second click when it would use nearly half of the "missed" mark. "Show the ways out" is `showWay` in `main.js`. No fresh player has seen these.
**Next session starts here:** Brian plays and scores; his words go to KellyNToast1 `prototypes/2026-12-29-registry-operation/`, where `REPORT.md` is.
