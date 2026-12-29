# Handoff: The Registry, the night as a card game (`registry-cards.html`)

Started 2026-12-29 06:22 UTC, three hours at most.

## The question (Brian)
Is a duel of reads fun enough to be the whole mission? His request and the shared sheet: KellyNToast1, `prototypes/2026-12-28-registry-cards/` and `2026-12-28-registry-one-night/`. The other two versions are other sessions.

## Limits in force
$5 on fal, ledger `hero/registry/calls.jsonl`, a line each in `COSTS.md`. The spies' pictures are used as they are. No AI while playing. Other pages untouched.

## What does what
- Cards, spies, preparations, encounters, the other side's temper: `src/registry/cards.js`. The written result of every pairing, with its line: `results.js` (`★` is worked out: a result that goes against the circle).
- Rules with no picture in them `engine.js`; how the other side chooses `brain.js` (it tries out the rest of the encounter and mixes its choice, so no order of cards solves it; habits on top); scripted players `players.js`.
- Page `main.js`, the moment a card gets `moment.js`, last page `report.js`, drawn marks `icons.js`, sounds made in code `audio.js`, look `registry.css`.
- Pictures `tools/registry/` (`prompts.py`, paid calls `gen.py`, web copies `pack.py`); full quality in `art-library/registry/`.

## Checks
- `npm run check -- --only=registry` (add `--no-build --device=laptop|phone`): four whole nights by real clicks, each spy once, won and lost, then one moment at real speed.
- `npm run registry-sim` writes `BALANCE-registry.md` (`--n=60` faster, `--shows=1|2`); a minute.
- Hooks: `?test` (no waiting), `?seed=N`, `?shows=2` (the winner shows two cards and plays one), `window.__registry`.

## Where it stands
Brian, 2026-12-28: fun 3.6. Nothing more is asked for here; the page stays live. If cards are picked up again: a deeper card system, and a showdown locked in as a whole sequence, then shown (`IDEAS.md`).

## Not checked here
How the sounds really sound; smoothness on a real phone; whether it is fun.
