# Handoff: the wandering system (system.html)

One star with planets round it is your empire, and you carry it across the map. Kickoff and rulings: `prototypes/2026-12-23-system-4x/README.md` in KellyNToast1. Four steps, a deploy after each: 1 map, system, probes, capture, building; 2 the rival and fights on the map; 3 reading a system at a glance and its fresh-viewer test; 4 seven new clips. Then a fresh reviewer plays, the report, Brian's scores, the archive in KellyNToast1.

## Where things are
- Numbers and words `src/system/data.js`, fights `fight.js`, map rules `rules.js`, the rival `rival.js` (no picture in any of them).
- Picture of systems, board cards and fights `view.js`, fight clock `play.js`, page `main.js`, reveal `reveal.js` (a copy of the space game's, plus the short version), words and badges `words.js`, `style.css`.
- Ten added worlds `more-worlds.js`; their pictures were made by `tools/system/globes.sh` (local, slow, free). Workbench `system-lab.html` (local only).
- Balance: `npm run system-sim` writes `BALANCE-system.md` (`-- --quick`, `--set=GAME.truce:4` tries a number). Lap starting points: `node scripts/system-tune.mjs`.
- Checks: `npm run check -- --only=system`; pictures `node scripts/system-look.mjs`.

## State
See the bottom of this file; the newest line is last.
- Rules, rival and balance done. Pictures of all worlds made.
- 2026-12-24: page live with map, rival, fights, building, the glance pass and nine new clips. Whole games by real clicks pass on laptop and phone. Paid work finished at $6.32 of $10.
- A fight where nothing is knocked out pays nothing (the attacker could farm 12 Supply every four turns otherwise).
- Still to come: a fresh player's report, Brian's scores, then REPORT.md, README, BOARD and the recipe in KellyNToast1, LOG row and time log.
