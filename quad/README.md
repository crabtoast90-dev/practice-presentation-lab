# Quad battle (look test)

The Pharos campus (copied from `pharos/` on branch `claude/upbeat-mayer-a6uoi2`, unchanged there) with the arena's 5-against-5 battle (from `arena.html`) staged on the apron below the Great Hall steps.

- **Build:** `npm ci`, then `node build.mjs` → `dist/quad-battle.html` (one self-contained file, hero pictures inlined from `public/battle` and `public/arena`).
- **Pictures:** `node qshots.mjs a:2 b:1.5:n fly1:fly0.5 --out=shots` (battle seconds, `:n` night, `flyX` = the opening camera move at X).
- **Page:** N or the Day/Night button switches the light; click or Space skips the gate fly-in. Hooks: `?test`, `?skip`, `?night=1`, `?seed=N`, `?debug` (FPS).

| File | What it holds |
|---|---|
| `src/heroes.js` | the flat heroes: lighting, contact and cast shadows, aura |
| `src/battle.js` | the arena battle logic and effects, in stage space |
| `src/main.js` | campus build, battle camera, gate fly-in, day/night |
| other `src/` files | the Pharos campus; `shade.js` gained a hit-light and fire flicker |
