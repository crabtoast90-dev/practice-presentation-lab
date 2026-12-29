# Logs of games people played (Open galaxy, the 4X planet game)

Every log Brian or Kelly saves with **Save this game's log** goes in this folder, so any Claude can study real games. Brian and Kelly share it. The folder is public: a log holds a first name, the date, phone or laptop, and the game; nothing else personal belongs here.

## Adding a log (for Claude)
1. **Copy the file as it is.** A log is about 1 MB: never retype, shorten or paste it by hand.
2. If it came as a Word file or a Google Doc, turn it back into plain text first. Curly quotes and added line breaks inside the text break it.
3. Check that the whole file reads as JSON, that `head.game` is `open-galaxy-4` and that `log` is not empty. If not, ask the player to save it again.
4. Keep the game's own file name: `open-galaxy-4_KELLY_2026-12-29_Large_Fierce_2nd.txt` (player, date, map, rivals, place). If that name is already here with a different game in it, add `_b` before `.txt`. If the same game is already here, stop and say so.
5. Commit only that file and push it to `main`. The check and its screenshots are not needed for a log alone. Do not rewrite or delete other logs: scripts and checks read some of them by name.
6. If this repository cannot be written to, put the file in `game-logs/open-galaxy/` of crabtoast90-dev/KellyNToast1 instead, and say so.

## Reading them
- `TABLES.md`: what the played games say about resources, planets, technologies and callings. Made again by `node scripts/galaxy4-worth.mjs`.
- One game as a page: `node scripts/galaxy4-read.mjs <log.txt> <page.html>`.
- **Before studying the logs, look in `game-logs/open-galaxy/` of KellyNToast1** for any that landed there, and copy them here.
