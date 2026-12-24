# Handoff: orbit combat toy (`orbit.html`)

Kickoff: `KellyNToast1/prototypes/2026-12-23-orbit-combat-toy/KICKOFF.md`. Re-read it with this page after any compression. Started 05:01 UTC on 2026-12-24, to finish by 09:00 UTC. Branch `claude/ecstatic-gates-6gpv64` in both repositories.

## State
- [x] Page, rules, three matchups, four versions, effects, sounds
- [x] Fresh-viewer round 1 (the valid one): A 11/24, B 6/24, C 7/24, D 17/24. B and C, which share a picture, were weakest
- [x] Extra pass on B's and C's notes (it reaches A and D too)
- [x] Fresh-viewer round 2, all four versions: A 18, B 18, C 20, D 17. By question (ahead at half, did most, why lost, what fires; 6 each): A 6 4 5 3, B 6 6 3 3, C 6 6 5 3, D 6 6 5 0
- [x] `npm run check -- --only=orbit` passes, screenshots opened on laptop and phone
- [x] Docs, commit, merge to main, live check
- [x] Report and Brian's scores: follow A 3.4, B 3.7, C 4.3, D 4.5; look 3.7; he picks C, faster
- [x] 2x and 4x speeds, page opens on C
- [x] KellyNToast1 README, BOARD and REPORT.md, LOG row, time log

## How viewers are tested
Each viewer is a separate process in an empty folder that can only read the recording's pictures. Helpers started inside the building session get the kickoff as background text, so a first round of 8 (32 of 32 right) was thrown away. Three AI viewers per recording, two recordings per version, four questions. Marks are the majority of three separate graders who did not know the version or the round. Differences of two or three points mean nothing at this size. The rubric was fixed before any answer. `node scripts/orbit-record.mjs <out> <version> <matchup> <order>` makes a recording (needs `npx vite --port 4401`).

## What the extra pass changed
Hits name the planet that made them ("Kiln -4"); the growing planet wears its next strength; brackets mark the planet on each side that will be hit next; the firing line is stronger, with a gate on each ring; a dead planet says "dark"; blocked hits say "shield stops 2"; "nothing to rebuild" instead of a misfire; names no longer sit on each other; C's titles name who did it; D's caption gives the result only once it lands; the end says who won.
