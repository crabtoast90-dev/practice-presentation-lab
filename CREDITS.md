# Credits

Every tool, model and asset, with source and license.

- Hero art (`hero/`, `public/heroes/`): made by Brian with the **Hassaku** anime model for Stable Diffusion (CivitAI).
- **Kling 3.0 Pro** (Kuaishou) image-to-video through **fal** (fal.ai): the "card is born" reveals in `public/reveal/`.
- **BiRefNet v2** (background removal, MIT) through fal: the character masks in `public/heroes/*-fx.png`.
- **Meshy** (meshy.ai) image to 3D, auto-rigging and idle animations: the sorceress model in `public/meshy/sorceress.glb` (format M).
- **See-through** (Lin et al., SIGGRAPH 2026; https://github.com/mitmul/see-through, Apache-2.0) split the sorceress into layers for format B (`hero/layers/`), run on a **RunPod** A40. Its models: LayerDiff 3D (SDXL-based) and a Marigold depth model fine-tuned for anime.
- **psd-tools** (MIT) and **OpenCV** (Apache-2.0) to turn the layers into the puppet's textures.
- **VRoid Studio** (pixiv): Brian's sorceress model `hero/hero.vrm` (format D). **three-vrm** 3.5.5 (pixiv, MIT) for loading it with MToon toon shading and spring bones.
- **Unity** with **lilToon** (lilxyzw, MIT) for optional format E.
- **Kling 4.5 Preview** (Kuaishou) image-to-video and draft-to-video through fal: the knight's palm-strike take in `public/acting/` (format F, 2026-12-21).
- **Nano Banana 3 Edit** (Google) through fal: the knight's wind-up, strike and recoil poses in `public/acting/` (format F, 2026-12-21), and every pose of both heroes in `public/fight/` (fight slice v2, 2026-12-21).
- **rembg** (isnet-anime model, MIT) cut out the fight poses (the battlefield's small outlined copies are made from them by `tools/battle-frames.py`); the fight scene itself (`fight.html`: effects, HUD, sound made in code) came from the 2026-12-20 fight slice chat session.
- **rembg** 2.0.94 (MIT) with the **isnet-anime** model (Apache-2.0): background removal on every video frame and pose (format F).
- **ElevenLabs Sound Effects v3** through fal: the Set 2 sound effects in `public/audio/sfx/` (sound test, 2026-12-21). The Set 1 sounds are the pages' own code-made sounds.
- Music generated through fal for the blind music test (`public/audio/music/`, which track is which is revealed in RESULTS.md after scoring): **Lyria 3 Pro** (Google, outputs carry a SynthID watermark), **MiniMax Music 2.6** (MiniMax), **ElevenLabs Music v2.5** (ElevenLabs).
- Human-made control tracks (both **CC0**, credited by choice): "Battle Theme A" and "Town Theme RPG" by **cynicmusic**, from OpenGameArt.org (https://opengameart.org/content/battle-theme-a, https://opengameart.org/content/town-theme-rpg). Cut into loops and evened out in loudness by `tools/music-loop.py`, the same as the generated tracks.
- three.js (MIT): https://threejs.org · Vite (MIT): https://vite.dev · Playwright (Apache-2.0) for the check · FFmpeg (LGPL/GPL) for encoding · Pillow for image prep.
- Starter, check and log-time scripts: the game kit in crabtoast90-dev/practice-rpg.
- Lobby, card table, frames and interface: built in code.
- 2026-12-21, arena (test 5): **Nano Banana 3 Edit** (Google, on fal) painted the battlefield backdrop (`hero/arena/backdrop-a1.jpg`, prompt beside it; the knight art was sent only as a style reference). Portraits are crops of the hero art cut out with the BiRefNet masks from A1. Interface, haze, light, parallax and the knockout beat are built in code.
- 2026-12-21, Atlas test: **World Labs Atlas** (API v2) made backdrop angles, the 3D courtyard (`public/world/`) and its solid model. **Nano Banana 3** and **Nano Banana 3 Edit** (Google, on fal) made the courtyard concept and the control backdrop angles; **Real-ESRGAN** (on fal) helped enlarge backdrops. **Spark** 2.4.0 (`@sparkjsdev/spark`, MIT) draws the 3D scene in three.js. World Labs may ask to be credited.
- 2026-12-22, Atlas test 2: **World Labs Atlas** (API v2) made the neon city and lakeside valley 3D scenes (`public/world/city*.spz`, `valley*.spz`) from concept paintings by **Nano Banana 3** (Google, on fal). Drawn with **Spark** 2.4.0. World Labs may ask to be credited.
- 2026-12-23, sprite test: **Nano Banana 3 Edit** (Google, on fal) drew the sprite sheets in `hero/sprites/` (prompt method in `tools/sprites/draw.py`). The 3D-rendered knight and mage are **KayKit** Adventurers characters and KayKit animation clips by Kay Lousberg (CC0), from the studio kit. Backdrop, effects and sounds are the arena's and the sound test's. NumPy and SciPy for cutting the sheets.
- 2026-12-23, Strike test (`strike.html`): battle track by **Lyria 3.5** (Google, on fal; outputs carry a SynthID watermark), separated into parts with **Demucs** (`htdemucs_6s`, Meta, MIT, on fal). Single notes, taikos, crash, riser and finishers by **ElevenLabs Sound Effects v3** (on fal), pitch-corrected and played by the page's own code; the combo tunes and hit phrases were written for this test. Four new knight poses by **Nano Banana 3 Edit** (Google, on fal), cut out with **rembg** (isnet-anime). Tried and not used: **MiniMax Music 2.6**, **Lyria 3 Pro**, **ACE-Step 1.5**. A **Gemini** audio model (on fal) gave written opinions on recordings. Backdrop, sorceress and the other knight poses are from the fight and arena tests; everyday effects are Set 2 from the sound test.
