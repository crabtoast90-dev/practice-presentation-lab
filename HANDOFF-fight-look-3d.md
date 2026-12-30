# Handoff: fight look test, the 3D stage (`fight-look-3d.html`)

**Question (Brian, 2026-12-30):** does the same fight on a 3D stage look enough better than today's to be worth building into the open galaxy, and does it stay smooth on a phone? Not scored yet, and no frame rate read on a real phone yet. The other test is `fight-look.html` (it also shows today's fight).

## What is there
- One fight (`hero/galaxy4/fight-look/fight.json`, never changed), played by the game's own rules, read only, through `src/fight-look/bout.js`. It ends after 14.85 s of fight time, Brian wins with 25% left and three planets dark. The show takes about 33 s: the opening, 3 close looks at big blows, 9 planets going dark.
- **The planets circle, a lap is a shot** (Brian's word on the 2D test, 2026-12-30). The rules' own lap puts each planet on its ring (`places` and `spot` in `stage.js`). Lap 0 is the point of the ring that looks at the enemy: there it fires. The part of the lap already flown shines, and a bright notch marks the firing point.
- While the clock waits, planets glide on a little (`GLIDE`) and lose that lead again afterwards. Otherwise they stand where the rules say; the check measures it.
- What belongs to a blow travels with the planet it hit (`this.on` in `stage.js`), because planets move fast.
- `src/fight-look-3d/`: `data.js` every number and the budget, `stage.js` places, strikes, holds, camera, `draw.js` and `glsl.js` the drawing, `maps.js` the globes' pictures, `main.js` the page.
- `tools/fight-look-3d/`: `gen.py` paid calls (own ledger), `sky.py` words, `pack.py` globes and sky in the sizes of the three steps.

## The phone
Budget, set before drawing (`BUDGET`), against what the check counts:

| | low | mid | high |
|---|---|---|---|
| Things drawn (60) | 49 | 53 | 55 |
| Triangles (140,000) | 37,000 | 56,000 | 128,000 |
| Screen painted over, usual / busiest (6, 8, 11) | 3.0 / 6.0 | 3.5 / 7.7 | 3.5 / 8.6 |
| MB on the graphics card (90, 210, 620) | 39 | 175 | 211 |
| MB of pictures to fetch (2.6, 5.6, 11) | 1.8 | 4.6 | 4.6 |

- The page tries one busy picture before the fight and picks the step (`TRY`). A phone starts from mid. During the fight, slow pictures lower the step; if that does not help it goes back up; a step the trial took away is tried once more (`SLOW`, `pacing`).
- A new picture is never started while two are unfinished (`behind` in `draw.js`), so work cannot pile up.
- Not measured: anything on a real graphics card. The cloud draws without one (12 to 14 frames a second on low).

## Hooks
`?debug` (frames a second, step, what the trial measured), `?q=low|mid|high`, `?go`, `?test` with `window.__look3d.advance(ms)`. Pictures: `node scripts/fight-look-3d-look.mjs <folder> <address> phone|laptop low|mid|high 3.3,6.2,10.5`.

## If it is built into the game
- Only this one fight was tuned. One planet against nine, raiders, two of the same element, more than two strikes at once at triple speed: not seen.
- Every world needs its globe packed for the stage (`pack.py`, about 0.4 MB each for a phone): some 60 MB for all 142, fetched as they are met.
- Missing: speed buttons, pause, cards on a planet, trial fights, the way from the map to the stage and back.
- Every new trait that shows in a fight needs an effect here as well as on the map.

## Check
`npm run check -- --only=fight-look-3d` (add `--no-build --device=laptop|phone --part=low|mid|high|live` to run pieces side by side).
Run nothing heavy beside it: it times the thinking per picture, and a busy machine makes that fail.
