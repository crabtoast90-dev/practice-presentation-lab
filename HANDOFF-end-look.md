# Handoff: end screen look test of the open galaxy (`end-look.html`)

Kickoff 57, 2026-12-31. A look test: today's end-of-game screen beside three new ones, on five real endings, laptop and upright phone. **The game is not touched**, nothing was bought. Waiting for look scores from Brian and Kelly.

## What is there
- `end-look.html` (outer page: switches, sound, Compare with bets and measures; `src/end-look/main.js`) holds `end-look-screen.html?v=today|system|worlds|race&e=won|last|close|kelly|hard` in a frame (`screen.js`).
- **Today** (`today.js`, `today.css`, `public/end-look/today/`): the game's own page and look, frozen.
- **1. Your system** (`system.js`): the stage of the 3D fight (frozen copy in `stage/`) behind a page that scrolls. The canvas lies in the page and is moved in the same frame as it is drawn, so a planet stays on its words. Laptop: planets fly from ring to row. Phone: no room to fly through the writing, so a planet leaves above and comes in beside its numbers.
- **2. Your worlds** (`worlds.js`): five chapters side by side, stills at once, the film when it has come (from the planet-clips site, narrow ones on a phone).
- **3. The race** (`race.js`): ninety years as light; on a phone downwards into the bars, both on one scale. The rest is folded.
- Facts: `facts.js` gives every fact a name; an element that shows one carries `data-f`. The check compares them with today's frozen screen. A fact said in other words carries `data-t`.
- Endings `cases.json`, made by `tools/end-look/cases.mjs` from the logs and `freeze.mjs` from the game's own page; portraits `portraits.mjs`; films and stills `films.mjs`. None of these has to run again unless an ending is added.
- Table on the page `measures.json`: `npx vite build`, `npx vite preview --port 4330`, `node scripts/end-look-check.mjs --write`.

## Known
- No log holds a close second place; "Closest finish" is a win by 3.2k. The hardest case is made up from a real fourth place.
- A log does not keep Prestige per planet; it is worked out from the log with the rules of its day, the same in all versions.
- Today's screen shows the *winner's* planets behind the standing, without names; the new ones show the player's. The winner's planets are therefore gone, with nothing else.
- On a phone today's screen hides the set counts, `home`, `front` and some rarities; the new ones show them.
- Real phones: pictures a second not measured. `?debug` shows them.

## If one is built into the game
Take the version's file, feed it from `result()` in `src/galaxy4/main.js` instead of `cases.json` (the shape is the one in `cases.json`), use the stage and globes the 3D fight already has. Versions 2 and 3 need a portrait for all 142 worlds (`portraits.mjs`, free, about 10 MB in all).
