# Handoff: timed-press party (`party.html`)
Re-read this and Brian's kickoff after any memory compression. Branch `claude/relaxed-carson-g7e9z0`. Session began 2026-12-24 07:28 UTC, 6 hours at most.

The question: is choosing an attack, then landing its timed presses, fun with a party and short fights, with no song setting the pace?

## Where things are
- `src/party/data.js` every number; `sim.js` rules; `players.js` automatic players; `main.js` flow and controls; `view.js` picture; `audio.js` sound; `party.css`.
- `npm run party-sim` (`-- --quick`) writes `BALANCE-party.md`. `npm run check -- --only=party` (`--device=laptop|phone`) plays fights and runs with real presses.
- Hooks: `?test` with `window.__game.advance(ms)`, `?seed=N`, `?guard=off`, `?go=single|run`, `?fight=2|3` (with go=run), `?auto=0.88` or `perfect|good|twothirds|beginner` (plays itself), `?debug`.
- Art: `tools/party/draw.py`, `pack-all.py` (needs scipy), `sound-gen.py`, `sound-build.py`. `stab-1.mp3` is a copy of `stab-2` (take 1 was near silent); a rebuild undoes that.

## Status
See the bottom of this file; keep it current.
- Done: page, fight, run, check passing on laptop and phone, first deploy.
- Next: fresh reviewer from recordings, one more pass, REPORT.md, Brian's scores, then KellyNToast1 records.
- Reviewer pass done, report in `REPORT-party.md`. Waiting for Brian's scores, then KellyNToast1 records, LOG.md, time log.
- Brian played the first version, gave no scores, asked for 4x damage. Done (`lethal` in data.js). He scores after playing this one.
- Scored: fight 4.3, run 4.4. Two asks not built: attacks that show their timing (animation, sound, camera), and a target step people notice (it works by click, tap or arrows; he did not find it). Shadowstep can be repeated without limit. Next session starts from Brian's design-room notes; summary in KellyNToast1 `prototypes/2026-12-23-timed-press-party/DESIGN-SUMMARY.md`.
