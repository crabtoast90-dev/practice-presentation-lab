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
- three.js (MIT): https://threejs.org · Vite (MIT): https://vite.dev · Playwright (Apache-2.0) for the check · FFmpeg (LGPL/GPL) for encoding · Pillow for image prep.
- Starter, check and log-time scripts: the game kit in crabtoast90-dev/practice-rpg.
- Lobby, card table, frames and interface: built in code.
- 2026-12-21, arena (test 5): **Nano Banana 3 Edit** (Google, on fal) painted the battlefield backdrop (`hero/arena/backdrop-a1.jpg`, prompt beside it; the knight art was sent only as a style reference). Portraits are crops of the hero art cut out with the BiRefNet masks from A1. Interface, haze, light, parallax and the knockout beat are built in code.
