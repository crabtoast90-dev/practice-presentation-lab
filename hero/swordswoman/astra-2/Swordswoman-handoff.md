# Swordswoman animation handoff for Claude

Brian's verdict after the last adjustment to the rising cut was “That is pretty good! It looks fairly natural”. Treat this version as the baseline for future work. Brian hasn't assigned final numerical scores or signed off on a shipping build.

**The most useful finding was that the second cut needed its own preparation.** The first cut left her weight forward, her hands extended and the sword pointing down. Reversing the sword from there looked like a sideways wave. Drawing the hilt back to the hip, turning the edge and taking weight on the back knee made the upward stroke believable. Only then did adding speed give Brian the extra effort he wanted.

## Where to find it

- [Final branch on GitHub](https://github.com/crabtoast90-dev/practice-presentation-lab/tree/astra/swordswoman-2) · astra/swordswoman-2 · unmerged
- [Exact reviewed revision](https://github.com/crabtoast90-dev/practice-presentation-lab/tree/1c4f113/public/swordswoman-astra-2) · 1c4f113
- Serve the repository's public folder and open swordswoman-astra-2.html. The original swordswoman-astra.html remains available for comparison. A checkout of main alone may omit the new page.
- Start with score.js for poses, timing, feet and transitions. Read rig.js for hand placement, arm and leg bending, and cloth movement. The reference videos are clip-slash.mp4 and clip-combo.mp4 in hero/swordswoman.

## What Brian wanted preserved

Brian scored the first Astra overhead 3.9/5 and the combo 3.4/5. His threshold for Steam is 4. He wanted the same character, resting stance, first cut shape, cameras, controls and body switch. The work focused on how the character generates and absorbs force. All frame numbers below use the authored 24-frame-per-second timeline, independent of display refresh rate.

## Overhead slash

Brian wanted a slow wind-up followed by immediate acceleration. The first revision added drive and a deeper landing. He spotted two problems in motion. The stroke hitched just after starting, and the follow-through looked exaggerated.

The retained version starts the hips forward while the sword is still finishing its wind-up around frames 30–31. The blade catches up through frames 35–38. The front leg takes the load and the torso folds into one low point near frame 41.5. She stays there briefly before recovering. The arms can bend as the hilt comes in, with the shoulders reaching as needed.

The important correction was to smooth the change in speed across frames 28–45 and soften the landing. A succession of individually smooth transitions still produced a visible hesitation. If revisiting this move, watch the very start at normal speed and check for a second dip after the sword stops.

## Two quick cuts

**First cut, frames 12–23.** Keep the existing descending line. The hips turn ahead of the shoulders, the blade passes through quickly around frames 15–17, and the knees and chest follow it down through frame 20. The landing is shorter than the overhead because she needs to redirect the sword.

**Reset, frames 23–40.** Recover the hilt toward the hip. The hand by the guard sets the edge first, then the hand by the pommel turns into position. Both stay on the handle. Open the receiving foot and plant it before the push. Let the back knee take the weight. By frame 40 the hips have begun turning while the hands are still low. This separation gives the eye time to see where the next stroke will come from.

**Rising diagonal, frames 40–51.** Push up from the rear leg, turn the hips, bring the shoulders through and let the blade accelerate last. At frame 43 the body is already rising while the blade still points down. It passes through level between frames 44 and 45 and finishes high around frame 48. The shoulders continue a little farther as the sword settles.

Brian liked the improved preparation and then asked for a little more effort. The final pass lowered the starting hips by about 2 cm, increased rear heel lift and carried the shoulders farther through the finish. Estimated peak tip speed increased about 24% over the immediately preceding revision. The grip reset, first cut, overhead and total combo duration stayed the same. That percentage describes this particular edit. It isn't a target for other attacks.

## How the rig supports the performance

The animation sets the pelvis, chest, gaze, grip and blade direction. Both hands use the same sword handle as their reference, and the rig works back from the wrists to place the elbows. The legs bend between the moving hips and the feet, which have separate planted and pivoting phases. The cloak follows earlier body positions with increasing delay toward the hem.

## How to review a future change

1. Watch the combo at full speed from the high game camera. Can you name both cuts and see the change of direction between them?
2. Switch to the close camera at quarter speed. Watch the back knee, heel and hips first, then replay watching only the hands and edge. Check that the grip is ready before the blade accelerates.
3. Watch the overhead at full speed. Look for uninterrupted acceleration and one controlled landing. Stills can hide a hitch.
4. Compare against the reviewed revision before accepting a change. Brian's visual judgment matters more than a speed measurement or a successful contact check.

The accompanying close and high-camera sheets compare the **last adjustment only**. The left two columns show 04f4d63 and the right two show 1c4f113. Within each half, read left to right down the rows. The matching frames are 40, 42, 43.5, 44.5, 45.5, 46.5, 48 and 51.

The comparisons were rendered in Chrome. They show the poses from both cameras, but cannot establish smooth playback on other browsers or slower laptops. The grip is posed, with rigid fingers. The sense of leverage comes from authored motion, without a physical simulation of contact or resistance.
