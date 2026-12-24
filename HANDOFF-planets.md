# Handoff: the planet reveal (kickoff 13)
Re-read `prototypes/2026-12-23-planet-reveal/KICKOFF.md` and `DESIGN.md` in KellyNToast1 first. Started 23:55 UTC Dec 23; finish by 04:55 UTC Dec 24. Branch `claude/focused-ritchie-e9gipq`. Budget $30, hard stop in `tools/planets/gen.py`, ledger `hero/planets/calls.jsonl`.
- Page: `planets.html`, code in `src/planets/` (every number and word in `worlds.js`). Try it with `npx vite --port 4401`; pictures along one reveal `node scripts/planets-look.mjs <outdir> <WxH> <world>`; globes alone `scripts/planets-shots.mjs`.
- Stills: `tools/planets/stills.py`, finals in `hero/planets/stills/cut/`, all seven agreed by a fresh reviewer as the same world as their globe. Clips: `tools/planets/clips.py`, raw in `hero/planets/clips/` (not in git), web copies `public/planets/clips/`.
- Sound: raw takes are not in git; `tools/planets/sound-build.py` made `public/planets/sound/` and `src/planets/sounds.js`.
## Done
Bake-off (live), 12 globes, stills, sounds and music, page runs start to finish with stand-in clips.
## Next
Animate the 7 stills, look at every clip, fresh reviewer on clips, `scripts/planets-check.mjs`, put `planets` back in `vite.config.js`, merge, check live, docs, report, ask for scores.
