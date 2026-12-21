# Presentation Lab

**Open: https://crabtoast90-dev.github.io/practice-presentation-lab/** (`?debug` shows FPS, `?hero=knight`, `?tab=C`, `?size=showcase`, `?take=4` shows another Kling attempt, `?tab=M&clip=sway` another Meshy idle, `?hero=knight&tab=F` the acting test)

**Fight slice v2:** https://crabtoast90-dev.github.io/practice-presentation-lab/fight.html (or the **Fight** link in the tab bar): the 2D fight scene with both heroes acting through pose swaps.

**Battlefield test:** https://crabtoast90-dev.github.io/practice-presentation-lab/battle.html (or **Battle** in the tab bar): five small duels on one field (`?debug` shows FPS, tap for sound).

**Atlas test:** https://crabtoast90-dev.github.io/practice-presentation-lab/arena.html?backdrops (blind backdrop sets) and https://crabtoast90-dev.github.io/practice-presentation-lab/world.html (walkable 3D courtyard).

**Sound and music test:** both pages above have a **Set 1 / Set 2** sound switch and a **Sounds** soundboard (right edge, or bottom on phones). Blind music test: https://crabtoast90-dev.github.io/practice-presentation-lab/battle.html?listen (or **Music** in the tab bar).

Which in-game format sells an adult anime character as attractive and alive, for the least effort? Two heroes, one tab per format (A shader card, B shader puppet, C Kling reveal, D toon 3D, M AI 3D from Meshy, F acting test: one move as a video take or pose swaps), each at CARD and SHOWCASE size, and a SCORE panel.

**Result:** A (shader card) is the default, B (shader puppet) a plus on top where it fits; C viable but inconsistent; D (VRoid) for generic NPCs; M (Meshy) out. Details in `RESULTS.md`.

How it was built and why: `PLAN.md` (lanes), `DECISIONS.md` (every call), `RESULTS.md` (scores and effort per format), `COSTS.md` (every paid call), `LOG.md` (sessions, time and scores), `CREDITS.md`.

## For developers
- Run locally: `npm install`, then `npm run dev`.
- Self-check: `npm run check` (builds, shows every hero x tab x size headless on laptop and phone, screenshots to `check-output/`). `npm run check -- --url=https://crabtoast90-dev.github.io/practice-presentation-lab/` checks the live site.
- Numbers: `src/lab/data.js`. Formats: `src/formats/`. Shared UI: `src/ui/`.
- Session time: `npm run log-time` (see `CLAUDE.md`).
