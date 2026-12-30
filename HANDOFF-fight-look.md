# Handoff: fight look test, the 2D picture on a stage of its own (`fight-look.html`)

**Question (Brian, 2026-12-30):** does the same fight, on a stage of its own with the 2D picture we have, look enough better than today's to be worth building into the open galaxy? **Answer: no.** Today about 4.3, Staged about 4.5, but the standing formation loses the planets circling as their firing clock, which he likes most in today's fight. Next is 3D that keeps it: `fight-look-3d.html`.

## What is there
- Two versions of one fight (`hero/galaxy4/fight-look/fight.json`, never changed): Today and Staged. Both end after 14.85 s of fight time, Brian wins with 25% left and three planets dark.
- **Today** is the game's own page in a frame (`fight-look-today.html`, `src/fight-look/today.js`), walled off from the games kept on the device. The Prestige for winning is hidden: without the game around it the number would be wrong.
- **Staged** is new drawing on the game's rules, read only (`bout.js` uses `src/galaxy4/core.js`). `stage.js` holds places, effects, holds and camera; `gl.js` and `shaders.js` draw; every number is in `data.js`; `main.js` is the page.
- The backdrop is one painting for upright and one for wide screens (`public/fight-look/`, originals in `hero/galaxy4/fight-look/stage/`, words `tools/fight-look/backdrops.py`).
- The link to the 3D page appears by itself when `fight-look-3d.html` is in the repository (`__LOOK3D__` in `vite.config.js`).

## Hooks
`?debug` (frames a second, for both versions), `?v=today|staged`, `?q=0|1|2` (holds the quality), `?test` (clock by hand), `window.__look`.

## Smoothness
- Work of one picture, upright phone: the effects cover about 6 screens, 9 at the most. Thin circles are drawn as bands, which took a third off.
- When pictures take longer than 21 ms for 1.2 s, sharpness drops a step, then the glow goes (`QUALITY`, `SLOW` in `data.js`).
- Not measured: frames a second on a real graphics card. That is Brian's to read with `?debug`.

## If it is built into the game
- The backdrop's two colours are painted in (warm yours, cold theirs). The game needs it tinted by the two sides.
- Only this one fight was tuned: one planet against nine, or two of the same element, have not been seen.
- Speed buttons, pause, the cards and the trial fights of today's screen are not on the stage.
- The staged fight takes about 25 s because the clock waits when a planet goes dark; the game has many fights.

## Check
`npm run check -- --only=fight-look` (add `--no-build --device=laptop|phone` to run the two side by side).
