# Handoff: the spy game, one week and one mission (`spy.html`)

Started 2026-12-27 04:27 UTC, eight hours at most.

## The two questions (Brian)
Does what you do in the week visibly change the night? Which of the four minigames are worth building on? His request and the design: KellyNToast1, `prototypes/2026-12-26-spy-one-week/` (`KICKOFF.md`, `DESIGN.md`).

## Limits in force
$12 on fal for this test, ledger `hero/spy/calls.jsonl`, a line each in `COSTS.md`. Mikage's seven pictures are used as they are, never redrawn. No 3D, no video, no AI service while playing. Every other page untouched. Not in it: other spies, training, gear, headquarters, a second contact or mission, saving between sittings.

## What does what
- Every number `src/spy/data.js`. Rules, with no picture in them: the week `week.js`, getting in `sneak.js`, the conversation `talk.js`, the window `window.js`, getting out `escape.js`. Scripted players `players.js`.
- Every written line `words.js`; `did()` is what the debrief says a lock changed, `without` what going without it meant.
- Screens `main.js`, one picture file per minigame `view-*.js`, shared pieces `ui.js` (`AT` holds where each face is, so a phone crops to it), look `spy.css`, sound `audio.js`.
- The window's mark sits on his chest on any screen: `CHEST` in `view-window.js`.
- Art and sound `tools/spy/`: words `prompts.py` and `sounds.py`, paid calls `gen.py`, web copies `pack.py`, sounds cut and levelled `sound-build.py` (it writes the loop lengths into `audio.js`), full-quality pictures `library.py` (`art-library/aurelia/`).

## Checks
- `npm run check -- --only=spy` (add `--no-build --device=laptop|phone --part=prepared|bare|bench`): the whole week by real clicks, once prepared and once not, to the last cable; then each minigame from the title screen.
- `npm run spy-sim` writes `BALANCE-spy.md` (`--quick`, `--set=ESCAPE.base:60`). About how long a sitting takes: `node scripts/spy-time.mjs <address>`.
- Hooks: `?test` (short day cards, no typing), `?seed=N`, `window.__spy`.

## Not checked here (no graphics card, no ears)
Smoothness, how the single press in the window feels, how the sounds and music really sound.

## Where it stands
Brian, 2026-12-27: fun 3.7, look 4.4. Set aside, the page stays live. Next he wants a game loop closer to Sigma Theory. His words on each part, and what to carry on: KellyNToast1, `prototypes/2026-12-26-spy-one-week/README.md`.
