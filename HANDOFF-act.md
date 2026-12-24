# Handoff: timed-press roguelike, act one (`act.html`)

Kickoff and rulings: KellyNToast1 `prototypes/2026-12-24-timed-press-roguelike/` (`KICKOFF.md`, `README.md`). Re-read both, and this page, after any memory compression. Work began 19:54 UTC, Dec 24, 2026; eight-hour limit. `party.html` and `src/party/` must not change.

## Status
- [x] Step 1: cues and the "Who?" step on the nine existing attacks (this page still plays the party fight and three-fight run underneath)
- [ ] Step 2: the changed fight
- [ ] Step 3: the run
- [ ] Step 4: numbers, fresh reviewer, one more pass, records

## Decided (all *my call* unless the kickoff says it)
- **Cues:** coiled wind-up drawing, body pulls back and squashes, lunges 120 ms before the press and connects on it (fire and knives are in the air and arrive on it); a rising sound per hero made on the spot, loudest on the press, plus a drawn-in whoosh; camera close and creeping in. Numbers `cue` in `src/act/data.js`.
- **Focus** 0 to 6 per hero, start 2: quick +1 a landed press, guard +1, perfect guard +2; heavy costs 3, special 2. Finisher marks only in the boss fight.
- **Fight:** good guard takes 35%, perfect takes nothing and counters; strings of 3 or 4; announced wind-ups; a heavy landed in full stuns an enemy that is winding up; act-again effects once a turn.
- **Aim for wins:** perfect 90%+, good (88%) 50 to 65%, two thirds 15 to 25%, half about 2%.
- **Map** 12 layers: fight, stop, fight, campfire or shop, companion, fight, stop, elite or fight, stop, fight, campfire, boss. Six fights on every path.
- **Money:** ordinary fight 30 to 45 gold; attack 60, Relic 75, heal 30.
- **Slots** quick, heavy, special, one free.
- Files: `src/act/{data,sim,run,players,main,view,audio}.js`, `act.css`, `scripts/act-check.mjs`, `scripts/act-sim.mjs`, `tools/act/`.
