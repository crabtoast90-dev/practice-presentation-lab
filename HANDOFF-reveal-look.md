# Handoff: reveal look test (`reveal-look.html`)

Kickoff 48, 2026-12-31. Four ways to reveal the same real planets on the open galaxy's map: today's sequence and three new ones. The game is not touched, nothing was paid. Kickoff and report: KellyNToast1 `prototypes/2026-12-30-open-galaxy-reveal-look-test/`.

## How it is built
- `src/reveal-look/data.js`: worlds, sequences with their bets, every moment in seconds, the unique rules in four phrases, the phone budget.
- `reveal.js`: a frozen copy of the game's reveal. Today's sequence and every common world run its old lines. A rare or legendary world in a new sequence leaves them at 7.2 s and goes on in `acts.js` (`element`, `descent`, `rule`).
- `film.js`: draws the films itself on one canvas (`#fx`), one pass over the screen: the five elements, the round opening, the cut and the rise, the name as a window.
- `main.js` and `page.css`: the page, the map, ten in a row. `today.css` (`tools/reveal-look/freeze.py`), `treat.css` (`treat.mjs`), `worlds.json` and the map pictures (`capture.mjs`) are frozen copies of the game, so later changes of the game do not reach this page.
- Sound made in code: `tools/reveal-look/sound.py` into `public/reveal-look/sound/`. Three parts a sequence and element: b from 7.2 s, r (rare) or l (legendary) from 12.0 s. The rule adds single sounds, tuned to the world's key by the page.
- Table on the page: `measures.json`, written by `node scripts/reveal-look-check.mjs --write`.

## The rule that must hold
Up to 7.2 s, the end of the first film and the moment a common world's card comes, nothing but the element may differ from a common world: same music piece (of the first element alone), same loading wait, same picture. The check plays a rare and five legendary worlds in each new sequence (three on the laptop, three on the phone) beside a common twin and compares picture, words, sounds and the film's place. A browser without a graphics card sometimes shows a film a frame late, so a difference in the picture alone is played again and counts if it comes back at the same moment, three times out of three.

## Hooks
`?seq=today|element|descent|rule`, `&world=phaedra|...|ten`, `?debug` (pictures a second), `?test` with `__reveal.advance(ms)`; pictures of any moments `node scripts/reveal-look-shots.mjs <out.jpg> laptop|phone <sequence> <world> 7.3,8,c0`; `npm run check -- --only=reveal-look` (add `--no-build --device=laptop|phone --part=twin|today|element|descent|rule|live`).

## Building one into the game
- The pick of the session: The element for every world, with the third film of a legendary from The rule. Theirs to decide.
- What moves over: `film.js`, `acts.js` with the lines of the chosen sequences, their sounds, and in the game's `reveal.js` the turn at 7.2 s, the opening music of the first element alone and the wait for the first film only. The last two mend the suspense rule and are worth doing whichever sequence wins.
- The rule needs a unique rule split into four phrases for each legendary world. Here five are written (`PHRASES`); the rest are the game's own words to be cut, which Brian or Kelly should read.
- 15.1 of the 18.0 MB of today's reveal music would no longer be used.
- Not known: pictures a second on a real phone, and how any of it sounds to a person. No session can hear.
