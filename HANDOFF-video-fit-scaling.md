# Moves for a whole cast: handoff

Page `video-fit-scaling.html` (static, in `public/`). Kickoff 87, in KellyNToast1 `prototypes/2027-01-02-video-fit-scaling/`. Continues `HANDOFF-swordswoman-video-fit.md`. **Brian's look scores, 2027-01-02: her moves on the Knight 4.7, three moves from one clip 4.6, her being hit and falling 4.4, the robot's new reactions 4.7** ("hit's are more like 4.6, fall is 3.9 because arm is disfigured on the ground"; the arms are repaired since: `flat` and the end of `play_her` in `struck.py`, the fall was 4.3 after that, and 4.5 now that its arms land with her and lie still: "Fall goes to 4.5, satisfied". A move with `lies` skips the easing back into the stance in `bake.py`). He picked A ("she never slows"), so nothing here may slow down at a blow.

Four parts on the page (`src/video-fit-scaling/data.js`, `PARTS`): her moves on the Knight, three moves from one clip, the robot's reactions new and old, she is hit. Page code `main.js`, loading and the Knight's body `figure.js`. **After any change there run `sh tools/video-fit-scaling/page.sh`.**

All tools in `tools/video-fit-scaling/`, run from the repository's root; working files go to `WORK` (default /tmp/vfs, the Knight's /tmp/vfk).
- **The Knight:** `knight.py` takes the figure from royal-squad-dynasty (read only). `WORK=/tmp/vfk python3 second.py` puts her finished moves onto him (what is particular to him: `ADJUST`), then `cloth.mjs` for the cape. Copy the three `k-*` files to `/tmp/k0/` before `robotmoves.py`, which reads them there.
- **His sword through himself:** `python3 tools/swordswoman-video-fit/through.py k-combo --who=knight --dir=public/video-fit-scaling` looks at his real body and cape (her moves of this page: the same without `--who`). Cure: `around.py` finds in seconds the smallest shift of hands and blade for a moment, its row goes into `ADJUST['round']` in `second.py`. Combo and cuts are clear since 2027-01-02. **Still open, not ordered:** `k-slash` through his head (0.86 to 0.88 and 1.02 to 1.21 s), `c-sweep` left arm and chest (0.37 to 0.46), `c-low` head and cloak (0.07 to 0.13).
- **Three moves from one clip:** `clip3.py blade`, then what only an eye can tell into `hero/video-fit-scaling/hand-<move>.json`, `clip3.py solve`, `clip3.py bake`, `cloth.mjs`, copy `c-*` to `/tmp/k0/`, `robotmoves.py thrust sweep low`. Needs the clip's frames as jpg in `/tmp/vfs/three/` (from `hero/video-fit-scaling/three.mp4`).
- **The robot's reactions:** `react.py` (springs, feet that stay where they stand, falls), `robotmoves.py` (one short function per attack: where it is thrown, when a foot steps). It finds by itself when and where the blade touches.
- **She is hit:** `struck.py` (light, heavy, fall, and the robot's swings), then `cloth.mjs`.
- Look at any stretch: `node tools/video-fit-scaling/film.mjs out.jpg part way move camera from to step [columns] [width height]` with a dev server on port 5190.
- Paid calls `gen.py` (own ledger `hero/video-fit-scaling/calls.jsonl`, stops at $8).

Check: `npm run check -- --only=video-fit-scaling` (add `--no-build --device=laptop|phone`; one device at a time, two at once time out).

Known and left: blades pass through bodies without resistance (A is Brian's choice); the Knight's cape is stiff in the fast turns; nobody gets up again, the page fades to a fresh robot. The two quick cuts here are A without the new underhand swing of kickoff 86 (`u-cuts`), which Brian finds better: put it in when these moves are next made. Not done: stance, walk, run.
