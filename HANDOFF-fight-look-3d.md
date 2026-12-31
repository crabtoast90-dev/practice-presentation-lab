# Handoff: fight look test, the 3D stage (`fight-look-3d.html`)

**Question (Brian, 2026-12-30):** does the same fight on a 3D stage look enough better than today's to be worth building into the open galaxy, and does it stay smooth on a phone? Not scored yet, and Brian's phone ran it at 60 frames a second (2026-12-30). The other test is `fight-look.html` (it also shows today's fight).

## Round two (2026-12-30, after "Start next round")
Brian's worries after round one: nausea from the camera, small legendary planets on inner rings, builds that should look their own, and "no load time going into combat". What answers them:
- **Calm camera** (`CAM`, `aim` in `stage.js`): one view that drifts slowly; never a shake, tilt or turn. It comes nearer twice, in a straight line: for the hardest blow (`plan` plays the fight unseen beforehand to find it) and for the last planet. The check fails if it comes nearer more often or turns faster than 9 degrees a second. Whole first fight: 13 camera moves before, 2 now and the closing view.
- **Rarity decides a planet's size, not its ring** (`SIZE`); large planets push the next ring out (`lay`). A legendary has a gold halo and a wider strike.
- **Builds** (`BUILD`, `builds`, `jump`, `shellBlow`): star, rings and sky take the build's colour at two, four and six. Six Fire: burning rings, Burn seen to jump from planet to planet. Six Ice: a shell of ice round the whole system, its plates standing for Armour. Water, Light and Shadow only have the colours so far.
- **Second fight** `hero/galaxy4/fight-look-3d/fight-ice.json`, MADE UP by `tools/fight-look-3d/ice.mjs`: six Ice with legendary Perenna innermost against six Fire; 14.0 s, won with about 31% left.
- **From the map and back** (`DIVE`, `fight-look-map.html`, `map.js`): the game's own page runs behind in a frame, walled off from kept games. The stage's camera starts where the two stars stand on the map and flies in while the map follows and fades. The map's pictures wait during the fight. The fight is made ready while you look at the map.

## What is there
- The first fight (`hero/galaxy4/fight-look/fight.json`, never changed), played by the game's own rules, read only, through `src/fight-look/bout.js` (takes another fight's file since round two). It ends after 14.85 s of fight time, Brian wins with 25% left and three planets dark. The show takes about 28 s.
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
| Triangles (140,000) | 37,000 | 56,000 | 130,000 |
| Screen painted over, usual / busiest (6, 8, 11) | 3.3 / 5.8 | 3.8 / 6.2 | 3.8 / 6.6 |
| MB on the graphics card, phone (90, 210, 620) | 39 | 175 | 211 |
| MB of pictures to fetch, phone (2.6, 5.6, 11) | 1.8 | 4.6 | 4.6 |

- The page tries one busy picture before the fight and picks the step (`TRY`). A phone starts from mid. During the fight, slow pictures lower the step; if that does not help it goes back up; a step the trial took away is tried once more (`SLOW`, `pacing`).
- A new picture is never started while two are unfinished (`behind` in `draw.js`), so work cannot pile up.
- Read by Brian: 165 frames a second on his laptop, 60 on his phone. Not measured: other phones. The cloud draws without one (12 to 14 frames a second on low).

## Hooks
`?debug` (frames a second, step, what the trial measured), `?q=low|mid|high`, `?fight=fire|ice`, `?nomap`, `?go`, `?test` with `window.__look3d.advance(ms)`. Pictures: `node scripts/fight-look-3d-look.mjs <folder> <address> phone|laptop low|mid|high 3.3,6.2,10.5`.

## It is built into the game (2026-12-30, "Build it into the game")
As a switch in `galaxy-4.html`, off by default: `HANDOFF-galaxy4.md`, "Fights on the 3D stage". The game uses this page's `stage.js`, `draw.js`, `glsl.js` and `maps.js`: **after changing one of them run both checks** (`--only=fight-look-3d` and `--only=galaxy4 --part=fight3d`). Hooks for the game in `stage.js`: `make`, `speed`, `pads`. The list below was written before; done since: any planets, raiders, one against six, speeds, pause, globes fetched early. Still open: cards on a planet, trial fights, full looks for Water, Light and Shadow, the two systems at the map's own angle.

## Written before it was built into the game
- Only this one fight was tuned. One planet against nine, raiders, two of the same element, more than two strikes at once at triple speed: not seen.
- Every world needs its globe packed for the stage (`pack.py`, about 0.4 MB each for a phone): some 60 MB for all 142, fetched as they are met.
- Missing: speed buttons, pause, cards on a planet, trial fights, full looks for Water, Light and Shadow.
- **No wait only holds if the enemy's globes are fetched early**, when a rival comes near: about 0.4 MB a globe on a phone. On the test page the fight stood ready about 8 s after opening in the cloud (most of it the trial, slow without a graphics card); the wait after the tap was 0 ms.
- The two systems lie at another angle on the map than on the stage; the flight hides it, a game with systems at any angle has to turn or mirror the stage.
- Every new trait that shows in a fight needs an effect here as well as on the map.

## Check
`npm run check -- --only=fight-look-3d` (add `--no-build --device=laptop|phone --part=low|mid|high|way|live`; also `low-fire`, `low-ice` and so on to run pieces side by side).
Run nothing heavy beside it: it times the thinking per picture, and a busy machine makes that fail.
