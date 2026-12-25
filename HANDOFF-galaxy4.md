# Handoff: the open galaxy, fourth version (galaxy-4.html)

Kelly scored the third version fun 4.7, look 4.7. This one builds his notes and Brian's, adds 30 worlds and lets the start move. Their words and every call: `DECISIONS.md`, "The open galaxy, fourth version". `galaxy-3.html` and `src/galaxy3/` are scored and stay as they are. Spent $19.12 of $20; no more paid calls.

## Where things are
- As in version three (`HANDOFF-galaxy3.md`), in `src/galaxy4/`. New in `data.js`: `PROBES`, `CALLINGS`, `SIX`, `ONES`, `LOOT`. New worlds `hybrids-4.js` with traits in `worlds.js`.
- `map.js` turns the map, deals the five sides and puts worlds seen in earlier games last (`stale`; the page keeps the list in the browser as `galaxy4.seen`).
- `main.js`: `take(who)` holds a probe or the system, `watch` replays a reveal, `fitTitle` shrinks the lettering of a world with four traits on small screens, a watchdog ends a fight nobody saw end.
- The masters of clips, stills and globes are not in the repository. The web copies are.

## State (newest last)
- 2026-12-25: rules, page, worlds, clips, check, records.
- When waking planets in a test, use `__galaxy.fresh(system)`: setting `dark` to 0 alone leaves them at no health.
- The bug behind most of Brian's reports: the truce after a fight also stopped fights a player asked for, and a raider band that had left its camp was no place on the map. Both have a check (`--part=orders`).
- Names: a new world called Scoria clashed with a set of the same name, so it shows as Fumara.
- Tools that open the page must not run while files are edited (the page reloads); use a second port.
- Thin: `public/` is close to the 1 GB the site may hold.
- Thin: about 1,400 Energy is left over at the end of computer-played games; the Bastion is hardly built; Light wins least (9% of its games) although it fights as well as the others.
