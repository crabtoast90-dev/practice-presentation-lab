# Handoff: the movie studio, one movie (`movie.html`)

Started 2026-12-26 11:31 UTC, six hours: live and reported by 17:31 UTC.

## The one question (Brian)
After making one movie, does it feel like mine? Four ways are tested at once: cutting the trailer, the player's own words on screen, a logo and star designed once, and tone as a layer over the same clips. No tycoon game yet. His full request and direction: KellyNToast1, `prototypes/2026-12-26-studio-tycoon-one-movie/`.

## Limits in force
$35 on fal for this test ($21.64 used, 166 calls, ledger `hero/movie/calls.jsonl`, a line each in `COSTS.md`). No picture, clip or text made while playing. No real films, studios or actors. Every other page untouched.

## What does what
- Numbers, shots, stars, budgets, the two hand-made cuts per combination (`CUTS`): `src/movie/data.js`. Rules, timing and how the player's words go into the cut (`cutFor`): `rules.js` (no picture or sound). Every written line and how a review is put together: `words.js`.
- Steps of play: `main.js` (no clip may be on screen before the premiere; the check watches for it). Picture and the four tones: `film.js` (one shader over the clips), `cards.js`, `logo.js`, `poster.js`. Text that never leaves its box: `type.js`. Sound planned ahead so the music's hit lands on the chosen cut: `sound.js`.
- The first version, where the player cut the trailer, is in the history up to 2026-12-26 (Brian: fun 3.2, look 3.4, felt like mine 4.3).
- Clips: one clip can be used up to three times in a trailer, from different seconds. Lengths are whole beats of the tone's music, so cuts fall on the beat.
- Making art and sound: `tools/movie/` (`shots.py` holds all the prompts, `gen.py` the paid calls; never run two at once). Masters are not in the repository; the web copies in `public/movie/` are.

## Checks
- `npm run check -- --only=movie` (add `--no-build --device=laptop|phone`): one movie by real clicks and typing, trailer watched to its end with sound.
- `node scripts/movie-ten.mjs <folder>`: ten random movies with awkward text. `node scripts/movie-look.mjs <folder> steps|tones|sheet`: pictures. Both need `npx vite preview --port 4199`.

## Not checked here (no graphics card, no ears)
Smoothness, how the music and sounds really feel, real full screen on a phone.

## Still open
Brian's scores for the second version, where the game cuts the trailer. Put them in `RESULTS.md` here and in the prototype's folder and board row in KellyNToast1.
