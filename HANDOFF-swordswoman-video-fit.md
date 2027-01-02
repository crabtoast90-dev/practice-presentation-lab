# Swordswoman moved by a video: handoff

Page `swordswoman-video-fit.html` (static, in `public/`). Kickoff 86, in KellyNToast1 `prototypes/2027-01-01-swordswoman-video-fit/`. Done: four-hit combo (Brian: 4.4), overhead slash, two quick cuts (both not yet scored). How long and how much one more move takes: `WORKFLOW-REPORT.md` in that folder.

**One move, in order** (all in `tools/swordswoman-video-fit/`; words in `hero/swordswoman-video-fit/prompts.json`)
1. First frame: `scene.py` renders her and the robot (`first-combo.jpg`, `first-near.jpg` for the slash and the cuts).
2. `gen.py jobs.json`: paid calls, own ledger, stops at $32. Drafts at 480p, `sheet.py` to look at them, the best into 1080p.
3. `frames.py`, `robotmask.py`, then a pose reading for every second frame, hers and the robot's.
4. `blade.py` finds the sword in each frame. What it gets wrong, which foot stands when, the timing, hits and extra body drive go by hand into `hero/swordswoman-video-fit/hand-<move>.json`.
   In that file also: `glide` (she slides in the clip though she stands), `travel` (longer steps than the clip's), `play.<move>.brake` (her swing runs on only a moment before she returns), `robot.lies` (from then on it lies flat). `tips.py` follows a blade to its true tip when it looks cut short at the blow.
5. `fit.py`, `bake.py` (also the way back to rest, the early stops, and wrists, elbows and knees kept within what a body can do), `measure.py` (blade through body, sliding feet, jolts), `cloth.mjs`, `clip.py` (the clip in the page's timing), `page.sh` (packs `src/swordswoman-video-fit/` into `page.js`).
6. Add the move to `MOVES` in `src/swordswoman-video-fit/data.js`. For the slash and the cuts the baked file must say `cam: near`, and the robot stands at 1.80 in the clip but 2.05 on the page.

Film any moment: `film.mjs out move camera from to step width height` with a dev server on port 5190. Hooks: `?test`, `?debug` (pictures a second), `?cam=close`, `?stiff`, `window.__fit`. Check: `npm run check -- --only=swordswoman-video-fit` (add `--no-build --device=laptop|phone`).

After any change in `src/swordswoman-video-fit/` run `page.sh`, or the page does not change.
