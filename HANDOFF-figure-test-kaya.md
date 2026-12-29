# Handoff: Kaya made Kelly's way (2026-12-29)

Question: can one of our spies be made Kelly's way (free, in Blender), in our own session, for nothing, and does she look cleaner in the fight than the paid one?
Page: https://crabtoast90-dev.github.io/practice-presentation-lab/figure-test-kaya.html (laptop only). **Look 3.6; old Kaya 2.8, castle rogue 3.8 (Brian, 2026-12-29).** Not to be used in the game for now: the face is not good enough and not Kaya's.

## Where things are
- `tools/kaya/`: `base.py` (the body from MPFB), `body.py` (her proportions, joints, measuring), `dress.py` (boots, gloves, top, trousers, belt), `head.py` (hair, eyes), `gun.py`, `look.py` (pictures, always dressed), `master.py` (the full-detail original), `game.py` (the game copy on the fight's joints), `measure.py` (head against body).
- Original: `hero/figure-test-kaya/kaya-master.blend`. Game copy: `public/figure-test-kaya/`.
- Page: `src/figure-test-kaya/`. Hooks: `?test`, `?twelve`, `?debug`. Check: `npm run check -- --only=figure-test`.

D on the page is the remade paid Kaya, read straight from `src/registry-operation/` and `public/registry-operation/figures/` (`wearRemade` in `figures.js`): she changes when that session changes her.

## Rebuilding her
1. `pip install --break-system-packages bpy scipy opencv-python-headless pillow scikit-image trimesh rtree embreex`
2. `git clone --depth 1 https://github.com/makehumancommunity/mpfb2` outside the repository. Its library of skins, eyes, hair and clothes is on another site and was not used.
3. `python3 tools/kaya/base.py`, then `dress.py <work>`, `head.py`, `gun.py`, `master.py`, `game.py`. The top of each file says what it wants. About three minutes in all.

## Rules kept
Kelly's: never a picture of her undressed below the shoulders. Methods borrowed, none of his people or files. `registry-squad.html` and `registry-operation.html` untouched.
