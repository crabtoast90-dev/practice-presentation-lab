# Handoff: Lightfast, the grid fight's new look (`lightfast.html`)

Started 2026-12-25 00:58 UTC, five hours: be live and reporting by about 05:45 UTC.

## What Brian asked (2026-12-25 UTC, word for word)
"I want you to keep this combat structure but rethink the theming and visuals (including environment and character art). Pick the most visually striking version of it you think you can make in 5 hours and spend all your effort polishing the visuals. I want to prove that we can make a game like this look good in 3d, I'm actually fairly bullish after seeing the animations here, the character models didn't look that great, but the enemies I thought were not bad (especially the Diver), and animations seem doable when they are confined to turn based actions like this. Take 5 hours and come back with a visual execution of this gameplay that blows me away."

His notes on Tidewatch: black half screen on Wren's first Volleys and Maren's first attack (laptop only); "The splash animation for enemies spawning was legitimately good."; "When I hover over an enemy on the map, highlight them on the timeline at the top"; "The game mechanics and enemy actions really feel like a faithful recreation".
Scores: fun 4.1, feels like the real thing 4.7, figures 3.4, place 3.6.

## Limits still in force
Nothing paid except fal sound effects inside the grid study's $5 cap ($0.14 used; log every call in `COSTS.md`). No 3D models, pictures or sound from the internet; nothing from the studied game. `grid.html` stays the scored version (only the black-screen guard and the timeline highlight were added). Own branch, check passes, screenshots opened, rebase, merge.

## The design (my call)
**Lightfast.** The rose window of a cathedral lies flat above a sea of clouds at first light. Its panes are the tiles, and they light up. Heroes are saints out of the windows: stained glass in gold leading, lit from inside, faceless or masked, each with one jewel colour and one huge silhouette. Enemies are what held the glass: black iron, embers inside.
- Sunniva (great sword): amber and white, sun-ray halo, long glass cape. Brigid (shield and spear): emerald, antlers, a shield shaped like a lancet window. Isaure (pistols): violet, moth wings.
- Toller (was the Diver): a hulk with a cracked bell for a head and a bell for a hammer. Wick (was the Skim): a fallen chandelier walking on its iron arms, candles burning.
- Value plan: floor mid-dark and cool, heroes bright jewels, enemies black with ember light. Deaths shatter.
- Keep the spawn burst he liked: same rise and fountain, now splinters of glass and soot.
Rules, players and numbers are `src/grid/` unchanged; everything else is in `src/light/`.

Brian, mid-build: "lean into strong visual contrast to really have effects standout... I think a dark background for example would really let something like Glowing or neon VFX pop. This is not direction... I used the word 'Striking' I want to be left with the impression that this not only looks good but is also cool." So: night, not dawn. The floor is a black glass mirror whose panes stay dark until stepped on or struck; shock rings light the whole rose as they pass; one colossal lit rose window behind the board; candles, shards, lightning in the clouds below.
