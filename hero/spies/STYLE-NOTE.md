# Style note: how the spies are drawn

## Use round two (2026-12-26). Scores: Sayo 4.7 and 4.5, Mikage 4.7 and 4.7, Kaya 4.3, Fuyu 4.0, Nagi 3.8 and 3.6
Round one below scored up to 4.7 for look, but was "too flashy and colorful": weapons and colours that sell "some extra identity", women posing like models. For the next spy:
- **Plain, close-fitting, near-black clothes that could be climbed and fought in. One ordinary weapon with a real grip. Caught at work, not posing. Not smiling, not flirting.** No bright costume colour, no glow, no ribbons, no ornaments. At most one small muted accent.
- **Still beautiful.** The first eight pictures only asked for lethal, and came out drab and grim. Ask for the face, the figure and a clear cool light on them as well.
- **Vary the camera.** His favourite is not a template.
- **Do not throw a picture out for a loose resemblance.** Claude dropped a red-haired swordswoman (Akane) for recalling a known character; Brian: "We should absolutely not throw her away, I think you are way too worried about similarity here". Mention a resemblance and let him decide.
- **Show him the whole sheet, not only the finalists.** He liked many pictures that Claude had passed over, among them Nagi with knives between her fingers, which Claude had called claws.
- **Several pictures of each spy,** for story beats and not only the splash. They are kept in `art-library/spies/`, with a catalogue.
- **Look at blade against sheath.** In Sayo's rain picture the blade was longer than its sheath, and he saw it. One edit made the sheath longer; only that corner was laid over the original.

**Midjourney, tried Dec 28, 2026:** same two spies and moments, sixteen pictures by hand. Best 4.6, 8 of 16 kept, but Brian preferred the GPT Image 2.6 picture every time. It is fast (under 10 seconds a run) and already paid for a year, so use it for extra tries at concept art; it follows the scene less well and cannot be run by a session. Pictures: `art-library/spies/midjourney/`.

**Paid route:** the words are `STYLE2`, `WHO2`, `PEOPLE2`, `POSES2` in `tools/spies/prompts2.py`; GPT Image 2.6 as below, about $0.10 a picture; `gen.py` sends them.

**Free route:** ComfyUI with Anima Turbo v1.2, the model of our portrait recipe. Words in `tools/spies/prompts3.py` (tags, then plain sentences), sent by `tools/spies/comfy.py`. First picture 1344 x 768, 8 steps, cfg 1, euler_ancestral, simple. The keepers are drawn again from themselves at 1920 x 1088, 4 steps, denoise 0.35, which cleans the face and hands and adds detail, then enlarged to 2560. Two seeds for each of nine poses gave four finalists. A reviewer who had not seen the work ranked the paid ones higher (Mikage in the armchair first) and called the free ones another style: thicker outlines, harder shadows. **Use the paid route.** Brian: "Paid is much better, we should use that for sure." Free pictures of one woman also drift apart (Kaya's two did not look like the same person), and everyone in black on black blurs side by side.
- It runs on a computer with a graphics card, and also in a cloud session with no graphics card: under 3 minutes for a first picture, 4 to 5 for a redraw. For that, start ComfyUI with `--cpu --bf16-unet` and make `should_use_bf16` in its `comfy/model_management.py` return True for a CPU; without that change a picture takes 8 minutes.

# Round one: how the first spy was drawn

For making the next Super Anime Spies character sit beside her. Written 2026-12-26. "The best one" here is Claude's pick, Kohaku in the rain *(my call)*; the other finalists were made the same way, with the wording in `tools/spies/prompts.py`.

## Settings
- First picture: `openai/gpt-image-2.6/sunburst/text-to-image` on fal, 2560 x 1440, quality `xhigh`, reasoning effort `high`, png. About $0.10 a picture. It takes no seed, so the same words give a sister picture, not the same one.
- Fixes: `openai/gpt-image-2.6/sunburst/edit`, same size and quality, the picture itself as the only reference. About $0.11 a try, two tries for each fix.

## The words, in four blocks sent together
**1. Style (never change this):**
> Finished key illustration for a stylised anime video game: the character splash art shown on a character select screen. Top-tier Japanese game illustration: confident tapered line art, crisp cel shading with painterly rendering on top, glossy detailed eyes, sculpted hair in big clean ribbons with bright rim light, bold graphic shapes, a tight limited palette with ONE dominant accent colour, strong light and dark contrast, energetic diagonal composition. Flat 2D illustration, not 3D, not photographic.

**2. Frame (never change this):**
> Wide landscape picture. ONE character, a clearly adult woman of about 27 with mature elegant features, tall long-legged heroic proportions of about eight heads. Her whole body is visible from head to toe, large in the frame, filling most of its height, with a clear readable silhouette. Use strong perspective and foreshortening: her body lies along a sweeping diagonal, her head and shoulders lean toward the camera so that her face is large, and her hair, cloth and weapon spread out to fill the width of the picture. Her face is turned to the viewer, strikingly beautiful, well lit and the brightest focal point, both eyes open enough to see their colour and not covered by hair. Both hands correctly drawn with five fingers. The setting behind her is simple, softer and darker than she is. No text, no letters, no logo, no signature, no frame, no border.

**3. The character (change this):**
> CHARACTER: Kohaku, a glamorous modern ninja super-spy, alluring, amused and completely in control: half-lidded amber eyes, one raised eyebrow, a small winning smile. Hair: sleek platinum-white chin-length bob, one side longer and sharp as a blade, blowing in the wind, tiny gold ear chain. OUTFIT: fitted black sleeveless wrap top with a crossed ninja collar and an open keyhole neckline, a wide lacquered corset-sash with a gold cord, a short black tailored coat slipped off both bare shoulders with huge flaring sleeves whose lining is blazing marigold gold, high-cut asymmetric hip skirt panels over sleek black thigh-high armoured boots with split toes and gold heels, one long black glove, one bare arm with a slim gold gadget bracelet. SIGNATURE WEAPON: an enormous open parasol of black steel ribs and glowing marigold panels, its rim a ring of blades, spinning behind her like a rising sun and held by its long straight handle in one hand. ACCENT COLOUR: marigold gold against black and white.

**4. Pose and setting (change this):**
> POSE AND SETTING: a sweeping low spin on one foot, the other long leg extended, parasol whirling behind her and cutting a ring of golden light through the rain, eyes fixed on the viewer.

## The fixes, in order, one change at a time
1. **camera back:** "Pull the camera back a little so that she is about 12 percent smaller and nothing is cut off: the whole top of her head and hair, both boots and the outstretched hand are completely inside the picture with clear breathing room at the top and bottom edges. Extend the background naturally to fill the new space."
2. **the reaching hand:** "Redraw only her outstretched hand (the bare one, on the right of the picture, on her LEFT arm). It must be an anatomically correct LEFT hand, palm up toward the viewer: the thumb is on the UPPER side of the hand, and the four fingers curl gently toward the viewer in a teasing 'come and get me' beckoning gesture. Exactly one thumb and four fingers."
3. **a city behind her:** "Replace only the empty clouds far behind her with a soft, out-of-focus night city seen from a skyscraper rooftop: dark towers with small warm amber windows and two pale gold searchlight beams crossing diagonally, all dimmer and blurrier than she is, seen through the rain. The wet reflecting floor stays."
4. **one parasol pole:** "The parasol has only ONE pole: the long black handle in her gloved hand runs in one straight line into the centre of the hub, square to the canopy. Remove the second short stub of pole below the hub and any rod behind her shoulder; behind the hub there are only thin ribs and gold canopy."
5. **matching pointed boots:** "Redraw only her boots: both legs wear the same matching pair of thigh-high boots, segmented black lacquer armour plates with fine gold edges, and a sleek smooth POINTED toe with a gold sole and slim gold heel. No split toe, no round toes. The near foot is a little smaller and elegant."

Every fix ended with: "Change ONLY that. Keep the very same woman, face, expression, hair, pose, costume, colours, lighting and the same finished anime game splash art style: confident line art, crisp cel shading with painterly rendering, bright rim light. Clean correct anatomy, two hands with five fingers each. No text, no signature, no border."

Her face was then laid back in from the version before the last fix (`tools/spies/patch.py`).

## What to keep for the next spy
- One loud colour that is hers, against black and white. Taken so far: marigold gold, electric blue, hot magenta.
- A signature weapon bigger than she is, whose shape can be read at thumbnail size (disc, web, cross).
- To put her beside Kohaku, also send `public/spies/kohaku-rain-full.jpg` to the editing model as "ART STYLE reference only, a different, original character". Not tried yet.

## What we learned
- "Strong perspective, body along a diagonal, head and shoulders toward the camera, hair, cloth and weapon fill the width" turned a stiff standing figure into splash art. It was the biggest single gain.
- It also crops heads and feet. Ask for the camera back about 12 percent afterwards; it gives nearer 30, so crop in again.
- Faults to look for every time: a left hand drawn as a right hand, four fingers, both arms on one shoulder, a second weapon or handle, boots that do not match, split-toe boots (both reviewers disliked them; ask for pointed toes).
- Each whole-picture edit wears the picture a little: hair edges go harsh and small squiggles appear after about four. Lay the clean older face back in with `patch.py`.
- Have someone who has not seen the pictures look before calling them done. The first cold look found three real anatomy faults that the maker had missed.
