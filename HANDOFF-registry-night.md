# Handoff: the Registry, the night as four games (`registry-night.html`)

Built 2026-12-29 (started 06:20 UTC). Kickoff and content: KellyNToast1, `prototypes/2026-12-28-registry-minigames/KICKOFF.md` and `prototypes/2026-12-28-registry-one-night/SHEET.md`.

## Question
Can minigames carry a mission when they are built around gifts and around what the last attempt (`spy.html`, fun 3.7) taught us? Brian answers it by playing.

## What is where
- **Numbers** `src/registry-night/data.js`. **What carries through the night** (gifts, exposure, notes for the last screen) `night.js`.
- **Rules, no picture in them** `reach.js`, `convince.js`, `yard.js`, `hollis.js`; `dice.js` makes the same seed give the same night.
- **Pictures and hands** `view-reach.js`, `view-convince.js`, `view-yard.js`, `view-hollis.js`; people from above `figure.js`; shared parts and the press ring `ui.js`; sound `audio.js`; layout `registry.css`.
- **Flow** `main.js`: who, prepare, lend, the four games, what you keep, who holds Ten Ahead, the last screen. **All words** `words.js`.
- **Art and sounds** `tools/registry-night/`; ledger `hero/registry-night/calls.jsonl` ($2.15); full-quality pictures `art-library/registry-night/`. Both maps were drawn over an exact diagram (`schema.py`): change the diagram and the picture no longer fits.

## Checks
- `npm run registry-night-sim -- --n=44` (about a minute): how often each game is won by a careful, an average and a poor player, what each gift and preparation is worth, which makes a game automatic. Writes `BALANCE-registry-night.md`. About 7 points of luck at that size.
- `npm run check -- --only=registry-night --no-build --part=sayo|mikage|akane|bench` after a build. Whole nights by real clicks: Sayo wins everything, Mikage loses everything, Akane wins three and loses to Hollis; `bench` opens each game alone. Two parts at once at most.
- `?hand` lets somebody play from single pictures: the clocks move only as far as `__registry.hand.at`.

## Known and open
- Press timing has never been felt by a person: there is no graphics card here. The window is `PRESS` in `data.js`, close to the one Brian gave 3.7 in `spy.html`.
- How long a night takes a person is an estimate.
- One terminal, one yard and one Reyes: a second night in the same place shows the same rooms, with other patrols and another order of Hollis's gifts.
- Not in it, by the kickoff: the card and squad versions, a week, a base, more nights, 3D.

## Scored
Brian, 2026-12-29: fun 3.8; reaching 2.6, convincing 3.8, the yard 2.4, Hollis 3.7. Hollis was too easy. His words are in KellyNToast1, `prototypes/2026-12-28-registry-minigames/README.md`.
