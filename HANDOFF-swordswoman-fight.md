# The swordswoman in a playable fight: handoff

Page `swordswoman-fight.html` (static, in `public/`). Kickoff 88, in KellyNToast1 `prototypes/2027-01-02-swordswoman-playable-fight/`. A looks test: does the score of the fitted moves (4.6 to 4.8) survive when the player decides when and where? No rules, no progression. $0. **Brian's scores: not yet given** (one for the high camera, one for the close one).

Code in `src/swordswoman-fight/`, packed into `public/swordswoman-fight/page.js`. **After any change: `sh tools/swordswoman-fight/page.sh`.** Every number is in `data.js`.
- `her.js`: what she does, the distance correction (`reachFor`, numbers `REACH`), a press remembered for `PRESS`, when a move may be left (`leave`), being hit, getting up.
- `body.js`: going from any move to any other. What is left of the old one fades as a spring; arms and legs are bent anew so that hands stay on the sword and feet where they stand.
- `walk.js`, `gait.js`: standing, walking, running, made in code on her own skeleton. A foot on the floor is nailed there.
- `up.js`: her getting up, made in code.
- `cloth.js`: the cloak, worked out while the page runs.
- `robot.js`, `reacts.js`: the robot on live springs; the reactions are those of `tools/video-fit-scaling/robotmoves.py`, one blow at a time.
- `main.js`: clock, buttons, who touches whom (the real blade against the real body), keeping the two apart (`gap`), and `clear`, which turns the robot's blade aside where it would run through her.
- Moves: `node tools/swordswoman-fight/pack.mjs` packs the finished moves of the two earlier pages into `moves.bin`; run it after one of those changes.

Tools in `tools/swordswoman-fight/` (a dev server on port 5190): `film.mjs <scene> <high|close> <out.mp4|out.jpg> <from> <to> [fps w h columns]`, scenes in `scenes.mjs`; `measure.mjs [scenes]` counts hits, slides and jumps without drawing, ten seconds for all; `selfcut.py <move>` finds a blade in its own owner; `past_body.py <move> <from> <to>` leads it round.

Hooks: `?test`, `?cam=close`, `?debug` (pictures a second), `window.__fight`. Check: `npm run check -- --only=swordswoman-fight` (add `--no-build --device=laptop|phone`).

Known and left: see the report. The Knight as a second enemy was not begun. `art-library/swordswoman/swordswoman-with-moves.glb` holds the moves as they were before the blade repairs of this session (early stops, fall, heavy hit, sweep, diagonal): run `export.mjs` before using it.
