# Swordswoman moved by a video: handoff

Page `swordswoman-video-fit.html` (static, in `public/`). Kickoff 86, in KellyNToast1 `prototypes/2027-01-01-swordswoman-video-fit/`. Done: the four-hit combo. Waiting for credit on fal: the overhead slash (draft 2 chosen, its draft runs out on 2027-01-02 at 09:00 UTC, after that one new draft is needed), then the two quick cuts.

**One move, in order** (all in `tools/swordswoman-video-fit/`; words in `hero/swordswoman-video-fit/prompts.json`)
1. First frame: `scene.py` renders her and the robot (`first-combo.jpg`, `first-near.jpg` for the slash and the cuts).
2. `gen.py jobs.json`: paid calls, own ledger, stops at $32. Drafts at 480p, `sheet.py` to look at them, the best into 1080p.
3. `frames.py`, `robotmask.py`, then a pose reading for every second frame, hers and the robot's.
4. `blade.py` finds the sword in each frame. What it gets wrong, which foot stands when, the timing, hits and extra body drive go by hand into `hero/swordswoman-video-fit/hand-<move>.json`.
5. `fit.py`, `bake.py` (also the way back to rest and the early stops), `measure.py` (blade through body, sliding feet, jolts), `cloth.mjs`, `clip.py` (the clip in the page's timing), `page.sh` (packs `src/swordswoman-video-fit/` into `page.js`).
6. Add the move to `MOVES` in `src/swordswoman-video-fit/data.js`. For the slash and the cuts the baked file must say `cam: near`, and the robot stands at 1.80 in the clip but 2.05 on the page.

Film any moment: `film.mjs out move camera from to step width height` with a dev server on port 5190. Hooks: `?test`, `?debug` (pictures a second), `?cam=close`, `?stiff`, `window.__fit`. Check: `npm run check -- --only=swordswoman-video-fit` (add `--no-build --device=laptop|phone`).

After any change in `src/swordswoman-video-fit/` run `page.sh`, or the page does not change.
