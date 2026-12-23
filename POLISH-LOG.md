# Polish log: Strike version H

## Handoff (2026-12-23, end of round 3)

The session stopped here because Claude's memory of it was being compressed (Brian's rule 9), not because the polish ran out.

- **Done:** rounds 1 to 3, backlog A, B and C, ten switches, all live. G is proven unchanged on the final code.
- **In progress, not on the page:** backlog D (first-fight tips, bigger energy meter with a road to the drop, result card). A first draft is saved as `tools/drafts/strike-first-time-player.patch`. It applies to the round 3 code but **does not run yet**: the page stops loading with "toDrop is not a function". Nobody has seen it working.
- **Next:** 1. Brian scores H. 2. Fix the draft, look at it on laptop and phone, blind review, then ship D. 3. E: play H itself in real time and count dropped frames at the drop. 4. F.

Version H is version G plus the changes below, each behind a switch in the page's **Polish** panel. G is frozen: `node scripts/strike-same.mjs` plays the same fights in the build Brian scored and in today's, and compares sound and picture. H with every switch off must match G too.

**How things are measured.** `scripts/strike-lab.mjs` plays whole fights on a made-up clock with real key events and records the page's own sound, plus the song, the presses and the other effects each on their own. `tools/strike-lab.py` reads the numbers. "Good player" lands 78% of combos. Nobody has heard any of this: every line says what was measured or seen, not how it feels.

## Status by round

- **Round 1** (21:00 to 21:20 UTC): test bench, G proven frozen, switches *Instant press*, *Hits on top*, *Clear grades*, *Clear square*. A blind reviewer kept H; its five defects were fixed. Live.
- **Round 2** (21:20 to 21:33 UTC): *Fresh repeats*, *Record skip*, *Start, win, loss*. $0.01 of sound effects. No reviewer for this one: it is all sound and none of us can hear, so it stands on measurements only. Live.
- **Round 3** (21:33 to 21:50 UTC): *Build on the beat*, *Hero in the light*, *She feels it*. A blind reviewer kept H. The phone check failed once (at the drop her new knock-back took her off the edge of an upright phone); fixed with a smaller knock-back there, made after the review. Live.

## Changes

| Switch | What changed | Why | Before (G) | After (H) | How sure it helps |
| --- | --- | --- | --- | --- | --- |
| Instant press | Your hit goes round the final limiter, which holds every sound back 6 ms. The song is asked for 6 ms earlier, so it also lines up exactly with the squares. | Measured | 6.0 ms added after the key | 0.0 ms added | High that it is faster. Low that 6 ms can be noticed |
| Hits on top | Her spells and the miss sounds are quieter. The song leans back for under a tenth of a second under each hit, never on the drop. | Measured: her spell landing was the loudest thing in the fight and made the limiter squash the song by 4 to 7 dB on her turns | Ordinary press 1.1 dB under the song, worst 5.6 under; other effects at -28.3 | 1.4 dB over the song, worst 4.0 under; other effects at -32.2 before the hats and claps of *Fresh repeats*, -26.9 with them | High |
| Clear grades | "Perfect!", "Good" or the miss word, always in one place under the square, each with its colour. The diamonds remember each grade. A perfect press adds one bright note the song is holding. Damage numbers no longer slide under the health bar. | Backlog A. In G, "good" had no word and looked nearly the same as "perfect" | Blind reviewer: "no word for good", words cover faces | Blind reviewer: "Y, clearly" (Y was H) | High for the eye, medium for the ear |
| Clear square | A dark plate behind the target, thicker lines | Backlog A | Contrast of the target line, worst moment: 1.9 to 1 (field), 2.1 to 1 (build) | 3.6 to 1, 4.3 to 1 | High |
| Fresh repeats | A repeated phrase comes back with off-beat hats, claps, double hats, or its low end held out for one bar. No notes are added and the song's course is the same as in G. | Recipe: "6 to 12 repeated phrases... where it could still sound loopy" | Good player: 10 repeats, all 10 exact copies | 10 repeats, 0 exact copies; each differs by 3 to 13 dB in the top or the low end | High that it differs, medium that it is liked |
| Record skip | A miss scratches the record (0.42 to 0.46 s) while the song dips and carries on underneath. After a lost drop it sounds once the song is back in its groove. | Kelly's idea, logged in the recipe | A swish and a flinch | A scratch, two takes in turn | Medium: it is a taste call |
| Start, win, loss | A four-beat count-in; on a win, a rising phrase in the notes the song is holding, on its beat, as the banner lands; on a loss the song winds down like a stopped record, then a low F minor chord. | Backlog B | Song starts cold; the win had no sound of its own; on a loss the song went thin and kept looping | See left | Medium |
| Build on the beat | One camera push on each beat, growing; the edge light and embers beat too; the field darkens sooner. | Measured: G's "kick on every beat" is really about five small kicks a beat | Camera push on the beat against off it: 1.4 to 1. Edge light flat. Darkness half way, three quarters, end: 0.30, 0.45, 0.60 | 8.1 to 1. Edge light 0.63 falling to 0.40 each beat. 0.37, 0.53, 0.68 | High that it is on the beat, medium that it is liked |
| Hero in the light | The flash of a finisher is held back from the hero. | Recipe: "the hero stays visible" | Share of the hero whited out at the drop: up to 37%; ordinary finisher up to 51% | 3%; up to 9%. Blind reviewer: "the blow has a source" | High that she is visible. The reviewer also saw a "smoky grey fade by her hands" |
| She feels it | The enemy is knocked back on the frame of the hit, further on ordinary hits, leaning a different way each time. After a drop the lost health bar stays white, then shatters one beat later. | Backlog C | She slides back over 90 ms; the bar just empties | Three quarters of the way back on the first frame; the bar breaks. Blind reviewer preferred both | Medium to high |

## Checked and left alone

- **Press windows are fair.** Song beats sit within 0.5 ms of the grid in every section from the first bar to the last, and both combos use the same windows (75 ms either side, 35 for perfect). Nothing to fix.
- **H is 0.4 dB louder than G over a whole fight** (-14.3 against -14.7), a small head start for H in any comparison. It comes from *Fresh repeats*: with that switch off H is -14.9. The added hats and claps also take back 0.1 to 1.1 dB of the press's lead over the song; every one of those numbers is still better than G's.

## Tried and taken out

- A first set of repeat treatments that was too quiet: three of the five changed nothing by more than 1 dB. Replaced.
- A plate drawn over the target's own line, which greyed it. Replaced.
- An enemy knock-back at the drop 15% stronger than G's on every screen. On an upright phone it left the frame, so there it is smaller than G's.

## Seen by the last reviewer and left

The enemy goes pale and see-through at a finisher, "MISSED" covers her feet, the light columns have hard edges and a flat bottom (also in G), and "152" partly covers her face (also in G).

## Before and after, whole fight, good player (78% of combos landed)

| Measure | G | H |
| --- | --- | --- |
| Key press to first sound, inside the page | 6.0 ms | 0.0 ms |
| Ordinary press over the song (weakest) | -1.1 dB (-5.6) | 1.4 dB (-4.0) |
| Big combo press over the song (weakest) | 0.6 (-3.8) | 3.0 (-2.4) |
| Ordinary finisher over the song (weakest) | -2.2 (-3.6) | 0.2 (-1.9) |
| Drop blow over the song (weakest) | 0.1 (-1.8) | 0.3 (-1.7) |
| Whole fight loudness | -14.7 | -14.3 |
| Song / presses / other effects | -15.1 / -25.4 / -28.3 | -14.9 / -25.4 / -26.9 |
| Highest peak (1 is the limit) | 0.95 | 0.98 |
| Peak before the limiter | 2.0 | 1.7 |
| Limiter squeeze, worst | -8.7 dB | -6.8 dB |
| Share of the fight squeezed over 1 dB | 2.5% | 2.4% |
| Squeeze just after a drop | -3.7 dB | -1.7 dB |
| Loudness step at the drop | 2.2 dB | 2.7 dB |
| Low-end step at the drop | 12.3 dB | 12.2 dB |
| Repeated phrases, and exact copies | 10, 10 | 10, 0 |
| Target line contrast, worst: field, build | 1.9, 2.1 | 3.6, 4.3 |
| Hero whited out, worst: drop, ordinary finisher | 37%, 51% | 3%, 9% |
| Camera push on the beat against off it | 1.4 | 8.1 |
| Field darkness: half way, three quarters, end of the build | 0.30, 0.45, 0.60 | 0.37, 0.53, 0.68 |
| Camera jump after the final press | about 0 ms | 8 ms (both inside one screen frame) |
| Enemy's furthest point at the drop, phone 390 wide | 379 | 378 |
| Fight length, result | 4.2 min, win | 4.2 min, win |

## Not checked

- How any of it sounds or feels. Any real phone, or a computer with a graphics card.
- H played in real time: the real-time check plays an older version on the same page. Dropped frames at H's drop are therefore unmeasured.
- Round 2 had no blind reviewer, and nobody but the builder looked at the phone knock-back fix.
