# Polish log: Strike version H

## Handoff (kept current, last updated at the end of round 7, 2026-12-24 01:25 UTC)

**The rule for this file (Brian, 2026-12-23, replacing rule 9):** memory compression is not a reason to stop. Keep this handoff current and update it at the end of every round. After a compression, re-read this handoff, the ground rules in `prototypes/2026-12-23-strike-polish/KICKOFF.md` in KellyNToast1, and `RULES.md` there, then start the next round. Stop only when the worthwhile polish runs out (rule 8), the 8 hours are up (about 05:50 UTC on 2026-12-24), or something cannot be worked around. Do not wait for a score: Brian scores whatever is live at the end.

- **Done and live:** rounds 1 to 7, the whole backlog.
- **In progress:** nothing half-built.
- **Next:** nothing. Stopped under rule 8: what is left is a taste call, needs ears or a real phone, or needs new art. Brian on H, 2026-12-24: "Good work, didn't significant change my overall fun score though." His next idea, the drop streak, is version I (`DECISIONS.md`).
- **Brian, 2026-12-23:** "I want all the polish going to direction G, you don't need to polish or even keep the other gameplay directions". The picker shows G and H only; A to F still open by link (`?v=D`, or `?old` for all).

Version H is version G plus the changes below, each behind a switch in the page's **Polish** panel. G is frozen: `node scripts/strike-same.mjs` plays the same fights in the build Brian scored and in today's, and compares sound and picture. H with every switch off must match G too.

**How things are measured.** `scripts/strike-lab.mjs` plays whole fights on a made-up clock with real key events and records the page's own sound, plus the song, the presses and the other effects each on their own. `tools/strike-lab.py` reads the numbers. "Good player" lands 78% of combos. Nobody has heard any of this: every line says what was measured or seen, not how it feels.

## Status by round

- **Round 1** (21:00 to 21:20 UTC): test bench, G proven frozen, switches *Instant press*, *Hits on top*, *Clear grades*, *Clear square*. A blind reviewer kept H; its five defects were fixed. Live.
- **Round 2** (21:20 to 21:33 UTC): *Fresh repeats*, *Record skip*, *Start, win, loss*. $0.01 of sound effects. No reviewer for this one: it is all sound and none of us can hear, so it stands on measurements only. Live.
- **Round 3** (21:33 to 21:50 UTC): *Build on the beat*, *Hero in the light*, *She feels it*. A blind reviewer kept H. The phone check failed once (at the drop her new knock-back took her off the edge of an upright phone); fixed with a smaller knock-back there, made after the review. Live.
- **Round 4** (22:53 to 23:15 UTC): *Energy and build*, *First-fight tips*, *Result card* (`src/strike/hud.js`). A reviewer playing a first-timer, not told which was which, kept H: "explains better: X, by a lot". Its faults were fixed: the key's name covered her face, two tips misled, "100% perfect" after a miss. Live.
- **Round 5** (23:15 to 00:20 UTC): *Steady phone*, faster loading, H drawn with less work, picker cut to G and H. Real-time play of H is now in the check. No blind review: nothing here is meant to be seen. Live.
- **Round 6** (00:20 to 00:45 UTC): *Clean finish*, *Alive at rest*. A blind reviewer kept H "on every category"; three phone faults it named were fixed after the review (a grey bite in the light column, the enemy half off the screen, "Perfect!" at the edge). Live.
- **Round 7** (00:45 to 01:25 UTC): a last sweep. A fresh reader hunted for faults a player could hit and reproduced seven; all fixed in H, and two of them are now in the check. Nothing to see or hear in a normal fight: the recordings before and after give the same numbers. Live.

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
| Energy and build | A bigger energy meter, and once it is full a bar that fills over the last 16 beats and ends exactly at the drop. The words are "Build coming", then "Build". | Backlog D | Reviewer on G: "A small FULL... Slow to notice, and I wouldn't know what is coming"; time to the big moment: "No idea" | "Seen instantly"; read the bar as two thirds, then three quarters full | High |
| First-fight tips | One sentence at a time about what you are doing now, and the key's name under the square, swelling as it closes and gold on the beat. Gone after one fight or on Skip. Turning the switch on again brings them back. | Backlog D | Reviewer on G's first screen: "Click one of two buttons, as a guess" | "Clear"; when to press: "Unmistakable". One doubt: a grey "SPACE" while waiting "could bait an early press" | High for a new player, no effect after the first fight |
| Result card | Combos finished, presses perfect, drops landed, longest streak. The check plays a fight and compares all four numbers. | Backlog D | "I won with under half health. Nothing else." | Read back all four numbers | High |
| Steady phone | If a burst of effects makes frames late, later effects are drawn with fewer dots (down to about half), changed only when nothing is on screen. If a phone takes the sound away (a call), the fight waits and your next tap brings both back on the beat. | Measured, backlog E | Frames drawn in the 0.9 s after three drops, on a phone made 4 times slower without a graphics card: 34 and 35. Sound taken away: never came back, the fight ran on without the song | 57 to 74. Sound back 5 times of 5, last press still exactly on the beat | High for the sound; high on weak devices, no effect on others |
| Clean finish | The column of light has soft sides and a round foot. The enemy whitens less, the light keeps off her face a little, and the big number stands beside her (over her head on a phone). The win banner and result card sit low, so both faces are free. | Backlog F and three reviewers in a row | Blind reviewer: "stacked hard-edged rectangles with a flat, cut-off bottom", "banner over the hero's head" | "Keeps her face, arm and lunge readable throughout", "shows both faces" | High |
| Alive at rest | Between attacks both fighters lean up to 0.9 degrees over two bars, out of step, and breathe about twice as deep, on the beat. It stops during an attack and when the device asks for less motion. | Backlog F | "Mechanical, synchronised bob" | "Y, slightly"; feet stay planted. They are still single drawings, so hair and cape do not move on their own | Medium |
| (no switch) Lighter drawing | Glows and the field's darkening get a layer of their own, so they are not painted again every frame. | Measured: rounds 1 to 3 had made H draw three times as much as G, which also delayed taps by 10 to 20 ms on the test phone | Drawing per frame: G 2.3 ms in a combo, 8.1 in the build. H before the fix: 7.4 and 24 | 2.0 and 1.8 | High |
| (no switch) Faster loading | The battle track only A to C play (2.2 MB) is no longer fetched; the song shows how far it is when you press Fight early. | Backlog E: under 5 seconds | Slowed phone on 4G: 6.4 s until you can press Fight | 4.4 s. Then up to 3.8 s more for the song itself if you press at once | High |
| (no switch) Faults fixed | 1. **The fight could freeze for good** when the screen stalled for about 0.2 s as she walked back before "Now!" and you picked at once. 2. Fight did nothing more if the phone refused to start the sound; now it says "Press again for sound". 3. H's booked sounds (count-in, extra drums, victory phrase) played on over G or over the next fight. 4. G stayed 3 dB brighter after switching over from a dressed repeat in H. 5. One sound failing to load blocked the page; now it tries twice, then offers a retry. 6. A tap on "Skip tips" during a combo swallowed the press; the button is hidden then. 7. The loading number jumped to 100% early. Also: holding a key down no longer picks a combo or skips the result card. | Found by a fresh reader, each one reproduced | All seven happened | The same reproductions pass. **G still has number 1**, because G is frozen | High |

## Checked and left alone

- **Frames after a drop on a laptop, G against H, three runs each on a quiet machine:** 115, 105, 111 against 90, 110, 111. No real difference.

- **Press windows are fair.** Song beats sit within 0.5 ms of the grid in every section from the first bar to the last, and both combos use the same windows (75 ms either side, 35 for perfect). Nothing to fix.
- **H is 0.4 dB louder than G over a whole fight** (-14.3 against -14.7), a small head start for H in any comparison. It comes from *Fresh repeats*: with that switch off H is -14.9. The added hats and claps also take back 0.1 to 1.1 dB of the press's lead over the song; every one of those numbers is still better than G's.

## Tried and taken out

- A first set of repeat treatments that was too quiet: three of the five changed nothing by more than 1 dB. Replaced.
- A plate drawn over the target's own line, which greyed it. Replaced.
- An enemy knock-back at the drop 15% stronger than G's on every screen. On an upright phone it left the frame, so there it is smaller than G's.
- Giving every moving glow its own layer: frames after a drop got slower. Only the layers that paid for themselves stayed.

## Seen by the last reviewer and left

On a phone the enemy is still partly washed out at the drop. On a laptop the win banner hides the kneeling enemy's body. Damage numbers are tiny in the first moment of a hit (also in G). "Perfect!" for a drop comes half a second after the blow, so a still of the blow shows no word.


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
- Frame rate on a machine with a graphics card. This one has none, so frame numbers only compare G with H.
- Round 2 had no blind reviewer, and nobody but the builder looked at the phone knock-back fix.
