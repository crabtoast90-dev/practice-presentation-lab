# Polish log: Strike version H

Version H is version G plus the changes below, each behind a switch in the page's **Polish** panel. G is frozen: `node scripts/strike-same.mjs` plays the same fights in the build Brian scored and in today's, and compares sound and picture. H with every switch off must match G too.

**How things are measured.** `scripts/strike-lab.mjs` plays whole fights on a made-up clock with real key events and records the page's own sound, plus the song, the presses and the other effects each on their own. `tools/strike-lab.py` reads the numbers. "Good player" lands 78% of combos. Nobody has heard any of this: every line says what was measured or seen, not how it feels.

## Status by round

- **Round 1** (21:00 to 21:20 UTC): test bench, G proven frozen, switches *Instant press*, *Hits on top*, *Clear grades*, *Clear square*. A blind reviewer kept H; its five defects were fixed. Live.
- **Round 2** (21:20 to 21:33 UTC): *Fresh repeats*, *Record skip*, *Start, win, loss*. $0.01 of sound effects. No reviewer for this one: it is all sound and none of us can hear, so it stands on measurements only. Live.

## Changes

| Switch | What changed | Why | Before (G) | After (H) | How sure it helps |
| --- | --- | --- | --- | --- | --- |
| Instant press | Your hit goes round the final limiter, which holds every sound back 6 ms. The song is asked for 6 ms earlier, so it also lines up exactly with the squares. | Measured | 6.0 ms added after the key | 0.0 ms added | High that it is faster. Low that 6 ms can be noticed |
| Hits on top | Her spells and the miss sounds are quieter. The song leans back for under a tenth of a second under each hit, never on the drop. | Measured: her spell landing was the loudest thing in the fight and made the limiter squash the song by 4 to 7 dB on her turns | Ordinary press 1.1 dB under the song, worst 5.6 under; other effects at -28.3 | 1.6 dB over the song, worst 3.1 under; other effects at -30.2 | High |
| Clear grades | "Perfect!", "Good" or the miss word, always in one place under the square, each with its colour. The diamonds remember each grade. A perfect press adds one bright note the song is holding. Damage numbers no longer slide under the health bar. | Backlog A. In G, "good" had no word and looked nearly the same as "perfect" | Blind reviewer: "no word for good", words cover faces | Blind reviewer: "Y, clearly" (Y was H) | High for the eye, medium for the ear |
| Clear square | A dark plate behind the target, thicker lines | Backlog A | Contrast of the target line, worst moment: 1.9 to 1 (field), 2.1 to 1 (build) | 3.6 to 1, 4.3 to 1 | High |
| Fresh repeats | A repeated phrase comes back with off-beat hats, claps, double hats, or its low end held out for one bar. No notes are added and the song's course is the same as in G. | Recipe: "6 to 12 repeated phrases... where it could still sound loopy" | Good player: 10 repeats, all 10 exact copies | 10 repeats, 0 exact copies; each differs by 3 to 13 dB in the top or the low end | High that it differs, medium that it is liked |
| Record skip | A miss scratches the record (0.42 to 0.46 s) while the song dips and carries on underneath. After a lost drop it sounds once the song is back in its groove. | Kelly's idea, logged in the recipe | A swish and a flinch | A scratch, two takes in turn | Medium: it is a taste call |
| Start, win, loss | A four-beat count-in; on a win, a rising phrase in the notes the song is holding, on its beat, as the banner lands; on a loss the song winds down like a stopped record, then a low F minor chord. | Backlog B | Song starts cold; the win had no sound of its own; on a loss the song went thin and kept looping | See left | Medium |

## Checked and left alone

- **Press windows are fair.** Song beats sit within 0.5 ms of the grid in every section from the first bar to the last, and both combos use the same windows (75 ms either side, 35 for perfect). Nothing to fix.
- **Loudness at the end of the chain** is unchanged (-14.7 in G, -14.8 in H), so neither version wins by being louder.

## Tried and taken out

- A first set of repeat treatments that was too quiet: three of the five changed nothing by more than 1 dB. Replaced.
- A plate drawn over the target's own line, which greyed it. Replaced.
