# Before shipping

What has to come out or be decided before a game leaves the lab. Any session that prepares a release reads this first. Everything to remove is marked `REMOVE BEFORE SHIPPING` in the code.

## Open galaxy 4
- [ ] **Take out the debug panel** (Brian, 2026-12-29: "make sure to note to remove this before shipping the game"). Delete `src/galaxy4/debug.js`; in `src/galaxy4/main.js` its import, the `makeDebug` line, `debug.tick(t, cost);` in `loop()` and `debug,` in `__galaxy`; in `vite.config.js` the `build` lines and `define`; in `scripts/galaxy4-check.mjs` the second half of `debugs()` (the gate of the Heart stays). `git grep "REMOVE BEFORE SHIPPING"` must then find nothing in `src/`.
