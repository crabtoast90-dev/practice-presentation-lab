# Swordswoman: handoff

Page `swordswoman.html`. Question: is Meng To's method (picture model, 3D model from the picture, video clip as the reference for the animation) better than a character built in code? Brief and prompt: `prototypes/2026-12-25-generated-3d-character/` in KellyNToast1.

- **Scored by Brian, 2026-12-26:** model 4.3, slash A (from the clip) 3.5, slash B (from words) 3.3, two cuts 2.7, first try 3.0. The body passes, the movement does not.
- Order of work, what the clips gave, rounds: `hero/swordswoman/LOG.md`. The brief for the slash from words: `BRIEF-W.md`. Checks, sheets, videos and reviewers' words, first try and final: `hero/swordswoman/checks/`.
- Body: from pictures to page in `tools/swordswoman/assemble.py`. Head, hands, sword and cape were generated apart from the body; the body is skinned to our own skeleton, the rest are fastened to it. The cloak is worked out beforehand (`bake-cloak.mjs`), so any moment can be drawn on its own.
- After ANY change to times, moves, pose or cloth: `node tools/swordswoman/bake-cloak.mjs`, then `python3 tools/swordswoman/check.py -name` (`--moves=`, `--numbers` for speed). Change key values with `edit.py`, look at numbers with `nums.mjs`, let `ease.mjs` free a wrist, stills with `shots.mjs`.
- A new move from a clip: `gen.py`, frames, `study/track.py`, `study/sword.py`, steps into `study/feet.json`, `study/fit.mjs`, `study/keys.mjs`, `clips.py` for the second tab.
- Page check: `npm run check -- --only=swordswoman`.

In taking a hit the sword leaves the clip on purpose after the blow lands (see the log).

Not done: her face never moves; the scarf is solid; the shoulder plate was left out (the generated one was unusable).
