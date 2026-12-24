# Handoff: the open galaxy (galaxy.html)

One star and up to six planets fly across a map of 90 places for 90 years, in real time with pause, against two rivals and roaming raiders. Kickoff, design and Brian's rulings: `prototypes/2026-12-24-open-galaxy-4x/` in KellyNToast1. No colonies, no new footage, $0.

## Where things are
- Numbers and words `src/galaxy/data.js`. What a planet's act does, in peace and in a fight, `core.js`. The map `map.js`, travel, capture, building, raiders, fights, clues, the Heart and the end `game.js`, the rivals `brain.js`. No picture in any of them.
- Worlds: what each is worth here `worlds.js` (36 of the ones we had, with new kinds and traits, and 16 hybrids from `hybrids.js`). A hybrid's surface is stitched from two finished globes by `tools/galaxy/blend.py`; `tools/galaxy/globes.sh` then makes its small pictures. Large round pictures of the legendary worlds `tools/galaxy/big.mjs`.
- Page `main.js`, picture of the map, systems, board cards and fights `view.js`, words and badges `words.js`, reveal `reveal.js` (a copy), `style.css`.
- Balance: `npm run galaxy-sim` writes `BALANCE-galaxy.md` (`-- --quick`, `--n=24 --kinds=std`, `--set=PRICE.start:40`). Builds against each other at equal cost: `node scripts/galaxy-duel.mjs`.
- Check: `npm run check -- --only=galaxy` (add `--no-build --device=laptop|phone --part=early|late|live` to run pieces side by side). It plays by real clicks.

## State (newest last)
- 2026-12-24: rules, sixteen hybrid worlds, page, two rivals, raiders, fights on the map, the Heart, tips, the legendary ceremony. Live.
- The Heart decided nearly every game at first, because it gave every planet every kind. It now makes every planet at home everywhere and every pair count.
- Supply piled up late, so a planet with three buildings can be enriched again and again.
- A first fresh player won 117 thousand to 9 thousand, was never attacked by a rival, and found it settled by year 30. After that: raiders and guards measured by trial fights against the system they will meet (`toughen` in `game.js`), cheaper prices for whoever trails (`EASE`), wild worlds that grow richer (`WILD`), growth moves over to a new planet, rivals pick on the leader, faster travel, the gains and losses of a drag in words.
- The Heart's own output was cut by a quarter: whoever took it won about 7 games in 10 while leading in only 4 of 10. That swing is partly wanted (the game should not be settled before it wakes), but watch it.
- A second fresh player won 143 thousand to 66 thousand and was beaten once by a rival, but called it decided by year 16. After that: rivals spend more and pay 30% less than the full price (said on their panel; the balance tests play without it, `fair`), hits grow harder the longer a fight lasts, forecasts are tried three ways and say why you would lose, a warning when a rival starts hunting you, your own pause holds, the game is kept on the device (`galaxy.game.1`) and can be continued. These last changes have not been played by a fresh player.
- Their reveal that would not close was this machine without a graphics card: drawing starved the clicks. The page now leaves room between slow frames.
- Thin: late Supply only buys 12% steps; strength is optional; one ring order is usually plainly best.
