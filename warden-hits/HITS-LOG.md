# Two Hollow Wardens: log

Started 00:06 UTC, Dec 25, 2026. First version written blind: the only thing measured beforehand was where the attacker's blade goes. Checked that it loads, then copied to `warden-hits-first-try.html` before anyone looked at it.

## First run, before any fix
See `checks-first-run.txt`.

## What looks wrong on the first sheets (written before any fix)
1. **The kneel is broken** (frames 345 to 402). His arms fold up behind his helmet and the sword goes through his neck and chest. He should be leaning on the sword in front of him.
2. **The slam does not hit hard.** The blade has already reached the floor while he is still standing upright (frames 326 to 331). He then sinks for a quarter of a second, as if bowing.
3. **The second cut barely moves his body.** For 0.15 s nothing visible happens, then he glides back upright, hands still up by his face. It looks smaller than it should: no bend, no loss of balance.
4. **The first cut's flinch is late and small** (nothing to see before frame 93).
5. **Hands and forearms cover or touch his own helmet** in both raised guards (frames 87 and 208).
6. **The floor ghosts at the loop.** From the high camera the stones are doubled while the ground eases back (7.25 to 7.75 s).
7. **The back foot sinks into the floor** as he pivots onto his toes, and drifts.
8. **From the high camera both fighters are small**, and the reactions are hard to read.
9. Getting up is good from 6.7 s, but he starts it from the broken kneel.

## Fix rounds
Between rounds the measurements ran on every frame, and a set of close stills was looked at; every frame was drawn for the first try and at the end.

1. **Arms and sword.** The sword is now planted ahead of him and he leans on it; hands are held further from the helmet in both guards.
2. **Force and feet.** Blows start faster, the slam drops him in about a quarter of a second, the second cut throws his chest back before he folds forward. The foot now rolls on its toes or the back of its heel. Hands stay within reach of the sword.
3. **After the second cut** he no longer sinks onto a knee (it stole from the slam): the front foot is drawn back under him instead. His breastplate now stops his own hands when the sword swings back at him.
4. **Floor and high camera.** The slam's shockwave carries the floor's change outward, so no stones are doubled at the loop. The high camera is closer.
5. **The slam drops him sooner**, and the last forearm touch is gone. All measurements pass.

6. **What the first fresh reviewer found** (list below; it went over round five, which already passed every check):
   - One-frame white flash in both cameras: a single broken pixel on his sword was smeared over the picture by the glow. Such pixels are now caught.
   - His sword and trim no longer flare brighter than the blow.
   - The skirt plate no longer hangs in the air when his front leg swings back.
   - Each hit has a flash and more sparks where the blade meets the armour, the slam most of all. The body drops slightly sooner.
   - The knee throws its own sparks. The slam's ring and dust are fainter.
   - The first flinch is a little bigger.
   - Checked, no fault: the two swords never come within 5 cm of each other, and his sword never passes through the attacker.
