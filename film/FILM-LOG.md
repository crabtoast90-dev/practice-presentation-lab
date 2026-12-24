# Code-drawn film: log

Started 21:54 UTC, Dec 24, 2026. First version written blind (only checked that it loads), then copied to `film-first-try.html`.

## First run, before any fix
See `checks-first-run.txt`. All five passed. The encoder did not hang.

## What looks wrong on the first contact sheet (written before any fix)
1. Hairline gaps: faint vertical lines where the five pieces meet, in the finished card (2.50 s, and again while it is pressed, frames 230 to 234) and in the flat ball as it is cut (frame 64 on).
2. The split is a mess (1.25 s): the late slices hang off the sides of their neighbours as lumps, so it reads as melting, not as one ball cut in five.
3. The slam does not land as one hit: the impact marks fire at 2.24 s while three bars are still apart, the card's top edge is a staircase until 2.50 s, and the play button pops before the card has closed.
4. The click is cluttered: the cursor sits on the triangle, the marks draw over the triangle, and they hang in the air after the card has gone.
5. The crouch stops dead: 5.25 s and 5.50 s are the same picture. It reads as a pause, not as gathering strength.
6. Landing marks are still there when the outer bars grow through them (1.25 s).

## Fix rounds
All five checks passed in every round, so the numbers never pointed at a fix; the pictures did.

1. **Hairlines.** The five pieces were painted one by one; now they are painted as one shape. (Later found to be nearly but not fully cured, see below.)
2. **The split.** All five slices part at once, then rise one after another 40 ms apart. The landing marks are shorter so the bars do not grow through them (list items 2 and 6 together, same moment).
3. **The slam.** Bars leap to card height one after another, then all shut together; the marks, a small squeeze and the play button wait for the hit.
4. **The click.** Marks ring the button in paper and are gone before the card shuts; the cursor sits a little lower on the triangle.
5. **The crouch.** Sinks all the way to the push, no hold.
6. **Leftover staircase** on the card's top edge after the slam: the hit knocks the tops level.

Stopped at six rounds. Final numbers: `checks-final-run.txt`.

## Still wrong, found after the last round
The fresh reviewer saw faint hairlines at frames 151 to 156. Measured in the drawing itself: 8 to 10 levels out of 255 off the orange, where the joined pieces spring apart by a fraction of a pixel. The first try was off by up to 19 there and 37 during the click. Not fixed: the six rounds were used.
The landing marks also still touch the outer bars at frames 69 to 71.

## Reviewer's list, unedited

1. **The cursor waits, then the play button reacts before the click. (Dead time: clear fault. Early swell: taste.)** The cursor is effectively parked on the button by frame 210. The click does not land until 228-229. In between, only the play triangle swells slightly (212-225), and 226-227 are identical. The swell may be meant as a hover, but it has no press attached, so it reads as the button reacting on its own. The card scene as a whole, about 158 to 228, is the slackest part of the film: over a second with only a cursor travelling.

2. **The impact marks collide with the bars. (Clear fault.)** After the second landing, the upper tick on each side is overtaken by the outer bars as they spread. At 69 the ticks touch the outer pieces. At 70 they sit on top of the orange as small black scratches, and traces remain at 71. It is brief, but on a pause it looks like a mistake.

3. **The click is weakly drawn. (Mix of fault and taste.)**
   - The cursor barely changes when it presses; it only gets slightly smaller. The burst and the card squash do all the work.
   - The burst has eight rays, but the cursor hides the lower-right one at 229. By 231-232 it pokes out from the cursor like a stray line attached to it. (Clear fault, small.)
   - The burst is centred on the card, not on the cursor tip, so it reads as the button flashing rather than the click hitting. (Taste.)

4. **The cursor's paper-coloured outline causes trouble. (Clear fault, small.)**
   - It merges with the play triangle, which is the same colour, so from about 203 to 238 the triangle has a bite out of it and the cursor tip has no clean edge.
   - It cuts a gap in the black ground line as the cursor crosses it, around 182-188.
   - It notches the ball's edge as the ball forms and the cursor leaves, around 244-259.

5. **Faint seams come back in the finished card. (Clear fault, very faint.)** At 151-156, four hairline vertical lines appear where the five bars joined, then vanish. They are only a few brightness levels off the orange, so most people will not see them at normal speed. I measured them in the video but cannot say whether they come from the drawing or from video compression.

6. **The "slam" is soft. (Taste, but it matters.)** The bars widen and slide together over about 131-138, and the card then squeezes only slightly (139-142). The impact lines are bigger than the impact. It reads as a neat assembly, not a hit.

7. **The bars have no visible reason to become a card. (Story clarity, taste.)** The landing clearly causes the split, and the click clearly causes the collapse. Here the bars settle, hold nearly still at about 100-109, then dip in turn and rise into a card with nothing prompting it. It is the one change without a cause you can see.

8. **The amount of orange changes a lot. (Taste.)** The bars hold about 3.7 times the ball's area and the card about 11 times. The squash and stretch keep their volume well, so the ball inflating into a big card and shrinking back slightly weakens the "same shape" idea. The collapse is very fast: most of the area goes between 236 and 243.

9. **The end drags before the jump. (Taste.)** The ball has settled by about 288 and the crouch starts around 308. From 299 to 306 almost nothing moves. The crouch then takes about 23 frames, so the wind-up feels slow next to the snappy collapse.

10. **The cursor's exit competes with the ball. (Taste.)** From about 256 to 298 it drifts off to the right while the ball lands and settles. It is the only thing moving at 288-298, so the eye follows it out of frame instead of waiting for the jump.

11. **The outer pieces float at the split. (Small fault.)** At 65-68 the outer pieces hang several pixels above the ground line, because they are slices of an oval. They only settle onto it by about 70. The slices also have flat cut sides that round off quickly. It is hard to see at speed.

12. **The impact ticks start as blobs. (Small fault.)** On their first frames (26-27, 61, 263-265) the two ticks on each side overlap into a dark smudge before they separate.

13. **The framing is a bit empty. (Taste.)** The ball is small and everything sits on one centred line in a wide frame. In the ball scenes most of the picture is blank paper. At thumbnail size only the card has presence.

**What I checked and found fine:** the loop point is smooth, with no jump from 359 to 0. The orange never gets near the frame edge and never fades. The ball's squash, stretch and first bounce have believable weight. The ball meets the ground line cleanly. There is no text, gradient or glow.

**Would I put this on a store page as is?** No, but it is close: the idea reads, the loop is clean and the ball has real weight, but the ticks scratching over the bars, the muddled cursor and click, and the slack stretch around the card are what separate it from finished work.
