# Handoff: The Registry, the night as squad combat (`registry-squad.html`)

**Closed by Brian on 2026-12-29.** Fun 3.9, look of the fight 3.4, figures 2.4. The most promising of the three versions; nothing further is planned here. What he would change is in `IDEAS.md`.

Started 2026-12-29 06:20 UTC, about eight hours at most.

## The question (Brian)
Do superhuman spies, sneaking, ambushing and using lent gifts, make squad tactics special? His kickoff and the shared sheet: KellyNToast1, `prototypes/2026-12-28-registry-team/` and `2026-12-28-registry-one-night/`. The other two versions are other sessions.

## Limits in force
$15 on fal, ledger `hero/registry-squad/calls.jsonl`, a line each in `COSTS.md`; ask at $12. Laptop only. Royal Squad is only read, never changed. The card version (`src/registry/` and its kin) is somebody else's.

## What does what
- Numbers and words of the spies, gifts, preparations, enemies `src/registry-squad/data.js`; map, routes, starting places `map.js`; rules `rules.js` (no picture in them); scripted squads `bots.js`.
- Page and controls `main.js`, look `night.css`; picture and camera `view.js`, the place `scene.js`, light and lens `glsl.js` and `post.js`, bolts, rings, blood and blade trails `fx.js`, sound `audio.js`.
- People: loaded by `fetch.js`, dressed by `people.js`; skeleton, weight and moves in `figure/` (from the castle's fight; `clips.js` holds the moves).
- Tools `tools/registry-squad/`: paid calls `gen.py`; a figure from its picture `cut.py`, `glb.py`, `assemble.py`, `fit.py`, `joints.py`; `facing.py` proves which way a side view looks before it is paid for; `soften.py` takes the painted shine out of hair and cloth; `sound-build.py`.

## Checks
- `npm run check -- --only=registry-squad` (half a minute): real clicks from the preparation until Reyes joins, the rest of the night by the scripted squad, a second night.
- `npm run registry-squad-sim` writes `BALANCE-registry-squad.md` (half a minute; `-- --quick --n=40` only prints).
- `scripts/registry-squad-hand.mjs`: play it by mouse from pictures, as the fresh reviewer did. `registry-squad-page.mjs`: any moment on the real page. `registry-squad-lab.mjs` with `registry-squad-lab.html`: one move, close up (local only).
- Hooks: `?test`, `?seed=N`, `?go`, `?empty`, `?prep=yard,fog`, `?auto=sneak|loud`, `?q=low`, `?debug`; `window.__game`.

## Things learnt the hard way
- The 3D service wants the side view that looks to the RIGHT of the picture (her left side). The other one gives a face on the back of the head.
- It paints white shine into dark hair, which turns to chrome at night: `soften.py`.
- The door belongs to Reyes first (`kept` in `rules.js`): a spy standing in it once locked him in for good.
- Advancing the test clock with drawing on, many times over, stalls the pictures here: `advance(ms, false)`.

- A person's Health falls to nothing in one event and their fall is shown in the next: the picture must keep them in between (`sync` in `view.js`), or the dead simply vanish.
- In a close-up a car, van or stretch of wall in the way goes as a whole (`walls` in `view.js`); cutting through it leaves wreckage.

## Not checked here
Smoothness on a real laptop; how the sounds really sound; whether it is fun.
