# Handoff: two Hollow Wardens

Written because the working session's memory was compressed.

- **What it is:** a 7.8 s seamless 3D fight loop. The attacker is the Hollow Warden exactly as scored 4.1; the defender's reactions are new. No game, no sound.
- **Open it:** `warden-hits.html` (click to change camera, or add `?cam=high`). First try, untouched: `warden-hits-first-try.html`.
- **Change a time:** `src/clock.js`. **Change a pose:** `src/defender.js`. Then `node build.mjs`.
- **Check it:** `python3 check.py` (about 15 minutes, all pictures, writes the videos and sheets). `python3 dev/quick.py` gives the numbers alone in 30 seconds.
- **Stills:** `python3 dev/look.py out.png close 0,0,1920,1080 4 90,212,330`.
- **What happened:** `HITS-LOG.md`. Numbers: `checks-first-run.txt`, `checks-final-run.txt`.
- **Rule:** never edit `src/moves.js`, `src/weight.js` or the attacker. Changes in `src/rig.js` act on the defender only.
- **State:** finished and scored (Brian, Dec 24, 2026): high camera 4.6, close 3.9, first try 1.9 high and 2.7 close.
- **If anyone picks it up:** fix the wrists in the slam first, frames 339 to 350 (`node dev/hands.mjs 326 360` shows the turning). Next test: KellyNToast1 `prototypes/2026-12-24-warden-new-attacks/`.
