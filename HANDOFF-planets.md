# Handoff: the planet reveal (kickoff 13)
Re-read `prototypes/2026-12-23-planet-reveal/KICKOFF.md` and `DESIGN.md` in KellyNToast1 first. Started 23:55 UTC Dec 23; finish by 04:55 UTC Dec 24. Branch `claude/focused-ritchie-e9gipq`. Budget $30, hard stop in `tools/planets/gen.py`, ledger `hero/planets/calls.jsonl`.
- Page: `planets.html`, code in `src/planets/` (every number and word in `worlds.js`). Try it with `npx vite --port 4401`; pictures along one reveal `node scripts/planets-look.mjs <outdir> <WxH> <world>`; globes alone `scripts/planets-shots.mjs`.
- Stills: `tools/planets/stills.py`, finals in `hero/planets/stills/cut/`, all seven agreed by a fresh reviewer as the same world as their globe. Clips: `tools/planets/clips.py`, raw in `hero/planets/clips/` (not in git), web copies `public/planets/clips/`.
- Sound: raw takes are not in git; `tools/planets/sound-build.py` made `public/planets/sound/` and `src/planets/sounds.js`.
## Done
Everything in the kickoff up to the report: bake-off, 12 globes, 7 clips, star map, atlas, settling three, automatic check on laptop and phone, two fresh-reviewer rounds on the clips, one on the whole page with a pass on its notes. $10.96 of $30. Live.
Brian's first click froze Chrome (Dec 24): surfaces are now pictures, see `DECISIONS.md`. He then played all the way through.
## Next
Finished and scored (4.8). Report, recipe and Kelly's one-file copy are in KellyNToast1. Rebuild that copy with `tools/planets/single.mjs`. Not done: footage for common worlds, separate songs for the rare ones (see `IDEAS.md`).
Second map `planets-2.html` built from the spare clips on 2026-12-24, free. Brian: common worlds 4.6, one short video is enough.
