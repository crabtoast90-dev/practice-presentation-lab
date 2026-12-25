# Handoff: the open galaxy, third version (galaxy-3.html)

Brian scored the second version fun 4.8, look 4.6 and asked for two hours of polish, up to $30 of clips, four rivals and twice the map. His words and every call: `DECISIONS.md`, "The open galaxy, third version". `galaxy-2.html` and `src/galaxy2/` are scored and stay as they are. Spent $28.37; no more paid calls.

## Where things are
- As in version two (`HANDOFF-galaxy2.md`), in `src/galaxy3/`. New: `FOES` (strengths of the rivals) and `FIGHT.share` (what a fight costs) in `data.js`, `boost` and `stake` in `game.js`, keywords (`KEYS`) and `power`, `emblem` in `words.js`, `stamp` in `reveal.js`.
- Worlds and their traits `worlds.js`, blends `hybrids.js`; the clip of a trait is `<world>-<n>` in `public/planets/clips`.
- The masters of clips, stills and globes (826 MB) are not in the repository: a new container does not have them. The web copies are.

## State (newest last)
- 2026-12-25: rules, page, clips, check, records.
- Against a stand-in as strong as Brian, with rivals no stronger than a player the lead at year 60 is about 2 to 1. On Tough it is about 1.6 to 1, and whoever leads at year 60 wins about half the games.
- `key` in `main.js` is the keyword helper: a local variable of that name broke the planet card until the check found it.
- The software-drawn globe makes a reveal take minutes on the cloud machine; `__galaxy.peek` shows the lettering over a still in a second.
- Tooltips ignore words that slide under a resting mouse.
- Thin: `public/` is 686 MB of about 1 GB that the site may hold; the next batch of clips needs older ones made smaller first.
- Tuning tried and rejected (72 games): `HUB.energy` 5.5 with `POP.cost` third number 1.45. Energy falls from 32% to 28% of wins, but the leader at year 45 wins 35% instead of 21%, and more Energy is left over.
- A fresh reader's points still open: Strength and Strike are easily mixed up, the coloured set badges and the map signs are explained only by hovering or in Help.
- Thin: nothing to spend Energy on late (about 800 left over), the Bastion is hardly built, Shadow wins most.
- Only Vesper, Boreas and Cinder have clip sounds of their own (`OWN` in `reveal.js`); other clips keep the ambience of the world. The check now fails on a missing file locally too.
