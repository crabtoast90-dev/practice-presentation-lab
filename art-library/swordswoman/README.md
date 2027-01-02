# The swordswoman with her moves, for Blender and game engines

`swordswoman-with-moves.glb` (27 MB, standard glTF). Her body, head, cloak, sword and gloves on one skeleton, the training robot, and five animations at 60 pictures a second. In Blender: File > Import > glTF 2.0, set the scene to 60 frames a second.

| Animation | Length | Brian's score |
|---|---|---|
| Stance | 3.2 s, loops | none of its own |
| FourHitCombo | 3.5 s | 4.8 |
| OverheadSlash | 2.9 s | 4.8 |
| TwoQuickCuts | 2.8 s | 4.6 |
| TwoQuickCuts_new | 2.8 s | not scored yet: the second, underhand swing driven from legs and hips |

- In Blender every animation is a track of its own in the NLA editor. Mute all but one, on her and on the robot's parts.
- 29 body bones, 146 small bones for the cloak (`cloak000` and up, already moving with each animation) and one for the knot of hair. To make other moves, the body bones are enough, and the cloak needs its own cloth.
- She steps forward in every move; the `pelvis` bone carries that.
- It is not a ready control rig: no handles for hands and feet, no fingers, no face.
- Sparks, the red trail of the blade and the camera shake belong to the page, not to the file.
- Made again with `tools/swordswoman-video-fit/export.mjs`. What made her: `CREDITS.md`, entries of 2026-12-26 and 2027-01-02.

Her raw parts without a skeleton: `hero/swordswoman/raw-*.glb`. The finished 1080p clips the moves were read from: `hero/swordswoman-video-fit/clip-*.mp4`.
