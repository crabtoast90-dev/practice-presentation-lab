# Handoff: reveal look test (`reveal-look.html`)

Kickoff 48, 2026-12-31. Nine ways to reveal the same real planets on the open galaxy's map: today's sequence, three new ones, then the slow and the grand descent, drum roll, swell and hush, built after Brian ranked the three (The descent, The element, The rule; `DECISIONS.md`, "What Brian said, and the slow descent"). The game is not touched, nothing was paid. Kickoff and report: KellyNToast1 `prototypes/2026-12-30-open-galaxy-reveal-look-test/`.

## How it is built
- `src/reveal-look/data.js`: worlds, sequences with their bets, every moment in seconds, the unique rules in four phrases, the phone budget.
- `reveal.js`: a frozen copy of the game's reveal. Today's sequence and every common world run its old lines. A rare or legendary world in a new sequence leaves them at 7.2 s and goes on in `acts.js` (`element`, `descent`, `rule`) or in `calm.js` (the slow descent, id `calm`, and the grand descent, id `grand`: the same code, moments and strengths `TIMES.calm` and `TIMES.grand` in `data.js`; drum roll, swell and hush (`roll`, `swell`, `hush`) too: one timetable `SOFT`, how the picture behaves `breathe()`, how the name fades in the end of `page.css`, sound `soft()` in `sound.py`; the grand descent's light at a landing is `lift()` there and `uPow` in `film.js`, its place and strength for each film `bright()`; `lasting()` keeps a film going by melting it into its own beginning).
- `film.js`: draws the films itself on one canvas (`#fx`), one pass over the screen: the five elements, the round opening, the cut and the rise, the name as a window.
- `main.js` and `page.css`: the page, the map, ten in a row. `today.css` (`tools/reveal-look/freeze.py`), `treat.css` (`treat.mjs`), `worlds.json` and the map pictures (`capture.mjs`) are frozen copies of the game, so later changes of the game do not reach this page.
- Sound made in code: `tools/reveal-look/sound.py` into `public/reveal-look/sound/`. Three parts a sequence and element: b from 7.2 s, r (rare) or l (legendary) from `hit2` (12.0 s; the slow descent 22.8, the grand one 18.0). Whoever moves a moment of these two moves it in `calm()` or `grand()` there too. The climb and its short silence before a landing: `climb()`. The rule adds single sounds, tuned to the world's key by the page.
- Table on the page: `measures.json`, written by `node scripts/reveal-look-check.mjs --write`.

## The rule that must hold
Up to 7.2 s, the end of the first film and the moment a common world's card comes, nothing but the element may differ from a common world: same music piece (of the first element alone), same loading wait, same picture. The check plays a rare and five legendary worlds in each new sequence (three on the laptop, three on the phone) beside a common twin and compares picture, words, sounds and the film's place. A browser without a graphics card sometimes shows a film a frame late, so a difference in the picture alone is played again and counts if it comes back at the same moment, three times out of three.

## Hooks
`?seq=today|roll|swell|hush|grand|calm|element|descent|rule`, `&world=phaedra|...|ten`, `?debug` (pictures a second), `?test` with `__reveal.advance(ms)`; pictures of any moments `node scripts/reveal-look-shots.mjs <out.jpg> laptop|phone <sequence> <world> 7.3,8,c0`; `npm run check -- --only=reveal-look` (add `--no-build --device=laptop|phone --part=twin|twin-old|today|roll|swell|hush|grand|calm|element|descent|rule|live`).

## Building one into the game
- Brian's direction: a descent between the slow and the first one, with a climb and a real landing for rare and unique traits (the grand descent was the first try; its sound effects at the names were "too much", so nothing may strike there: drum roll, swell and hush are the tries after it, one of them is to be picked). The art carries the suspense; effects laid over it are what to leave out.
- For it `film.js` (only its last drawing, `CALM`), `calm.js` and its 15 sounds move over; the rest below holds for it too.
- What moves over: `film.js`, `acts.js` with the lines of the chosen sequences, their sounds, and in the game's `reveal.js` the turn at 7.2 s, the opening music of the first element alone and the wait for the first film only. The last two mend the suspense rule and are worth doing whichever sequence wins.
- The rule needs a unique rule split into four phrases for each legendary world. Here five are written (`PHRASES`); the rest are the game's own words to be cut, which Brian or Kelly should read.
- 15.1 of the 18.0 MB of today's reveal music would no longer be used.
- Not known: pictures a second on a real phone, and how any of it sounds to a person. No session can hear.
