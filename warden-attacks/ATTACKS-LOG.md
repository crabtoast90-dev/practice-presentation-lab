# Three new attacks for the Hollow Warden: log

Started 01:41 UTC, Dec 25, 2026. The first version was written blind: checked only that it loads, then copied to `warden-attacks-first-try.html` before anyone looked at it.

## First run, before any fix
See `checks-first-run.txt`: 27 of 48 measurements passed. The new wrist check was run on warden-hits first. It catches the slam: 160 degrees of turning in a fifth of a second, frames 339 to 351 (Brian saw 339 to 350). The 4.1 attack turns more than that in its fast cuts (238 degrees), so it fails the same limit.

## What looks wrong on the first sheets (written before any fix)
1. **The sweep misses.** The blade passes 12 cm short of him, sparks go off in empty air, and he folds anyway.
2. **The ram's victim sits down on the floor** (frames 101 to 119, and again at 172 to 184): his feet are too far apart, so his hips drop to the ground. He should stagger, not sit.
3. **The ram's sword goes through the rammer's own helmet**, from the wind-up to the hold.
4. **The hands look broken at the wrist**: the forearm ends above the grip and the hand hangs straight down from it (thrust 60 to 90, sweep 98).
5. **The thrust's sword passes through his victim's left forearm** while it is held (75 to 112).
6. **The thrust's wind-up is small.** The sword sits in front of his belly, not back at his hip.
7. **The thrust's end pose is not held.** He is already standing up again at 1.6 s, and the lunge is short: the front knee is bent but the back leg barely pushes.
8. **The sweep's legs pass through each other** as he turns (67 to 87).
9. **The sweep's victim hardly reacts**: he turns his back to us and steps away. The biggest swing gives the smallest hit.
10. **The flash at each hit is a soft round ball**, like a lamp, worst in the ram.
11. **The swords overlap in the recoveries** (sweep 160 to 175, ram 113 to 135): both come back to guard too early and too close.
12. Several small overlaps of his own arms with his chest and of the sword with his forearms.

## Fix rounds

**Round 1 (hands, reach, steps): 27 to 38 of 48.** Hands locked to the handle and allowed to sit at a slant, so the wrist trails instead of the hand spinning. The elbows look ahead over the whole attack for the clearest way round the body and the sword. The point and the shoulder now push the other fighter back from the moment they really touch. The ram's target takes three quick steps back instead of one that was too long for his legs (that was why he sat down). Left turned out in the sweep's wind-up so the legs do not cross. A small search (`dev/tune.py`) tries a few hundred variations of the hand poses and keeps the calmest wrists.

**Round 2 (overlaps, wrists, contact): 38 to 47 of 48.** The pose search again for the arms that brushed the chest, helmet and handle, on both fighters. The hands' slant on the handle capped at 22 degrees, which moved the forearms off the pommel. The hit times in the table set to the moment the armour is really touched. The sweep steps 7 cm deeper so it bites instead of grazing. Return steps finish before the loop closes. Hit flash made small, sparks drawn as short streaks, and the ram's sparks moved from the attacker's back to where the bodies meet.

**Round 3 (what the sheets showed): still 47 of 48.** Sparks were dotted lines: now unbroken streaks. The ram's sparks came from behind the attacker: now from the chest that is hit. Every frame drawn for the first fresh reviewer.

**Fresh reviewer 1 (round three's frames), their points in short:** the ram target's sword seems to run through the attacker; the ram has no clear body contact and lands weak and late; the thrust's point slides from chest to belly and is out before he pulls; no real "pull free"; wrists broken in the thrust's wind-up; the ram's cape comes out through his front; the sweep's target reacts late; the sword does not visibly drag him past, and the held pose is hidden behind the cape; the targets' arms stay pinned in the air; hands hang off the forearms; the ram's wind-up is too close to the guard; blades cross in the recoveries; the thrust has a slash trail. Works: the lunge, the full turn, the two driving steps. From the high camera: sweep yes, thrust yes, ram only weakly.

**Round 4 (the reviewer's list): 48 of 48.** Each hand now sits a little round its own side of the handle, always by the same amount: the average bend of the attacker's left wrist fell from about 69 to 39 degrees. The point stays on one spot until 1.80 s, then a yank to the hip that tugs the target forward. The sweep drags him one stumbling step past, with the sword stretched out behind where it can be seen. The ram starts lower and side-on, and the shoulder stays pressed. All three targets start to give within two frames, and their swords are flung aside, clear of the attacker. No slash trail on the thrust. The cape can no longer swing through his front.

**Round 5 (my own look at enlarged crops): 48 of 48.** The ram's head no longer kinks back in the crouch, and its sparks burst brighter from the breastplate.

The full run on round five (`checks-round-five.txt`) passed every measurement but failed the light check on three close-camera loops: a blade or a plate catching the light for a single frame.

## Second fresh reviewer, on round five's frames, unedited

**What looks wrong, worst first**

1. **Serious. Thrust, close, 68–78.** The strike arrives early, then stalls. The arms are nearly straight by 70 and the tip is at the armour by 70–72, but the target does not move until about 78. The front foot lands only around 74, after the arms have fired. The foot should land first, then the arms shoot out, with point and reaction on the same frame.

2. **Serious. Thrust, close, 76–106.** The stab has no depth. Only the very tip goes in, low on the breastplate. As he folds, the tip slides up past his chest light, and by 106 it is already out, before any pull. It should sink in clearly, stay fixed in one spot and be yanked free.

3. **Serious. Ram, both cameras, 87–119.** The hit does not read as a shoulder. Head and upright sword arrive together, his helmet ends up under the target's arms, and his sword covers both faces. From above, the blade lies right across the target. The shoulder should visibly meet the chest, with the sword tucked aside.

4. **Medium. Ram, both cameras, 91–119.** The reaction is too small for a full body charge. The target leans back and lifts a knee, but stays close and is upright again by about 112, while the attacker holds his pose. He should be thrown back a clear step or two.

5. **Medium. All attacks, both cameras.** The target keeps both hands on his sword in much the same guard throughout. In the ram especially, the arms stay stretched over the attacker's head. A hand should come loose, or the sword be knocked aside.

6. **Medium. Sweep, close, 78–94.** The feet do not carry the turn. He twists on the tip of one foot, the legs cross almost onto one spot at 90, and he looks light. He needs a planted, flat pivot foot and a wide second step.

7. **Medium. Thrust, close, 45–60.** The front hand's wrist bends to almost a right angle at the hip. The elbow should move so forearm and hand line up better.

8. **Medium. Sweep, high, 165–180.** The swords cross and appear to touch while both men recover, like an accidental parry. Keep them apart.

9. **Minor. Sweep, close, 76, 112–120, 150–158.** When the cape swings aside, a flat dark patch with ragged edges shows on his lower back, like missing armour.

10. **Minor. Sweep, close, 100.** The blade tip already overlaps the target's upper thigh before the hit at 103, then the flash appears higher, at the waist.

11. **Minor. Ram, close, 59–63.** The sword turns edge-on and shrinks to a thin line just as he launches.

**What works**
- **Thrust:** a clear draw to the hip, a long straight line from back foot to sword tip, and a properly held end pose.
- **Sweep:** the strongest of the three. Long arms, a clear circle, a target that folds hard at the waist, and a follow-through that carries him past.
- **Ram:** a deep, heavy crouch, a strong forward lean and a cape that sells the speed.

**From the high camera, can the wind-up alone tell them apart?**
- **Thrust: yes, but the weakest.** The sword stays level, pointing at the target (45–60). Up to about frame 22 it looks much like the sweep.
- **Sweep: yes, clearly.** The sword points down and away behind him, chest open to the camera (45–60).
- **Ram: yes, clearly.** He shrinks into a tight ball with the sword upright (38–52).

I judged from still frames and enlarged crops, not from playback.

**Round 6 (that list and the flickers), the last: 48 of 48.**
- Thrust: the front foot now lands before the arms finish, he leans into the stab, and the point and the reaction meet within a frame. The sword's own weight had been shoving his chest back in mid-lunge, which was the stall: it now pulls on his body less in this attack. The point stays on one spot of the breastplate, just under the light, until he yanks it out.
- Ram: he carries the sword upright at his far side during the charge, and the target is thrown about 20 cm further, with longer steps.
- The blade in the sweep's wind-up, the thigh plate in the thrust's wind-up and the ram's flash no longer flicker for one frame.
- Not fixed: points 5 to 11, most of 3 (from above the ram's sword still crosses the target) and the thrust's front wrist. The target's hands stay on his sword because the hands are locked to it, as in warden-hits.

## Third fresh reviewer, on the final frames, unedited
Round six changed the frames the second reviewer had seen, so a new one went through the final ones. Nothing was changed after this list: the six rounds are used.

**What looks wrong, worst first**

1. **Serious. Ram, close, 87–103.** The attacker's helmet arrives in the target's forearms, so it looks like a head-butt. The driving shoulder is hidden behind the helmet and sword. The shoulder should clearly land in the chest, with the head tucked aside.

2. **Serious. Ram, high, 87–105.** The attacker's blade lies across the target's face and chest at impact, so it reads as a sword cut. The sword should be tucked away from the target.

3. **Medium. Ram, close, 95–105.** The target's helmet tips back until its rear rim lifts off the neck, leaving a visible gap. Head and neck should bend together.

4. **Medium. Sweep, close, 104–106.** At the hit, the near elbow is clearly bent and the pommel sits back under the upper arm. The arms look folded when they should be at their longest.

5. **Medium. Sweep, close 78 and 106–120, high 104–112.** When the cape lifts, a ragged black patch shows on the attacker's lower back, like a hole in the armour. It should be finished metal.

6. **Medium. Thrust, close, 38–68.** The front wrist kinks sharply down out of its cuff to reach the grip. Hand and forearm should make a smoother line.

7. **Medium. Thrust, close, 74–98.** In the held pose the pommel presses into the front elbow and both fists hang below the forearm. The arm seems to lie on top of the sword instead of pushing it.

8. **Medium. All three, both cameras, after each hit.** The target keeps both hands on the sword, held out in front. The bodies react differently, but the arms barely do. The ram especially should throw the sword or an arm aside.

9. **Minor. Sweep, close, 120.** The trailing shin lies almost flat just above the floor, and its foot overlaps the standing foot. It looks like an accidental kneel. The foot should step round clear.

10. **Minor. Sweep, high, 165–180.** The two sword tips cross while both knights recover, suggesting a parry. Keep them apart.

11. **Minor. Ram, close, 60.** The blade turns edge-on and almost vanishes just as the charge starts. A slight turn would keep it visible.

**What works**

- **Thrust:** the clearest of the three. Low coil, front foot leading, long straight line from back foot to point, and a proper hold.
- **Sweep:** the turn is easy to follow, the cape and trail sell the speed, and the target folds convincingly at the waist.
- **Ram:** deep crouch, strong forward lean, streaming cape, and the target is truly driven backwards.

**High camera: can you tell them apart from the wind-up alone?**

- **Sweep:** yes, easily. The sword swings down and points behind him, away from the target (frames 38–60).
- **Ram:** yes. He shrinks into a crouch with the sword upright (45–60). Until about frame 30 it still looks like the guard pose.
- **Thrust:** yes, but it is the weakest. The sword lowers and points at the target (45–60), but the pull back to the hip is small and hard to see from above. Until about frame 15 it resembles the start of the sweep.

I checked still frames, not moving playback.
