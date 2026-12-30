# Before shipping

What has to come out or be decided before a game leaves the lab. Any session that prepares a release reads this first. Everything to remove is marked `REMOVE BEFORE SHIPPING` in the code.

## Open galaxy 4
- [ ] **Take out the debug panel** (Brian, 2026-12-29: "make sure to note to remove this before shipping the game"). Delete `src/galaxy4/debug.js`; in `src/galaxy4/main.js` its import, the `makeDebug` line, `debug.tick(t, cost);` in `loop()` and `debug,` in `__galaxy`; in `vite.config.js` the `build` lines and `define`; in `scripts/galaxy4-check.mjs` the second half of `debugs()` (the gate of the Heart stays). `git grep "REMOVE BEFORE SHIPPING"` must then find nothing in `src/`.
- [ ] **Move the game to a private repository when its store page goes up** (Brian, 2026-12-30: "once we do, we will need to move to a private repository. Let's make sure we note that and have that as a check."). Not before: until the game is announced nobody has a reason to look. This repository is public and every push puts the whole game on a public site: anybody can play it free and read its code and numbers. Brian is wary of the game being copied (2026-12-30). Know the price of going private first: the nightly 10,000 games and the Mac machines for an iPhone build are free only while the repository is public.
- [ ] **Google Play's closed test** *(same)*: a personal account made after November 2023 needs twelve testers opted in for fourteen days in a row before it may publish. Start it at least three weeks before the date.
