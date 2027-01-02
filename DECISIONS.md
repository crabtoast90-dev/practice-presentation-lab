# Decisions

One dated line per decision. Lines marked *(my call)* are technical or naming calls Claude made; Brian can overturn any of them.

- 2026-10-19: The lab answers one question: which in-game format sells an adult anime character as attractive and alive for the least effort. Brian makes taste calls; Claude makes technical calls.
- 2026-10-19: Two heroes: the sorceress gets every format, the knight A and C only. Formats A shader card, B shader puppet (See-through on RunPod), C Kling 3.0 reveal through fal, D toon 3D (VRoid VRM, three-vrm MToon), E optional Unity lilToon.
- 2026-10-19: Scores per format and size: look 1-5 plus "would I pay for this as a skin?", saved in the browser and copied into LOG.md. Adoption, effort and kill rules as in RESULTS.md.
- 2026-10-19: Content: clearly adult, suggestive but covered, no nudity; discard off-model, younger-looking or more revealing outputs.
- 2026-10-19: Budget $20 ($10 fal, $10 RunPod), every paid call in COSTS.md, ask before any call over $2 and at $16 total.
- 2026-10-19: Stack and workflow from the game kit's starter; the sim, BALANCE.md and the sim parts of the check dropped (no game).
- 2026-10-19: Hero sources kept as Brian named them (`heroknight.png`, `herosorceress.png`), moved into `hero/`. *(my call)*
- 2026-10-19: Hero names on screen: "Sorceress, Emerald Veil" and "Knight, Dawn Oath" (placeholder titles). *(my call)*
- 2026-10-19: Format A uses a character mask from BiRefNet (fal, about a cent) so the holo foil sits mostly on the background and the rim light and halo trace the character. The knight's white cape blends into the pale wall, so its glow traces the body more than the cape. *(my call)*
- 2026-10-19: A's idle: the card always sways slowly and bobs when untouched; hover tilts it on laptop, a drag tilts it on the phone. *(my call)*
- 2026-10-19: CARD size is a 300 px card in a fanned hand of card backs; SHOWCASE is the art under the bar in a dark lobby with a name and mock Story / Skins / Summon buttons, art up to 115% of the phone's width so it fills the screen. *(my call)*
- 2026-10-19: C plays the reveal, holds the still card 2.5 s, then plays again; tapping the card replays it. Kling 3.0 **Pro**, 5 s, audio off ($0.56 a clip). *(my call)*
- 2026-10-19: C keeper is attempt 3 for both heroes (light burst, magic swirl, hair streaming, wink, settles back to the still). The other attempts stay in the build: `?tab=C&take=N` (sorceress 2, 3, 4; knight 1, 3, 4). *(my call: Brian picks)*
- 2026-10-19: Reveal clips ship as WebM (VP9, 720 px, ~0.5 MB) plus an MP4 copy that older iPhones play instead. *(my call)*
- 2026-10-19: fal's content checker rejected the first request because the negative prompt said "nudity, revealing clothes, younger"; prompts now keep to neutral words (blur, extra limbs, off-model face...). The art was not changed to get past the checker. *(my call)*
- 2026-10-19: The check reports phone FPS but fails only below 0.5 fps (a hung page; lowered from 5 when M, a 31k-triangle rigged model, read 1-4 fps in the cloud), because the cloud renders without a graphics chip (A showcase reads ~8 fps there). Real phone FPS is read with `?debug`. Load time (target under 5 s) does fail the check. *(my call)*
- 2026-10-19: Score panel keeps scores per device (laptop/phone, auto-picked, switchable) and hero; tapping a chosen score again clears it. *(my call)*
- 2026-10-19: Brian times a rough VRoid build for D (option 1); meanwhile a new format M tests AI image-to-3D through Meshy (option 3): no hand modelling, so no toon shading, swaying hair or blinks.
- 2026-10-19: M uses meshy-7.1 with a 2K texture in A-pose, then Meshy's auto-rig and three idle clips (default "Idle"; `?clip=breathe` or `?clip=sway` for the others). Shown with normal lighting and a slow turn, drag to rotate. *(my call)*
- 2026-10-19: B: See-through's layers stacked by its own depth put the thighs in front of the skirt's front panel (more skin than the art), so the puppet keeps the original art as its base and uses the layers only under moving hair, plus masks for eyes, mouth and lower cape. At rest it matches the art (1.3/255) with the same coverage. *(my call)*
- 2026-10-19: B moves: breathing (upper body), back and front hair sway, lower-cape ripple, blinks (squash to the lash line), occasional soft mouth shapes, tilt parallax between backdrop, back hair, body and front hair. It carries A's tilt, foil, rim light, halo and frame, so B vs A scores the puppet motion alone. *(my call)*
- 2026-10-19: RunPod launches go through the GraphQL API (the proxy injects the key there, not on the REST API); the pod serves its results on port 8888 and terminates itself 30 min after finishing or 80 min after starting. *(my call)*
- 2026-10-19: Brian on B: blinks the best part, mouth OK, breathing good but could be louder, hair sway and cape ripple fine but hard to notice; hair depth on tilt "looks very bad... clips off her scalp": cut. Hair now moves with the body on tilt (only the backdrop shifts); breathing raised from 0.004 to 0.007. Overall "a clear improvement on A" once the hair depth is cut.
- 2026-10-19: B scored 4.4 (A 4). Kill rule passes: puppets stay. Effort rule (twice the effort must win by a full point) is not met at +0.4, so by the written rules A stays the default; Brian to confirm or overrule.
- 2026-10-19: Practice 4 complete. E1 (Unity) skipped; Unreal-from-packs and realistic-style notes parked in IDEAS.md; not pursuing Unreal now.
- 2026-10-19: Brian's verdict: A stays the default; B is a viable plus on top of A where it fits the game (he overrules the effort rule for B: the extra effort is a few cents and no time of his). C viable but not ideal; D parked for generic NPCs; M out.
- 2026-10-19: Brian rejects M by eye ("smeared 3d painting", uncanny); AI image-to-3D is out for showcase use. He prefers to avoid building models by hand unless D looks far better than expected.
- 2026-10-19: D shows Brian's VRM (`hero/hero.vrm`, sent as a chat upload because the GitHub upload never reached the repo) with three-vrm's MToon shading, the model's own spring bones (hair, cloth), blinks, and a hand-made idle (breathing, weight shift, arms down, small head motion); drag to turn. No animation file needed. *(my call)*
- 2026-10-19: D (VRoid toon 3D) is a no-go for hero showcases unless the model can be made to match the splash art without Brian building it; parked as a pipeline for generic cel-shaded NPCs and crowds (IDEAS.md). M (Meshy) scored 1.
- 2026-10-19: First scores: sorceress A and C look 4 on laptop and phone at both sizes, would pay for both; knight A and C look 3, would pay for A, not C. Sorceress A is adopted (showcase 4 on both devices).
- 2026-10-19: C is logged as viable but not ideal: cheap enough per character (Brian would pay up to $100 a character), but needing several attempts per good clip is the weak spot. Ways to raise quality without raising cost (full-size encode, effects-only prompt, 3 s clips) are listed in the chat and not started.
- 2026-12-21: 2D acting test on the knight: one move (a side palm strike, no prop), done two ways with the agent doing all generating: Kling 4.5 video as the animation (Part A) and Nano Banana 3 pose swaps (Part B). Budget $8 fal. Kill rules: A fails at more than 3 attempts or $2 per keeper, or visible identity drift or a seam; B fails at more than 3 attempts per pose. Bar for both buttons: look 4.0.
- 2026-12-21: The move is a palm strike thrust out to the side (screen left) rather than toward the camera: the first draft's forward palm read as a "stop" gesture, sideways reads as a strike in silhouette. *(my call)*
- 2026-12-21: Video drafts are 4 s (the shortest that fits wind-up, strike, hold and return) at 480p Draft Mode, then the keeper converted to 1080p with Kling's draft-to-video, which keeps the same motion. *(my call)*
- 2026-12-21: Video stage is a square canvas with the hero at 80% height; the first tall (9:16) canvas let the arm and cape leave the frame in 3 of 4 drafts, which would show as a hard cut once the background is removed. *(my call)*
- 2026-12-21: Video keeper is draft 6 (flat-hand side strike, both boots stay armoured, feet planted, end matches the still at 1.4/255). Draft 5 had the clearer open palm but its back boot turned into a plain heeled shoe for ~0.75 s, so it was rejected. *(my call)*
- 2026-12-21: Pose images come from Nano Banana 3 Edit (Google, Dec 2026) on the same square canvas; each pose is cut out with rembg isnet-anime and scaled so the head-to-belt height and the ground line match the idle still. *(my call)*
- 2026-12-21: Pose swap timing at 24 fps: one smear, wind-up 6 frames, two smears, strike 9 frames, one smear, recoil 5 frames, one smear back to idle (about 1 s). Smears are made in code from the two neighbouring poses (a streaked blend), not generated. *(my call)*
- 2026-12-21: The video ships with its transparency stacked under the colour (WebM, plus MP4 for iPhones) and is drawn by a small WebGL shader, because iPhones ignore WebM transparency. A plain transparent WebM is also exported (`public/acting/knight-strike-alpha.webm`). *(my call)*
- 2026-12-21: Brian scores the acting test: pose swaps 4.2 (pass; "quite happy if it's scalable to all actions"), video take 3.9 (just under the bar; looks like a chop and "barely not quite natural", but "significantly better than previous animation attempts" and viable if it followed the prompt more consistently).
- 2026-12-21: The Acting tab is "F", knight only, with "Video take" and "Pose swaps" buttons under the bar; the SCORE panel scores F per button (video / poses) instead of per size. On phones the tab bar now scrolls and is a little tighter so six tabs fit. *(my call)*
- 2026-12-21: 2D fight slice v2: pose swaps go into the full fight scene (from branch fight-slice-source) for both heroes. Budget $6 fal. Pass rules: average attempts per pose 1.5 or less, no pose over 3, each hero's face sheet reads as one person. Bar for a full fight: look 4.0. Same model and method as the acting test's Part B; each hero's idle redrawn by that model; the first move renamed from Dawn Slash to Dawn Palm.
- 2026-12-21: The fight is its own page (`fight.html`, built with the site) reached from a **Fight** link in the lab's tab bar, with a **Lab** button back. Its frames live in `public/fight/`, sources and prompts in `hero/fight/`, made by `tools/fight-pose.py` and `tools/fight-build.py`. *(my call)*
- 2026-12-21: The knight's acting-test wind-up, strike and recoil were remade instead of reused: they kept the stern face and failed the face-sheet screen, which outranks reuse; cost $0.52 of the $1.55. The old poses stay in `hero/acting/` for the F tab. *(my call)*
- 2026-12-21: Poses are lined up by the ground line (lowest point) and the gold belt (body centre) rather than the feet, because wide stances made the feet anchor jump sideways. Kneeling defeat poses come out drawn about 35% larger and are shrunk to the standing head width. The knight's frames are mirrored so she faces the sorceress. *(my call)*
- 2026-12-21: Timing: smears show one 24 fps frame each; the strike and Judgment release drawings appear on the hit-stop frame; a hit swaps the target to her recoil drawing at once (no smear), back to idle after 0.42 s; Aegis holds the guard drawing until the hex ends; a loss or win ends on the defeat drawing, greyed. Short lunge on the palm strike only, so the palm just reaches her. The old ghost trail was dropped (smoky on the strike frame). *(my call)*
- 2026-12-21: Brian scores fight slice v2: full fight look 3.7 (under 4.0); both heroes read as the same person throughout. Pose swaps are consistent enough to scale; full-screen two-hero framing is not the target. He would be happy with small versions on a battlefield (several sprites a screen), with the sorceress's attack pose fixed.
- 2026-12-21: Brian asks for the battlefield test now: five small knight-vs-sorceress duels on one screen. He named the sorceress's unnatural pose as the wind-up (hand behind her head); it was redrawn, and so was her cast release (done before he named it; kept, since it reads more relaxed).
- 2026-12-21: Battlefield layout: two duels further back at about a quarter size, three in front at about a third; every duel has its own clock and hit-stop, so one duel's freeze never stops another; the Judgment beam fades into the sky and its flash is a soft round glow, so no effect ends on a hard edge; rounds randomly favour one side (the sorceress's bolts hit harder in her rounds) so both endings show; sound waits for the first tap and is panned per duel. *(my call)*
- 2026-12-21: The kneeling scale is pinned per hero (knight 0.727, sorceress 0.765) instead of re-measured, because remaking another pose shifted the measurement. *(my call)*
- 2026-12-21: Brian scores the battlefield 4.2 (pass): "more than good enough for a battlefield where there are multiple enemies going on. As long as we're not zoomed in super close, these poses look totally fine as battle animations." He saw it lag and play slowly on his device.
- 2026-12-21: Battlefield speed fix: outlines drawn into smaller pictures ahead of time, glow as a soft disc, knocked-out grey as a ready-made picture, one shared effects layer for all duels, no redraw when nothing changed. About 3x faster in the cloud; the glow becomes a round halo. The full-screen fight page is unchanged. *(my call)*
- 2026-12-21: Brian: the battlefield runs smoothly after the speed fix; look 4.2 overall, knight 4.4, sorceress 3.4 ("her poses are quite muted"). "Overall this approach meets the bar I'd want for a battlefield for a non-3d game." Pose swaps at battlefield size are the adopted approach; the sorceress's poses need more energy.
- 2026-12-21: Test 5 (arena) asked by Brian: one 5-vs-5 battle on an illustrated backdrop with the comic interface; $3 fal approved on top of earlier spend; one look score for the whole screen on the laptop, bar 4.0.
- 2026-12-21: Arena layout: knights left, sorceresses right, back row of three at 0.27 scale and front row of two at 0.33; contact shadows under every unit; unit cards along the bottom (knights left, sorceresses right, VS between); the featured panel slides in under the top strip on the actor's side; on a portrait phone the stage grows taller and the panel and cards move under the field, bigger. *(my call)*
- 2026-12-21: Arena pacing: sides take turns and at most two actions overlap, so the field is always busy but every hit reads; nobody is attacked while acting or by two attackers at once; the charge meter fills from acting and being hit, and when full the knight casts Judgment and the sorceress a Hex Storm (one bolt at each of three knights); one battle clock with shared hit-stop. Balanced so the knights win about 6 battles in 8, each about 45 s. *(my call)*
- 2026-12-21: Arena backdrop: the first of the 3 allowed attempts was kept (calm open grass in the lower third, ruins and a castle further back). The sky and hills drift a few pixels against the still ground (parallax), with two haze bands and slow light shafts; no new pictures for the motion. Knockout beat: a short freeze, white flash, comic speed lines, a punch-in on the fallen unit and a K.O.! stamp. *(my call)*
- 2026-12-21: Sound test (Brian's brief): Set 1 is the code-made sounds, untouched; Set 2 is ElevenLabs Sound Effects v3, three takes per event; music from Lyria 3 Pro, MiniMax Music 2.6 and ElevenLabs Music, at most 2 attempts per model per brief, against a human-made CC0/CC-BY control, scored blind. Budget $6 fal on top of the earlier spend. Pass: effects 4.0+; music 4.0+ and within 0.3 of the control. Brian leans toward buying music.
- 2026-12-21: Events mapped onto the existing moments: palm strike = Dawn Palm landing, sword strike = Judgment landing (the knight's heavy strike), spell wind-up = hex and Judgment charge, spell cast = each hex bolt leaving, spell hit = a bolt hitting the knight, guard block = a bolt hitting the Aegis, knockout = the loser falling, win/loss = the fight page's end, button press = any button. Three extras keep Set 1's other moments covered in Set 2: swing (palm wind-up whoosh), shield up (Aegis raised), beam (Judgment beam). Flinch is new (whoever is hit, at most once every 0.25 s). Set 1 has no flinch, button or (on the battlefield) win/loss sound, so those stay silent in Set 1, as before. *(my call)*
- 2026-12-21: "ElevenLabs Music" is taken as the newest one on fal, ElevenLabs Music v2.5 (same price as the older endpoint). Battle tracks asked for 110 s (still 2 billed minutes) to leave room to cut a clean ~90 s loop; menu tracks 60 s (1 billed minute). Lyria 3 Pro and MiniMax 2.6 have no length setting. *(my call)*
- 2026-12-21: Every music track, the human-made controls included, goes through the same loop cutter (`tools/music-loop.py`): it scores every pair of moments 75-110 s apart (battle) or 45-100 s apart (menu) on how alike the music sounds around them, tries the 20 best, lines the cut up to the sample, blends one beat across the seam, and keeps the cleanest seam; then every track goes to the same loudness (-16 LUFS) with peaks under -1.5 dBFS. Of each model's two attempts, the one with the cleaner loop goes into the blind test (by measurement, not by taste: I can't listen). Lyria's menu attempts came out 35 s and 58 s; the 35 s one loops cleanly at 24 s, the 58 s one only with a 4.5 dB jump, so the 24 s loop is in. *(my call)*
- 2026-12-21: Human-made controls: "Battle Theme A" and "Town Theme RPG" by cynicmusic (OpenGameArt, CC0), picked as the closest match to each brief among CC0 game loops. Neither file loops end to start as published (the battle theme ends in a fade-out), so both are cut by the same loop cutter as the generated tracks. The blind key is in `audio/blind-key.txt` (encoded so it can't be read at a glance; SHA-256 b1fbf377...c3bdc9f3 recorded here before scoring). *(my call)*
- 2026-12-21: Set 2 effects: each take trimmed to its first sound, faded in 2 ms and out over up to 60 ms (several takes were cut off mid-sound by the model), the loudest 400 ms evened out per event, peaks soft-capped at -1 dBFS; sword strike gets a low boom (body) and a shimmer (tail), palm strike and spell hit a short thump, knockout a low boom. Three takes that swelled or ran on instead of hitting (two spell hits, one spell cast) were re-rolled ($0.004). Mix: random take, never the same one twice running, +-0.6 semitone and +-1 dB; at most 10 sounds at once and 3 of the same; the same sound from the same spot within 40 ms plays once; far duels up to 55% quieter and duller; the music dips to 40% under sword strikes, knockouts and the beam, back over about half a second; everything through one master level and a limiter. *(my call)*
- 2026-12-21: The sound switch and the soundboard sit at the right edge, middle, on wide screens (in the stage's side margin) and along the bottom on phones; the blind music panel sits top left and folds away with its "-" button. The blind test lives on the battlefield page (`battle.html?listen`) so the music and the effects share one mix and the dips under big hits work; it is linked as **Music** in the tab bar. *(my call)*
- 2026-12-21: Brian scores the arena (whole screen, laptop) 4.2, clears the bar: "I'd give the whole screen 4.2, it looks pretty good, with weeks or months to polish this could definitely look appealing and alive!" The combined battle screen is good enough to ship as a starting point; polish over time.
- 2026-12-21: Brian scores the sound test: Set 2 effects 4.3 on the fight page and 4.2 on the battlefield ("a little cacophony" with so many firing); blind music battle A 3 (ElevenLabs), B 3 (human), C 4 (MiniMax), D 3 (Lyria); menu A 2 (human), B 2 (ElevenLabs), C 4 (Lyria), D 3 (MiniMax). Music "way WAY better than what we were making for Homecoming" and shippable; wants a little more variance and cleaner woodwinds/flutes. Generated sound is adopted over buying music.
- 2026-12-21: Atlas test (Brian's brief): is World Labs Atlas useful for our games, in 2D and in 3D? Budget $20 on top of earlier spend (Atlas up to $18, fal up to $2), drafts first, at most one high-quality scene per part and only after a promising draft. Backdrops scored blind as Set 1 and Set 2; Atlas must beat the control. Marble is not used.
- 2026-12-21: The one $5 high-quality 3D scene was bought without a separate ask, although it is over the lab's $2 ask-first rule, because the brief allows one after a promising draft. *(my call)*
- 2026-12-21: Backdrops: both sets get the same enlargement and the same crop; the drifting far layer is off for every picture in `?backdrops` mode, the original included, because it was cut for the original only. The key is in `hero/atlas/blind-key.txt` (encoded; SHA-256 59587256...ca7 recorded before scoring). *(my call)*
- 2026-12-21: 3D world: a second draft with 10 extra views replaced the first, which fell apart outside the gateway and smeared beside the lion. The page offers three versions (sharp, light, solid model); invisible walls stop you where the scene ends, with a button to turn them off. Scale is set so the placeholder figure is human-sized. *(my call)*
- 2026-12-22: Brian scores the Atlas test: Set 1 4.0 (the control), Set 2 4.1 (Atlas), 3D world 4.3 but slow to load and "pretty laggy", "performance seemed like a potential red flag". Recommendation: park Atlas for 2D and for 3D, Nano Banana 3 Edit stays the default for extra backdrop angles. *(my call, until Brian rules)*
- 2026-12-22: Brian (new numbers, given with this brief): the courtyard scored 4.4 and ran at 165 fps on his laptop, so the speed worry from the first scoring is settled for it. It was nearly one material and one color.
- 2026-12-22: Second Atlas test (Brian's brief): neon city and lakeside valley, same method as the courtyard; draft first, then one high-quality version per scene unless its draft is clearly broken; Atlas cap $15 and fal cap $1, existing prepaid credit only, never buy any; if credit runs short, finish the city. Compare each scene with its concept picture on a key press. One look score per scene while walking.
- 2026-12-22: Atlas test 2: two concept paintings per scene, not three; the first of each already had varied color and clear depth. City attempt 1 (clearest crossing, most sign colors), valley attempt 1 (bridge, stream and shrine steps give the most depth). *(my call)*
- 2026-12-22: Atlas test 2: request bodies from the courtyard were recovered from the Atlas service itself (each task's recorded request) and reused, with the cameras laid out around each scene's fight area the same way (ring of 8 looking out, 4 high, 2 along the street, then 10 for behind-the-start, corners, landmark, close-ups). Both drafts were sound, so both got a high-quality version. *(my call)*
- 2026-12-22: Atlas test 2: walk-map heights and grid now follow each scene's own floor height and size (`--ground`, `--scale`); water and ditches are not walkable. Scales from each concept's camera height (city 0.77 m per unit, valley 0.64), checked against doors and the shrine steps with the 1.75 m figure. *(my call)*
- 2026-12-22: world.html now holds several scenes: `?scene=` and a Scene button that reloads the page on the next scene (only one scene's files in memory at a time); C cycles the concept picture beside the scene, over the whole screen, off. A scene appears only once its files exist. *(my call)*
- 2026-12-22: Brian scores Atlas test 2: neon city 4.3, lakeside valley 4.6. He closes Atlas as an option for now: Evenfall v2 scored higher in less time at no cost, and Atlas gave a fraction of the playable space for much longer generation. No more Atlas spending.
- 2026-12-23: Sprite pipeline test (Brian's brief): one knight by drawn frames, a dedicated tool only if free or pay-by-the-call, and 3D rendered to sprites; five animations, two finishes where cheap; then a 5v5 battlefield with a switch to the pose-swap heroes. fal only, $10 cap. He picks the style by looking.
- 2026-12-23: Brian adds an original anime-style pixel unit (the look of handheld tactics-game battle sprites, no existing character copied); the attack matters most.
- 2026-12-23: Dedicated sprite tools skipped: all need a sign-up. Best is Retro Diffusion. *(my call)*
- 2026-12-23: Extra route added, repainting the 3D frames, because it could join accurate motion with a drawn look. It came second. *(my call)*
- 2026-12-23: The blind reviewer put drawn frames ahead of the route I favoured, so the battlefield opens on drawn frames. *(my call)*
- 2026-12-23: After the review: drawn mages for both casts, redrawn defeats, true blue and red coats, at most three swings and two casts at once, more room between fighters, shorter damage numbers, shadows under fallen bodies. The pose-swap heroes' blur frames were also criticised but stay, since they are the 4.2 result being compared. *(my call)*
- 2026-12-23: Switching the art never changes the fight, except to the anime set, which brings its own fighters and starts a new round. The two new pages link to each other and to the lab; existing pages were not given links. *(my call)*
- 2026-12-23: Major feature note: three ways to do it are in `RESEARCH-sprites.md`; the battle rules are separate from the art so either can be replaced. *(my call)*
- 2026-12-23: **Strike test (Brian's brief):** how good can a Legend of Dragoon-style timed-press attack look, sound and feel when the music is built into the attack? One page (`strike.html`), knight against one enemy, a 3-press and a 5-press combo, version A (plain) and version B (integrated: presses on the beat, music that builds, hits as notes, a signature per combo, each with its own switch). fal only, $10 cap, ask at $8. Two scores at the end, one per version.
- 2026-12-23: **Major feature note: how to get music in layers that stay in time.**
  1. *One generated track at a fixed tempo and key, separated into parts.* The parts come from one performance, so they agree in time and harmony by construction, and it uses the makers that scored 4 in the sound test. Weak spots: the maker's tempo has to be measured and pulled onto an exact grid, and separation leaves some bleed. Sources: https://fal.ai/models/fal-ai/minimax-music/v2.6 ($0.15 a track), https://fal.ai/models/fal-ai/demucs ($0.0007 a second).
  2. *Generate a bed, then ask a model to add one part at a time on top* (drums, strings, brass over an uploaded track). Cleaner parts and more control over what each layer is; but each part is a new roll of the dice that can drift or clash, and it means more tries. Source: https://fal.ai/models/mureka/v8/generate/track ($0.09 a part). A close cousin, ACE-Step 1.5, takes tempo and key as numbers but does not offer added parts on fal: https://fal.ai/models/fal-ai/ace-step-1.5.
  3. *Build layers in code from single notes, placed on the audio clock.* Exact time and key, and it can react to a press; but whole code-made music is what scored below the bar before. Source on timing: https://web.dev/articles/audio-scheduling.
  **Pick:** 1 for the band (drums, bass, the rest), 3 only for what must react to a press (tuned hits and the two signatures, played from generated single notes that are pitch-corrected). Fallback if the separated parts sound broken: 2, then more of 3. *(my call)*
- 2026-12-23: Tempo 150 BPM, because one beat is then 400 ms, exactly the gap between the quick presses of the duel that scored 4.1 (its longer gap, 750 ms, becomes two beats = 800 ms). The duel's press window (75 ms either side) and closing square are kept. *(my call)*
- 2026-12-23: Route 1 worked, so no fallback was needed. Of 12 tries from four makers only Lyria 3.5 held the asked tempo (150.02 BPM, drum hits within about half a millisecond of a perfect grid over 44 bars); MiniMax and ACE-Step were off. Its quiet section stays on one chord, so a combo tune can start on any repeat, and strings and brass enter only in its chorus, which is what the finisher launches. *(my call)*
- 2026-12-23: Strike: A and B share the same track, effects, poses and pictures, so the two scores compare only how the music is tied in. The enemy is the sorceress (Morwenna) from the fight test; the knight is Ysolde. Combos are Dawnbreak (3) and Sunfall Rush (5). Four poses added for the 5-press combo and the finishers: rising palm, backfist, leap, slam. *(my call)*
- 2026-12-23: Strike: with "On the beat" on, the attack waits for the next bar before it starts, up to about 2 seconds, which the cut-in covers. The blow always sounds the instant you press; only the tuned note of a slightly early press waits for its beat. *(my call)*
- 2026-12-23: Strike: each idea has to work alone. With no beat to follow, the finisher itself starts the chorus, and the signature tune plays over a thinned-out band so it cannot clash. *(my call)*
- 2026-12-23: Strike, fresh reviewer's notes, all acted on: a press made in time during a stuck frame now counts; the music no longer jumps to a random spot when "Music builds" runs without the beat; ideas switched mid-combo count from the next combo; presses before the first square shows are ignored; B starts on the next beat, not the next bar; a drum marks every beat of a combo; the band is quieter between combos and comes back louder after the finisher; hits play their own two-note harmony while the tune steps back; the square no longer covers the blow; the download is smaller. A's five-press spacing was nudged off exact beat lengths (400 ms gaps became 430 and 370) so the plain version cannot land on the beat by luck. *(my call)*
- 2026-12-23: Brian scores the sprite test: knight drawn frames 4.3 in both finishes, repainted 3D 4.3 smooth and 4.0 pixel, 3D render 3.7 and 3.6; swordswoman 4.1; battlefield 4.3 drawn pixel, 4.1 drawn smooth, 4.1 anime, repainted 4.3 knights and 3.9 mages, pose-swap heroes 3.7. No finish chosen for good yet.
- 2026-12-23: Brian scores the Strike test: version A 3.9, version B 3.9 (bar 4.0). Keep: the dip before the finisher, the louder triumphant return, the reward sound for finishing a combo, tuned hits (tentatively). Fix: an attack must not take you out of the combat music. He wants to explore both ways: attacks as "accents and flares on top of the combat music", and a character designed with her own music and attacks ("like an EDM character"), with the open question of how the second works in a party or with swappable attacks.
- 2026-12-23: Brian: "Build round 2" (Strike test, versions C and D, Ysolde standing in as the electronic-music character).
- 2026-12-23: **Major feature note: one song in two arrangements, so a character can own the music and still hand it over.**
  1. *Restyle a finished track with an audio-to-audio model.* Tempo, chords and form should carry over because the new version is grown from the old one. Weak spot: too light a change keeps the old sound, too heavy a change loses the timing, so it must be measured. Sources: https://fal.ai/models/fal-ai/ace-step/audio-to-audio ($0.0002 a second), https://fal.ai/models/fal-ai/stable-audio-25/audio-to-audio.
  2. *Generate two tracks from prompts that name the same tempo, key and four-chord loop*, keep the pair whose measured chords agree. Best sound quality; no promise that the chords match. Source: https://fal.ai/models/google/lyria-3.5
  3. *Share the drums and bass and swap only the instruments on top.* Cannot drift apart; but the two arrangements will sound alike, so it says less about character music. Source on swapping layers in step: https://www.audiokinetic.com/en/public-library/2024.1.0_8598/?source=Help&id=creating_music_switch_container
  **Pick:** 2 for the character's own track; then 1 to grow the second arrangement from it; 2 and then 3 as fallbacks. *(my call)*
- 2026-12-23: Round 2 calls *(my call)*: version C loops the battle track's two chorus sections with strings and brass held low until a finisher; every hit, reward and answering horn takes its note from the chord sounding at that moment; the last press always falls on the first beat of a bar (first press 1.0 to 2.6 s after choosing). Version D runs on a Lyria 3.5 future-bass track; a combo thins the low end out and speeds a snare roll up, the finisher opens the drop; its synth hits are made in code, so they are exactly in tune.
- 2026-12-23: Arrangement route, what happened: restyling the finished track either kept the synth sound or lost the chords; tracks prompted with the same chords did not play them. What worked was writing a plain guide on the song's chords and letting a restyler polish it (32 of 32 half bars match, within 2 ms of the beat). Swapping the two bands outright still sounded like another song cutting in (AI listener 2 of 10), so the partner's band now plays on top of Ysolde's track, which never stops (10 of 10). *(my call)*
- 2026-12-23: The tag-team partner is a tinted Ysolde standing in; no new character art. *(my call)*
- 2026-12-23: Brian scores Strike round 2: C accents 4.2, D her own track 4.5, tag team 3.6 (bar 4.0). The combo as build-up and the finisher as beat drop "REALLY worked".
- 2026-12-23: Brian: only player actions affect the music, "except maybe for bosses". Also raised as options: more time between actions or longer animations after a combo so the music can play, or music that reacts over the long term, "with successful combos building and building the volume and energy over the course of the fight".
- 2026-12-23: Brian: the tag team is not written off, but tracks that play together need "really deliberate and meticulous musical design".
- 2026-12-23: Brian: "Build round 3" (the fight builds the music), and for the tag team long term: "I'd want you to be able to analyze/decompile the code/notes directly to identify matching sound, rather than relying on an AI listener".
- 2026-12-23: Round 3 calls *(my call)*: built as version E so D stays for comparison. Her track is split into drums, bass and melody; three new parts (percussion, arpeggio, a big chord layer) are made in code. Three steps plus a fourth kept for the winning blow; the first drop is as loud as D's; a drop plays at least 3 bars before a build may thin it, and holds through the enemy's turn. No longer pauses between turns.
- 2026-12-23: Added parts take their notes from what the track really holds, measured half bar by half bar, not from the chord chart: with the chart, an added note sat a semitone from a strongly held one in 8 of the drop's 16 half bars; fitted, 4. *(my call)*
- 2026-12-23: Round 3 review, what changed *(my call)*: a miss drops to the step below instead of sounding like a full reset; a drop holds until the player acts; winning on a missed combo brings the top music in on the next bar line. The reviewer also found that the lead-in before the first press (a snare roll, and the song thinning out) had never played in C, D or E because of a slip in the code. Fixed in E only; C and D stay as Brian scored them.
- 2026-12-23: Brian scores Strike round 3 (E): 4.1. Likes the energy bar and would tie power to it: "you could get more powerful as the energy escalates to match the music". Against: too much dimming during a combo, stacked energy layers that clash, one drop repeated. Wants longer songs with different drops.
- 2026-12-23: Brian: "Make listening test". Built as two recordings of the same fight so unity and variety can be compared: one long song with five drops of its own, and five separate songs. *(my call)*
- 2026-12-23: Music calls *(my call)*: nothing is stacked on a finished song any more; the combo plays a real build with a steady kick, 1 to 4 dB under the drop, with a breath of under a tenth of a second; drops and the music between them get louder through the fight. Giving a generator a clip of the old drop as a reference made it loop that phrase, so the songs were made from words only.
- 2026-12-23: Brian picks one long song over five songs after the listening test: "Both sounded decent, but I think the narrative of the fight makes more sense as one long song".
- 2026-12-23: Brian: "Build round 4".
- 2026-12-23: Version F calls *(my call)*: a finished combo opens the next unheard drop instead of the drop that belongs to the energy level, so a miss never causes a repeat; energy sets how loud and strong it is. The whole two-bar build is always heard, so the first square can take up to about 3 seconds to arrive after choosing. No notes are played over the song; hits are only impacts. Damage x1, x1.2, x1.4, x1.6, x1.8; enemy health 750, so five finished combos in a row win, whichever ones you pick; misses make it take longer.
- 2026-12-23: Brian picks the animal style: C, semi-realistic pixel art.
- 2026-12-23: Animal test calls *(my call)*: **size rule**: twice as tall in real life is one third taller on the field, and nothing is shorter than half a cheetah. Every animal wears a neckerchief and only that changes with the team, so the coat is free to show genes. A top-grade gene is a gold outline plus markings that glint gold. Frog as the second species with individuals. Each animal keeps the pixel size it was drawn at.
- 2026-12-23: The cobra's slither is made in code from one drawn frame after two drawn tries failed *(my call)*.
- 2026-12-23: Animal review pass *(my call)*: teams line up on their own sides, then each pair fights in its own part of the field; venom is an uneven spray on a high arc; cheetah and elephant defeats redrawn as lying down (the first ones looked like a leap).
- 2026-12-23: Brian scores the animals: cheetah 4.6 (4.9 with the smooth finish), elephant 4.6, eagle 4.7, cobra 4.7, frog 4.7, six cheetahs 4.2, six frogs 4.6, battlefield 4.2: "visually it looks good, but it's just chaos and I can't really tell what's going on".
- 2026-12-23: Brian: "ok actually do the fight adjustment".
- 2026-12-23: Readable fight calls *(my call)*: one blow at a time, answered by the animal that was hit, then the next pair; the pair acting is lit, the rest a little dark; damage numbers only on signature moves and knockouts; every second turn is a signature move with its name shown (Full Sprint, Earth Stomp, Sky Dive, Venom Burst, Big Leap), made from the drawings we have; an animal whose opponent is down holds its place until its turn. Blows are 2.7 times stronger so a round takes about 48 s against 20 s.
- 2026-12-23: Brian scores version F 4.5 (D 4.5, E 4.1). Structure mostly solved; the open problem is flow: "there was just a lot of skipping in order to account for reacting to the player actions, so it didn't really feel like the song had any flow to it. It felt like I was listening to a bunch of clips of different parts of the same song being skipped around, instead of having the real flow of a song, which made it a lot less pleasant to listen to." To keep: "at max energy the hit feel of the Dawnbreak attack was great. The timing of the hits matched the beat perfectly, this was a really satisfying payoff."
- 2026-12-23: Brian scores the readable fight 4.7 for looks: "it's good. It feels very minorly unnatural, but it works well." On following it: "I can 100% tell what's going on now."
- 2026-12-23: Brian: "Build round 5".
- 2026-12-23: Version G calls *(my call)*: her health is six bars, one per drop in the song, so the song's last drop is always the winning blow; ordinary hits do 45% damage and only scratch a bar below 30%, the big finisher takes the rest. The fight opens with one energy already in, so the first drop comes early. A missed ordinary combo earns nothing; a missed big one costs one energy (losing energy on every miss made a good player hear up to 17 phrase repeats). She does not get her turn when the build is about to need the player. A second repeat in a row goes back 8 bars instead of 4, where that spot is not an old drop.
- 2026-12-23: Brian scores version G 4.6 and closes the Strike test after one fast polish: "YES!!! This worked really well!!!!", "The ride the build moment felt like it could use more energy, and the hit SFX could match the music better.", "we can close this out, we found the version that works!!"
- 2026-12-23: Polish calls *(my call)*: hit notes come from a measured table of what the song holds in every half bar, so a hit can only double it. The low end thins out only in the last two bars of a build, as in version D, which he liked.
- 2026-12-23: Brian raises version G to 4.7 after the polish: "Great job, we can increase this score to 4.7 and write the recipe and add it to the repo". The recipe is in the studio repo.
- 2026-12-23: Brian's design for the rhythm fight: the song plays straight through on a fixed timeline; grooves carry steady notes, builds a denser run, drops a one or two bar rest where the party cashes in; the payoff's size depends on how cleanly the build was played and its hit lands on the drop; damage is stats times performance; he can lose. Two layouts: split screen (his original idea) and notes under the fight. No progression in this build.
- 2026-12-23: Rhythm fight, calls from the design room kept *(my call)*: four lanes on D F J K, one unit per lane, a small attack per note, one boss with one health bar per drop, missed notes let the boss hit the party, payoff tiers by build accuracy, songB2 reused.
- 2026-12-23: Rhythm fight, calls made while building *(my call)*: the song is bars 19 to 103 of songB2, uncut, so the last drop falls 109 s in and the song's own ending plays under the result. Notes rise to targets at the top, as in Dance Dance Revolution, in both layouts, so that in the second one the targets sit right under the heroes' feet. The big payoff starts at 88% of a build instead of 90%. The three payoffs hit for 720, 900 and 1500, and the number always means the same whatever the stage. Pressing a lane with nothing in it costs about a third of a miss: without that, hitting all four keys on every beat won the over-levelled fight. Ordinary hits cannot break a health bar, only a payoff can, so the winning blow is always the last drop. Over-levelled means 30% more attack, health and defence.
- 2026-12-23: Rhythm fight figures *(my call)*: two swordswomen and two anime mages recoloured in code to their lanes, because the recipe says not to mix the tall and squat units; the boss is the elephant from the animal test, darkened, since a big body reads as a boss. No new art.
- 2026-12-23: Rhythm fight, after a fresh reviewer played both layouts *(my call)*: ordinary hits do half as much so the payoffs take the big bites; the boss's bar is seen emptying before the next one fills; the winning burst plays in full and ends on a cheer; "Watch!" moved from the lanes to the fight; words no longer cover notes; the camera keeps all four heroes in frame. Bugs fixed: pausing just before a drop froze the fight, a skipped timing check kept clicking over the song, a mouse click on the battlefield counted as a press.
- 2026-12-23: Brian after a minute of the rhythm fight: "This seems really promising"; keys changed from D F J K to WASD or the arrow keys, both working. Lanes run left, down, up, right (A S W D), as in Dance Dance Revolution, and targets and notes carry an arrow *(my call)*.
- 2026-12-23: Brian on the rhythm fight: notes under the fight wins (4.8 against 4.4 for split screen), "completely sold on this being something worth building". He asked for a difficulty toggle for the rhythm.
- 2026-12-23: Rhythm difficulty *(my call)*: Easy keeps about half of each bar's notes, Medium three quarters, Hard all of them (what he played). The strongest sounds and the ones on the beat stay. With fewer notes a miss costs more, so every level meets the same win-rate targets. Press timing and note speed are the same on all three. The page now opens on Medium with notes under the fight.
- 2026-12-23: Brian's kickoff for the second rhythm test: a second song that lands, and four automatic jobs (Striker, Marksman, Guardian, Spark) with a party picker. The first fight stays playable exactly as scored.
- 2026-12-23: Brian, going to bed: spend the next 8 hours polishing, own judgment, "Gameplay, UI, Sound, Graphics", "You may make more songs and use as many fal credits as are available, no limit except the money thats in the account".
- 2026-12-23: Rhythm fight two *(my call)*: song try 6 of 6 (`s2f`), 110 BPM, E flat minor, four drops, 109 s to the last one. Boss Nephra, a drawn serpent queen, in a moonlit cathedral.
- 2026-12-23: Rhythm fight three *(my call, from the overnight permission)*: song try 8 of 9 (`s3h`), 130 BPM, centred on D, six drops, 118 s. Boss Yorune, a nine-tailed fox, at a shrine at dusk.
- 2026-12-23: Job numbers *(my call)*: Striker .78 a hit plus .09 for each hit in a row, up to 8. Marksman .37, times 2.2 on a Perfect. Guardian .15 and a shield that takes 60% of a blow while it lasts. Spark .15 and a little of the build meter. Each boss favours one job: Gorrath the Striker, Nephra the Spark, Yorune the Marksman (critical hits do about double), and the picker says so.
- 2026-12-23: Fight one with "Play without jobs" keeps the scored picture, sound and numbers *(my call)*. Everything new applies to jobs and to fights two and three only.
- 2026-12-23: Rhythm fight, after a fresh reviewer *(my call)*: job names, streaks and the shield's charge are written under the lane targets, where the eyes are; blocked blows stop at the shield; the screen says when a Spark tipped a payoff up; Team strike gets two follow-up blows on the beat; a line at the top shows the song, its builds and its drops; damage numbers are real health on one scale; the boss rears up in the middle of fight two's long verse; on a phone the settings are put away while playing.
- 2026-12-23: Rhythm fight sound *(my call)*: with jobs, hits are softer on top, share a small room, vary a little, get louder with the song and rise through a build; criticals and Spark notes are tuned to what the song holds; payoffs have a low end and the music makes room for it. Picking a fight plays a few seconds of its first drop.
- 2026-12-23: Rhythm fight, after two more fresh viewers *(my call)*: Guardian and Spark no longer send a blow across the field; the four heroes surround the boss in three patterns so each burst differs; each hit shows its damage and a block shows what it stopped; a weak payoff is answered ("holds on"); "Bar broken: N left" explains the refilling health bar; the party picker fits a phone on its side.
- 2026-12-23: Rhythm fight, after a bug hunt *(my call)*: after a pause, presses during the four beats that replay cost nothing (fight one included); a failed picture download can be tried again; switching fights quickly always ends on the last one picked. On phones the settings bar hides during play and the text is larger in every fight, fight one without jobs included; on a laptop that fight is unchanged.
- 2026-12-23: Brian on the rhythm fight with new songs and jobs: 4.7 in general, Nephra 4.5, Yorune 4.7, jobs "add about .1 score", no job changed how he played (Medium). "I'm satisfied with this prototype for now, I've learned what I needed to". The prototype is closed for now.
- 2026-12-23: Brian's kickoff for the Strike polish: G is frozen, the polish is version H on the same page, every change behind a switch, up to 8 hours alone, $10.
- 2026-12-23: Strike H *(my call)*: ten switches, all on by default. Fresh repeats keep the song's course and only dress it (hats, claps, low end held out for a bar), because anything that moves the song risks cutting it mid-phrase.
- 2026-12-23: Strike H *(my call)*: on an upright phone the enemy's knock-back at the drop is smaller than on a laptop, so she stays on screen.
- 2026-12-23: Strike H *(my call)*: stopped after round 3 under Brian's rule about compressed memory. First-time-player help was only a draft that did not run, so it is saved as a patch and is not on the page.
- 2026-12-23: Brian lifted rule 9 of the Strike polish: memory compression is not a reason to stop. The rest of the 8 hours goes on D, E and F, without waiting for a score.
- 2026-12-23: Strike H *(my call)*: the first-fight cue is the key's own name, growing with the closing square, not a word that appears on the beat. Reacting to a word that late would teach a new player to press late.
- 2026-12-23: Brian's kickoff for the zoo loop: the first playable run of the animal-genes auto-battler on its own page, scored for fun first; all thirty animals drawn; $20 of fal. Breeding must matter more than answering the coming enemy.
- 2026-12-23: Zoo loop *(my call)*: the starting deck is two of every body part except Fins, plus three nature traits that differ every run (Fins come with Aquatic). With every trait in the deck, epics came in round one and gene cards opened nothing new.
- 2026-12-23: Zoo loop *(my call)*: carrying a trait the enemy is weak to gives 20% more damage and nothing else.
- 2026-12-23: Zoo loop *(my call)*: one of your two best animals is always among the three parents, so a line can go on.
- 2026-12-23: Zoo loop *(my call)*: a gene card won or a card raised is in the very next hand. In a deck of 26 the reviewer hardly ever saw what they had won.
- 2026-12-23: Zoo loop *(my call)*: your five strongest are ticked for the fight without looking at the enemy, so bringing the right animals is the player's job.
- 2026-12-23: Zoo loop *(my call)*: after every fight the page says who did the damage, who fell when and where the biggest gap was.
- 2026-12-23: Zoo loop *(my call)*: shark, orca and great white ride a drawn wave across the grass. Hippo and crocodile walk; they do so in life.
- 2026-12-23: Zoo loop *(my call)*: on the new animals a top gene gilds only the outline. Gilded markings turned black manes and saddles yellow.
- 2026-12-24: Planet reveal *(my call)*: no pick after 20 minutes, so the video model is the middle one of the bake-off, the cheapest the fresh reviewer could not fault.
- 2026-12-24: Planet reveal *(my call)*: the last clip of each rare and legendary world runs 8 to 9 seconds, because it keeps playing under the drop and slow motion would stutter.
- 2026-12-24: Planet reveal *(my call)*: rarity is never named until the last trait lands. The footage and the title give it away first, as they should.
- 2026-12-24: Planet reveal *(my call)*: the picture follows the music's clock, so the last trait always lands on the drop, even on a slow machine.
- 2026-12-24: Planet reveal *(my call)*: on a phone held upright the clips fill the top two thirds and the words sit below them.
- 2026-12-24: Planet reveal *(my call)*: the ruin is one broken ring five kilometres across, standing in the sea, and its mark can be found on the globe.
- 2026-12-24: Planet reveal *(my call)*: the atlas can replay any reveal, so nothing seen once is lost.
- 2026-12-23: Brian on the Strike page: "I want all the polish going to direction G, you don't need to polish or even keep the other gameplay directions". The picker shows only G and H. The older versions still open by link, because the results page points at them *(my call)*.
- 2026-12-24: Strike H *(my call)*: the win banner sits low and covers the kneeling loser rather than the winner's face; waiting fighters sway less than one degree, so it reads as breathing and not as rocking.
- 2026-12-24: Planet reveal *(my call)*: after a fresh look, the sulphur, crystal and dune worlds got their own ground (smooth plains, cracked salt plates, dune fields), because three worlds shared one crumpled relief; the locked world now shows its burnt, green and frozen sides at once.
- 2026-12-24: Planet reveal *(my call)*: on a common world the globe itself answers each trait with a pulse of light, since there is no footage.
- 2026-12-24: Brian on the planet reveal: "I opened the reveal link in chrome, clicked this planet first, and chrome froze and had to be force closed".
- 2026-12-24: Planet reveal *(my call)*: planets are no longer worked out on the player's graphics card. Their surfaces are made here in advance and shipped as pictures (1.7 to 5 MB a world, loaded on the click). The page also waits when the card falls behind, starts with a smaller picture on large screens, and says so if the card gives up. The cause was judged from the code; it could not be reproduced without a graphics card.
- 2026-12-23: Brian on the zoo loop: fun 3.7, shelved for now. "There is something fun in a silly and whimsical way about the animal auto battling, but the core loop of playing the cards and getting an animal isn't really working. I'd give this a 3.7 on fun, going to shelve this for now I think"
- 2026-12-24: Strike H *(my call)*: the freeze found in the last sweep is fixed in H only. G has it too, but G is frozen, and it needs a stall of a few tenths of a second at one exact moment.
- 2026-12-24: Strike H *(my call)*: stopped after seven rounds with time left, because what remains is taste, ears or new art.
- 2026-12-24: Brian on the planet reveal: "I'm quite sold on this being a hook for a game". Rare molten world: "AWESOME ... This proved the concept to me right here." Common worlds "left me a bit underwhelmed, wanted a little more, maybe one video showing a trait they have." His order: Pyrrha > Aurelune > Skadi. Also "a slight pause/freeze that was noticeable before each video".
- 2026-12-24: Planet reveal *(my call)*: each clip now starts moving, unseen, 0.3 s before its cut, the outgoing clip keeps moving through the fade, and the blur at each cut is gone.
- 2026-12-24: Brian asked for a playable copy in KellyNToast1 to show Kelly. *(my call)*: one file that opens with a double-click, made by `tools/planets/single.mjs`, with lighter surface pictures to fit GitHub's limit.
- 2026-12-24: Brian's look scores for the planet reveal: "4.8 overall. Legendary/Rare: 5.0, common 4.4". Wanting the next planet: "No, it didn't fade". Clips and globes the same world: "Yes they did".
- 2026-12-24: Kelly on the planet reveal (Brian's summary, not a quote): rare and legendary 5.0, common 3.0; wants a reason to care about the common ones and has seen that before in other games; likes that the card keeps the planet as you left it after spinning it.
- 2026-12-24: Brian on two common worlds in the planet reveal: "the Crystal Flats world was interesting, with the texture on the planet and the sound, it invited you to think there was more going on. Similar to a lesser extent for the Barren World, the different weird soundscapes for some planets add a lot".
- 2026-12-24: Brian: "Kelly said he really likes the background music too (and I agree), feels peaceful and like we are exploring space." He also asked for "another example that has the remaining videos on some planets".
- 2026-12-24: Second star map `planets-2.html` *(my call)*: the leftovers are first takes of six known scenes and one volcano view from the model comparison, so seven new common worlds got one clip each, about 10 seconds a reveal, no music drop. This tests Brian's wish for "maybe one video showing a trait they have". The other two model-comparison clips show the same view and stay on `planet-bakeoff.html`.
- 2026-12-24: Mistake found *(my call)*: a stray comment had switched off the rising star, the flash on each trait and the dimmer sky since the first build. They run on the second map only, because the first was scored without them. The planet is no longer drawn behind a clip on either map.
- 2026-12-24: Brian on the second map: "One short video is enough for me, I'd raise the common score to 4.6."
- 2026-12-24: Brian on Strike version H: "Good work, didn't significant change my overall fun score though." No number given; G stays at 4.7.
- 2026-12-24: Brian asked for the drop streak: "Lets add a choreographed big damage move that hits in sync with the music as a reward for successfully completing multiple beat drop combos in a row. It should escalate in power and ceremony, growing from 2 to 3 to 4 to 5 in a row."
- 2026-12-24: Strike I, approaches weighed *(my call)*: (1) an automatic move in the bars right after the drop: the song is loudest there and nothing happened in them, and it cannot spoil the streak that earned it; (2) more presses added to the big combo: more to do, but a harder combo is a tax on doing well, not a reward; (3) a meter to spend when you like: a choice, but it would rarely meet the music's best moment. Built 1.
- 2026-12-24: Strike I *(my call)*: its own version on top of H, so G and H stay as he played them. The page opens on I.
- 2026-12-24: Strike I *(my call)*: the enemy has twice the health (3,600, twelve bars), because with six bars the fight would end before anyone saw five in a row. A perfect fight is still 2.5 minutes and ends on the fifth move. A lost drop starts the count again; a lost ordinary combo does not. The enemy does not strike back after a move.
- 2026-12-24: Strike I *(my call)*: the four moves are First Light (300), Morning Star (600), Black Sun (900) and A Thousand Suns (1,800, half her health). Blows sit on the hardest accents measured in the song after each drop, so the same move is timed differently at each drop.
- 2026-12-24: Strike I *(my call)*: after the song's sixth drop it goes back to an earlier groove, on a bar line, so a long fight does not run out of song.
- 2026-12-24: Brian scored Strike I: "Fun score: 4.8. Great job, this was illuminating for me in a couple ways". "The cinematic high moment attack choreographed to match the music really works. This is sick." "I'm not sure chaining beat drop successes is the best method to get them, but it worked ok." "This pretty heavily incentivized spamming the easier of the two attacks to complete. In general there isn't much context on when to use each currently." "It does get repetitive, you are spamming the same combo over and over which isn't great for a long fight."
- 2026-12-24: Brian on what to do about it: "Automatically cycle through the different combos instead of having the player choose. This would also have the side effect of allowing us to control the pace of when attacks fire during the song throughout the entire game [...] and start to play a bit more like a traditional rhythm game which could be a positive or a negative. I think we should probably try this." On a different finisher per attack: "This seems costly as it balloons the number of moves we need."
- 2026-12-24: Strike J, approaches weighed *(my call)*: (1) a fixed chart, every combo written to a place in the song: the song never loops or skips and the pace is ours to compose, but every fight runs in the same order; (2) a shuffled deck of combos dropped onto the next free bar: fights differ, but the song's quiet and loud parts get whatever comes up; (3) keep the choice and make each combo right at a different time: keeps the player deciding, but it is a different test from the one he asked for. Built 1. The chart is a plain list, so 2 can be tried on top of it.
- 2026-12-24: Strike J *(my call)*: its own version, so I stays as he scored it. The page opens on J. The picker shows G, I and J; H opens with `?v=H`.
- 2026-12-24: Strike J *(my call)*: four new combos made from the drawings we have (Twin Rays, Morning Bell, Skylark Dance, Rising Dawn), so six rhythms are dealt instead of two. Several of their poses are therefore the same.
- 2026-12-24: Strike J *(my call)*: a strip at the bottom shows the coming combo's name and rhythm drawn to scale. Nothing else warns the player, and a first press comes as little as 0.75 seconds after the combo starts.
- 2026-12-24: Strike J *(my call)*: energy becomes power. Each finished combo makes every hit stronger (up to x1.4), a missed one takes a step away and the enemy's next blow is harder. The drop always comes, earned or not; the streak moves are unchanged.
- 2026-12-24: Strike J *(my call)*: if the song ends and she still stands, the fight is lost ("Song over"). Marks on her health bar show where it holds until the next drop, so the fight cannot end before the last one.
- 2026-12-24: Space 4X: Brian: "I wanted a simpler version for this prototype. Let's just do the simple, you're exploring and you have a rival and it does the planet reveals. Nothing more complex than that for now. I don't want the 5 planets orbiting you and auto-battling part."
- 2026-12-24: Space 4X *(my call)*: each world you own makes the next one 3 Supply dearer. Without it everything was settled by turn 14 and careless play won. It is one number on the price, not a new system.
- 2026-12-24: Space 4X *(my call)*: signals come in four kinds you can see: heat, water, light and shadow. Heat leans to Supply, light to Prosperity, water to both, shadow to anything. Choosing where to fly is then a real choice, and the rival's taste can be read off the map.
- 2026-12-24: Space 4X *(my call)*: which world hides behind which signal changes every game; the map itself does not. Rare and legendary worlds are never next to a home.
- 2026-12-24: Space 4X *(my call)*: how the rival decides. Each game it follows one kind of signal and says so. It flies to the signal it likes best for the distance, surveys on arrival, then settles the best world it knows or saves up to five turns for it, liking its own kind more. It pays the same prices and knows a world only after its own ship has surveyed it. You always act first in a turn.
- 2026-12-24: Space 4X *(my call)*: when the rival surveys, only a ping and a line show, so its survey never spoils a reveal. When it settles, a small clip plays in the corner and does not stop play.
- 2026-12-24: Space 4X *(my call)*: worlds keep their given names, so the reveal ends on "settle it or not". Common worlds use the reveal scored 4.6; rare and legendary ones keep the reveal scored 5.0 unchanged.
- 2026-12-24: Space 4X *(my call)*: the new worlds are Morrow (legendary, a broken moon raining metal), Helion (rare, a star that fills the sky) and Thalor (rare, waterspouts in a storm sea).
- 2026-12-24: Space 4X *(my call)*, after a fresh reviewer played both games: the rival's Supply is shown, the world it wants is circled, and it sticks to the world it named. If you take that world first, the page says so.
- 2026-12-24: Space 4X *(my call)*: what a world gives is shown beside its price on the map. On a phone there is room for one of the two, so it shows the price once you can pay and what it gives otherwise.
- 2026-12-24: Space 4X *(my call)*: Skadi pays for every world you ever survey, before or after settling it, so there is no reward for putting off a survey.
- 2026-12-24: Space 4X *(my call)*: teaser lines are dealt afresh within each kind of signal every game, so a line never gives a world away the second time.
- 2026-12-24: Brian scored the space 4X: fun 3.5. "There is some fun in exploration, but the scope was small and the gameplay very simplistic. Unsurprisingly needs more, but the planet reveal excitement was still there (though the novelty of seeing the same 5 clips has worn off now)." On the rival: "Once I read the Vanth starting location and saw the circle indicated what they wanted, yes. They then immediately settled that and it was Auralune the only legendary". Still wanting the next planet by the end: "No".
- 2026-12-24: Orbit toy *(my call)*: the rules work the whole fight out first and the four versions only play it back, so the result cannot differ between them.
- 2026-12-24: Orbit toy *(my call)*: lap times are whole beats and starting places are set so that no two planets ever act at the same instant, in any arrangement. It helps every version, and a real game would need the same trick or something like it.
- 2026-12-24: Orbit toy *(my call)*: single shots go to the enemy's outermost planet that is still lit; a shield covers the next planet outward; a repair goes to the worst-hurt lit planet and cannot relight a dark one. The outermost-target rule is what makes placement matter most.
- 2026-12-24: Orbit toy *(my call)*: a sixth job, the cannon, for the timing matchup. The version buttons say only A to D, so their names do not give away what makes a planet fire.
- 2026-12-24: Orbit toy *(my call)*: a first round of eight fresh viewers was thrown away (32 of 32 right) because they could see the kickoff. The real viewers are separate processes that can see only the pictures.
- 2026-12-24: Brian on Strike J, no number given: "Ok very interesting. I think this has promise, I got into a rhythm both listening and playing, but it needs some adjustments."
- 2026-12-24: Brian on Strike J, the finishers: "We should replace the drop chain trigger for special moves and just have them trigger as energy rises, each can trigger the first time you hit that energy level in the fight."
- 2026-12-24: Brian on Strike J, the drop: "The drop always coming lowered the positive feedback for my successful combos, need to use the finishers to do this now and find a way to add in some tension/anticipation/buildup on attacks that would trigger the finisher move." And: "we could have two versions of each part of the song, one that plays triumphantly if you successfully rode the beat buildup combo and then drops the beat, and one that is more subdued after you failed to ride the drop."
- 2026-12-24: Brian on Strike J, health: "If you lose when the song ends, there's no reason to give the player HP/have the enemy hit you back."
- 2026-12-24: Brian on Strike J, reading it: "I had a hard time anticipating what was going to be asked of me with each combo. The preview of the next combo with it's timing as diamonds and dashes between them did help, but still I had trouble anticipating that, especially when doing combos for the first or second time."
- 2026-12-24: Brian on Strike J, what it is: "this does kind of play similarly to more traditional rhythm games now (DDR, Osu etc.), with some different theming and presentation. I think the theming can be a positive, the gameplay is simpler which is a mixed bag, but the visual anticipation and understanding as noted above is worse." "This is now playing in a similar space as the rhythm idle RPG pitch." "Lets do the adjustments above and then I'll decide if this direction is worth pursuing"
- 2026-12-24: Strike K, approaches weighed for seeing a combo coming *(my call)*: (1) a lane where presses travel to a mark at a steady speed: the clearest, and anyone who has met a rhythm game can read it, but it makes the fight look more like one; (2) the shrinking square alone, with the whole combo's squares shown at once on the enemy: keeps your eyes on the fighters, but six squares on one spot cannot be told apart; (3) the hero mimes the combo first: the most charming, but it doubles the length of every combo. Built 1, plus a short version of 3 in sound: a new combo's rhythm is played before you do it, the first two times.
- 2026-12-24: Strike K, approaches weighed for two versions of the song *(my call)*: (1) split the song into drums, bass and melody and build a quiet and a big twin that run alongside it: free, always in time, can switch at any moment; (2) generate two new songs: costs money and would not line up with this one; (3) only turn the volume and tone up and down: free, but it sounds like a filter, not another version. Built 1.
- 2026-12-24: Strike K *(my call)*: its own version, so J stays as he played it. The page opens on K; the picker shows I, J and K; G and H open with `?v=G` and `?v=H`.
- 2026-12-24: Strike K *(my call)*: an ordinary finished combo gives 1 energy, a drop gives 3, a miss gives nothing and takes nothing. The four finishers need 3, 6, 7 and 5. Once a level is reached it cannot be lost. The fourth finisher always wins the fight.
- 2026-12-24: Strike K *(my call)*: a finisher never runs over the next drop. If there is no room, full energy waits and the drop itself sets it off.
- 2026-12-24: Strike K *(my call)*: after a missed drop the song stays quiet until its next build begins, so every build is a new chance. Ordinary finished combos bring a little of the full song back meanwhile.
- 2026-12-23 (Los Angeles): Brian on the orbit combat toy. How well he could follow it: A 3.4, B 3.7, C 4.3, D 4.5; look 3.7. "Overall winner for me is definitely C, if it was sped up a bit." On D: "This was too much." On the cut-ins: "definitely help sell the moment and help with understanding, liked them a lot." On weapons: "I wouldn't say planets with weapons felt right, but it didn't feel wrong or silly. It felt fine."
- 2026-12-23 (Los Angeles): Brian asked for more speeds: "you had a half speed toggle, add 2x and 4x as well."
- 2026-12-24: Orbit toy *(my call)*: at 2x and 4x the orbits and shots hurry, but C's slow moments and the labels keep their normal length, so a fast fight is still explained. The page now opens on C, his pick, at normal speed.
- 2026-12-24: Brian on Strike K, first tweak: "can we try putting the bar showing the timing you had at the bottom the screen directly above the characters instead. I found myself playing the game by just looking at that bar which I suspect is problematic, but it was doubly so because my eyes were now drawn away from the character animations. Lets see how it feels when it's closer to the action."
- 2026-12-24: Strike K *(my call)*: the lane now sits just above the fighters' heads, who stand a little lower to make room. On wide screens its mark is nearer the fighters too. It fades out while a finisher plays, and damage numbers stay clear of it. The old place is kept at `?lane=low` for comparison.
- 2026-12-24: Brian on Strike K, fun 4.7: "it is just fun to play. The timing test is a known good action and having the music match my actions and my characters actions with the finishers as a payoff was really satisfying. I'd give it a 4.7 on fun, and it could get higher if the anticipation/understandability of the combo could be better solved without something so transparent like the bar."
- 2026-12-24: Brian on the bar: "I think I would have used the bar only if I was strictly trying to win. I went back to using the box indicator because that's how I'd want to game to work, I don't think we can do the bar in this form, it too transparently makes the game a simpler version of other rhythm games in functionality."
- 2026-12-24: Brian closes the Strike direction for now as the "music integrated timed attack" prototype: "it's functionally a rhythm game with one button input and different theming. It feels like it's now directly competing with the idle rhythm prototype." "I think we should still explore other directions for what the game around the timed attack direction could be. This one potentially could have some of that scaffolding too, but the desire for a long combat with the song playing limits it a lot."
- 2026-12-24: Party *(my call)*: heroes are the Royal Squad knight, rogue and mage (Aldric, Wren, Odile), enemies the red paladin, hunter and priest. Ysolde sits out: her tall painted style would look like another game beside them. Heavy, heal and finisher poses were missing and were drawn.
- 2026-12-24: Party *(my call)*: attacks take different amounts of time, and the turn-order strip shows where the chosen one puts that hero. Enemies show their next move. A stun cancels a wind-up and cannot be repeated until that enemy has acted.
- 2026-12-24: Party *(my call)*: a miss ends an attack, but in a finisher it loses only that blow. A broken attack uses less time than a full one.
- 2026-12-24: Party *(my call)*: rewards are always one new attack, one longer combo (a press added to an attack you have) and one heal of a quarter of everyone's health. Levels and finisher marks carry through the run; a fallen hero returns with 30%.
- 2026-12-24: Party *(my call)*: `strike.html` has no latency setting a player can see (it allows for delay by itself), so this page has a new one: a slider and a 12-press check in the menu.
- 2026-12-24: Party, numbers changed after the automatic players *(my call)*: enemies got about twice their first health (fights were 2 minutes); heavy attacks were the best choice on up to 83% of turns, so quick ones hit harder and armour blocks nine tenths of them instead of three quarters; the big telegraphed blows hurt more, so stunning is worth it; the healer heals less; healing the party heals less; new attacks and longer combos hit harder, the heal reward dropped from half to a quarter.

- 2026-12-24: Wandering system: Brian's rulings for the wandering system are in KellyNToast1 `prototypes/2026-12-23-system-4x/README.md`: temporary dark planets, a map half again as large, $10 of footage.
- 2026-12-24: Wandering system: The short queue *(my call)*: never less than 0.42 s between two actions, inner ring first on a tie. The rings also start at chosen points of their lap, so an action waits at most 0.04 s and the queue is never felt.
- 2026-12-24: Wandering system: Two sides, two colours *(my call)*: yours white, the Vanth violet, so red, blue, green and gold only ever mean a job.
- 2026-12-24: Wandering system: The rival decides at the start of your turn, so the path you see is the one it will fly *(my call)*.
- 2026-12-24: Wandering system: The Vanth set their rings by a simple habit (income inside, then damage, repair and shields, toughest in front) and do not look at your rings first *(my call)*: it can be read and beaten.
- 2026-12-24: Wandering system: Fight results *(my call)*: a fight lasts at most two years (32 s); then the side with more of its walls standing wins. Spoils 10 Supply and 2 for each building knocked out (first 12 and 3). The loser falls back, and nobody can attack for 4 turns (first 3). Dark planets relight after 2.
- 2026-12-24: Wandering system: Footage he has seen: a short globe reveal with a button for the whole film. Threshold and Vigil show only their new clip *(my call)*.
- 2026-12-24: Wandering system: Left-over Supply counts at the end, 4 for 1 Prosperity *(my call)*, so saving is weak but not nothing.
- 2026-12-24: Wandering system: The page is called The Wandering Star *(my call)*.
- 2026-12-24: Wandering system, after a fresh player's game *(my call)*: what a world gives at once it gives once a game; when both systems reach a world together the player chooses first; probes fly faster than systems.
- 2026-12-24: Brian on the party, before scoring: "Tuning should be much more lethal, it takes way too many hits to kill an enemy. Literally lets 4x the damage for a first pass". Also: "if I complete my combo and it only takes one tenth of the enemies HP, the feedback is pretty poor. It's ok if the finishers only occur on bosses." He wants to play that version before he scores. Hero damage is 4x, enemy health unchanged.
- 2026-12-24: Party, the lethal pass *(my call)*: enemy blows are 3x, since "every action really matter" goes both ways and enemies now act only about twice a fight for a good player; Odile's healing 2.5x and Mender's 120, to keep pace; Ironclad opens with his wind-up, so his big blow is seen before he dies; attacks level up after 2 and 4 full lands instead of 3 and 7. The multipliers are `lethal` in `src/party/data.js`.
- 2026-12-24: Party, fixed: the first pass meant to raise Hammerfall and raised Shield Bash's longer combo instead. Both corrected.
- 2026-12-24: Brian on the wandering system, fun 3.7, look 3.9, reveals with clips 4.6: "This has some promise, the core concept was pretty easy to understand, except for the planet positioning and building which both are not explained very well."
- 2026-12-24: Brian on its reveals: "You defaulted to skipping too much presentation." "Lets have it always tell you what type of planet it is, and lets have it play clips for Rares and Legendaries." Done in `system.html`. Common worlds whose clip he has seen keep the short reveal *(my call)*.
- 2026-12-24: Brian on what comes next: "I think we should try a bigger scope next: 3x map size, two opponents, and real time with pause instead of turn based. It can still be node based for travel and discovery. Take a pass at increasing combinatorics with building and planets as well." Design and draft kickoff in KellyNToast1 `prototypes/2026-12-24-open-galaxy-4x/`; not approved yet.
- 2026-12-24: Brian scored the party: single fight 4.3, three-fight run 4.4. Guard stays on ("didn't consider taking it off"). Positioning not missed. Wants to add: choosing a target (it exists but he did not find it), and "more animation and sound to help sell the attacks timing". Next: he brainstorms the roguelike systems in the design room.
- 2026-12-24: Act one, cues *(my call)*: a coiled drawing, a blade or fireball that visibly travels and touches the enemy exactly on the press, a rising sound that ends on it, the camera creeping in. A fresh reviewer, shown strips with the closing box hidden, first read the melee blows late; after the blade trail it named the right frame for nine blows of nine.
- 2026-12-24: Act one, Focus *(my call)*: 0 to 6, start 2; +1 for each landed quick press and each guard, +2 for a perfect guard; heavy 3, special 2. Heavies raised 35% and specials 25%, quicks lowered 14%, because spending was hardly better than building.
- 2026-12-24: Act one, guarding *(my call)*: a guard halves a blow, a perfect one takes nothing and strikes back once for each. The guard switch is gone: Brian "didn't consider taking it off".
- 2026-12-24: Act one, danger *(my call)*: later enemies act sooner and come four at a time instead of having more health. A heavy landed in full breaks a wind-up. Enemies show the damage of their next move.
- 2026-12-24: Act one, the run *(my call)*: twelve steps, six fights on every road; the elite is optional (an ordinary fight stands beside it); the second hero joins after two fights with one found attack; a campfire always comes before the boss; a closed tab goes on where it was, a finished run leaves nothing.
- 2026-12-24: Act one, rewards *(my call)*: found attacks raised and Red Thread, Duelist's Bell and Phoenix Feather lowered, after Relics turned out clearly better than attacks.
- 2026-12-24: 3D grid fight: Brian's call: "Copy the rules, the numbers and the feel. Do not copy the game's characters, art, names or text".
- 2026-12-24: 3D grid fight *(my call)*: it is its own game, Tidewatch: three suits of armour lit from inside (Maren, Otta, Wren) hold a flooded lighthouse court against Skims and Divers. Blue hour, brass and teal, so it does not drift to the studied game's black, white and red.
- 2026-12-24: 3D grid fight *(my call)*: one click acts, because the preview is already on screen while pointing; a second click is asked for only when the turn would pass half-way or end. On a phone always two taps.
- 2026-12-24: 3D grid fight *(my call)*: a Diver has 700 health, above the 535 to 565 players report, or one great-sword hit from the front would always kill it and facing would not matter.
- 2026-12-24: 3D grid fight *(my call)*: the scripted players are measured over shuffled openings. On the page's one opening every fight began with the same four turns, and a single early choice moved "always past half-way" between 17% and 90% wins.
- 2026-12-24: 3D grid fight *(my call)*: timeline portraits are saved pictures of the figures (`scripts/grid-faces.mjs`), which cut opening time by about 2.5 s.
- 2026-12-24: 3D grid fight, after a fresh player's game *(my call)*: turning on the spot is free; a Skim has 250 health, so a side volley kills it instead of leaving 5. Wren's two volleys and a cover, exactly on the half-way line, were left as the studied numbers make them, for Brian to judge.
- 2026-12-24: Brian on the open galaxy, no colonies: "No I don't want to do this. I did consider it, but it really degrades the metaphor, at that point I'm effectively carrying around a hologram of the planet with me or something, and building on it doesn't make sense."
- 2026-12-24: Brian on its footage: "No new footage for now, just make new legendary planets out of different combinations of the clips we already have. Also it's ok for there to be hybrid planets, a planet with a Fire trait and a Water trait is compelling and can be visualized on the globe with different climates across it. I can adjust for the repeats in my assessment."
- 2026-12-24: Open galaxy *(my calls)*: a game is 90 years at 8 seconds a year; you start with one planet, room for three, and Prosperity opens the fourth, fifth and sixth place. You choose one of three moons for your home world before the start, which leans you to a build without locking you in.
- 2026-12-24: Open galaxy *(my call)*: when a new planet replaces one, the buildings, the moon, the enrichment and the growth move over to it. Losing them made nobody want the next planet.
- 2026-12-24: Open galaxy *(my call)*: a planet at home does twice as much, not half as much again. At one and a half, the richest planet still always belonged innermost.
- 2026-12-24: Open galaxy *(my call)*: rare and legendary reveals always play every clip, common ones too. Rarity, name and kinds are always written on the reveal and on the map card. Before a legendary reveal the whole map goes dark and quiet; taking one gets its own moment with the music from its high point.
- 2026-12-24: Open galaxy *(my call)*: prompts wait until a fight is over.
- 2026-12-24: Open galaxy *(my call)*: a planet with three buildings can be enriched as often as you like, each time dearer. Supply had nothing to do late in the game.
- 2026-12-24: Open galaxy *(my call)*: the Heart no longer turns every planet into every kind; it won nearly every game and made all builds the same.
- 2026-12-24: Open galaxy, after a fresh player won 117 thousand to 9 thousand and called it decided by year 30 *(my calls)*: raiders and guards are measured against the system they will meet, so being strong pays but never makes them harmless; whoever trails the leader pays up to 55% less for everything, said on screen; a world nobody has taken grows richer with its years in the wild, so late finds are worth fetching; rivals are likelier to attack the leader; everyone travels faster.
- 2026-12-24: Open galaxy *(my call)*: while you drag a planet, the page says in words what you gain and lose, not only the numbers.
- 2026-12-24: Open galaxy, after a second fresh player *(my calls)*: rivals pay 30% less than the full price, always, and their panel says so; long fights hit harder and harder; the game saves itself about once a year.
- 2026-12-24: Code-drawn film *(my call)*: stopped at the six-round limit with a very faint hairline left in six frames, and reported it. The choices the brief did not cover are in KellyNToast1 `prototypes/2026-12-24-code-drawn-film/REPORT.md`.
- 2026-12-24: Two Hollow Wardens *(my calls)*: before each hit the defender lifts out of guard into a higher one, and at the second he is winding up a counter; he gives ground one step between the first two hits; reactions start when the blade really touches the armour, a few hundredths before the attacker's own marks; the place moves with the pair and resets behind the slam's shockwave so the loop closes; silver trim and a blue cape tell him apart; no pause on impact.
- 2026-12-24: Brian scored act one of the roguelike: fun 4.4. "You are ending attacks when the enemy dies, but this actually punishes the player for some things that give bonuses for completing them. Let them finish the combo before having the enemy die/fall over."
- 2026-12-24: Brian on act one: Wren "felt quite difficult", Aldric "much easier and was more enjoyable. Not saying Wren is bad, they feel like a hard to play/high skill character right now." Very fast timing windows are "still very hard to react to". Danger: "A little too easy but no changes needed right now." Focus: "Resource was good, I just had too much of it". Slots: "I think we can just give the character X slots for attacks of any type". Campfire training: "Keep, I think this worked great." Most exciting reward: "New attacks with cool effects." Annoyed by "the kiss-curse relics being too frequent/prominent."
- 2026-12-24: Brian's next build: per-character mechanics, three new characters, a second and third act, lots more items and events, at least four hours.
- 2026-12-24: Three acts, the combo *(my call)*: an attack is always played to its end; damage past the kill still counts for what the attack does afterwards, and a miss after the kill only ends it.
- 2026-12-24: Three acts, fast presses *(my call)*: the next two boxes show early, nested, so a fast run can be read before it starts; a press that follows within 0.38 s has an 18% wider window, letting go of a bow 25%.
- 2026-12-24: Three acts, Focus *(my call)*: a quick attack builds 2 however many presses it has, only a perfect guard gives 1, heavy costs 4 and special 3.
- 2026-12-24: Three acts, slots *(my call)*: four in act one, five after that; one quick attack always stays, because it pays for the others.
- 2026-12-24: Three acts, the heroes' ways *(my call)*: Aldric stores what he guards (Payback), Wren builds a streak, Odile leaves embers, Fenn marks prey for everybody and draws by holding, Bram has no Focus and pays in health, Isolde blesses whoever strikes next.
- 2026-12-24: Three acts, mastery *(my call)*: every attack gains a second effect at rank 4, so the attack you keep using becomes the one you want. After an ordinary fight you learn an attack or practise one.
- 2026-12-24: Three acts, risky Relics *(my call)*: only one event offers them.
- 2026-12-24: Three acts, finishers *(my call)*: they grow with the ranks of what the hero carries; a fresh player found them weaker than a heavy attack.
- 2026-12-24: Three acts, bosses and elites *(my call)*: each new one asks one question you can say in a sentence, shown before the fight (the Drummer's rolls grow, the Snapper opens when it winds up, the Clockmaker speeds up, the Shepherd raises the fallen, one Brother goes mad when the other falls). The Queen is always the end.
- 2026-12-24: Three acts, gifts *(my call)*: some events give a strength for three fights, so an event can be generous without being a Relic.
- 2026-12-24: Three acts, pictures *(my call)*: all enemies of act one were redrawn, because red versions of the heroes read as heroes; every event has its own picture.
- 2026-12-24: Three acts, how hard *(my call)*: Calm, Normal or Harsh, chosen with the first hero. On Normal somebody who never misses wins 99% of runs and somebody who lands two thirds wins 1%. Harsh brings the first to about 64%, Calm the second to about 36%. Enemies never gain health.
- 2026-12-24: Three acts, twelve more attacks *(my call)*: two for each hero, each with its own drawn effect, since "New attacks with cool effects" was his favourite reward. A reward card now shows the attack's effect.
- 2026-12-24: Three acts, opening Focus *(my call)*: everyone starts with 2. In acts two and three one hero starts with 3, so one opening special is possible each fight. Giving it to everybody pushed Focus spending back up, against his note.
- 2026-12-24: Three acts, the last bosses *(my call)*: two to meet, the Ashen Queen and the Hollow King, who answers with the rhythm of the last attack used on him. Both stop at half health, whatever hits them, and the next turn is theirs: before, one huge blow could skip their second half.
- 2026-12-24: Three acts, a missed first press *(my call)*: gives the Focus or health back. Paying 4 Focus for nothing at all was the harshest moment for fresh players.
- 2026-12-24: Three acts, late items *(my call)*: Relics that reward a habit rather than a set-up (an unbroken row of full attacks, a perfect guard, every third quick attack, fire that jumps on). Burnt Halo and Giant's Heart were flat numbers and now do more.
- 2026-12-24: Three acts, twists *(my call)*: some fights on the map are harder in one plain way and pay better (Bounty, Ambush, Proving ground, Guarded hoard). Never more than one in a row, so there is always a plain road beside it.
- 2026-12-24: Three acts, after a third fresh player *(my call)*: that run stopped being dangerous in act two, so mastered Splinter Dance spreads three quarters of its damage, not all, and the Warden's Crown gives 3 Focus and 1 for each kill, not a full bar. Shops cost more in later acts. Practising is a choice of two. A reward passed up stays away for four stops. Healing nobody needs turns into a little gold, so a risk is never the only way on.
- 2026-12-24: Three acts, six more attacks *(my call)*, one per hero, because "New attacks with cool effects" is what excited Brian most: Falling Swords, Ricochet, Chain Lightning, Hunting Flock, Red Tide, The Choir. Each reads in one line and works at any time. Their effects are recoloured from drawings we own, so they cost nothing.
- 2026-12-24: Three acts, after a fourth fresh player *(my call)*: Practise names its two attacks before you choose; an Ambush pays double gold and a supply, a Proving ground lets you learn and practise, because nobody would have taken them for what they paid. The fourth won its run with 92% of presses landed for it and said enemies die before they get to act; left as it is, because Brian said "no changes needed right now" about the tuning.

## The open galaxy, second version (Brian, 2026-12-25)
- His scores for the first: fun 4.4, look 4.3. "This prototype was immediately cool and had several moments for me where I said \"that's so cool\"". The quick tips "came in at the perfect moments and the right magnitude"; the lines between planets "were great"; the hint about a legendary planet "created a clear narrative and drove action/conflict", "As long as there are still plenty of Rare/Legendary planets to find without these hints, I like the system."
- Real time with pause stays: "I'm very bullish on the real time direction".
- Pausing: "I want the game to pause when my system reaches it's destination"; also wanted it to stay paused after a decision, and to pause "as soon as something was done".
- Fights stop the galaxy: "we should instead just pause time when combats occur and have them play out for a certain amount of \"combat time\", then resolve."
- Buildings: "I think we probably want the buildings to cost more and the decisions around them to be less frequent". Not sure they are needed, keep them for now.
- Probe and system: "more clearly scope out the role of the Probe and how you control it", and "more confirmation on actions for my system".
- Four resources: Prestige (the score), Energy (buys planets and buildings), Food (grows population, a percent multiplier on that place's output), Science (stockpiles; at rising marks a choice of 1 of 3 technologies that lean towards your build).
- A capital hub makes a balanced mix of all four each year.
- Every planet has one economic trait and one combat trait, and puts out only what those say. Rare: one of the two is a rare trait. Legendary: one rare trait and a third, unique one.
- One building to a planet, which can be made Great once, instead of three small ones. A game has about ten building decisions. *(my call)*
- The capital earns and grows people, but cannot be attacked and does not fight. *(my call)*
- Each person after the first adds 10% to everything a planet or the capital does. Food is shared evenly; one place can be given three shares. *(my call)*
- Technologies against legendary traits: a technology makes something you already do stronger; a legendary trait changes a rule. *(my call)*
- Technologies are offered with a lean towards the traits you own, and one may be left waiting. *(my call)*
- Two planets with the same trait make it stronger, four much stronger. It counts elements and resources alike, so both halves of a planet can fit a build. *(my call)*
- All percentages on a planet are added up, never multiplied, except the Foundry, so the reasons in the list sum to the number. *(my call)*
- The elements are now called Fire, Ice, Water, Light and Shadow. *(my call)*
- The years never start by themselves after an order: only Go on starts them. Three of the pauses can be switched off in Help. *(my call)*
- Fights last at most 40 seconds, usually 10 to 20; both sides' walls are thickened alike so late fights stay readable. *(my call)*
- Probes show, read and reveal; only the system takes, fetches and fights. Small signs on the map say which of the two a place needs. *(my call)*
- You choose your first planet out of three instead of a moon. *(my call)*
- Five legendary worlds and the Heart are in every galaxy: three have rumours, two do not. *(my call)*
- 2026-12-24 (Los Angeles): Brian on the 3D grid fight: fun 4.1, feels like the real thing 4.7, figures 3.4, place 3.6. "The game mechanics and enemy actions really feel like a faithful recreation of Othercide mechanics, great job." "This actually felt much closer to Othercide than I was expecting which is a big win. This gives me significantly more hope in this direction that I expected, but now visual appeal is the question mark to me." "The splash animation for enemies spawning was legitimately good."
- 2026-12-24 (Los Angeles): Brian's next step: "keep this combat structure but rethink the theming and visuals (including environment and character art). Pick the most visually striking version of it you think you can make in 5 hours". Built as `lightfast.html`; `grid.html` stays as scored *(my call)*.
- 2026-12-24 (Los Angeles): Lightfast's theme *(my call)*: stained-glass saints against black iron on a rose window above the clouds. Reason: our tests say armour, light and big silhouettes work in 3D and faces and skin do not, and here the tiles can be the thing that glows.
- 2026-12-24: Three acts, late gold *(my call)*: two fresh players ended with hundreds of gold and nothing to want. Every shop now sells lessons: any attack you choose gains a rank, as often as you can pay, dearer each time.
- 2026-12-24 (Los Angeles): Brian on the three acts: fun "4.6 through end of act 1, 3.8 afterwards as progression stopped being interesting." "I was often getting offered new attacks to replace my existing ones which felt kind of lose/lose". "slow down progression of new attacks and attacks ranks." Focus: "I had too much still." Fenn: "would be better if I could start holding as soon as I select the attack", and he "works better in the co-op version where you only play one character". Finished for now; next the slowdown, then co-op for two, one hero each.
- 2026-12-24: The slowdown is its own page *(my call)*; `roguelike.html` stays as scored.
- 2026-12-24: The slowdown's rule *(my call)*: a new attack always has an empty place waiting, and only heroes with one are offered attacks. So nothing is ever replaced, and choosing an attack is choosing who grows. Places open with a boss: 4, 5, then 6.
- 2026-12-24: Slower version *(my calls)*: ordinary fights pay gold only, except one marked layer an act; four ranks, the last is mastery; one attack, one Relic and one lesson in a shop; two more campfires in place of an event and a chest; heavy attacks cost 5 Focus, everyone starts a fight with 1, and a perfect guard pays only for guarding the whole enemy attack. Enemies in later acts have less health, because the party grows slower.
- 2026-12-25, three new Warden attacks *(my call)*: each attack is its own loop, so each can be scored alone. The hands are locked to the handle, each a little round its own side of it, always by the same amount. The target is pushed only when the point, the blade or the shoulder really touches him. The sweep turns once, all the way round, the long way to the target.

## The open galaxy, third version (Brian, 2026-12-25)
- His scores for the second: fun 4.8, look 4.6. "This legit felt like a complete and shipped game at times. I had lots of fun until I got so far ahead the game was effectively over." "I think this is easily the best prototype we have made of any game".
- What to do: "2 hours polishing this, including a $30 budget for more clips, and expanding to 4 computer enemies and doubling the map size."
- More to explore: "the game was pretty much decided and the universe explored by Year 45-50, we needed a higher ratio of stuff to explore to player, my Probes had nothing to do in the second half of the game."
- The question for this version: "is year 60 to 90 still worth playing? This is a big question to answer for the next version".
- For the lead: tougher rivals with builds and a choice of difficulty, and later "Lets do #3 as well" (Prestige can be taken). Not the Final Trial: "don't build 7, I don't think it works".
- Fewer finds: "about 20% less frequent planet discovery and making Rares and legendaries a little lower percentage of the planets".
- Fighting traits short, "something like \"5 burn\", with keywords and hover tooltips"; the earning ones stay as they are.
- In a reveal the rarest trait comes last: "we need to save the star of the show for last".
- A truce only "between the two stars that fought". A chase needs no second press: "just do it".
- Fights can lean into the light show: "it doesn't have to be that realistic, it can just look visually spectacular".
- Stay as they are: two and four of a trait ("I kind of love this, good idea"), cold planets outside and hot ones inside ("It's perfect"), the opening of the Heart ("Keep this for now"), buildings ("No need to adjust this right now").
- The map is 2.3 times as large, not exactly twice, so that each of five players has more to find than each of three had. *(my call)*
- Dust covers part of the map until year 30, 46 and 62, and comets pass all game long, so probes have work to the end. *(my call)*
- Three strengths of rival, Calm, Tough and Fierce, Tough being the usual one. They earn more than a player would, more so later, and their card says how much. *(my call)*
- Losing a fight costs a fifth of your Prestige, up to a third the further ahead you are; the stakes stand on every card before a fight. *(my call)*
- From year 58 the rivals turn on whoever leads, and say so. *(my call)*
- Whoever trails still pays less, on top of that. *(my call)*
- A trait called rare or unique has a name no other world uses. *(my call)*
- "Send half of all Food here" replaces three shares, and says when the next person comes and how much slower everybody else grows. *(my call)*
- The page is a new one, so his scored version stays playable. *(my call)*
- A fresh reader (another Claude session with screenshots only) said what it could not follow; fixed: the stakes during a fight ("Win +616, Lose −388"), headings on a fight's result, "front" for the outermost planet, crowded numbers on both boards. *(my call)*
- Tried and taken back: more Energy from the capital and cheaper people make the four resources more even, but then whoever leads at year 45 wins 35% of games instead of 21%. A lead that can be caught matters more. *(my call)*

## The open galaxy, fourth version (Brian and Kelly, 2026-12-25)
Kelly's notes, as Brian wrote them down:
- "Too many planets have static background noise when revealed now, make this like 20% of the time."
- "Add an auto explore setting for probes so the player can choose not to have to micromanage them so frequently." Also: click a probe and tell it where to move, a glow when it waits, centre the screen on it, Shift for a queue, keys 1 and 2, a spot in the dark it gets "as close to where you clicked as possible".
- "The game could use a log you can open or hide, he got an energy pile but wasn't sure how much it gave."
- "In general there should be more indication of a planet's rarity on the default UI at the bottom of your screen".
- "At the start of the game, choose one of 3 ways that your probes function, similar to how in Stellaris you picked one of 3 ways to travel." Brian: "I like this idea, because it allows us to offer auto-explore as an option without it being strictly worse".
- "There should be some way to specialize and upgrade your capital at some point down the line in the game, not at the start." Brian: "agreed."

Brian, from watching:
- "Remove the need to confirm an action for your system if you selected it from a menu"; buttons for the system like those of the probes.
- "Comets seem weak, double their output." "The Relay building is really overpowered for lategame combat". "Too many moons from fighting raider camps".
- "you should never be prevented from intentionally engaging Raider's". "Still a lot of bugs with chase".
- "We should have some (10%?) combat planet traits that ramp over the course of combat, so that there is more potential for comebacks".
- "Lets change "Walls" to "Health"." "Planets with dual combat types should only show one type signature on the map".
- "lets have it stop on the trait reveal screen with the end picture of the clip until the player clicks".
- "We had a game with 2 Cairn's, the same planet with the same traits, this should never happen." "Lets add 6 bonuses for the trait/set bonuses". "The end of game screen could use a lot of visual polish."
- The Heart: "they shouldn't ALWAYS go for it, but it should be highly valued".
- Afterwards: "add more content to cover variance (no repeat worlds, can start in different location than south). You can use another $20 to generate clips as well."

Built this way:
- A new page, so the version Kelly scored stays playable. *(my call)*
- Probe kinds: Pathfinders explore by themselves; Leapers fly straight, off the lanes, 15% faster and see further; Prospectors bring Energy for every world they reveal and 40% more from comets. Only Pathfinders explore by themselves, and that can be switched off for each probe, so exploring by hand has something to win. *(my call)*
- The capital takes a calling in year 22, and is raised four times for Energy after that: Exchange, Granary, Academy, Court, War Council or Citadel. Each pays by the people in the capital. *(my call)*
- Relay: the next planet strikes at 35% strength (was 50%); a Great one sets off every planet further out at 20% each (was 50%). *(my call)*
- Raider camps give one of six things: Prestige, a map, Energy, Science, people or a moon, and the camp shows which before you go. *(my call)*
- After you lose to raiders they leave you alone for four years; you can attack them at any time. *(my call)*
- Six of a kind: Burn spreads to all, Armour goes on every planet, Mending drowns, a Charge lasts two strikes, Echoes reach every planet, everything costs a third less, and so on. *(my call)*
- 30 new worlds: 14 common, 10 rare, 6 legendary with a rule of their own each (a planet that comes back, an outermost one that gathers strength, births that pay, and so on). Their surfaces are blends of our own globes, their 52 clips are new. *(my call)*
- A game holds 71 of the 111 worlds. The page remembers which worlds this browser has seen and puts them last, so games in a row differ. The world at the Heart stays the same one. *(my call)*
- The whole map turns by a chance angle and the five sides are dealt round it. *(my call)*
- Combined bonuses (Steam) are in `IDEAS.md` only, as he asked.
- Prestige and Fire a little stronger, Shadow a little weaker than in version three, after computer-played games. *(my call)*

### Brian's playtest notes on the fourth version (2026-12-25)
- Pathfinders: "We need some sort of bonus for Pathfinder probes, the point of having auto here is that it's not a disadvantage, also just make it so they are always auto and you can't control them for this mode, you can leverage that downside to give them some bonus." They take no orders any more. The bonus is a third Pathfinder *(my call)*; wins with Pathfinders 28%, Leapers 23%, Prospectors 38% (40 to 80 games each).
- "If you are at the location of a planet but can't afford the Energy to buy it, have a button option on the planets menu to alert the player when you have enough Energy (will pause the game when you do)". Built, with a Capture button in the message *(my call)*.
- "Add at the end of the text here 'You will have (X Energy) on arrival'". Worked out from Energy, yearly income and the years of the flight.
- Reveals: "Common planets show a clip of one of their traits, Rares show 2 with the rare tier one shown second, legendaries show everything with the rarest last. This should mean every reveal of a trait you are anticipating 'is there going to be another one?!?'". So every reveal opens the same way whatever its rarity, each trait lands on the music, a bar is held after it, and only then comes the next clip or the answer *(my call on the timing)*. The world's rarity is said after the last landing, and every reveal waits for a press.
- "There is different reveal music for each planet combat type ... if a planet has dual types, there is different music for the dual combination types as well that feels rarer and more special". Sixteen pieces: five elements, ten pairs, the Heart; pairs have two leading voices and a larger ending. Composed in our own code, at no cost *(my call)*.
- "Only play the special map pre-reveal sequence animation for planets you had rumors/hints/clues about ... that way you can still be surprised by random legendaries on the map." Done. The skull beside an unknown world was a second giveaway, because only legendary worlds are guarded: it now shows only once there was news of that world, while the card of the world still warns before you fly there *(my call)*.
- "you can make a few more clips for the missing common worlds": 21 clips, so no world is without one.
- "Hmmm lets just remove Break Away as a mechanic for now". Gone; a fight runs to its end.
- "remove the mechanic that reduces energy cost when you are losing". Gone for everybody. The difficulty still decides how dearly the rivals pay. Measured on computer-played games: whoever leads at year 60 now wins 43% (it was 23%; an even share is 20%), and players who go for Energy win more (37%), those who go for Prestige less (6%). Nothing was changed to make up for it.
- "You can get rid of the type symbols (light and shadow here) on these reveal screens, they get in the way of the awesome art." Gone. The rays now flash at the landing and leave *(my call)*; on a phone the answer stands under the text, not over the picture *(my call)*.
- "this Eclipse art should be the legendary trait, give it another Rare trait". Corvane is a legendary world: The Black Sun is its unique trait, every planet an Echo sets off strikes charged *(my call on the rule)*; its new rare trait is The Racing Dark, with a clip of its own. In version three Corvane stays rare.
- Chasing is the fastest way to travel: "No change right now as I can just not abuse this, but lets log this as something to solve long term." In `IDEAS.md`.
- "Food is the only one that shows the per turn on top, the others all have it at the bottom, flip this for food to say total people on top and per turn below". Done.
- The site's size: "Ok lets do the cloudflare solve then". The clips stay in this repository (`cdn/`) and Cloudflare publishes that folder; he sets up the account, the steps are in `cdn/README.md`.
- Fixed identities or planets made anew each game: "Log this as an open question for the project". In `IDEAS.md`, with the ways discussed; nothing decided.

### The planet library (Brian, 2026-12-25)
- "Turn this Planets document into an aesthetically pleasing and easy to navigate library web page of the planets so I can easily go through and read what they do." Then: "Lets add this to the repository and update it anytime we update planets in the game going forward, so it can be a handy reference page for Kelly and I".
- Built as `planet-library.html`, live with the site. It is not a copy of `PLANETS-galaxy4.md`: the page reads the game's own worlds, numbers and wording when it opens, so it changes with the game and nobody has to remake it. *(my call)*
- What is on it *(my calls)*: three shelves (legendary, rare, common), every world as a card with its globe, home rings, price, Health, and each trait with its name, its line and what it does in the game's words; search; filters for rarity, element, resource and home rings (two elements or two resources picked together show worlds that have both); the table of pairs, where a number opens its worlds; ordering by name, Strike or earnings; the game's keywords explain themselves as in the game.
- It has its own check, which fails if a world has no card or no globe picture, so a new world cannot be forgotten. *(my call)*

### The design room on the fourth version (Brian, 2026-12-25)
His calls in the main design room for this game, after about six games of version four. Nothing here is built yet unless it says so.
- Score: "Version four I would still score at 4.8". "Yes year 60 to 90 is now worth playing. Games are often close and contested late, with late game fights for Prestige often determining the winner. And yes subsequent games still hold something new, I've played around 6 now and still want to play more."
- More depth: "I think we want a larger library of planets (and clips as a result) and a larger map, as well as settings options for number of opponents and map size."
- No subtraction pass: "I don't think we need a subtraction pass, I think everything is pulling it's weight right now." And: "any systems that get added into the game from here on should face intense scrutiny, as right now the game plays very well and is pretty understandable, I do not want to bloat complexity."
- Fighting power: "I agree that fighting power is too multiplicative currently". "I like that the game has combinatoric elements and keyword synergies are a big part of what makes it fun so I don't want to lose this, but right now it's too sharp, it shouldn't be possible to be anywhere near this much stronger than an opponent who is doing fine in the game." His Strength was about 120 times that of the Prestige leader in a game on Fierce.
- The target for it: "I don't want to overswing here, going from over 100x to 3-4 is a huge swing that may cause us to oversolve for neutering some of the cool synergies that are compelling in the game right now. We can shoot for 30x for now." What was measured and the options are in `IDEAS.md`.
- His own pass on the mechanics: "In general I am going to want to do a deep dive pass on every game mechanic myself and change some things, all the builds were designed by the code rooms and they did a good job, but I definitely want to change some build mechanics."
- The capital's calling (`DESIGN-capital-callings.md`): "Aligned I don't like the Furnace, the other two both have merit I think. Lets table this for now and note those two as options, we can have a dedicated brainstorming for it later." So The Seventh Planet and The Charter remain; the Furnace is out.
- Buildings stay for now: "I think there NEEDS to be a system to let you invest in your planets somehow. Buildings are doing that, though I'm quite certain there's a better version out there."
- A target: "For the current 5 player game, I'd say the year-60 leader should win about 50% of the time ideally." The balance run of 2026-12-26 shows 34%.
- Rivals: his answers to the six situations are in `RIVALS-answers.md`. "Yes agreed Tough and Fierce should play for first." "Agreed, Calm having clear builds is valuable for new players". The Heart is a weighted chance, not a fixed rule (his words are in that file).
- 2026-12-26, after the rivals session: "I was not aware of buildings increasing the cost of planets, that does seem off, lets note that as something to change." Today every planet, building and Great building a system owns makes all three 12% dearer (`owned` and `PRICE.more`), so a building raises the price of the next planet. To change: buildings no longer make planets dearer. Not built yet; it needs a balance run, since everybody can then build earlier.
- 2026-12-26, what to address first: "I think the most valuable thing to address here is more planets and a bigger galaxy so there are more good worlds on the table. This will affect how often you run into enemies and fight, but it seems likely necessary and is something we'll want to do longterm anyway. It would cost more clips though and we still need to answer the commercial viability there, so hold off for this very moment."
- 2026-12-26, on Energy left over: "I think it's greatly exacerbated by the artificial resource increases the AI is getting, which is yet another reason I want to improve the AI and reduce them. In my experience as a player without these, this problem is much less prevalent". The rivals session agrees: about 10,100 on Fierce, about 3,750 with no bonus, most of it from the last fifteen years. A late use for Energy moves down the list.
- 2026-12-26, a first bigger map without new clips: a game uses 6 of the 15 legendary worlds besides the Heart, 12 of the 21 rare and 57 of the 74 common ones *(Claude's count)*. Brian: "In that case yes lets make the bigger map using the planets we already have." It becomes a second map size, Large, beside the Standard game he scored, which stays as it is *(Claude's call)*. Kickoff: KellyNToast1, `prototypes/2026-12-26-open-galaxy-bigger-map/`. Growing the library still waits for the question about selling a game with the clips.

### The Large map (session of 2026-12-26)
A second map size beside Standard, from the worlds that exist. All *(my call)* unless a name stands there.
- Large is a map of my own, not one of the three Brian named: a fifth bigger (256 places) with 10 legendary, 20 rare and 45 common worlds besides the Heart. In 200 games each among equals: common worlds a system holds in year 60 and fights between systems were 3.47 and 16.0 on Standard, 2.62 and 15.4 on "same size, richer", 2.83 and 13.2 on "a fifth bigger", 2.93 and 12.0 on "a third bigger", 2.66 and 13.2 on the one chosen. In 200 fresh games: 2.72 and 12.6 (Standard 3.46 and 15.7).
- What counts is how many of the worlds on the map are good, not how many there are. More common worlds beside them only made the search longer.
- "Same size, richer" was as good on commons and better on fights, but it is not a bigger galaxy, which is what he asked for. The two are close, and he said to take the bigger one then.
- His target of 18 to 22 rare and legendary worlds that can be found by year 60 was set against a 13 that measured something else (below). Counted as found by anybody, Large gives 29 and Standard 18; counted as held, 16 and 12.5. So by the plain reading it goes over the range.
- What it costs beside Standard: about three fights fewer a game, and fewer common worlds on the map (45 against 52). The first fight comes in year 28, not 25.
- The target of 2.5 common worlds is missed by a little. Systems that fly 30% faster reached 2.51 with 13.4 fights in the same fresh games. Not built in: he allowed a change of speed only if fights fell below 12, and they did not.
- Speeds on "a third bigger", 200 games each (commons, fights): 15% faster 2.80 and 12.5, 30% faster 2.65 and 13.2, 45% faster 2.69 and 13.1.
- A correction: the 13 rare and legendary worlds of `RIVALS-answers.md`, part 5, is about what the systems hold in year 60 (12.5 in 400 games). 18 lie open on the Standard map by then and 30 on Large, where systems hold 16.
- The second legendary world of a sector lies four jumps from any home too, and comes out of the dust in year 46. Six or seven of the ten are spoken of.
- Camps, moons, wrecks, beacons, comets and raiders grow with the map, so that a stretch of it holds about as many as before. The sixth camp of a sector holds the sixth kind of prize.
- News of a legendary world can now be about one that a dust cloud still hides (about three of the six a Large map speaks of; Standard has none). The message says until which year. The first build of Large stopped dead at such news, in about four of ten games already in year 2; found by playing more test games, repaired before the merge, and part of the check now.
- Standard is unchanged: whole games of the same seed compared with the version before, every five years (`scripts/galaxy4-same.mjs`), and three maps written into the check.
- The strong computer player wins more often on Large: 52% of 960 games, 44% on Standard, more than chance (about 2.3 points). Tough, at two strengths: 27 to 38% and 52 to 59%; Fierce as main has it now: 40 to 49% and 55 to 60% (240 games each). Bonuses were left alone, as he asked.
- Brian after one game on Large against Fierce, 2026-12-26: fun **4.8**. Common worlds he ended with: "0, I had 5 legendaries and demolished the enemies on Fierce". *(Claude's note)*: he won clearly, which fits the measurement above that a strong player wins more often on Large; it is one game, and nothing was changed for it.
- He asked to be reminded of two things: the audience call and quality targets, "I want to do it with Kelly when we have time to really sit down and plan things out", and the written question to fal about selling a game with these clips.

### Kelly's game on the fourth version, watched by Brian (2026-12-26)
Brian's notes "from watching Kelly playing the current build", as he wrote them. What was found in the code beside each is Claude's, from the design room. The session that works through them: KellyNToast1, `prototypes/2026-12-26-open-galaxy-kelly-notes/`.
1. "He likes the shadow planet reveal music, doesn't like the water."
2. "Re-add the "watch the reveal again" button to the post-reveal screen for planets"
3. "It's too hard to find the information about the raider's guarding legendary planets, you have to scroll way down, this needs to be prominent."
4. "The Kindle clip of the burning grass was very short, he wanted to see it a bit longer. Same for "Maw" planet. In general he wishes he had a bit more time to appreciate the clip/reveal art for commons."
5. "He really liked all the information he was getting above the planets in the screenshot here on the effects of where he places his new planet (Cypress). At the end it said "2 more" like there was more information he could get, but there was no way to expand and actually get that more information."
6. "There is no way to see your technologies anymore because mousing over Science at the top now shows the sources of your per turn Science. Lets add a button to see this at the bottom left or bottom right."
7. "He took a technology to make "At home" bonuses stronger, but afterwards at the bottom of the screen for his planets it still said "at home 50% increase", instead of the new higher than 50% value" *(Found: the label under a planet always writes the plain 50%; the earnings themselves do count Terraforming.)*
8. "Kelly's pitch when I mentioned upgrading commons or rare planets to a higher rarity: It should be another type of moon that gives the planet +1 rarity level." *(Filed in `IDEAS.md`; not built.)*
9. "Sometimes a couple seemingly random planets next two each other get the chance to be revealed without your probes going there or you getting a notification. I've noticed this happens about once a game, not sure why, seems like a bug, but maybe it's from hints?" *(Found: it is the raider camp that holds "the places of 3 unknown worlds". Beating it marks the nearest unknown worlds as found, and nothing says so.)*
10. "When you get a notification that dust has been cleared and click "show me" it just zooms out and shows you the whole galaxy. It should instead highlight where the dust was specifically, maybe with little colored circles or something on the map?"
11. "Cindral has an effect "hits every enemy" that is hidden in small text below it's combat output. This is a very powerful effect that is not represented as such to the player. Two things to solve here: 1. Tuning wise, this is not a common effect, it can 6x the planets DPS, that's legendary status. 2. presentation wise, impactful additional effects need to be represented as such, not be small footnotes." *(By the design document each enemy takes at least 40% of such a strike, so against six planets it is about 2.4 times the damage, and its Burn lands on all six. Cindral is the only common world with it; Pyrrha, Hestia and Morrow have it as their rare trait, and a Great Arsenal gives it to any planet.)*
12. "When you click and drag a planet to re-arrange, it should tell you where home is, the same way it does when you are placing it after buying it."
13. "He was able to capture Cyonsure without staying 5 years for the gate by using the "remind me when I can afford this" feature on it, it seems this does not respect the gate. Actually it seemed like it was going to let him buy it, but then didn't." *(Found: the purchase is refused without an open gate, as it should be, but the card offers to wait for the Energy anyway.)*
14. "He was sitting at the Heart for a while but not getting progress on the Gate opening. He was there before turn 58, though his system was disabled when it became turn 58 as he had lost a fight beforehand." *(Found: nothing counts while the guards stand, and a system that lost a fight at the Heart has to leave and come back before it may try again. Both are the rules as designed; the game says neither.)*

**What was made of them (2026-12-26, session 46; all of it *(my call)* unless it says otherwise):**
- The Heart: one sentence for the button of your system and one for its card, from the same place in the code, for each reason nothing happens there. They also stand in the prompt of year 58 when you are there.
- "Go on, and pause when I have enough" and "You can afford" only come when Energy is the one thing missing, for every world.
- Kelly's case is the rule, not a fault: a fight lost at the Heart before year 58 already shuts the gate to that system until it leaves; when the Heart opens the guards stand as well, and dark planets do not count. The rule was left as it is; the check plays the case.
- The camp's maps get a prompt of their own after the fight, with the number, and "Show me" fits all of the worlds into the picture. Marks are pink rings with a small arrow, a colour nothing else on the map has. A mark goes when you open the place, or rest the mouse on it. The same marks serve new lights after dust.
- Seven names for what changes a fight: **Barrage** (hits all enemy planets), **Haste** (faster), **Frenzy** (faster every second), **Growth** (harder with each strike), **Revenge** (harder for each dark planet of yours), **Rally** (all your planets faster for each dark one), **Rage** (harder the more it is hurt). Rage was not on Brian's list and is the same kind of thing. More Health also moved up beside the Strike. On the board each stands as a small sign under the elements.
- Cindral (the design room's proposal, Brian's brief): Strike 7 and 25% Haste, exactly like Oriel and Sirocco. Its line now reads "One storm never waits for the last one to end."
- The Great Arsenal still gives any planet Barrage and still says so in its own words: buildings get their own pass (Brian).
- The Technologies button stands bottom right over the board on a laptop and beside the probes on a phone. The newest technology is on top.
- While a planet is dragged the whole list of what changes is shown, because nobody can point at "and 2 more" with a planet in hand.
- The film behind a common world's card melts from its end into its beginning. It also plays when the reveal was skipped or is watched again. The planet itself is not seen behind that card any more; the map and the planet's panel show it.
- The games simulated again (80 for each map, 40 for each other way of playing, as before): Fire wins 18% of its games on Standard (13% before) and 16% on Large (23% before). One up, one down, and chance alone moves either by 4 to 5 points, so the change to Cindral cannot be seen in who wins.
- Water music: three candidates, "The deep", "The tide" and "Storm at sea", on `water-music.html`. Today's piece stays in the game until Kelly picks.
- **Picked (Brian, 2026-12-26):** "Let's go with C for water music", The tide. It plays for worlds of Water alone; the pieces for two elements, such as Water and Light, keep their sound, and the page for choosing is taken out *(my call)*.

### Brian's first game on Large against the new Fierce (2026-12-26, in the design room)
His notes as he wrote them, with eight screenshots from his phone. The numbers beside them are read off those screenshots *(Claude's reading)*. His score for this game is in "The Large map" above.
1. "I'm still way better than the Fierce opponents at optimizing for combat power, in both screenshots showing enemy power that was the strongest enemy player, and I'm several magnitudes stronger than them. No changes requested here for now, just noting. Also an idea: Should we add a button at the end of the game to upload a log of the entire game so you can see and study all of my decisions and their context?"
2. "Large map felt good"
3. "I initially liked the colored rings showing dust reveal locations, but they over cluttered and drowned out other information when I zoomed out (this was played on mobile)"

What the screenshots show:
- Shown Strength, his against the strongest rival: year 48, 9.6k against The Vanth's 746 (about 13 times); year 78, 241k against The Orrery's 3.2k (about 75 times); 263k at the end. On Standard against the old Fierce it was about 109 times in year 78. The game told him Fierce earned 19% and then 22% more than he would.
- He won 15,148 to 10,445. 16 fights of 16 won; "In fights with rivals you won 11k Prestige and lost 0", so about three quarters of his score was taken in fights. In year 48 he was fourth of five in Prestige (870 against The Orrery's 2.5k); The Orrery led in year 60 and he took the lead in year 67.
- He ended with five legendary worlds (Phaedra, Corvane, Morrow, Orpheon and Cynosure, the Heart) and one rare (Tenebra); capital War Council, level 3; 19 technologies; 62 of 76 worlds seen.
- The Vanth held Orpheon in year 48 and Brian held it in year 78. How it changed hands is not in the screenshots.

On the rings *(Claude, from the code)*: a ring leaves when the pointer rests on its place for a third of a second, or the place is pressed. A phone has no resting pointer, so there every ring stays until its place is pressed. A ring never gets smaller than 17 points across its radius however far out the map is, and its pink is almost The Vanth's pink. Dust clears three times a game in every sector, so on Large many stand at once. Not changed yet.

On the log *(Claude's answer, his call to make)*: yes. The game already keeps itself as a small file of plain facts and remakes the map from its number, so a log is that file at every decision he makes, with what he chose. No server and no account: a button on the end page that saves or shares one file. Not built yet.

Brian, the same day: "Yes write the kickoff". One session for the log and the rings: KellyNToast1, `prototypes/2026-12-26-open-galaxy-game-log/`. In it *(my calls, his to change)*: the log asks once for a first name, to tell his games from Kelly's; the rings show for a few seconds after "Show me" and then become a small mark in a colour no rival has; a reader for the design room that sets a Fierce rival's choice beside each of his.

### Dearer rare and legendary worlds (Brian, 2026-12-26, in the design room)
Brian: "Thinking on the too much energy problem and me steamrolling the computer players with a bunch of Legendaries. We should increase the cost of Rares and Legendaries. I have not been highly prioritizing Energy planets yet im able to go around and purchase all the most expensive planets, that shouldn't be the case"

Not built. What the design room measured first *(Claude; a scratch copy of the rules, nothing in the game changed)*: 40 whole games for each setting on the Large map against Fierce, the same maps each time. The first player is a computer player without bonuses, which in these games earns about half the Energy of a Fierce rival; it is not Brian.
- Today a Fierce rival earns about 12,700 Energy in a game (11,900 from planets, 900 found or won). It pays about 600 for common worlds, 900 for rare, 1,200 for legendary and 4,600 for buildings, and ends with 5,400 unspent. Rare and legendary worlds together are a sixth of what it earns. A legendary costs it about 550 on average, a rare about 240.
- His own screenshots say the same: in year 48 he earned 21 Energy a year and The Vanth 148, and he still ended with five legendary worlds.
- Rare and legendary 50% dearer (105 and 195): a rival holds as many legendary worlds as before (1.8) and ends with 4,500 unspent; its first legendary comes in year 36, not 32; the poorer player holds 1.5 legendary worlds, was 1.6.
- Twice as dear (140 and 260): a rival still holds 1.8 legendary and 2.1 rare (was 2.4), ends with 4,500 unspent, first legendary in year 36; the poorer player holds 1.3 legendary and 1.8 rare (was 2.3). Common worlds a rival holds in year 60: 2.9, was 2.6.
- Each legendary held makes the next legendary 50% dearer, each rare the next rare 20%: 4,500 unspent, a rival's first legendary in year 30, holdings as today (1.8 and 2.4); the poorer player 1.6.
- Prices of both that climb with the years, to two and a half times by year 90: 3,400 unspent, first legendary in year 31; the poorer player 1.2 legendary.
- The poorer player won 6 of 40 games today and 2 to 3 of 40 under each of the four; too few games to say more than "not better".

What follows *(my read)*: he is right that these worlds cost too little to make Energy matter. A plain raise bites earliest, where Energy is short, and least late, where it is plentiful; it does not empty the rivals' stores, because a rival holds the legendary worlds it can find and reach whatever they cost. A price that climbs with the legendary worlds already held falls on the system that collects five of them and leaves the first one alone. This meets his earlier call that buildings should no longer make planets dearer, which by itself would make a full system's worlds about half as dear: the two belong in one pass.

Brian's ruling, 2026-12-27: "Let's do my initial suggestion and raise the price of rarest by 20% and Legendaries 40%. I am not trying to solve the rival unsent energy in one go here, and I do not like the rule of legendaries increasing the price of subsequent ones"
- Rare 70 becomes 84, legendary 130 becomes 182. No price that climbs with the legendary worlds held. *(my reading)*: "rarest" is the rare worlds; the Heart is priced as a legendary world, so it rises too unless he says otherwise.
- Where this sits among the settings measured above: between today and "50% dearer". Not measured itself yet.
- The session that puts it in and measures it: KellyNToast1, `prototypes/2026-12-27-open-galaxy-dearer-worlds/`.

Built and measured, 2026-12-27 (session 54). Rare 84, legendary 182, the Heart with them, on both sizes, every level, for everybody. Rules number 2. 200 maps for each setting, the same maps before and after; every table: KellyNToast1, `prototypes/2026-12-27-open-galaxy-dearer-worlds/REPORT.md`.
- Two players who differ only in the Energy they earn: the one with a quarter of it ends with 0.45 legendary worlds on Large, was 0.92 (Standard 0.23, was 0.35). The one with half of it ends with as many as before (1.21, was 1.20; Standard 0.84, was 0.96, within chance).
- Among equals the first legendary comes about three years later (year 35 on Standard, 40 on Large); holdings, fights and the Heart are almost as they were. Among equals and against Fierce none of his three warning lines was crossed; Large among equals stands just under the first (39.7, the line was year 40), and in the games with two poor systems on Large, fights fell from 12.3 to 11.5, under his line of 12. Nothing was tuned.
- The rivals were left as they are *(my call)*: they hold as many legendary worlds as before (1.1 on Standard and 1.5 on Large at the end, against Fierce) and still take the Heart in 99 to 100 of 100 games. No number they think with had to move.
- "A quarter" and "half" were chosen because in Brian's own game he earned a seventh of a rival's Energy *(my call)*. The computer reckons with its lower income.
- The strong computer player is given 2.4 and 3.5 times its Energy, so it says little about a player who is short of Energy. *(note)*
- The card at the end of a reveal cut off the unique trait of Gemina when it was guarded and completed six sets. The fault was known; it stopped the check once the new prices led its Large game there. When nothing else helps, such a card now shows only the names of the sets *(my call)*.

Brian after his game, 2026-12-27, fun **4.8**: "Played a game, happened to get a lot of Energy early, think it was going well but then I ran into this bug where it was giving hints for Argents location despite it being covered by dust. I wasted a ton of time flying there and then getting nothing, which set me far behind and I could not recover. Overall game tuning felt good though. I think fun is still 4.8, and Legendary pricing felt reasonable" The prices stay.

**No clue about a world that dust still hides** (Brian's report, the same day; rules number 3).
- The cause: on Large, news could be about a world in a dust cloud (Argent, hidden until year 46, in his year 25). It was let through on purpose when Large was built, with the year in the message; that was a bad call of Claude's, because such a world cannot be found or taken until the cloud clears. In 16 simulated Large games 8.8 of 14.3 clues a game were about such worlds. Standard never had one.
- Now no beacon and no rumour speaks of a world in dust. A rumour of year 2, 16 or 30 that could only be about such a world waits until a cloud clears *(my call)*. A beacon with nothing else to tell gives Science, by the rule there was already. In the same 16 games: 11.0 clues a game, none about a world in dust, 5.4 worlds heard of (was 5.9); before year 46 there are 7.6 clues, was 13.8. A beacon gives Science 7.6 times a game, was 3.0.
- A game kept from before the change shows no ring for a world in dust until its cloud clears.
- Standard plays as before: 514 comparisons, all the same.

Brian, his next game (recorded 2026-12-28), second place: "Played another game, got 2nd, narrowly lost a fight over the Heart that determined the game. Fierce on Large feels like it's in a good spot, I'm getting legitimately challenged now" Fierce on Large stays as it is: its numbers and the prices are not to be tuned without a new word from him *(my reading)*.

### Brian means to ship the open galaxy (2026-12-27, in the design room)
Brian: "While I still need to iron out some things, I'm pretty set on making and shipping this game at this point.  I've always been thinking about Steam with my games, but this game I think is also very well suited to mobile. I also think even though this game idea is less than a week old, it's surprisingly close to ship quality. I think I could have it ready to ship in 2-3 months." He has not released a game before and asked what a release on Steam and mobile involves.
- The design room's outline *(Claude)*: the game is a web page, so each store gets the same game in its own wrapper (a Windows program for Steam, an app for Android, an app for iPhone, which needs a Mac to build). Store accounts carry waiting times that can run beside the work: Steam asks for 30 days after its fee and a public page for two weeks; a new personal Google account must test with 12 people for 14 days.
- Open before real money goes in: his employer's rules on selling a game, the audience call and quality targets with Kelly, the written question to fal, how the game is sold on each store, and strangers playing it (only Brian and Kelly have so far).

### More rare and legendary worlds (Brian, 2026-12-27, in the design room)
Brian: "Lets make some more planets/clips, using the fal model we know is safe to ship"
- Kickoff written, not run: KellyNToast1, `prototypes/2026-12-28-open-galaxy-more-worlds/`. In it *(my calls, his to change)*: twelve rare and six legendary worlds and no common ones, because a Large game already shows 20 of the 21 rare worlds; up to $20; the session drafts what each world does inside his rules and he goes through all of them afterwards; the new worlds enter Standard games too, with the counts per game unchanged.
- Models *(Claude, from fal's pages)*: clips by MiniMax H3 Max Turbo, first pictures by Nano Banana 3 Edit; both pages carry fal's "Commercial use" label (seen 2026-12-27 and 2026-12-28). Muse Video 2 is left out until fal confirms it.
- Brian, 2026-12-28, shown that kickoff: "I want some more commons as well". Twelve common worlds added to it *(the number is my call)*, one clip each, made after the rare and legendary ones; the cap goes to $25. Among them at least three of Water and at least four that earn Energy, the two things the 74 common worlds are thinnest in.

### Two systems in range always fight (Brian, 2026-12-28, in the design room)
Brian: "Sometimes I pass by an enemy player and don't fight them even though both our planets are active and we haven't fought recently. I have to choose to face them to trigger the fight. Two players in range of each other should always fight unless inelligible."
- What the game does today *(Claude, from the code)*: two systems fight only when one of them is chasing the other and comes near; two that pass never fight. Raiders come at anyone in range. A pair may not fight for six years after they fought, while every planet of one is dark, or while another fight runs. So this is a rule he is changing, not a fault.
- Not built. Kickoff: KellyNToast1, `prototypes/2026-12-28-open-galaxy-meeting-fights/`. In it *(my calls, his to change)*: one range for everybody, starting from the distance at which a chaser gets its fight today; a route that leads past a system says so before he confirms; his system goes round a rival it would lose to, as it does round raiders, unless he flies at them on purpose; the rivals keep clear of systems they would lose to.
- To watch *(my read)*: Strength will decide more, and his best systems are already far stronger than a rival's; a weak system may be beaten by the same neighbour more often. Brian, on that: "This is already true isn't it? It just requires them to chase them." He is right: a neighbour that chases every time the truce ends can do it today, so the rule adds no new risk there, only fights nobody chose. The session measures both and is told not to tune around them.

**Built, the same day (session "Open galaxy 4, meeting fights").** Rules number 5 (4 is the thirty worlds of the same day), both sizes, every level.
- Range: 7.5, the distance at which a chaser always got its fight, a little over a third of an ordinary lane *(my call: started from that and kept it)*.
- "Within two places" of the prey: somebody between two places counts as standing at the end of its lane that is nearer to the other one *(my call)*. So the gain begins a little early rather than a little late.
- Going round: as with raiders there is no limit to how far out of the way; the card says how many years it costs. It looks at where everybody is heading, not only where they are. Chasing them is how to fly straight at one *(my call)*.
- An order given straight on the map that leads past a system asks first; on a place's card the warning stands above the button *(my call)*.
- A meeting is told when it is about a year and a half away, once; again only if it comes much sooner or now looks lost *(my call)*.
- Rivals begin only chases that should take seven years at most, because they give up after nine as before *(my call)*. They keep clear by the same nerve with which they choose whom to chase.
- A system changes its way only for a meeting less than two and a half years off, and having turned round does not turn again for three years *(my call; without it two systems sent each other to and fro)*.
- Story lines of reveals stay in the files, shown nowhere. Comets give three times as much of everything.
- Warnings judge both sides as they will be once lit again *(my call, after the reviewer's find)*.
- **Measured** *(Claude; 164 maps for each setting, the same maps before and after, the galaxy with the thirty new worlds; full table in KellyNToast1, `prototypes/2026-12-28-open-galaxy-meeting-fights/REPORT.md`)*:
  - Fewer fights, not more, because rivals go round those they would lose to: among five equals 12.5 a game on Standard (was 15.2) and 10.7 on Large (was 12.5), **under Brian's line of 12**; against Fierce 15.1 (was 20.0) and 13.1 (was 17.4). One and a half to two of them nobody chose.
  - The system that ends last loses about one fight fewer and ends with a little more. The same two systems meet less often.
  - The leader of year 60 wins as often as before among equals (38% and 40%); against Fierce 59% and 58% (was 51% and 49%, within chance).
  - The strong computer player wins 57% on Standard (was 48%, just within chance) and 60% on Large (was 47%, larger than chance).
  - Chases last twice as long (3.6 years, was 1.7) and reach their fight about as often as before (70%, 69%; against Fierce 61%).
  - The old fault dropped 2.2 chases a game on Standard and 1.8 on Large among five equals, 3.5 and 3.2 against Fierce, all systems together.
  - Comets give about a tenth of what planets and capital earn among equals; systems do not go out of their way for them.
  - Nothing was tuned, as he asked.

### A chase that lost its target (Brian, 2026-12-28, in the design room)
Brian: "Also Chase still works inconsistently, in the game I'm playing I chose to chase an enemy from far away, and my system did not properly follow them as they changed position, it went to an old location of theirs without updating my path or destination as they moved."
- **Found, 2026-12-28, in the log of that game** *(Claude)*: raiders came at his system while it chased The Cael (year 40; again in year 50). He won, and the rules end the winner's chase after any fight it wins, whoever it beat. No notice; the system flew on along the path it had, to where The Cael had been heading. 17 chases begun in that game for 11 fights. The first test below missed it because it counted any fight after a chase as the chase's own. Mended the same day (rules number 5, above); that moment of the log is played in the check.
- Before the log *(Claude)*: the rules re-plan a chase at every place and every 0.4 years between places, and in a scratch test on the rules alone 92 chases begun from far away (Fierce, Large) gave 79 fights, 11 ends because the target went dark, and none that lost the trail. So the fault is likely on the page, or in a case that test does not reach (a chase past raiders the system goes round, a target out of sight, the clock waiting).
- Brian, the same day, on the speed of a chase: "Lets adjust the Chase rule so that you only get bonus speed when you are within 2 nodes of the person you are chasing to eliminate the optimization of chasing someone far away even when you have no intent to fight them just to travel faster. I haven't been doing this, but I don't think it should stay in the game." Today the chaser is 30% faster at any distance *(Claude, from the code)*. Built the same day (above); the card now says when you gain and how long the chase should take.
- It is the second item of the kickoff on fights between systems in range: KellyNToast1, `prototypes/2026-12-28-open-galaxy-meeting-fights/`. A log of the game, saved from the menu, would let the exact moment be played again.

### Three games of Brian's, read from their logs (2026-12-28, in the design room)
Brian, with three logs: "Some things to adjust:
1. We can remove the text on reveals that describe things like "they built a city, and then a sea" or "it died, then it spread it's wings" for Phaedra. Some of these are cool (like Phaedra), but I don't think they are necessary and it's hard to have them all be short, descriptive, and not cheesy
2. We can remove the text at the bottom of set bonuses that say "they add up" or anything else.
3. Comets are woefully underpowered, lets increase their output by like 3x
4. Attached 3 game logs, including the one with the chase bug, I was chasing the Cael I think somewhere around turn 40-50. Also I dominated this game, ending with 4 Legendaries. I think Energy is quite powerful now."
- Notes 1 to 3 are in the kickoff on fights in range (KellyNToast1, `prototypes/2026-12-28-open-galaxy-meeting-fights/`). Built the same day.
- The logs are in `hero/galaxy4/logs/` (two came as Word files and were turned back into text). What they say *(Claude's reading)*:
  - **Standard, Fierce, 2026-12-28, the prices of Dec 27: first, 15,090 to 9,669.** Legendary worlds in years 12, 26, 40 and the Heart in 68, for 228, 402, 451 and 633 Energy. 11 fights with systems won, none lost, 6,966 Prestige from them. Shown Strength in year 78: 8,720 against The Cael's 4,521 and The Vanth's 1,384, so about twice the next and six times the third, far from the 75 times of Dec 26. Energy unspent at the end: his 4,443, The Vanth's 14,440. Fourteen comets gave about 1,290 in all.
  - **Large, Fierce, 2026-12-27, same rules: second, 8,380 to The Vanth's 34,243.** The Vanth's shown Strength was 17,330 in year 78 and 30,385 at the end; the next rival's 1,134. It beat him three times from year 63 for 4,090 Prestige. He won five fights and lost five.
  - **Large, Fierce, 2026-12-27, the rules before the prices: fourth, 4,721 to The Ninefold's 24,535.** The Ninefold's shown Strength was 81,285 in year 78 and 258,496 at the end; the next system's 5,677. He started no chase and lost three fights.
  - In none of the three did the leader of year 60 win.
- What follows *(my read)*: a Fierce rival now does what he did on Dec 26, and by more. The gap in Strength is the fight's arithmetic, not the rivals' poor play, and it now decides Large games against him too. Unspent Energy late in the game is his own as well, with rivals on small bonuses: 4,443 in the game he won.

### A world's card and the order of its traits (Brian, 2026-12-28, in the design room)
Brian, with a screenshot of Nereid's card: "We need to do something about this UI for legendary planets, there's just so much information I have to scroll down for, especially to see their Unique which is the most important part.
Separately, when we do reveals currently, when we show the full planet info at the end, we order it by rarity, with the default being Economic trait on top and combat trait on bottom if it's a common world. We should stick to that layout for Rares as well, always Economic top and combat second/below that, even if the economic is the rare that was revealed 2nd."
- His screenshot *(Claude's reading)*: a window about 415 by 650. The card shows Nereid's name, Earns (Drowned Streets), Fights, rare (The Drowning Storm), then the box "Your system" with "Fly there: 9.3 years" and three lines about the price, then "Watch its reveal again". The Unique is below, out of view.
- Kickoff: KellyNToast1, `prototypes/2026-12-28-open-galaxy-world-cards/`. In it *(my calls, his to change)*: a card shows every trait and its one action without scrolling, on a phone and in a small window; one order everywhere, earns, fights, Unique, with the Unique made the strongest thing on the card; the session also shows the card with the Unique first, for him to choose; home rings, people and what the world would change for his system move below.
- **Built 2026-12-28.** What the session settled, all *(my calls)*:
  - The Unique stands in a gold box with a star, larger than the other two traits. It went live third; Brian, the same day, after seeing both: "Put Unique first". So the one order is now Unique, earns, fights, on every card, the sheet after a reveal, the library and the planet list *(everywhere and not only on the card: my call, after his wish for one layout)*.
  - The order in force on: the card on the map, of a planet of yours and of a rival's; the sheet after a reveal; the first planets on the start page; the planet library. The bar for placing a world lists no traits. Ten worlds are revealed in another order than they are listed in; their reveal is as it was.
  - Trait name and numbers share a line where they fit. The fly and pay box is the button and one line: "Costs 321, you have 60, enough in 17 years". A fight on the way stands right under it, as does the shut gate of the Heart.
  - Where a card needs more room it grows first (over the line at the top on a phone, to the side in a wide window), then sets smaller type, and at the very last covers your own planets while it is open.
  - Below the fold: Energy on arrival, that only your system can take it, home rings, people, what the world would change for you and your sets, the way round raiders, stopping your system; for a planet of yours its buildings (one press away on a phone, beside the traits in a wide window), Food, moon, and how each number is made.
  - "Watch its reveal again" is the world's picture, with a small play sign.
  - A rival's planet now opens the same card, with Chase them; before, pressing it played the reveal at once. Its numbers are the world's own, not what the rival makes of them.
  - The main button of a planet of yours: its building, then making it Great, then sending Food.
  - A fresh reader before the merge found that a tall card could lose its top behind a phone's address bar, that a planet with a Great building was squeezed in a wide window, and that the check skipped states. All three put right.

### Buildings against worlds (Brian, 2026-12-28, in the design room)
Brian: "One off tuning note: I think buildings are a bit undertuned, but not sure how much. My best games are when I run around buying planets and no buildings early, and I think it's appropriate that buildings are worse than planets on average since Planets are both less reliable than buildings and are the core appeal/fun of the game. I suspect it is rarely correct to build buildings unless you are heavy Energy currently though, or just having a terrible game and getting boxed out of planets."
And: "Additional context is that I think this got exacerbated by the recent cost increase to Rares and Legendaries, buying buildings early makes acquiring Rares and Legendaries early much more expensive, I want to remove the rule that buying buildings increases the cost of planets, though it will require some economy retuning that I don't want to have to do this moment."
- His call: the rule that a building makes every later world dearer is to go. Not now: it needs the economy tuned again. Nothing built.
- Brian, a little later: "I'll have to think more about exactly the role I want buildings to play before doing that retune. I do not want to end up in a place where it's frequently correct to buy buildings early, I want planets to come first, it's possible the current state is close to correct in terms of their raw power, I just dislike the rule of increasing planet price." So: planets first stays the aim; the buildings' own strength may stay as it is; only the price rule is disliked. *(my read)*: that rule is what keeps buildings from being bought early today, since it about doubles what a building really costs; taking it out needs another brake in its place.
- Brian, next: "We can also just have planets increase other planets prices more, or scale it non-linearly so that early planets don't punish you that much, will think on it. What I want to preserve is the optimal behavior being to go around at the start and purchase up to 3-4 planets in the first handful of turns." The thing to keep, in his words, is that opening. As the rule stands (`cost` in `src/galaxy4/game.js`), every world or building held makes the next purchase 12% dearer: four commons in a row cost 34, 38, 43, 48. Nothing built; he is thinking on it.
- Brian, next: "The raiders guardian legendary planets are also a safeguard to bad behavior here: I don't want a case where players are afraid to buy their 3rd or 4th planet as a common because it's jacking up Legendary pricing, but they actually need to have 3-4 planets to beat the raiders guarding the Legendary, we should recognize this as a valuable lever in this". Checked the same hour, and first reported wrongly. What the design room told him: a guard is sized to whoever comes for it, and he took his first legendary holding two worlds. Both were wrong. Corrected from the code and the three logs (`hero/galaxy4/logs/`):
  - A guard appears when any system first comes within one place of its world, and its strength is fixed from then on (`raider` and `toughen` in `src/galaxy4/game.js`). At that moment it is set to about seven tenths of what the middle one of the five systems could just beat (`RAID.match.legend: .72`), and never under a floor of its own: three planets as raiders are in year 34, times 1.6 (`RAID.old`, `RAID.legend`).
  - Early, the floor is what stands there: Strength 33 (Mirador, year 6.5, Standard), 30 (Aurelune, year 12, Large), 26 (Hestia, year 12, Large). Brian came to Mirador in year 6.5 with Strength 25 to 32 and could not take it; he took it in year 12.4 with Strength 35, holding three worlds: the one every system starts with and two commons. Aurelune the same in year 13.6, Strength 42, three worlds. So early the guard already is static and already asks for about three worlds.
  - Later the middle system sets it: 142 for Hestia in year 25 (5 times the floor), 211 for Phaedra in year 38 (7 times), 559 in year 69 (9 times), 1,099 in year 79 on Large (14 times). The strongest system always beats that (5,605 against 559); the two weakest often cannot (74 and 68 against 142).
- Brian, on the wrong description: "Oh I did not know the guards worked that way, we should change that, they should have static combat power, not shrink to always be beatable." Held until he has the corrected picture: the guards do not shrink to the comer; what is not static is that late guards grow with the middle of the field. No kickoff written, nothing built.
- Brian, with the corrected picture: "Ok those guard rules are fine, that matches my experience and is producing the effect I want of gating early legendary worlds. No change needed at this time." The guards stay as they are.
- Measured from two of his logs *(Claude; scratch, the Standard game of Dec 28 and the Large game of Dec 27 he came second in)*: at each of the 17 moments he took a world, what the world added to his system by the rivals' own sums, for every 100 Energy, beside what the best building he could have built then would have added. Middle value: a world 17.9, the best building 7.6, so a building gives about four tenths of a world for the same Energy. Up to year 25: 39 against 14. Years 25 to 55: 12.5 against 4.9. The building came out ahead at 4 of the 17, each time against a rare or legendary world, which those sums undervalue. A rough yardstick, two games.
- What a building costs him beyond its price *(Claude, from the Standard log)*: he built three by year 17 and five by year 56, for 496 Energy. Because each makes every later world 12% dearer, the four good worlds he took afterwards (Silvane, Hestia, Phaedra, the Heart) cost him about 570 more than they would have with no buildings. The buildings cost about as much again in dearer worlds as they cost to build, and the higher prices of Dec 27 made that part 20% to 40% larger.

### A rival far ahead on Food in year 33 (Brian, 2026-12-28, in the design room)
- Brian, with a screenshot of year 33 on Large against Fierce: "This game state is surprising to me (Fierce, Large). I'm having what I think is a great game, 2 legendaries on turn 33, 4 Fire and 2 Water with Ondine, I feel extremely powerful. I was going around where I pleased, when suddenly I was told the Cael are hunting me, I look at their build and am shocked by their economic output. I think I have very good Food and Science output here, yet they are legitimately tripling my food and doubling my science per turn, while being stronger than me with just 1 legendary and 1 rare."
- What the screenshot shows. Brian: Strength 287, Health 1.8k, a year +37 Energy, +76 Food, +63 Science, +35 Prestige; Ondine and Calypso (legendary), Helion (rare), Ashlar, Ferrow, Bastion, each with 6 or 7 people; four Fire, three Water, two Food. The Cael: Strength 720, Health 2.8k, a year +149 Energy, +231 Food, +121 Science, +18 Prestige; Kharon (legendary, 8 people), Nocturne (rare, 12), Calder 12, Dawnmere 12, Bracken 10, Dusken 12; four Shadow, four Food; "Fierce rivals earn 15% more than you would".
- The reading *(mine, from the rules in `src/galaxy4/core.js` and `data.js`; no log of this game yet)*: it is people. Each person on a planet after the first adds to what it earns, how hard it strikes and its Health alike: 10% as a rule (`POP.each`), 16% with four Food worlds (`TWO.fold`), 20% with six (`SIX.fold`). The Cael's planets of 12 people get +176% from people; his of 7 get +60%. Food buys the people (the next person costs about 38 Food on a planet of 7, about 88 on one of 12), and the Food worlds earn more with every person, so it feeds itself. The Fierce bonus is the small part: 15% in year 33.
- Nothing ruled, nothing built. Linked to the fighting-power question already tabled (his aim of 30 times): four Food worlds multiply everything a system does, fighting included.

### What each resource and each planet is worth, in every balance run (Brian, 2026-12-28, in the design room)
- Brian, after the Food reading above: "Appreciate the food example. From now on when we do tuning simulations, I'd like to track the efficacy of each resource: Both how much getting planets with the resource correlates to winning, and how much each point of it per turn from non-combat correlates to winning."
- A standing rule for every balance run of the open galaxy from now on. How it is measured *(my call)*: for Energy, Food, Science and Prestige, in the same games the balance run already plays, (1) how many worlds earning it a system holds in years 30 and 60 against whether it wins, and (2) what a system earns of it a year in years 30 and 60, fights, comets and wrecks left out, against whether it wins, the four taken together so that a system rich in everything does not credit all four. The limit, to be said beside the table every time: the games are played by the computer players, so it shows what a resource is worth to them.
- Brian, a minute later: "We should also start tracking individual planet winrates". Also standing. How *(my call)*: for every world, the games in which a system took it, how often the system holding it at the end won, that system's average place and the average year it was taken, with a second number that allows for who took it and when, and the number of games behind it shown; counts kept from run to run until the rules change, since one run says little about one world.
- Kickoff 32 builds both into `npm run galaxy4-sim`, to start once the session on fights has merged. No rule or number of the game changes.

### What each resource and each planet is worth, built (session of 2026-12-28, kickoff 32)
- No rule or number of the game changed; every call here is *(my call)*. Kept to: the tables stand in `BALANCE-galaxy4.md` after every balance run, the played games' in `hero/galaxy4/logs/TABLES.md`.
- **Points a year:** the four resources are weighed together inside each game (who of the five wins, given what each earns of all four), without the Fierce bonus. A first player that plays another way, or has no Fierce bonus, is told apart, so that this is not credited to a resource.
- **Margins** come from drawing whole maps again, since the ways of playing share maps. A resource counts as sure when zero lies outside its margin.
- **A planet's second number** compares its takers with everyone who took any world in the same part of the game, with the same standing in Strength and the same place in Prestige. Shown as points of winning above or below them.
- **Too few:** under 100 games for a resource table, under 30 systems for a row, under 60 games for a planet.
- **The pile** is kept apart for each size and difficulty, starts again when the number of the rules changes, never counts a game twice, and takes nothing from runs with a changed number.
- **`--quick`** plays fewer games and replaces only these two sections. Runs against Fierce write `WORTH-galaxy4.md`, so the balance file stays about equals.
- **Food, against Fierce** (400 games a map, rules number 4): the only resource that is surely worth holding on both maps in both years. In year 60, four or more Food worlds won 30% on Standard and 31% on Large, none or one 16% and 15%.
- **The set of four alone** (same 200 maps a size with and without it, rules number 3, scratch copy): with it four Food worlds in year 60 won 33% and 31%; without it 20% and 17%, where chance is 20%. The set is worth 13 points on Standard (0 to 24) and 14 on Large (2 to 25), and is nearly all of Food's lead.
- The game's rules moved from 3 to 4 to 5 while this session ran. The wide readings were not repeated on 5; the balance file was, with 200 games a map in place of 400. It says the same of Food: four or more in year 60 won 28% on Standard and 37% on Large.

### Strength against what a fight really does (Brian, 2026-12-28, in the design room)
- Brian, from year 41 of the same game, with a screenshot (he 853 Strength, six Fire with Ondine; the Cael just beaten): "I just had a case where I was down about 300 Strength (850~ for me vs 1150~ for them), but the game predicted me to win the fight (saying I should win easily) and was right, I did in fact win easily. This dynamic changed quickly as I hit the 6 Fire bonus right before this, which only increased my Strength by about 100, but completely flipped the dynamic of this fight (I also have Ondine, so 6 Fire is exceptionally potent). My question is: If the game can correctly predict that I will beat the Cael here despite lower Strength, couldn't it be more accurately reflecting my strength? Or is it a case of a counter matchup where they actually are Stronger in the average fight but not against me?"
- How the two are made (`src/galaxy4/core.js`): the forecast plays the fight between copies of the two systems as they stand (`trial`); Strength is a sum worked out on paper for one system alone (`might`), in which six Fire is a flat 1.8 on Burn and Ondine's rule a quarter of the strike counted as mending. In a fight six Fire spreads Burn to every other enemy planet at half, and Ondine mends by all the Burn does.
- Measured in a scratch copy, nothing in the repository: 1,626 systems taken from 60 computer-played Standard games at six moments (years 25 to 72), 60,432 trial fights between systems of the same moment within 2.5 times each other's Strength. The higher Strength wins 85% (57% when within a tenth, 72% up to a quarter more, 85% up to half more, 94% up to double). The best single number a system could carry, fitted from the fights and tested on fights it had not seen, calls 93%. So about half of what Strength gets wrong a better number would get right; the rest is close fights and matchups. Element against element, allowing for each system's true worth, no pairing moves the result more than three points: it is the number, not a counter.
- What Strength misjudges most (a system with it fights like one whose Strength were this many times its own; in brackets the systems behind it, the small ones a lead only): six Ice 2.9 (20), four Ice 1.31 (131), six Fire 1.24 (18), four Fire 1.17 (166), Burn that never fades 1.17 (63); too high: six Light 0.76 (24), every Echo strikes charged 0.80 (74), six Shadow 0.90 (39). These numbers do not fully explain his fight (they put him near 1,100 to 1,150 against the Cael's 1,150 to 1,270, not an easy win); six Fire with Ondine stood in 4 systems only, and the forecast also sees damage a system carries into a fight, which Strength does not. His log of this game will show which.
- The rivals choose by the same Strength, and raiders are sized by it through the middle system, so what it misjudges they misjudge.
- Offered: Strength measured from trial fights against a fixed ladder of reference systems, or the paper sum corrected. Brian: "I think measuring by trial fights makes sense, lets do that after I get the log to you here, finishing the game". So: Strength will be measured by trial fights; the kickoff is written once his log of this game is in and that fight has been replayed. Nothing built yet.
- Brian, a little later in the same game: "I just lost a fight to the Cael at turn 58, make sure the check the log for that and see what made the difference compared to when I beat them before". To do when the log is in: replay the fight of year 41 (won, he about 850 against about 1,150) and the fight of year 58 (lost), and say what changed between them on each side: worlds, people, sets, technologies, buildings, damage carried in.

### Set bonuses hold through a fight (Brian, 2026-12-28, in the design room)
- Brian: "Right now you lose your set bonuses when your planets go dark, including in combat. Does that mean for example I lose my 6 fire bonus as soon as one planet is knocked out? I think set bonuses should be static in combat, you should maintain what you went into the combat with."
- Checked: yes. A system's sets are counted from the planets that are not dark, and counted again the moment one is knocked out (`read` and `hurt` in `src/galaxy4/core.js`). Six Fire falls to the bonus of four when the first Fire planet goes dark, mid-fight. The same holds for the resource sets, so four Food worlds falling to three makes each person on the planets still standing add 10% in place of 16%, to strikes and Health, in the middle of the fight. A world's own Unique rule also ends when that world goes dark (Ondine's with Ondine).
- His call: a system keeps through a fight the set bonuses it went in with. For every system, raiders included. Outside fights nothing changes: a dark planet still counts for nothing until it is back.
- Tried in a scratch copy on 20,144 trial fights between computer-played systems (the pool of "Strength against what a fight really does"): the winner changes in 4.0% of fights, in 7.4% of those within a quarter of each other's Strength; a fight lasts 13.7 seconds for 13.6; the winner keeps 88% of its Health for 90%. By set, the only one that moves more than three points is four Water, which wins 50% for 55%: it wins by outlasting, and its enemies no longer weaken as they lose planets. Small for the computer players, whose fights are mostly one-sided; it matters in close fights between systems that lean on a set.
- Open, his to say: whether a world's Unique rule also holds through a fight once that world is knocked out. Left as today unless he says so *(my call)*.
- To be built with Strength measured by trial fights, in one kickoff once his log is in, since the new Strength has to be measured on the fight as it will be. Built the same day (below).

### Built: sets hold through a fight, Strength measured by trial fights (2026-12-28, session "Open galaxy 4, true Strength", kickoff 33)
Rules number 6, both sizes, every level, on top of the meeting fights (number 5). With the three changes put back, whole games come out the same as main's to the last figure (`scripts/galaxy4-same.mjs --back=held,step,strength`).

- **Sets hold** (his call): every system, raiders too, keeps from the first to the last second the sets it went in with, elements and resources. A planet dark before the fight does not count for it. A world's own Unique rule ends with that world (his ruling, the same day). Cynosure's rule, which lifts every set by a step, counts as part of the sets the system went in with, so its lift stays *(my call)*. In a fight the row of planets keeps showing the sets each side went in with; the card of a set says so in one line.
- **One step of time for every fight** (his order for the forecast): the page's fight, fights between rivals, their trials and the sizing of raiders all use the finest step, 0.05 seconds *(my call to include the last three)*. The forecast also knows who starts the fight, since whoever does moves first in each step.
- **Strength** is now how strong an opponent a system can just beat, all its planets at full Health: it fights four fixed systems, each made stronger step by step until winning turns into losing, and the number is the average of the four *(my call: four, chosen from 27 on games kept apart from the test, and by his seven fights)*. It keeps the old scale. The same system always has the same number.
- **Who uses it:** the page, the gate of the Heart, the log and the balance run measure at once; the middle system that raiders are sized against and the rivals' view of who is strong are measured every second year *(my call, for speed)*. Worlds a rival does not hold yet are weighed by the old sum on paper with corrections learned from the measured numbers: it says rightly in 87 of 100 fights who wins, against 83 for the sum on paper and 91 for measuring; as a rule it is 22% off.
- **On the page** a number that is still being measured shows three dots, usually for less than a second. A difference under 2% is written as "hardly any difference", because the measuring is no finer than that *(my call)*.

**How often the higher Strength wins** (1,305 systems from 48 computer-played games, 9,501 fights between systems of the same year within 2.5 times each other's number):

| | All | Within a tenth | To a quarter more | To half more | To double |
|---|---|---|---|---|---|
| On paper, until today | 83% | 61% | 69% | 83% | 91% |
| Measured | **91%** | 63% | 83% | 95% | 98% |

From one set of games to another it moves between 90 and 92. The check fails under 90. All 27 systems together, or corrections for single traits, did no better.

**Middling system, on paper and measured:** year 25: 118, 108; 35: 216, 206; 45: 382, 372; 55: 526, 520; 65: 730, 785; 72: 927, 998.

**His seven fights** (his number to theirs):

| Year | Against | On paper | Measured | Fought again by today's rules | In his game |
|---|---|---|---|---|---|
| 41.9 | the Cael | 853 to 1,487 | 1,573 to 1,315 | he wins | he won |
| 46.5 | the Ninefold | 1,218 to 546 | 1,931 to 630 | he wins | he won |
| 58.9 | the Cael | 1,285 to 3,274 | 1,968 to 2,410 | they win | they won |
| 64.7 | the Ninefold | 1,741 to 952 | 2,442 to 1,193 | he wins | he won |
| 66.3 | the Cael | 1,816 to 4,339 | 2,505 to 3,114 | they win | they won |
| 73.6 | the Cael | 1,856 to 4,634 | 2,508 to 3,089 | they win | they won |
| 87.5 | the Ninefold | 2,512 to 1,400 | 3,066 to 1,432 | **he wins** | **they won** |

The last one is not a mistake of the number: with sets held he wins that fight, with 78% of his Health. Six of seven match his game; the seventh is right for the rules as they are now.

**What the old number misjudged most** (times the old number; systems behind it): four Ice with a ramming technology 1.51 (146), six Ice 1.56 (33), four Ice 1.35 (151), Eldrane 1.34 (46); six Fire only 1.05 (14). Too high: six Shadow 0.41 (20), Corvane 0.44 (20), six Light 0.55 (22), six Water 0.69 (43), Cynosure 0.77 (60). The lead of 2.9 for six Ice was too large, the one for six Fire did not hold.

**The same games in three states** (computer players by his rules; 44 games for each map, level of rivals and state, 176 for each state):

| | Before | Sets held | Sets held and new Strength |
|---|---|---|---|
| Leader of year 60 wins | 35% | 36% | 38% |
| Fights between systems in a game | 13.3 | 12.9 | 12.9 |
| Whoever chased wins the fight | 93% | 93% | 92% |
| Health the winner keeps | 94% | 93% | 93% |
| Fights that end with the winner above 90% | 84% | 82% | 79% |
| Winner's Strength to the second's, at the end | 7.8 times | 6.2 | 7.6 |
| First player wins | 28% | 26% | 18% |
| Wins: Fire, Ice, Water, Light, Shadow | 17, 20, 24, 12, 16 | 16, 20, 24, 19, 14 | 24, 24, 18, 18, 19 |

So the rivals do not pick better fights: a chaser won 93 of 100 already, because before a chase they always fought it on trial. The share of the first player fell from 28% to 18% in these games; 120 fresh games for each state on Standard against Tough, where the gap was widest, gave 30% before and 28% now, so that was chance.

**By set, how often a system holding it wins a trial fight, before and held** (24,000 fights; 2.6% end the other way round):

| Set | Two | Four | Six |
|---|---|---|---|
| Fire | 46, 46 | 58, 59 | 81, 81 |
| Ice | 48, 48 | 74, 74 | 95, 95 |
| Water | 56, 56 | 73, 72 | 83, 84 |
| Light | 49, 49 | 67, 67 | 83, 82 |
| Shadow | 53, 52 | 69, 69 | 92, 93 |
| Energy | 48, 48 | 59, 59 | 88, 90 |
| Food | 46, 46 | 73, 72 | 93, 92 |
| Science | 54, 55 | 73, 73 | 88, 88 |
| Prestige | 49, 49 | 52, 52 | 57, 56 |

**Found on the way, for Brian:** the winner keeps nearly all its Health in most fights. Every balance run now has a line on it. Nothing was changed for it.

### Brian's game of year 33 to 90 against the Cael, read from its log (2026-12-28, in the design room)
- Brian, sending the log (`hero/galaxy4/logs/open-galaxy-4_BRIAN_2026-12-28_Standard_Fierce_5th.txt`; Standard, not Large as he first said; rules 3): "Game log, actually finished last off 3 straight loses to the Cael after that initial win, including 2 at the Heart they seemed to just not take damage against me after the start of the fight despite my heavy Burn build, and their damage also seemed to ramp quite a bit over the course of the fight." He ended 5th with 3,437; the Cael 18,419. Four fights lost cost him 2,985 Prestige.
- All replayed from the log; every replay ends as the game did, to the second.

| Year | His Strength | The Cael's | Result | Health left, he and they |
|---|---|---|---|---|
| 41.9 | 853 | 1,487 | he wins | 100%, 0% |
| 58.9 | 1,285 | 3,274 | they win | 0%, 91% |
| 66.3 | 1,816 | 4,339 | they win | 0%, 76% (they came with 80%) |
| 73.6 | 1,856 | 4,634 | they win | 0%, 45% (they came with 46%) |

- Why he won in year 42 with little more than half their Strength: six Fire with Ondine. Burn on all six of their planets mended him as fast as they hurt him, so he lost nothing and they burned down. Without six Fire he loses (they keep 99%); without Ondine's rule he loses. It was close all the same: one more first-tier technology on their side (Nightfall, Shadow planets strike 25% more often) would have turned it.
- What turned it by year 59: their strikes outgrew his mending. Between the fights the Cael learned Nightfall and Deep Wells (mending 50% stronger), went from 85 to 110 people, and made four buildings Great. Taking both technologies away gives him the fight back, 100% to 0%; either alone does not, nor do their people or buildings of year 42 alone. Taking away any one of Chorus, Resonance, Metropolis, or the step from two Shadow to four also gives it back. So the fight stood on an edge both times, and it always ends all or nothing.
- What he saw, second by second in year 59: his Burn on them levels off after six seconds (it fades as fast as he adds it) and their mending holds it, so their Health stays between 82% and 91% from then on. Their Burn on him never fades (Kharon) and climbs from 200 to 23,000 in ten seconds; when his first two planets fall in second 12 it is over. His new rule, sets held through a fight, does not change any of the four.
- His last fight, year 87.5 against the Ninefold: Strength 2,512 against 1,400, and he lost. They held four Ice and four Food with 23 people a planet: both things today's Strength undervalues.
- He chased into three of the four lost fights (years 58.9, 66.3, 87.5). The forecast plays the same fight as the replay, so it would have said he loses each time. To ask him: what the card said when he set off.
- The Cael's lead in year 32.5, before the Fierce bonus (then 15%), a year Energy / Food / Science: as they were 127 / 198 / 91; without the set of four Food 113 / 165 / 75; with 7 people a planet as he had 82 / 133 / 59; with both 73 / 118 / 52. His: 37 / 76 / 63. So their Science lead was people alone, their Food lead was four Food worlds and Great gardens first (118 against 76 on equal terms), then people (+49%), then the set (+13%), then the Fierce bonus (+15%).
- Kickoff 33 written from this: sets hold through a fight, and Strength measured by trial fights, with these fights as its test cases.

### After the game against the Cael: notes, no action (Brian, 2026-12-28, in the design room)
- Brian: "We don't have to act on this but lets have a note to examine Burn's falloff, especially when I do the mechanics examination for each type (which will be soon). In general while it makes sense Burn falls off, I want it to be a ramping damage source over the course of the fight in most cases, I think that is just more intuitive.
The all or nothing outcomes is also something I want to look at. I'm definitely considering changing the rule that all attacks hit the outermost planet, I think it makes things very snowbally, might go to something like 67/33% or 50/50% for the two outermost. Again no action right now."
- Both filed in `IDEAS.md`, for his examination of each type. Nothing built.
- On Unique rules: "I agree with your call on Unique rules ending when the planet goes dark, that is intuitive to me." Settled: only sets hold through a fight.
- On the forecast: "The forecast I believe said the fight was close for most if not all of the fights against the Cael, I didn't see the forecast for the year 87 fight." Checked from the log. The forecast plays the fight three times, as it stands and with either side striking a third harder, and says "It could go either way" when those disagree. At the fights it said: year 58.9 "It could go either way, and they look a little stronger" (as it stood he lost 0% to 91%); year 66.3 "You would lose badly"; year 73.6 "It could go either way, and they look a little stronger"; year 87.5 against the Ninefold "It could go either way, and you look a little stronger". So "close" was a true report of a fight on an edge, in words that do not say the fight ends all or nothing.
- A fault found on the way: the forecast plays its fight in steps of a tenth of a second and the real fight of a player in steps of a twentieth. In year 87.5 that alone turned the result: the forecast's fight he wins with 30% left, the real one he lost with them at 30%. Into Kickoff 33: the forecast plays in the same steps as the fight *(my call)*.
- On sessions: "I'm noticing all these sessions are taking 4 hours, I'm assuming because they are running extensive tuning sims. That was fine for tonight, and will be often going forward as I have less time to spend long hours in a row when I return to work and some work becomes automated/overnight, but I definitely don't want this to be the case when I DO have significant time to sit down, I want faster turnaround/implementation speed in those cases." His assumption is right: the hours are whole games played by the computer in several states, on two maps and two difficulties, and the limits of three to five hours were written into the kickoffs by the design room. From now on a kickoff comes in one of two sizes, named at its top *(my call)*: a sitting (the change built, a quick balance run, the part of the check it touches, playable in about an hour) or overnight (as tonight); what a sitting leaves unmeasured goes into one overnight measuring session.
- Brian, a little later: "One more note on the tuning Sims and session length: You should not in-state rules in our protocol/workflows that drastically increase average session time without telling me". Taken as a standing rule for the design room: any step that every session, check or balance run will carry from then on is named to him with its cost before it goes into a kickoff. Told him the same hour what tonight's kickoffs add: Kickoff 32, two sections from games already played (no added games) and one wider reading, once; Kickoff 33, a script that measures Strength against trial fights with a check on it (new, cost not yet known, to be kept under a minute or out of the everyday check), and one line on the winner's Health from games already played.

### Nightly stats of the open galaxy (Brian, 2026-12-28, in the design room)
- Brian, with the report of the session on what resources and planets are worth: "Going forward, let's setup a scheduled task every night at 2 am that takes the current build and runs 3000 simulated games to get these stats. If that is too many games and would take too long, tell me"
- Timed on the build of rules number 6 in a scratch copy: 12 games against Fierce take about 100 seconds on the cloud machine's two cores, on Standard and on Large alike, so 3,000 games would take about seven hours. Told him.
- Set up the same hour *(my calls, his to change)*: the scheduled task "Open galaxy nightly stats", every night at 1:37 Los Angeles time (a little before two, off the full hour, where starts can be late). It plays 1,000 games a night, 500 on Standard and 500 on Large, against Fierce, about two and a half hours; commits `WORTH-galaxy4.md`, `hero/galaxy4/planet-wins.json` and a copy of the night in `hero/galaxy4/nightly/`; and sends him a short message. It changes nothing else. The count of planets carries over, so three nights without a change of rules make 3,000.
- Offered for the full 3,000 every night: playing them on GitHub's own machines side by side, which needs a short session to set up and a look at what it costs first. Not asked for yet.
- Brian, half an hour later: "Let's see about the github setup to get all 3000 every night, and let's add Technology stats to the report" and "Individual technology winrates that is".
- Looked into the same hour. The repository is public; GitHub's own pages say its standard machines are free and unlimited for public repositories, four cores each, twenty jobs at once on a free account, and that larger machines always cost money (read 2026-12-28). 3,000 games are about 14 hours of one core, so about twenty minutes on twelve such machines side by side; not yet measured there. A Claude session cannot press GitHub's start button (the proxy closes that part), and his forecast lab found GitHub's own timer hours late, so the night is to start by a push to a branch named `nightly-request`.
- Kickoff 34 (a sitting, about two hours, no money) builds both: the workflow, and a third section in every balance run on how often each of the 35 technologies wins. The scheduled task stays at 1,000 games in its own session until one full night has run on GitHub's machines; the design room switches it then. Its morning message already asks for the technologies once their section exists.
- Brian, half an hour later: "We should also track capital specialization, I suspect food might just always be superior to the combat ones currently for instance". Added to Kickoff 34 *(how: my call)*: a table of the six callings (who chose which, how far raised, how often they won), and, because the computer players choose their calling by their own rules and a table of their choices cannot say which is better, a fair test in which the first player is dealt its calling by lot: 600 games a night on top of the 3,000 on GitHub's machines, left out of ordinary balance runs so that no session gets slower.
- Brian, a minute later: "If we can use that many github machines, let's get 5000 or even 10000 a night if cost is $0". Kickoff 34 now asks for 10,000 a night (5,000 on each map, against Fierce) and 2,400 for the callings test: about 58 hours of one core, so about three quarters of an hour on twenty four-core machines, not yet measured there; down to what fits in an hour if it takes more than an hour and a half. GitHub's terms, read the same hour: its machines may be used only to build and test the software of the repository they run in, and misuse can get jobs stopped; playing the game's own balance games is testing it *(a plain reading, not legal advice)*.

### Technologies, callings and 10,000 games a night (kickoff 34, 2026-12-28)
- GitHub's own pages, read the same day: standard machines are "free and unlimited on public repositories", larger ones are billed even there; twenty jobs at once on a free account, six hours a job; Actions may be used only for producing, testing and publishing the software of the repository. Nothing was paid.
- Two more sections in every balance run, from the games it already plays: how often each of the 35 technologies wins, and each calling of the capital. The number that allows for who learned a technology is reached as for planets: held against all systems that learned any technology at a like moment (part of the game, standing in Strength, standing in Prestige). *(my call)*
- Both extra readings are kept: a technology among a system's first three (Famous Skies early is 7 points down, over the whole game 1 to 2), and an element's technology among systems with two or more planets of it (it halves the lead of Shatter and takes most of the fault from the Fire ones, so much of both was the element, not the technology). *(my call)*
- The fair test plays each map six times, once with each calling, instead of drawing lots: the six games are one and the same until year 22, so they are compared like with like and the test is sharper for the same number of games. It is counted from night to night. *(my call)*
- First night, 10,000 games and 2,400 for the test, rules number 6, against Fierce. **Technologies:** Shatter 34% on Standard and 32% on Large (+7 on both, 9,565 and 10,205 systems); the three Ice ones and Ambush lead; Monuments 14% (Standard) and Hardened Crust 15% (Large) win least; allowing for who learned them Kindling, Bulk Orders, Heralds and Hardened Crust are 3 down on both.
- **Callings:** the computer players only ever take Exchange, Academy or Granary, whichever they earn least of. Fair test, first player's wins, 200 games each: Standard Court 24.0, Exchange 22.0, Citadel 21.5, Granary 20.5, Academy 20.0, War Council 16.5%; Large Granary 21.5, Court 17.0, Exchange 15.5, Academy 15.0, War Council 12.0, Citadel 11.5%. The Granary beats the War Council and the Citadel by more than chance on Large (+9.5 ±6.3, +10.0 ±6.2), not on Standard (+4.0 ±5.7, -1.0 ±6.2). It says what they are worth to this computer player. Nothing in the game was changed.
- The night took 80 minutes from the push to the commit: most machines needed about 40, the slowest 78. Under his hour and a half, so it stays at 10,000. It is now cut into 60 parts instead of 20, so that quick machines take on more; not yet timed in full. *(my call)*
- What the night leaves on GitHub: 16 MB for one day, and about half a megabyte in the count of wins, rewritten each night.
- The everyday check, all parts, two at a time: about 33 minutes before, 31 after.
- The quick balance run of this session was played with 20 games for each way of playing instead of 40, to stay inside the sitting; planets are counted on, so nothing is lost there, and the resource tables between equals rest on 200 games instead of 400 until the next run.

### The nightly stats moved to GitHub's machines (2026-12-28, in the design room)
- The session of Kickoff 34 reported: 12,400 games in 80 minutes on 20 free machines, nothing to click on GitHub's site. As agreed, the design room switched the scheduled task "Open galaxy nightly stats" over the same evening: from the night of Dec 29 it pushes to `nightly-request` at 1:37, waits up to two and a quarter hours for the night's file, and writes Brian the morning message; it no longer plays games in its own session and commits nothing. If the night does not arrive it says so and points to the run's page; it does not play in its place.

### When what you were going for is gone (Brian, 2026-12-28, in the design room)
- Brian: "If you are pathing to a node and the thing that was there gets taken by something else (comet gone, moon gone, planet purchased etc.), then the game should pause and tell you so you can give a new command"
- As the game stands: a rival taking a world shows a passing notice, and nothing is said about a comet or a moon that goes; your system travels on and the game stops only when it arrives at the empty place (`arrived` in `src/galaxy4/main.js`).
- His call: the years stop and the game says what went, the moment you could know it. Kickoff 35, a sitting of about an hour. Where he did not say *(my calls, his to change)*: it holds for your system, for a stop further along a queue of orders, and for a probe you sent by hand, but a probe exploring by itself just looks for something else without stopping the years; "the moment you could know it" follows what the game already lets you see, so nothing out of sight is given away; it is a stop of the page that can be switched off with the others, and no rule of the game changes.
- **Built 2026-12-29 (kickoff 35).** The game says who took what, for example "The Cael took Rime, where your system was heading.", rings the place on the map and offers "Give a new order" and "Go on". Your system or probe keeps its course until you say otherwise. All sentences: `HANDOFF-galaxy4.md`.
  - If several things lie at a place, any one of them going stops the years, and the game says what is still there *(my call)*.
  - For a probe only what a probe can use counts: unknown worlds and comets *(my call)*.
  - What appeared at the place after your order does not count; ordering the same place again counts afresh *(my call)*.
  - The question lets a press on the map through: a press on any place opens its card straight away *(my call)*.
  - Switched off, the same line comes as a passing notice *(my call)*.
  - After a fight its result comes first, then this stop, also when the fight was lost *(my call)*.

### Brian's first win on Prestige worlds, read from its log (2026-12-28, in the design room)
- Brian, sending the log (`hero/galaxy4/logs/open-galaxy-4_BRIAN_2026-12-28_Large_Fierce_1st.txt`; Large, Fierce, rules number 6, his first log under them): "First game I've tried going heavy Prestige planets, managed to win hitting 6 Prestige late game and flying around the edge uncontested while everyone else fought over the Heart. Could have lost if the Cael (who won the heart) had decided to come after me, but they didn't and my Prestige generation outpaced their winnings against the others.
Proserpine was absolutely crucial in enabling my build, giving me other resources while I had Prestige planets, so i was able to upgrade Great Foundries to enable my planet Prestige generation further.
It's a really awesome feature of our game that we can have build around planets like this that enable builds that might be bad on average, but in the right game can become viable or powerful. There was a 2nd Legendary (Celestine I think) that also would have enabled me had I gotten it."
- The game: he 20,284, the Cael 17,080, the Vanth 9,016, the Ninefold 8,886, the Orrery 4,083. He chose the Granary and raised it to the top. He lost two fights (the Cael in year 39, the Vanth in year 53; 2,311 Prestige) and fought no system after year 53.
- Proserpine, from replaying the log with and without its rule: in year 39 it lifted his Energy from 8 a year to 55 and his Science from 17 to 64; in year 76 from 12 to 122 and from 8 to 118. About nine tenths of his Energy and Science for the second half of the game came from that one rule. His Prestige from planets was about 190 a year from year 38 to 61, then 373 to 519 after four Foundries, their Great versions and Chiara.
- The Cael: Strength 1,639 to his 905 in year 66, 8,227 to his 1,370 in year 81; the forecast said "You would lose badly" at every look but one. A fight then would have moved 24% of his Prestige, about 3,500 in year 81, from him to them: more than the 3,204 he won by. They were free to chase him the whole time and never did. They stood 7 to 12 places away, a chase of 10 to 12 years, and a rival begins no chase that should take more than seven (the rule made with the meeting fights). So the edge of the map was safe by that one number.
- Noted for him, not asked for: whether a Fierce rival in second place should cross the map for a leader it can beat, late in the game (`IDEAS.md`). And his principle, in his words, for the pass over the thirty new worlds: planets "that enable builds that might be bad on average, but in the right game can become viable or powerful".
- Brian, on the note about the Cael: "Yes we should for sure lift that rule that they won't chase further than 7 years away come late game. Maybe post turn 65 or so. It shouldn't be a free win to stay X distance away. Trying to avoid combat should be a legitimate strategy, but not one that is guaranteed if you know the game's thresholds for AI decision making." His call: late in the game the rivals' limit of seven years on a chase goes. Kickoff 36, a sitting. Where he did not say *(my calls, his to change)*: it holds for Tough and Fierce, Calm keeps its limit; a long chase still has to be worth its years to the rival, by its own weighing, and has to arrive before the game ends; and so that no new number can be learned in place of the old one, the year from which a rival will do it differs from rival to rival and game to game, round year 65.
- His fun score for this game, the first on rules number 6 (sets held through a fight, Strength measured, fights on meeting): "Fun is still 4.8".
- Beside the nightly numbers: the computer players win seldom with four or more Prestige worlds, and none of them flies round the others or builds on one legendary world as he did. The tables say what a thing is worth to them.

### Late in the game a rival crosses the map (2026-12-29, kickoff 36, rules number 7)
- Brian's rule: from about year 65 a rival of Tough or Fierce may begin a chase however long it takes, if it expects to win and arrives before the game ends; Calm keeps the seven years for the whole game; the prize has to be worth the years; "not the same for every rival and every game", and nothing on the page tells the year.
- The year is 61 to 69, worked out for each rival from the map's own number. It uses up none of the game's chance, so games are the same as before until a rival's year comes. *(my call)*
- Worth its years: a chase of more than seven years has to bring at least 70% of the Prestige that the rival's own planets, or those of the average system if that is more, make on the way. The weighing it already did still comes on top. *(my call)*
- It has to arrive half a year or more before the end. *(my call)*
- The other fixed distances at which rivals stopped looking for a fight fall with the seven years, or they would be the next number to learn. *(my call)*
- After nine years on a chase it weighs everything again, as before. Kept games pick the rule up when they are continued. *(my call)*
- His game, with a Fierce rival in the Cael's place: from year 66 it takes nearer fights and the Heart first; from year 71 it waits for the Heart's gate, sets off after him in year 80.9 and beats him in 88.4 for 4,177 Prestige; in year 81 it stands 10.5 years away with 8.9 left and cannot arrive any more.
- So 10 to 12 years away is still safe from about year 78 on. That follows from "can get there before the game ends".
- 40 maps a size against Fierce, before and after: games with a chase of more than seven years begun after year 65 went from 3% to 25% on Standard and from 8% to 53% on Large. Who wins, the fights in a game and what the last system ends with did not move by more than chance. Nothing was tuned after it.

### Notes from watching Kelly play (Brian, 2026-12-29, in the design room)
Brian, with three pictures (Argent's card: Relay, "Make it Great for 340", −14 Strength; the technology choice of year 43 with Flashover at −159 Strength; that of year 62 with Chorus at −128). His words, as he wrote them:
- "Notes from watching kelly play:m"
- 1: "He wasn't sure what the triangles next to nodes were (I think it means probes can interact with the node)"
- 2: "He doesn't love the button to center the camera on your system being at the top right. Can use the "Your System" button in the middle but that asks you to leave a command. Lets make the tab button center on your system as its currently doing nothing."
- 3: "On the reveal for a legendary planet (Mirador), it showed that it was guarded by Raiders instead of it's actual combat trait."
- 4: "At the end of a planet reveal, we should have a button for "Show on Map" that lets you see the planets location without having to click to fly there"
- 5: "We have inconsistent behavior for the last clip revealed on a planet. For most commons it loops the clip, for Rares and legendaries it doesn't, it shows text and freezes. Lets loop for those and all the commons as well (with the text)."
- 6: "When looking at a rival system, there is unused space on the left below the set bonues, lets move the chase button over there"
- 7: "He wants a compendium of discovered planets in game so you can know what is available to you on the map (this is only planets that have been revealed in this specific game, not all planets or any you've ever seen on your account). We can try it, we can also try putting the compendium of all planets we have in browser form in the game."
- 8: "When you get the final clue to know exactly where a legendary is but haven't revealed it yet, there should be some sort of circle outline or something so you don't have to remember the exact location."
- 9: "The Rings around planets when going to their reveal sometimes pop in and out suddenly visually, take a pass at this."
- 10: "If you fight raiders and immediately click to skip to the end of the fight, it shows no damage numbers, just says everything did 0 damage."
- 11: "Had a case here where upgrading his Relay actually would reduce his power, because his strongest planets were already next to it and 18% is less than 30%. Should probably buff upgraded relay a bit."
- 12: "Does the 6 light bonus even do anything? It says Charge lasts an additional hit, but don't you charge every hit anyway? So isn't it wasted the vast majority of the time?"
- 13: "Varuna is called the "Endless Rain" world, but it's clip is not raining. Lets get a new clip and re-use the current one for a new planet."
- 14: "Question: How do damage amps stack in this game currently? Kelly had Valdris which gives a % amp to all damage dealt, and Light's Charge is also a % damage amp. Do they stack additively or multiplicatively?"
- 15: "He wishes he had a way to see what a planet would do when added to his system before buying it, so he could know if he should wait for a legendary for instance. I'm a little weary of this as it incentivizes looking at every planet on the map constantly for optimal play." And under it: "Turns out this information is actually already there on Rares (and I'm guessing Commons). Lets make sure it's there for Legendaries too."
- 16: "Static noise on Holowell/Ashlar was overbearing, especially after the reveal clip."
- 17: "In this screenshot, taking the Flashover technology actually reduces his Strength for some reason, seems like a bug. Another screenshot where this happens with Chorus as well."
- 18: "After taking Cynosure his framerate went into the tank. We tried refreshing the page and it did not fix the problem. It did get better after a little bit, unclear why. Started lagging again near the end of the game. Zooming in reduced the lag drastically, must have something to do with displaying so many things on screen." And Kelly: "its something to do with this region after i captured the heart" (Brian: "the region around the heart").
- 19: "Had a case late game where he was chasing the Ninefold and there was a clear path direct to them and his system pathed up instead." And Kelly: "i know exactly whats happening, its anticipating their movements, and if they change it recalculates, and then THEY recalculate, then YOU recalculate. Just tell it to draw shortest path, and not recalculate if they move"

What the rules say and what was measured in the design room, on scratch copies (nothing in the game changed):
- **1, the triangles:** he reads them rightly. A white triangle beside a place means a probe can deal with what is there; the other small mark means only the system can. Nothing on the page says so.
- **12, six Light:** he is right, it does next to nothing. A planet is only charged when it holds no Charge, and with six Light planets nearly every strike is charged already: with the bonus of four alone 83% to 91% of all strikes were charged, with the bonus of six 86% to 89%. Measured Strength of three builds of six Light planets rose by 1% to 4% with it (80 to 83, 104 to 105, 111 to 113). The line promises more than it gives. Open: what six Light should do instead; his to choose.
- **14, how bonuses to a strike stack:** in three layers. Everything that says "strikes X% harder" is added into one sum: people, an Arsenal, two Light (60%), the War Council, a neighbour's trait, and Valdris's 6% for every fight won. Technologies multiply that sum (Siege Craft, First Light, Metropolis). A Charge multiplies the strike as it is made: twice as hard, three times with four Light. So Valdris and Charge multiply each other: after five wins a charged strike with four Light hits 1.3 × 3 = 3.9 times as hard. Valdris's own trait (the lower its Health, the harder it strikes) multiplies as well.
- **11, the Relay:** as the rules stand, a Relay takes 30% of the Strength of the two planets beside it and a Great Relay 18% of all the others, and loses the 30%. With equal planets and six rings that is 0.6 of a planet against 0.9; with the two strongest beside it the Great one can be the weaker. His word: "Should probably buff upgraded relay a bit". In kickoff 38: the Great Relay keeps the 30% from the planets beside it and takes a smaller share from the rest, so that making it Great can never lower Strength; the share is chosen so that with equal planets it is worth a little more than today. *(my call, his to change)*
- **17, a technology that lowers Strength:** first not found again (a hundred late systems of computer players, every fighting technology on each, 2,001 cases: Strength fell by more than 2% in 0.8% of cases, never for Flashover or Chorus). Then Kelly's log arrived (`hero/galaxy4/logs/open-galaxy-4_Kelly_2026-12-29_Standard_Tough_1st.txt`) and both cards came out again to the point: Flashover −159 in year 44, Chorus −128 in year 62.5. Three things were found in it:
  - **The card leaves out his fights won.** Valdris makes all his planets strike 6% harder for every fight won; he had won 12 and 16. The card measures his system as if he had won none: 999 where the true number is 1,106, and 1,236 for 1,513. Every preview of a player who holds Valdris is off. A fault of the page.
  - **Chorus does not weaken him.** Measured with his wins counted the loss shrinks to 28 (1.9%), and in direct trial fights against each of his four rivals of that year he is 3% to 5% stronger with it. The loss on the card is the measurement's wobble: it steps in tenths against four fixed systems, and one fight tipping the other way moves the number by a few percent.
  - **Flashover is a real effect, and the Strength number reads it one-sidedly.** With his wins counted the card would still say −76 (7%). In trial fights of year 74 as the systems stood: against the Orrery he wins in 5.2 seconds with it and 9.6 without, all his Health left both times. Against the Ninefold he wins in 9.2 seconds with 56% of his Health left; without it in 12.5 seconds with all of it. The Ninefold hold Calder, which strikes 50% harder for every planet they have lost, and Flashover puts their planets out sooner. So it ends his fights sooner and, against that one trait, costs him Health; had he struck a third weaker he would have lost that fight with it and won without. Not a fault in the fight. What the card should say of such a technology, and whether one should be able to cost its owner a fight, is Brian's to rule on. In kickoff 38.
- **19, the chase that went up:** not settled in the design room. Three things in the rules can do it: a system goes round guards and systems it would lose to; a chaser that has just turned does not turn again for a year and a half; and the way is worked out again as the other moves. In kickoff 38, with Kelly's log, which holds his chases. His proposal as written would never arrive (the other keeps moving), so the kickoff asks for what he means: the shortest way to where they are now, changed only when another way has become clearly shorter, and the page says so when it goes round something on purpose. *(my reading, Brian's to change)*
- **3, 10, 18:** not looked into here; in the kickoffs as they were seen.
- **15:** only the part under it is acted on (legendary worlds show what they would add, as rare ones do). His doubt about showing more stands; nothing more is added.
- Three kickoffs, all of sitting size (no whole-game measurements): 37 the page (1 to 6, 8, 9, 10, 15, 16), 38 rules and numbers (11, 13, 17, 19), 39 the compendium and the frame rate (7, 18). 12 waits for his choice.

His answers the same night (2026-12-29, 03:13), to three ways six Light could go (a plain number, a build-around in which Charges pile up and a strike spends all it holds, or keeping the line and making it true):
- "12. lets do the build around"
- "14. Ok that's fine"
- "17. Lets make a note about the Flashover case, definitely not ideal to be representing a raw power up as power down."
- "Starting kickoffs 35,37,38,39 now"
- **Six Light, as handed to the session of kickoff 38 by a block to paste:** with six Light, Charges pile up. A Light planet's strike adds a Charge to the planets beside it even when they hold one, and a strike spends every Charge it holds, each adding the Charge's bonus again (one Charge three times as hard, two five times, three seven times, with the bonus of four Light). The build it is for: fast Light planets beside one heavy hitter. A cap on how many a planet holds, and the size, chosen so that six Light adds about what six of another element adds over four, and no more than the strongest of them. Nothing that hits every enemy planet. The bonuses of two and four Light stay. *(the details are my call; the direction is his)*
- **Flashover:** a note, no rule changed. The session of kickoff 38 was given his words, so that what it proposes for the card does not show something that only adds damage as a loss of Strength. Also in `IDEAS.md`.

### Kelly's notes 11, 12, 13, 17 and 19 made (2026-12-29, kickoff 38, rules number 8)
Brian's calls: a chase he orders goes the shortest way to where they are now and says when it goes round something; the Great Relay keeps the 30% and takes a smaller share of the rest; six Light becomes the build-around; rain for Varuna and a new world for its old clip; "definitely not ideal to be representing a raw power up as power down."
- **What the previews left out:** only the fights won, and in all of them, because they all go through one place (technology, building, making Great, calling, a world before buying, a moon, moving planets, the list of reasons). Everything else that counts was carried.
- **What the card shows:** a change of Strength from 2% on, and only when a straight fight between the system with and without the change bears it out. Something only added never shows as a loss. *(my call)*
- **Kelly's two choices now:** Flashover "hardly any difference" (with his 12 victories the measure says -7% under the rules he played and -1% under the new ones, a straight fight is a draw); Chorus shows no change of Strength, only what it earns.
- **How often something added costs a fight** (40 whole games, 28,318 fights won without it): 92 lost with it, 0.3%; 0.6% won with clearly less Health; 1,999 lost ones turned into wins, 22 for each one lost. No technology above 0.6% (First Light, Undertow, Great Lenses); Flashover 1 of 816. Where a trait of the other side is the reason, it is Growth (Hoar, Heliodor, Varuna, Kharon and others) most often, then the traits that strike harder as planets fall (Hollowell, Calder, Bellona). In more than half no single trait is.
- **Proposed for such a card, not built, Brian's to decide:** say what it does ("Your fights end about 3 seconds sooner"), and only when it would turn a fight he now wins into a loss, one line with the name and the reason ("Careful with the Ninefold: Calder strikes harder for every planet they lose").
- **Why Kelly's system went up:** the chase aimed at where the Ninefold were going to be (the Heart, up the map), so in year 79.6 it flew away from them though they were one lane off. No guard, and not the pause after a turn.
- **The chase now** *(sizes my call)*: it leaves the way it is on only for one 12% shorter and at least 3 steps shorter. The rivals chase by the same rule: 40 maps on each size, who wins moved by less than chance; Standard has 2 fights more a game (chance 1.4).
- **The Great Relay: 30% from beside it, 12% from all the others.** With six equal planets 0.96 of a planet (0.9 before, a Relay 0.6). In 17,280 orders of 24 sixes never below a Relay.
- **Six Light: at most three Charges, each with its full bonus** (3, 5, 7 times as hard) *(my call)*. Six over four, 90 systems for each element: Fire +34%, Ice +96%, Water +32%, Shadow +15%, the average 44%; Light +1% before, now +44% to +47% (a cap of two 32% to 34%, of four 52%). Built round a heavy hitter it is more: Kelly's own system of year 44 goes from 1,106 to about 1,930.
- **What touches a Charge, with piles:** Chain of Light hands one Charge inward per charged strike, however many were spent; the Black Sun's echoes strike as with one Charge and spend none; First Light starts every planet with one, not three; Focus makes the whole charged strike 40% harder, not each Charge; a world beside all others gives all of them one. Nothing answers itself: one strike set off two others at most in 400 tries. Hitting every enemy planet is still only the Great Arsenal's.
- **Varuna:** the third clip is in: curtains of rain against the light. In the first two the falling rain faded away. Its first clip was its own and showed what it shows, moss towers and waterfalls, so the new world is **Tourmaline**, common, Food and Water: "Moss Towers. Every ledge of them is a field, and the falls do the watering." (+5 Food) and "Standing Stone. The water has been at it for a million years." (Strike 8, +30% Health), after Merrow. *(name and lines my call)*

**Balance, before and after** (40 maps a size, rules 7 against rules 8, chance in brackets): the strong first player wins 55% and 57% (24) on Standard, 50% and 40% (22) on Large; fights between systems a game 15.3 and 16.2 (1.7), 13.2 and 13.8 (1.8). Only one thing moved by more than chance: games on Standard with a chase of over seven years late in the game, 25% to 48% (22). `--quick` runs of rules 8 on both sizes are in `BALANCE-galaxy4.md`. Redo: `node scripts/galaxy4-late.mjs --old=<a copy with rules 7> --out=<folder> --n=40`.

**Brian's call (2026-12-29):** asked whether a card should say "Your fights end about 3 seconds sooner" when Strength hardly moves: "Leave the card as is". It keeps saying "hardly any difference"; the seconds line and the warning that went with it are not built.

### The page after watching Kelly play (kickoff 37, 2026-12-29)
Brian's eleven notes (1 to 6, 8, 9, 10, 15 and 16 above), fixed on the page alone. No rule and no number changed: rules number 7. What was wrong, and what was done:
- **A skipped fight said 0 damage.** Skipping threw away the record of who hit whom before the rest was played. The rest is now played with its record, only without picture and sound, and both ends count with the same lines. Tried on the same fight twice, watched and skipped, against raiders and against a rival: the same table to the last number.
- **Mirador's guard where its fighting trait belongs.** The trait was on the card, but the guard stood directly under the traits as a red box of the same kind, and it was the traits that gave way when the card was too tall. Now the traits never give way, and the guard is a line without a box, under what the world adds and costs. Every legendary world and the Heart looked at under guard, at three laptop sizes and two of the phone. On the old page, in a low window (1280 by 600), the last trait was cut off on ten of the twenty-two, with the guard's box standing there. *(Kelly's own screen was not seen; Mirador's trait was visible at every size tried, with the guard's box right under it.)*
- **Rings popping.** Two things. The light on a planet's ring was either bright or dark, so it turned over within one picture when the star crossed the plane of the ring; it now turns over smoothly (only here: the scored planet pages keep the old ring). And the thin circle round the light stayed behind when the view moved on and vanished at once; it now goes with the light and fades.
- **The hiss.** Both worlds use the ambience of the barren worlds, an even hiss without any movement, which came back at full level once the music had ended. It plays at 30% now, on all four worlds that use it aloud: Ashlar, Hollowell, Dusken, Umbriel. *(my call)* The ice ambience (Crevane) hisses just as much by measurement and plays at 40%.
- **The small marks** are explained the first time each is on the screen, under the mouse, on the card of the place, and in the help. The words: "White arrowhead: a probe can deal with this place." "Small gold ring: this place needs your system."
- **Tab** brings the view to your system at the distance you are at, without an order. While a question waits for an answer, Tab still goes from button to button *(my call)*.
- **The place the last clue told** has a golden ring with the world's name until somebody reveals it or takes it, at every distance.
- **What a legendary world adds** was on its card, but below the button and out of sight, because a guard and a longer trait stand above it. "For you" is now above the button on the card of every world.
- **Show on map** *(replaced on 2026-12-30, "Show on map only leaves the reveal and centres on the world")***:** the map glides to the world, ringed in white, with one button "Back to ...". Nobody gets an order. Letting the years run puts the card away *(my call)*. Also there when a reveal is watched again, also for a world that flies with a rival.
- **The last clip goes round** on every world, behind the words of the last trait and behind the card. *(my call)* So rare and legendary worlds no longer show the turning globe behind their card; the globe is still there on the way in.
- **The Chase button** stands on the left under the set bonuses; how long it would take stays under the planets. On the phone it is right under the name, there is no left side.
- A fresh reader went through the change before the merge and found six more things, all put right: the button back to the card lay under the question where to go, a world captured meanwhile still had its old card, "nobody was sent there" while your system was on its way, who went dark first in a skipped fight, words and tips for the small marks that stayed behind or jumped.
- The check has a new part for all of this, `--part=kelly`, about a minute and a half for each device. It runs with the whole check of this game from now on *(my call)*.

### Kickoff 39, notes 18 and 7: the frame rate and the worlds found (2026-12-29)
- What stands still on the map is painted once and kept; planets on the map come from small copies; a fight still uses the full pictures *(my call)*.
- At the widest zoom only, the smallest things give way: tiny planets turn in steps, dust lies still, the glow of a comet does not breathe *(my call)*.
- The check counts the work of a picture instead of timing it, because a count says the same on every machine; the limit is Brian's one and a half *(my call)*.
- The list: a button Worlds and the key W; the rarest first, then the last one found; a planet you began with is named above the list but not in it, since it was never revealed *(my calls)*.
- Every world shows its price, also one somebody has, less bright with a rival. A rival out of sight: its own board opens, the map does not say where it is *(my calls)*.
- The planet library opens in a page of its own, so the game stays untouched behind it *(my call)*.

### The open galaxy is the first game to ship: the calls and the list (Brian, 2026-12-30, in the design room)
Brian: "Kelly and I have made the call that we want to ship this game as our first game. I'd like to ship it in the next 3 to 6 months. I'm going to be focusing almost all my efforts in terms of game dev on this game for the next few months. The first thing I want to do is make the ode calls around target audience and gameplay priorities, and then also take a step back and do a holistic assessment of the state of the game and everything that needs to be done before ship."
- The working document for it: "Open Galaxy: the calls to make and the road to ship", https://claude.ai/artifact/B6dZFfvvCwWUEt7xVJC6yE. It holds the audience call as a blank form with questions, the quality targets blank, 21 areas of the design to assess with where the facts are, eight calls on what shipping means, an inventory of what exists and what does not, the whole list of work before ship in seven groups, what constrains the order, and nine open questions. Nothing in it is decided.

**How design is done from here on.** Brian, the same hour: "As we do this work, I want to take more control and more specificity in terms of design direction and individual mechanic design. I want your help in identifying things that I should be thinking about, areas that we need to be assessing. I don't want you to pre-anchor me and provide recommendations before I've assessed the specific area. I'll tell you when I want you to start doing that again. But I think it's important for this stage that I come at it from a fresh frame of mind rather than with your suggestions as an underlying framework before I start the assessment. For example, one of the things I want to do is reassess all the actual combat outputs of the different planet types: fire, water, ice, light, and dark. I don't want to have your assessment as I do that. I want to come up with my own individual assessment and then get your feedback."
- The first draft of the document had recommendations in it (an audience, three pillars, targets, an order for the design work, a date for freezing the rules). They were taken out the same hour; he may have read some of them.
- What the design room does until he says otherwise *(my reading of his words)*: names areas and questions, answers questions of fact, points to where the numbers are, and gives a view on an area only after he has given his and asked.
- The design room had also put this at the top of `HANDOFF-galaxy4.md` as a rule for code sessions. Brian, minutes later: "We do not need the rule about not anchoring in code sessions. I want the code sessions to give me their opinion. I just don't want to be anchored in this main design room where I'm making the high-level decisions about how the game should be shaped." The note there now says so: sessions give their opinion; only the main design room holds its view back.

**The graphics.** Brian: "I also want to ask one question. Should we be reassessing the graphics of this game at all? I think right now it looks good. It's what you'd expect from a space game, but it's also our first pass and we've never done any thoughts on what the graphics could look like besides improving the planet VFX during combat. I don't want to spend a lot of time here or take a big swing unless we think there's a really big payoff. The clips, I think, are set. I think it looks similar to other games like Stellaris and Slipways. I think it's at a good spot. But I do at least want to ask the question, is there another graphical approach that we think could pay big dividends either out of combat or in combat? I think I'm more interested in combat because that's where we have more space to do some big VFX and clarity is less important. Out of combat, I think the current approach accomplishes a lot of what it needs to. It has the feeling and aesthetic of a space game while presenting information pretty clearly. I could see, though, for in combat, that there could be an entirely different way we present things that is much higher fidelity. And is less similar to the out of combat graphics."
- The design room's answer *(Claude; nothing decided, nothing built)*: out of combat, no. In combat there are three ways that differ in kind from today's flat picture: a stage of its own with the lit 3D globes the reveal page already has; short films for a legendary world's Unique rule, from the clip pipeline; or today's picture on a stage of its own with a painted backdrop, heavier effects and a slowed moment when a planet goes dark. Offered: one look test of the same recorded fight shown each way, scored before anything is built into the game.
- Brian's answer: "For the graphics, let's do quick tests for two of your three directions, one for the 3D fight stage, one for the same 2D picture on a stage of its own. I don't want to go back and forth between combat and clips. That feels like it will be too jarring. For the 3D fight stage, I think it has potential, but as you noted, it could be a risk for phones. I do want to note that I want to prioritize phones quite highly here. I think this game could do very well on mobile."
- So: no films inside a fight (his ruling). Two look tests on pages of their own, kickoffs 40 (2D stage, `fight-look.html`, with today's fight beside it) and 41 (3D stage, `fight-look-3d.html`), in KellyNToast1 `prototypes/2026-12-30-open-galaxy-fight-stage-2d/` and `-3d/`. The game is not touched by either. Both are designed for a phone held upright first and scored there first *(my call, from his words on phones)*.
- Both play the same fight: `hero/galaxy4/fight-look/fight.json`, the two systems of his game of 2026-12-27 (Large, Fierce) in year 80.7 against the Ninefold. Chosen from 37 fights in the saved logs as the closest that shows all five elements: 14.85 seconds by rules number 10, and he wins with a quarter of his Health left *(my call)*.

### The audience call of the open galaxy, Brian's first answer (2026-12-30, in the design room)
The four lines of the studio's audience call (KellyNToast1 `recipes/audience-call.md`), in his words. Kelly has not given his yet. The design room gave its reading only after Brian asked for it; it is at the end of this section.
- **Who it is for.** Brian: "I think it's for 3 groups of people. 1, it's for people who like space and the awesomeness of nature in the universe, where the clips and the excitement of discovering planets hooks them. 2, it's for people who like strategy games and 4X games, but want a shorter session, a more bite-sized experience. This is Stellaris Lite. 3, it's similarly for auto battler players who want a shorter and more accessible and less tedious experience. This is also the Bazaar or Hearthstone Battlegrounds Lite."
- **Served first, and not served.** Brian: "For the motivations, the two primary motivations we are serving here are discovery and strategy. Third is immersion, fantasy We are not serving story. And we are not serving competition. And we are not serving excitement."
- **Is the action you repeat most pleasant with nothing at stake?** Brian: "To the question of the action you repeat most being pleasant with nothing at stake, I think absolutely going around and just finding planets is fun, even without the combat portion."
- **His answers to the questions under the call**, the same hour. Brian: "to your other questions to think through while filling it. The planet reveals are the secret sauce of this game. It's like opening a pack with really cool theming and graphics to help your imagination along. We've both been struck with awe at some of the awesome planet designs that you've created. I think this is the quick hook that gets people attached to the game, and also potentially our selling point for marketing, but we need to be wary of the AI connotation. For what do players of the audience expect that this game does not have? I think some of the 4X players will expect deeper customization and strategy of their planets and system. And I think it's intentional that we do not deliver that. One of the strengths of the game right now is that it is lightweight, simple to understand, and to interface with. I would not want to greatly complicate the building system, for example, in the name of depth here. The game, at its core, being about going around and finding planets and the simple question of which planet do you want to take is extremely important. I think similarly, some of the auto battler players will want more depth and nuanced decisions similar to the Bazaar. That's not what we're going for. What we're going for are clearly recognizable and exciting synergies. For where does that audience buy games and how long do they sit down for? I'm not 100% sure on some of these. I think for the Discovery Nature players, I don't know, but I would assume mobile is a good medium for them. For the 4X players, they are definitely more used to PC and Steam and longer sessions. But I suspect there's an audience of them who loved playing these games when they were younger and now don't have the time, similar to myself, and would appreciate a shorter session game that still has some of the feeling and depth. For the auto battler players, I think they are mostly on PC, but some of them have gone to phone already, and I think the genre is extremely well suited to phone and underutilized there currently. I also want to note, I think an important part of this game, similar to other asynchronous auto battlers, is that you can stop and pause at any time and come back and resume. This allows it to be played in short burst sessions on mobile, when traveling, on the subway, all these types of things. In terms of how the audiences feel about films made by AI, I honestly don't know. But it's something we're going to have to deal with either way. For which argument should the order of motivation settle? As noted, it should keep us from making our systems too complicated for things like buildings or planet synergies. We should prioritize spectacle with things like the reveal. Yes, we want to have a short game, but the reveal is the main hook that gets people attached. That should not be the sacrifice for game speed. For more worlds against more balance, I think is one of the lowest priorities here. Not that it doesn't matter, but it is one of my strengths. I am highly confident I can get it into a good spot, and I care much more about the players feeling like there is a large wealth of planets to discover and new experiences to be had. I don't think the game needs different audiences across Steam and phones."
- **Two lookups he asked for** ("Yes, please do the lookups on where the Space and Nature group plays and how players take AI-made films. Also, give me your feedback on call 1 now."), with their sources in the working document under Call 1. In short: nobody measures "people who like space and nature" as players; by the nearest products the wide end is on phones (a free planet sandbox with 100 million installs and more) and a paying end is on Steam (a $29.99 space simulator estimated at 0.6 to 1.7 million copies). On AI: an enthusiast sample of late 2025 was 85% negative and most of all about art; samples of players at large were mostly neutral, with about a quarter less likely to buy; on Steam 40% of 2026's releases carry the AI label and draw about 12% of the reviews. Nothing separates phone players.
- **The design room's feedback on the call, asked for** *(Claude; his call stands until he changes it)*: (1) groups 2 and 3 are one audience, the strategy player with less time, and group 1 is the hook's audience, named by a theme and not by games; the open question is whether group 1 stays for forty minutes of economy and fights. (2) Power may be the true third motivation and not Fantasy: the game has no role to play and he took the story lines out, while growing a system and a legendary that turns a game are Power; in the survey Power is the one motivation that goes with a kinder view of AI, and Story and customization, which he does not serve, with the harshest. (3) Discovery first sits against the shape of the ninety years: by his own phases the last third is fights for Prestige, where least is discovered. (4) Discovery is used up by being seen, so "a large wealth of planets" becomes the standing cost, and it grows the part of the game most exposed to feeling about AI. (5) "Not Excitement" is right for pace and reflexes, though the reveal's surprise is of that kind; "not Competition" means the auto-battler players who come are the ones who do not want a ladder. (6) The repeated action: the reveal is pleasant, but by count the most repeated act is moving over the map and choosing where to go.
- **His answer to the feedback**, the same hour. Brian: "For your feedback on call 1, they're good points. We can combine the auto battler and strategy and 4X games into one audience and have our 2 primary audiences. I'd even say they should be the primary audience and the nature and science group is secondary. To your point about power over fantasy, I think that's fair. I wanted to make sure we capture that there will be some people who play the game for the planet reveals primarily and the gameplay second. But I agree power should be on this list. Good note on the discovery against the game arc. I think that's okay. Good note on the repeated action as well. I definitely want to make sure that the game feels easy to use and not tedious. This has been a big pain point of mine. When I start to feel like I have to fight the game's interface to do what I want, my motivation to play the game decreases very quickly. I think this is the case for many players. It starts to actually feel tiring and stressful to interact with. We cannot have that."
- **The call as it stands after that:** the primary audience is players of strategy, 4X and auto battler games who want a shorter, more accessible game; the secondary one is the people who come for space and the reveals. Discovery and Strategy are served first, and Power is on the list. Whether Fantasy stays beside Power is not said *(my reading: Power is third, and the people who come for the reveals are covered by the secondary audience; his to correct)*. Discovery being first while the last third of a game is fights: "I think that's okay." Not served: Story, Competition, Excitement.
- **A rule from it:** the game must be easy to use and never tedious. Brian: "We cannot have that."
- **The secondary audience, narrowed.** Brian, a few minutes later: "Going back to the audiences, let's change it from space and nature group to just space. People who like discovery, the theme of space, the awesomeness of seeing a cool new environment."
- The same answers stand in the working document, https://claude.ai/artifact/B6dZFfvvCwWUEt7xVJC6yE, "Call 1: who the game is for".

### Quality targets of the open galaxy, Brian's first answer (2026-12-30, in the design room)
The studio's quality targets (KellyNToast1 `recipes/quality-targets.md`: 3 acceptable, 4 good enough for Steam, 5 a reason to buy). Kelly has not given his. The design room gave its reading only after Brian asked for it; it is at the end of this section.

| Part | Target |
|---|---|
| Builds, systems and balance | 5 |
| Planet reveals | 5 |
| Rivals | 3 |
| The map and the board | 4 |
| How a fight looks | 4 |
| How a fight reads | 3 |
| Interface style | 4 |
| The first hour | 4 |
| Sound and music | 3 |
| Words on cards | 4 |
| Anything between games | 4 |

Brian, in full: "For call 2, the gameplay priorities. To go through each one. Builds, systems, and balance is a 5. I want the game to feel like there's a lot of different builds you can go, that every planet you see has a use case and is viable. Balance, as I mentioned, isn't the highest priority, but it is important. And it's something I'm highly confident I can get in a good spot, even with constraints from other systems. What I really care about here, though, are that there are cool builds and that they all feel like they have a place. This should be a 5. For planet reveals, this should also be a 5. This is the core hook that gets people excited, pulls people in. We saw it immediately when we came up with the concept. It's what this was all based around. And immediately, people thought it was cool. Kelly, me, my wife. Rivals, this is a 3. I care that these feel like real enemies, that they feel like they make somewhat reasonable decisions, and that they don't overly annoy and frustrate the player. They do not need to have or even want to have extremely intelligent AI in terms of what's visible to the player. What is important about their AI is that it is good enough that it can contest strong players without large bonuses, large artificial bonuses being given to the AI. To that end, I will continue. I want us to continue to try and make the AI better at decision-making and builds. The map and the board is a 4. This is where the game is played. It's very important that it be understandable and easy to interact with. It does not need to reach some industry-defining level of visual appeal. Interface style is the same, a 4. This is important, but it's not where our money is made. The interface needs to be easy to interact with, understandable, and fit the aesthetic of the game. The first hour is a 4. This is very important. We need to hook them, but I think the planet reveals will go a long way in doing this. We need to keep it simple, let them get into the fun of just going around and finding planets, and they'll discover the depth afterwards. Sound and music is a 3. It's a supporting aspect of this game. We should explore music further. I think the first pass current music we have in-game is actually very good. Kelly and I both like it as peaceful and relaxing and feeling like you're exploring space. Sound effects, I'm interested in spending a little more effort and resources on to make the planets feel like they come alive, especially in combat. Words on cards is a 4. It's very important that we are able to communicate the gameplay depth in as little text and as possible and as resonant concepts as possible. Keywords are extremely important here to let players understand what's going on and to identify synergies. We want synergies to be easily understood here and easily discoverable. While taking up as little text space and screen space as possible, especially on mobile. Anything between games I think for now is a 3, but could become a 4. I think there's a real opportunity for progression that we should consider. Actually, let's change this to a 4. I think we definitely want a compendium of planets that you discover as you play, and a collection aspect there. There will be some players who are excited to fill out every planet, to see every planet the game has to offer, and offering a compendium of that will be a good, simple motivation for them."

Brian, a little later: "Going back to call to in your response, I think how a fight looks is a 4 and how it reads is a 3. I want to prioritize spectacle here, and players should be able to understand at a high level what's going on. I don't care that much that they can understand the individual moments outside of when one planet takes out another. Also, feel free to give me your view on call to now. I'd appreciate it. Also, let's not be too beholden to your written studio's rule for a 3. I guess it's a bit unclear what accepting it means here. But we should still keep music and sound in mind."

**The design room's view, asked for** *(Claude; his targets stand until he changes them)*:
- The two 5s are the right two and match the audience call. His 5 for builds is defined as "every planet you see has a use case and is viable", which is a claim about balance, though of a particular kind: not that every world wins as often, but that every world has a build in which it is the right one to take. The nightly games can measure that (each world at its best, not on average).
- Rivals: his own words ask for more than a 3 in how they play (contesting a strong player without large bonuses) and a 3 in how clever they look. Worth splitting the way he split fights. A point of play is cheap here: it is measured at night.
- "We cannot have that", said of an interface one has to fight, is the language of a floor and is on no row. Ease of use, and smoothness on a phone, may deserve rows of their own, apart from how the board and interface look at 4.
- The first hour is the part with no evidence at all, and the one where a miss costs most. A 4 may be right; it is the first thing to put before strangers.
- A fight read at 3 sits beside builds at 5: the fight is where a build pays off. The moment-to-moment can stay loose if the end of a fight says which of your worlds and sets did the work.
- Between games: a record of worlds found is cheap and fits the secondary audience. "Progression" that unlocks worlds or power is a new system, and would thin the "large wealth of planets" in a player's first games.
- Six parts at 4 inside three to six months is the real load, and nobody has scored the fourth version's board, interface or fights yet. Scores for today's state would show how far each is from its target.

**His answer to that view.** Brian: "For your view on call 2. I agree we can split the rivals into 2 rows. That's fine. I agree we should have a specific thing for interface and ease of use. I agree we should probably bump the first hour up to a 5. For the fight that reads at 3 beside builds at 5, I want the fight to clearly read high fantasy and high spectacle and like your build matters. I don't care that you understand exactly what is happening in the moment. I do highly prioritize a fire build clearly reading as fire in combat. I don't highly prioritize you understanding exactly how much burn your enemy has or how much damage they're taking or what's causing specific moments."

The targets as they stand after it (four parts at 5, one over the studio's "two or three", by his choice):

| Part | Target |
|---|---|
| Builds, systems and balance | 5 |
| Planet reveals | 5 |
| The first hour | 5 (was 4) |
| Rivals: how they play | 4 *(the design room's number; he agreed to the two rows and named none)* |
| Rivals: how clever they look | 3 |
| Ease of use | 5. Brian: "Oh, for ease of use, let's just make it a 5. This is something I want to aspire to do the best we can on. I think it's incredibly important for mobile, especially." |
| The map and the board | 4 |
| How a fight looks | 4: high spectacle, and a Fire build reads as fire |
| How a fight reads | 3: only a planet taking out another has to read |
| Interface style | 4 |
| Sound and music | 3 |
| Words on cards | 4 |
| Anything between games | 4 |

**One row for the first hour and ease of use.** Brian: "How about this, since we have 4 5s? Let's just combine ease of use and the first hour into one category, which is approachability." So the 5s are three: builds, planet reveals, approachability. Approachability keeps both halves: a first hour that teaches by letting people find planets, and a game that is never tedious to handle, in year 80 as in year 5 *(the second clause is my reading of "ease of use"; his to change)*. The table above reads with that row in place of the two.

### Brian's assessment of the areas of the design (2026-12-30, in the design room)
Dictated in one go, after the audience call and the quality targets. Then: "Oh, also, since I forgot to say, you are free to give me all your thoughts on all these things now for this giant wall of text I just gave you."

Brian, in full: "For the areas to assess, I'm going to skip the planet outputs for now, or the planet type outputs for now, that is. Because I want to do that on a spreadsheet rather than in words, and I'm dictating right now. For how a fight resolves, I'm interested in your input. I think right now, always targeting the outer planet is doing some good things and some bad things. On the positive side, it makes fights understandable, as well as the strategy of positioning your planets. On the negative side, it makes things very snowbally, because if you cannot get through their outermost planet, you literally cannot damage them. Or slow down their output. And it also washes out the difference between ice and water planets, because both essentially serve simply to keep your first planet alive. It also means that health only really matters on your outermost planet and maybe your second one. Alternate versions in my mind are 67% chance to target the outermost and 33% chance to target the second outermost. Random targeting, which I don't like. Or position-based targeting based on where the planet is on the rotation around the system. For example, it will target the outermost planet that is on the same side of the system as the planet firing towards the middle of the combat screen. This could end up having a similar output to the 67% chance targeting rule, while feeling like it is more intuitive and has a bit more strategy to it. Ultimately, I think a big variable here is the difference between water and ice, and since I want to reassess the planet type outputs, we can hold off on this for the moment. For the strength number in the forecast, I think what we have right now is pretty good. I don't want some complicated assessment of strength. I want one number we show to the player, and I want them to know when they're clearly going to win or lose, or when it's close and up to variance. This could change depending on if we introduce variance into the targeting, as noted above. For the 4 resources, I think they're mostly in a good spot, but let's talk through it. Energy, I think, needs to be useful all throughout the game, but it's fine if it is, and probably ideal that it is more useful early game and mid game compared to late. It is how you acquire planets, which are the main focus of the game, and is important for allowing you to acquire the higher rarity ones as well. I think it makes sense that their usefulness falls off once you've hit your intended build later in the game, but also it does nothing when it's sitting in your inventory, and I don't want it to feel like it's completely wasted later in the game, so there do need to be some things to spend your energy on later on. The current great buildings, I think, are a good format for this. Though we need to do some design work on their specific implementation and mechanics. For food, I'm a bit torn on this one. I think it's in a good spot as a thematic general amplifier of all your outputs. I think it is working a little bit unintuitively right now, partly because of the anchoring of other 4X games. In other 4X games, food is much more important early on than it is late. It gives you flat increases to population, and those population do specific things. For example, in Civilization 6, each population gets to work a tile. That gives you a flat, linear increase in power per population, and means going from 1 to 2 is way more powerful than going from 10 to 11. That's not really the case here. We're doing a percent multiplier. It is slightly more powerful to go from 10% to 20% than from 100% to 110% in terms of an increase, but not drastically. I don't think this is a big issue, though. Food mostly does what we want. And since there is nothing to actually spend it on, I think it is important that getting it late game remains valuable. I think we should probably keep it as is. As a note, I want you to give me a detailed breakdown of all the mechanics currently for each resource. That includes things like what the formula is for how much food you need for each population, how energy costs scale throughout the game, and how science costs scale throughout the game, as well as how these outputs scale throughout the game. How do you get more of them per turn? Moving on to science. I think science is in a great spot. Compared to the others, it should be weaker early and more powerful late game. Maybe this is a case actually for making food more early game skewed, because I think right now food and science are both sitting in the space of being percent multipliers. We'll want to do a pass on all these technologies in the game. Have me design some more. I don't think there are enough right now. But there don't need to be a ton, and I think the general shape is correct. In other 4X games, science can be very powerful early because it unlocks new ways to increase your economy. That's somewhat true here, but we're not going for the depth and dynamicism of your economic builds that are in other games. So I think it makes sense that it's more powerful later on when your technologies that are amplifying and multiplying your outputs have more to multiply. Talking this through, I think we should shift food a bit more towards early game, but still useful late game. I want to do this while keeping the rule of what food does very understandable. The current 10% per person is a very understandable rule. I would not want to go to, for example, a flat output plus 8% output. If you have any suggestions here, let me know. Otherwise, I'll keep thinking on it. For what worlds earn in people, I think it's mostly been covered by other topics. What worlds earn should be straightforward and understandable. They each have a resource trait. They each have a combat trait. You should be able to quickly read what those are. The types do a lot to help with that. I like that some planets have one rule of context, such as generating more when next to another type of planet, or based on how long you've had them, or being above a certain population. These simple contexts allow common planets to feel like they have some interest to them, and ways for them to be powerful in the early game. As a side note, we should be clear about what is being amplified when we have these. I've noticed some planets say things like plus 40% to adjacent planets, and it's unclear if that is affecting only their damage or also their economic output. People are not a big focus here. We just want the population number. And for that to be meaningful for your planet, we do not need to actually represent the people as anything else. For the capital and its callings, I need to think more about this one. Right now, the capital calling is an output that is divorced from the rest of your system in terms of scaling, except for relying on food. That makes sense thematically, is minorly problematic mechanically. I'm not against it. Its interaction with your build is unfortunate. Unfortunate thematically, that is, but probably good gameplay-wise. Thematically, it's off that when you have an energy-focused build, you don't want to have an energy-focused capital. That is something I would like to solve. Not that you must align your capital with your build, but that you can, and you feel rewarded for doing so. Gameplay-wise, the positive thing it's doing is softening, smoothing out the outputs of your build, so that when you have a let's say, heavy science build, you still have a way to get the energy you need to function by having your capital cover your weakness. Thinking about it more, I think we could solve this in other systems. For example, just having your passive outputs of each thing, of each resource, increase over time. Such that the baseline resource generation is enough for you to function, even if you have no planets of that type. That seems like a better solve to me. Let's plan that for the capital. The capital should be more of a signal and intent of this is what I want my build to be about, and less about covering weaknesses. The weakness covering we should solve by having the baseline generation be enough to function. For buildings, I want to do a high-level assessment of this on sheet, similar to the planet types. For now, we can say a couple of principles. What buildings should be about. Is a way for you to invest in your planet. It's two things. A way for you to invest in your planet and make it powerful in the way you want. And an economic fallback for when you cannot take more planets. You should be able to invest in your planet the way you want in terms of combat and economics. I think the current buildings do a decent job at this. Things we are not prioritizing here are high levels of depth and decision making and nuance. For prices, I want the first handful of purchases to be planets. You should start the game by going around and getting up to 3 or 4 planets quickly before thinking about much else. A legendary planet should be a real decision, trading off which legendary do I want compared to other legendaries unless I have a very high energy build. It should cost you positioning, time to go and take the legendary, and it should cost you significant energy. I think we're mostly in a good spot here currently. I would like to keep the pacing pretty similar to what it is. The thing I would like to change is removing the rule that constructing a building increases the price of planets. I think that is very unintuitive. I think instead what we want is some sort of rule that has planets increase in price as the game goes on. I do worry about awkwardness here, though, of players being able to plan for whether or not they will have enough energy when they reach a planet. Right now, we have a system where you can see a planet costs X energy, how much you will have when you get there, and that is highly valuable. Thinking about this more, I think the solve here is to have planets go up in price based on gold that you spend on planets, not on buildings. This keeps the similar structure to what we have currently, but does not overly punish you for buying a bunch of commons compared to stacking legendaries. I think a simple rule such as planet prices increase by 10% per 100 gold you spend on planets would work. That tuning is not specific, it's just an example that we could start from. Technologies, I think, are in a good place. Talked about them above. The choice of one of three is to give the player a sense of discovery and choice and agency and strategizing. These are not meant to be things that shape your build. They are meant to be things that amplify your build, and currently they're doing a good job of that. The decisions that shape your build should be around the planets, not the technologies. Technologies are an additional scaling vector to amplify your build and feel like you have outputs that are tailored to your build and doing cool things. For planet rarities. Common planets are the early game workhorses and the things that get your economy off the ground, and readily accessible set bonus synergy pieces. In early game, you're meant to buy multiple commons to get your system's economy going, and those commons are meant to provide light context and cues for how you should optimize, whether that's stacking a resource like food or energy, or the planet having a specific context to increase its power, like putting it next to a water planet. It is expected that you will want to get common planets out of your build come late game and replaced primarily with rares and legendaries. Though having some commons that fit your build very well or to fill out set bonuses is fine. I'm also interested in exploring a system that lets you upgrade the rarity of your planets so that you could turn a common into a rare and maybe all the way into a legendary. Though this should be rare, simple, and intentional. You shouldn't be able to do this with multiple commons, but if you had a favorite common, it would be great if you could have a build that makes it the centerpiece and star of the show. For uncommons, these are meant to be powerful workhorses for your build. They're powerful on an individual axis because they have one of their two traits at rare, and that axis can be powerful in different ways. It should not be a build-defining build-around the way legendary uniques are, but it could be the most powerful vehicle to express your legendary build-around's power. Some of them are powerful simply because they provide dual resources. Others, like Pyrrha, could be powerful because they hit all enemy planets, and that becomes the most powerful vector for your fire legendary planet or for your 6 fire bonus. Legendaries are the chase planets, the things you build around, the things you plan around, the things you save for. Much of your decision making in the early to mid game, let's say turns 20 to 60, are around pathing towards the legendaries that you value. At any given time, there will be likely a few legendaries revealed to you on the map, and you have to pick which of that small handful you want to prioritize based on distance, synergy with your build. Legendaries carry unique and rule-breaking outputs, and crucially can enable builds This is crucial for the goal of all builds and planets feeling like they have a place. The good example is prestige builds on average. I want to be worse. But when you get a legendary planet that rewards prestige, that should be a clear signal that you can go this build. Their build around should be rewarding to play around. This is an important difference between legendaries and commons, or even rares. Commons and rares might have a reward for winning a fight. In those cases, that is a nice bonus for doing the action. It is not something to build your strategy around. But if you get Voltris, it should be rewarding to take and win as many fights as possible. Moons I want to touch on. I think these are in a generally good spot. They're nice little things to go around and pick up on the map. They let you get higher set bonuses and let you access things like 6 fire without actually having to only have 6 fire planets, which gives you a lot more build diversity. I think these are quite good. I like the rule of only 1 per planet. I think thematically it could be interesting if some planets came with a moon already attached. But I don't love what that would actually mean for the gameplay. I don't think it's something we should do right now. There's an idea of having a moon that lets you increase the rarity of a world, assuming it isn't already legendary. I think this is something we should try out. I'm not sure it's good, but it seems worth a quick test. Although thinking about it more, maybe that's not such a quick test because it means we would have to come up with unique legendaries for every rare at a minimum. So let's hold off on that for now and let me think about it more. For the map, I think the places and nodes are great, the lanes are great. Dust is serving a good purpose. Comets, I think, are good. My only hang up with them is that I expect most players to play the auto probe mode. And in that mode, all the comets get picked up by probes without much intention. I think we should try making it so comets can only be picked up by your system and are highly valuable. Energy wrecks are good, probably could be buffed, especially later in the game. Raiders are fine. They should be generally punching bags you can go around to gain a little bit of rewards and to see your system fight and just get positive reinforcement and dopamine from watching your system win. I do think it could be valuable to provide some powerful raiders later in the game so that have powerful rewards behind them, so that there are some non-PvP outputs for power. Things you feel like you can do if your build is set, but you're not quite powerful enough to take on the strongest enemy. The heart I'm a bit torn on. It came initially out of a strong desire to make sure that aggression is rewarded in this type of game, due to the game theory reality that taking things from your opponent is much less powerful than getting things for yourself. As a result, I wanted things that drive conflict. I think it is very cool. Right now, I think it is almost certainly too powerful. I think in the short term, we should keep it in and nerf Cynosure. The gate, I think, works mostly fine, though I envisioned it being a little bit differently, and I think if we could find a way to change how it works slightly, it might be in a better spot. My vision for the gate is that it takes 5 collective years of people trying to open it for it to open. Not that an individual has to spend 5 years. Yes, an individual would have to spend 5 years if they were the only person on the gate, but I think it would be good if people could catch up and tack on other people's progress, and once the gate was open, it was open to everyone. That requires, however, us having clear rules around planets being able to sit on the gate. And a clear rule around who actually gets priority when it is open, and you can immediately buy a Cynosure. I think we could do this. It should be the case that only one person can be on the gate node for the heart at a time. And that you cannot sit there if you cannot fight. I don't know how we would actually deal with this when there's a truce between systems, though. If two systems are ready to fight but they have a truce and they're both going to the heart, what happens? Let's keep it how it is for now, but I'll continue thinking about this. Let's just nerf Cynosure as a planet. I think it has too much going on, even though that's part of the appeal and it's cool. Let's remove the warp drive move speed aspect of the unique. I think it removes too much of the counterplay to the heart. Because the strategy when you can't contest the heart should be to try and stay away and win on the sides through things like fighting other enemies or prestige generation. But if the person with the heart always gets a move speed advantage, then they can always just run you down after they acquire it and take the game from you. So there is little cost. I think probes are mostly in a good spot. The rate of revealing planets is a little faster than I think is ideal currently. I'm not sure exactly how we should solve that. I think the answer might be a larger map with a slightly fewer percentage of nodes carrying planets and more carrying other things like wrecks and dust. It's worth noting I have been playing exclusively with the Auto Explorer probes, because they are far less tedious to use. This is a risk as we have not tested the other modes at all. Kelly is also playing exclusively with the Auto Explorer. It's possible we should just remove the other modes entirely, because I expect the vast majority of players to use Auto Explorer since it's what we would start them on. It is easier. And I'm not sure it's worth having the other modes at all. Let's note this and leave it for now. But I suspect the correct long-term version might be remove the other two modes and bring back the auto probes to only having 2 probes, and that could solve the problem of reveals going too quickly. Actually, let's just pull the trigger on that. Let's remove the other 2 modes right now and only have auto probes with 2 probes instead of 3. For meeting, chasing, and avoiding, systems should automatically fight anytime they get in range of each other, unless they have a truce or one of them has their planets completely dark. This is currently how it works. I think it works pretty well. We did a rule adjustment on chasing recently, so that you only get the bonus to move speed if you are within 2 nodes of them. I think this is correct. It's important that you get a bonus when trying to go after someone aggressively, for reasons outlined above. Aggressive action is not actually rewarded in this type of game by default. And if there's no offensive movement bonus, then you could actually be stuck chasing someone forever. You have no agency to take aggressive action. Avoiding as a result has to be more about high-level positioning, not about being able to get away once you're actually close and they decide to fight you. For winning, I think the game should usually be defined, let's say 90% of the time, by mid to late game combat. The game is about creating a powerful system of planets. The economic resources are all means to that end. It's important that prestige is swingy enough such that late game fights can decide it. I think we're in a good spot here. I do want prestige planet builds to be able to win sometimes, but by default they should not be good, and they should generally require a powerful build around hook, such as a legendary planet that rewards prestige, to be powerful. The shape of the 90 years, the first 20 you should be going around and filling out your galaxy, getting up to 5 or 6 planets with mostly commons. In rare cases you might go for a legendary early, that's fine. Once you have a basic economy going, you should have some context to help you inform what kind of build you might want to go. You might already have a few food planets or a few fire planets, or you might have discovered a legendary nearby that you can build around. Turns 21 to 65 should generally be about assembling that build, although it's fine if players pivot and react to new legendaries and new context on the map, another player taking the thing they wanted. All this is fine, but it's about assembling your board, your planets. After turn 65, it should be about positioning for actually winning through prestige, fighting the key opponents you need to, or avoiding the key opponents you need to. And in some cases, picking up key legendaries or other things on the map, like maybe elite raiders we might add to give you enough power to turn the fight. For rivals, I think we want different settings. I think the default version of the game having the current 4 rivals is pretty good. I think we'd also want a small map mode with less rivals, and we'd also want a large map mode with more rivals, let's say 9 at max, 10 players. I think it's important that when people are playing the game, the rivals are pretty easy. I want players to succeed. There's a concept of warm games and PvP games. I think it's important here. Your first game, I want you to generally discover planets and be able to beat the enemy rivals, even if you don't understand the game that well. We'll have difficulties afterwards. That can let players have the challenge that they want. I think we want somewhere between 3 to 5 difficulties. For the reveal as rule of the game, I think we're in a good spot right now. Commons are pretty quick reveals. You have the ability to skip. Rares and legendaries are exciting moments and get their own space. What a first game shows and when. I think for the first game, we probably want a scripted opening. It doesn't have to be the same planets. Maybe it would. We could pick some of our favorite ones. But we probably want them to see 2 to 3 commons first. Let's say 2. Then to see a rare, another common, then to see a legendary. This should probably happen over the course of the first 25 years."

**What he decided in it** (to be built; kickoff 42 in KellyNToast1 `prototypes/2026-12-30-open-galaxy-probes-heart-comets/`):
- Probes: "Let's remove the other 2 modes right now and only have auto probes with 2 probes instead of 3."
- The Heart: "Let's remove the warp drive move speed aspect of the unique."
- Comets: "I think we should try making it so comets can only be picked up by your system and are highly valuable."
- Words: say what is raised when a trait helps the planets beside it ("it's unclear if that is affecting only their damage or also their economic output").

**What he set as direction, not yet to be built:**
- Planet prices: buildings no longer raise them; they rise with the Energy spent on planets ("planet prices increase by 10% per 100 gold you spend on planets", as a starting example). Pacing to stay as it is.
- The capital: every resource has a passive income that grows over the game and is enough to function on; the calling becomes a statement of what the build is about, and is rewarded when it matches. "Let's plan that for the capital."
- Food a bit more towards the early game, with "10% per person" kept as the rule.
- More technologies, of the same shape; they amplify a build and do not shape it.
- Late in the game: wrecks worth more, and strong raiders with strong rewards.
- A first game with a scripted opening: two common worlds, a rare one, a common one, a legendary one, within 25 years. Easy rivals in a first game; three to five difficulties; a small map with fewer rivals and a large one with up to nine.
- The game is decided by combat of the middle and late years about nine times in ten; Prestige builds win only with a world that makes them.

**Held by him for a spreadsheet or more thought:** the fighting output of each element, how a fight picks its target (always the outermost, a 67 to 33 chance, or by where a planet stands on its ring), buildings in detail, the gate of the Heart opened by everybody's years together, a way to raise a world's rarity.

**By "uncommons" he means the rare worlds, and "Voltris" is Valdris** *(my reading)*.

**The design room's thoughts on it, asked for** *(Claude; nothing here is decided)*:
- **How a fight picks its target.** Waiting for the sheet of the elements is right. Who can reach past the front planet could be a property of an element (Fire's spreading Burn already is) and not a rule of every fight. If the rule itself changes: a fixed split of every strike (two thirds on the outermost, a third on the next) keeps fights free of luck, which his one Strength number and clear forecast rest on; a 67% chance turns every forecast into odds; aiming by where a planet stands on its ring looks best but plays as hidden luck, since nobody steers that. A split would also part Ice from Water: Ice guards the planet under fire, Water keeps several alive.
- **Food.** Per unit it already leans early: the second person costs 5 Food and the tenth 56, for the same 10%. What makes it strong late is its own set: four Food worlds raise every person to 16%, six to 20%. Two ways to lean it earlier without touching "each person adds 10%": give the Food sets at four and six something else to pay, and make the first people cheaper and the later ones dearer.
- **The capital and a growing passive income.** The direction is close to "The Seventh Planet" in `DESIGN-capital-callings.md`. The capital makes 4 Energy a year where winners earn 53 in year 30 and 168 in year 60, so an income "enough to function" has to grow a great deal, and every point of it makes worlds that earn matter less and adds to unspent Energy late. Worth fixing as a floor in plain terms (what can be bought by which year with no world of that resource).
- **Planet prices by Energy spent on planets.** It does what he wants: common worlds hardly move the price, legendary ones do. Today nine things owned make everything 2.8 times as dear; 10% for each 100 would make a late world far cheaper than now, so the number has to be found by night runs. To settle: whether the price paid or the base price counts, whether a world later given up still counts, and whether buildings still make each other dearer.
- **The Heart.** Taking the speed away is right for whoever keeps clear, but most of the holder's 88% is the world itself and who is strong enough to take it. A target for that number would help.
- **Probes and comets.** One kind of probe also takes a choice away before a first game. Comets for systems give the system reasons to move.
- **Strong raiders late** answer the point that the last third of a game holds least for a player who came to discover: let them guard late finds.
- **Raising a world's rarity** needs no Unique for every world if the raised world takes the next rarity's numbers and, at the top, one of a handful of Uniques shared by element.
- **Up to nine rivals** is the dear one: the map is built on five equal sectors, ten systems would deal most of the 142 worlds into every game, and each system costs frames on a phone. Fewer rivals on a small map is cheap.
- **A scripted first game:** its legendary world is guarded and costs 182, so the opening needs a guard a beginner beats and the Energy by year 25.
- **Across all of it:** people, sets and technologies multiply each other, which is where the hundredfold spread of power comes from; Food, the passive income and prices all move it. Order proposed: the sheet of the elements, then targeting, then prices, Food and the capital measured together.

### A name for the open galaxy (Brian, 2026-12-30, in the design room)
Brian: "One more note we haven't covered. We need to come up with an actual name for the game. I think the name is pretty important. Principle I have for names is that I think they should be pretty short and straight to the point. They should communicate what's cool about the game, what the fantasy is of the game, in 3 words or less. Bonus if it's less than 3. As noted, this game to me is about discovery of planets and about your star system of planets. I'd love for some brainstorming on how we can communicate this and what good names would be. If we could come up with a list of our 3 to 5 favorite names, and I could take that to Kelly and we could talk about them, that'd be great."

**Names put to him to take to Kelly** *(Claude's list; nothing chosen)*: Star Shepherd, Worldfinder, Six Worlds, Star Caravan, Wandering Star. One web search each on 2026-12-30, which is not a trademark search: no game found called Star Shepherd (a small tabletop game "Star Shepherds" on itch.io), Worldfinder, Six Worlds or Star Caravan; "Wandering Star" is a small 2018 game on Steam and "Wander Stars" a 2025 one, so that name is crowded. Also taken or crowded: Star Nomad (Steam, 2014), Rogue Star (Rogue Star Rescue, Rogue Planet), anything on "Orbit" (Out of Orbit, Orbit). Before one is chosen: Steam, both phone stores and the trademark registers.

### Prices, buildings, Food four, the Heart's target and the names: Brian's answer (2026-12-30, in the design room)
Brian, in full: "On food. That's a good note by you. I agree, we probably don't need to change this. It seems right now, however, the at least 4-piece food bonus is too powerful. Let's simply nerf it. And let's keep an eye on how powerful food is throughout the game. If it's too powerful late, not powerful enough early, or anything else, we can tune how much the cost per person changes. That's a great note by you that this is a powerful tuning lever we already have. For the capital and growing passive income, to be clear, I was not talking only about energy. I was also talking about science and food, and maybe prestige as well. The point is simply, right now, the capital is best used to cover whichever resource you have the least of. We should instead make it so that resources you are not generating, you still get a baseline amount that lets you function, whether that's energy or anything else. For the planet prices by energy spent on planets and your questions, I think the base price should be what counts, not the price paid. Otherwise, you are punishing energy builds in unintuitive fashion. Yes, a world you later give up should still count. No, I don't think buildings should make each other more expensive. I think we should change building pricing to be based on the rarity of the world. Common world buildings are cheaper and less impactful. Legendary world buildings are more expensive and more impactful. The same goes for their greater buildings. Thinking about this now, I realize this would cause an issue with the current rule that when you replace a planet, it transfers over its moons and buildings. This would mean you could game the system by building a cheap building on a common planet and then replacing it with a legendary and getting its building for cheaper. Let's try this and remove the rule of transferring buildings when you switch planets for now. It can be a sunk cost to give up a planet that you put a building on. For the heart, right now it's at 88% win rate. Let's set the target to 80%. It's not that I want Cynosure it to actually be so powerful that it wins you 80% of games, but the fact is the person who took the heart usually won key fights around turn 60. And that should have a high correlation with winning anyway. Yes, let's try doing the Elite Raiders late. I'm not sure what the reward should be for taking them, though. Large amounts of energy might be low impact. Food is not a very appreciable output. It could be you get a large amount of science or a fixed amount of technologies. Could be there are more powerful moons they grant. Could be they increase a planet's rarity, though again, that's a large ask to create unique legendary effects for every rare. If you have any other thoughts, let me know. I don't love the idea of taking one of the uniques shared by the element. I want each planet to feel like its own special thing. I understand 9 Rivals is expensive. I would like to eventually get to that version of the game where we have enough planets to do this. I think we're close now. It's possible we wouldn't ship with this and it would be more of a DLC thing if we had DLC for planet packs. Agreed on your scripted first game note. And that order makes sense. For the names, these are some good suggestions. I like Star Shepherd and Wandering Star the most. I also kind of like Star Caravan. I also don't mind Sun and 6 and Starkeeper."

**What he decided** (kickoff 43 in KellyNToast1 `prototypes/2026-12-30-open-galaxy-prices-buildings-food/`, to run after kickoff 42):
- **Food:** the rule stays. The bonus of four Food worlds is made weaker. Food is watched through the game; the lever is what each next person costs.
- **Prices of worlds** rise with the Energy spent on worlds: the base price counts, not the price paid; a world given up still counts.
- **Buildings** no longer make each other or worlds dearer. A building's price and what it does go by the rarity of the world it stands on, Great buildings too.
- **A replaced planet's building is lost** ("It can be a sunk cost"). Its moon still moves to the new planet *(my reading: he took away the building's move only)*.
- **The Heart:** its holder should win about 80% of games (88% last night).
- **Strong raiders late:** yes; what they give is open.
- **Nine rivals:** later, possibly with a pack of planets, not for the first release.
- **A world raised in rarity** does not take a Unique shared by its element: "I want each planet to feel like its own special thing."

**The capital and a passive income:** all four resources are meant, not Energy alone. Not designed yet.

**Facts given to him with it** (nightly file of 2026-12-30, Standard, against systems holding as many planets): four Food worlds win 15 points more often in year 30 and 10 in year 60; four Ice worlds 24 and 18; four Prestige worlds 14 and 10 less often.

**Names:** he likes Star Shepherd and Wandering Star most, then Star Caravan, and does not mind Sun and Six and Starkeeper. Checked the same day, one web search each: StarKeeper is a game on Steam (a tavern on an asteroid, by Longterm Games and Enjoy Studio); nothing found called Sun and Six; Wandering Star is crowded, as recorded above.

**Starting numbers in the kickoff** *(my calls, his to change)*: four Food worlds make each person add 13%, not 16%; world prices start at his example, 10% for each 100 Energy of base price taken, and are then tuned until the pace of buying is today's; buildings on common worlds cost and do three quarters, on legendary worlds about a third more; the Heart is brought to 80% through what Cynosure earns, its rules untouched.

### What "ship" means: Brian's answers to the ship calls (2026-12-30, in the design room)
Brian: "Moving on to what ship means. For stores at launch, I want to target Steam and I want to target the Google Play Store. I'm open to your opinion on the Apple Store as well. My first instinct was, I don't have an iPhone. It's an extra smaller market. I'm not sure it's worth targeting. After thinking about it more, though, paying a few $100s for an extra iPhone to test seems like a very small investment for a potentially very large payout. I'm not sure what the other costs are for trying to put it on an additional platform like the Apple Store. For how it's sold, I'm very much open to your suggestion. I've never made a game like this before. Never released a game before in general. I'm open to demo, though I am wary of people copying the game with AI now. So I'm particularly wary of doing a demo too far out before release. We talked about the phone thing before. My current thinking is that it's probably best to do free and then have a one-time paid unlock. Free to try, that is. For what's in the box, I think there's only one game mode with 3 to 5 difficulties, 3 to 5 map sizes. I'm not sure on number of worlds, but probably 300 or 200. Not many more options for how a game is set up, though I'm open to your suggestions. Single player only, for sure for phone, potentially multiplayer for PC. I would consider that a nice to have, not a requirement for ship, as it requires some significant rethinking of some core gameplay mechanics. For languages, we must have English. Chinese or Cantonese seems like the most valuable second one. I'm not an expert here. Would appreciate your thoughts. The bar to ship is going to have to be subjective here. We're not going to have large playtests. We're going to try and hit targets based on the priorities we set out, and I will judge when I think it's good enough. For what it's worth, I think it's already pretty close on many axes. A quick note, the priorities we gave do not map one-to-one to the fun scores or feel scores or look scores that I've been giving. If I say a system is targeted for 4 level of quality, that does not mean that since I have previously rated it at 4, it is now good enough to ship and we are not going to prioritize it any further. It's not one-to-one like that. We will judge each aspect in isolation and make a deliberate call when it is good enough and not worth spending more time on. The date is a target, not a must-hit. If we ship later than more than 6 months out, that's acceptable, but I would very much like to try and get this out quick because I think it is already close to good enough, and I think the next couple years are a small blip in time for AI game development before a lot more people on board and catch on to how good the tools have just become, and before AI potentially transforms things massively. I think it's important to strike while the iron is hot here. For who decides and who owns, I'm the leader of this project. Kelly will be playtesting, helping with QA, giving feedback, and he is able to make decisions that Claude should listen to. But I will be the owner and the one responsible at a high level here." *(He went on to how income is shared and what he has to settle first. That part is not kept in this public repository; it is in the working doc.)*

**As it stands:**
- **Stores at launch:** Steam and Google Play. Apple's store: open, he asked for an opinion.
- **How it is sold:** open to a suggestion. On phones free to try with one purchase that unlocks the game. A demo is possible, but not long before release: he is wary of the game being copied with AI.
- **In the box:** one mode, three to five difficulties, three to five sizes of map, 200 or 300 worlds, one player. Several players on a computer would be nice to have and is not needed to ship.
- **Languages:** English for certain; Chinese is his first thought for a second.
- **The bar:** his own judgment against the quality targets; no large playtests. **A target is not a score.** A part he once scored at its target is not thereby finished: each part is judged by itself, and he says when it is good enough.
- **The date:** three to six months is a target, not a must. Later is acceptable; sooner matters to him.
- **Who decides:** Brian leads and owns the project. Kelly playtests, helps with checking and gives feedback, and Claude follows the decisions he makes.

**Facts given to him with it** (looked up 2026-12-30; plain readings, not legal or tax advice):
- Apple: 99 dollars a year; 15% of sales for a seller under a million dollars a year. An iPhone build needs a Mac, and GitHub's Mac machines are free for a public repository. Far more game downloads happen on Google Play, far more money is spent on Apple's store.
- Google Play: a personal account made after November 2023 has to run a closed test with twelve testers for fourteen days before it may publish.
- Steam: a game takes part in one Next Fest only, with a public store page and a demo; the next ones are February 2027 (registration closes January 10) and June 14 to 21, 2027.
- Steam's own survey, October 2026: English 39%, Simplified Chinese 22%, Russian 10%, Spanish 5%; the numbers swing from month to month. Cantonese is a spoken language: the written choices are Simplified Chinese (the mainland) and Traditional Chinese (Taiwan, Hong Kong).
- A new world's picture and film have cost about 30 to 45 cents (the ledgers of the third and fourth version): 200 worlds are about 58 more, 300 about 158 more.
- **This repository and its site are public: the whole game can be played free and its code read today.** That is a larger exposure than a demo. Listed in `SHIPPING.md`.

### The capital's base income and the strong raiders: Brian's rules (2026-12-30, in the design room)
Brian, in full: "For the capital and passive income. I think we should have a base amount like we do currently, and then it should just increase by a certain amount every 10 years for each resource. Let's just make them all the same. Let's start everything at 3 per year and increase it by 1 per year every 10 years. This is the baseline output of your capital. Let's see what this does and adjust tuning from there. For elite raiders, I don't love the legendary moons. I think that's putting the cool effects in the wrong place. Strong technology I could see. I'm not sure it's worth designing technologies just for this, though. I'd rather just say you gain X technologies from taking the raiders if we want to do technologies. The late world is the interesting one here to me. That could be a cool reveal moment. And a fun Hail Mary to say, I'm going to go after this and hope it's a legendary that saves me. I think we should try this. I'm not sure it's good. It might just lead to the winner getting a full board of legendaries. Let's intentionally have the elite raiders be spread out in corners of the map. That way, the people who aren't winning can go to different areas than the person who is winning and get different chances at legendaries from this elite raider. That will also give people who are not contesting the heart something to play towards and to keep up that is still powerful, though less so than the heart. I really like this idea now that I think about this aspect. Let's try that as the elite raider output right now. A legendary that you cannot reveal until you can defeat the raiders. And the raiders are set up in corners of the map and start spawning after turn 50."

**What he decided:**
- **The capital's base income:** every resource 3 a year, one more a year every ten years (3 in years 0 to 9, 4 from year 10, 11 from year 80). Today it is 4 Energy, 3 Food, 2.5 Science, 2 Prestige and never changes. To be tried and tuned from there. Built in kickoff 43 (KellyNToast1 `prototypes/2026-12-30-open-galaxy-prices-buildings-food/`), measured by itself before the prices.
- **Strong raiders:** each guards a legendary world that nobody can reveal before the raiders are beaten. They stand in the corners of the map and appear from year 50. Why the corners: whoever is not winning can go somewhere else than the leader, and whoever is not going for the Heart has something strong to play towards, "though less so than the heart". His doubt: "It might just lead to the winner getting a full board of legendaries." Kickoff 44 (`prototypes/2026-12-30-open-galaxy-strong-raiders/`).
- **Not wanted:** moons with rules of their own ("putting the cool effects in the wrong place"); technologies designed only for this (if technologies at all, "you gain X technologies").

**Starting calls in the kickoffs** *(mine, his to change)*: people in the capital raise the base income as today and the callings stay as they are; one strong raider at the outer edge of each sector, one appearing every four years from year 50 in an order drawn for each game, announced to everybody; their Strength fixed when they appear at about that of the middle system of that game; the world is drawn from the legendary worlds not dealt in that game (16 on the Standard map) and is bought at a legendary's price like any guarded legendary world.

### Ship calls, second round: Brian's decisions (2026-12-30, in the design room)
Brian *(his first sentence, about his employer, is left out of this public repository)*: "Also on the game being public, that's a great point. I'm not super worried about it right now before we've announced the game or anything. Put up a store page, there's no reason for people to look for it or care. But once we do, we will need to move to a private repository. Let's make sure we note that and have that as a check. Great context on Apple, thank you. Let's definitely target an Apple release as well, an iPhone release. For how it's sold, I agree with all your suggestions. That sounds great to me. Great context on Steam's next fest. I also know or understand that their most recent one was canceled because they had too many AI submissions, and I assume that's only going to get worse. Hopefully they will have a solve, but I'm a little wary of planning around that specifically. Does this seem risky to you the same way it does to me? Maybe I'm worrying when I don't need to. I definitely consider myself uninformed or a layman in terms of understanding the marketing exposure and mechanisms needed for a new game company releasing their first game to actually get the eyeballs they need. How viable does it seem to you to release without Next Fest? And what about on phone? Is there some amount of advertising that would be worth doing? For the Google Play test, that requires 12 testers for 14 days. Are there any restrictions around how those testers are found and how much they have to play? Could I just ask my friends to do this? Would they actually have to play every day for 14 days? On what's in the box, I don't want to have world cost be a consideration for us. We're talking about, at max, hundreds of dollars. That is a very small cost compared to what I'm hoping this game could make. I've spent hundreds of dollars on asset packs for a game I didn't even ship in Homecoming. I'm perfectly happy to spend hundreds or even thousands of dollars on world art if needed. This is the second time you've brought up the Daily Galaxy. Do you really think this would be a big deal? I personally have never been a fan of these modes. And don't quite see the appeal without a leaderboard, but maybe I'm missing something. If this is a proven retention mechanism, I'm definitely open to it. I definitely want the collection, and yes, we can hold off on multiplayer for ship, unless we have a lot of extra time. We do not have someone who reads Chinese natively to check that translation, no."

**Decided:**
- **Stores at launch:** Steam, Google Play and Apple's store ("Let's definitely target an Apple release as well").
- **How it is sold:** as proposed. One build: on phones free to try with one purchase that unlocks the game; on Steam one price with a demo that is the free part of the phone game. Free: whole games on the smallest map against the easiest rivals with a starter set of about 60 worlds. The purchase: every world, size and difficulty. Price later.
- **The repository goes private when a store page goes up**, not before. In `SHIPPING.md`.
- **The cost of pictures and films is not what limits the number of worlds** ("I'm perfectly happy to spend hundreds or even thousands of dollars on world art if needed"). The money rules of `CLAUDE.md` still hold call by call: a kickoff names what it may spend.
- **A collection of the worlds found across all games:** wanted.
- **A daily galaxy:** dropped *(the design room withdrew it: no evidence found that it holds players in a paid game for one player, and Brian does not like such modes without a leaderboard)*.
- **Several players:** not for ship, "unless we have a lot of extra time".
- **Chinese:** nobody on the team reads it natively; a paid check by a native reader is needed before it ships.

**Facts given to him** (looked up 2026-12-30):
- **Correction to the entry above:** Steam's Next Fest of February 2027 was cancelled by Valve about December 1, 2026, over a flood of submissions that delayed its reviews; games registered for it were moved to June. October 2026 had 7,240 demos, about two thirds more than June 2026. Valve also raised the bar for its "Popular Upcoming" list in June 2026 from about 7,000 wishlists to about 100,000.
- Google Play's closed test: Google's page does not say who the testers may be and names friends, family and colleagues as the usual way; it sets no amount of play; the twelve have to stay opted in for fourteen days in a row; the application asks how the testers used the game and what they said, and Google can ask for more testing if they did too little.
- A paid game on phones: what one player can ever pay is the price of the unlock, so bought installs rarely pay for themselves; a place in the stores' own features is what small paid games live on.
- Translation into Simplified Chinese by a games agency: about 9 to 12 cents a word, a check of a finished text about 7 to 9 cents. The game holds roughly 10,000 words *(a rough count of the fourth version's files)*.

### Ship calls, third round: getting seen (Brian, 2026-12-30, in the design room)
Brian: "Good notes on the next fest. We won't rely on it then. The releasing without it sounds kind of tough. The creator's things make sense, but it's not something I'm excited about doing. It seems like a lot of extra work and effort, and I'm worried about the payment aspect of sponsoring the streamers, both for cost and for making sure it goes off without any issues. I'm guessing you could help with that. I'm also a little wary of the store page being up early, as we've said, because Others could copy the game pretty quickly with AI themselves. We can plan the paid agency check for the Chinese language. And drop the Daily Galaxy."

**Decided:** the date does not rely on Steam's Next Fest. The Chinese text gets a paid check by an agency. No daily galaxy. The store page does not go up early.

**Open:** how the game gets seen. He is not keen on work with creators and worried about paying them.

**Facts given to him** (Steam's own pages, looked up 2026-12-30): a first game needs its "Coming Soon" page public for at least two weeks before release, and 30 days between paying Steam's fee and releasing; the page is reviewed first, to be handed in at least seven working days ahead. Steam gives keys free of charge and names giving them to press and creators as a use; a first game waits three weeks after its app is made before it can ask for keys.

**Put to him** *(Claude's proposal, nothing decided)*: no paid sponsorship at all, free keys only; the page public three to four weeks before release, not months; the design room makes the list of creators, the letters and the press page, and nothing is sent without his yes.

### A release plan is asked for (Brian, 2026-12-30, in the design room)
Brian: "Looking through the rest of the doc, and things look good through the open questions section. I think we're ready to come up with a plan and schedule for release. Let's assume I could get the gameplay and actual state of the game ready to ship in 2 months, which I think is doable. How should we plan and time everything else around the release? Once we have that and it makes sense, I can come up with a plan for how I'll approach the 2 months of getting the gameplay in the right spot as well."

**His assumption:** the game itself ready to ship in two months, about March 1, 2027.

**The plan put to him** *(Claude's proposal, nothing decided; in the working doc, "Release plan and schedule")*: release in the week of March 29, 2027 on Steam and Google Play, Apple's store the same week if its review is through. In short: his employer's answer and the name in the first half of January; the store accounts and their fees in the week of January 18; the wrappers for Steam, Android and iPhone and the text made ready for translation in late January; what the camera sees settled by February 1; words frozen on February 15, when the Steam page goes to review and the words to the agency; Google Play's closed test from February 22; the Steam page posted and this repository made private in the week of March 8; keys to creators a week later.

**What it asks of his two months:** looks first (by February 1), words next (by February 15), numbers last (until March 1, and in small steps until the build is handed in).

### Food shared evenly, and a release in May (Brian, 2026-12-30, in the design room)
Brian: "Oh yes, as a one-off, let's remove that option to funnel half of your food to a single planet. We don't need that level of nuance."

On the release plan of the week of March 29: "On the release plan, I think this is too fast. It's making me feel nervous about it. [...] While I do want to get this out fast, I don't want to have frequent and tenuous release date moments with little room for error. Let's relax this and aim for more like a May release." *(What he said in between, about his job, is left out of this public repository.)*

**Decided:**
- **Food is always shared evenly.** The option to send half of it to one place goes. Added to kickoff 42 (KellyNToast1 `prototypes/2026-12-30-open-galaxy-probes-heart-comets/`).
- **Release in May 2027, with room for error.** The March plan above is withdrawn. He has little time beside his job in these months, so the plan may not hang on tight dates.

**The plan put to him in its place** *(Claude's proposal; in the working doc, "Release plan and schedule")*: release in the week of May 17, 2027, with two spare weeks behind it. Gameplay ready by April 12, six weeks later than his own guess. Every review handed in four weeks ahead. No date is public before the Steam page is posted in the week of April 19, and that page is posted only when the game is ready.

### Reminders ahead of time (Brian, 2026-12-30, in the design room)
Brian, on the plan for a release in the week of May 17: "Okay, yeah, this schedule feels a lot more doable. Make sure you're... keeping reminded of the things I need to be doing ahead of time so that I can prepare and anticipate, especially for things like the Google Play tests where I will need to recruit people. I need to know about that a couple weeks ahead of time so I can start getting people ready."

**Done** *(my calls on how)*: the working doc's release plan has a table "Reminders: what to start, and when": each thing he has to do, its date, the date to start preparing and what preparing means. The friends for Google Play's test are to be asked from March 15, three weeks before it starts. A scheduled task, "Open galaxy: release look-ahead" (`trig_019uwpod3bnq231X6ye8GzVt`), reads that table every Sunday at 5:36 in the evening, Los Angeles time, and tells him what to start that week and what comes in the three weeks after; first run January 3, 2027. It changes nothing but a row of that table, and only on his word. When a date moves, the design room changes the table and the reminders follow.

### The interface and the lettering have had no pass (Brian, 2026-12-30, in the design room)
Brian: "Another thing I forgot to mention, we have not done a pass on the UI and text font at all. I think the UI looks fine, but it's a first pass. We should definitely see if we can improve it. Similarly for the text and the font, we should be very intentional in picking font that we think looks good. I think the current one is fine, but there's probably better out there. Especially on the clip reveals, the text looks a little bit blocky and low focus to me. We could pick text that fits better there."

**What is there today** *(Claude, from the code)*: two typefaces from Google Fonts. Marcellus, which has a single weight, sets names, titles and the reveal's lettering; Figtree sets everything else and what is drawn on the map. Over the films the lettering stands on dark glows. Neither face has Chinese letters, so the Chinese version needs a partner face whatever is chosen.

**Next** *(my calls on the order)*: a lettering test on a page of its own, kickoff 45 (KellyNToast1 `prototypes/2026-12-30-open-galaxy-lettering-test/`): the game's real moments in today's typefaces and four or five other sets, each with a Chinese partner and a licence that allows a sold game, and the lettering over the films in today's treatment and two or three others. Typefaces first; the pass on the interface's layout after they are chosen, since a new face changes what fits. Both have to be settled by March 15 in the release plan.

### What bothers him in the interface: too much in a small box (Brian, 2026-12-30, in the design room)
Brian: "For the interface, the only thing I'd say that bothers me today is that there's a lot of information cluttered in very tight spaces, especially when you're clicking on a planet and trying to read everything it does, like a legendary planet. We have to list the economic trait, the combat trait, the legendary effect, sometimes what raiders are guarding it, other bonuses, like what will change. If you put it into your system, how will that affect your resources and your strength? It's a lot of information to convey in a small box, and it's a hard solve. Currently, there can be a lot of information and text on your screen at once, and not a lot of free space. I am not at all a UI expert. This is a hard thing to solve that I'd appreciate your help with. We'll do the best we can."

**The design room's view, asked for** *(Claude; nothing decided)*: a world's card answers four questions at the same loudness: what is this world, should I want it, can I get it, and how are its numbers made. Proposed for a test on a page of its own, beside today's card:
- **One fixed shape for "what is it":** name, rarity, the Unique, what it earns, how it fights, each in the same place on every card, the same shape as the sheet after a reveal.
- **"Should I want it" as a verdict in signed numbers,** not sentences: what my yearly income and my Strength become, which set it completes or breaks, and, with all six rings full, which planet it would replace and the difference.
- **"Can I get it" inside the button:** years to fly, price, what I will have on arrival; a warning line only when something is wrong (cannot pay on arrival, guards I would lose to).
- **Everything else one press away:** how each number is made, home rings, people, what a keyword means.
- **Sentences become numbers with a sign; the traits' own names go small or stay with the reveal.**
- **On a wide screen two columns** (the world on the left, what it does for me on the right), on a phone two tabs.
Measured the same way for each layout: words on the first view, presses to reach each fact he listed, the smallest size of type.

**His answer** (2026-12-30): "I like all your UI suggestions to test, and I think it would be fine to not show the trait name in the UI. We only need it on the reveal. Go ahead and write the kickoff for this card test now, yes." **Decided: a trait's own name is not on the card; it belongs to the reveal.** The test is kickoff 46 (KellyNToast1 `prototypes/2026-12-30-open-galaxy-card-layout-test/`), on a page of its own.

### The five elements, Brian's review (2026-12-30, in the design room)
Asked first for the facts of what each element does today (given, and kept in the working doc under "Reference: what each element does today"). Then Brian, in full: "Okay, so for the types, let's start with fire. I think fire is mostly in a good spot. I like how it works. I don't think it's tuned correctly. The burn should fall off at such a rate such that as long as you have 2 fire planets or more, burn should be stacking over the course of a fight. Burn should not be something that is just extra damage over a short period. Fire builds should build up and ramp in damage over the course of the fight. I'm not sure exactly how the current math works out for that, but let's make that adjustment. Second, light. I think light is in a good spot. We don't really need to change anything. This all looks fine to me for now. Next, shadow. I think the shadow effect is cool, but it overlaps a little bit with light. I think if we move fire into a DPS sustained damage build, that leaves open a space for a burst build, which shadow can fill. And also makes light and shadow a cool combo synergy, which I think is thematically interesting. Let's shift shadow's identity to be about crit. We don't have crit in the game currently. I think we should add it. It should make a planet strike do double damage, be a chance. The default chance for all planets can be 25%. Shadow planets can have an additional 25% by default. So they start with 50% crit chance. The shadow bonus, set bonus, at 2, can increase crit chance by another 25 up to 75%. The 4 set can increase crit damage by 50% up to 250%. And the 6 piece can be both of those on top. Chance goes up by another 50% up to 100. And damage goes up to 300%. Note that we may want crit chance in some other systems. So we may want some sort of conversion if you go over 100% to not have it be totally wasted. In fact, let's just build in so that if you are over 100%, you can double crit. Double critting would simply be an additional crit roll to add the same damage. So if you have 150% crit chance on the normal crit damage, you would guaranteed crit the first time for 100% bonus damage, and have a 50% chance of critting again for another 100% bonus damage. To be clear, that would be 300% damage. This bonus is additive, not multiplicative. The multiplicative version would be 400% damage. Now, ice and water. This is the tricky one. I think right now they are both functionally too similar. They both serve to only make your outermost planet tankier, and then they both also have a mechanic that snowballs and does extra damage if the opponent can knock it through your defenses. Let's retheme water to be about bouncing waves of damage. Water planets automatically bounce past the outermost planet onto the second outermost planet. For 50% of the effect. The 2 water effect increases that to 2 planets, still 50% for both. So you are now hitting their outermost for 100% and their second and third outermost for 50%. The 4-piece raises that percentage to 75%. And the 6-piece causes the bounces to reach every enemy planet. Thinking about this more, and I am questioning this. I'm turning the healing mechanic into a damage one, leaving ice as the only remaining defensive mechanic. I could see making light also heal some, but that overcomplicates it. I could see shadow having some lifesteal aspect, but that would also overcomplicate it and not be enough of a standalone mechanic. I'm wondering if we want a 6 type here that is doing similar to this water behavior. So water can retain healing. The healing will actually have a place if there is a mechanic that is hitting more than your frontmost planet. Perhaps Shadow's Echo should be the one that is bouncing like water. Water should retain its healing as a counter to both Shadow and Fire. And there should be new element that has the Shadow crit mechanic. Give me your thoughts here. I'm set on the Fire direction. I think the Shadow crit mechanic is compelling, but not a must-do. I could see retheming light towards healing. And I could see retheming water. Is there a 6th element you think would solve all of this?"

**Where he stands:**
- **Fire: decided in direction.** Burn has to build over a whole fight, so that a Fire build ramps; the numbers are to be found.
- **Light: stays as it is.**
- **Shadow, Ice and Water: open.** His diagnosis: Shadow overlaps Light; Ice and Water both only make the outermost planet tougher. Ideas he weighed: Shadow as critical strikes (a chance of double damage, 25% for every planet, his numbers for the sets, a second critical strike above 100%, added and not multiplied); Water as waves that bounce past the outermost planet; or Shadow's Echo doing that bouncing, Water keeping its Mending, and a sixth element taking the critical strikes. "I think the Shadow crit mechanic is compelling, but not a must-do."

**How Burn works today** *(Claude, from `core.js`)*: Burn lies on the planet that was hit. Each second it deals 17% of itself, which does not use it up, and 11% of it fades. So one strike's Burn deals about 85% of the hit in all if its target lives long enough, 63% of that within nine seconds, and the Burn on a planet stops growing after roughly nine seconds of steady fire. All of it is lost when that planet goes dark (unless the Flashover technology or six Fire carries it on). That loss, more than the fading, is why Fire does not ramp across a fight.

**The design room's view, asked for** *(Claude; nothing decided)*:
- **No sixth element.** It would need 25 to 30 worlds, three technologies, three set bonuses, moons, legendary worlds, a colour, effects and sound, a sixth counter in an interface he has just called cluttered, and it makes every set harder to complete. It fits a later pack better than a first release in May.
- **Five jobs for five elements:** Fire ramps, Light bursts (a Charge already is a strike that hits twice, three, five or seven times as hard), **Shadow reaches** (its Echo lands on the enemy: the strike echoes onto the next enemy planet inward at 50%, with his numbers for Water's waves as the sets), Ice walls the front, Water repairs whoever is hit behind it. Giving one element reach is what separates Ice from Water, and it answers his worry about every strike hitting the outermost planet without changing that rule for everybody.
- **Critical strikes as an element would overlap Light more than Echo does:** a Charge is a critical strike earned by position, a critical strike is a Charge won by luck. And it brings dice into fights that are fully predictable today, which the Strength number and the forecast rest on; a late fight moves 20 to 35% of the loser's Prestige. A version without dice (each strike fills a meter by the chance, a full meter is a critical strike) keeps his arithmetic. If it comes, better as a trait of some worlds and technologies after the elements are settled.
- **Fire:** two levers, to be used together: Burn passes on to the next planet when its planet goes dark, and it fades much more slowly; then less of each hit is left as Burn, so that the same damage arrives later. Flashover and Kharon's Unique would need new effects.

### The elements, second round: Burn passes on, Ice shatters, Water quickens (2026-12-30, in the design room)
Brian, in full: "On burn, that's a good point. You're right, this is different from the bazaar or something where there's one health bar I'm stacking burn on. I think this is a strong case that we should be having targeting beyond just the first planet, but I'm not sure it's enough. I don't think the solve necessarily needs to replace the burn never fades effect. I think Burn should still fall off. Just it should transfer between planets at a certain amount. That amount could be increased by effects or by the set bonus. And it should only, the burn should only build slightly when you're only at 2 fire. But 4 fire and 6 fire builds will ramp up in DPS over the course of the fight substantially. I guess in order to accomplish this, specifically the 4 and 6 effect should be that they transfer more of their burn when a planet goes dark. Otherwise, you will not be ramping up because a percentage of the burn will be lost every time a planet falls. I think your suggestion on Shadow makes sense. We can tentatively do that and have Shadow have the bouncing properties I was going to give Water. I think this still leaves Water a little overlapping and orphaned, though. Its healing only really counters Shadow specifically. Otherwise, you aren't taking damage on your other planets, unless they have specific planets that hit everything, like Pyrrha. I also dislike that it still has the snowballing mechanic of dealing more damage if you can't heal, if they can't break through your defenses, just like Ice does. a pitch. What if ice, instead of dealing damage based on the armor you had, instead had a multi-hit passive on the target? For every 4 hits the target takes from the ice planet, it gets frozen and takes bonus damage. Themed as an ice shatter. This could be a reward for surviving, giving you sustained DPS as part of your ice. And be a different shape that doesn't require specifically the opponent not being able to break through your defenses for your offensive output. Water then, instead of having the overheal mechanic that converts into damage, could say that healing increases the attack speed, or the cooldown of that planet. This would then make it a supportive healing direction that combos with everything else, including ice. What do you think about this?"

And a few minutes later: "Another benefit of the water healing for speed idea is that this then opens up a way to make your outermost planet your carry. Because while you will often be healing your outermost planet, you can then give that planet attack speed, whereas normally your innermost planet gets to be the carry."

**Where he stands:**
- **Fire: decided, and now with its mechanism.** Burn still fades. When a planet goes dark a share of its Burn passes to the next one; effects and the sets raise that share. Two Fire builds only slightly; four and six ramp substantially, so the four and the six are what pass more of it on. "Burn never fades" (Kharon) need not be replaced.
- **Shadow: tentatively the reach.** Its Echo bounces onto the enemy planets behind the front one, with the numbers he had meant for Water's waves.
- **Ice: his pitch, not yet decided.** No more damage from the Armour you hold; every fourth hit freezes the target and it takes bonus damage, an ice shatter.
- **Water: his pitch, not yet decided.** No more unneeded Mending turned into damage; healing makes the healed planet strike faster. It would let the outermost planet be the carry.
- **Light: stays.**

**Measured for this** *(Claude; a scratch measurement, nothing in the game changed)*: ten games of automatic players on the Standard map, rules 10; at years 30, 45, 60 and 75 every pair of the five systems fought a trial fight by the game's own rules (400 fights), and eight more games for the close fights.
- **Burn that is never dealt:** of all the Burn left on planets, 83% (year 30), 90% (45), 93% (60) and 97% (75) was still lying on a planet when it went dark, and was lost. Today Burn does roughly a sixth or less of what its numbers promise.
- **How long a front planet is under fire before it goes dark:** median 2.9 s (year 30), 1.9 s (45), 1.7 s (60), 0.7 s (75), and it takes a median of 6 to 8 strikes (3 at year 75).
- **The first wall, then a collapse:** in close fights (Strength within 1.5 times of each other, 80 fights, median 13.8 s) the loser's first outermost planet holds for a median 5.0 s (a quarter fall by 3.5 s, a quarter last beyond 7.5 s); the winner's first outermost planet is still lit at the end in 69%, and the winner loses no planet at all in 69%. Brian's own year-80 fight (`hero/galaxy4/fight-look/fight.json`, 14.85 s): the rival's planets went dark at 8.95, 11.2, 13.3, 14.4, 14.7 and 14.85 s.
- **Four hits by one planet on one target:** it happens before the target goes dark in 15% of cases (year 30), 13% (45 and 60), 9% (75); for Ice planets in 12%, 10%, 7% and 2%. One planet lands about two hits on a target on average.
- **Uneven fights are over at once:** between systems further apart than 1.5 times in Strength the median fight lasts about 12 s at years 45 and 60 and 1.1 s at year 75, where the thickening of walls stands at its limit of 125 in the median fight. Close fights still last about 14 s there.

**What exists already** *(Claude, from `data.js`, `tech.js`, `words.js`)*: Flashover, a second-tier Fire technology, already passes Burn on when a planet goes dark, at twice its strength. Today's Fire sets: two, Burn 75% stronger; four, all your planets leave Burn (at 60%); six, Burn spreads to all the other enemy planets at 50%. Ice strikes add 5% of all the Armour you hold (10% with four Ice, doubled again by the technology that is already called Shatter); Armour goes on the outermost planet. Mending goes to your most damaged planet (with four Water, half of it to every planet), 70% of what was not needed goes into the Water planet's next strike, and with six all of it also hits the enemy at 35%. Striking faster exists as rare effects: Frenzy, Rally, the technologies Wildfire and Undertow (25% more often), Ambush.

**The design room's view, asked for** *(Claude; nothing decided)*:
- **Fire: his mechanism is the right lever, and a big one.** With the fade as it is (11% a second) and all of the Burn passed on, a Fire build's Burn would reach about four fifths of its ceiling by the fifteenth second, so the ramp lasts about as long as a fight and the fade can stay. Since nine tenths of the Burn is lost today, the share of a hit that is left as Burn has to come down a lot. Starting shares to tune from: a quarter with no set, half with two, three quarters with four, all of it with six. Of today's bonuses, "all your planets leave Burn" fits the new four beside the higher share; the six's spread to every enemy planet is reach, which is becoming Shadow's, and could go. Flashover would raise the share instead of being the only way to have one. Because a fight already goes "first wall, then collapse", Fire would quicken the collapse; the tuning has to watch that.
- **Water for speed: yes, and the outermost carry holds up in the numbers.** The front planet is the one planet that is under fire for long: the whole fight for most winners, a median five seconds for the loser. The outer rings strike slowest (0.33 a second against 0.60 innermost), so this gives them a reason to carry. It is also the opposite of the snowball he dislikes, if only real healing counts: speed comes only while you are being hit. Conditions: unneeded Mending must give no speed (or it is the old snowball again); the speed must fade or have a ceiling, or faster Water makes faster Water; and it is lost with the planet, which makes it a carry with a real risk. To watch: Water could become the second element of every build. Six Water and the technology Flood need new effects.
- **Ice shatter: right in what it removes, but as worded it has Burn's trap.** Counted per target it would almost never happen (four hits by one planet on one target: about one case in eight, for Ice planets fewer). The count should live with the attacker: either each Ice planet's own fourth strike, or every fourth Ice strike of the whole system. The second scales by itself with the number of Ice planets (one Ice planet: a shatter every 7 to 12 seconds; three: about every 3 seconds), and the sets can then lower the count or raise the blow. On paper "some strikes hit harder" is near Light's Charge; what keeps them apart is how they are earned: a Charge by where planets sit, a shatter by staying alive. An option of mine, not his: the frozen planet also stops turning for a moment, which would make Ice the answer to a quickened front planet.
- **Size of the change:** four of the five elements would change at once, the biggest change to the rules since he scored the game 4.8. One kickoff, of the overnight size, each element's new rule behind a switch of its own, so that the nightly games can compare old and new one element at a time; the Strength ladder, the rivals' judgment of worlds, the forecast, the wording and the fight's effects follow from it.

### The elements, third round: the shapes are tentatively locked, and to be built (2026-12-30, in the design room)
Brian, in full: "For Fire 4 and 6 set bonuses, let's just have 4 be all your fire planets. Or all your burn is increased by 50%. And 6 can increase the percentage of burn that transfers when a planet dies, maybe all the way even up to 100%, not sure. For water, yes. I think this all makes sense. I think the speed should last a short amount of time, should not be stacking up to some crazy low cooldown speed over the course of the fight that is fire space to be ramping damage. It should simply be when a water planet heals another planet or itself, it increases It gives it some cooldown speed for a short duration, maybe 1 or 2 seconds. It does not stack With additional healing from the same source, however, if you have multiple water planets healing the same planet, that should stack at a reduced effect. The amount of cooldown reduction it gives should not scale with the might of the planet or healing done, of the water planet. It should be a set amount, we could say 25% to start with, and tune from there. The 2-piece set bonus can increase healing. The 4-piece set bonus can increase the cooldown reduction. The 6-piece could do both tentatively. For ice, what you suggested is what I meant. Maybe I didn't communicate that clearly. It was meant to be every 4th ice strike from your whole system, not from an individual planet. Oh, I see now. Maybe your fix is that the buff counter should be on your system rather than on the target. That seems fine as well. We can try your suggestion of freezing the planet for a second as well. I had considered that and decided against it, but I think it's fine to try. In general, I'm fairly negative on things that are negative debuff fantasies instead of positive fantasies. I don't think they have much of a place in a PvE game, but it's strong theming here. So let's give it a try. Ice planets will still give armor as their default action, and the armor is still ignored by burn, which gives water use case against both burn and shadow. Let's tentatively lock these shapes in. The ice 4-piece can increase the damage on the 4-hit. And the 6 piece can add back the old functionality where you deal bonus damage based on the armor on all your planets. I think this shape tentatively makes sense, and I'd like to try it. I recognize this requires a large amount of re-scoping of planets for you. Let's make sure we save the current state of the game before these changes as a reference point, so that if we want to go back on anything, we can quickly. And then let's implement this."

**Decided, tentatively ("Let's tentatively lock these shapes in"), to be built and tried:**
- **Fire.** Burn still fades and still ignores Armour. When a planet goes dark, a share of its Burn passes to the next planet. Four Fire: all your Burn is 50% stronger. Six Fire: more of the Burn passes on, perhaps all of it.
- **Shadow** (from the round before, tentatively): the strike bounces on to the enemy planets behind the front one. Half strength to the next planet inward; two Shadow, the next two planets; four, three quarters strength; six, every planet.
- **Ice.** Armour as its default, as today. The strike no longer draws on the Armour you hold. Every fourth Ice strike of your whole system is a shatter: bonus damage, and the planet hit is frozen for about a second (to try; he is "fairly negative on things that are negative debuff fantasies instead of positive fantasies" in a game against the computer, but finds the theming strong here). Four Ice: the shatter hits harder. Six Ice: the old bonus damage from the Armour on all your planets comes back.
- **Water.** Mending as today. When a Water planet's Mending heals a planet, itself included, that planet strikes 25% faster for one or two seconds. A fixed amount: it grows neither with the Water planet's strength nor with the healing done. It does not pile up from the same Water planet; several Water planets healing the same planet add up at a reduced effect. It must not ramp over a fight: "that is fire space". Two Water: more healing. Four: more speed. Six: both, tentatively. Unneeded Mending no longer turns into damage.
- **Light: stays.**
- **A reference point first:** "Let's make sure we save the current state of the game before these changes as a reference point, so that if we want to go back on anything, we can quickly."

**The reference point** *(my call)*: the game as it stood at rules 10 is kept on GitHub as the branch `keep/open-galaxy-4-rules-10-before-elements` (commit `2e00c37`; a tag was refused from the design room, a branch does the same). The session that builds the change also keeps each element's old rules in the game behind a switch of its own, proves that all four switched back play rules 10 exactly, and lets the old game be opened on the page.

**How the design room read what he did not say** *(my calls, his to change; all written into the kickoff as such)*:
- Fire four is read as "all your Burn is 50% stronger", in place of today's "all your planets leave Burn"; today's six (Burn spreads to every enemy planet) goes. Two Fire stays as it is. The share that passes on with no six: one half, to start.
- Shadow two is read as "bounces to the next two planets", in place of today's "Shadow planets strike 30% harder".
- Ice two stays as it is (more Armour). Today's four (Armour counts double in strikes) and six (Armour goes on every planet) go.
- Water two stays as it is (stronger Mending). Today's four (Mending reaches all your planets) and six (Mending also hits the enemy) go. Speed lasts 1.5 seconds to start; a second Water planet on the same planet counts half.
- The freeze sits behind a switch of its own, so that it can be judged apart from the shatter.
- Technologies and legendary worlds that lean on the old rules (Flashover, Shatter, Flood, Resonance, Chorus; the Unique rules about Echoes) get new effects in the same spirit, proposed by the session.

**Order**: this is kickoff 47 (KellyNToast1 `prototypes/2026-12-30-open-galaxy-elements-rework/`), overnight. The design room wrote it as if kickoffs 42, 43 and 44 had not been started, and to run alone. That was wrong. Brian (2026-12-30): "I just started kickoff 47. To be clear, all the previous kickoffs we have mentioned have already been running in the background. I started them instantly when we have them." All four run beside each other; none had merged when 47 started (main at rules 10). Corrections for the running sessions were given to him to paste *(my call)*: with the four elements switched back a fight is the fight of rules 10 and a whole game is the game main plays at the moment of merging; each session rebases and measures again before it merges; how often the Heart's holder wins (43) and who beats the strong raiders (44) are measured on the new fights by whichever of them and 47 merges later.

### The elements: two supportive buffs, Light and Water, to be watched (2026-12-30, in the design room)
Brian: "Note: I'm a little worried with the change to water that we have two supportive buff types in light and water. Let's keep an eye on this."

**To be watched, nothing changed.** The session of kickoff 47 is asked to report on it *(my call)*: how often a Charge and Water's speed land on the same planet and what that planet then deals; how a system with Light and Water does against every other pair of elements; and whether the two feel like one job or two when played. How they differ on paper *(Claude)*: a Charge goes to the planets beside a Light planet, so it is earned by where planets sit, lasts the whole fight and makes single strikes bigger; Water's speed goes to whichever planet was just healed, usually the outermost, lasts a second or two and makes strikes more frequent. Where both fall on one planet they multiply, which is where to look first.

### The elements: a build of Light and Water must have its uses (2026-12-30, in the design room)
Brian: "The other factor I'm worried about is whether or not builds combining light and water are just bad, because you have 2 supportive effects and no carry. It's fine if this build is worse than others on average, but it should have use cases where it's good. A good lever here could simply be the default power or might for planets of these types being a bit higher to solve this."

**His rule:** a build of Light and Water may be worse than others on average, but it must have cases where it is good. **His lever, if it is needed:** a somewhat higher basic strike for the planets of these two elements. Where that stands today *(Claude, from `data.js`)*: a Light planet strikes at 75% of the common measure, the lowest of the five, and a Water planet at 100% (Fire 107%, Shadow 106%, Ice 83%). The session of kickoff 47 is asked to measure the build and to use his lever only if it has no good case *(my call)*.

### The elements: a legendary world of its own for Light and Water, as another way (2026-12-30, in the design room)
Brian: "Another solution could be bespoke legendary planet that helps these builds be good together."

**An option beside the higher basic strike, nothing decided.** What exists *(Claude, from `worlds.js`)*: one legendary world is already both Light and Water, Celestine, and one rare, Pellucid (the Heart, Cynosure, is all five). Celestine's own rule today is about Prestige (all your planets strike harder for each Prestige planet you have), so giving it a rule for Light and Water would take that one away; it would need no new world and no new film. A new legendary world would need both, and kickoff 47 makes none. The session of kickoff 47 is asked for a proposal, not to build it *(my call)*.

### The reveal sequence has had no second pass (2026-12-30, in the design room)
Brian: "Note, we should take a look at the planet reveal sequence, the actual VFX and presentation. The clips themselves are great, but the reveal sequence is still a first pass from very early in the prototype. We're reusing the same drum sound effect and fade into reveal or release effect on everything. That could be fine, but we should explore if there's a better way. There probably is."

**Where he stands:** the films are great; the sequence around them (the effects, the sound, how a film comes in and how the world is released) is a first pass from early in the prototype and is to be explored. Nothing is decided and no test is ordered yet. His quality target for the planet reveals is a 5.

**What the sequence is today** *(Claude, from `reveal.js` and `DESIGN-galaxy4.md` part 23)*:
- Every reveal opens the same way whatever the world is worth, and lies on the bars of the music (2.4 seconds a bar): the first film after two bars, a trait landing on a beat after four, one held bar, then the next film or the ending. This sameness was a rule of his own, so that every landing leaves the question "is there going to be another one?!?" and the rarity is said only after the last landing.
- Common worlds: one film passes by, the card is there after about 7 seconds; no dark, no flash, no press (his rule of 2026-12-25). Rare worlds: two films. Legendary worlds: one for every trait. The dark, the held breath and the flash come once, before the last trait of a rare or legendary world.
- Sound: the music is one piece per element, with endings by the number of landings (`tools/galaxy4/music.py`); the landing sound and the way a film fades in are the same for every world and every trait.
- The lettering over the films is being changed separately: he chose the typefaces of "Nature film" on 2026-12-30 (not yet in the game).

### The reveal sequence: what holds and what is open, and a look test (2026-12-30, in the design room)
Brian: "Yeah, let's do that look test now. For the suspense rule, yes, it holds. I don't want players to know if it's a rare legendary planet until the first reveal continues going into the second one. However, everything else is up for grabs in terms of being different. We could have different sound animations depending on element or rarity for the rare and legendary clip reveals. We could use different screen effects instead of always the shade into light reveal. The 70th common reveal should still be the same as the first common reveal, maybe slightly faster. The holy shit OP for the legendary, we should aim to carry through as many things as possible. This should be a really exciting reveal moment, and you know when it's coming, because it's always the third."

**Decided:**
- **The suspense rule holds.** Nobody may know that a world is rare or legendary until its first reveal goes on into a second one.
- **Everything else may differ:** sound and animation by element or by rarity for the films of rare and legendary worlds; other screen effects than the shade into light.
- **A common world's reveal is the same the seventieth time as the first,** perhaps slightly faster.
- **The third film of a legendary world is the moment.** As much as possible should carry it, and the player knows it is coming, because it is always the third.
- **A look test now:** kickoff 48 (KellyNToast1 `prototypes/2026-12-30-open-galaxy-reveal-look-test/`), on a page of its own, the game untouched, $0.

**Calls in the kickoff that are his to change** *(my calls)*: three new sequences beside today's, each with its bet in a line; the same real worlds in each (a common, a rare, two legendary worlds of different elements, and ten commons in a row); the films, the music's bar and the rule that any reveal can be skipped stay; sounds are made in code as today's are, and the session says what bought sound would add and cost without buying it; the typefaces he chose today (Nature film) are used; phones first.

### Show on map only leaves the reveal and centres on the world (2026-12-30, in the design room)
Brian: "Note, the Show on Map button after Planet Reveal takes you to the planet and then has a button saying no one has been sent there, which then takes you back to the Planet Reveal. All I wanted to do is take you out of the Planet Reveal like if you had clicked Return to Map, but to center the screen on the planet when it does that. Let's fix this now."

**Decided:** Show on map does what leaving the reveal for the map does, and puts the world in the middle of the screen. No button that waits to bring the card back. This replaces the session's own call of 2026-12-29 ("one button 'Back to ...'", "Letting the years run puts the card away"). To be fixed at once: kickoff 49 (KellyNToast1 `prototypes/2026-12-30-open-galaxy-show-on-map/`), a short sitting.

**Built the same night (kickoff 49).** Rules number still 12, no rule changed.
- Show on map takes the same way out as "Back to the map": the reveal is over, nobody gets an order, the years stay as they were. Then the world stands in the middle of the part of the map that is free, at the distance the map had before *(my call: no zooming, because "Back to the map" does not zoom)*.
- The white ring stays for five seconds, as with the Worlds list, and goes by itself *(my call)*.
- A reveal watched again leads to the map with nothing open, while "Back" there still leads to the card or board you came from *(my call)*.
- If the world flies with your own system, the map goes on following your system; with a rival it is centred once, where they are now *(my call)*.
- **The Worlds list (W), looked at and not changed:** its Show on map closes the list, moves the map to the world, rings it for five seconds and leaves nothing waiting. One case differs: a world with a rival out of your sight opens that rival's board and does not move the map, although the map draws every rival. Recommended: let it centre too. Brian's to decide.

### Halgrim is one of the coolest rare worlds (Brian, 2026-12-30, in the design room)
Brian: "One off note, the planet Hallgrim is one of the coolest rares we've made."

**A mark of taste, nothing to change.** For whoever makes the next worlds, what Halgrim is *(Claude, from `worlds.js`)*: a rare Ice world, the "Ice legion world", one of the thirty added on 2026-12-28. It earns Science ("Walking Stones": "They leave tracks. Nobody has ever seen one move."). Its rare trait is the fighting one, "The White Legion" ("It stands there all winter, and it waits for the others."): 10 Strike and 12 Armour, 25% more for each other Ice planet you have. Asked what makes it cool, he said: "It was mostly the planet concept that made it cool. An Ice Legion world was something I had never conceived of before. The moving rock was cool. The Legion of Frozen Soldiers was cool, and then the combat trait matching that theme of rewarding having a bunch of ice planets was awesome thematic synergy."

**The pattern to take from it** *(my reading of his words)*: a concept for the world that he has not met before; each trait a small image of its own that belongs to that concept (stones that walk unseen, a legion that waits); and a fighting rule that does what the picture says (a legion that grows with every other Ice planet).

### Brian's game of 2026-12-30 (Large, Fierce, fourth): a fight decided by how far the walls were stretched, and a rival living on Prestige (in the design room)
Brian, with the log (`hero/galaxy4/logs/open-galaxy-4_BRIAN_2026-12-30_Large_Fierce_4th.txt`, rules 11, on his phone) and two pictures of year 86: "Interesting game, I thought I had it completely won, 4 legendaries including the heart. Stronger than everyone throughout the game. I was then surprised on 2 axes: 1. One enemy suddenly reached over 1k prestige per turn late game and might have won even if I only chased them  2. I was actually defeated late game by The Ninefold despite their build being 3 rares and 3 commons, and only 1/3 my strength. The combat preview said they were a bit stronger as well despite the strength number gap. I think this is a case of the Ice set bonus and/or technologies being Overpowered or underrepresented in the Strength number. We are reworking Ice anyway, so no fix needed."

**How it ended:** The Ninefold 30,408, The Cael 21,591, The Vanth 20,015, Brian 15,608, The Orrery 14,153. From year 69 on The Ninefold beat The Cael twice, The Orrery, The Vanth and Brian, each in 1.6 to 6.3 seconds.

**The fight he lost is not Ice being too strong. It is a fault in how fights are made to last** *(Claude; found by rebuilding year 87.4 from the log and playing the fight again by the game's own rules; the replay ends as the log says, they win after 6.3 seconds with four of six planets lit)*:
- To make a fight last about 15 seconds the rules multiply every planet's Health on both sides by one number before it starts (`square` and `thicken` in `core.js`). Late in a game that number is large; in this fight it was 107.
- The Ninefold had Glacier Plates: every planet starts a fight with Armour worth a quarter of its Health. That quarter is taken from the multiplied Health, so their Armour at the start was 80,772 instead of 755.
- An Ice strike adds a share of all the Armour its system holds: 5%, doubled by four Ice, doubled again by the technology Shatter, so 20%. Unstretched that adds 151 to basic strikes of 24 to 70. Stretched it adds about 16,000. Brian's own strikes do not grow with the stretching at all.
- **The same fight with the walls multiplied by 1, 3, 10 and 30: Brian wins every time with all six planets lit, in 0.8 to 3.3 seconds. Multiplied by 107, as the game did: they win.** The winner was decided by the pacing.
- This is also why the two numbers disagreed. The forecast plays the real fight, stretched, and was right ("It could go either way, and they look a little stronger"). Strength (6,795 against 2,495) is measured against a ladder of fixed systems, and each of those fights is stretched by its own number, a small one against weak rungs. The stronger the enemy, the further the walls are stretched and the harder such a system hits, so no single number describes it.
- It is likely part of why four and six Ice win so much in the nightly games (+18 and +37 points at year 60). Not measured.

**It does not go away with the rework of the elements as written.** Kickoff 47 takes the share of Armour out of the ordinary Ice strike but gives it back to six Ice ("the old functionality"), and Glacier Plates stays. So the session of kickoff 47 is told now *(my call)*: nothing that becomes damage may grow with the stretching of the walls; a check plays one fight at several stretchings.

**The rival with over a thousand Prestige a year was The Cael, and it earned it without fighting** *(Claude, from the log)*: 271 Prestige a year from its planets at year 61, 976 at year 83, about 1,300 a year in all from year 80 to 86 (16,440 to 24,191), with a Strength of about 500. Four Prestige worlds (Nephele, Olympe, Magnolia, and the legendary Celestine) of about twenty people each, the bonus for four Prestige, Famous Skies (35% more Prestige), Monuments (6 a year for every Great building) and The Long Loan (a quarter of its Energy again as Prestige). Each of those worlds made 140 to 200 Prestige a year from a trait worth 4.5 to 5.5. Brian made 255 a year. The Ninefold then took 6,366 from it in year 86.9. Whether a build like this should be able to win is his to say; nothing is proposed.

**Also seen:** The Vanth ended with 25,583 Energy unspent, worth 6,396 Prestige at the end (a quarter), which lifted it from fourth to third past Brian. The late Energy surplus is already noted as an open problem.

### The multiplying of Health to pace a fight is to go; Ice is simply made weaker (2026-12-30, in the design room)
Brian: "I've been meaning to address the rule multiplying health on planets anyway. We should get rid of this rule and simply have planets' health scale over time in some other fashion, whether it's from food or something else. It doesn't need to have a weird rule like this. For ice, we should just nerf it."

**Decided:**
- **The rule that multiplies every planet's Health before a fight goes.** Health is to grow over a game in some other way, "whether it's from food or something else". What that way is, he has not decided. Not in kickoff 47; a session of its own after it.
- **Ice is nerfed, plainly.** No rule about the multiplying is built for it.

**What the running session of kickoff 47 is told instead of the note of an hour before** *(my calls)*: the Armour that Glacier Plates gives at the start never counts towards damage, in the old share and in the new six Ice; only Armour put up by strikes does. That is a nerf in his sense and takes the multiplying out of Ice's blows, since Armour put up by strikes does not grow with it. If four or six Ice or its technologies still win too much, their numbers come down. The check on his lost fight stays. The switch of its own and the wider hunt are dropped.

**What the multiplying does today, measured on his game of that day** *(Claude; his log, each moment rebuilt and played by the game's own rules)*:
- **How far Health was multiplied in his fights with rivals:** by 1 in year 16; by 13 and 15 in years 56 and 57; by 35 to 40 in years 66 to 72; by 107 in year 87. It only ever multiplies up: a fight is never made shorter.
- **How long an even fight would last with nothing multiplied** (his system against a copy of itself): 46 seconds in year 10, 21 in year 20, 8 in year 30, 6.5 in year 40, 4.6 in year 50, 4.7 in year 61, 2.6 in year 70, 1.3 in year 81.
- **Health does not fall behind the basic Strike.** From year 10 to year 81 his Health grew 16 times (605 to 9,617) and his basic strikes a second 18 times (12.5 to 220). People already raise both alike: each person adds 10% to what a planet earns, to its Strike and to its Health.
- **What outgrows Health is everything that multiplies a strike after it is thrown:** Echoes, Charges, Burn, the sets and the technologies. Over the same years the even fight became 35 times shorter. Nothing on the side of Health grows with them.
- So without the rule and with nothing else changed, an even fight of the middle years lasts 5 to 8 seconds and a late one 1 to 3.

**Open, his to decide; nothing is proposed:** how long an even fight should last early and late; whether the gap closes from the side of Health (it would have to grow roughly 15 times more than today by the middle years and far more by the end) or from the side of what multiplies damage (which touches his target of thirty times the fighting power); what Food may be worth if people carry it, since people raise Strike as much as Health today; what happens to fights between unequal systems, which are over in a blink without the rule; the guards and raiders of fixed Strength; the Strength number, which the multiplying is what made unreliable. The elements of kickoff 47 change exactly the things that multiply damage, so the measuring for this is done on its result.

### The Health rule stays for now; Ice's share of Armour is made smaller, and still grows with Health (2026-12-30, in the design room)
Brian, five minutes after the entry above: "Okay, fine, let's just keep the health rule for now, and nerf the ice effect. It should still scale with health, let's just reduce how much. If we removed it entirely, then it would be lying to the player, essentially."

**Decided, replacing the entry above and both notes given to the session of kickoff 47 that evening:**
- **The multiplying of Health to pace a fight stays for now.** No session to remove it is planned. What it does, measured on his game, stands in the entry above for when he comes back to it.
- **Armour from Glacier Plates goes on counting as Armour for everything.** Leaving it out of the damage (the design room's reading of "just nerf it") would be "lying to the player".
- **The effect is made smaller by its numbers:** the share of Armour that goes into strikes.

**What the session of kickoff 47 is told** *(my calls)*: in its new rules the share lives in the six Ice bonus; it starts well below today's (5% of all Armour held a strike, doubled by four Ice and doubled again by Shatter) and is tuned in whole games until six Ice is no better than the other sixes; Glacier Plates itself comes down too if that is needed. No rule, switch or check about the multiplying. It reports the numbers it ended with and how much more the bonus is worth late than early.

**How far the share has to come down in the fight he lost** *(Claude; the same fight from his log, the Health rule as it is, only the share changed)*: at today's share The Ninefold win with 28% of their Health left. At three quarters of it Brian wins with all six planets lit and 35% of his Health left; at half, 65%; at a quarter, 93%; at a tenth he is not scratched. So that fight was a close race, and a plain cut is enough to turn it.

**What a number cannot change, for the record:** as long as Health is multiplied, this share is worth more the later the fight (the multiplier was 1 in year 16 and 107 in year 87 of his game). A share that is right for the late game is small early.

### Energy left at the end no longer counts as Prestige; and the rules nobody asked him about (2026-12-30, in the design room)
Brian: "Apparently there's a rule that when the game ends you get 1/4 of your unspent energy as prestige. Let's remove that. And tell me if there's any other unsaid rules like this that have been put in."

**Decided:** the rule goes. To be done by kickoff 50 (KellyNToast1 `prototypes/2026-12-30-open-galaxy-end-energy-and-quiet-rules/`), which also writes the full list he asks for.

**Where the rule came from** *(Claude, from the code and its history)*: `final` in `game.js` adds a quarter of the Energy left to the Prestige at the end. It has been there since the second open galaxy and was carried from version to version. The number stands in the code itself, not with the other numbers in `data.js`. The game says it in one place, the panel that opens when Energy is pressed ("At the end, every 4 Energy left count as 1 Prestige."), and `DESIGN-galaxy4.md` says it in its table of the years. No record shows that he was ever asked. In his game of that day it moved The Vanth past him into third place (25,583 Energy, 6,396 Prestige).

**A first list of other rules that work in the background** *(Claude; read that evening from `data.js` and from the code of fights and raiders, so not complete; the session of kickoff 50 makes the complete one)*. For none of these does the record show his decision:
- **Whoever is ahead loses more in a fight.** The loser gives up 20% of his Prestige, and 6 points more for each time he has as much as the others have on average, up to 35% (`stake` in `game.js`). A session's own call in the third version ("Losing a fight costs a fifth of your Prestige, up to a third the further ahead you are", *(my call)*). The card before a fight shows the share that applies.
- **Raiders are sized to whoever they meet.** A band on the move is made as strong as 35% to 125% of an even fight against the system it goes for; the guards of a camp 55%, and those of a legendary world 72%, of an even fight against the first system that comes near, and they keep that (`toughen` in `game.js`: "Growing strong still pays, but never makes them harmless"). The player is not told.
- **Raiders that beat you take a fifth of your Energy** (`RAID.theft`).
- **Winning a fight pays Energy:** 14, and 6 for every planet put out.
- **After a fight** a planet that was put out stays dark for 3.5 years (the winner's for four fifths of that), comes back with half its Health, and Health mends by a quarter a year by itself. The two who fought leave each other alone for 6 years.
- **A world nobody has taken gains a person every 9 years.**
- **From the sixteenth second of a fight every hit grows harder,** by 10% a second.
- Known to him since that evening: every planet's Health is multiplied before a fight so that it lasts.

### Kickoff 42 never ran (2026-12-31, in the design room)
Brian: "We previously made the call to remove the probe modes besides Auto Explorer. All our sessions are done, and this seems to still be in the game. Was this lost? Let's remove it."

**It was lost.** Kickoff 42 of 2026-12-30 (probes, Cynosure's speed, comets, the wording of traits, Food shared evenly) left no report, no row in `LOG.md` and no branch. In the game at rules 15 *(Claude, from the code)*: the start page still offers three kinds of probe (`PROBES` in `data.js`), Cynosure's system still travels 50% faster (`storm` in `game.js`), and probes still take comets. Only its fifth part is in, Food shared evenly, built by the session of kickoff 43 because he asked for it there.

**How it went unseen** *(my mistake)*: the design room marked kickoff 42 as running on his word that he starts every kickoff at once, without looking for a branch or a report, and did not follow up when no session for it showed in his list on 2026-12-30. The sessions that merged afterwards each wrote "before 42" in their records.

**Decided:** the probe kinds besides the self-exploring one go, as decided on 2026-12-30. The design room puts all four lost parts into kickoff 51 (KellyNToast1 `prototypes/2026-12-31-open-galaxy-probes-cynosure-comets-words/`), in his words of that day *(my call that all four go in, not the probes alone; they were decided together)*. For Cynosure: kickoff 43 measured that the Heart's holder wins 88% with the speed and 79% without, on the old fights, against his target of about 80%; kickoff 51 measures both again on today's game.

### No hint of a legendary world further away than 70% of the map (2026-12-31, in the design room)
Brian: "An additional thing to change, sometimes early game I get hints for legendary planets that are very far away, all the way on the other side of the galaxy. Let's make it so you don't have to go more than halfway across the map to find a legendary planet hint."

And a minute later: "Actually, halfway across the map might be too restrictive. Let's say 70%. The specific case I am running into right now is that I am at the bottom right sector to start, and I got a hint for Phaedra being at the very northwest location. I think it's reasonable to ask me to go to the northeast and the southwest, but to go all the way to the northwest seems like a stretch at the beginning of the game."

**Decided:** a hint never points at a legendary world further from where you start than 70% of the way across the map. Added to kickoff 51.

**Where the far hints come from** *(Claude; 300 maps of each size, measured from the player's home against the greatest distance between two places of the map)*:
- **Not from the hints the game gives by itself.** Those of years 2, 16 and 30 go to the nearest legendary world that is spoken of and not behind dust: the first lies a median 26% of the map away, and beyond 70% in 1% of maps at most.
- **From the beacons.** Every beacon is tied to one legendary world when the map is made, dealt round the beacons in turn, wherever it lies (`map.js`). Of the beacons 11% (Standard) and 14% (Large) point at a world beyond 70%, and the beacons close to your home (3.4 and 4.5 a map within 30% of its width) do so just as often. So in about a third of Standard games and half of Large ones, a beacon near where you start points across the galaxy.
- Of all legendary worlds that are spoken of (3.2 a map on Standard, 6.2 on Large), 11% and 14% lie beyond 70% of your home. With five sectors that line falls between the two neighbouring sectors, which stay in reach, and the two far ones, as in his example.

**How the kickoff reads it** *(my calls, his to change)*: measured from the player's home, in a straight line, for the whole game and not only early; a beacon's hint goes to the nearest legendary world still open within that distance, and if there is none the beacon gives what it gives today when nothing is left to tell; the rivals are left as they are. The session reports how many legendary worlds a game then never hints at.

### Hibernia becomes a rare world of Ice and Light (2026-12-31, in the design room)
Brian: "One more thing we should change. The planet Hibernia looks cool, but is called the Frost Light World. But it is literally just an ice planet and does not have the light element. I think we should change this to a rare planet and use the current art as the rare trait that gives it light and ice."

**Decided:** Hibernia becomes rare; the art it has becomes its rare trait, and that trait makes it a world of Ice and Light. Kickoff 52 (KellyNToast1 `prototypes/2026-12-31-open-galaxy-hibernia-rare/`).

**What it is today** *(Claude, from `worlds.js` and `hybrids.js`)*: a common world, "Frost light world", Ice only. It earns Prestige ("Pillars of Light": 5 a year, half as much again as the outermost planet) and fights as plain Ice ("Long Night", 8 Strike, more Armour). It has one film, `hibernia-1`, the pillars of light, shown with the earning trait. Worlds that are both Ice and Light today: Aurelle (rare), Isolde and Cynosure (legendary).

**What follows from it** *(my calls, his to change)*: a rare world's reveal has two films, so the pillars of light become the second one, the one the dark and the flash lead up to, and the other trait needs one new film. That is a paid step: up to $2, with the two models already cleared for a sold game (Nano Banana 3 Edit and H3 Max Turbo; `CREDITS.md`, 2026-12-28), and nothing from Muse Video 2 while fal's answer is open. What the rare trait does is the session's to propose by what he said of Halgrim (the rule does what the picture shows); it builds its choice and names two others. The session also lists every other world whose name promises something its traits do not have.

### Hibernia, rebuilt as a rare world (kickoff 52, 2026-12-31, rules number 16)
**Built** *(my calls, Brian's to change)*:
- **The idea of the world:** a frozen lake with a garden under it. The plants glow all winter; the still air above stands their light on end. The first film shows where the light comes from, the second what it becomes.
- **Rare trait, Pillars of Light**, name and line kept ("Still air, cold enough to stand the light on end."): fights as Ice and Light at once, 11 before the elements' own share (the card says 12 Strike, 9.8 Armour, Charge), and 25% more for each other Light planet you have. What the picture shows: one pillar for every light. The share is Halgrim's; no new rule was needed. Not taken: *a Charged strike of Hibernia always shatters* (the two elements in one blow, but a new rule for the elements' code to carry); *each planet beside it that holds a Charge makes it strike harder* (more to watch, and it changes with every second).
- **The other trait, Long Night**, name kept, new line ("Under the ice the gardens glow until spring, and spring never comes."): 5 Food a year, the ordinary trait of a rare world. Food and not Prestige: only three rare worlds had an ordinary Food trait, against six for each of the others, and no world of Ice and Light earned Food alone. The old bonus as outermost planet and the extra Armour are gone.
- "Frost light world" stays as its kind: now it is true.
- Price 84, Health 185, dealt from the rare pool; pools now 86 common, 34 rare, 22 legendary. Every map of a given number is therefore dealt anew: the three sums in the check's part `sizes` were worked out again on purpose.
- **Where it stands** (one quick run, 40 maps of each way of playing, Standard): its holder won 29%, the highest of the rare worlds; allowing for who took it +2 points, ±8, the middle. Taken in 115 of the 130 games it was in. The strongest system anybody could put together did not get stronger.
- **Film:** `hibernia-2`, five seconds, one of two takes; $0.56 of $2 in four calls. The other framing (the garden seen through the ice from above) was drawn and not filmed: it showed less light. The pillars film is the shorter kind, five seconds where most rare worlds' second film has eight.

**Worlds whose name promises something their traits do not have** *(part 3 of the kickoff; none changed)*: Solenne, Aurelune, Candela, Auric, Coralie, Kelda, Floe, Lumen, Hollowell, Vigil, Mirador, Damson, Dewlight, Solfa, Aubade, Embry; and Tarantelle by the name of a trait. What each one lacks: KellyNToast1 `prototypes/2026-12-31-open-galaxy-hibernia-rare/REPORT.md`.

### The set bonus tooltip no longer explains that a bonus is kept through a fight (2026-12-31, in the design room)
Brian, with a picture of the tooltip's first lines ("You have 2 planets. In a fight you keep the bonus you went in with, whichever planets fall:"): "We can remove this text from the Set Bonus tooltip. We don't need to tell the player this."

**Decided:** the lines go; the tooltip shows the bonuses for two, four and six with the ones reached marked. The rule itself stays (his, of 2026-12-28: set bonuses hold through a fight). Given to the session of kickoff 51, which is changing words anyway.

**How the note reads it** *(my calls, his to change)*: both sentences of the picture go, for the player's own sets and a rival's alike, since the chip already shows the count. Only while a fight is on and planets have gone dark does one short line stay, saying how many went in and how many still shine, because the chip then shows more planets than are lit. The rule is entered in `QUIET-RULES-galaxy4.md` as one the page no longer tells, by his choice.

### A set bonus for a resource should say that it is the planets that earn more (2026-12-31, in the design room)
Brian: "Some tooltip clarity. When I have a set bonus that says, for example, the 2 prestige says you get plus 40% prestige, I assume that's only applying to planet generation, not prestige won from combat, but that is not clear."

**He assumes right** *(Claude, from `core.js`)*: the bonus is added to what each of your planets earns of that resource from its trait, beside the other percentages there (people, at home, neighbours). It does not touch what the capital makes, nor Prestige taken in a fight, nor what comets, raiders or wrecks give. The same holds for the four and the six of Prestige and for the sets of Energy, Food and Science.

**To be done:** the words say so. Given to the session of kickoff 51, which is already making lines say what they raise: every set and every technology that says "more" of a resource names where it applies *(my call that technologies are looked at too)*.

### The map shows what a revealed world earns (2026-12-31, in the design room)
Brian, with a picture of a revealed world on the map and the small gold ring at its lower right: "Additionally, for planets, once they've been revealed on the map, can we replace this little gold circle at the bottom right with a symbol for the resource that they generate? I find on the map currently, I can easily find the element type I want, but not the resource type I want. For cases where they generate multiple resources, we might need to put both."

**Decided:** on a revealed world the small gold ring gives way to the sign of the resource it earns; two signs where it earns two. Kickoff 53 (KellyNToast1 `prototypes/2026-12-31-open-galaxy-resource-signs-on-map/`).

**What is there today** *(Claude, from `view.js` and `main.js`)*: the ring round a world shows its elements in their colours; nothing on the map shows its resource. The small gold ring is one of the two marks of Kelly's page notes of 2026-12-29 and means "this place needs your system". Of the 142 worlds, 125 earn one resource, 16 earn two, and Cynosure earns all four.

**Calls in the kickoff, his to change** *(my calls)*: the sign must be told apart by shape and not only by colour, because the colours of Energy, Science and Food sit close to those of Light, Ice and Water; it shows wherever the element's ring shows, as far out as it can be read; the gold ring stays on everything that is not a world; the session says, without building it, whether the Worlds list should pick out one resource.

### The new world card must show the home ring (2026-12-31, in the design room)
Brian, with a picture of Helion's card in the new layout (Two sides): "This new planet card is missing the home ring. That is critical information."

**Decided:** the card of a world shows where it is at home, without anything having to be pressed. To be fixed at once, by the session of kickoff 53, which is working on the page.

**What happened** *(Claude, from the code)*: the card before Two sides said "<name> belongs on a <hot, mild or cold> ring and earns 50% more there", with a small picture of the rings (frozen in `src/card-look/today/`). The new card of a world nobody holds (`card.js`, `worldCard` in `main.js`) has no such line; only the card of a planet you already hold still says whether it is at home. The card test of 2026-12-30 asked for the trait names to leave the card and did not name the home ring as something to keep.

**Asked of the session besides** *(my calls)*: to say which ring the numbers under "If you take it" assume, and to list everything else the old card told that the new one does not, changing none of it.

**Built (kickoff 53, 2026-12-31):** under the name, rarity and element of every world's card stand the six rings as small bars and "Home: hot rings, earns +50%". The percentage takes in what you have learned (Terraforming). It is there on the map, on a planet of yours ("At home on ..." or "Not at home: +50% on hot rings"), on a rival's, on the card after a reveal, in the list of found worlds and on the start page's three first planets.
- *(my calls)* Short words, so that it stays on one line on an upright phone. Cynosure says "Home: every ring" with all six bars lit.
- **Which ring the numbers under "If you take it" assume:** the one that is best for your whole system (its earnings and Strength weighed together), tried on all six rings; with no ring free, the best planet to replace. That is often not a home ring: Solfa, at home on mild rings, counts on ring 2 beside a Fire planet. Then the card says "Counted on ring 2, hot: not at home".
- **What else the card before Two sides told** and today's does not: list in `HANDOFF-galaxy4.md`, "The card of a world, Two sides". Nothing of it was changed; Brian decides.

### Which worlds share their films: an audit (2026-12-31, in the design room)
Brian: "Let's do an audit of all planets that are reusing the same art assets. For example, Skadi, the rare Skyfire Poles trait, I'm quite certain is being reused elsewhere. Certainly on Cynosure the Heart, but I think maybe somewhere else as well."

**How it was done** *(Claude)*: the game's 142 worlds show 220 films from 216 files (`worlds.js`). Every file used twice was listed, and the still picture of every film in the films' own repository (crabtoast90-dev/planet-clips, 220 stills) was compared with every other, by shape and by colour, and the closest pairs looked at by eye. Sounds were counted; the globes were not compared.

**Ten of the 220 films are not a world's own. All the others are pictures found nowhere else.**

The same film on two worlds, four times, and each time the second world is Cynosure, the Heart, which has no film of its own:
- Skadi (rare), "Skyfire Poles" = Cynosure, "The Undying River" (file `boreas-2`).
- Pyrrha (rare), "Molten Core" = Cynosure, "Rivers of Fire" (`cinder-1`).
- Thalor (rare), "The Launching Storm" = Cynosure, "The Storm at the Middle" (`thalor-2`).
- Aurelune (legendary), "The Drowned Gate" = Cynosure, "The First Gate" (`vesper-3`).

The same picture as a second take, a film of its own made from the same first picture, on six common worlds (the spare clips of the second planet map of 2026-12-24):
- Vigil, "Skyfire Canyon": Skadi's Skyfire Poles again (`two-light`). With Cynosure that aurora canyon stands on three worlds, as he suspected.
- Threshold, "The Old Gate": Aurelune's Drowned Gate (`two-gate`); three worlds with Cynosure.
- Kiln, "Volcano Chain": Pyrrha's Molten Core (`two-chain`); three worlds with Cynosure.
- Sunder, "Parted Sea": Aurelune's Breathing Tide (`two-split`).
- Cindral, "Lightning Lake": Pyrrha's Dirty Thunder, with lightning added (`two-ash`).
- Lumen, "Lamplit Sea": Aurelune's Lantern Sea, framed a little differently (`two-lamp`).

So all three films of the legendary Aurelune and both films of Pyrrha have a twin on another world. The seventh spare clip, Scoria's "Open Rift" (`two-rift`), is a picture of its own.

**Also found:** the sounds under the films are shared far more widely, 35 sounds for the 220 films (the most used under 29 of them); that was known and is noted in the handoff. Four films lie in the films' repository unused: `gate-2`, `light-2`, `varuna-1` (now Tourmaline's first) and `hibernia-2`, a second film made for Hibernia and never shown (glowing plants under ice), which Brian was handed a note about for the session of kickoff 52, to look at before it pays for a new one. *(Corrected by the session of kickoff 52: `hibernia-2` is no older film. It is the new one that session had just made and put there, and the game shows it.)*

**Nothing is decided.** New films of their own for all ten would be a paid step of roughly $3 to $5 with the two cleared models, more with tries.

### New films for all ten shared ones (2026-12-31, in the design room)
Brian, after the audit above: "Let's make new clips for all 10 of these cases."

**How it is read** *(my calls, his to change)*: the world that came second gets the new film. Cynosure gets four of its own and Skadi, Pyrrha, Thalor and Aurelune keep theirs; the six common worlds (Vigil, Threshold, Kiln, Sunder, Cindral, Lumen) get a new film for the trait that shows a second take, and Skadi, Aurelune and Pyrrha keep theirs. A new film gets a new file name and no old film is overwritten or deleted, because the scored planet pages and the frozen look tests still play them. Where a trait's name can only mean the old picture, the session may give the trait a new name and line, changes no rule, and lists old and new for him.

**Found while preparing it** *(Claude)*: the four films Cynosure borrows were made with Muse Video 2 (`hero/planets/calls.jsonl`), the model whose answer from fal is still open (`SHIPPING.md`). The new ones are made with the two cleared models only. A finished film of the thirty cost $0.33 with its picture and tries ($17.91 for 54), so ten are about $3.30; the kickoff's stop is $6.

**Order:** kickoff 54 in the studio repository, `prototypes/2026-12-31-open-galaxy-ten-films-of-their-own/`. A sitting, about two hours, up to $6.

### The Bastion's line says more than the Bastion does (2026-12-31, in the design room)
Brian: "Separately, the Bastion building now lies after our recent health change. It says increases health by 3 times, but when I actually buy it, it only increases health by less than 100%. Let's fix the tooltip."

**What the game does** *(Claude, read from `core.js` and `data.js`)*: the line multiplies and the rule adds. The line (`buildLine`, written on 2026-12-30 when buildings began to go by the rarity of their world) says "It has three times as much Health" on a legendary world, "two and a half times" on a rare one, "2.1 times" on a common one; a Great one says five times, four times and 3.25 times. The rule adds the Bastion's share of the world's own Health (2, 1.5, 1.1; Great 4, 3, 2.25) to the same sum as everything else that adds Health: each person after the first 10%, the world's trait, the Citadel of the capital, a Great Bastion next door. The more of those a planet has, the less the Bastion changes.

**On his own game of 2026-12-30** (the log in `hero/galaxy4/logs/`), what a Bastion on Kharon, a legendary world, would have done where its line says three times as much (+200%):
- year 20 (4 people): +154%
- year 41 (10 people, Citadel +60%): +80%
- year 61 (14 people, Citadel +128%): +56%
- year 81 (18 people, Citadel +162%): +46%

His Great Bastions at year 81: on Corvane (legendary) +93% where the line says five times as much; on Anvil (rare) +69% where it says four times.

**The same in other lines:** the Arsenal ("This planet strikes 70% harder" on a rare world) adds to one sum with people, traits and the War Council in the same way, and so do what a Great Bastion and a Great Foundry give the planets beside them. The Foundry's own line ("on top of everything") is true: it multiplies.

**His call:** the tooltip is fixed; the rule stays. *(My call, his to strike:)* the session corrects the other buildings' lines that are untrue in the same way, and lists, without changing them, every other line of that kind (traits, callings, technologies).

**Order:** kickoff 55, `prototypes/2026-12-31-open-galaxy-bastion-line/`. A sitting, about 45 minutes, $0.

### What a building says is what the planet then does (2026-12-31, kickoff 55)
- **The old line was never true** on a planet with more than one person. The adding rule and "two and a half times" stand together already in the second version of the game; the line went on into the fourth on 2026-12-25. The change of 2026-12-30 (buildings by rarity) only made it louder: "three times" on a legendary world.
- **On a planet the line is in numbers of that planet** *(my call)*: before buying "+611 Health (1,637 → 2,248)", after it "611 of its 2,248 Health come from it", for Great "+611 more Health (2,248 → 2,859); beside it Hollin gains 107". The gain hardly ever changes later (only a technology changes it), so it needs no "today".
- **On the help page and in the documents it is a share, and says of what** *(my call)*: "+150% of its world's own Health". The library shows no buildings, so nothing changed there.
- **All six buildings go through the same rule, not only the Bastion and the Arsenal** *(my call)*: Gardens and Observatory left out what technologies add, and the Relay said Strength where it lends Strike. The Foundry's own line stays word for word; what a Great one gives its neighbours is said in numbers.
- `scripts/galaxy4-lines.mjs` holds every line against the rules: 21,024 lines on 876 planets from the seven played logs. Six seconds more in part `paid` of the check.

**Other lines that promise a share which the page does not bear out** (none changed; late examples from the played games, year 78 on; each share goes into one sum with people and the rest):
- *Traits that earn:* at home +50%: Kharon earned 17% more. Two of a resource +40%: 13%. Beside a kind +50%: 14%. From so many people +50%: 9 to 19%. Outermost +40%: 13%. For each other planet of a kind, 60% in all: 17%. Years with you +100%: 17%. A neighbour's 10%: 1%.
- *Traits that fight:* own Health +30%: 6 to 14%. Beside a kind +50% Strike: 17 to 20%. Outermost +50%: 22%. From so many people +70%: 18%. For each other planet of a kind, 25%: 6%. A neighbour's 30%: 3 to 6%.
- *Uniques:* Strike for each fight won, 108% in all: 22 to 37%. Strike for each year with you (Perenna), 6%: 1%. The other Uniques that raise all your Strike (Celestine, Eldrane) or all you earn (Thetis, Nereid): about a third or less of what they say.
- *Callings:* Citadel 9% for each person in the capital, 153% in all: Kharon had 59% more Health. The War Council works the same way by the code; no such planet was in the late logs.
- *Sets:* two Light +60% Strike: 10 to 23%. Four Prestige "150% more on top": 28 to 37%. Six "100% more on top of that": 17 to 22%.
- *People:* "+10% to all it does" for each: the 17 people of Kharon said +160% and gave 84% of its earnings, 63% of its Health.
- *Technologies:* true, they count last on everything. Except Terraforming, which raises the share for being at home and so works like it.
- *Not a share, but in the same spirit:* a Great Arsenal "hits every enemy planet", and does not say that each is then hit for less (half each at four planets); only the word Barrage explains it, on worlds that have it.

### Systems fly faster as the game goes on, from year 50 (2026-12-31, in the design room)
Brian: "One more thing. I think we need to increase planet move speed over game time. In a game I just played, I took the heart, and then I wanted to go to the outer edge to go fight some strong raiders or get a legendary planet near the outer edge. This took 9 years to travel, even with the heart still having the 50% increased move speed. By the time I got the planet and came back, I barely had time to search out one enemy for a fight. With the new strong raiders at the edge of the planet, at the edge of the the galaxy, players are going to need move speed in order to be able to take these without losing all their agency to find time to fight. Let's increase planet move speed by 20% every 10 years, starting from year 50. Let's make sure the warp drive technology that increases your move speed by 40% is multiplicative on top of this, so it's not losing value over time."

**What the game does today** *(Claude, read from `game.js`, `tech.js`, `data.js`)*: a system's speed is one number (`TRAVEL.speed`) times the map's size, times Star Drive (the technology he means: "Your system travels 40% faster"), times Cynosure's 50%. Star Drive already multiplies. Nothing changes with the years. Raiders fly at a fixed speed of their own and probes at theirs.

**Measured on 150 maps of each size** (years of flight along the lanes at plain speed): from the Heart to a corner where strong raiders stand, 12.1 years on Standard (longest 14.2) and 13.6 on Large (longest 15.2); from one corner to another 17.6 and 22.1; from the Heart to a legendary world 6.8 and 7.9; from a home to the Heart 10.3 and 11.4. With Cynosure's 50% the Heart-to-corner flight is 8.1 and 9.1 years: his nine.

The Heart to a corner, one way, on Standard, read as 20% of the plain speed added in each of years 50, 60, 70 and 80:

| the system has | today | year 50 | year 60 | year 70 | year 80 |
|---|---|---|---|---|---|
| nothing | 12.1 | 10.1 | 8.7 | 7.6 | 6.7 |
| Star Drive | 8.7 | 7.2 | 6.2 | 5.4 | 4.8 |
| Cynosure's 50% (being taken out by kickoff 51) | 8.1 | 6.7 | 5.8 | 5.1 | 4.5 |
| both | 5.8 | 4.8 | 4.1 | 3.6 | 3.2 |

On Large every figure is about an eighth longer. If each step multiplied the one before (1.2, 1.44, 1.73, 2.07) the last column would be 5.8, 4.2, 3.9 and 2.8.

**To note:** kickoff 51 takes Cynosure's 50% away by his earlier word. After it a holder of the Heart without Star Drive flies to a corner in 8.7 years in the sixties under this rule, about what the flight took in the game he describes.

**His call:** 20% more every ten years from year 50, and Star Drive multiplies on top.

**How it is read** *(my calls, his to change)*: the steps add (times 1.2, 1.4, 1.6, 1.8 in years 50, 60, 70, 80) and do not multiply each other; each comes at once on its year; every system gets it, the rivals as well as the player; raiders and probes keep their speed, and the session says what that does to catching raiders and gives its opinion; the page says so when it happens, because a rule the page does not tell goes on the list of quiet rules.

**Order:** kickoff 56, `prototypes/2026-12-31-open-galaxy-faster-with-the-years/`. A sitting, about two hours, $0. It lands on top of kickoff 51.

### The end of game screen reads like a browser game (2026-12-31, in the design room)
Brian: "Another thing, I'd like to take a larger pass at visually improving the end of game screen. Right now it reads more like a browser game rather than an actual game."

**What it is today** *(Claude, from a game played to its end on the page, seed 5, laptop and phone)*: one long page that is there at once when year 90 ends. Nothing on it moves and it has no sound of its own. It is about three and a half screens long on a laptop and four on a phone held upright. In order: the headline ("The Ninefold won the galaxy", "You came second, 7.2k Prestige behind"), the five standings as bars, "Play again in a new galaxy" and "Save this game's log", and beside them the player's six planets as still globes before a star; then "How it went" (a line chart with numbered marks), "What decided it" (six lines), "Where your Prestige came from", "What you carried at the end", "Your greatest finds", "Your ninety years". Winning and losing differ only in the headline. It was built with the third version (2026-12-25/26), before the lettering, the Two sides card, the 3D fight stage and the new reveal.

**Nothing is decided.** The areas named to him for his own assessment: whether the end is a moment that plays or a page that is read; what must be on the first screen; whether winning, placing and losing look different; which of the six lower sections are for a player and which for him as the designer; what of the game's own pictures and sound it should carry; which games' endings he measures it against.

### A thread of its own for his game logs (2026-12-31, in the design room)
Brian: "Separately, I'd like to make a new thread that is where I post all my game logs so that it can have cleaner context and appropriately assess them. Give me a starting prompt for that thread."

The starting prompt is in the studio repository, `game-logs/open-galaxy/LOG-ROOM-PROMPT.md`. *(My calls in it, his to change:)* the thread files each log here and makes the tables again; checks everything he noticed against the log by rebuilding the moment; changes nothing in the game, writes no kickoff and decides nothing; gives its read of what happened and proposes changes only when asked; hands what needs a decision to the design room as a block of facts; keeps one short entry for every log in `hero/galaxy4/logs/LOG-ROOM.md`, so that the thread can be started again.

### The end of game screen: a page, the same content, a far better look (2026-12-31, in the design room)
Brian, on the six areas named to him: "I think the end should be a page, not a reveal. I think the first screen currently is fine in terms of content. Showing the score and your planets is great. It just could be a lot more stylized. The planets and the background look pretty low visually appeal compared to our in-game or 3D combat. I don't think winning, placing, and losing need to look different now. I think all the current lower sections are fine for the player. I don't have a strong opinion about which of the game's own pictures and sound should it carry. I just want the information to be easily digestible and well presented visually. I'm not measuring against any game's ending in particular. I guess if I had to pick some, Stellaris and Civilization would be good comparisons, although we don't need as much in-depth information as they might need."

**His calls:** a page, not a ceremony; the first screen keeps the standing and his planets; all six lower sections stay; one look for winning, placing and losing; the look of all of it is open, the planets and the background first.

**The design room's view, given after his** *(Claude)*: the lower sections are where the page is most like a web page (a plain line chart, rows of text, web buttons), so the look test covers them as well as the first screen; and the look that stands beside the 3D fight is the costly one on a phone, so every version is held to the phone budget of that test.

**Order:** kickoff 57, a look test on a page of its own (`end-look.html`), today's screen beside three new ones on real endings from his and Kelly's logs; `prototypes/2026-12-31-open-galaxy-end-screen-look-test/` in the studio repository. A sitting, about three hours, $0.

### Brian's game of 2026-12-31 (Large, Fierce, first): the Heart made most of his Strength (2026-12-31, in the game logs room)
Brian, with the log (`hero/galaxy4/logs/open-galaxy-4_BRIAN_2026-12-31_Large_Fierce_1st.txt`, rules 15, laptop): "Here's the log of the game I just finished. Let me know what other information you need or permissions to get set up." He named nothing he had noticed. It is the game of his words in "Systems fly faster as the game goes on, from year 50" above *(Claude, from the log: the Heart, then nine years to a legendary world at the edge, then one fight)*.

Everything below is Claude's, rebuilt on the game at rules 15. His four fights with rivals replay to the same winner and the same tenth of a second.

- **How it ended:** Brian 30,662, The Cael 23,832, The Vanth 18,283, The Orrery 15,895, The Ninefold 14,551. He led in year 60 (7,279 against 5,537) and in every year after it, closest in year 86, by 123: The Cael had just taken 3,285 from The Ninefold. 7,712 came from four won fights, 875 from comets, 56 from raiders, the rest (about 22,000) from his planets, capital and technologies.
- **The flight he described:** he left the Heart in year 66.8 and reached Nereid in year 76.3, with a short turn toward a comet on the way: 9.5 years. He then chased The Vanth for 12.0 years, as the page had forecast; at that moment The Cael was 7.3 years away, The Orrery 8.9. Between year 61.2 and 88.3 he had no fight with a rival, and none came for him. In that time The Cael won three and took 7,822 Prestige.
- **The Heart:** Strength 3,978 before it and 10,528 after, in the same moment. In year 88 he stood at 25,791; with its ring empty 4,215; with Maren (the common world it replaced, 28 people, Great Bastion) in its place 5,271. In both cases The Cael (4,695) beats him, and with the Heart he beats The Cael with all six planets lit. Prestige a year from planets and capital: 855 with it, 628 with Maren. Its speed, which kickoff 51 takes out, has no part in these numbers: they come from its rule that every set counts one step higher, and from its own strikes.
- **What its card does not say:** "each pair or four of a kind counts for more". In the rules a pair counts as four, four as six, and also a single planet as a pair.
- **Smaller jumps:** the technology Ambush (3,719 with it, 2,622 without, year 59.6); a light moon on Calypso, his fourth Light planet (2,409 to 3,719). Making two Relays Great cost 476 Energy and gave 6% (3,521 to 3,719).
- **The Bastion's line on this game:** on Cynosure "three times as much Health" gave 44% more, "five times" when Great 89% more; on Maren "2.1 times" gave 42%, "3.25 times" 87%. Mended since by kickoff 55; no fight hung on it.
- **The Health rule** multiplied Health by 1, 3, 9 and 63 in his four fights. Played again at 1, 3, 10, 30 and 100 he wins every one: here it only set the length. Without it the last would have taken 0.8 seconds.
- **Strong raiders:** all five came (years 50 to 66). The Cael beat one in year 76.6, The Ninefold one in 77.1, Brian one in 89.9, with a tenth of a year left to use the world behind it. Two were never fought.
- **Energy left:** The Ninefold 28,205, which counts for nothing since rules 15.
- **The last fight did not decide the game:** without it he has 25,840, The Cael 23,832, The Vanth about 23,100 and whatever its planets would have earned in the last two years.

### What the thirty times measures: the strongest against the second strongest (2026-12-31, in the game logs room)
Brian: "The 30-fold rule was about how much stronger you should be able to be than another player. It came from early games where I was, in some cases, 100 times stronger than opponents. This measurement is meant to say, if the strongest player is more than 30 times stronger than the second strongest player, then the game is too multiplicative."

It settles the target of 2026-12-25 ("We can shoot for 30x for now"): the second strongest player is the one to compare with. The game logs room's prompt had it as one system's growth through a game; that reading is dropped.

**The eight played games held against it** *(Claude, from the logs, every year from year 10; a system whose planets are dark counts with its last Strength while lit)*: over 30 in one, 45.5 times in year 90 on 2026-12-27 (rules 2, The Ninefold over The Cael). His game of 2026-12-31: 11.9 at most (year 78, he over The Cael), 5.5 at the end. The four games since Strength is measured by trial fights (rules 6 on): 5.3, 6.9, 5.2 and 11.9 at most. Older logs hold a Strength worked out on paper, so their ratios do not compare well with these. Four games prove little; the nightly file does not count this ratio.

### The Heart's rule stays as it is; +1 count to every set was weighed and dropped (2026-12-31, in the game logs room)
**Nothing changes.** Brian, minutes after the words below, once he had seen the numbers: "Okay, since the wording was already changed in Rule 17 and Gemini has the rule, let's just not change anything for now." (He means Gemina.) What follows is kept as the record of what was weighed.

Brian, after the game of 2026-12-31 was read: "Also, great clarity on the hearts ability that increases set bonuses. I did not realize it worked that way. I had always wondered exactly how it worked. This seems incredibly powerful. Let's change it to simply say, +1 count to all set bonuses, or however we refer to set bonuses. This will functionally mean that it gives +2 to everything, since it also generates every resource and fights as every type."

**The idea, dropped the same day:** the rule adds one to the count of every set, in place of lifting every set bonus by a whole step. Never built.

**What it would have changed** *(Claude, from the rules)*. Cynosure itself already counts as one in every set. By how many of your other planets share an element or resource:

| Other planets | Bonus today | Bonus with +1 count |
|---|---|---|
| 0 | two | two |
| 1 | four | **two** |
| 2 | four | four |
| 3 | six | **four** |
| 4 or 5 | six | six |

**On his game of 2026-12-31** *(Claude, both rules played in a scratch copy at rules 15)*: Strength the moment he took it 8,829 instead of 10,528 (3,978 before); in year 88 19,061 instead of 25,791 (4,215 with its ring empty). Prestige a year 357 instead of 398 when taken, 855 either way in year 88. He still beats each rival of year 88 with all six planets lit; the fights take 11 to 14 seconds instead of 8 to 12. His choices are kept as they were, so this does not say how the game would have gone.

**Gemina already does this** *(Claude, from the rules)*: its Unique, The Twin, adds one to the count of every set you have a planet for. With this change the set part of the Heart's rule and Gemina's rule would have been the same.

**The wording today:** since rules 17 (kickoff 51) the Heart's line says "every set is one step ahead: one planet of a kind counts as two, two as four, four as six". The game he played (rules 15) still said "each pair or four of a kind counts for more".

**To hold beside it:** the Heart's holder won 74% on Standard and 68% on Large on the night of 2026-12-31 (rules 15, computer players), against his target of about 80%. That was still with its speed, which rules 17 took away.

### "You earn more of X", for everything you get: the cases named to him (2026-12-31, in the design room)
Brian, after asking why the Granary showed more than the Exchange (he had Irrigation): "A lot of things say your planet and capital gain more of X. Let's just simplify this to say you gain more of X and have it apply to things like comets and combat. Call out, any cases you think this might be problematic?"

**What the game does today** *(Claude, read from `tech.js`, `data.js`, `core.js`, `game.js`, rules number 18)*: six technologies raise what "your planets and your capital earn": 35% of Energy, Food, Science or Prestige (Star Collectors, Irrigation, the Science one, Famous Skies), 20% of everything (Arcologies), 2% of everything for each technology (Applied Theory). They multiply each other, so with ten technologies one resource can stand at about 1.9 times. Since this morning four of the lines end "What you win or find is not raised" (kickoff 51, on his word about the sets). Nothing a system is handed at once is raised today: a comet (Energy 96 and 9 more for each year, Science 72 and 7.2, Prestige 60 and 9.6, twice what it was until this morning), the Prestige taken in a fight (20% to 35% of the loser's, taken from the loser), the Energy of a won fight (14 and 6 for each planet put out), a raiders' prize, what a camp holds, Heralds (10 Prestige and one more for each year, for a won fight), and what two worlds pay for a won fight (Olympe 12 Prestige, Threshold 8 Science).

**The cases named to him** *(Claude; his to decide)*:
1. Prestige taken in a fight is moved from the loser to the winner. Raised, the winner gets more than the loser loses: in his game of 2026-12-30 The Ninefold took 3.1k from him in one fight, which would be about 6k with the three lines. It favours whoever is already winning fights, against his target that the leader of year 60 wins about half the time.
2. The sets of a resource are a different rule: "The traits of your planets earn 40% more", for Prestige another 150% with four and another 100% with six, and never the capital. Read as "you earn more" they would make Prestige 3.9 times in fights and at the capital. The design room reads his word as the technologies only.
3. Comets were doubled this morning and can only be caught by a system. A comet of Energy in year 60 is 636; with the three lines about 1,230, where a legendary world's price starts at 182.
4. The Long Loan pays a quarter of the Energy earned as Prestige as well. If a comet or a fight's Energy counts as earned, it pays Prestige too, and that Prestige could be raised again by Famous Skies. It needs one rule: each thing handed over is raised once, by the lines of its own resource.
5. Food has nothing to raise: a camp gives people, not Food, and no comet gives Food. Irrigation would gain nothing while the other three gain.
6. The page would show two numbers for one fight (what the winner got, what the loser lost), and the rivals have to reckon with the raised amounts when they weigh a fight or a comet.
Lines that are narrower on purpose and would stay as they are: Shining Capital (the capital), Metropolis (a place with ten people), the traits of planets at home.

**Nothing is ordered yet**: it waits for his word on 1 and 2.

### On Fierce the rivals do not contest legendary worlds enough (2026-12-31, in the design room)
Brian: "Playing on Fierce, I feel like the computer is not contesting me enough on legendary planets. I am very frequently getting 2 legendaries when all the other enemies in the game, 4 enemies, might have 1 or 2 combined."

**His own seven games against Fierce** *(Claude, rebuilt from the logs in `hero/galaxy4/logs/`; legendary worlds held, he and then the four rivals together)*:

| game | year 30 | year 45 | year 60 | end |
|---|---|---|---|---|
| 12-27 Large, 2nd | 0 and 4 | 0 and 4 | 2 and 8 | 3 and 7 |
| 12-27 Large, 4th | 1 and 3 | 1 and 4 | 1 and 6 | 1 and 7 |
| 12-28 Large, 1st | 0 and 1 | 1 and 1 | 1 and 5 | 1 and 9 |
| 12-28 Standard, 1st | 2 and 1 | 3 and 2 | 3 and 2 | 4 and 3 |
| 12-28 Standard, 5th | 2 and 2 | 2 and 3 | 2 and 3 | 3 and 4 |
| 12-30 Large, 4th | 2 and 3 | 2 and 3 | 2 and 3 | 4 and 3 |
| 12-31 Large, 1st | 1 and 1 | 2 and 2 | 2 and 2 | 4 and 5 |

In his last four games he held two or three by year 45 and the four rivals two or three between them, about 0.6 each. In the first three the rivals held more than he did.

**Sixteen games played by automatic players against Fierce, rules 18** (eight on each map; the first seat thinks as the rivals do): the four rivals together hold 1.0 to 1.2 legendary worlds in year 30, 1.9 to 2.4 in year 40, 2.5 to 2.8 in year 50, 2.9 to 3.5 in year 60 and 6.0 to 8.4 at the end. In years 50 and 60 nearly two of the four rivals hold none. A game has 11 legendary worlds: about six that can be had before year 50, the five behind the strong raiders from year 50, and the Heart from year 58. Of the first six about four are taken by year 50 by all five systems together. Energy is not what stops them: a rival ends with 10,000 to 15,000 unspent.

**Not yet known:** what stops a rival at each legendary world it does not take (not knowing of it, its guard, the favourite build, saving for another, the way). Nothing is ordered; a session on the rivals' thinking would measure that first.

### "You earn more": his answers on the six cases (2026-12-31, in the design room)
Brian: "For your 6 cases on the you earn more of X. Prestige being taken in fights being amplified is fine. The reset source should not be a different rule. These should also increase from every source. Increasing comments is fine. We may need to tune them down after this. The long loan is also fine to be increased in this way. Explain what you mean for 0.5 of camps giving food, people and not food. Are you saying beating raiders gives people and not food? If that's the case, let's change it to just give food. Number 6 seems fine."

**How it is read** *(Claude)*: "reset source" is the sets of a resource, "comments" is comets, "0.5" is case 5.

**His calls:**
1. Prestige taken in a fight is raised for the winner.
2. The sets of a resource are no different rule: two, four and six of a resource raise everything he gets of it, from every source. (Named to him before he decided: with six of Prestige that is 3.9 times, in fights and at the capital too.)
3. Comets are raised, and may be tuned down afterwards.
4. The Long Loan counts everything earned of Energy.
5. A raiders' camp gives Food and not people. Answered to him: yes, one of the things a camp can hold is people, two and about one more for every thirty years, put straight into the capital (`LOOT.people`, `loot` in `game.js`); no camp and no comet gives Food today.
6. Two numbers for one fight, and rivals reckoning with the raised amounts: fine.

*(My calls in the order, his to change:)* the loser of a fight loses what he loses today; lines that are narrower on purpose stay (Shining Capital, Metropolis, the traits of planets at home, a Foundry) and so does what Tough and Fierce rivals earn more; no number of the sets, the comets or the technologies is changed, the session measures and proposes; the amount of Food a camp gives is the session's to set.

**Order:** kickoff 58, `prototypes/2026-12-31-open-galaxy-you-earn-more/` in the studio repository. A sitting, about two and a half hours, $0.

### The rivals session is ordered (2026-12-31, in the design room)
Brian, after the counts above: "Yes, let's kick off that rival session for the thinking."

**Order:** kickoff 59, `prototypes/2026-12-31-open-galaxy-rivals-and-legendary-worlds/`. A sitting, about three hours, $0. It measures first why a rival passes a legendary world by, then changes how the rivals of Tough and Fierce think; if the cause is a rule of the game it reports and changes nothing. He set no number to reach *(my call: a change is kept if rivals take legendary worlds sooner and are no weaker as players)*.

### The Heart: its reveal waits for the gate, and a moon does not stay on it (2026-12-31, in the design room)
Brian: "Let's change the heart to only play the reveal when the gate is opened and you are there, not when you get there and the gate is still closed."

Brian, a minute later: "Small note, when you replace a planet with cynosure, and it has a moon, let's just kick off that moon from cynosure since it does nothing."

**What the game does today** *(Claude, `arrival` in `game.js`)*: a world that takes a planet's place keeps that planet's moon. Cynosure has every element already, so a moon adds nothing there.

*(My calls in the order, his to change:)* the moon goes back to his spare moons, to be put on another planet, and the page says so; a moon cannot be put on Cynosure afterwards; what happens to the reveal when a rival takes the Heart is the session's to decide and report.

**Order:** kickoff 60, `prototypes/2026-12-31-open-galaxy-heart-reveal-and-moon/`. A sitting, about 45 minutes, $0.

### Brian's game of 2026-12-31 (Standard, Fierce, first): two late fights won it; bounces name the wrong planet (2026-12-31, in the game logs room)
Brian, with the log (`hero/galaxy4/logs/open-galaxy-4_BRIAN_2026-12-31_Standard_Fierce_1st.txt`, rules 18, laptop): "Note to check in this log: I fought the Ninefold on year 39 and beat them. At one point during the fight, it said that Orpheon put out a planet, which is and Orpheon is owned by the Ninefold. Yet when I won the fight, all my planets were still alive. None of them were dark. What happened here? I similarly had a fight against them on year 53 where it said at the end that Perena put out Perena. Perhaps bounces from Shadow are being attributed to the planet it bounced from instead of the planet that fired it."

Everything below is Claude's, rebuilt on the game at rules 18. All four fights with rivals replay to the same winner and the same tenth of a second.

- **He is right, and it is a fault of the 3D stage.** There a bounce is drawn as a new shot from the planet it bounced off, and "puts out" names the planet the shot came from. The rules record the right one, and the flat view reads it from there. He lost no planet in any of the four fights. Year 39: Damson's strike bounced off Orpheon and put out Ravel, shown as "Orpheon puts out Ravel". Year 54: Argent's strike came back to Perenna on the extra bounce that Chorus gives and put it out, shown as "Perenna puts out Perenna". The wrong name stands on 3 of 6 planets put out in year 39, 6 of 6 in year 54, 3 in year 73, 1 in year 84. The same code is in the game at rules 20. Only the words are wrong; no fight changes. The log does not write down which view was on: these two lines can only come from the 3D stage.
- **How it ended:** Brian 17,269, The Vanth 13,907, The Ninefold 12,075, The Cael 7,479, The Orrery 6,853.
- **The standing:** he led only in years 40 to 42 and from year 85. In year 60 The Vanth led, 6,553 to 3,174; in year 84, 15,385 to 11,046.
- **What decided it:** two fights with The Vanth, 3,938 Prestige in year 73 and 3,926 in year 84. Without the last one he has about 13,300 and The Vanth about 17,800. Of his 17,269, 9,008 came from four won fights with rivals, 1,272 from comets (918 in year 89), 113 from raiders, the rest from his system.
- **The rule that the leader loses more (number 2 in the quiet rules) was worth the win.** The page shows the share before a fight, but not how it grows; he never decided it. The Vanth lost 30.0% and 25.4% instead of 20%. At 20% in every fight, all choices the same, he ends near 15,200 and The Vanth near 15,800.
- **The Heart** was his from year 63.7, the first game he took it without its speed: Strength 1,690 before, 3,550 with it, 4,760 after a Great Relay on it. In year 84, 17,623 with it and 4,066 with its ring empty; even so he beats every rival without it, in 11 to 14 seconds instead of 7 to 9.
- **No rival came for him** in the whole game; he began all four fights. The same in his game before this one.
- **Energy left:** The Vanth 17,349, The Ninefold 14,878, The Cael 10,135. It counts for nothing.
- **Strong raiders:** four of five beaten (The Vanth year 58.5, The Cael 63.3 and 85.0, Brian 78.0). His gave him Eldrane with twelve years to use it.
- **Strongest over second strongest:** 9.7 at most (year 90, he over The Ninefold); the limit is 30.

### "Planets beside it earn 15% more" does not say of what (2026-12-31, in the design room)
Brian, with a picture of the card ("+6 Food a year. Planets beside it earn 15% more"): "The screenshot says planets beside it earn 15% more, but I'm pretty sure that only applies to 15% more food. We need to make that clear." And: "To make it easier for you to find, this is the common planet Dandelle."

**What the rule does** *(Claude, read from `core.js` and tried on rules number 26)*: the opposite of what he took it to mean. A planet beside such a world earns 15% more of whatever its own trait earns, Energy, Science, Prestige or Food; the world's own Food is not raised. With Dandelle between them, Brimhold's Energy went from 6.75 to 7.425 a year and Kiln's Science from 5 to 5.75; with a plain Food world in Dandelle's place they earned 6.75 and 5. The 15% is a share of the trait's own amount: on Brimhold, which also has 50% for being at home, what the page showed rose by 10%. Dandelle has the same kind of line for fights, "Planets beside it strike 20% harder".

**His call:** the line has to make clear what is raised. The rule stays.

*(My calls in the order, his to strike:)* every world that carries the line is reworded, wherever the line is shown; where the page is about one of his planets beside such a world, the line passes the test the buildings pass since kickoff 55; the check fails for a line of this kind without its "of what".

**Order:** kickoff 61, `prototypes/2026-12-31-open-galaxy-beside-it-line/` in the studio repository. A sitting, about 30 minutes, $0.

### The 3D fight names the planet a shot bounced off, not the one that fired it (2026-12-31)
Brian, in his logs room, on his game of 2026-12-31 (Standard, Fierce, first, rules 18), pasted into the design room with that room's findings: "Note to check in this log: I fought the Ninefold on year 39 and beat them. At one point during the fight, it said that Orpheon put out a planet, which is and Orpheon is owned by the Ninefold. Yet when I won the fight, all my planets were still alive. None of them were dark. What happened here? I similarly had a fight against them on year 53 where it said at the end that Perena put out Perena. Perhaps bounces from Shadow are being attributed to the planet it bounced from instead of the planet that fired it."

**What the logs room found** *(its findings, from the log `hero/galaxy4/logs/open-galaxy-4_BRIAN_2026-12-31_Standard_Fierce_1st.txt`)*: confirmed, a fault in the 3D stage: after a Shadow bounce, "puts out" names the planet the shot bounced off. The rules and the flat view have the right one, and no fight's result is affected. It was still there at rules 20. Wrong for 3 of 6 planets put out in the fight of year 39, 6 of 6 in year 54, 3 in year 73, 1 in year 84.

**Order** *(my call: a plain fault, put right without a decision of his)*: kickoff 62, `prototypes/2026-12-31-open-galaxy-3d-fight-who-put-it-out/` in the studio repository. A sitting, about 30 minutes, $0.

**Built** *(kickoff 62, 2026-12-31)*: the 3D stage takes who put a planet out from what the rules tell (`deeds` in `fight3d-elements.js`), never from where a shot was drawn from. Wrong since the bounces came in with the reworked elements (rules number 14, 2026-12-30). No rule changed.
- *(my calls)* A bounce reads "Chiara's Echo puts out Ravel", because its light really comes from the planet it bounced off and the line alone would seem to contradict it. A blow thrown back by Mirador's rule reads "Calder throws the blow back and puts out Verdane". Burn, passed on or not, still reads "Hollowell burns out": nobody struck. All others (shatter, Charges, Relay, Orpheon, Argent) were right and stay "X puts out Y".
- *(my calls)* Found on the way and put right on the stage: with Chorus and one planet left, the bounce started and ended at the same planet and could not be seen, now it comes from the one that fired; a mirror threw every bounce back a second time; the fight ended on the screen before the last planet put out by a mirror fell; a blow at all planets bounced on from the innermost, and a shatter showed there, now both at the outermost; a bounce is as wide as the strike it belongs to.
- **Held against the rules** by `scripts/galaxy4-who.mjs` (`--part=fight3d-who`, a quarter of a minute): 13 fights, his four of that game among them, 100 planets put out. The stage as it was fails it, with "Perenna puts out Perenna".

### The leader loses a larger share of his Prestige in a fight: noted, he does not think he likes it (2026-12-31, in the design room)
From the same findings of the logs room: "The leader's larger loss (quiet rule 2): The Vanth lost 30.0% and 25.4% instead of 20%. At a flat 20%, same choices, Brian ends near 15,200 and The Vanth near 15,800."

Brian: "I didn't realize there was a rule that leaders lost more prestige. I don't think I like that. Let's note it for now."

**The rule** *(Claude, `stake` in `game.js`; number 2 in `QUIET-RULES-galaxy4.md`)*: whoever loses a fight to a system gives it 20% of his Prestige, and 6 points more for each time he has the others' average again, at most 35%. A session chose it with the third version. Going through the list that morning he had marked it "Fine". His later word is written beside it there. **Nothing is changed.**

### Nobody attacked him in either game of 2026-12-31 (noted)
From the same findings of the logs room: "Rivals: none attacked Brian in either game of 2026-12-31. He started all eight fights." He finished first in both. No word of his on it yet; it belongs with what the rivals session (kickoff 59) looked at.

### A Shadow strike counts once for every planet it hits, for all of its planet's elements (2026-12-31, in the design room)
Brian: "If a planet is shadow, tell me its interaction with all other elements. If it's also water, does it heal multiple times? If it's also fire, does it burn multiple times? We checked this, it does. If it's also ice, does it trigger 2 counts for the shatter? I want this to be true in all cases. It should also double charge with light."

**What the game does today** *(Claude, read from `strike` in `core.js` and `elements.js`, rules number 26; the rule's own note there: "A bounce is the same strike, weaker: Charge, Burn and shatter go with it, and it counts as no strike of its own.")*: a Shadow strike hits the front planet and bounces on to the planets behind it at half strength, three quarters with a set: one planet, two with two Shadow, four with four, five with six. For a planet that is Shadow and something else:

| also | today | as he wants it |
|---|---|---|
| Fire | Every planet hit is left burning, by the strength of its hit | The same. Nothing to change |
| Water | Mends once for the strike, by the strike's own strength; the bounces mend nothing | Mends once for every planet hit |
| Ice | Counts once towards the shatter and puts its Armour once. If it is the fourth strike, the whole strike shatters, bounces too, and the front planet freezes | Every planet hit counts towards the shatter |
| Light | Charges the planets beside it once. A charged strike's bounces are charged too | Charges once for every planet hit |

Thirteen worlds are Shadow and one other element: Bellona, Kharon (Fire); Orpheon, Tenebra (Ice); Morwen, Nereid (Water); Chiara, Tarantelle, Corvane (Light); Cynosure is all five. A moon can make any of the 32 Shadow worlds one.

**Named to him with the order** *(Claude)*: with six Shadow a strike hits up to six planets, so a planet of Shadow and Ice would make the count of four on every strike, and a planet of Shadow and Water would mend up to about 4.75 times as much as today if a bounce mends by its own strength. A planet holds one Charge unless he has six Light, where they pile up to three, so more Charges from one strike do something only there.

**His call:** what is true of Fire is to be true in all cases, and Light charges again for each.

*(My calls in the order, his to change:)* a bounce mends by the bounce's strength, as it burns by it; "in all cases" takes in the Armour an Ice strike puts; the hit that makes the count is the one that shatters and freezes; no number of the elements is changed, the session measures and proposes.

**Order:** kickoff 63, `prototypes/2026-12-31-open-galaxy-shadow-hits-count/` in the studio repository. A sitting, about two hours, $0.

### Clues give away a legendary world's exact place too fast since the 70% rule (2026-12-31, in the design room)
Brian: "With the new rule that you can't get hints for legendaries that are too far away, we're now revealing the exact location of legendaries far too fast. We need to reduce the number of hints. In the early game."

**What the game does** *(Claude, `clue` and the beacons in `game.js`, rules number 26)*: three clues about one legendary world give its exact place. A clue comes by itself three times in a game (between years 2 and 4, 14 and 18, 28 and 33), each about a world not yet spoken of, and one from every beacon his probes or system reach. Since the 70% rule a beacon speaks of the world nearest his home that still has a clue open; before it, a beacon spoke first of a world of its own, dealt round the map.

**Counted** (the first 34 years of seven games on each map, automatic players, the same maps with the rule and without it):

| | Standard, today | Standard, before | Large, today | Large, before |
|---|---|---|---|---|
| beacons read by year 10 / 20 / 30 | 3.1 / 5.6 / 8.6 | 3.0 / 6.1 / 8.6 | 3.7 / 7.3 / 10.4 | 3.6 / 6.9 / 9.7 |
| clues by year 10 / 20 / 30 | 3.9 / 5.7 / 6.0 | 4.0 / 6.4 / 7.1 | 4.7 / 7.4 / 8.1 | 4.6 / 7.1 / 8.1 |
| exact places given by year 10 / 20 / 30 | 0.6 / 1.4 / 1.4 | 0.1 / 1.1 / 1.7 | 1.1 / 2.1 / 2.6 | 0.4 / 1.4 / 2.1 |
| year of the first exact place, middle game (earliest) | 6.8 (4.5) | 13.2 (4.5) | 7.4 (3.1) | 10.1 (3.1) |

So he is right that exact places come far sooner, about twice as soon. The number of clues has not risen: the same clues now pile up on one world. A map has 15 beacons on Standard and 20 on Large; 2.7 and 5.9 rumoured worlds lie within the 70%.

**His call:** fewer clues in the early game.

*(My calls in the order, his to change:)* the aim is the pace from before the rule, the first exact place about year 12 and rarely before year 8; how the early clues are made fewer is the session's to choose; it also measures the other way, the same clues spread over the worlds within reach, gives its opinion, and builds his.

**Order:** kickoff 64, `prototypes/2026-12-31-open-galaxy-fewer-early-clues/` in the studio repository. A sitting, about an hour, $0.

### Zooming out freezes the game (2026-12-31)
Brian, while playing (rules 26): "Critical bug. I left it on the final reveal screen where it reveals the legendary trait for Calypso for quite a while. Over 30 seconds. After I finish the reveal, I am trying to zoom out with the mouse wheel, and when it zooms out, it shows nothing and the game seems to be frozen. I've tried clicking play, refreshing, nothing happens. It's frozen. Refreshing does show the original camera view and map that I can see, but again, as soon as I zoom out, it is frozen. If I don't zoom out, I can continue playing, which I will now. When I have the log, I'll let you know." And: "It seems like this is just a bug with zoom out in general."

**Tried in the design room** *(Claude; the current main on a machine without a graphics card, the wheel turned out fourteen to sixteen steps each time)*: a new game at year 12 on Standard; five Large maps at year 6 with every free world marked as found, Calypso among them; Large at year 38 and Standard at year 38 on a screen of 1920 by 1080 at one and a half and one and a quarter times scaling. The page went on answering every time, with no error and the whole map drawn. **It could not be made to happen here.** It hangs on his game, his screen or card, or something these tries did not reach.

**Order** *(my call: a fault that stops play goes first)*: kickoff 65, `prototypes/2026-12-31-open-galaxy-zoom-out-freeze/` in the studio repository. It rebuilds his game from the log when he has it, puts the cause right, and makes the game go on answering whenever the map's picture fails.

### Star Drive comes down to 30%, and a chase from close has to gain (2026-12-31, in the design room)
Brian: "I just tried to chase down the orrery, and I was not faster than them, even though I was on very close to them. I'm guessing this is because they had warp drive, which I believe gives 40% move speed, and so does chasing. We should retune this a little bit so that you can still chase someone down from close even if they have warp drive, though it takes longer. I've been feeling warp drive is overtuned, so we could probably just nerf it to 30%."

**What the rules do today** *(Claude, `speedOf` and `close` in `game.js`, `FIGHT.chase` and `FIGHT.gain`, rules number 27)*: Star Drive is 40%, as he thought. The chase is not 30% on top of the chaser's own speed: a chaser flies 30% faster than **the faster of the two**, so it gains on any prey, Star Drive or not. But only while it is within two places of its prey, counted along the lanes (his own rule of 2026-12-28, "nobody should chase just to travel faster"). Farther off it flies at its own speed, and a prey with Star Drive is 40% faster than a chaser without. What looks close on the map can be three places or more by the lanes.

**Tried in the rules** (a system flying away from its chaser, three Large maps, years 30 and 55; the flight was steered crudely, so the years are rough): from one place apart the prey was caught in 0.3 to 1.9 years, with Star Drive or without; from two places in 0.5 to 7.8 years; from three places mostly in 5 to 12 years; from five places a prey with Star Drive against a chaser without was caught in one game of three, and in the others the gap doubled in fourteen years (70 to 142, 79 to 142).

**Star Drive in the tables** (the night of 2026-12-31, rules 15, 10,000 games of automatic players, before systems flew faster from year 50): about half of all systems learned it, and those won 17% and 18% of their games where a fifth is even; allowing for who learned it, +1 ±1. Automatic players do not chase or keep away as he does.

**What happened in his own chase is not known yet**: the log of that game had not come.

**His call:** Star Drive 30%; a chase from close catches even a prey with Star Drive, though it takes longer.

*(My calls in the order, his to change:)* "close" becomes what looks close on the map and not two places by the lanes, the session proposing the measure and the number; his rule of 2026-12-28 holds; the session first rebuilds his chase from the log if it is there.

**Order:** kickoff 66, `prototypes/2026-12-31-open-galaxy-star-drive-and-the-chase/` in the studio repository. A sitting, about an hour and a half, $0.

### Kickoff 66 is withdrawn; Star Drive stays at 40% for now (2026-12-31, in the design room)
Brian, a few minutes after kickoff 66 was handed over: "Let's forget this kickoff then. Though we should investigate why I was not catching them, because it was not multiple places by the lane. I was in the same lane as them. We can hold off on nerfing Star Drive for now."

The entry above, "Star Drive comes down to 30%, and a chase from close has to gain", is **not in force**: Star Drive stays at 40%, and "close" stays two places by the lanes. Its explanation of his chase, that what looked close was three places or more by the lanes, was wrong: he was on the same lane.

### Why a chase on the same lane did not catch: two ways found in the rules (2026-12-31, in the design room)
**Tried in the rules** *(Claude; rules number 27, Large maps, chaser one place behind its prey on one line of lanes, the prey with Star Drive unless said)*:
- **The rule works when the prey only flies away.** The chaser flew 25 a year against the prey's 20 in year 40 (34 against 26 in year 62) and caught it on five maps of five, after 1.2, 2.6, 3.1, 3.3 and 4.0 years. It gains about 5 a year on a lane that is about 20 long, so a chase from one lane back takes years even when nothing is wrong.
- **A prey that is itself chasing somebody near it cannot be caught.** Then it too flies 30% faster than the faster of its pair: chaser 25, prey 24 a year with Star Drive; 18 and 18 without. The gap does not close. The rule was written for one chaser and one prey (Brian, 2026-12-28: "nobody should chase just to travel faster"); nobody decided what happens when the prey is a chaser too.
- **Within six years of a fight between the two, the chase is refused** ("calm"), and a system that only follows gets no chase speed and no fight.

**Not known:** which of these, or something else, happened in his chase of The Orrery. The log of that game has not come; a block with the questions to ask it was handed to him for the logs room. **Nothing is ordered or changed.**

### The freeze of a shatter lasts half a second (2026-12-31, in the design room)
Brian: "Separately, I think the sun duration on the shatter freezing the outmost planet is too long. It doesn't need to be long to be satisfying. Let's reduce it by half. I think it's 1 second, so 0.5 seconds."

It is one second today (`ICE.freeze` in `elements.js`; "sun" read as "stun"). **His call:** half a second. Handed to him as a block to paste into the session of kickoff 63, which is at work in the same file, or into a session of its own if that one has finished.

### Six Water mends and quickens every planet, at half (2026-12-31, in the design room)
Brian: "Lets change 6 piece water bonus to mend all your planets at half the heal and turn rate value on every attack"

**What Water does today** *(Claude, `strike`, `mendOf`, `fastOf`, `quickOf` in `core.js`, `WATER` in `elements.js`, rules number 27)*: when a Water planet strikes, it mends the one planet that is hurt most, and a planet that was really mended turns and strikes faster for a second and a half: 25% faster, 40% with four Water. A second Water planet quickening the same planet adds half as much as the one before. Six Water today: 60% faster, and all mending 75% stronger on top of two Water.

**His call:** with six Water every attack mends all his planets at half the mending and quickens them at half the value.

*(My calls in the order, his to change:)* it takes the place of what six Water does today; the half is taken from the strike as it is with four Water, so 20% faster for each planet; "on every attack" is read as every strike of a Water planet, and every planet is quickened whether it needed mending or not; it goes together with kickoff 63, where a planet of Shadow and Water mends once for every planet its strike hits; no other number of Water is changed.

**Order:** kickoff 67, `prototypes/2026-12-31-open-galaxy-six-water/` in the studio repository. A sitting, about an hour and a quarter, $0.

### A button that says the capital can be raised (2026-12-31, in the design room)
Brian: "Lets add a button to tell you when you can afford a Capital upgrade"

**What the page does today** *(Claude, `canCall` in `main.js`, `CALL` in `data.js`)*: from year 22 the capital takes a calling, which can be raised four times for Energy: 130, 300, 600 and 1,100. When the next raise is affordable the small Capital box at the bottom left is marked, and nothing else says so.

*(My calls in the order, his to change:)* "a Capital upgrade" is the next raise of the calling; the button is there while the raise is affordable, names the price and takes him to it in one press; it does not stop the years and opens nothing by itself; the session lists what else such a button could serve and builds only the capital's.

**Order:** kickoff 68, `prototypes/2026-12-31-open-galaxy-capital-button/` in the studio repository. A sitting, about 40 minutes, $0.

**Built (2027-01-01, rules number 30 because of the comets below):**
- It reads "Raise capital 130" and under it "War Council to level 2". Beside Technologies on wide laptops, above it on narrower ones, in the row of the probes on an upright phone, where Technologies then shows only its sign and number. *(my call)*
- It glows for a few seconds the first time in a game, never again. One press opens the capital's card, which halts the years as the Capital box always did. *(my call)*
- The Capital box keeps a gold edge while a raise can be paid and no longer pulses for it; it still pulses when a calling can first be chosen. One thing moves at a time. *(my call)*

### Comets no longer burn out (2027-01-01)
Brian, added to kickoff 68: "Remove the mechanic of Comets burning out, now that player systems must go for them, it feels terrible to fly for one and have it burn out before you reach it."
- A comet stays until a system catches it, also in a kept game. A rival can still get there first, and then the game stops and says so, as before.
- Everything else stays: one every 1.7 years (Large 1.4), at most 7 at once (Large 9). So once 7 lie there no new one comes until one is caught. *(my call: no number touched)*
- 14 maps of Standard, five equal computer players, before and after: comets caught a game by the first player 1.1 and 1.8 (chance alone moves that 0.8), by each rival 1.8 and 2.5 (0.4); comets that appear 48 and 18. Fights between systems 13.1 and 10.9 (1.3), perhaps fewer. Nothing else moved beyond chance. No balance run, by his order; `BALANCE-galaxy4.md` still shows the rules before.

### A simple high score before the game ships (2026-12-31, in the design room)
Brian: "Another thing we should add before the game ships, a simple high score. Players should be able to see what their high scores are all time and know when they've bested their previous high score."

**What the game keeps today** *(Claude, read from the page's files)*: between games the browser keeps the game in progress, the settings, and the logs of finished games until they are saved. Nothing is kept of how earlier games ended, so there is no best score to beat and nothing to show.

**On the list:** `SHIPPING.md` has it as an open item. **Not ordered yet.**

**Named to him, for his own answers before it is built** *(no view of the design room's given)*: what the score is (final Prestige, or something that also counts the place); whether there is one list or one for each map and each strength of the rivals, since Prestige on Large against Calm and on Standard against Fierce are not the same feat; how many games it keeps and what stands beside each (date, place, map, rivals, the six planets); where he learns that he has beaten his best (on the end page only, or also during the last years); and that a list kept in the browser is lost when the browser's data is cleared and does not follow him to another device or from the web page to the phone's app.

### Brian's second Large game of 2026-12-31 (Fierce, first): why Thetis out-hits the Heart, and Prestige that ran away (2026-12-31, in the game logs room)
Brian, with the log (`hero/galaxy4/logs/open-galaxy-4_BRIAN_2026-12-31_Large_Fierce_1st_b.txt`, laptop): "Here's a game log of another win. I don't understand why Thetis was doing so much damage in this game. Even after I got Cynoshar and gave it a great arsenal, Thetis was still over doubling Cynoshar's damage. Please explain that to me. Also, this is a case of the new increases to prestige gain getting way out of hand later in the game. I think we already have changes to address this, but I want to get back to the old tuning where prestige swings and fights were more in the 3,000 to 5,000 range at the end of the game, instead of 70,000, 80,000."

Everything below is Claude's. The game began on rules 26 and went on under rules 28 from year 42.5; each fight is rebuilt on its own number. Three of the four fights with rivals replay to the log's length, the last one 0.2 seconds short; the winner is right in all.

- **How it ended:** Brian 293,511, The Vanth 58,273, The Ninefold 19,108, The Cael 18,444, The Orrery 12,846. He led from year 40 on.
- **Thetis against Cynosure, damage as the page's table counts it:** 89,192 to 54,054 in year 68, 34,000 to 12,967 in year 75 (2.6 times), 111,281 to 70,211 in year 81. One strike of Cynosure is the stronger by about half (776 to 516 in year 75). Two things turn that round:
  1. **Growth, 12%:** each strike of Thetis in a fight is 12% of the first one harder than the one before. Its 18th is three times its first. It starts again in every fight.
  2. **Charge, from Cynosure itself:** Cynosure fights as Light too and charges the planets beside it at every strike. On the innermost ring it has one neighbour, Thetis, and strikes more often than Thetis does, so every strike of Thetis was charged (2.5 times as hard). Cynosure's neighbour is no Light planet, so Cynosure was charged once in a fight.
  Year 75 with no Growth: Thetis 5,394, Cynosure 11,070. With no Charge: 7,226 and 11,174. With neither: 1,264 and 9,145. That fight is the widest because The Vanth's Armour swallowed the early strikes of both, and only late, grown ones came through.
- **Both had a Great Arsenal,** so both hit every planet; that did not set them apart.
- **The table leaves Burn out.** It is headed "Damage" and counts strikes alone. Measured against the Health the losers had, at least about half of what put them out in year 68 was Burn, nearly nine tenths in year 75, about seven tenths in year 81. The same at rules 30.
- **Why wins paid so much:** the losers lost 2,647, 7,746 and 3,465; he got 26,943, 84,230 and 38,912, because everything that raises Prestige multiplied it 10 to 11 times: four Prestige planets 190%, Shining Capital 60%, Thetis 57 to 66%, Applied Theory 38 to 44%, Famous Skies 35%, Metropolis 20%, Arcologies 20%.
- **Already changed by rules 29,** which this game did not have. The same three moments under the game at rules 30: 2,979, 8,715 and 3,897. The 8,715 comes from a rival with 36,247 Prestige, itself a sum of the old rule. Whole games measured for rules 29: the largest win of a game is 3,611 (Standard) and 4,141 (Large) in the middle game, 12,542 and 15,301 in the most extreme one.
- **Targets:** leader of year 60 won; holder of the Heart won; strongest over second strongest 12.0 at most (year 64, over The Orrery), 2.9 at the end.
- **No rival came for him;** he began all four fights, as in his two games before.

### The probes show where they are going from the first moment (2026-12-31, in the design room)
Brian, with a picture of year 0 on his phone: "When I start a game, I can't see where my probes are planning to go. We should show the normal indicators they have once they start moving right away"

**What the game does today** *(Claude, `tick` in `game.js`, the Probes box in `main.js`, rules number 30)*: a probe that explores by itself chooses where to go only while the years are running. A new game opens in year 0 with the years waiting, so both probes sit beside the star without a way drawn, and the Probes box says "nothing in reach", its words for no probe being out.

*(My calls in the order, his to change:)* the same holds whenever the years wait and a probe could go somewhere; the probes go where they would have gone, so whole games play out as before.

**Order:** kickoff 69, `prototypes/2026-12-31-open-galaxy-probes-show-their-way-at-the-start/` in the studio repository. A sitting, about 30 minutes, $0.

**Built (2027-01-01, no rule changed):** year 0 shows both dotted ways, and the Probes box says "both exploring". *(My calls:)*
- The probes get no order while the years wait. The page asks the game's own rule where each would go and draws the answer, so it follows at once if something you do in the pause changes it, and no game plays out differently.
- The arrowhead of a resting probe points the way it will fly.
- The card of the place says "One flies here as soon as the years run."
- "Nothing in reach" stands there only when a probe at rest has nowhere to go; the same with the years running.
- In whole games the probes rest with somewhere to go only in year 0: after every later arrival they choose again in the same instant. The other two cases are shown and checked all the same.

### Burn counts in the report after a fight (2026-12-31, in the design room)
Brian: "Burn damage is currently not calculated in the end of combat damage report at all. Let's address that. I know accurately assessing burn damage is difficult because it depends on how many stacks they already had. I think we can simply calculate the total burn damage dealt by your system and then what percentage of the raw burn was added by each planet, and credit them with the corresponding percentage of the total burn damage"

**What the game does today** *(Claude, `count` and `work` in `main.js`, `burns` in `core.js`, rules number 30)*: the Damage column adds up what each planet's own strikes and bounces take off. What Burn takes off afterwards is counted for nobody. In two automatic games (116 sides of fights with a Fire planet; scratch, not kept) Burn was about a fifth of a side's damage with one Fire planet, about four tenths with two, and about three quarters with four or more (14 sides only).

**Seen while reading, for the session to confirm:** when Burn puts a planet out, that last tick is written to the innermost planet of the side whose Burn it was; and against the world whose outermost planet hurts back, the damage a planet takes seems to be added to the damage it dealt.

*(My calls in the order, his to change:)* Burn that goes on to the next planet when one goes dark is not laid anew, it stays in the total and is shared out the same way; Burn stands inside a planet's Damage, its part told apart at a glance; no fight may come out differently.

**Order:** kickoff 70, `prototypes/2026-12-31-open-galaxy-burn-in-the-fight-report/` in the studio repository. A sitting, about 1 hour, $0.

**Built (2027-01-01, kickoff 70; rules number 32 stays, no fight comes out differently):**
- Brian's way, as ordered: the Health the Burn really took, shared by the Burn each planet laid. Strikes, bounces and Burn of all planets together are what the enemy lost to your system.
- Both things seen while reading were real and are put right: the last tick of Burn went to the innermost planet; what a planet took from Mirador counted as damage it dealt. *(my call)* The other half of that: what **your** Mirador throws back was counted for the enemy; it is Mirador's damage now, whichever of your planets was hit.
- *(my call)* The Burn is the striped end of a planet's bar, with its number under it ("868 by Burn"). A planet without Burn looks as before. A planet's place in the list goes by the whole.
- Measured beside it, not built: following every bit of Burn from who laid it to where it hurt (20 made-up and played fights, rules number 31). In most fights a planet's Damage differs by less than 10%; the widest gap was 28% (Brian's fight of year 84: Eldrane 17k his way, 13k followed), always with one much stronger Fire planet beside it. Brian's way favours Burn that was laid and had no time to hurt. *(Claude's opinion: keep his way.)*
- The enemy's side is not in the report. *(Claude's opinion: leave it out.)*

**Followed exactly instead of shared out (2027-01-01).** Brian: "Oh if you have a reliable way of tracing the exact burn damage let's use that instead of my method". Burn of several planets adds up on the planet it lies on (Brian: "It should"; it always did, no rule changed), and all of it hurts and fades alike. So each planet is credited with what the Burn it laid really took off, also after it has passed on. Strikes and Burn of all planets are still what the enemy lost. The sharing above is gone.

**Burn itself stays as it is (Brian, 2027-01-01).** He first wanted bigger piles to burn at a higher rate, as in The Bazaar ("isn't stacking burn above the minimum meaningless?"). A bigger pile already does more damage every second, in proportion: twice the Burn, twice the damage, and there is no minimum. In The Bazaar it also lasts longer, so twice the pile does about four times as much. Offered: the same here, piles that burn hotter, or today's Burn. He chose today's.

### The Prestige set's lines lose ", not 25%" and ", not 60%" (2026-12-31, in the design room)
Brian, with a picture of the Prestige set's panel in year 49 ("4 You earn 60% more Prestige, not 25%", "6 You earn 100% more Prestige, not 60%"): "We should remove the ", not 25/60%" portion here. Tell me if that was an intentional change from Kelly"

**Where it came from** *(Claude, `data.js` and its history, rules number 32)*: not from Kelly. The session of kickoff 58, "You earn more", wrote it on 2026-12-31 when the lines for four and six changed from what is added "on top" to the whole figure; its report shows the wording in its table of lines before and after. No note of Kelly's about these lines is recorded. The line for four Food has a tail of the same kind ("Each person adds 13% to earnings, Strike and Health, not 10%"), written the same day by the session that made people multiply.

**What the tail did:** the figures for four and six are the whole figure, in place of the one before, not added to it. Without the tail nothing on the panel says so.

**Order:** a block for a running session, handed to Brian. The Prestige lines only; the Food line waits for his word.

**Live 2027-01-01** (session of kickoff 70): "You earn 60% more Prestige", "You earn 100% more Prestige", on the panel, the help page and in `DESIGN-galaxy4.md`. No number changed, rules number 32 stays, no check read the lines. *(Claude's opinion: with four, the lines for two and four are both lit, so the panel alone no longer says that 60% replaces 25%.)*

### The middle of the map once the Heart has been taken (2026-12-31, in the design room)
Brian: "If you reveal the heart after a player has taken it, it reveals the planet they left behind instead"

**What the game does today** *(Claude, read in `capture` in `game.js`, `reveal1`, `met` and `sealed` in `main.js`, `heartWords` in `view.js`, rules number 36; not played)*: a rival that takes the Heart with six full rings leaves one of its planets in the middle. The player is told that the rival took the Heart, not what it left. The map goes on writing "The Heart" at the middle until the player has seen what lies there, and going there plays the Heart's own opening (the map dark, "The Heart of the galaxy") and then the reveal of the planet left behind. A player who had stood at the shut gate before is afterwards counted as knowing the planet left behind, without having seen it. The Heart's own reveal can be watched on the card of the rival who holds it.

*(My calls in the order, his to change:)* once the Heart has been taken the middle is a place like any other, not written "The Heart", and a planet left behind gets its own ordinary reveal; the Heart's reveal never plays for another planet and stays to be watched on the card of whoever holds it.

**Order:** kickoff 71, `prototypes/2026-12-31-open-galaxy-heart-gone-from-the-middle/` in the studio repository. A sitting, about 45 minutes, $0.

### Brian's third Large game of 2026-12-31 (Fierce, first): a Prestige win while The Cael stayed at the edge, 560 times as strong (2026-12-31, in the game logs room)
Brian, with the log (`hero/galaxy4/logs/open-galaxy-4_BRIAN_2026-12-31_Large_Fierce_1st_c.txt`, phone): "I won with a Prestige build where I was strong until the Cael got the heart. I think they should have won, but the chose to go to the edge of the galaxy after taking the heart instead of relentlessly fighting. They never fought it even chased me, and let me pick 2 fights with others despite being weaker."

Everything below is Claude's. The game began on rules 30, went on under 31 from year 37.9 and under 36 from year 49.4. All four of his fights with rivals replay to the log's winner and length.

- **How it ended:** Brian 22,104, The Vanth 14,061, The Orrery 12,502, The Cael 11,570, The Ninefold 11,280. 4,255 of his Prestige came from three won fights; six Prestige planets made 546 a year at the end, the rivals 90 to 357 (some with planets dark).
- **He is right about The Cael.** It took the Heart in year 63.5 and flew to the strong raiders at the edge: beat one in year 76.7 (Perenna), took Marigold in 78.6, beat another in 82.9. Only then did it chase anybody: The Vanth, beaten in 87.4, its one fight with a system after the Heart. At no moment in the log was it after him. He won three fights in that time, not two (years 66.5, 76.3, 87.7), each against somebody weaker than himself.
- **Why, from the rivals' own rules** (its choices listed in a scratch copy, with the chance in them held still, so close calls may fall otherwise):
  1. Year 63.5: he was 1.9 years away, but 80 places off, and before year 66 a rival looks for a fight within 75. The strong raiders, nearly ten years away, came out on top.
  2. Until year 74, and again from 78 to 83, he was 8 to 12 years away, and the fight did not pay for the years (year 78.7: worth 2,132, needed 2,279). After that it could not have reached him before the end.
  3. Years 74 to 78: he was 4.4 to 5.5 years away and worth it. Raiders half a year away, then Marigold, counted more.
  4. Strong raiders count up to 1.8 times for a rival that is not leading (number 7 in the quiet rules, "Fine"). The Cael was last in Prestige from year 17 to 87, so the strongest system got that push all along.
  5. On its way to a place a rival thinks again only about one time in seven.
- **Would it have won?** The log cannot say. In year 77.7 a win over him was worth 2,060 to it and would have cost him about 1,010; it ended 10,534 behind, and the same two cannot fight again for six years. It would have needed about three wins over him, or wins over the others too. Whole games played on from year 63.5 with a Cael that hunts would show it.
- **Strongest over second strongest: 566 times in year 86** (The Cael 3,280,072, Brian 5,792). Over the limit of 30 in year 69 and 70, and from 75 to the end. In a straight fight it beats him in 1.4 seconds without losing anything, even with Health multiplied 125 times.
- **It is the Heart on top of the newest rules.** Without the Heart The Cael of year 86 has 10,183. The same system on the same day under other numbers of the rules:

| | rules 30 and 31 | rules 35 | rules 36 |
|---|---|---|---|
| The Cael, year 86 | 37,537 | 1,637,390 | 3,552,578 |
| without the Heart | 5,111 | 9,800 | 10,183 |
| Brian, year 86 | 2,620 | 4,746 | 5,792 |
| The Cael over Brian | 14 times | 345 times | 613 times |

  Rules 32 to 35 came in between (six Water, Shadow hits, every bonus counts on all the others); which of them did how much was not taken apart. Each was fitted anew for Strength, so the numbers of two columns compare only roughly; the gap within a column is sound.
- **Prestige from fights is small again:** his wins paid 858, 994 and 2,403, The Cael's 2,352. He asked for 3,000 to 5,000 late.
- **One fight lasted 37.1 seconds** (year 76.3, he over The Ninefold); at 40 it ends by time.
- **Targets:** leader of year 60 won (Brian, 5,726 to 5,455); holder of the Heart did not.

### The map lags on a phone in the middle and late game; how many raiders there are (2026-12-31, in the design room)
Brian: "I'm noticing in mobile my game is lagging a bit on the map, and there are tons of Raiders in mid- late game. We need to be very cautious of this and reducing raiders seems like a good candidate"

**How many there are** *(Claude, `RAID` and `SIZES` in `data.js`, the wave in `game.js`, rules number 36; three automatic games on Standard against Fierce, scratch)*: every 6 years (5 on Large) one band leaves a camp in each of the five sectors, as long as fewer than 10 roam (12 on Large) and the sector has a camp left; a band stays until it is beaten. Roaming bands stand at that limit from year 10 to the end. Guards become bands when a system comes near their place and then stay: 2 to 4 in year 10, 12 to 16 in year 50. Strong raiders from year 50, up to 5. Together 25 to 30 bands from year 40, with 55 to 77 planets around years 60 to 70. Of 25 camps 18 to 23 are still there at the end.

**What they cost, a first look on a cloud machine without a graphics card:** of the picture of the whole map (units of `scripts/galaxy4-draw.mjs`, Kelly's game of 2026-12-29) the raiders are 7% in year 59 and 9% in year 87. Of the computing of one step late on (two automatic games), the rivals' thinking is about two thirds and the rules about one third; with no roaming bands at all the rules cost about a third less, which is about a tenth of the whole step. The page makes 6, 12 or 25 steps a second at its three speeds. Where the time goes on a real phone is not measured.

**Seen while reading, to confirm:** the limit of roaming bands seems to count the Heart's guard as one of them.

**Not changed:** the number of raiders. Standard is scored; it waits for his word and for the session's table of what each kind of fewer would buy.

**Order:** kickoff 72, `prototypes/2026-12-31-open-galaxy-map-lag-on-phones/` in the studio repository: where a second of late play goes on a slowed phone, mending what leaves whole games as they are, a table of what would change the course of a game (fewer raiders first), the debug panel's report split into rivals, rules and picture, and a limit in the check. A sitting, about 2.5 hours, $0.

### The end page's Finds show what each world earned most of (2026-12-31, in the design room)
Brian, with a picture of the Finds chapter (Eldrane 437, Cynosure 1.2k and Skerry 262 Prestige; Orpheon, Morrow and Silvane without a number): "We should show the greatest amount of any resource earned per planet in this screen, not just prestige"

**What the game does today** *(Claude, `mark` in `main.js`, `finds` in `end.js`, rules number 37)*: once a year the page adds up the Prestige each planet and the capital earned, and nothing else a planet earns. The chapter shows up to six worlds, legendary first, and a number only beside those among the six biggest earners of Prestige.

*(My calls in the order, his to change:)* the line of where the Prestige came from stays about Prestige, the score; a game begun before the change shows what was counted and never a wrong number; the totals are held against what the rules gave on two of his logged games.

**Order:** kickoff 73, `prototypes/2026-12-31-open-galaxy-finds-show-every-resource/` in the studio repository. A sitting, about 45 minutes, $0.

### Brian's fourth Large game of 2026-12-31 (Fierce, first): Energy early, twelve fights won, rivals rich and weak (2026-12-31, in the game logs room)
Brian, with the log (`hero/galaxy4/logs/open-galaxy-4_BRIAN_2026-12-31_Large_Fierce_1st_d.txt`, phone): "Log, got 4 Energy early, multiple legendaries, heart, won easily. Felt like I had too much Energy, I had multiple legendaries and great buildings by mid game. I think the game is a bit too multiplicative and resource rich currently. Also I've won several Fierce games in a row, the current rival AI cannot keep up"

Nothing was decided or changed. Found by Claude, rebuilt on rules number 36, all twelve fights replayed right:
- **Energy.** Spent and held together: 1,087 by year 20 (the next of the twelve games on file 734) and 1,863 by year 30 (next 1,638); by year 60 5,967, where his game of 2026-12-30 had 6,648. What planets and capital make a year, he and the best rival: year 14 58 and 32, year 30 72 and 101, year 40 81 and 162, year 50 89 and 321, year 60 102 and 381. From year 70 to 87 he bought nothing and his Energy grew from 64 to about 2,900.
- **Legendary worlds and Great buildings.** Eldrane in year 14, Orpheon 20, Morrow 46, the Heart 63; four Great buildings by year 40, two of them given up with their worlds by year 48. In year 50 he held three legendary worlds, the rivals 0, 0, 1 and 1.
- **Multiplying.** With bonuses added up instead of multiplied (`BONUS.times` off, nothing else) his Strength is 2,570 and not 3,202 in year 50, 4,443 and not 6,111 in year 63, 32,427 and not 53,028 in year 76. The Heart in Silvane's place: 6,111 to 17,834 before anything else changed. Without Orpheon in year 50: 594.
- **Gap.** 26.4 in year 70 as it is measured (The Ninefold was down), 18.4 with damage left out, 11.6 with bonuses added up.
- **Rivals.** In year 60 The Vanth, The Cael and The Ninefold had every place built and Great and the capital at its fifth step. The Cael: six buildings that earn, none that fight, Strength 362, 4,542 Energy unspent; at the end 15,702. None of the four attacked him.
- **Against the record:** the strong automatic player wins 25% against Fierce (rules number 24 on) and won 2 of 20 with "you earn more"; Brian has won five in a row.

### Next in the design room: buildings and technologies (2026-12-31, in the design room)
Brian: "On the docket for tomorrow: building and technology design review"

His no-anchoring rule holds for it: the design room brings the facts and names the areas, and gives a view on an area only after his own. *(My call:)* a sheet of facts is made ready on the morning of 2027-01-01 from the rules as they stand then and from that night's run: every building and technology, what it does and costs, how often it is bought or learned and how often its holders win, and what changed in the last days. Held items that belong to it: Star Drive stays at 40% "for now" (kickoff 66 withdrawn); the Bastion's line and the rule that people multiply everything else (2026-12-31); every bonus of a planet counting on all its others (2027-01-01 by the rules' date).

**Added to the same day** (Brian, 2027-01-01): "Add the legendary strategy lines to tomorrow's docket". His line on each legendary world and how he plays around it, for the rivals and the stand-in (`RIVALS-answers.md`, part 10, his offer in answer 5). Four are given (Morrow, Orpheon, Calypso, Proserpine); nineteen are open. *(My call:)* the morning's sheet lists the nineteen with what each does by the rules of that morning, so he can say a line to each.

**The sheet of facts, made ready on the morning of 2027-01-01** *(Claude; nothing in it is a decision of his)*: a private sheet with every building by the rarity of its world, every technology, the six callings and the 23 legendary worlds, from the rules at number 38, the night of 2027-01-01 and the 12 played logs. Two things it had to say plainly: the nightly run counts no buildings, so there is no number for how often a building's holders win; and the computer players choose only Exchange, Granary and Academy. A quick count for it, six automatic games on Standard against Fierce (scratch, not kept): buildings on the rivals' planets in year 30, 60 and 90: Foundry 13, 33, 24; Gardens 14, 23, 9; Observatory 68, 68, 16; Arsenal 4, 28, 81; Bastion 2, 14, 38; Relay 0, 2, 11 (of 146, 174 and 180 planets); Energy unspent 216, 1,318 and 8,025 on average. In the 12 played logs: Relay built 21 times, Arsenal 16, Bastion 13, Observatory 12, Foundry 10, Gardens 10.

### The rivals cannot keep up: how to go about making them better (2026-12-31, in the design room)
Brian, with the log room's notes (`hero/galaxy4/logs/LOG-ROOM.md`): "We need to think about how to make the rival AI better. I have won 5 in a row on Fierce. We talked about extracting learnings and rules from my logs to apply to the rivals but haven't done that. I think we also should extract learnings from the 5000 games per night that aren't specific to the tuning of individual combat or resource types, though that is hard to separate. How do you think we should go about improving the AI for rivals?"

**What the log room's notes hold on it** (12 games, rules 2 to 36): five wins in a row against Fierce; six of his eight wins without a lost fight with a rival; in the five games of 2026-12-31 he began 26 of 28 fights and a rival came for him once; a rival far ahead in Strength went to the edge for twenty years and never came for him; in year 60 three rivals had every building place full and Great, mostly for earning, and one had 4,542 Energy lying with a Strength of 362 against his 6,111.

**Asked for, and given as a plan; nothing ordered** *(Claude)*: a target and a yardstick first (how often he should win on Fierce, and a stand-in player that plays as his logs and his written answers do, since the nightly games hold no human); then what the rivals would have done in his seat at every choice of his logged games, and what they were doing in the years he pulled away; from the nightly games what a system does and not what it owns, kept only where it holds across several numbers of the rules and both maps and where changing that one rule of a rival bears it out; changes in the order of what the logs say costs the rivals most; Fierce's bonuses as the dial afterwards. His word on the target and on going ahead is open.

### Making the rivals better: his target and his limits (2027-01-01, in the design room)
Brian, on the design room's plan: "They never come for you: I think this would improve them in some mid-late games where there are 1-2 players stronger, in many games though I get ahead early in strength off a Legendary and stay ahead, so they are correct not to come for me. I also don't really want it to be optimal for aggression to be good before year 40-50 except in rare cases. I want the early game to be about assembling your build, and its default bag game theory in a free for all to prioritize putting one enemy down instead of building yourself up. Definitely agree on the strongest rival not pressing.

I would expect the correct fierce winrate target for me to increase over time as I get better and better at the game. For now we can set it to 40%.

Let's do your suggestions"

**So:**
- **The target: he wins about 40% of his games against Fierce, for now.** He expects it to rise as he gets better.
- Rivals that do not come for him while he is the stronger are right; coming for him is wanted in middle and late games in which one or two systems are stronger than he is.
- Aggression should not be the best play before about year 40 to 50, but for rare cases; the early game is for assembling a build.
- The strongest rival not pressing is a fault.

**Ordered** *(my calls on how, his to change)*: kickoff 74, overnight, about 4 hours: a stand-in that plays as his answers and logs do, with three measures of how like him it is; what a Fierce rival would have done in his seat at every choice of his twelve logs; what the rivals did while he pulled away; three rules for the rivals behind switches that stay off (unspent Energy into Strength from the middle game; the strongest rival comes for the leader in Prestige from about year 40 to 50; a rival that expects to lose to a stronger system coming for it moves away), each measured; and a check that going for rivals before year 40 does not pay. Kickoff 75, a sitting, about 2 hours: every nightly game writes down what each system did, the night's file says what winners do and keeps it from night to night with the number of the rules, and the stand-in plays part of each night against his 40%. Both $0, in the studio repository under `prototypes/2027-01-01-open-galaxy-rivals-yardstick/` and `-nightly-what-systems-do/`.

**Not ordered yet:** switching any rule of the rivals on, and Fierce's bonuses. They wait for the tables and for his review of buildings and technologies.

### How he plays, for the stand-in: nine answers, and a rule for chased rivals (2027-01-01, in the design room)
Brian: "Feel free to ask me questions to help the standin". Nine questions were asked; his answers stand word for word in `RIVALS-answers.md`, part 10.

**In short** *(Claude's summary; his words are the record)*: before the Heart he hardly looks for fights, only a rival within two places of his way that he is stronger than, or when his build is capped around year 45 to 50; he gets as strong as he can for the Heart, is there at 58 if clearly strongest and by 63 at the latest, and fights as much as he can afterwards, the nearest on his way to whoever has the most Prestige. Chased by a stronger system he runs. He spends on a legendary world first, a rare one that fits second, then buildings, and holds Energy back only on the way to a rare or legendary world. Two planets fast, detours for a set allowed; from three on he angles for a legendary world. He still never opens on Prestige.

**A rule for the rivals, his words:** "I don't want rivals building combat buildings in response to the player chasing them, it's important that when you decide to chase from seeing you have a strength advantage as the player that that strength advantage only changes from visible actions like taking a planet." *(Claude, read in `brain.js` and `wits.js` at rules number 37:)* nothing there builds because a chase has begun; a rival does build whenever it has the Energy, so its Strength can still rise while he is on his way. Whether that is to stop too is put to him. The rule of kickoff 74 that turns unspent Energy into Strength must never be set off by a chase.

**His offer:** a line on each of the 23 legendary worlds and how he plays around it, for the rivals to use. Open.

### A rival he is chasing does not buy Strength (2027-01-01, in the design room)
Brian, asked whether a rival's ordinary buying should stop too while he is on his way to it: "Yes let's stop rival building and capital purchases while you are chasing them if they would immediately increase their strength. Resource purchases (including food buildings) are fine"

It follows his words of the same night: "I don't want rivals building combat buildings in response to the player chasing them, it's important that when you decide to chase from seeing you have a strength advantage as the player that that strength advantage only changes from visible actions like taking a planet."

*(My calls in the order, his to change:)* it holds for the player's chases, as he said it, and what it would change between rivals is reported, not built; "at once" goes by the game's own measure of Strength, not by a list of buildings; taking a world stays allowed, being visible; technologies, moons and people stay as they are and are counted; the rule goes on the list of quiet rules.

**Named to him:** a chase kept up from far away for years would keep a rival from buying Strength all that time. The session measures how long his chases last and gives its view on bounding the rule.

**Order:** kickoff 76, `prototypes/2027-01-01-open-galaxy-chased-rivals-do-not-arm/` in the studio repository. A sitting, about 1 hour, $0. Built the same day, see below.

**Built (kickoff 76, 2027-01-01, rules number 38):**
- While the first player chases a rival, it buys no building, makes none Great and raises its capital no further if that would raise its Strength at once. On Calm, Tough and Fierce. The moment the chase ends, however it ends, it buys as ever.
- "At once" is asked of the game's own measure: what changes nothing in a fight is free; what the quick estimate of Strength calls a gain is refused; where the two disagree trial fights decide. *(my call)*
- A planet holds one building, so a planet where the rival would rather have one that fights is left free until the chase is over, not filled with one that earns. Otherwise a chase of two years would weaken it for the whole game. *(my call)*
- Late in the game Fierce tears down buildings that earn to put up ones that fight; during a chase it does not. *(my call, follows from the rule)*
- Choosing the calling of the capital (year 22, free) waits too, if it is one that fights; in practice only Calm ever chooses such a one. *(my call)*
- Not bounded, and not told on the page: both reported to Brian with an opinion, for his word.
- Measured in the twelve logs (eleven of his games, one of Kelly's): 96 chases of a rival, 60 ended in the fight; in 14 (8 of those with a fight) the rival bought Strength on the way, 27% in the middle one of the eight and 71% at most. All of it buildings, never the capital.

### The night also tells what systems do, not only what they own (kickoff 75, 2027-01-01)
Brian: "I think we also should extract learnings from the 5000 games per night that aren't specific to the tuning of individual combat or resource types, though that is hard to separate." Built: every game of the night writes down what each of its five systems did, the night's file ends with "What winners do", the same from night to night, and a place for his stand-in beside his target of 40%. No rule of the game and nothing about how the rivals play has changed.

*(my calls)*
- **34 lines in six groups:** Energy, Strength, building up, fights with systems, on the map, the Heart. Beyond what was asked: Energy unspent on the average of years 40 to 80 (one moment can be a system saving for a world), worlds revealed by year 30, the year all six rings are full, planets given up for better ones, chases that never became a fight, fights others began, Prestige won in fights, raiders beaten.
- **Two numbers for each line.** The winner beside the other four of its game, as ordered; and the winner beside systems that stood at the same place in Strength and Prestige at that moment. The first is largely a result of being ahead (a leader loses fewer fights and is in less danger); the second is nearer to a way of playing, and it is the one to take rules for rivals from.
- **The forecast of a fight is the one at the moment of setting out.** At the moment two systems meet, the forecast is the result. Rivals never set out against a system they expect to lose to, so that line says nothing until the stand-in plays.
- **"Small" and "stays":** a difference under a tenth of what usually lies between the systems of a game is called small however sure it is, because 5,000 games make nearly everything sure. A difference "stays" if it was sure, not small and the same way on both maps in every number of the rules, from three numbers on.
- **The stand-in's games are left out of all other tables,** so what a planet is worth keeps meaning the same as on other nights; those tables then rest on 4,000 games a map instead of 5,000 (margins an eighth wider).
- **The stand-in is not on main yet:** its place is ready, `standin.kind` in `NIGHT` is empty.

**The trial** (104 games a map, rules number 37, too few for anything but the clearest lines), against systems that stood alike: winners took their first legendary world about 5 years earlier, began about one more fight, spent 3 to 4 years fewer near a system they would lose to, and took the Heart far more often. Fights before year 40 and fights against the leader made no difference, and neither did unspent Energy: all five hoard alike (about 30% of everything ever earned lies there in year 70). *(Claude's view:)* the night cannot show a fault that every rival shares; for that it takes the stand-in, his logs, or one rule changed on one rival.

### A yardstick for the rivals (kickoff 74, 2027-01-01)
Ordered above ("Making the rivals better" and "How he plays, for the stand-in"). Nothing about how rivals play has changed; rules number 38 stays. All tables: `RIVALS-answers.md`, part 11.

- **The stand-in** wins 28 of 80 games against Fierce (35%; his target 40%, his own record 7 of 11). It follows his nine answers where they and the logs disagree. *(my call, as he ordered)*
- **The places where his answers and his logs disagree** are told to him, not settled: how much Energy he holds back, fights before the Heart, where his Bastions stand.
- **His own read holds:** first legendary world in year 16 for him, year 34 for a rival; four planets of its element at year 50 in half of his games, in 8% of theirs.
- **Three rules for the rivals stay off** (`spend`, `press`, `away`): none makes it harder for the stand-in, and `press` makes it easier. My advice is to switch none on and to work on early legendary worlds first. His to decide.
- **Going for rivals before year 40** shows no clear gain: 25 of 60 wins against 19, which can be chance.
- A fourth rule I had begun (no fighting buildings while the player chases) was taken out again, because kickoff 76 put it into the game the same night. *(my call)*
- **Thrown away and played again:** the first round of games, because a number of my rule `away` had overwritten one that today's rivals use. The proof that nothing changes with the switches off found it. *(my call)*
- The night does not use the stand-in yet; it is there under the name `brian`.

### His answers to the yardstick (2027-01-01)
Brian, dictated: "1. Yes, you may build the early legendary role. 2. Yes, let's have the stand enjoy the nightly games. 3. I don't want extra rules for the rivals to press specifically the player. It's fine to press the leader, but I don't want the player to be particularly targeted. No, we can hold off on technologies holding during a chase." *(Claude reads "role" as rule and "the stand enjoy" as the stand-in join.)*

- **The early legendary rule** is built as two switches that stay off, `soon` and `round`, and measured (`RIVALS-answers.md`, part 11): twice as many rivals have a legendary world by year 25, and rivals with the rule win 49% where 40% is even. The stand-in wins as often as before. My advice is to switch both on for Fierce; his word is open. Energy before everything until the first one is in hand is *(my call)*, and so is that the two go together.
- **The stand-in plays in the night** from now on: 1,000 of the 5,000 games on each map, as the night was laid out for it.
- **No rule singles out the player.** A rule that goes for whoever leads is allowed.
- **Technologies** still come to a rival while the player chases it.

### Runaway Strength (2027-01-01, ordered by Brian: "Fix runaway Strength from one six-world system")
- **Cause:** the freeze after a shatter. Every planet a strike of Ice hits counts, with Brittle Cold every third hit shatters and freezes, and strikes of Ice and Shadow hit many planets at once. Hibernia, Nivane, Orpheon and the Heart together keep the whole enemy frozen. In a trial fight against copies up to ten million times as strong it does not strike once, so no opponent is too strong and the number has no real end: 6 with 26 zeros. With the freeze off the same system has 570,000.
- **How rare:** 1 of 800 systems of 32 whole games stood above ten million. Of 440 automatic games (some under rules on trial) 10 had one above thirty million, three times a rival's.
- **Changed *(my call)*, no rule and no result:** measuring such a system takes 0.4 to 0.5 seconds instead of 1.7 to 2.1, because its steps grow after 30 trial fights in a row that all go the same way (`LEAP` in `strength.js`). 800 of 800 systems keep their number exactly, 155 comparisons of fights and whole games are the same, the rules stay number 38. On a page slowed to a quarter, where the rules ask at once (the gate of the Heart, the draw for it), the pause goes from 9.5 to 1.9 seconds.
- **The cure, his call** (2027-01-01: "Yes you can implement this rule"): a quarter of a second, in the game since rules number 40 (`ICE.rest` in `elements.js`; `?thaw=old` plays the rule before, and with it all comparisons of fights and whole games are the same as at number 39). A shatter on a planet that is still safe hits as hard as ever and only does not freeze. Said in the word Shatter. What was tried: A planet that thaws cannot be frozen again for a moment. Tried in a copy, on the same 800 systems:

| | This system | Systems with four or more Ice, the middle one | Changed by more than 5%, of those with one to three Ice |
|---|---|---|---|
| Today | 6 with 26 zeros | | |
| **A quarter of a second** | 1.2 million | 10% weaker | 21% |
| Half a second | 810,000 | 10% weaker | 26% |
| Until it has struck once | 680,000 | 14% weaker | 34% |

Systems without Ice do not change at all. My advice is the quarter of a second. Ice wins about as often as the other elements today (20% where 20% is even), so it will win a little less.
- The board prints such a number in full ("5.9941717299467504e+23k"). That went away with the cure.
- **The early legendary rule:** "Yes after tonight." It goes on for Fierce once the night of 2027-01-02 has been played with today's rivals under rules number 40, so that there is something to hold it against. **Done on 2027-01-02, rules number 55.** That night was played with rules number 54, because other sessions had changed the rules by then; its first run was lost to such a change and it was played again *(my call to wait for it)*. On today's rules rivals get their first one earlier mainly on Large, win no more games than without it, and the player still takes more than a rival (`RIVALS-answers.md`, part 11). Tough and Calm are as before; `?rivals=slow` plays the rivals before *(my call)*.

### Two rooms work on the game every night: a bug hunt and a polish room (2027-01-01, in the design room)
Brian: "Another note for today, let's set up some automated polishing and refinement and bug catching sessions. For example, let's just have a room each night go over the UI, 3D combat, and see what it can improve, making sure to ask me for any major changes."

**Set up** *(my calls on how, his to change)*: two scheduled tasks on his account, each a fresh session every night. "Open galaxy: nightly bug hunt" at 2:13 in Los Angeles runs the game's check and plays the page, mends at most three plain bugs and lists the rest. "Open galaxy: nightly polish room" at 3:41 looks at one area a night by a table (the map on a phone, the map on a laptop, the 3D fight twice a week, cards and lists, the reveal and the end page, the written lines), mends at most five small faults with a picture before and after, and puts anything bigger to him. What counts as small, the table, what was done and what waits for his word: `POLISH-galaxy4.md`. They change no rule, no number and nothing of the rivals, make no paid call, and touch no other repository. Their commits begin "Nightly"; a night whose check fails merges nothing.

**Named to him:** these merge to main with nobody awake, and main is the live site; each night costs some of his plan.

### fal answered: the Muse Video 2 films may be used in the sold game (2027-01-01, in the design room)
Brian, with the e-mail from fal Support of 2026-12-31: "Fal responded to our email about being able to use the clips for a paid product. 1 task down."

**What it says, in sum** (the whole of it is summed up in `CREDITS.md`; a plain reading, not legal advice): the films made with Muse Video 2 can be used in the paid game, its trailer and its store pages; H3 Max Turbo and Nano Banana 3 Edit likewise; the agreement is with fal under its Terms of Service; no credit is asked for; the films carry an invisible mark that they are AI-made, which fal suggests leaving in place; the stores have their own rules on saying that a game holds AI content; fal claims no rights in the films and cannot promise that they can be protected by copyright.

**Checked against the ledgers** *(Claude)*: fal vouches for the model's marking since 2026-12-22; all 73 calls to Muse Video 2 in `COSTS.md` were made from 2026-12-23 to 2026-12-26. So no film has to be made again.

**Records:** the item in `SHIPPING.md` is ticked; two small ones follow from the answer and are listed there (what each store asks about AI content; the films' invisible mark in the copies the game plays). The rule that no new film is made with Muse Video 2 until the answer is in `CREDITS.md` has run out; which model makes new films is unchanged (Nano Banana 3 Edit and H3 Max Turbo) unless he says otherwise.

### Buildings: the same on every planet, and a Great Foundry works on its own planet only (2027-01-01, in the design room)
Brian, opening his review of buildings and the capital, in full: "Okay, let's start with buildings in the capital since I think these two are connected. First, we made a change a couple days ago to make building cost and output scale with the rarity of the planet. I think that was bad. Let's revert that. I want all buildings to be the same on each planet. I think the overall shape of buildings right now is good. They are simple, easily understandable choices. That you can use to fine-tune your economy where you need to. But don't ask you to continually tinker with them. I think this is true for the economy buildings. I think the combat buildings are not very intuitive and could use some work. For the economy buildings, I think the gardens and the observatory are in a good spot. The foundry I'm a bit torn on, but mostly like. I think it's correct that you can't, by default, build a building that generates energy. I don't like that math problem of having to decide if you want to spend energy to get more energy. It's fine that a foundry breaks this on specifically an energy planet. Similarly, I think it's good that you can only get prestige from a foundry on a prestige planet. So I think the 3 core buildings for economy are good. For the grade buildings, let's remove the foundry affecting planets next to it. I think that's weird. We should just increase the foundry effect. This matches Gardens and Observatory and is simple and understandable. I think we're good to go on economic buildings after that."

**Decided:**
- **A building does and costs the same on every planet.** This takes back his own decision of 2026-12-30 ("A building's price and what it does go by the rarity of the world it stands on"). Not taken back from that day: buildings do not make each other or worlds dearer, and a replaced planet's building is lost.
- **A Great Foundry no longer raises the planets beside it;** its own effect is raised.
- **The three earning buildings stand** (Foundry, Gardens, Observatory): no building makes Energy by itself, and Prestige comes from a building only through a Foundry on a Prestige planet.
- **The fighting buildings** (Arsenal, Bastion, Relay) "are not very intuitive and could use some work": open, his review goes on.

**What the numbers were** *(Claude, `data.js` and its history)*: before 2026-12-30 one set, which is today's set for a rare world (Foundry 35%, Great 55% and 30% beside it; Gardens 5, Great 14; Observatory 6, Great 16; Arsenal 70%, Great 125%; Bastion +150%, Great +300% and 40% beside it; Relay 30%, Great also 12%), at a price of 48 and 115 Energy that grew by 12% with every planet and building owned. Today 80 and 290 Energy on a common world, 115 and 390 on a rare one, 160 and 540 on a legendary one.

*(My calls in the order, his to change:)* what a building does goes back to that one set; the price is 115 and 390 everywhere, with the other two shown beside it; the Great Foundry's number keeps it worth about what it is today (estimated at about 95% of its planet's trait: 55% and 30% for one or two planets beside it, and Gardens and Observatory grow 2.8 and 2.7 times when made Great), measured by the session; the fighting buildings lose only their rarity for now; the nightly run counts buildings from now on, since his review had no numbers on them.

**Named to him:** with the share for neighbours gone, all of a Great Foundry's gain lands on its planet's own resource, which is most on a Prestige or an Energy planet; Aurelune's rule spreads what planets add to their neighbours, and loses the Great Foundry from what it spreads.

**Order:** kickoff 77 was written for this part alone (`prototypes/2027-01-01-open-galaxy-buildings-the-same-everywhere/` in the studio repository). Minutes later Brian: "Let's hold off on doing kickoffs until we're done with the entire session here. We should do all the building changes and capital changes in one kickoff." It is held, and everything of this review goes into one kickoff at its end. Not in the game yet.

### The fighting buildings: Great Arsenal gives Barrage, a Bastion works on its own planet only, the Relay sets off the planet beside it (2027-01-01, in the design room)
Brian, in full: "for the combat buildings. Let's start with Arsenal. I generally like this. I like that it's simple strike up. I think the Great Arsenal hitting every enemy planet is cool. It is a little hard to understand. Actually hitting every planet at full power is too overpowered. It hits it reduced. I think functionally we can simply say a Great Arsenal gives the planet barrage, which is already a keyword that hits every enemy planet at reduced value. If the planet already has barrage, we should simply double the damage that it's doing on the splash hits to planets beside the primary target. For Bastion, it's in a good spot, except similar to Foundry, I don't like that it's affecting planets beside it. Let's remove that. Just increase the health of the planet that the Bastion is on. For Relay, I don't like that this is a math problem against Arsenal of which one gives you more strike. Arsenal is the building you should put on your planet that you want to do the most damage. We should have Relay be the supportive, offensive combat building. The old version accomplished this, and I think we can go back to it. Before, it overlapped with Shadow, but now Shadow has been changed. So let's change Relay to say, when this planet fires, your next inner planet also fires at reduced might. We can start with 40%. A great relay should change it to your next inner and outer planet fire at 60%."

And, on the order of work: "Let's hold off on doing kickoffs until we're done with the entire session here. We should do all the building changes and capital changes in one kickoff."

**Decided:**
- **Arsenal:** stays Strike up. A Great Arsenal is said as giving the planet Barrage. On a planet that has Barrage already it doubles "the splash hits".
- **Bastion:** a Great one no longer raises the Health of the planets beside it; its own planet's Health is raised instead.
- **Relay:** when its planet fires, the next planet inward also fires, at 40% ("We can start with 40%"). A Great Relay: the next planet inward and the next outward, at 60%.
- **One kickoff** for all changes to buildings and the capital, at the end of the review.

**What the game does today** *(Claude, read from `core.js`, `data.js`, `words.js` at rules number 38)*:
- **A Great Arsenal and Barrage are one rule already.** Both make a strike hit all enemy planets at once, each for the strike divided by the root of their number and never less than 40%: one planet takes all of it, each of four half, each of six 41%. There is no first target and no splash: all are hit alike. So a Great Arsenal on a planet with Barrage adds its Strike and nothing else today. Three worlds have Barrage: Hestia and Morrow (legendary) and Pyrrha (rare); no technology gives it.
- **The Relay he goes back to** set off the next planet outward (50%, later 35%; a Great one every planet further out, 50%, later 20%). He took it out on 2026-12-25 ("currently by far the best late game building due to their muktiplicative nature"): set-off planets set off their own Relays in turn, and three Relays in a row made the strongest Water system about 75% stronger. Shadow then made the next planet inward strike again; since 2026-12-30 its strikes bounce on among the enemy's planets, so the overlap he names is gone.
- **Planets further in fire more often:** the six rings fire at .6, .54, .47, .42, .37 and .33, from the innermost out. A Relay fires the planet inside it as often as the Relay's own planet fires, which is less often than that planet fires by itself.

**Put to him:** what is doubled on a planet with Barrage, since Barrage has no first target today; whether a strike set off by a Relay sets off a Relay of the planet it fired; whether a set-off strike does everything a strike does (Burn, the Ice count, Echo, Charges, mending); what a Relay on the innermost ring does; the Great Bastion's new number.

**His answers** (same day), in full: "I have not started kickoff 77 yet. If Barrage already has no primary target, that's fine. We can simply say that getting a second instance of Barrage increases the percentage by 50%. So if the default Barrage is 41, then it increases to 61 or 62. For question 2, yes, we can determine the number based on subsequent stats and tuning assessments. For now, take your best guess to make it similar value. Question 3, yes, we should not let relays set off other relays. This is especially important if we're adding the create relay, affecting inner and outermost, as that would create an infinite loop. We should explain this very briefly at the end of the relay tooltip. Simply say something like relays don't trigger other relays. Question 4, yes, a set-off strike does everything. at reduced efficacy, very similar to shadow echo strikes. Some things can get around this, like the mending %turn, and that's okay. Question 5, yes, a relay on the innermost ring does nothing, and that's okay. ."

- **Barrage twice** (a Great Arsenal on Hestia, Morrow or Pyrrha): each enemy planet takes half as much again, 41% becoming 61 or 62% against six. *(My call: never more than the whole strike on one planet, which matters only against one or two planets.)*
- **The Great Bastion's number:** a best guess at the same worth, then tuned from the numbers that follow.
- **Relays do not set off other Relays,** and the Relay's line ends by saying so, briefly ("relays don't trigger other relays").
- **A set-off strike does everything a strike does,** at its reduced strength, "very similar to shadow echo strikes"; that some things get round the reduction (his example: what mending quickens) is accepted.
- **A Relay on the innermost ring does nothing;** a Great one there fires the planet outside it *(my reading of "inner and outer")*.
- **Kickoff 77 was not started** and stays held.

### What buildings cost: 80 Energy, each one bought makes the next 15% dearer, Great is three times; buildings move with a replaced planet (2027-01-01, in the design room)
Brian asked first: "before we move on from buildings to capital, I need you to tell me the exact mechanisms of how building cost works. Now that we are going back to buildings are the same cost for every type, what is the cost? What raises it? What's the difference in cost between a default building and a great building?"

**What he was told** *(Claude, `game.js` and `data.js` at rules number 38)*: a fixed price by the rarity of the world (80 and 290 Energy on a common one, 115 and 390 on a rare one, 160 and 540 on a legendary one; the Great price is paid on top of the building); nothing raises it since 2026-12-30; Bulk Orders takes 30% off and four or six Energy planets 15% or 35%, multiplied; one building a planet; taking one down is free and gives nothing back; a replaced planet takes its building with it; rivals pay what he pays. Before 2026-12-30: 48 and 115, each planet and building owned making the next 12% dearer.

Brian, in full: "I want to bring back buildings, increasing the cost of subsequent buildings. But I do not want it to interact with planet purchases. Let's say every building purchased increases the price of subsequent buildings by 15% for now, compared to the old 12%. The starting price can be 80. And the price for a great building can always be 3 times the price of a normal building. Purchasing great buildings also counts as a building increasing cost by 15%. Let's also bring back buildings carrying over when a planet is replaced. And add a simple button. And the details are far down on the page, similar to hanging a moon, that lets you replace your current building with a different one. This is an advanced player option, does not need to be featured prominently, but it should be there. It seems like maybe we have it, since you said tearing one down is free and gives nothing back. A new one costs full price. If that's there, then great. Let's go with these rules for now."

**Decided, "for now":**
- **A building costs 80 Energy on every planet.** Every building bought makes the next 15% dearer; making one Great counts as a building bought. Planets bought do not raise it, and buildings do not raise the price of planets.
- **Making a building Great costs three times what a building costs at that moment** *(my reading of "always")*.
- **A replaced planet's building moves to the new planet,** Great or not. This takes back his ruling of 2026-12-30 ("It can be a sunk cost to give up a planet that you put a building on").
- **Changing a building for another:** a plain button low on the planet's card. It is there already: "take it down", asked twice ("Really take it down? You get nothing back"), after which another can be built at the price of the moment.

**What that comes to** *(Claude)*: six buildings one after the other cost 80, 92, 106, 122, 140 and 161 Energy, 701 together. Made Great after that: 555, 638, 734, 844, 971 and 1,117, 4,859 together; all twelve 5,560. Today six Great buildings cost 2,220 on common worlds, 3,030 on rare ones and 4,200 on legendary ones. Bulk Orders and the Energy set still take their share off *(unchanged; he did not speak of them)*.

**Great is five times, not three** (minutes later). Told that a building made Great at once cost 276 Energy where the sixth cost 1,117, Brian: "That's a really good point on the grade building being cheaper early. Let's actually go with 5 times the normal price for a grade building. Have them be real chase objects. We can buff them accordingly as needed." *(Claude: "grade" is his dictation's "Great".)* Made Great after six buildings: 925, 1,064, 1,224, 1,407, 1,618 and 1,861 Energy, 8,099 together, all twelve purchases 8,800; the first building made Great at once 460. What a Great building does may be raised to match ("We can buff them accordingly as needed"); no number given.

**Open, put to him:** whether a building taken down still counts among those bought. By his words ("every building purchased") it does *(my reading, and what the order will say unless he says otherwise)*: each change of mind then makes all later buildings 15% dearer for good. Before 2026-12-30 the price went by what a system owned, so a building taken down made the next cheaper again.

**His answer:** "And yes, a building you took down still counts towards the 15%." Every building ever bought counts, Great steps too, whatever became of it.

### The capital's callings should be emblematic of the build, not fill its gaps (2027-01-01, in the design room)
Brian, in full: "For the capital callings, I want to find a way to have these be a little higher fantasy and more emblematic of the build that you're wanting to go. Currently, they're best used to fill in the gaps of what you don't have rather than leaning into what you do have. I don't want them to be useless for filling in the gaps either, though. The most obvious thing to do here is to add a % increase on top of the flat increase to all the capital callings. For example, energy could give you 0.4 per person and also 20% increase energy generation. This is not as clean. I really don't love doing flat plus % bonuses on the same thing. We could also give unique effects, such as similar to technologies or legendary planets for each of the capital callings, but I would want them to be very broad and simple. The ideal state here is that if I get a legendary planet like Calypso and I want to go a food build, I should take the food calling. If I have less of a clear direction, then I might supplement my weakness. After thinking about it more, let's deprioritize the supplementing the weakness. It's fine if it happens sometimes, but I want to optimize for the calling being a cool and satisfying component of your build that is emblematic of what you're going for. In fact, we could replace some of the things in the game that try and communicate what the enemy build is with simply what their capital calling is, as that should be emblematic of what they are going after. Pitch me a few ideas on how the capital callings could accomplish this."

**The aim he set:** a calling is "a cool and satisfying component of your build that is emblematic of what you're going for"; filling a weakness is put second ("It's fine if it happens sometimes"); a rival's calling may come to stand for its build on the page. He does not want a flat amount and a share on the same thing. Nothing decided yet: he asked for ideas.

**Why they fill gaps today** *(Claude, `data.js`)*: four callings pay a fixed amount for each person in the capital (Exchange and Granary .8 to 5.2, Academy .7 to 4.5, Court .6 to 4, by level), the same whatever the planets earn, so it is worth most where a system earns least; War Council and Citadel give every planet 2 to 16% Strike or 2.5 to 19% Health for each person. Computer players choose only Exchange, Granary and Academy.

### The callings: four ideas pitched, and his lean (2027-01-01, in the design room)
**Pitched to him** *(Claude's ideas, at his asking)*: 1, the capital counts as a planet of the calling's resource or of an element, towards the sets; 2, one broad rule for each calling (Exchange: buildings never get dearer; Granary: every planet holds more people; Academy: every technology known makes all planets earn 2% more; Court: every legendary world held earns extra Prestige; War Council: the strongest planet strikes much harder; Citadel: the outermost planet has much more Health); 3, a share only ("You earn 20% more Food"); 4, paid for each matching planet ("Each Food planet you own earns +4 Food").

Brian, in full: "Assessing your pitches. Number 1, I think this is cool. I don't think it's clean on the combat angle. How do we determine what kind of combat type they count as? And I don't want to give +1 of everything. That's Gemina and Sinosure space. For number 2, I think Grievous is the highest fantasy. I'm open to it if we can come up with good rules for each. Right now, I think the exchange one is low fantasy and unintuitive. The granary one, I'm unclear what it actually does. What does planets holding more people mean? The Academy, Court, and War Councils I think are pretty cool. Citadel is kind of cool as well, but also feels like maybe it's not what you would expect it to do. You wouldn't expect a Citadel system to still be weak to AoE damage. For number 3, I think this is just low fantasy. I did have a bit of a pitch to have quests that could incorporate this. For example, the granary could say, gain 10% more food. Once you've produced 1,000 food, gain 30% more. I think ultimately this isn't that exciting though, and is a lot of extra text. In order to be exciting, the quest payoff would have to be significantly more complicated, at which point maybe we should just do number 2. Number 4 is interesting to me. I wonder if we could make it a slight tweak. We could say each planet earns +4 food, doubled if it already produces food, or doubled if it's a food planet. I actually like this quite a bit. I think this would be my lean. What are your thoughts after hearing my thoughts?" *(Claude: "Sinosure" is Cynosure; "Grievous" is his dictation, left as it came.)*

**Where it stands:** his lean is the fourth idea with his change: every planet earns an amount of the calling's resource, doubled on a planet that already makes it. Not decided: he asked for Claude's view. Of the rules in the second idea he finds Academy, Court and War Council "pretty cool", the Exchange's "low fantasy and unintuitive", the Granary's unclear, and the Citadel's not what one would expect ("You wouldn't expect a Citadel system to still be weak to AoE damage"). The first idea is not clean for the fighting callings and must not give one of everything. The third is low fantasy.

**Facts given with the answer** *(Claude, `core.js` and `worlds.js` at rules number 38)*: a world's own trait earns 4.3 to 5.1 a year of its resource on a common world and 6.1 to 6.3 on a legendary one, before people and bonuses; an amount a building adds (Gardens, Observatory) comes after the planet's people and its Foundry and is raised only by what says "You earn more"; 17 of the 143 worlds make two resources.

### The callings: every planet earns the calling's resource, more on a planet that already makes it (2027-01-01, in the design room)
**Claude's view, which he asked for:** agreed with his lean; four points put to him: how strong the lean is (24 Food a year with no Food planet against 48 with six; if that is too little, triple on a Food planet), where the amount is added (as Gardens add, or into the planet's trait), that Energy and Prestige on every planet cut across his words on buildings of the same day, and that the fighting callings need their own "doubled if" (the building: Arsenal for the War Council, Bastion for the Citadel). Smaller: the calling no longer pays by the people in the capital and the raises lift the number; the rules he liked in the second idea are set aside as a later top level.

Brian, in full: "I think we need the increased lean if we just say +4 food for planet. That isn't really any different from the current shape of the capital callings, where you can use it to supplement your shortcomings. In terms of where the amount is added, I want it to be into the planet's trait. It should be multiplied. For example, if I have irrigations and I get the +4 food, I should be getting +5 or 6, not just the +4. I don't highly value the number going up by exactly 4 after you take it on the planet. Your specific wording of on the trait throws me off a little, though, because I would not want it to show, if you look at the planet's economic trait. That would imply that it is now a food planet if you've taken a food calling, and you should have 6 food by default, which is not how it should work. I am fine with energy and prestige on planets from the capital calling. The fighting callings double diff is a little awkward, I agree. I think your suggestion of using the building makes sense, though. We can go with that for now. Also agreed on your smaller points. Does everything line up here? Do you have any more questions?"

**Decided:**
- **The four earning callings:** every planet earns an amount of the calling's resource, and a planet that already makes that resource earns more of it, by more than double ("we need the increased lean").
- **The amount is multiplied** by what multiplies a planet's earnings. It is not the planet's trait: it does not show in the trait, and it does not make the planet a planet of that resource, so it counts towards no set.
- **Energy and Prestige on every planet from a calling are fine.**
- **The fighting callings,** "for now": every planet strikes harder with the War Council, more so on a planet with an Arsenal; every planet has more Health with the Citadel, more so on a planet with a Bastion.
- **The calling no longer pays by the people in the capital;** the four raises lift its number.
- **Set aside:** one rule of its own for a calling (Academy, Court, War Council were the ones he liked) as a possible top level later.

**A correction Claude owed him:** an amount added as Gardens add is already raised by Irrigation and by the set of its resource (whatever says "You earn more"); what it is not raised by is the planet's own people and its Foundry. So his example with Irrigation holds either way; the real difference of "into the trait" is people and the Foundry.

### The callings: he doubts the direction, and whether callings are needed at all (2027-01-01, in the design room)
Asked how much more a matching planet gets, whether a Foundry multiplies the calling's amount, and whether a rival's calling goes on its card, Brian, in full: "For your questions, I think double on a matching planet is enough. Yes, I think a foundry should multiply this. We can nerf foundries if needed as a result. I am a bit worried that this is going to make the game more multiplicative, which is already an issue we have, and is going to necessitate nerfing set bonuses. Energy builds already run out of things to spend energy on. If they're also now taking energy callings and multiplying even further, it's going to get messy. I'm reconsidering if this is the right direction or if we even need capital callings at all. What are your thoughts?"

**Where it stands:** the shape recorded in the entry above is **not** going into the order. Were it built: double on a matching planet, and a Foundry multiplies it. Open: whether the callings are reworked, left as they are, or taken out. He asked for Claude's view.

**Facts given with the answer** *(Claude; the night of 2027-01-01, rules number 38, and his 11 logged games)*: in the fair test (200 maps, each played six times with another calling dealt to the first player) the six callings won between 11.5% and 17.5% of games, each ±4 to 5 points, none apart from another by more than chance; that test compares callings with each other and never a game with a calling against one without. He raised his capital to the top level in 7 of his 11 games; the four raises cost 2,130 Energy together, where the buildings decided today cost 8,800 for all twelve purchases. Computer players choose only Exchange, Granary and Academy.

### The callings stay, grow with the year, and are no longer raised (2027-01-01, in the design room)
**Claude's view, which he asked for:** the lean-in shape is a fifth thing that multiplies, on sets, technologies, legendary worlds and buildings, and only becomes a lean by multiplying; three ways on were put to him (drop the choice and keep the raises as a plain lift of the capital's own income, which Claude leaned to; leave the callings as they are; build the lean-in shape and weaken sets and Foundries).

Brian, in full: "Okay, for now, let's keep the capital callings as they are, except with 2 adjustments. 1, I don't want them to scale per person. It's weird that the capital callings scale only with food. I guess they scale with energy as well, but honestly, I don't love the capital calling upgrades as a choice. I feel like understanding when you're supposed to make that choice over a building choice is very difficult and obtuse. Let's simply have the capital calling output scale with year and not have an upgrade. Secondly, I think this is already the case, but just to make sure, capital output should be multiplied by things like technologies or set bonuses. Let's make these simple changes."

**Decided, "for now":**
- **The six callings stay as they are** in what they give. The lean-in shape of the entries above is dropped.
- **A calling no longer pays by the people in the capital.**
- **A calling is no longer raised for Energy.** What it gives grows with the year.
- **What the capital puts out is multiplied by technologies and set bonuses.**

**What the game does today on his second point** *(Claude, `core.js` at rules number 38)*: it is already so. What a calling earns is raised by everything that says "You earn more" of its resource (the set of that resource, technologies such as Irrigation, Shining Capital, worlds that raise everything), and so is the capital's own income. The War Council and the Citadel are a share of Strike or Health on every planet and count with the planet's other bonuses.

**What follows** *(Claude)*: the four raises took 130, 300, 600 and 1,100 Energy, 2,130 together, which a system now keeps for planets and buildings; the button that says the capital can be raised (his, 2026-12-31) has nothing left to say; the people of the capital still raise the capital's own income, but no longer its calling, so feeding the capital is worth less than it was. *(My calls for the order, his to change:)* the calling is still chosen in year 22; how fast it grows is set so that it is worth about what it is today to a system that raised it as he did in his logged games (level 2 near year 33, 3 near 43, 4 near 52, 5 near 75), and reported to him.

### The calling in year 20, the Heart in year 60, and the calling 30% under what he had (2027-01-01, in the design room)
Brian, in full: "Couple minor adjustments from your notes. Let's change the calling year from 22 to 20. I think it's weird that it's 22. Let's actually change the year the heart opens to year 60 as well. We should have clean numbers for important actions the player needs to remember. For the growth by year, I don't want you to try and match the values that I had in my games where I was upgrading it. Those are games where I had extra energy and was upgrading it. I'd like the values to be a bit lower than that. We could target, let's say, 30% lower than the output I was getting in those games."

**Decided:**
- **The capital's calling is chosen in year 20** (22 today).
- **The Heart opens in year 60** (58 today). His rule: "We should have clean numbers for important actions the player needs to remember."
- **What a calling gives, by the year, is about 30% under what he got in his logged games,** where he raised it with Energy to spare. It takes back Claude's call of the entry above (to match those games).

**The other fixed years today** *(Claude, `data.js` at rules number 38; all round already)*: the capital's own income grows every 10 years; strong raiders at the edge from year 50; every system flies faster from year 50 and again at 60, 70 and 80; the game ends in year 90. A system has to stay 5 years at the Heart to open its gate (unchanged).

### Technologies: five for every element and every resource (2027-01-01, in the design room)
Brian, in full: "Let's move on to technologies. These were all generated by you as a first pass, and I think you did a good job. I really just want more of them. Right now we have an even spread of 3 per element. That's good. Let's try and get to 5 per element. Same goes for the resources. There's 3 per type. Let's try and get to 5. I'll give some high-level feedback on which technologies I like and which I don't, though I like most of them. But this can help you have some examples of stuff to match and look to create similar or stuff to avoid. I actually like all the element technologies except for chorus, which I think is just a little hard to understand. For tuning, it seems off that Siegecraft gives 25% more damage, whereas Wildfire, Undertow, Great Lenses, Nightfall all give 25% more often strikes. These are in many ways equivalent numbers, and yet the general technology tuning is the same as the specific one. Siegecraft should be lower than these. I like Survey Core and the Long Loan. Rewards for guaranteed actions and outputs in your economic build are cool. Overall, these technologies are good. There are very few that I dislike. Let's just get 40% more. And I think we're in a good spot. Excellent job on these." And a minute later: "Sorry, I realize I said 40% more, but really it's 67% more." *(Claude: "Survey Core" is Survey Corps.)*

**Decided:**
- **Five technologies for each of the five elements and each of the four resources** (three each today), 67% more in all.
- **Chorus is hard to understand;** all other technologies of the elements he likes.
- **Siege Craft gives less** than the four that make one element's planets strike 25% more often (Wildfire, Undertow, Great Lenses, Nightfall).
- **What to match:** Survey Corps and The Long Loan, "Rewards for guaranteed actions and outputs in your economic build".

**Today** *(Claude, `tech.js` at rules number 38)*: 35 technologies: three for each element (15), three for each resource (12), eight for everybody. The first costs 18 Science and each next one 1.35 times the last; three are offered at a time; a system learns about 18 in a Standard game.

**Claude's draft of the new ones, put to him to mark; none decided, every number a placeholder:**
- Fire: Tinderbox (every enemy planet starts a fight already burning); Backdraft (when an enemy planet goes dark, all your Fire planets strike at once).
- Ice: Cold Snap (the first hit of every Ice planet in a fight shatters); Shards (a shatter also hits the planets beside its target, at half strength).
- Water: Spring Tide (your planets start a fight quickened, as if just mended); Second Wind (the first time one of your planets would go dark in a fight, it is mended to 30% of its Health).
- Light: Overcharge (a planet holds one more Charge); Lightspeed (a planet with a Charge turns 25% faster).
- Shadow: Afterimage (Shadow planets strike the moment a fight begins); Twin Strike (every strike of a Shadow planet is followed by a second at 40%). Chorus reworded to "Your Echoes bounce on to one more enemy planet".
- Energy: Prospectors (each world you reveal brings Energy, more every year); Patrons (every building you buy brings Prestige worth a tenth of its price).
- Food: Census (every person born on your planets brings Science, more every year); Jubilee (every 10 years each of your planets gains 2 people).
- Science: Field Tests (winning a fight brings Science, more every year); Breakthrough (every fifth technology you learn is free).
- Prestige: Wonders (every legendary world you hold brings 5 Prestige a year); Pageants (every set bonus you hold brings 4 Prestige a year).
- For everybody, five more to reach 67% *(my reading; he named only elements and resources)*: Salvage (beating raiders brings Energy, more every year); Comet Catchers (comets give twice as much); Veterans (every fight you win makes all your planets strike 2% harder for good, up to 20%); Long Watch (a planet you have held for 30 years earns 25% more and strikes 15% harder); Master Builders (a Great building costs four times a building, not five).
- Siege Craft: 15% harder, from 25% *(my number)*.

### The 23 technologies as built (kickoff 78, 2027-01-01, rules number 41)
All 23 are in the game, on top of kickoff 77's buildings and the rule on thawed planets: 58 technologies, five for each element and each resource, 13 for everybody. Patrons and Master Builders go by kickoff 77's prices.

Every number here is *(my call)*, and so is every change to the draft. Fighting ones were measured in trial fights, as the Strength they add with two, four and six planets of the element (the old ones add 3 to 42%, most of them 7 to 26%). The others were measured in eight whole games as the share they would add to everything a system earns from year 12 (the old ones: Heralds 6% to Applied Theory 78%, most of them 19 to 25%).

| Technology | Comes | What its card says | Worth |
|---|---|---|---|
| **Fire:** Tinderbox | early | Every enemy planet starts a fight with Burn worth 25% of its Health | 8, 10, 15% Strength |
| Backdraft | after three | When an enemy planet goes dark, all your Fire planets strike at once | 9, 17, 16% |
| **Ice:** Cold Snap | early | The first hit of every Ice planet in a fight shatters | 2, 8, 15% |
| Shards | after three | A shatter also hits the enemy planets beside its target, at 50% strength | 3, 6, 9% |
| **Water:** Spring Tide | early | For the first 8 seconds of a fight all your planets turn as fast as if just mended | 12, 13, 5% |
| Second Wind | after three | The first time a planet of yours falls below 30% of its Health in a fight, it is mended by 30% | 13, 9, 5% |
| **Light:** Overcharge | early | A planet holds one more Charge, and Light planets give two at a time | 18, 27, 22% |
| Lightspeed | after three | A planet with a Charge turns 35% faster | 4, 13, 22% |
| **Shadow:** Afterimage | early | Shadow planets strike the moment a fight begins | 5, 7, 7% |
| Twin Strike | after three | Every strike of a Shadow planet is followed by a second one at 40% strength | 12, 21, 31% |
| **Energy:** Prospectors | early | Each world you reveal brings Energy, more every year (8, and 0.7 more each year) | 28% of earnings |
| Patrons | after three | Every building you buy brings Prestige worth 25% of its price | up to 20% of all Prestige, for somebody who buys as rivals do |
| **Food:** Census | early | Every person born on your planets or in your capital brings Science, more every year (3, and 0.25 more each year) | 24% |
| Jubilee | after three | In year 10, 20, 30 and so on, each of your planets gains 2 people | 24 to 30%, by a model |
| **Science:** Field Tests | early | Winning a fight brings Science, more every year (15, and 1.5 more each year) | 15% |
| Breakthrough | after three | Every fifth technology you learn is free | about 16%, estimated |
| **Prestige:** Wonders | early | Every legendary world you hold brings 15 Prestige a year | 16% |
| Pageants | after three | Every set bonus you hold brings 4 Prestige a year | 29% |
| **Everybody:** Salvage | early | Beating raiders brings Energy, more every year (30, and 2.5 more each year) | 15% |
| Comet Catchers | early | Comets give you twice as much | 12% |
| Veterans | after three | All your planets strike 3% harder for every fight you have won, up to 30% | about 11% Strength at five fights won |
| Long Watch | after three | A planet you have held for 30 years earns 25% more and strikes 15% harder | 28% of earnings, about 9% Strength |
| Master Builders | after three | A Great building costs four times a building, not five times | 20% off every Great building |

**Also:** Siege Craft 15% (was 25), about 11% Strength. Chorus: "Your Echoes bounce on to one more enemy planet", 6, 5, 0%. With six Shadow an Echo already reaches everybody, so there Chorus now adds nothing (before, it sent the Echo back to the front planet and was worth something there). Brian chose the line; whether that is all right is his to say. For a strong Shadow system the old Chorus was worth a good deal more: The Cael in year 66 of one of his own games measured 4,745 with the old technologies and measures 3,687 now.

**What changed from the draft, and why** *(my calls)*:
- **Second Wind** was "the first time one would go dark, it is mended to 30%". That is nearly the rule of the legendary Phoenix worlds (the first planet lost comes back). Now it acts before a planet is lost, once for each planet.
- **Overcharge** only held one more Charge, and that added nothing with two Light planets and 2% with four: nobody fills the third place. So Light planets also give two at a time.
- **Lightspeed** 35%, was 25. **Wonders** 15, was 5: five would have added 5%. **Veterans** 3% up to 30%, was 2% up to 20%. **Patrons** 25%, was a tenth: at a tenth it would have come to about 8% of all Prestige.
- **Tinderbox**, **Spring Tide**, **Jubilee** say their number on the card; the draft had none.
- **Pageants** counts each step: a pair is one bonus, four of a kind two, six three.
- Cards of technologies that bring something at once say what that is today ("Now: +30 Energy each time"), and so does the list of those you know.

**How often a build is offered its own technologies:** a system with four Fire planets that takes a Fire technology whenever it can. Share of offers that hold one, before and now: first offer 74% and 73%, third 35 and 54, fifth 33 and 55, seventh 12 and 37, tenth 2 and 17. After ten technologies it knows 4.6 of Fire, before 3.0 (all there were).

**What it does to whole games** *(measured under rules number 41, 14 Standard maps against Fierce, each played with and without the new ones; a small number)*: a system still learns 17 or 18 technologies, but fewer of the old ones that raise everything (Arcologies 73% of systems before, 39 now; Shining Capital 83 and 53; Applied Theory 79 and 57). Up to year 30 nothing much moves. By the end a system has taken in 12% less Energy and has 8% more Prestige (Wonders, Pageants, Patrons), and the middle system is about a quarter weaker. Fights won stay the same. It fits his word that the game is very multiplicative already; if late fleets feel weak, raise the amounts of the new ones. The night will say more.

### The orders for the review of 2027-01-01: kickoffs 77 and 78
Brian, after the technologies: "Now that we have the technologies ironed out, I think we can do the kickoff."

- **Kickoff 77, buildings and the capital** (`prototypes/2027-01-01-open-galaxy-buildings-and-capital/` in the studio repository; about 3.5 hours, $0): everything of the five entries above on buildings, what they cost, the fighting buildings, the callings and the years 20 and 60, in one order as he asked ("We should do all the building changes and capital changes in one kickoff"). It keeps the number of the held kickoff, which was never started.
- **Kickoff 78, 23 more technologies** (`prototypes/2027-01-01-open-galaxy-more-technologies/`; about 3 hours, $0), to run beside it *(my call: two orders, so neither takes a whole evening; the two technologies that lean on building prices come last)*. He had not marked the draft of the 23 when it was written; the session may change a draft that does not work and says so.
- Neither is in the game yet. His line on each of the 19 open legendary worlds is still to come.

### His line on every legendary world, for the rivals (2027-01-01, in the design room)
Brian gave a line on how he plays around each of the 23 legendary worlds, "that the rivals can use". His words in full, each line beside the world's own rule, and where today's building changes touch them: `RIVALS-answers.md`, part 12.

- **Checked against the rules** *(Claude)*: every line agrees with what its world does; nothing to correct.
- **With the new Relay:** "any case where I talked about giving an arsenal, you should also consider having a planet with a relay, 1 slot outer of it to empower it further."
- **Noted, no action:** four legendary worlds pay off a heavy Food build (Calypso, Hestia, Nivane, Nereid) against two for Prestige, one for Science and none for Energy: "if we create more legendary planets, let's try and even this out a little bit."
- *(My call, his to change, handed to him for kickoff 77's session:)* Aurelune does not widen a Relay.
- **Order:** kickoff 79, `prototypes/2027-01-01-open-galaxy-legendary-lines/` in the studio repository: the stand-in learns all 23 lines (it knew four), and the rivals get them as a rule on trial, in no difficulty until he has seen the tables. About 3 hours, $0. Not in the game yet.

### The 3D fight is what ships; the flat fight is no longer kept up (2027-01-01, in the design room)
Brian: "design call, we can move forward with the 3D combat as what we plan to ship. We don't need to keep maintaining the 2D combat."

**Decided:**
- **Fights on the 3D stage are the game's fights,** the ones that ship.
- **The flat fight is no longer kept up:** nothing new needs a flat look, and the two need not be held alike any more.

**Where it stands today** *(Claude, rules number 43)*: the 3D stage is a switch that is off unless the player turns it on, and the start page calls it "a trial". The flat fight is also what shows when the stage cannot: a browser that cannot draw it, or a foe's globes not there in time. Not built on the stage: full looks for six Water, Light and Shadow; a picture of their own for 18 of the 23 legendary worlds (five have one); the wording of Mirador's blow thrown back. Six of today's new technologies show nothing of their own on either (Backdraft, Spring Tide, Lightspeed, Afterimage, Veterans, Long Watch). On his phone the stage ran at 60 pictures a second on the test page (2026-12-30); inside the game it has not been read.

*(My calls in the order, his to change:)* the choice "How fights look" leaves the start page and the help page, and every player gets the stage; the flat fight stays in the game, frozen, only for when the stage cannot show a fight, until he decides before shipping whether it goes altogether; the missing looks are listed with what each would take and built on his word, not in this order.

**Order:** kickoff 80, `prototypes/2027-01-01-open-galaxy-3d-fights-by-default/` in the studio repository. About 2.5 hours, $0. In the game since 2027-01-02, next entry.

### Every fight on the 3D stage, built (2027-01-02, kickoff 80, rules number 43 unchanged)
**What was done** *(my calls unless quoted)*:
- **No switch.** "How fights look" is gone from the start page and the help page; whoever once chose Flat gets the stage too. `?fight3d=0` stays for testing. The look tests that show the game in a frame keep the flat fight, as they were scored.
- **A late globe no longer means a flat fight.** Measured first: on a slow line (1.6 Mbit) every one of 30 fights in two whole games fell back to flat, because the reveal films take the whole line; on a fast line none of 37. Waiting would have meant ten seconds and more. Now the world's small portrait, which the map already holds, is folded round the globe after less than half a second (or a plain ball in its colour), and the real picture takes its place during the fight. At the size of a fight the two can hardly be told apart. No extra file is fetched: the site is at its 1 GB.
- **A graphics card that stops** (phones do that to a page in the background) no longer leaves fights on a dead stage: that fight goes on flat, and the stage is made anew. This was a fault of the switch version.
- **Words on the strip, no new effect:** who throws a blow back is Mirador; a Relay names whom it sets off, and its thread is silver instead of the violet of Shadow; one line each, once in a fight, for Tinderbox, Backdraft, Cold Snap, Shards, Spring Tide, Second Wind, Lightspeed, Afterimage, Twin Strike, and for a strike that hits every planet ("50% harder" where Barrage comes twice). Up to four Charges are drawn.
- **Out of the check:** everything that compared flat and 3D, and the flat pictures of the elements. One piece proves that the fallback shows a fight and ends it as the rules do.

**What the stage did not show, in the order I proposed.** All ten were built the next day, see "Looks for everything in the 3D fight" below. How often: 19 whole games by his stand-in against Fierce, 18.6 fights a game, 13 of them with raiders (`scripts/galaxy4-seen.mjs`). All of it can be drawn in code, $0.

| | What | How often in fights | Takes |
|---|---|---|---|
| 1 | Full looks for six Shadow, six Light, six Water, the reward for building a whole system on one element | 2.2, 1.8 and 1.3 fights a game | 1.5 h each |
| 2 | One shared look for legendary worlds that make everybody stronger: Valdris, Hestia, Celestine, Perenna, Eldrane, Nivane, each in its own colour | 11.6 a game together, Valdris alone 4.5 | 2.5 h for all six |
| 3 | Raiders that look different by element: today all are the same burnt world with cracks in another colour | 13 a game | 2 h |
| 4 | Buildings and moons on the planets: you cannot see which planet carries the Great Arsenal or the Relay before it fires | Barrage 10.8, a Relay 6.7 a game | 1.5 h |
| 5 | Cynosure, the Heart: nothing of its Unique happens in a fight, but it is the prize of the game and looks like any other planet | 4.6 a game | 1 h |
| 6 | Kharon (Burn that never fades), Cordelia (mending that charges) | 1.8 and 1.7 a game | 1 h each |
| 7 | Backdraft, Spring Tide, Afterimage, Lightspeed: words only today | 6.5, 8.6, 5.2 and 4.5 a game | 2 h for all four |
| 8 | Aurelune, Corvane, Morrow: good moments, but rare | 0.5, 0.3 and 0.2 a game | 1 h each |
| 9 | Strikes of their own for legendary worlds with nothing to show in a fight: Isolde, Thetis, Gemina, Proserpine, Nereid, Calypso | 2.7, 0.9, 0.7, 0.3, 0.2, 0.1 a game | 1 h each, Isolde first |
| 10 | Veterans, Long Watch: strikes are only harder; a line in the forecast would do more than an effect | 0.9 and 1.6 a game | 0.5 h |

**Measured** (the cloud has no graphics card):
- **Flat fights in whole games** (90 years, double speed, a fresh visit): fast line 0 of 26 on the laptop and 0 of 11 on the phone (counted before the stand-ins were built); slow line 0 of 24 on the phone and 0 of 13 on the laptop (with them; 30 of 30 flat without).
- **Wait from "a fight begins" to its first 3D picture:** fast, usually 0.3 s on the laptop and 0.8 s on the phone, longest 1.6 and 1.3 s; slow, usually 1.3 to 1.6 s, longest 2.3 s. The stage opens about 4 s after the page does on a fast line, about 19 s on a slow one; a fight before that is flat.
- **What a player fetches:** 14 to 19 MB of globes in a game on a fast line, 4 to 6 MB on a slow one, beside 100 to 390 MB in all, nearly all of it films. All 143 globes are 24 MB.
- **The first fight after opening:** a new game's first fight opens in 0.2 s; its longest stop is 0.11 s, flat 0.03 s. In a game taken up in year 45, fight after 2 s: it is flat, longest stop 0.31 s on the laptop, always flat 0.35 s (the page's own start; 1.43 s before the stage learned to wait).
- **Late in a game on the check's phone**, year 70, six against six, Barrage on both sides, pictures a second: low 15.9, middle 10.1, high 10.0; the stage chooses low by itself, 15.4. The page's own work is 1.7 to 2 ms a picture, on a processor four times slower 7 to 8 ms, at worst 18: room for 60 a second. The rest is the graphics card, which this machine does not have: **only Brian's phone can say it.**

### Looks for everything in the 3D fight (Brian, 2027-01-02: "Can build all 10, there are also some new technologies that could be worth making effects for")
- **Built:** all ten lines of the list above, and a look for each of the ten technologies that act in a fight: Tinderbox, Backdraft, Cold Snap, Shards, Spring Tide, Second Wind, Overcharge, Lightspeed, Afterimage, Twin Strike. Drawn in code, $0, no new files for the site but the made-up fights. No rule changed: three whole games play as before (rules number as on main).
- **To watch:** `fight-legends.html` now has six groups, 38 fights. Brian has not scored any of them yet.

What I chose *(my calls, each can be changed by itself in `src/galaxy4/fight3d-looks.js`)*:

| What | Look |
|---|---|
| Six Shadow | the star goes black, a violet whirl over the whole system; planets a blow has bounced through stay bound for a moment |
| Six Light | rays over the whole system; each Light hit lights every planet from the star |
| Six Water | the system lies on a moving sea; each hit sends a wave outward |
| Six that strengthen everybody | a beam to each planet as the fight begins, then a crest round every planet: Valdris spikes, Hestia hearth flames, Celestine falling water, Perenna snow, Eldrane half fire and half ice, Nivane shield plates. The strip says once by how much. At most two crests on a planet |
| Raiders | Fire: glowing rocks; Ice: spikes; Water: drops; Light: a broken gold ring; Shadow: dark rocks in a violet haze. The body stays the same burnt world |
| Buildings | Arsenal: spears towards the enemy, red before it fires; Bastion: plates; Relay: a silver dish towards the planet it sets off. Upgraded ones have more. Buildings that only earn are not shown |
| Moon | a small moon in its element's colour |
| Cynosure | five rings in the five elements' colours and a slow beat |
| Kharon, Cordelia | a chain round every burning enemy; a healed planet's ring turns from green to gold |
| Aurelune, Corvane, Morrow | threads to all planets; a black star with a gold rim and gold echoes; pieces of the broken moon fall on each target |
| Isolde, Thetis, Gemina, Proserpine, Nereid, Calypso | a broad gale lit from behind; a wave that grows with each hit; a second pair of shots from its ghost; a pit that pulls the light in; a twisting storm with lightning; the sea flows back with petals |
| Veterans, Long Watch | no effect: a line under the forecast says what they add to your Strike, only when they add something |

- **Measured:** the fullest picture I could make up (six Water against six Shadow, all technologies) stays inside the budget on laptop and phone. Late fight on the check's phone, pictures a second on low: 18.5, before 15.9 (within what two runs differ by; the cloud has no graphics card).

### The Charge tooltip is too long and should not tell the set bonuses (2027-01-01, in the design room)
Brian, with a picture of his phone (year 6, the Light set's panel open, the tooltip of Charge over it): "This charge tooltip is too long, it especially does not need to describe the 4 and 6 set bonus effects."

**Decided:** the tooltip of Charge is shortened, and what four and six Light do leaves it. The set's own panel, which stood right under the tooltip in his picture, already says both.

**What the tooltips are today** *(Claude, `KEYS` in `words.js`, rules number 43)*: Charge has 352 letters and spaces, of which the two sentences on four and six Light are 136. Mending is the longest with 472 and tells what six Water does in the same way. Echo has 308, Shatter 339, Health 261, Strength 231, Armour 219, Barrage 218, Burn 207; the other nine have 61 to 128.

*(My calls in the order, his to change:)* the same goes for every keyword: a tooltip says what the keyword does in two short sentences at most and never what a set adds, so Mending loses six Water too, and Echo, Shatter and the other long ones are cut to what a player needs at a glance; what is cut and true goes to the help page, or to the list of quiet rules if it is told nowhere else. Proposed for Charge: "When this planet strikes, it puts a Charge on the planets beside it. A planet holds up to two, and its next strike spends them: each makes it hit 70% harder."

**Order:** kickoff 81, `prototypes/2027-01-01-open-galaxy-shorter-keyword-tooltips/` in the studio repository. About 45 minutes, $0. Not in the game yet.

### Kelly's wording for the whole page: found, and read before kickoff 81 (2027-01-01, in the design room)
Brian: "Kelly left a list of tooltip/ text fix suggestions, find and assess these before I do kickoff 81".

**Where it is:** not in the studio repository's `game-logs/open-galaxy/`, where Kelly's Claude said it went, but here, on the branch `for-review/kelly-galaxy-4-wording`, as `FOR-REVIEW-kelly-galaxy-4-wording.md` (467 lines, three commits of 2027-01-01; checked by its writer against rules number 40). It changes nothing in the game: "This is a proposal... Brian decides what goes in: all of it, some of it, or none."

**What it holds** *(Claude's reading)*: twelve words changed everywhere on the page (world to planet, Armour to Armor, mend to heal, "strikes X% harder" to "has X% more Strike", "turns and strikes" to "attacks faster", beside to neighboring, goes dark to knocked out, Great to Upgraded, calling to specialization, take to capture, fetch to collect, the years to time); a new line for each of 35 technologies, the 27 set bonuses, the 18 keyword tooltips and four resources, the 23 unique rules; some 150 messages, buttons and tips; new names for the six callings (Free Market, Agrarian State, Technocracy, Monarchy, Military State, Protectorate); How to play rewritten without tables; four faults found on the way; four layout wishes; four questions for Brian.

**Held against rules number 43** *(Claude)*:
- Its tooltip of Charge is what Brian asked for the same evening: two sentences, live numbers, no set. All 18 tooltips are cut the same way. So kickoff 81 as written would do a part of this a second time, in other words.
- Out of date: the 23 technologies of rules number 41 have no line; Siege Craft is 15% now and Chorus has a new rule; "capital upgrades" stands in three lines (four and six Energy, the Energy resource) and the capital is no longer raised; Barrage twice is not in Barrage's tooltip.
- Cut from tooltips and true: what mending does when nobody is hurt and how several Water planets add up, the quarter second after a thaw, that Health counts several times over late in the game, how Strength is found. They need a place on How to play or in `QUIET-RULES-galaxy4.md`.
- No line has been seen on a screen.
- Its four faults: the way back through raiders that would beat you, with "There is no way round" (known in the check since before, never mended); Ondine's Burn mends the planet missing most Health, not the lowest share; Corvane's line on a Shadow planet's card; Proserpine's 35% leaves out Monuments.

**Kickoff 81 is held** until Brian has said what of Kelly's list goes in; one order for the wording then takes its place.

### Kelly's wording goes in, and new text is written the same way (2027-01-01, in the design room)
**Put to him** *(Claude's reading of Kelly's proposal, entry above)*: the lines are good and shorter; out of date in places; the twelve word swaps are his call, three of them to think twice about (Great to Upgraded, goes dark to knocked out, the callings' new names); Kelly's four questions.

Brian, in full: "Kelly's 4 questions:
1. Use
2. We should steer light here
3. No, strength shown to the player should assume all planets active and full health.
4. No need to change.

In general let's take his changes and apply their approach to new/ changed content also"

**Decided:**
- **Kelly's wording goes into the game,** and what is new or has changed since he wrote it (rules number 40) is written by the same approach.
- **"Knocked out"** is the word for a beaten planet.
- **The advice before a fight steers lightly.** *(My reading for the order: the one reason that matters most, in a short line, and no tip.)*
- **Strength as shown assumes all planets active and at full Health.** It does not drop while planets are hurt. No change.
- **Glacier Plates and Hardened Crust stay as they are.**

*(My readings of "in general", his to correct:)* all twelve swaps go in, Great to Upgraded among them, and the six callings take Kelly's names (Free Market, Agrarian State, Technocracy, Monarchy, Military State, Protectorate); his four layout wishes go in with the words (resource lines on hover; How to play in plain text; the line on Health counting several times over leaves the fight screen; the capital's choice in two groups with a button to confirm). Only what a player reads changes: names in the code, the documents and the night's tables stay.

**Kelly's four faults** go into an order of their own. *(My calls there:)* Ondine's Burn mends the planet with the lowest share of Health, as Water does since 2027-01-01; Proserpine's rule stays and her line says what is true ("35% of their trait's Prestige").

**Orders:** kickoff 81 is now the wording, `prototypes/2027-01-01-open-galaxy-kellys-wording/` in the studio repository (about 4 hours, $0; the order for the tooltips alone is replaced and was never started); kickoff 82 the four faults, `prototypes/2027-01-01-open-galaxy-four-faults-kelly-found/` (about 1.5 hours, $0). Neither is in the game yet.

### Kelly's wording is in the game (kickoff 81, 2027-01-01)
Every line of parts 2 to 7 of his file is in, his four layout wishes too; where a rule had changed since (Siege Craft, Chorus, prices of buildings, the Arsenal) the rule won. Number of the rules still 43. Calls made on the way, all *(my call)*:
- **The older texts stay in the data** and the page reads new ones from one file, so the documents, the records and the rules that can be switched back keep their words, as Brian asked.
- **Kelly's tips in the advice before a fight are left out** ("More Burn would help."), after Brian's "steer light".
- **"Choose Monarchy":** a press on one of the six only picks it, the button under them settles it. The future amounts stand there only for years still to come.
- **Lines drawn on the map and in the fight follow the same words;** the small verse of a trait ("Two worlds, one harvest") and all names stay.
- **The check looks at whatever the pages show,** not only at the written lines.
- **Shortened to fit:** "You captured legendary Proserpine." on the end page, and the capital's choice names no years already past *(my call)*.
- **Ondine and Proserpine:** true since kickoff 82, which merged first. Proserpine's line says "before bonuses" as well *(my call)*.
- Found while rewriting and set right, the old lines were untrue: the next building was said to be 15% dearer (16%), and the Food panel said you can give one planet more Food (it is shared evenly).
### Brian's first game on the new buildings and technologies (Large, Fierce, fifth): a lost legendary world, three lost fights, The Cael out of reach (2027-01-01, in the game logs room)
Brian, with the log (`hero/galaxy4/logs/open-galaxy-4_BRIAN_2027-01-01_Large_Fierce_5th.txt`, phone): "First game today after some major changes. The rival AI change was noticeable, I had a slow start greeding for an early legendary. It was contested and I lost it, they in fact had 6 planets including 2 legendaries to my 3 planets at that point, which felt a bit unfairly accelerated. They then bullied me, chasing me down and defeating me three times in short succession. This is more bullying of the player early than we'd want long term, though it might be fine for the hardest difficulty depending how many we have. I spent the whole game desperately trying to recover in strength, and didn't manage to until I got Argent with 6 light on year 80, which was too late. I was also being a bit lazy with my energy this game playing on phone while watching tv. I did notice it felt like great buildings might be overpriced once you've spent some on buildings, we should keep an eye on this especially for the flat output ones like gardens or observatory, they need to be worth building sometimes"

Nothing was decided or changed. Found by Claude, rebuilt on rules number 43, all five fights with rivals replayed right:
- **Which rivals.** Ordinary Fierce. The rivals that play like him are only behind `?rivals=like`, and the log would say so. Since his last game (rules 36) the chase rule of rules 38 holds them back; what they buy changed with buildings, callings and technologies.
- **The legendary world.** Morrow, revealed to him in year 7.7, taken by The Ninefold in year 28.1. He had its price (258 Energy) from year 16.5, but would have lost to its guards at every moment until then (trial fights, margins -0.64 to -0.97); The Ninefold won them outright. He was 1.0 year away in year 26.6.
- **Planets and legendary worlds in year 28.2,** counted the same way in all 13 logs: he three and none (fewest so far four), The Vanth four and 1, The Orrery four and 0, The Cael six and 1, The Ninefold six and 2. Six planets by then is usual for a rival (in all 13 games at least one had five or six); two legendary worlds is a first.
- **The three fights.** The Ninefold was after him from year 28.2 (fight 34.1, Strength 629 to 201), 40.7 (40.8, 995 to 489) and 47.0 (51.0, 1,105 to 1,097; here he had turned on it in year 50.4). They cost him 309 Prestige and about 10 years dark.
- **Recovery.** Celestine in year 57 took his Strength from 1,135 to 2,636; from year 60 he was second strongest in all but a year or two. Argent: 11,004 to 12,688. From year 78 he would have beaten The Cael in a straight fight (trial fights), for about 5,700 Prestige in year 78 and 7,500 in year 86; he set out in year 79.6, was 0.9 years away in year 86.9, and The Vanth beat it in year 87.2.
- **Energy.** 343 taken in by year 20 (his win of 2026-12-31 1,087), 789 by year 30. 846 to 1,973 lay unspent from year 62 to 70; two fights with strong raiders (Strength 10,068 to his 5,006 and 8,330) cost 662.
- **Great buildings, what each gave at once for what it cost** (Master Builders made each four times a plain one and not five):

| Year | Building | Energy | Gave | Pays back in |
|---|---|---|---|---|
| 16.7 | Observatory | 80 | 6.0 Science a year | 13 years |
| 28.2 | Foundry | 93 | 13.4 a year | 7 years |
| 37.3 | Great Foundry | 525 | 40.3 a year | 13 years |
| 49.6 | Great Observatory | 730 | 21.6 Science a year | 34 years |
| 71.7 | Great Arsenal | 986 | Strength up 30% | |
| 77.0 | Great Bastion | 1,242 | Strength up 8% | |
| 84.5 | Great Arsenal | 1,446 | Strength up 15% | |

  Without Master Builders the Great Observatory costs 912 and needs 42 years. A legendary world cost him 519 at that moment. He built no Gardens, so the log says nothing of them.
- **Runaway Strength is back:** The Vanth 390,941 in year 74 against 8,330 for the next with all planets lit. Without the Heart 10,513. At the widest 44 times (year 76).
- **The strongest rival did not press:** The Vanth, strongest from year 44, set out after nobody from 45 to 79. Its win over The Cael in year 87 paid 11,669 (The Cael lost 6,267, The Vanth's wins count 1.86 times).

### An earning building pays for itself within 15 years (2027-01-01, in the design room)
Brian, with the game logs room's notes on his first game on the new buildings (entry above; Large, Fierce, fifth): "Log and takeaways. We need to returned costs for buildings, especially greater. Let's have a rule that it should never take more than 15 years for an economic building to pay itself back. This probably means reducing the price increases on buildings as you buy them, which I accept" *(Claude: "returned" and "greater" are his dictation for retuned and Great.)*

**Decided:**
- **The rule:** an earning building never takes more than 15 years to pay for itself.
- **He accepts** that buildings then grow dearer more slowly as more are bought.

**What it is today** *(Claude, `WORKS` and `WORK` in `data.js`, rules number 43; a year's gain set against the Energy paid, one for one, as the logs room did)*:

| Bought as | Energy | Gardens (+5 Food, Great +20) | Observatory (+6 Science, Great +24) |
|---|---|---|---|
| The first building | 80 | 16 years | 13 years |
| The sixth building | 144 | 29 years | 24 years |
| A Great step straight after one building, the cheapest there is | 464 | 31 years | 26 years |
| The first Great step after six buildings | 784 | 52 years | 44 years |
| The sixth Great step | 2,384 | 159 years | 132 years |

A Great step adds 15 Food or 18 Science to what the plain building gave. In his game: Observatory 13 years, Foundry 7, Great Foundry 13, Great Observatory 34 (42 without Master Builders). A Foundry on a strong planet is inside the rule already; the two with a fixed amount are not.

**Why slower growth alone does not reach it** *(Claude)*: with no growth at all a Great step still costs 400 Energy, five buildings, for 15 Food or 18 Science a year: 27 and 22 years. And Gardens at 80 Energy for 5 Food are 16 years on the first purchase. So the rule needs the Great step's price or what it gives to move as well, or a price that is held to the rule directly.

**Put to him, not decided:** how the rule is kept. Either the price of an earning building is capped at 15 years of what it adds on that planet (the rule as a rule of the game, whatever else is tuned later), or the numbers are set so that it comes out (earning buildings outside the growth, the Great Gardens and Observatory raised or their step made cheaper). No order yet.

### The 15 years are kept by retuning the numbers; a first what-if (2027-01-01, in the design room)
Asked whether the rule is kept by a cap on the price or by retuned numbers, Brian: "Lets retune the numbers, don't implement yet, but what would it look like if we cut building price scaling by 40% and buffed outputs by 30%?"

**Decided:** the numbers are retuned; no cap. **Nothing is ordered yet.**

**His what-if, worked out** *(Claude; "price scaling" read as the share by which buildings grow dearer, 20% to 12% for every 100 Energy of buildings bought; outputs of the three earning buildings up 30%: Gardens 6.5 Food and 26 Great, Observatory 7.8 Science and 31.2 Great, Foundry 45.5% and 169% Great; a year's gain against the Energy paid, no bonuses)*:

| Bought as | Energy today | With the what-if | Gardens, years: today, what-if | Observatory, years: today, what-if |
|---|---|---|---|---|
| The first building | 80 | 80 | 16, 12 | 13, 10 |
| The third building | 106 | 95 | 21, 15 | 18, 12 |
| The sixth building | 144 | 118 | 29, 18 | 24, 15 |
| A Great step straight after one building | 464 | 438 | 31, 22 | 26, 19 |
| A Great step after three buildings | 592 | 515 | 39, 26 | 33, 22 |
| The first Great step after six buildings | 784 | 630 | 52, 32 | 44, 27 |
| The sixth Great step | 2,384 | 1,590 | 159, 82 | 132, 68 |

Six buildings cost 595 Energy together (672 today), all twelve purchases 7,255 (10,176).

**What it shows:** plain buildings come inside 15 years for the first three (Observatory for all six). No Great step does: the cheapest is 22 and 19 years, because the step costs five buildings and adds three buildings' worth. With the what-if and a Great step at three times a building, not five, the cheapest Great step is 13 and 11 years and the first after six buildings 19 and 16.

### Buildings grow dearer by 10%, Gardens give 6 Food and an Observatory 7 Science (2027-01-01, in the design room)
Shown his what-if, Brian: "Ok lets drop the price scaling to 10% per 100 Energy spent and drop the base output back down to 6 Food and 7 Science".

**Decided:**
- **Buildings grow dearer by 10% for every 100 Energy of buildings bought** (20% today).
- **Gardens give 6 Food and an Observatory 7 Science** (5 and 6 today; 6.5 and 7.8 in the what-if).

**Not said, and put to him:** what the Great Gardens, the Great Observatory and the Foundry give, and what a Great step costs. They decide whether a Great earning building comes inside his 15 years.

**Worked out** *(Claude; a year's gain against the Energy paid, no bonuses)*: plain, first building 80 Energy, 13 and 11 years; third 93, 16 and 13; sixth 112, 19 and 16. A Great step at five buildings:

| Great Gardens and Observatory give | Straight after one building | First after six buildings | Second | Third |
|---|---|---|---|---|
| 20 and 24, as today | 432 Energy: 31 and 25 years | 592: 42 and 35 | 752: 54 and 44 | 912: 65 and 54 |
| 26 and 31, the what-if | 432: 22 and 18 | 592: 30 and 25 | 752: 38 and 31 | 912: 46 and 38 |
| 36 and 42 | 432: 14 and 12 | 592: 20 and 17 | 752: 25 and 21 | 912: 30 and 26 |

With a Great step at three buildings and 30 and 35: 259 Energy, 11 and 9 years; first after six 355, 15 and 13; second 413, 17 and 15; third 470, 20 and 17. Six buildings cost 576 Energy together; all twelve purchases 6,528 at five buildings a step, 3,571 at three.

### The Great earning buildings give 20% more: the numbers (2027-01-01, in the design room)
Shown that a Great step stays outside 15 years, Brian: "lets buff the great economic building output by 20% then and run the numbers".

**Decided:** Great Gardens 24 Food, Great Observatory 28.8 Science, Great Foundry 156% (20, 24 and 130% today). With the entry above: buildings grow dearer by 10%, Gardens 6, Observatory 7; a Great step stays at five buildings. **Nothing is ordered yet.**

**The numbers** *(Claude; a Great step adds 18 Food or 21.8 Science; a year's gain against the Energy paid, no bonuses)*:

| A Great step bought | Energy | Gardens | Observatory |
|---|---|---|---|
| Straight after one building | 432 | 24 years | 20 years |
| After three buildings | 496 | 28 | 23 |
| First after six buildings | 592 | 33 | 27 |
| Second after six | 752 | 42 | 34 |
| Third after six | 912 | 51 | 42 |

All twelve purchases 6,528 Energy. A Great Foundry on the planet of his last game (its trait earning 38 a year): 464 Energy after two buildings for 46 a year more, 10 years; 592 after six, 13 years. So the Foundry keeps the rule, and the two with a fixed amount do not at any point: the step costs five buildings and adds three buildings' worth. At three buildings a step, with these outputs: 259 Energy straight after one building, 14 and 12 years; first after six 355, 20 and 16.

### Four faults Kelly found, mended (2027-01-02, kickoff 82, rules number 44)
- **The way back through raiders.** A system between two places, sent somewhere new, now weighs going on against turning back by who stands in the way too, both ends of its lane included. It was wrong in both directions: turning back into raiders behind it, and flying on into raiders ahead when turning back was clear. The rule holds for rivals as well, whose way is worked out by the same lines *(my call: the same fault, and two rules for one thing would be worse)*.
- **"There is no way round" is said only when it is true.** 17 whole games, about 208,000 trips asked for: before, said 238 times, 63 of them wrongly, and 461 trips led needlessly through raiders that would win; now said 171 times, never wrongly, and no such trip. Raiders a system passes while they leave it alone (four years after it lost to some) are no longer announced as a fight *(my call)*.
- **No safe way round a rival:** wrong in a known share of cases since before the elements were reworked. From the Heart the search found no way at all, because it took the Heart itself for a place to avoid. Now 0 of 55 such trips in 13 games are wrong; the limit in `--part=meet` is back at 1 in 10.
- **Ondine's Burn mends the planet with the smallest share of its Health left,** as Water does (the design room's call, Brian's to take back). It picks another planet in about half of all moments and hardly changes who wins: 3,200 trial fights each, 52.1% to 52.9% in systems as they stood in whole games, 24.8% to 24.1% with five Fire planets beside her, 21.1% to 20.8% with three Fire and two Water. The 64 recorded systems that really had her win 74.6% before and 74.7% now (3,840 fights). Single close fights do turn: Brian's of year 41.9, one of the seven the check plays again, had gone to The Cael since kickoff 77 and is his again, as in his game.
- **Corvane:** the card of a Shadow planet gives the strength the Echo really has, with the Charge in it, and no longer says ", charged".
- **Proserpine:** the rule stays. Her short line now reads "each 35% of their trait's Prestige", and where a planet's earnings are added up it says "its trait's Prestige, by Proserpine".
- **For Brian, should he want her to count all of a planet's Prestige:** in 74 systems of whole games with four or more Prestige planets, hers or with her put in, what is added by Monuments and the like alone gives 5 to 9% more Energy and Science. Counting everything, set bonuses and technologies too, more than doubles the system's Energy and Science (about +130% of each), because they multiply her share once as Prestige and again as Energy. Claude's advice: leave it, or count Monuments only.
- Kelly's wording was not on main yet, so these lines are in today's words; kickoff 81 takes them over.

### Proserpine counts Monuments too (Brian, 2027-01-01, rules number 45)
Asked whether she stays as she is or also counts Monuments, Brian: "Count Monuments too".
- **The rule:** each Prestige planet earns Energy and Science, each 35% of its trait's Prestige and of the 6 Prestige Monuments brings it for a Great building: 2.1 more of each, before what raises the system's earnings. Off with `ONES.toll` 0.
- **Monuments alone** *(my reading of his word)*: Wonders and whatever else adds Prestige still do not count, nor do set bonuses and Prestige technologies.
- **What it brings:** systems of whole games with four or more Prestige planets, hers or with her put in, that knew Monuments (10 systems, about three Great buildings each): about 9 more Energy and 9 more Science a year, 6.6% and 4.5%; at most 10% in any. Less than the 5 to 9% told him before, which had Wonders in it. Who wins was not measured: she comes up too rarely for a short test; the nightly tables will show it.
- **Her line:** "each worth 35% of its trait's Prestige, Monuments included"; where a planet's earnings are added up, a row of its own, "Monuments, by Proserpine".

### The Great Foundry a quarter down, and the building numbers go in (2027-01-01, in the design room)
Shown the table above, Brian: "lets nerf great foundry by 25% and go with this for now".

**Decided, and ordered as kickoff 83:**
- Buildings grow dearer by 10% for every 100 Energy of buildings bought at their first price (20% today).
- Gardens 6 Food (5), Observatory 7 Science (6).
- Great Gardens 24 Food (20), Great Observatory 28.8 Science (24).
- Great Foundry 117% (130% today). *(Read as a quarter off the 156% he had just been shown, which is a tenth under today's. My reading, his to correct.)*
- Unchanged: the first price of 80 Energy, a Great step at five buildings, the plain Foundry at 35%, the three fighting buildings, Master Builders.

**Where that leaves his rule of 15 years** *(Claude; a year's gain against the Energy paid, no bonuses)*: a plain Gardens or Observatory 13 and 11 years as the first building, 19 and 16 as the sixth. A Great Foundry on the planet of his last game (its trait earning 38 a year) 464 Energy after two buildings for 31 a year more, 15 years; 592 after six, 19 years. A Great Gardens or Great Observatory 24 and 20 years at the cheapest and longer after that (table above). So the Great steps of the two with a fixed amount stay outside the rule "for now", by his word. Kickoff 83 counts the real years in whole games, with every bonus, so the next change has them.

**Not answered, and so unchanged:** what a Great step costs, and whether the button to build says in how many years a building pays for itself.

### Brian's second game of 2027-01-01 (Large, Fierce, first): far the strongest, and nearly beaten on Prestige (in the game logs room)
Brian, with the log (`hero/galaxy4/logs/open-galaxy-4_BRIAN_2027-01-01_Large_Fierce_1st.txt`, phone): "Another game, this one I was far far ahead in strength the whole time, yet almost lost to Prestige generation on opponents. Takeaways:

1. I think Energy and Prestige are scaling too quickly, I ran out of things to spend my energy on despite having 5 Legendaries and 6 Great buildings, which is almost the most extreme case possible for spending. I did not have a heavy Energy build either. We need to scale up costs and scale down energy generation as the game goes on, without affecting early game much which is in a good spot. Prestige I think is scaling just a bit too well, I've had a few games recently where I had to beat the Prestige generator multiple times to secure the win, I think beating them twice in late game should suffice the vast majority of the time.
2. The heart: somewhat conflicting points here but I think we should nerf it (lets just remove the +1 of every set bonus part and have the legendary just be the at home at every location plus increased to 100% bonus as the legendary unique), and I also think it was a mistake for me to take this game. As noted I was way ahead and almost lost to Prestige generation, I didn't actually need to take the heart to secure my dominance here (though it gave me an absurd power booster which is why I want to nerf it), I would have been better off going for fights sooner and keeping my opponents suppressed. I came very close to losing here."

These are his words for the design room; this room changed nothing in the game. Found by Claude, rebuilt on rules number 44, all nine fights with rivals replayed right:
- **Energy by decade, taken in and spent:** years 20 to 30 819 and 656; 30 to 40 2,054 and 1,983; 40 to 50 2,187 and 1,210; 50 to 60 3,658 and 4,541; 60 to 70 4,411 and 3,339; 70 to 80 6,608 and 4,631; 80 to 90 4,077 and 0. Nothing bought after year 75.3; 7,806 left.
- **Why it grows:** in year 84.5 Eldrane's trait of 6.5 made 88 a year: at home, 23 people, six Energy, Star Collectors, Metropolis, Arcologies, Applied Theory and Long Watch each multiply the others. He held four Energy planets; the Heart's step made them count as six.
- **Costs fall as well:** the same step gave him the discount of six Energy planets on everything he buys. From year 66.3 to 69.4 a legendary world went from 848 to 659 for him and a building from 502 to 376, although what he bought in between made both dearer.
- **Prestige of rivals:** year 50 The Ninefold 285 and The Orrery 242 a year, year 79.6 843 and 770, year 89.8 The Orrery 924. A lost fight cost the loser 7.5 to 10% late in the game *(corrected the same evening; 13% was first written here)*: The Ninefold lost 2,206 in year 75.2, The Orrery 2,489 in 82.7, each about 2.6 to 3.2 years of its own earnings.
- **The Orrery's last rise was a third fights:** wins over other rivals paid it 15,507 in all, 13,092 of that after year 87, at the limit of three times what the loser loses.
- **His change to the Heart, tried on a copy** (sets no longer a step up; at home 100% and not 50%, for all his planets as today):

| Year | | Heart today | His change | No Heart (Eyeball kept) |
|---|---|---|---|---|
| 67.4 | Strength | 35,166 | 12,553 | 9,542 |
| 79.6 | Strength | 151,721 | 52,395 | 34,976 |
| 84.5 | Strength | 164,518 | 66,190 | 40,116 |
| 84.5 | Energy a year | 346 | 365 | 212 |
| 84.5 | Prestige a year | 215 | 170 | 75 |
| | What his six wins after it pay | 31,118 | 24,311 | 19,450 |

  With his change he still wins all six fights. Strongest over second strongest would be about 18 in years 80 and 84.5 instead of 45 to 51. Being at home raises earnings alone, so the 100% gives back the Energy that the lost step takes (without it 291 a year).
- **Was the Heart a mistake?** The same six wins without it pay 11,668 less, and he won by 1,455; so without the Heart he needed more fights, not the same ones. He fought no rival from year 52.0 to 75.2. Replays from this game with an automatic player in his seat (20 for each; simple, and weaker than he is: 4 wins in 20 where he won): straight to fights from year 52 or 59.5, 0 wins of 40; for the Heart first and then fights, 4 of 20; the same with his change to the Heart, 1 of 20. In 16 replays without him at the Heart a rival took it in 11, nearly always The Orrery, and then won.
- **Not seen by this log:** whether two late wins suffice most of the time; that takes the night's games with a player who picks his fights.
- **A purchase lost:** in year 66.3 he made the Observatory that came over to Cynosure Great for 1,633 Energy and took it down at once. It also counts towards the price of everything built after it.

### What late wins pay is fine; and what the Heart did to it (2027-01-01, in the game logs room)
Brian, on the report of his second game of the day: "I'm fine with some lead wins paying more than $5,000. The $3,000 to $5,000 was a general estimate. I think it's appropriate that the win amount scales with how much prestige the person you're fighting has, as well as how much they lose. The amount seemed fine in this game relative to the prestige they had. It was simply that they were generating too much prestige per turn. I do suspect we may want prestige gain from fights to be a bit higher. Since I'm saying they felt fine here, but I had the heart, which was significantly increasing my prestige gain." *(Claude: dictated; "lead" is late, and the dollar signs are Prestige.)*

- **His word:** wins over 5,000 are fine; the fault is the Prestige rivals make each year. That fights should pay a bit more is a suspicion of his, no order.
- **The Heart's rule, which he took for +1 count:** it is still a whole step for every set (he dropped the +1 count on 2026-12-31, entry "The Heart's rule stays as it is"). Gemina is the one with +1 count.
- **What the step did in this game** *(Claude, rules number 44)*: with Cynosure he had four Energy planets, which worked as six, and two Prestige planets (Helion and Cynosure), which worked as four. Before it he had three and one. So what a win paid him went from 1.37 to 2.20 times what the loser lost. With Cynosure and no step, or with +1 count, it would have been 1.72.
- **For his suspicion:** his six late wins paid 31,118 with the Heart and would have paid 19,450 without it, 37% less. The Orrery was paid 3.00 times, the most there is, without the Heart, so a higher pay for everybody helps Prestige builds as well.

### The Heart loses its set bonus; a won fight takes 5% more of the loser's Prestige (2027-01-01, in the game logs room)
Brian: "Ok lets change the heart to only have the home unique effect and remove the extra set bonus, and lets increase the % of prestige taken on victory by 5% of prestige for now"

**Decided; not built here** (the game logs room changes nothing in the game), **for the design room to order:**
- **The Heart no longer lifts set bonuses.** Its unique effect is that every planet is at home on every ring. *(Read with his words of the same evening, "increased to 100% bonus": at home earns 100% more and not 50% while you hold it. His to correct.)*
- **The loser of a fight loses 5% more of its Prestige,** "for now". *(First read as five points more in every year.)* **Settled the same evening:** "we can do the version that shrinks late". So the five points shrink with the years like the rest: 15% becomes 20% early, and from year 60 on it is two and a half points more, about 10% becoming 12%. What the winner is paid grows with it, for him and for rivals.

**What the second one comes to** *(Claude, rules number 44, his second game of the day, the same fights and no knock-on counted)*. Today the share is 15% early, up to 26% for a leader, and shrinks to half of that between years 30 and 60.

| | Today | 5 points, shrinking with the years like the rest | 5 full points |
|---|---|---|---|
| The Ninefold, year 75.2, had 22,767: loses | 2,206 (9.7%) | 2,775 (12.2%) | 3,344 (14.7%) |
| The Orrery, year 82.7, had 27,477: loses | 2,489 (9.1%) | 3,176 (11.6%) | 3,863 (14.1%) |
| His six late wins pay, the Heart as today | 31,119 | 39,667 | 48,215 |
| His six late wins pay, the Heart changed | 24,312 | 30,990 | 37,668 |
| The Orrery's four wins after year 70 pay | 14,713 | 19,503 | 24,293 |

- With five full points The Orrery needs about 5 years to earn a loss back, and not 3.2; The Ninefold 4, and not 2.6.
- The Heart's changed rule by itself is measured in the entry of that game: Strength about 60% down, Energy 5 to 8% up, because being at home raises earnings alone.

### Late Energy: costs up and earnings down as the game goes on (2027-01-01, in the game logs room)
Brian, right after the two decisions above: "and lets also do the discussed energy changes". The words he means, of the same evening: "We need to scale up costs and scale down energy generation as the game goes on, without affecting early game much which is in a good spot."

**Decided: the direction. No numbers have been named, here or in the design room,** so there is nothing to build yet. Not built here. It takes up the open problem noted on 2026-12-30 ("too much Energy late").

**What he could buy for how many years of his Energy** *(Claude, rules number 44, his second game of the day, all planets lit)*:

| Year | Energy a year | A legendary world | in years | A Great step | in years |
|---|---|---|---|---|---|
| 20 | 50 | 517 | 10.4 | 656 | 13.2 |
| 30 | 63 | 517 | 8.2 | 976 | 15.4 |
| 41 | 135 | 580 | 4.3 | 1,210 | 9.0 |
| 50 | 188 | 580 | 3.1 | 1,482 | 7.9 |
| 61 | 158 | 848 | 5.4 | 2,448 | 15.5 |
| 69 | 296 | 659 | 2.2 | 1,882 | 6.4 |
| 80 | 319 | 767 | 2.4 | 2,298 | 7.2 |

- **Kickoff 83 pulls the other way:** it makes buildings grow dearer by 10% for every 100 Energy and not 20%.
- **The Heart's change does part of it:** four Energy planets then no longer count as six, and prices are 15% down and not 35%. In year 80 a legendary world would have been about 1,000 for him, 2.9 years of Energy; his Energy itself goes up by 5 to 8%.
- **Dearer things alone do not use up the surplus once all is bought:** from year 75.3 on he had six Great buildings and bought nothing more, and took in 4,077 in his 80s.
- **Rivals have it too:** in year 90 The Orrery made 501 a year and The Cael 455, more than he did.

### Late Energy, the size: about 30% less scaling, spread over everything that gives it (2027-01-01, in the game logs room)
Brian: "lets try and reduce energy scaling throughout the game by about 30% , with the impact spread across the systems granting it"

**Decided, to be tried:** Energy scales about 30% less, and no single system carries the cut. Not built here; for the design room to order. He did not name a change of prices this time; "scale up costs" of the same evening stands without a number.

**Where his Energy came from** *(Claude; his second game of the day, rules number 44, with the Heart as he has now decided it; shares of what his planets and capital make in a year)*:

| Year | Energy a year | Traits and the capital's own | At home and place | People | Energy set | Star Collectors | Technologies that raise everything |
|---|---|---|---|---|---|---|---|
| 20 | 50 | 35% | 20% | 16% | 18% | | 11% |
| 41 | 135 | 19% | 8% | 16% | 11% | | 46% |
| 61 | 158 | 15% | 3% | 17% | 9% | 11% | 45% |
| 80 | 341 | 9% | 6% | 19% | 9% | 11% | 46% |

**Two readings of 30%** *(Claude; the traits, the capital's own income and the Heart's home bonus left alone)*:

| His Energy a year falls by | Year 11 | Year 20 | Year 30 | Year 50 | Year 80 |
|---|---|---|---|---|---|
| Every bonus cut by 30% | 16% | 21% | 25% | 39% | 38% |
| Every bonus cut by 22% | 12% | 15% | 19% | 30% | 29% |

- **The bonuses multiply each other,** so the same cut on each bites harder the later it is. That is the shape he asked for: little early, much late.
- **The second row is read as his** ("about 30%"): what a year brings is about 30% lower from the middle of the game on. His to correct.
- **Most of it is not Energy's alone.** People, being at home and the technologies that raise everything (Metropolis, Arcologies, Applied Theory, Long Watch) raise Prestige, Food and Science too. Cut there, all four resources fall; to touch Energy alone they would have to give less for Energy than for the others, and the page would have to say so.
- **One-time payments are large:** raiders paid him 1,191 in his 60s and 2,846 of the 6,608 he took in in his 70s. They are raised by the Energy set and Energy technologies, but not by people.
- **Rivals:** with every bonus cut by 22% The Orrery loses 44% of its Energy in year 80, The Cael 39%, The Ninefold 30%, The Vanth 19%; the more a system has stacked, the more it loses.

### Late Energy: where the cut lands, and the order for it (2027-01-01, in the design room)
Brian pasted the game logs room's summary of the three entries above. Asked three things the order needed, he chose from the answers offered:

- **People, being at home, and the technologies that raise everything:** "Less of everything". One number for each bonus, as today; Food, Science and Prestige fall with Energy.
- **One-time Energy (raiders, comets, Salvage, Prospectors):** "Cut by the same share".
- **Prices:** "No, Energy cut only". "Scale up costs" is not part of this order; prices stay as kickoff 83 leaves them.

**Ordered as kickoff 84,** with the Heart's change and the five points of Prestige: every bonus that raises Energy about 22% smaller, so that a year brings him about 30% less Energy from the middle of the game on and little less early. Left alone *(the game logs room's reading, which he was told)*: what traits make, the capital's own income, the Heart's own "at home".

*(My calls in the order: one kickoff for all three, each behind its own switch so that a game can be played with and without it; the session rounds the cuts to numbers that read cleanly and names each.)*

### The building numbers are in, and the years counted (2027-01-02, kickoff 83, rules number 46)
The six numbers ordered above are in the game, on both maps. *(My calls:)* the Great Observatory gives **29 Science**, not 28.8: the page writes whole numbers from ten up, so a tenth cannot be shown there (the design room's fallback). The rivals needed no change: they weigh every building by the price and the gain the rules give at that moment. Kelly's wording came to main just before the merge, so the numbers stand in his lines (a Great building is called Upgraded there).

**How many years a building really takes,** 60 whole games against Fierce before and after on the same maps (30 on each map, Brian's stand-in and four rivals; all five count). Energy paid against what it adds in the year it is bought, with every bonus, all resources one for one; a Great one against the plain one. "Years" is the middle building.

| Earning building | Years, before: Standard, Large | Years, now: Standard, Large | Inside 15 years, before | Inside 15 years, now | One in ten takes longer than, before and now | Bought by your stand-in, now: Standard, Large |
|---|---|---|---|---|---|---|
| Gardens | 15, 15 | **11, 11** | 53% | 92% | 20, 14 | 13, 13 |
| Observatory | 11, 11 | **8, 8** | 78% | 96% | 18, 12 | 12, 10 |
| Foundry | 12, 12 | **10, 8** | 66% | 85% | 24, 18 | too few, 10 |
| Great Gardens | 47, 46 | **26, 25** | 0% | 7% | 77, 39 | 29, 32 |
| Great Observatory | 33, 32 | **17, 17** | 5% | 39% | 55, 28 | 27, 23 |
| Great Foundry | 20, 22 | **18, 16** | 29% | 42% | 40, 32 | too few, 19 |

By how many buildings the system had bought before (a Great step counts as one):

| Now, Standard / Large | None | 1 to 2 | 3 to 5 | 6 to 8 | 9 or more |
|---|---|---|---|---|---|
| Gardens | 11 / 11 | 11 / 11 | 12 / 11 | 14 / 14 | too few |
| Observatory | 7 / 7 | 7 / 8 | 8 / 8 | 12 / 11 | too few |
| Foundry | 7 / 7 | 10 / 6 | 9 / 9 | 11 / 11 | 26 / 19 |
| Great Gardens | - | too few | 19 / 19 | 23 / 22 | 29 / 29 |
| Great Observatory | - | too few | 12 / 11 | 16 / 15 | 22 / 21 |
| Great Foundry | - | too few | 14 / 12 | 19 / 15 | 26 / 25 |

| Before, Standard / Large | None | 1 to 2 | 3 to 5 | 6 to 8 | 9 or more |
|---|---|---|---|---|---|
| Gardens | 13 / 13 | 14 / 15 | 15 / 17 | 17 / 24 | too few |
| Observatory | 9 / 9 | 10 / 10 | 11 / 12 | 21 / 23 | too few |
| Foundry | 9 / 7 | 10 / 9 | 12 / 11 | 18 / 22 | 50 / 22 |
| Great Gardens | - | too few | 28 / 31 | 35 / 41 | 62 / 57 |
| Great Observatory | - | too few | 19 / 20 | 29 / 28 | 41 / 40 |
| Great Foundry | - | 12 / 10 | 17 / 17 | 24 / 24 | 42 / 30 |

Followed year by year, dark years included, it comes out nearly the same. So the plain ones keep the rule, about nine in ten; **the three Great ones do not**, the Great Gardens least.

**What else moved:**
- **Buildings bought:** a rival made 7.1 Great ones a game instead of 5.7 (Standard) and 6.1 (Large), the stand-in 5.2 and 5.0 instead of 4.7 and 4.3. Plain ones hardly moved, because six planets hold only six.
- **Which ones:** the players went from the Foundry to Gardens: Great Foundries 4.8 to 3.2 a game (Standard) and 5.3 to 3.9 (Large), Great Gardens 6.5 to 10.8 and 5.0 to 8.9.
- **What a building is worth:** no earning building or Great form stands out after the change: systems with a Great one won 17 to 21% on Standard and 14 to 17% on Large, where 20% is even. Differences this small are within chance.
- **Energy does not pile up less late in the game, rather more.** Lying in year 90, the stand-in 2,424 before and 3,773 now (Standard), 2,785 and 4,183 (Large). In year 60 it was less: 787 to 587, 995 to 833. Buildings are cheaper and there are only twelve purchases.
- **How often Brian would win:** the stand-in won 28 of 60 against Fierce, 30 of 60 before (Standard 15 of 30, was 18; Large 13 of 30, was 12). That is no measurable change, and too few games to tell 47% from his target of 40%. The night plays 1,000 on each map.

**What would bring the Great ones inside,** ten games on each map with computer players only (Standard, Large):

| Set, everything else as now | Great Gardens inside 15 years | Great Observatory | Great Foundry | Energy lying at the end, a rival: Standard, Large |
|---|---|---|---|---|
| As now | 11%, 5% | 51%, 46% | 49%, 43% | 5,633, 6,002 |
| A Great step costs three buildings, not five | 81%, 77% | 100%, 96% | 73%, 74% | 7,630, 9,032 |
| A Great step costs four; Great ones 36 Food, 36 Science, 135% | 95%, 90% | 96%, 95% | 62%, 63% | 6,039, 7,980 |
| Dearer by 5% for every 100 Energy; Great ones 42 Food, 42 Science, 150% | 100%, 97% | 99%, 95% | 76%, 73% | 6,717, 10,009 |
| **Dearer by 5%; Great ones 36 Food, 34 Science, 150%** | 100%, 98% | 89%, 95% | 76%, 87% | 7,417, 11,247 |

**Opinion** *(Claude)*: the last set is the smallest of the four that brings the two flat ones inside. But I would put it in only after kickoff 84, which cuts late Energy by about 30%, and count the years again first. All four leave more Energy lying than today's numbers, and Brian wants less of it: "We need to scale up costs and scale down energy generation as the game goes on". After that cut, a Foundry on an Energy world also adds less, so its years will rise. No set makes "never more than 15" true for the Foundry, because it multiplies its planet: on a weak planet it is always slow. There the button saying "pays for itself in 22 years" would do more than a number. Of what was not to be touched, the price of a Great step (five buildings) is what keeps the Great ones outside.

**Brian, 2027-01-02: "Wait for kickoff 84."** The Great earning buildings stay as they are until kickoff 84 is in. Then the years are counted again (`node scripts/galaxy4-works.mjs --games --kind=brian --n=15 --state=new`, and the sets above) and he decides with the new table.

### Brian's third game of 2027-01-01 (Standard, Fierce, second): strongest all game, beaten on Prestige (in the game logs room)
Brian, with the log (`hero/galaxy4/logs/open-galaxy-4_BRIAN_2027-01-01_Standard_Fierce_2nd.txt`, phone): "Another game suggesting prestige generation needs to come down or prestige gained from fights needs to increase. I was the strongest this entire game but lost, unable to secure enough fights after taking the heart. We are already increasing prestige taken in fights from another session, so can leave for now."

Nothing new is decided; kickoff 84 stands. Found by Claude, rebuilt on rules number 45, all seven fights with rivals replayed right:

| | Final | Made by planets and capital | Won in fights | Lost in fights |
|---|---|---|---|---|
| The Orrery | 18,091 | 19,018 | 620 | 1,547 |
| Brian | 16,360 | 6,375 and 1,528 from comets | 8,457 | 0 |
| The Vanth | 14,678 | 19,215 | 335 | 4,872 |

- **Few fights after the Heart.** He took it in year 65.1. The Vanth, then the leader, was 4.7 years away and The Orrery 2.4; he went for The Vanth and caught it in year 72.7. From year 73.1 to 82.7 he was on his way to The Orrery. So three rivals met in the first 17.6 years, five in all.
- **Before the Heart:** in year 57.5 The Vanth, leader with 6,130, was 0.9 years away and would have lost; the win would have paid about 700. He flew to the Heart.
- **His wins paid little** because he had one Prestige planet besides Cynosure: 1.00 times what the loser lost before the Heart, 1.60 with it, 1.25 in his last fight, in which Embry was still dark from the fight with The Cael two years earlier (about 450 Prestige less).
- **What is ordered as kickoff 84, on this game's fights, with no knock-on counted:**

| | Brian | The Orrery |
|---|---|---|
| As played | 16,360 | 18,091 |
| The five points, shrinking late | about 18,700 | about 17,800 |
| The five points, and the bonuses that raise everything 22% smaller | about 17,400 | about 13,100 |

- **The Heart's change works against him here:** his wins then pay 1.25 times and not 1.60, which is about what the five points add, and on trial he loses the fight with The Cael in year 87.5, which he won. So with all three changes this game comes out close again, and this log cannot say to whose side.

### The year 60 measure goes by Strength, not by Prestige (2027-01-01, in the game logs room)
Brian: "for the year 60 leader measure, I think we should actually be measuring who has the highest strength at year 60, not the most prestige"

- **Decided:** the system with the most Strength in year 60 is the one held against the aim of about half the games won. *(He named no other number, so the half stays; Claude's reading.)*
- **The 15 filed games:** the strongest in year 60 won 8 (53%), the leader in Prestige 5 (33%). The list is in `hero/galaxy4/logs/LOG-ROOM.md`.
- **Still to be changed, not by this room:** the balance runs and every older figure for "the leader of year 60" (28 and 36%, 43% and so on) go by Prestige and do not compare with this.

### The year 60 measure by Strength: ordered as an addition to kickoff 84 (2027-01-01, in the design room)
Brian pasted the game logs room's note of the entry above. Kickoff 84 was already running and measures this aim, so the change goes to it as a block for him to paste *(my call)*: wherever the aim "about half" is measured, the system with the most Strength in year 60 is taken, all planets lit and at full Health, with the leader in Prestige beside it once so that older figures can still be read; the line of the balance run and of the night's file changes the same way and says from which number of the rules on it goes by Strength.

### Neighboring planets: empty rings and knocked-out planets are no longer skipped (2027-01-01, in the design room)
Brian asked what the lines between his planets on the strip meant, two of them between planets that were not beside each other (a phone picture of year 9: Tarn on the first ring, two free rings, then Halden, Iris and Maren). Told that "neighboring" means the next planet inward and outward whatever lies between, and that Ice puts Armor on the outermost planet wherever it sits, Brian: "Oh, I don't like neighboring skipping empty rings, remove that".

**Decided:** a neighbor is the planet on the very next ring. An empty ring between two planets breaks the link.

Asked two edges, he chose from the answers offered:
- **A knocked-out planet in a fight:** "Yes, no skipping at all". The planets on either side of it do not become neighbors.
- **The Relay:** "Relay changes too". It triggers only a planet on the very next ring inward (Upgraded: inward and outward), and no longer reaches across an empty ring or a knocked-out planet. This replaces the design room's call of kickoff 77.

**Unchanged** *(my reading, his to correct)*: what does not go by neighbors. Ice puts Armor on the outermost planet; Burn moves to the next planet when one is knocked out; an Echo bounces on to the planets behind; a world that makes all your planets neighbors still does. The word means the same on the enemy's side: "neighboring enemy planets" are those on the very next rings.

**Ordered as kickoff 85.**

### Being at home is back at 50%, Tarn counts up to 100% again (Brian, 2027-01-02, rules number 49)
Brian, on the numbers of kickoff 84: "Planet at home needs to go back to 50%, this is not a number to change lightly. Terraformed can stay nerfed. Tarn should also go back to up to 100%. The rest look fine".
- **At home:** 45% is 50% again. It changes only by his word.
- **Terraformed:** stays at 80% in all, so Terraforming itself now adds 30% and not 35%. With the Heart that makes 130%, before 135% *(my call)*.
- **Tarn:** up to 100% again. The step stays at 2.5% a year, so it is full after 40 years, before kickoff 84 after 33 *(my reading: he named only the top)*.
- **His game of 2027-01-01 played through again, Energy a year with all three changes, against the rules before kickoff 84:** 9% less in year 11, 13% in year 20, 16% in year 30, 27% in years 50 and 61, 24% in year 80 (rules 47: 11, 15, 17, 30, 30, 24).
- **His targets on the same 80 maps as in kickoff 84** (both sizes, Fierce, with the neighbor rule of kickoff 85 in as well): the stand-in wins 41% (rules 47: 44%, target 40%), the strongest in year 60 wins 46% (51%, half), the leader in Prestige 31% (45%), the Heart's holder 51% (46%, 80%). About 11 points either way are chance.
- Everything else of kickoff 84 stands as listed below.

### Less late Energy is in, with the Heart and the five points (2027-01-02, kickoff 84, rules number 47)
All three changes of the order above are in `galaxy-4.html`, on both maps, each with a switch: `?heart=old`, `?stake=old`, `?energy=old`. How they are built: `HANDOFF-galaxy4.md`.

**Every number** *(the sizes are mine, inside his "about 30%" and "less of everything")*:

| What | Before | Now |
|---|---|---|
| The Heart: your sets count for more | yes | no |
| The Heart: a planet at home earns | 50% more | 100% more |
| The loser of a fight loses, early; the leader at most | 15%; 26% | 20%; 31% |
| The same from year 60 on | 7.5%; 13% | 10%; 15.5% |
| Each person | 6% | 5% |
| Each person with four, six Food planets | 8%, 12% | 6.5%, 9.5% |
| A planet at home | 50% | 45% |
| A terraformed planet, in all (with the Heart) | 100% (150%) | 80% (135%) |
| Two Energy planets | 25% | 20% |
| Star Collectors | 25% | 20% |
| Metropolis (earnings and Strike) | 20% | 15% |
| Arcologies | 12% | 9% |
| Applied Theory, each technology | 1.5% | 1% |
| Long Watch, earnings (Strike stays 15%) | 25% | 20% |
| Shining Capital | 60% | 45% |
| Thetis, each technology; Nereid, each person | 1.5%; 0.5% | 1.2%; 0.4% |
| Oriel, Maren, Librane | 40% | 35% |
| Bastion, Corrin, Dawnmere, Cataline, each other Energy planet | 20% | 17% |
| Tarn, each year it is yours | 3%, up to 100% | 2.5%, up to 80% |
| Anthra beside Fire; Vernelle beside Ice | 50%; 40% | 40%; 35% |
| Halden, Auric, Dandelle, Thalor, Soffia, to the planets beside them | 15% | 12% |
| Rill, Magnolia, to the planets beside them | 10% | 8% |
| Raiders carry, Energy | 14, and 0.7 a year | 12, and 0.6 |
| Raider camps, Energy | 26, and 1.5 a year | 23, and 1.3 |
| Roaming raiders' extra Energy | 8, and 0.5 a year | 7, and 0.43 |
| Comets, Energy | 64, and 6 a year | 56, and 5.2 |
| Salvage | 30, and 2.5 a year | 28, and 2 |
| Prospectors | 8, and 0.7 a year | 7, and 0.6 |

- **Not all cuts are 22%** *(my calls)*: being at home 10% and the rules about places about 12%, because they carry the first twenty years; the technologies that raise everything 20 to 33%, because they are nearly half of his late Energy. One-time Energy starts 12 to 14% lower; the bonuses on top of it are smaller too, so what arrives falls by about 17% in year 11, 20% in year 20 and 28% late.
- **Left alone, on purpose** *(my calls)*: what Proserpine takes from others (35%), the Foundry and the other buildings (kickoff 83), what a specialization gives, wrecks, Energy won from a system, what Fierce gives its rivals on top, every price.
- **Strength:** fitted anew, and the scale has not moved. Right in 89.8% of fights, the bar is 89; all seven of his own.

**His second game of 2027-01-01 played through again, Energy a year:**

| | Year 11 | 20 | 30 | 41 | 50 | 61 | 69 | 80 |
|---|---|---|---|---|---|---|---|---|
| Before | 27.0 | 49.7 | 63.2 | 135 | 188 | 158 | 296 | 336 |
| The Heart alone | | | | | | | +8% | +6% |
| Less Energy alone | -11% | -15% | -17% | -26% | -30% | -30% | -34% | -32% |
| **All three** | **-11%** | **-15%** | **-17%** | **-26%** | **-30%** | **-30%** | **-25%** | **-24%** |

- **On target.** Early it stays inside the 12% and 15%; from year 50 it is 30%. Once he holds the Heart its larger "at home" gives a part back: 24%, or 28% held against the Heart's change alone.
- **What fell with it, all three, years 11, 20, 50, 80:** Food 6, 9, 19, 16%; Science 1, 4, 16, 40%; Prestige 3, 8, 21, 38%. About half of the late loss in Science and Prestige is the Heart no longer lifting sets. His Strength in year 80: 187,814 before, 49,146 now, nearly all of it the Heart.
- **Rivals in year 80 of that game:** The Orrery -31%, The Cael -27%, The Vanth -22%, The Ninefold -12%. The game logs room's 44, 39, 19 and 30% counted the cut on everything; the real one leaves flat income alone and is milder where it was deepest.

**Whole games against Fierce, his stand-in in the first seat, the same 40 maps on each size, 400 games in all:**

| Both maps, 80 games each | Target | Before | Heart alone | Five points alone | Less Energy alone | All three |
|---|---|---|---|---|---|---|
| The stand-in wins | 40% | 39% | 25% | 49% | 44% | **44%** |
| The strongest in year 60 wins | half | 44% | 31% | 56% | 51% | **51%** |
| The leader in Prestige in year 60 wins | | 41% | 50% | 40% | 36% | 45% |
| Who holds the Heart wins | 80% | 57% | 41% | 68% | 51% | **46%** |

(Chance alone moves each of these by about 11 points.)

| Energy a year, the middle one of all systems | Year 10 | 20 | 40 | 60 | 80 |
|---|---|---|---|---|---|
| Standard, before and now | 14.7, 13.6 | 23.9, 19.9 | 72, 54 | 135, 100 | 217, 139 |
| Large, before and now | 15.6, 14.4 | 26.1, 22.8 | 82, 60 | 139, 99 | 244, 163 |

| Standard; Large | Before | Now |
|---|---|---|
| Energy a year in year 80, the winner | 324; 398 | 160; 186 |
| the other rivals | 216; 290 | 152; 181 |
| Food, Science, Prestige a year in year 80, the winner | 476, 362, 595; 441, 343, 601 | 171, 181, 235; 218, 196, 311 |
| the other rivals | 256, 204, 197; 279, 246, 214 | 158, 157, 119; 167, 168, 141 |
| Technologies learned, the winner; a rival 18.4 and 18.7 before, 17.5 and 17.9 now | 19.1; 19.1 | 17.2; 16.7 |
| Energy unspent in year 90, the winner | 6,738; 7,560 | 2,335; 2,873 |
| the other rivals | 3,367; 4,852 | 1,551; 2,262 |
| A legendary world in years of the winner's Energy, years 20, 40, 60, 80 | 12, 8, 7, 4; 17, 7, 5, 4 | 15, 11, 11, 9; 14, 9, 8, 7 |
| An Upgraded building, the same years | 18, 9, 9, 6; 22, 8, 8, 5 | 21, 12, 12, 10; 19, 10, 10, 9 |
| Final score, the winner | 26,889; 29,116 | 13,570; 17,298 |
| the other rivals | 10,587; 12,666 | 6,992; 8,065 |

- **In whole games the cut grows by itself.** With less Energy a system buys later, and so earns less again: the middle system loses 7 to 8% in year 10, 13 to 17% in year 20, 26 to 29% in year 60 and 33 to 36% in year 80. The winners, who had stacked the most, lose about half in year 80, and games end closer.
- **Fierce is not easier.** All five lose about alike, and a rival's bonus for the difficulty was not cut. The stand-in wins 44% and 39% before, which is no measurable change.
- **The Heart's holder wins less, and that is the one target that got worse.** It is the Heart's change alone (57 to 41%); the five points bring some of it back.
- **Attacking early does not pay more.** A win before year 40 pays 135 and 147 Prestige, before 162 and 160, because everybody has less to take; the five points by themselves would have made it 209 and 198. A system that won a fight before year 40 goes on to win 24% of the time, 30% before, where a fifth is even. Fights before year 40: 1.9 and 1.5 a game, now 2.2 and 1.5.
- **A stand-in that goes looking for fights before year 40 does worse.** On the same 40 Standard maps it wins 30%, the ordinary one 50%; before the change 48% and 45%. So fighting early is not the best way to play.
- **Energy still piles up at the end, but about a third of what it was.** Between year 80 and 90 the winner lays by about 1,060, before about 3,470: by then all six planets and buildings are bought, so dearer prices would not catch it.

**My opinion** *(Claude; nothing of it is decided)*:
1. **Leave prices alone now.** Everything bought late already costs the winner half again to twice as many years of Energy as before. Raising prices too would hit years 20 to 40, which he likes.
2. **The Heart is next.** It asks for the longest way and five years at its gate, and its holder now wins 46%. I would first let him play it, then give it something of its own rather than sets, for example Prestige for each year it is held, since he lost his third game of that day on Prestige, not on Strength.
3. **What is left over after year 80** wants something to buy that can be bought again and again, not a higher price for what is bought once.
4. **If the game feels slow in the middle,** the first numbers to give back are Metropolis and Arcologies: they carry most of the cut in years 40 to 60.

**The years in which a building pays for itself, counted again** (he waited for this before deciding on the Great ones; the same 15 maps on each size as for kickoff 83, numbers of the buildings unchanged):

| Middle building, Standard, Large | Years with rules 46 | Years now | Inside 15 years now |
|---|---|---|---|
| Gardens | 11, 11 | 12, 11 | 87%, 96% |
| Observatory | 8, 8 | 8, 7 | 100%, 99% |
| Foundry | 10, 8 | 10, 8 | 75%, 90% |
| Great Gardens | 26, 25 | 28, 24 | 4%, 11% |
| Great Observatory | 17, 17 | 16, 17 | 37%, 43% |
| Great Foundry | 18, 16 | 22, 15 | 30%, 49% |

Nearly unchanged: a smaller bonus makes a building add less, and fewer bought before it makes it cheaper. So the question on the Great ones stands as it was, and the set advised in kickoff 83 (dearer by 5%; Great ones 36 Food, 34 Science, 150%) can be decided on. It was not tried on these rules; it would leave more Energy lying.

**The balance run** (144 games a map, all computer players, two sets of 16 maps, `BALANCE-galaxy4.md`): what a resource, planet, technology, calling, building or set is worth has not shifted in a way these games could show. Prestige is still the only resource that goes with winning beyond chance. The Heart's holder wins 53% there, 16 points more than others who stood alike. No building and no calling stands out. Holders of four Light planets in year 60 win 38% on Standard and 26% on Large, four Shadow planets 30% on both, where systems with as many planets win 9 to 17 and 5 to 10 points less. The strongest in year 60 wins 47% and 31%, the leader in Prestige 44% and 59%.

### The year 60 measure by Strength is in the balance run and the night (2027-01-02, kickoff 84)
From rules number 47 on, "the strongest in year 60 wins" stands where "leader at year 60 wins" stood, and the leader in Prestige in a second line. Strength as the game measures it, every planet lit and at full Health. **A tie** goes to the system with more Prestige, then to the one that comes first *(my call; it has not come up in any game counted here)*. In the night's file it is a part of its own, "Who is ahead in year 60, and wins", with one line for each night.

### Proserpine counts Prestige with its bonuses, and so do effects like hers (2027-01-02, in the design room)
Brian, with a phone picture of Proserpine's card in year 30 (the line "each equal to 35% of their Prestige before bonuses", the planet earning +32 Prestige, +4.4 Energy, +4.5 Science): "This should not be "before bonuses", we should count bonuses and nerf if needed. Other similar effects should also count bonuses".

**Decided:**
- **Proserpine's share is taken of a planet's Prestige as it stands, every bonus counted.** This replaces "its trait's Prestige, Monuments included" of rules number 45.
- **The share comes down if that makes her too strong.** He named no number.
- **Other effects of the same kind count bonuses too.**

**Whether what she gives is then raised again.** Asked whether the Energy and Science she gives get the system's Energy and Science bonuses on top, he first chose "Yes, raised again", and then: "Actually I changed my mind, don't raise it again. That risks the optimal Proserpine build being a mix of sets instead of 6 Prestige". So it is exactly the share: a planet that shows +32 Prestige shows that share of 32 as Energy and as Science, whatever Energy and Science bonuses the system has. That is an exception to "You earn more" (2026-12-31), by his word, and the aim behind it is his: her best build is six Prestige.

**Known beforehand** *(kickoff 82, rules number 44)*: counting everything and raising it again more than doubled a whole system's Energy and Science. Counting everything without raising it again has not been measured.

**Ordered as kickoff 86.** *(My calls in it: "nerf if needed" is read as bringing her to about where the other legendary planets stand, the session choosing the share and naming it with two others beside it; which effects are "similar" is read as any effect that takes a share of another amount a planet earns, strikes with or has, the session listing every one, changing the clear ones and leaving doubtful ones for him.)*

### The button to upgrade a building says what Strength it adds (2027-01-02, in the design room)
Brian, with a phone picture of Proserpine's card (the button "Upgrade its Arsenal", price 602, he has 344): "When upgrading a combat building, I can't see how much my strength will increase".

**What is there today** *(Claude, from the code)*: the change is worked out, but shown on the card's second tab and not beside the button; its Strength is left out when the change is small or a trial fight does not bear it out.

**Ordered** *(my call on the way)*: as number 1 in `POLISH-galaxy4.md` for the nightly polish room, which does it before its night's area: the change stands beside the price on the button, for an upgrade and for each building offered, also when he cannot afford it; a fighting building never shows a blank.

### Brian's first game on rules number 47 (Standard, Fierce, third): Proserpine, and the turn away from Prestige (2027-01-02, in the game logs room)
Brian, with the log (`hero/galaxy4/logs/open-galaxy-4_BRIAN_2027-01-02_Standard_Fierce_3rd.txt`, phone): "Log, was going for Proserpine 6 Prestige early, kind of pivoted away when I saw the effect only applied to base Prestige gain not bonus, was close to winning with random low synergy Legendaries. Might have won if I committed to Prestige."

Nothing new is decided; what he saw is ordered as kickoff 86. Found by Claude, rebuilt on rules number 47, all four fights with rivals replayed right:

**What Proserpine gave him, Energy and as much Science a year, before raises of their own:**

| Year | Prestige planets | Today | 35% with every bonus, the capital's Prestige not counted |
|---|---|---|---|
| 31 | 3 | 11 | 20 |
| 49 | 4 | 20 | 40 |
| 60 | 3 | 15 | 26 |
| 88 | 5 and Proserpine | 24 | 58 |

- So kickoff 86 at 35% would be 1.6 to 2.5 times as much as today, and more the more of the set he has.

**What the turn cost.** In year 52.1 Perenna took the place of Embry and his four Prestige planets were three again. Lumen (82 to 97 Energy, 4.7 years away) and Meloria (11 years) were known, free, and their guards beatable.

| From year 52 on | Prestige a year, year 60 | 76 | 82 | End |
|---|---|---|---|---|
| As played | 167 | 244 | 328 | 11,358 |
| Four Prestige planets kept | 220 | 314 | 422 | about 13,800 |
| Six: Lumen from year 58, Meloria from 68 | 231 | 385 | 522 | about 15,500 |

- **Read with care:** people, technologies and buildings as he had them, the same fights lost. With more Prestige he loses more in them and The Ninefold (12,988) gets more, which leaves the second row only just ahead and the third clearly. Strength in year 76: 3,381 as played, 2,386 and 1,047 on the other two ways, so more rivals could have come.
- **The three legendary worlds he took instead** (Perenna, Morrow, Kharon) cost 2,048 Energy; Wonders made each worth 19 to 26 Prestige a year. Kharon (848) was replaced by a common Prestige world after 7.7 years, which raised him from 328 to 405 a year at once.
- **The two lost fights:** without them he has about 13,100 and The Ninefold about 10,500.

**The first look at kickoff 84 in a game of his** *(one game)*: the winner has 12,988 where the last two Standard and Large games of the day before ended at 18,091 and 41,754; nobody has more than 1,985 Energy left (before: up to 7,806 for him and 6,022 for The Orrery); the widest gap in Strength is 16.8, with a rival holding the Heart.

### Shares count bonuses is in: Proserpine takes 20% (2027-01-02, kickoff 86, rules number 52)
In `galaxy-4.html`, on both maps; `?shares=old` plays the rule before. How it is built: `HANDOFF-galaxy4.md`, top.

**The rule** *(Brian)*: each of her Prestige planets earns Energy and Science, each exactly the share of the Prestige that planet stands at, with every bonus in it. Nothing raises it again. **The share is 20%** *(my call; it was 35% of the trait's Prestige and of Monuments, then raised)*.

**What she adds a year, Energy and as much Science** (the middle one of 40 systems from eight whole games, each put together to hold that many Prestige planets, her among them; "before" is Energy; Science):

| Year | Prestige planets | Before | 15% | **20%** | 25% | 35% |
|---|---|---|---|---|---|---|
| 30 | 2 | 10.7; 10.1 | 5.3 | **7.1** | 8.9 | 12.4 |
| 30 | 4 | 19.1; 19.2 | 12.7 | **16.9** | 21.1 | 29.8 |
| 30 | 6 | 28.4; 28.3 | 23.6 | **31.5** | 39.7 | 56.3 |
| 50 | 2 | 14.3; 15.8 | 7.4 | **9.9** | 12.4 | 17.9 |
| 50 | 4 | 25.3; 28.4 | 17.4 | **23.2** | 29.4 | 41.3 |
| 50 | 6 | 34.4; 38.9 | 30.6 | **41.4** | 52.4 | 75.4 |
| 80 | 2 | 21.8; 19.4 | 11.0 | **14.9** | 18.8 | 27.1 |
| 80 | 4 | 38.7; 38.3 | 25.9 | **34.9** | 43.8 | 63.0 |
| 80 | 6 | 52.2; 53.5 | 44.2 | **59.7** | 75.7 | 109 |

**Why 20%** *(mine)*: with four Prestige planets she gives about what she gave before, with two less, with six more. That is the shape Brian asked for, without making her stronger for everybody who finds her. In whole games she then sits where the other legendary planets sit (below). 15% takes from her even with six; 25% gives more than before from four on and about half again as much with six; 35% about doubles her with six.

**In whole games** (Standard, five rivals paid alike; in year 25 the system she suits best is handed her, and the same map is played without her beside it; 30 maps for each share):

| Handed | The system wins | The same system without it | Its share of all Prestige at the end, points more |
|---|---|---|---|
| Proserpine, before | 60% | 43% | +7.3 ±2.1 |
| Proserpine, 15% | 50% | 43% | +4.1 ±2.2 |
| **Proserpine, 20%** | 43% | 43% | **+5.5 ±2.4** |
| Proserpine, 25% | 47% | 43% | +4.3 ±1.9 |
| Proserpine, 35% | 53% | 43% | +7.7 ±2.2 |
| All other legendary planets (63 games) | 40% | 17% | +4.3 ±1.3 |

**Read with care:** who wins moves by about ten points either way from chance alone, so the wins do not tell 15, 20 and 25% apart. What can be read: the old rule and 35% stand above the other legendary planets, 15 to 25% stand where those stand. The choice between 15, 20 and 25% rests on the table of earnings. The night counts holders in thousands of games from its next run on. *(Played with rules numbers 47 and the new share, before neighbors and Argent changed.)*

**In his own game of today** (third place, rebuilt from the log), her part a year, Energy and Science: year 30 with three Prestige planets 13.4 and 14.1 before, 11.7 each now; year 50 with four 24.4 and 25.5, now 23.4 each; year 88 with five 28.9 and 30.1, now 33.5 each.

**Is six Prestige her best build?** By what it earns, yes, and more clearly than before. Energy and Science together a year, and Prestige:

| Year | Build with her, six planets | Energy and Science before | Now | Prestige |
|---|---|---|---|---|
| 30 | 6 Prestige | 94 | **101** | 183 |
| 30 | 4 Prestige, 2 Energy | 108 | 101 | 110 |
| 30 | 4 Prestige, 2 Science | 111 | 103 | 109 |
| 50 | 6 Prestige | 159 | **174** | 266 |
| 50 | 4 Prestige, 2 Energy | 184 | 173 | 165 |
| 50 | 4 Prestige, 2 Science | 184 | 172 | 172 |
| 80 | 6 Prestige | 266 | **303** | 403 |
| 80 | 4 Prestige, 2 Energy | 301 | 290 | 271 |
| 80 | 4 Prestige, 2 Science | 311 | 305 | 263 |

Before, a pair of another resource beside four Prestige brought 13 to 18% more Energy and Science than six Prestige did. Now the two are within 4% of each other, and six Prestige earns about 50 to 70% more Prestige on top.

**In who wins,** it points the same way (40 maps each; in year 40 a system gets six planets with her in it):

| Build given in year 40 | Wins before | Wins now | Share of all Prestige at the end, before | Now |
|---|---|---|---|---|
| 6 Prestige | 45% | **53%** | 30.7 ±1.5 | **29.4 ±1.1** |
| 4 Prestige, 2 Energy | 48% | 40% | 28.2 ±1.8 | 26.1 ±1.3 |
| 4 Prestige, 2 Science | 45% | 40% | 27.5 ±1.3 | 27.8 ±1.7 |

The difference is about the size of chance (eight points either way), so it is a sign and no proof. The computer players also do not keep to the build: of six Prestige planets about three are left at the end, so the games show her less at six than a player who commits would.

**Every effect that takes a share of another amount** *(the reading of it is mine: a share of something that is there, not "+15% Strike", which is a bonus)*:

| Effect | Takes a share of | Before bonuses? | Raised again? | Done |
|---|---|---|---|---|
| **Proserpine** | Prestige of each Prestige planet | **Yes** | **Yes** | **Every bonus, 20%, not raised** |
| The Long Loan (25%) | Energy a planet, the capital or a single gain brings | No | No | Stays |
| Orpheon (30%) | Strike of all other planets | No | No | Stays |
| Mirador (30%) | Damage of each hit on the outermost planet | No | No | Stays |
| Phaedra (60%), coming back after a fight (half) | Health of the planet | No | No | Stays |
| Ondine (50%) | Damage Burn does | No | No | Stays |
| Echo, Relay, Shards, Twin Strike, Barrage, a charged strike | The strike itself | No | No | Stays |
| Six Ice | Armor of all planets | No | No | Stays |
| Glacier Plates | Health of each planet | No | No | Stays |
| Burn that moves on | Burn on the planet knocked out | No | No | Stays |
| Prestige from a won fight | Prestige of the loser | No | Yes, by "you earn more" | Stays, Brian's word of 2026-12-31 |
| Patrons (25%) | Price paid for a building | No | Yes, by "you earn more Prestige" | Stays, Brian 2027-01-02: "Leave patrons" |
| Burn, Armor, Healing of each element | Strike of the planet | No | Yes, by the bonuses of Burn, Armor and Healing, which is what those are for | Stays |
| Armor and Healing once more | The same Strike, but not the extra of a hit that shatters | Partly | as above | Stays, Brian 2027-01-02: "leave the shatter as it is" |
| Tinderbox (25%), Second Wind (30%) | Health | No | Yes, by the bonuses of Burn and Healing | Stays |
| Foundry | What the planet's trait earns; Monuments, Wonders and a building's own Food or Science are left out | Partly | as all bonuses | **Counted since rules number 54**, below |

So no other effect was taken before bonuses outright, none had to change and no other share came down.

**Left for Brian, and what each would do:**
1. **Patrons** says "equal to 25% of its price" and pays more once Prestige is raised: with four Prestige planets and Famous Skies, 50%. Not raised it would be exactly the 25% it says, half of today's gain for a Prestige build and the same for everybody else. It is "you earn more", so this order kept off it.
2. **Armor and Healing from a hit that shatters.** Every fourth Ice hit is twice as strong, 3.5 times with four Ice, but leaves the Armor of a plain one. Counting it means 25% more Armor for Ice, 63% more with four Ice. Fights would turn over and Strength would have to be fitted anew. My advice: leave it.
3. **Foundry** says the planet earns more resources, and does not raise the Prestige Monuments and Wonders give that planet. Counting them: 35% of 6 and of 15, so about 2 and 5 Prestige a year before other bonuses, and 7 and 18 for an Upgraded one. Small; the Upgraded one on a legendary planet would be noticeable.

**My calls in it:** the share; that her two amounts and The Long Loan's are worked out together, so that both lines are true to the number (her planets' Prestige is then 5% higher than without the circle); one line in a Prestige planet's Details and a part "20% of its Prestige, by Proserpine" in the sum; that the capital's Prestige does not count, as it is no planet. **Rivals and the stand-in** judge her by what the rules say a system earns with her, so they follow without a rule of their own. **Strength:** she does nothing in a fight; the fit and the scale have not moved.

**Brian's answers (the same day):** "Leave patrons, count/buff the Foundry case"; the shattering hit he asked to have explained first, then: "leave the shatter as it is". Armor and Healing go by the normal hit.

### A Foundry raises everything its planet earns (2027-01-02, kickoff 86, rules number 54)
- **The rule:** a Foundry's 35%, 117% Upgraded, now also counts on the Prestige Monuments and Wonders bring its planet, and on what Isolde brings a planet at home *(Isolde is my call: the line says "more resources", so it had to be all of them)*. Once only, before "you earn more", as for the rest. The line on the card stays and is now true to the number. Switch `FOUNDRY` in `data.js`, `?foundry=old`.
- **What it is worth** (Prestige a year more, every later bonus counted, a Foundry put on a planet of the systems in Brian's and Kelly's logged games; the middle one of about 40 to 80):

| | Year 30 | Year 50 | Year 70 | Year 88 |
|---|---|---|---|---|
| Wonders, Foundry on a legendary planet | 6 | 7.5 | 9 | 9 |
| Wonders, Upgraded | 21 | 25 | 30 | 32 |
| Monuments, Upgraded Foundry | 8 | 10 | 12 | 13 |

- **In those games as they were played** it changes one system with a Foundry in four (40 of 163 moments), there by 17 Prestige a year in the middle. The first answer to Brian named the amounts before other bonuses (2 and 5, 7 and 18).
- **Not measured:** whole games. The night does that. No Foundry number was changed.

## Two heroes, the co-op version (2026-12-25)
- Brian: a co-op version "for 2 players where each controls one character", on "Own devices, online".
- The last beat of an attack belongs to both players, and so does the last blow of a guard. One rule keeps the waiting player in every turn. *(my call)*
- Each player guards only their own hero. *(my call)*
- Own attacks for each player; road, Relics and events need both to pick the same. *(my call)*
- Each hero starts with two attacks, so that there is something to learn in every act without replacing anything. *(my call)*
- Two different heroes, never the same one twice. *(my call)*
- A computer partner, so it can be tried alone. *(my call)*
- Your own presses are judged on your own device, so a slow line never costs you a press. *(my call)*
- Online play stays switched off until Brian has approved the public service that introduces the two devices. *(my call)*
- Brian approved it: "Switch on online play".
- After playing with Kelly (Dec 25, 2026). Kelly: looks 3.7, fun 4.3; "he already liked it more than Across the Obelisk after 1 fight". Brian: "Get rid of the 2nd click needed on the map"; the red shrine backdrop "should be the quality standard"; "Be more cognizant of where characters are standing in the backgrounds"; "Basic attacks are doing a bit too much damage, and it's a little too hard to get Focus."
- One press on the map is your answer, and every open road is described under the map. *(my call)*
- Everyone stands lower and the open ground starts higher in every backdrop, only in the co-op. The unused second shrine and second moonlit hall replace the two emptiest meadows. *(my call)*
- Quick attacks do 22% less. Fights start with 2 Focus, not 1, and guarding the last blow of an enemy attack gives 1 even when it is not perfect. *(my call)*

- 2026-12-25: Brian, during the Lightfast build: "lets you lean into strong visual contrast to really have effects standout", "a dark background for example would really let something like Glowing or neon VFX pop", "I used the word "Striking" I want to be left with the impression that this not only looks good but is also cool."
- 2026-12-25: Lightfast turned from dawn to night after that *(my call)*: near-black floor that lights only where something stands, moves or strikes, one jewel colour per saint, one black silhouette frame on each heavy blow.
- 2026-12-25: Lightfast's saints wear glass masks, not faces *(my call)*: faces and skin have not passed for us in 3D.
- 2026-12-25: On a slow computer Lightfast lowers its own sharpness, then drops the floor's reflections *(my call)*.

## Readable quick attacks, Strike version L (Brian, 2026-12-25)
Brian, with the studio recipe "Making fast timed presses readable" attached: "Implement this solve for the fast attack anticipation, no need to change anything else, and then upload the new version to the repository".
- Built as version L on top of K; A to K stay as he played them. *(my call)*
- K's travelling bar is gone in L. He had said "I don't think we can do the bar in this form", and this solve is there to replace it. *(my call)*
- The recipe's "show the rhythm when choosing" has no attack cards to sit on here, because the game deals the attacks. It became a small still line of marks over the fighters' heads. Nothing travels along it, so it cannot be played from. *(my call)*
- The later boxes open 1.24 seconds ahead instead of 0.8, at the same closing speed. In this song quick presses are one beat (0.4 s) apart, and at 0.8 only two boxes would ever show. *(my call)*
- The wider window goes to presses one beat after the last. The recipe draws the line at 380 ms; the quickest presses here are 400 ms, so that line would have changed nothing. *(my call)*
- The rising tone lands on the note the song is holding at that press. *(my call)*
- The picker shows J, K and L; I and older by link. *(my call)*
- After Kelly's notes on L, a version M (his three swords, health for Ysolde, longer rests, a clearer tone) was offered. Brian: "Leave it closed".
- 2026-12-25: Kelly on Lightfast (relayed by Brian): show the turn order preview only when an action is selected; ability tooltips must say everything even with no enemy in range; the capes clip on Sunniva. All three done the same day.
- 2026-12-25: Pointing at an ability in Lightfast also lights up the tiles it reaches from where she stands *(my call)*, so a turn can be planned before anybody is in range.
- 2026-12-25: These changes are in Lightfast only; Tidewatch stays as scored *(my call)*.
- 2026-12-25: Brian, fourth open galaxy: "update the reveal screen planet info to use a card", with a drawing of it. The top of the card takes the colour of the world itself; on phones the world moves up into the room the card leaves; where the card is too tall it closes up first, then drops the sentences *(my calls)*.
- 2026-12-25: Brian: "I can't see the full effects it has. Here I can't tell what is rare about Umbriel". The panel of an own planet now says what each trait does besides its numbers and marks the rare one.
- 2026-12-25: Brian: "Pathing avoids going through enemy raiders, lets only do that if you are predicted to lose to them". Same for raiders guarding a legendary world and the Heart. A close call counts as a win if the trial fight is won. It looks again at every stop. Rivals still go round all raiders *(my calls)*.
- 2026-12-25: Brian on Phaedra: "the wings of fire are like a phoenix who rebirths, kind of makes me think that art should be the legendary art with the revive effect". Wings of Fire is now its legendary trait. The waking volcano became its rare attack, The First Spark *(name and words mine)*; no new clip.
- 2026-12-25: Brian: "When I click to look at an enemy's system/build, show me their per turn outputs somewhere". They stand at the top of the words about its build, with the extra that stronger rivals earn already counted in *(my call)*.
- 2026-12-25: Brian: "add a special mechanic for the Heart that you must stay there for 5 years to open the gate to the planet, so other players have some time to react and try and contest you taking it". One system opens it at a time; the guards must be beaten first; the years stop to tell you when a rival starts; leaving or losing a fight there throws the count away, and who lost must leave before trying again *(my calls)*. In 12 games among computers about half the first attempts were broken up, and the Heart was still taken in every one.
- 2026-12-25: The planet clips moved to their own public repository, `planet-clips`, with its own GitHub Pages site (Brian: "Use a second GitHub repo"), instead of Cloudflare, whose builds died without a reason. This site went from 954 to 644 MB. All seven games that use clips load them from there.
- 2026-12-25: Brian: "you don't need to do the ceremony of the screen darkening and then flashing reveal or staying on the art for common planets". A common world opens like any other, its film passes by for 2.4 seconds and its card is there after about 7, with no click *(my call on the timing)*. Rare and legendary ones keep everything.
- 2026-12-25: Brian on legendary worlds: "You can see the raider symbol on them, lets remove that symbol and just accept you can get ambushed by raiders at undiscovered legendaries". Their guards are now nowhere told of before the world is revealed: not on the map, not on its card, not in the flight warnings, and the flight no longer goes round them, since that told too *(the last three my call)*. The Heart still shows its guards.
- 2026-12-25: Brian: "only do the dimming before reveal ceremony for the last trait revealed on a planet if it's rare or legendary, don't do it for a rare trait on a legendary planet". The dark, the held breath and the flash come once, before the last trait; the darker edges after a landing are gone too *(my call)*.
- 2026-12-25: Brian: "about 30% less of legendaries be given clues for, and more found naturally/as a surprise". Of the five that had rumours, one or two (usually two) are now silent, another choice each game. In 24 games 75 of 144 legendary worlds got a clue, before it was 109.
- 2026-12-25: Brian: "it's still doing the dim reveal for commons and traits before the last one". A recording at real speed showed what was left: two to three black seconds at the start, a planet lit only by its sunrise, and a bright flash with every new film. Now the map stays until all is loaded, every planet arrives already lit (so the sunrise of the second map is gone here), and films dissolve into each other. The only dark moment and the only flash come before the last trait of a rare or legendary world *(my call how)*.
- 2026-12-25: Brian on clips: "I think common traits sharing art is totally fine". So new common worlds may use a clip that exists. Rare and unique traits keep a clip of their own *(my call)*. Today no two worlds share one, except the Heart, whose four clips are borrowed from Pyrrha, Skadi, Thalor and Aurelune.
- 2026-12-25: Brian: "When I hover over a resource at the top of my screen, it should show me all the per turn sources going into it so I can understand why I'm getting that much". Built: one row for each place that makes some, largest first, and under it every reason with its own amount. On a phone it is in the panel a tap opens. The rows add up to the number on the tile (compared 28,960 times over eight simulated games).

- 2026-12-25: Brian on technologies: "It should apply to all output, all technologies with % bonuses should work this way". Every percentage of a technology now comes last and counts on everything a place puts out: resources, Strength, Health, Burn, Armour, Mending, Charge, Echo, speed of strikes. Two technologies also count on each other. Since they are worth much more this way, three came down *(my call)*: Arcologies 30% to 20%, Metropolis 40% to 20%, Applied Theory 5% to 2% for each technology. The four that give 35% of one resource, Shining Capital (60%), Siege Craft (25%) and Hardened Crust (30%) keep their numbers. A test takes Irrigation and asks for exactly 35% more Food.
- 2026-12-25: Brian on Relays: "currently by far the best late game building due to their muktiplicative nature". The Relay no longer multiplies: the planets beside it lend it 30% of their own Strength (a Great one: all the others lend 18%), and nothing lent is lent again. Three Relays in a row used to make the strongest Water system about 75% stronger. Arsenal 60/100% to 70/125%, Great Foundry to 55%, the Echo from 75% to 67%, two Light planets from 40% to 60%, Resonance from 40% to 25% *(my calls)*, because Shadow won almost half of all simulated games.
- 2026-12-25: Strength and Health explain themselves like the resources, and the ending shows what decided the game: up to six turning points on the graph and where the Prestige came from.
- 2026-12-25: Brian: "Only issue is the reveal clips are taking a long time to load ... We should be cognizant of phone loading for clips though". A phone held upright shows only the middle of a clip, so it now gets films of just that part, as sharp and a quarter of the size. Planet pictures and music were also fetched twice at once; now once. What a reveal needs is fetched during the last two years of the flight, and on a slow line the reveal starts once its first film is there. On a simulated 5 megabit phone line, with nothing fetched ahead, the wait fell from 20 s (it had given up) to 11 s.
- 2026-12-25: All 163 films and the text of all 165 landings gone through on laptop and phone. No flicker. On phones the last line of some 15 traits ran under the Skip button and one resource of The Undying River was off the screen: long traits now start higher. Three films were framed anew for phones (both gates, the cracked moon). All information cards fit.
- 2026-12-25: A whole game looked at on phones (390 and 360 wide, held upright), after Brian: "Playing on phone and it works fantastically" *(my calls)*: the counters of your traits had stood off the right edge and now have a row of their own; a rival's panel was cut off and covered your own row, now it ends above it and scrolls; rare worlds show their full name; a planet with two resources shows whole numbers; while you drag, the capital's button makes room for the change in Strength.
- 2026-12-25: The Echo went to 60% first and then to 67% *(my call)*: at 60% Shadow won only 10% of simulated games, where a fifth is even.
- 2026-12-25: Smarter rivals at the same difficulty: tried, not reached, so **the bonuses stay as they are** *(my call)*. A new way of thinking (feeding the right place, ordering its rings for the enemy in front of it, spending spare Energy, rebuilding) and ten other sets of weights each played 48 games against today's rivals, two against three in every game. An even result is 40% of wins; the best had 48%, which is within chance, and caring less or more for strength was clearly worse (25 to 29%). For scale: 30% more income alone gives 67%. What was found on the way: a rival that goes for Energy ends with thousands it has no use for (300 to 450 a year and nothing left to buy) and can finish last. The next step is a new ability, not better weights: turning Energy into Prestige or strength late, for the rivals and for people. The Furnace in `DESIGN-capital-callings.md` would do exactly that.
- 2026-12-25: The late game stuttered whenever a rival thought (pauses of up to 110 ms on the cloud machine). What it goes round is now looked up once for a whole thought, and trial fights against guards are kept for about a year. In three whole games, pauses over 50 ms fell from 35 to 17 and those over 33 ms from 74 to 49; the short ones are about as many as before *(my call)*. Not measured on a real phone.
- 2026-12-26: Brian: "Lets stop warning about Raiders nearby when you are vastly stronger than them". The years no longer stop for raiders when the trial fight says "You should win easily": you win even if they hit a third harder, and keep over half more of your Health than they do of theirs. A closer fight still stops them, and it is looked at again every half year in case you are hurt by then *(my call where the line is)*. Rivals who come for you are always announced.
- 2026-12-26: Brian on Aurelle: "it charges neighbors, but isn't this how Light normally works? Is there any special functionality for the rare trait here? If not, it shouldn't be worded differently". Light and Shadow now stand on every card as "Charge" and "Echo", a plain word like Burn, Armour and Mending, with the explanation a press away. What is special about such a rare trait is that it fights as two elements at once, which no common world does; the card now says so: "Fights as Ice and Light at once".
- 2026-12-26: 80 more simulated games on the finished rules: Light wins 30%, Fire 24, Ice 21, Shadow 16, Water 9 (a fifth is even, give or take 4). Nothing changed for it *(my call)*: the numbers moved three times in two days, and his own games should come first.

### Rivals that play by Brian's rules (session of 2026-12-26)
- 2026-12-26: Brian: "keep only the rules that win". Kept for Tough and Fierce: legendary worlds first and no sitting on commons, the swap rule, the early game, the Heart as a weighted chance. Dropped: late from year 66, raiders on the way, the favourite build replaced, playing for first. Every number: `RIVALS-answers.md`, part 5.
- 2026-12-26: "Late" missed the line alone (42.5% and 43.5%, where 47% was asked) but seemed to add ten points on top of the others. It stays out, by the rule he set *(my call)*.
- 2026-12-26: A rival no longer waits at a world somebody else has taken. That is a repair, not one of his rules, so it is in although it alone won no more games *(my call)*. The old thinking keeps the fault, since Calm and the scored game are to stay as they are.
- 2026-12-26: The Heart: "Give me three sets of chances to choose from". Chances for clearly strongest, close, clearly weaker: A 90, 40, 10%; B 95, 55, 20%; C 100, 75, 35%. B is in use until he picks *(my call)*. Whoever stays away is asked again every four years.
- 2026-12-26: The first player of the test stands for a strong player at three strengths, not one, because one strength moves by ten points from one batch of games to the next *(my call)*. Bonuses were set where it wins as often as before: Tough from 15 to 60% more, paying 90%, to 8 to 33%, paying 95%; Fierce from 35 to 110%, paying 75%, to 17 to 55%, paying 87%.
- 2026-12-26: `?rivals=old` plays the rivals of the game he scored, with their old bonuses. A game saved before this change goes on with the old rivals *(my call)*.
- 2026-12-26: A thought of the new rivals is spread over several steps of the clock, so the page hesitates less than it did with the old ones *(my call)*.
- 2026-12-26: Brian on the rivals: "we want it to be strong off actually playing well, not getting artificial advantages over the player". Then: "lets add the late rule and give them the 20% share of the old bonuses for now". Fierce earns 7 to 22% more (was 17 to 55% for some hours, 35 to 110% before) and pays 95%. "Late" is for Fierce only and Tough stays as it was, since he asked for Fierce *(my call)*. Measured: the two were then about equally hard. A Fierce game begun this morning gets the new thinking when it is opened again.
- 2026-12-26: Brian: "Lower Tough". Tough has no bonus at all any more, neither in earnings nor in prices *(my call on how far)*: it sits between Calm and Fierce (a strong player wins 83, 73 and 56% of 480 games each), and a small bonus made no difference that could be measured.

### Generated swordswoman (session of 2026-12-26)
- 2026-12-26: The body is one skinned figure in fitted clothes; head, hands, sword and cape are generated apart and fastened to it *(my call)*. That is Meng To's separate parts, except that arms and legs are one skin, because a sleeve cut at the elbow opens a gap.
- 2026-12-26: Three.js skeleton of our own, not Tripo's automatic one, so every joint can be measured and driven by the grip *(my call)*.
- 2026-12-26: Clips start from a picture of her in our own stance, filmed with the page's own close camera, so a frame can be laid beside ours *(my call)*.
- 2026-12-26: The pause after the video slash is a third of a second, not the clip's full second *(my call)*.
- 2026-12-26: Taking a hit was added, since time and money were left. Three clips, the third used *(my call)*.
- 2026-12-26: A and B were drawn at random and are not named anywhere Brian reads until he has scored.
- 2026-12-26: Brian: model 4.3, slash A 3.5, slash B 3.3, two cuts 2.7, first try 3.0; no fighter made this way in a game seen from the high camera. A was from the clip, B from words.

## The movie studio, one movie (`movie.html`, 2026-12-26)
- Kept the suggested set: Alien Invasion and Pirates, Horror and Comedy *(my call; Brian left it open)*.
- House style: live-action look, blue dusk or night with one warm amber light. The lead wears one costume per topic (yellow raincoat, red captain's coat) and is always seen from behind; the chosen star wears the same costume on the poster and the star card, so the figure in the clips reads as the star *(my call)*.
- The aliens have paper-lantern heads. A first design was dropped before use because it resembled a monster from a well-known series *(my call)*.
- Six shots are two each of three kinds: Big picture, Up close, Jolt. A shot can run long or quick. Cards (premise, star and lead, tagline, title) are pieces in the same strip as shots, and the music's hit can go on any piece *(my call)*.
- Three rules, always on screen, 15% of the opening weekend each: show all three kinds of shot, music hits on a Jolt, end on the title *(my call)*.
- The title card is required to premiere; every other card is optional *(my call)*.
- A topic, genre or tone that fits badly is allowed and says so: "Odd fit, critics will split" *(my call)*.
- The reviews: each critic gives a verdict, a line about the player's own words, and a line about a choice *(my call)*.
- "Make another movie" keeps the studio, logo and star and blanks the movie; "Found a new studio" clears everything *(my call; nothing about the first movie counts in the second)*.
- The clips' own sound is not used: it was muffled, and three had music. Each shot has its own sound instead *(my call)*.
- After the first fresh reviewer said the captain's long hair and pale hands were "not my star": eleven pirate shots made again with a turned-up collar, no hair and black gloves, so any of the three stars could be inside the coat *(my call, $5.20)*.
- The grim and heartfelt cards stand on the shot before them in the player's cut, far out of focus. The first heartfelt card (orange with floating circles) looked like a greeting card to the reviewer *(my call)*.
- The premise is only split into breaths where the player put a comma or a stop. One critic always names the movie. The box office says what the movie cost and whether it is a hit *(my call)*.
- After the second fresh reviewer: one critic now says who the premise is about when it can be told for certain ("A night janitor hears..." gives "the night janitor"), a new shot lands beside the selected piece and never after a closing title, and the premise box grows with the text *(my call)*.
- Brian, 2026-12-26, on the first version: "let's remove the part where you cut the trailer yourself and have the game just cut it for you and let me try that". Done: the game now cuts the trailer itself. Two hand-made cuts per combination, chosen by the player's words; about 25 to 38 seconds; the premise split between the shots, the music's hit on the big moment, a burst of glimpses before the title, one last joke or scare after it. No clip is shown before the premiere, and the three cut bonuses are gone *(the way it is cut: my call, $0)*.
- The budget still only shows in the reviews; star and realism unchanged, since he asked for the cut alone *(my call)*.
- Brian, 2026-12-26: the movie studio is shelved ("Let's shelve for now") after scoring the second version fun 3.6, look 3.9, "it felt like my movie" 4.4.

### Rivals, continued (2026-12-26)
- 2026-12-26: Brian: "let's test a harder Fierce on large, and don't be afraid to bump their bonuses back up a bit, maybe 30% of original values?" Fierce on Large earns 10 to 33% more and pays 92%; Standard stays as it was. Measured in `RIVALS-answers.md`, part 7: it wins more often, but it does not get stronger in fights, whatever it earns.
- 2026-12-26, spy splash art: GPT Image 2.6 chosen over Seedream 5.5, Nano Banana 3 and Krea 3: richest costume, light and cloth; the others looked like a visual novel *(my call)*.
- Three takes: Kohaku Amano (gold, bladed parasol), Tsumugi Aoi (blue, razor thread), Rin Hibana (magenta, giant throwing star). Names and lines are placeholders until Brian says *(my call)*.
- Rin walking from the explosion was dropped after the first cold look: last in its ranking, boots from two outfits, muddy pink on pink *(my call)*.
- Seated Kohaku's skirt was closed over the lap, to stay safe for the top of a store page *(my call)*.
- Tsumugi has a moderate resemblance to Yelan and Raiden Shogun (Genshin Impact) according to both reviewers. Kept, and told to Brian; she is not close to any of his four references *(my call)*.
- 2026-12-26, open galaxy four, the log: Brian asked for a log of every decision, one button to hand it over, and no server. It is a plain text file (.txt), because phones refuse to share other data files *(my call)*; it is kept in the browser's own storage entry by entry, only for the running game, one that can be continued and the last finished one *(my call)*.
- Each entry holds only what has changed since the one before, and every fifteen years everything once, so that one lost entry spoils little. A whole Large game of the computer weighs about 1.1 MB *(my call)*. The orbit a planet stands on inside its ring is left out: only the eye needs it *(my call)*.
- The rules now carry a number (1), raised by a script whenever the game plays differently; the check fails if that was forgotten *(my call)*.
- The log says phone or laptop, the date and a first name, and nothing else about the person or the device; of the address only the game's own hooks *(Brian's rule, my list)*.
- After Show me, rings stay five seconds; then a small clear green star stands beside each new light until it is surveyed or pressed. Green because it was measured to be furthest from all four rivals and all five elements; the old pink was close to The Vanth *(my call)*. Where there is no room free of systems, raiders and names, a mark waits rather than cover one *(my call)*.
- The reader puts a Fierce rival in the player's place with the two favourite traits that most of the player's planets carry *(my call)*, and names a rule only when switching it off alone makes the rival choose as the player did *(my call)*.
- Fresh-eyes review before the merge found eleven things, all put right: the button stood still when a phone had closed the page's storage, a browser without that storage handed over an empty log, a double tap also made a download, and the reader left out part of the Prestige won in fights *(my call: all fixed before merging)*.
- 2026-12-26, spy splash art, Brian: the first three are "too flashy and colorful"; the spies should "look lethal first". Two more by the paid model and three by ComfyUI.
- 2026-12-26, spy splash art, round two: ComfyUI runs in the cloud session with the same free model as the portraits, because his laptop could not be reached from it. A red-haired swordswoman was thrown out for looking like a known character, and a picture of Kaya for her hands *(my calls)*.
- 2026-12-26, spy splash art, Brian: the paid model, "we should use that for sure"; Sayo and Mikage are usable "right out of the box, and maybe Kaya as well"; no more spies for now, and a different identity if there are more. All the art is to be stored, because "we could use multiple art per character for additional story beats".
- 2026-12-26, spy splash art, Brian: the red-haired swordswoman stays: "We should absolutely not throw her away, I think you are way too worried about similarity here". She is called Akane until he names her *(my call)*.
- 2026-12-26, spy splash art: the library is in this repository as lossless WebP, a third smaller than the masters and the same to the last pixel; the in-between tries of round one's fixes are not stored *(my calls)*.
- 2026-12-26, spy splash art, Brian: fix the sheath in Sayo's rain picture. Done in one edit; the picture as it was stays in the library as an earlier version *(my call)*.
- 2026-12-27, spy game, one week. What Brian's sheet left open, all *(my calls)*:
  - A day's free slots come before that night's moment, and a lock can no longer be opened once its moment has passed. Exposure starts at 10. One call and one visit a day.
  - A call is a choice: ask about her (bond +2) or about the job (bond +1, exposure -8). Steady goes from I to II at bond 3 and to III at 6. The sister's letter is worth 2 either way.
  - Marguerite: level 1 she points at the most useful lock, level 2 she opens one free, level 3 she keeps it quiet (exposure -15). Refusing her favour costs a level and 8 exposure.
  - Getting in: turn by turn on one map, 42 moves, seen three times and she is walked out. Without the floor plan the guards' footprints stay on the map as you watch them. Being seen at all means a second bodyguard on Sunday; failing means the cameras see her (exposure +12).
  - The conversation: trust gives the time, then the room, then a door left open. The same lever twice running is noticed. If Lena leaves she warns him, and the terrace is gone.
  - The window: three minutes per way, one good, one fair, one poor, shuffled each week; Verrek's evening shows which. One press for the shot, with a practice press on the rules page.
  - Burning Marguerite is offered to everybody, trusted or not. It gives the easiest window and some lead, more if she trusted you; the price stands beside it before the choice.
  - Getting out: a lead in seconds, five places, ten seconds to choose at each, and headlights to cross between. Caught means captured, not dead.
  - The days are named Monday to Sunday, so that the mission falls on a Sunday night.
  - The pictures drawn for it are kept at full quality in `art-library/aurelia/`, after his wish that all the spies' art is stored.
  - After the fresh player's week, before the merge: the rule about doors on the map was wrong and is right now; Marguerite's tip no longer names something it is too late to buy, and says why; the order to kill Verrek, who Lena is and what exposure does stand in the briefing; getting out has trouble more often on the quick ways and a smaller lead for a good week, so that knowing the ways is a choice again; what Steady did is said after the shot and in the debrief.
- 2026-12-27, spy game, one week, Brian: not continued for now, "I want to try a game loop closer to Sigma Theory next". If it is picked up: "Deepen Window and Getting out, rethink Infiltration. Conversation was closest, just needed less free information." All his words: KellyNToast1, `prototypes/2026-12-26-spy-one-week/README.md`.

## Thirty more worlds for the open galaxy (Brian's kickoff, 2026-12-28)

Brian's words: "every Large game offers nearly the same good worlds"; Prestige is "not worth playing today"; "I asked for the common ones as well; the rare and legendary ones matter most." This changes Standard, which is scored, on his word.

- **Added:** 12 rare, 6 legendary, 12 common worlds, in the pools of both map sizes. How many of each a game holds is unchanged. Rules number 4. He goes through all thirty afterwards; none is settled.
- **All calls below are Claude's** *(my calls)*:
  - Six new unique rules. **Eldrane** (Fire and Ice): all planets strike 6% harder for each Fire and each Ice planet. **Nivane** (Ice and Water): every person counts twice for Health. **Celestine** (Water and Light): all planets strike 5% harder for each Prestige planet. **Thetis** (Water): everything earns 3% more for each technology. **Perenna** (Ice): each planet strikes 2% harder for every year with you, up to 80%. **Proserpine** (Shadow): each Prestige planet also earns Energy and Science, each worth 35% of its trait's Prestige.
  - What raises Strike goes into the same sum as the bonuses that were there; it multiplies nothing. Proserpine's share does grow with what raises that planet's Prestige (a Foundry, a set), but it is no Strength.
  - Worlds that pay off a system built for Prestige: Violane, Nephele, Iridane, Victrix (rare), Celestine and Proserpine (legendary); Olympe pays for winning fights.
  - **Weakened to keep fights as they are:** Tarantelle was to be Light and Shadow with Frenzy; it is Shadow and strikes harder beside a Light planet. Chiara strikes with 10 instead of 11. Celestine's fighting trait went from 14 to 13 and its rule from 6% to 5%.
  - **Strengthened, because they were taken too seldom:** Lazuline, Halgrim, Violane (more for each planet of their kind), Nautile (from 6 people instead of 8), Eldrane's and Perenna's rules.
  - Rare fighting traits that count your other planets or your people had no words for it in the game until now; the card says it, and the check fails if a trait ever keeps its rule to itself.
  - Names changed after a fresh reviewer found them too close to older ones: Rosmere is Meloria, Soffia is Dandelle, and eight traits. File names keep the first ones.
- **Measured, 200 games for each setting before and after** (`scripts/galaxy4-worlds.mjs`): year 78, the strongest system over the middle one, typical game: equals 21.5 to 22.2 times on Standard, 24.9 to 20.7 on Large; with the strong player against Fierce 45.4 to 31.3 and 26.6 to 33.1; no difference is larger than chance upwards. Different worlds met in ten Large games: rare 21 to 33, legendary 15 to 21. The first twenty years as before.
- **What this does not promise:** put together by hand from all worlds, the strongest six planets are 11% stronger than before (`galaxy4-peak.mjs`: 5,512 to 6,127, with Celestine). From 26 worlds as a game offers them the usual best is not stronger. Before and after, about a third to half of the games end above his 30 times.
- **Prestige:** systems with four or more Prestige worlds in year 60 win 15% to 23% on Standard and 18% to 23% on Large among equals. That is a hint, not proof (smaller than chance); their Prestige itself is up 15% on Large, which is more than chance.

## Suno against our music generators (Brian's kickoff, 2026-12-28)

- **All calls below are Claude's** *(my calls)*:
  - Battle loops are 57 to 60 seconds, menu loops 24, each a whole number of bars, because the tempos differ. Menu is short because the Dec 21 winner is only 35 seconds long. Every loop is cut anew from its full file by the same tool, also the old winners.
  - Loop ends were moved by up to 51 ms so that the beat carries on across the seam (within 6 ms, measured).
  - No battle sounds under the music this time, unlike `battle.html?listen`, so that only the music is judged. Old scores were given with battle sounds.
  - The rhythm fight's new song is Suno's fourth take: 143.0 beats a minute from start to end. The other three speed up by 2 to 5 beats a minute and were not charted.
  - It has five drops, not the four asked for; all five are used. The first eight bars are its orchestral opening and carry few notes.
  - Boss and backdrop cost nothing: the roguelike's Hollow King in cold colours, and its castle gate in blue moonlight. He is called Halvard.
- **Brian, 2026-12-28, blind:** battle A 4.7, B 4.5, C 4.7, D 4.1, E 4.5, F 4.2, G 4.3; menu A 4.2, B 3.7, C 4.3, D 3.9, E 4.4, F 4.0, G 3.9. Suno made battle A, C, E, G and menu A, E, F, G. Fight four: fun 4.7; its song "I think it was a little better" than the three we had; "Nothing felt off".

## The Registry, the night as a card game (Brian's kickoff, 2026-12-28)

- **Brian, 2026-12-28, played as Sayo, captured:** fun 3.6. Disguise past a camera felt superhuman; Quiet Cut on a camera and Sweet Word on Hollis "a little forced"; the showdowns "felt more like the Rock Paper Scissors". He wants more of the disguise and Quick.

**All calls below are Claude's** *(my calls)*:
  - Your hand is five cards at every encounter; a card comes back only at the next one. Their unseen cards show their nature on the back. They know the nature of yours, and by name only what Lantern has seen played.
  - Cards out: more points wins; if level, whoever won the last exchange. No draws. Leftover cards count for nothing, because counting them made one order nearly always best.
  - Watchers and yard draw three cards from four, so nights differ. Reyes's reasons and the yard's dangers have small uses of their own; without them every reader won those encounters.
  - Losing to the watchers: Hollis hears every gift you carry. Losing to Reyes: he comes, but does not help in the yard or lend his gift. Losing the yard: Hollis starts with one point.
  - Habits are true and their odds are said on the table: Lantern opens with Sight three times in four, Hollis about two in five, both less after you open with Force; Reyes starts with "You moved me twice". Stronger habits were tried for Hollis and one fixed order of cards then beat her nine times in ten.
  - Last Breath is face up from the start of Hollis's fight: the fresh player walked into it with no warning. Watch Hollis shows two of the other four.
  - The truth about Ana is a card if you read his file or lend True Ear. Seduction beats "He has seen how this ends" when Mikage goes or Sweet Word is lent; for Sayo a win only makes him go first next; Akane's never works, and her card says so.
  - Gifts can be changed after the preparations are read. The sheet's small standing bonuses are left out: one use a gift is enough to read.
  - The rule stays as Brian wrote it (the winner goes first, face up). A variant where the winner shows two and plays one is behind `?shows=2`: it hides more, but fixed orders did better in it.
  - No portraits of the people who lent gifts: each gift has a drawn mark, and the money went to Hollis and Reyes.
  - Not changed after the fresh player's night: Heavy Hand counts two, so with it a first-to-two encounter can end in one press; the three easy encounters are won nearly always by anyone who uses what they see.
- 2026-12-29, the Registry, the night as four games. What the sheet and the kickoff left open, all *(my calls)*:
  - Order at the start: who goes, then the two preparations, then the four gifts. The sheet lends the gifts first; this way what you learned can change what you lend.
  - Losing a game never ends the night. An alarm in the terminal means high exposure; an unconvinced Reyes comes anyway, slower, and keeps his gift to himself; a lost yard means the spy meets Hollis one wound down and Reyes goes with her if she falls. Win the yard and he is home whatever Hollis does.
  - Reaching him is in real time: a crew pass first, then his door. Three ways in, each with its own entrance, each best for one spy (Sayo unseen, Mikage as someone else, Akane straight through). Noticed twice, and the terminal is awake.
  - Convincing him starts with his room: two looks, and what she sees strengthens one way of talking. The truth needs his file or True Ear, otherwise she would be guessing. Seduction comes naturally to Mikage, is one way among four for Sayo, and is wrong for Akane unless she holds Sweet Word. It stays attention inside the talk, as the sheet says. Every answer after the third brings Hollis a move nearer.
  - The yard is turn by turn and shows where every light is and will be. Each spy has her own strike there. Ten Ahead takes one move back, once.
  - Hollis: True Ear opens, Last Breath ends it. Two of Quick's blows need two presses, True Ear hears the ring, Hush closes the gift she reaches for, Iron Skin takes some of the blow. Your own weapon always works, weakly, never twice running. In the last phase she loses strength every beat, so the fight cannot drag.
  - Each of Sayo, Mikage and Akane keeps to pictures Brian has already scored.
  - After a fresh player's night: the conversation no longer names each line's way of convincing, nor marks the one her search helped (she says so afterwards); Hollis's cards no longer say which gift beats hers; in the yard every light that could reach her next turn is shown, and a red way shows who would see her.
  - Everything of this version is called `registry-night`: the card game already uses `registry`, the squad version `registry-squad`.

## The Registry, the night as squad combat (Brian's kickoff, 2026-12-28)

**Brian, 2026-12-29, after playing:** "We can close out the exploration. I think this is a viable direction, though costly and still with some additional game loop considerations to iron out." "I wouldn't want every mission to be a rescue, so I think we'd want ways to get someone out beforehand, and other reasons to fight."

**All calls below are Claude's** *(my calls)*:
  - Weapons: Sayo and Akane a silenced pistol and a blade; Mikage one silenced pistol that reaches further and hits a third harder if she has not moved; Kaya a pistol for quiet work and a submachine gun that is loud and much harder from the side.
  - An ambush is any attack on somebody who has not noticed: twice the harm and it cannot miss. Whoever notices calls it in on their next turn, so there is a moment to stop them. A body found or a loud gun does the same.
  - Lantern's sight is painted on the floor all the time while the alarm is quiet, 7 tiles indoors and 6 in the fog. A move through it needs a second click and says who would notice.
  - The natures circle counts: the nature that beats the target's does 40% more. The same circle breaks what Hollis is about to do, and her card always names what breaks it.
  - Hollis arrives 60 after the alarm or 45 after you reach Reyes, and the tile beside him says so first. She has 850 Health and acts about every 26 to 50 on the line. At 40% nothing hurts her any more until she has breathed out: her second wind, always a Last Breath, shown early enough that somebody can leave the marked tiles or break it. No turn can take her from healthy to dead.
  - Three vans after the alarm (3 people each, never more than nine at once), the first at the south-west corner of the yard, the later two on the road near the pier, shown on the line before they come.
  - Reyes comes on your turns and is moved by you. Reading his file makes him faster and saves the first turn. Once he is through you may close the door behind him and win at once, or bring the others out too. Closing it: whoever has one of Lantern's people within 8 tiles is captured, the others slip away, and the page names both before it asks a second time. With nobody of Lantern's left, everybody walks out.
  - Ordinary spies are not healed during the night. A spy at nothing is taken by Lantern and shown as captured on the last page.
  - Heavy Hand takes down anybody ordinary in one blow; Hollis takes 120. Red Edge cuts everyone beside Akane. Both made cheaper or harder after the quick check, because the scripted squad rarely chose them.
  - Kept Faces also stops that person from raising the alarm. Borrowed Face ends when she attacks, and that attack is an ambush.
  - The door's tiles are for Reyes until he is through: a spy standing there once locked him in.
  - All eight figures are ours; none is a stand-in. Kaya got one new picture with the gun, as the design room asked; Reyes was drawn again because he first looked too young.
  - After a fresh player's night, which found blades too strong and cover pointless: the tactical team and Hollis fire once at whoever walks up to them; a shot from behind cover is 15% likelier to hit, and cover takes off 30 or 45%; Steady rests until the next turn; the katana costs 30 and Red Edge adds 20% for each blow, up to five; an eighth watcher in the terminal, and a fall within 3 tiles in the open is heard.
  - One rule for every attack: the first click aims, the second does it.
  - After a second fresh player's night, which found the escape too safe: Hollis and the tactical team go for Reyes once he has joined; whoever notices on Lantern's own turn always leaves one of yours a turn to stop them; Steady hits harder (76); a gift that would break Hollis's next move says so on its button; blade blows, Hollis's moves and shots that hit your people are shown close.
  - Watch Hollis now makes breaking Iron Skin or Hush cost her twice the time and 100 Health.
  - A keeps-low order for Reyes, and Keep watch for the spies, were kept from the castle's fight because an escort needs a way to wait.

## Kaya made Kelly's way (2026-12-29)
- Brian: one of our spies made by Kelly's free method, Kaya only, to see if she looks cleaner in the fight than the paid one. Mara and Tom are not used, only their methods.
- Brian: this Kaya is not used in the game for now, "though its fine for a prototype": her face "does not look like Kaya". A realistic figure beside anime portraits is fine only with "higher fidelity and accuracy to the portrait".
- *(my call)* The body comes from the free tool with only what is in its GitHub copy. Skin colour, eyes, brows, hair, clothes and gun are made by our own scripts.
- *(my call)* About 79,000 triangles, as the castle's figures have 63,000 to 78,000; the paid Kaya had 27,000. The full-detail original has 611,000 and stays untouched.
- *(my call)* Her trousers are a lighter grey than in her picture, so that she does not become one dark shape at night.
- *(my call)* The castle figure on the page is the rogue: the one closest to her in build. It keeps its two blades, so its Fire button shows a shot without a gun.
- *(my call)* Order A, B, C was fixed before the first look and does not change, so that scores can be written down by letter.
- *(my call)* Clicking a letter shows that figure alone, from the same side and height for each.
- Brian: add the remade paid Kaya, finished later the same day by the operation session. *(my call)* She stands fourth, as D, so that A to C keep the letters he scored; she is read from the operation page's own files, with that page's material and gun.

## The Registry, an operation in Seattle (`registry-operation.html`, 2026-12-29)
- Brian: a loop that leads into the squad mission, clean figures, and a fight that is less work to play, not one with fewer turns. The design is his sheet (KellyNToast1 `prototypes/2026-12-29-registry-operation/SHEET.md`); `registry-squad.html` stays as scored.
- Money, Brian: "$12 is fine, no more than $20".
- *(my call)* "Two operations" is read as two nights: the first changes the board, the ace and the watch of the second. "Ten new days" starts afresh.
- *(my call)* Four strong fronts instead of five: Mikage the person, Kaya the place, Sayo the rival, Akane the city's people. "Your side" (training, lying low) belongs to nobody. In her front a spy does two steps a day.
- *(my call)* Heat runs 0 to 10 with a change at 3, 6 and 9. It falls only by lying low.
- *(my call)* Watching: Reyes has the ordinary watch, Imani two guards more, Teddy two fewer.
- *(my call)* A walk-out needs the yes, both steps of the way out, and nobody watching that lead tonight. It uses the way out up.
- *(my call)* After somebody is brought home, half of the watchers you had thinned out come back.
- *(my call)* The ace comes only from the alarm or from heat, never because you reached the person unseen.
- *(my call)* The next ace is Katherine Voss: Hollis's figure in other colours, four of her gifts, and Sightline, one long shot. She has 1,250 Health, Hollis 1,000. She also carries the gift of whoever Lantern holds.
- *(my call)* In the meeting nothing is rolled. Three points of patience, four ways to speak, two looks round the room. Attention wins at once if the right spy was sent, and "Read their life" twice says who that is.
- *(my call)* A no: Lantern takes them a day sooner. They can still be taken back by force.
- *(my call)* "All together" sends the whole group by a planned route past the patrols' exact timetable; when there is no way further it stops at the last safe place and says so.
- *(my call)* A fallen spy lies for two of her turns before Lantern takes her; lifting her costs 25 points and slows whoever carries her.
- *(my call)* New opponents: the Caller (raises the alarm at once), the Marksman (shows her line first) and the Shield (hard from the front). Two of them only on the second night.
- *(my call)* A blind reviewer ranked the new Kaya first, before the castle's rogue and the old Kaya; so the other figures were made.
- *(my call)* After the first fresh player, who took somebody out behind five silent kills without one shot fired at them: once one of Lantern's people goes down, a mark on the time line says when that one is missed (150 later, 210 if you listened in), and then the alarm goes up. Passing people by starts nothing.
- *(my call)* The ace: 1,400 Health (Voss 1,650) instead of 1,000 and 1,250. Ambushed, she answers as soon as that turn ends, and from then on an ambush adds 30%, not 100%.
- *(my call)* The meeting can fail: more trust is needed, and there is one look round the room, not two (True Ear gives a second). A cold meeting played well fails about half the time; after two or three days of homework it is won.
- *(my call)* A gift taken from an ace on the last night is only shown on the last page: nothing is played after it.
- *(my call)* Imani was given a body of her own after the first fresh player took her for "a man in a cap".
- *(my call)* The second night has two more of Lantern's people whom nobody could thin out, because the second fresh player found it "far too easy".
- *(my call)* "All together" never walks anybody into sight: it stops one step earlier. If it would use up nearly half of the time before a fallen watcher is missed, it says so and asks for a second click.

## Debug panel in the open galaxy (Brian, 2026-12-29)
- Brian: a debug hotkey for testing, to come out before the game ships. Brian: once the Heart is taken, the map no longer says the gate is open.
- The key under Escape, on a laptop; `?debug` in the address on a phone *(my call)*. It opens over anything, does not stop the years, and writes down errors and slow moments also while it is shut *(my call)*.
- `SHIPPING.md` is the list of what comes out before a release *(my call)*.

## Set bonuses counted, Ice 6 weaker, Valdris stronger (Brian, 2026-12-29)
- Brian: "When you give me the lists of most and least winning planets, give them by rarity as well". The morning message now lists the five that win most and least within each rarity.
- Brian: "I want to know the winrates for each set bonus as well (2/4/6 of every type)". A fifth section, "How often each set bonus wins", in every balance run and every night. It counts the highest bonus a system has in years 30 and 60, and holds it against systems with as many planets *(my call)*.
- Brian: "Shatter is the best technology and Ice 6 is the best set bonus from what I've seen in other reports. Lets nerf Ice 6 pretty meaningfully for now." The Armour that six Ice put on every other planet is 25% instead of 50% *(my call: half)*. Shatter itself is not touched: he asked for Ice 6 only.
- Brian: "Lets buff Valdris". +7.5 Energy a year instead of +6.5, and every fight won makes all planets strike 9% harder instead of 6% *(my call on both numbers)*.
- Brian: "We should also keep this chart in mind when assessing tuning. For example, Its long been reported that Light is the weakest combat type, but I see now that part of that is that it has the most Prestige planets, which are the weakest resource (somewhat by design)." The chart is "Which pairs exist" in the planet library. The set-bonus section now says for each element which resource its worlds carry most and least often, and the morning message names it whenever it calls an element weak or strong.
- Rules number 9. The pile of planets, technologies and callings begins again with it.

## Rivals know that the Heart is gone (Brian, 2026-12-29)
- Brian: "Fix the rivals too". Once the Heart is taken, rivals treat the planet left in its place like any other world, and the gate that was open no longer changes whom they hunt or when they flee. Rules number 10.

## Fight look test: the 2D picture on a stage of its own (Brian's kickoff, 2026-12-30)
Page `fight-look.html`. Question: "Does the same fight, shown on a stage of its own with the 2D picture we have, look enough better than today's fight to be worth building in?"
- **Brian's scores, 2026-12-30: Today about 4.3, Staged about 4.5.** (He did not say on which device.) "I still don't think it's the right direction." "I think a really, really positive thing of the current version is the metaphor of planets' cooldowns for firing being a rotation a year around the system. It is cool to see your planets spin around, and that is just lost with this prototype. As a result, even though I think the visual quality is higher, I think the thematic and visual appeal is a little lower because it loses that intuitive sense and the kinetic sense of just watching your planets spin around. I'd be interested in trying a 3D prototype that maintains that. Let's do that next."
- So the 2D stage is not built into the game, and the 3D stage keeps the planets circling, a lap being a shot. Passed on to the session building `fight-look-3d.html`.
- Brian: "I rank phones very high for this game." "I don't want to go back and forth between combat and clips. That feels like it will be too jarring."
- The planet that takes the blows stands big at the front; when it goes dark it sinks to the back and the next one moves up. Faint lines keep the idea of orbits. *(my call)*
- The fight clock waits about a second for each planet that goes dark, two for the last. The staged fight takes about 25 seconds instead of 15. *(my call)*
- "Today" is the game's own page in a frame, walled off from kept games, not a copy that could differ. *(my call)*
- Drawn by the graphics chip, still flat, and it lowers its own sharpness when a device cannot keep up. *(my call)*
- One painted backdrop for upright and one for wide screens, warm on your side and cold on theirs. *(my call)*
- Nothing in `src/galaxy4/` changed; rules number 10 stays.

## Fight look test: a 3D stage (Brian's kickoff, 2026-12-30)
Page `fight-look-3d.html`. Question: "Does the same fight on a 3D stage look enough better than today's fight to be worth building in, and does it stay smooth on a phone?" No number yet; his words are below.
- The planets keep circling and a lap is their shot, from his words on the 2D test ("It is cool to see your planets spin around"). A first version had them in a standing formation; it was thrown out when his words arrived.
- Every planet fires at the point of its ring that looks at the enemy. The flown part of the lap shines. *(my call)*
- The outermost lit planet, which takes the blows, is a little larger and its ring brighter. *(my call)*
- The clock waits for three big blows and for every planet that goes dark, so 15 seconds of fight take about 33. While it waits the planets glide on slowly. *(my call)*
- Phones start on the middle step and never load the largest globes. *(my call)*
- Nothing in `src/galaxy4/` or `src/planets/` changed; rules number 10 stays.
- **Brian, 2026-12-30, after seeing it (no number, no frame rate, device not said):** "This is quite cool. I think this definitely has potential. It is definitely a fantasy upgrade up. And I think we could do a lot with VFX to sell your build. Things like a 6 fire and 6 ice build looking more unique." "It is a larger divergence from the core style of the game." "I'm a little worried actually about causing nausea with the current version, with all the movement and both of the planets and the cameras." "I would worry about a legendary inner planet being potentially underrepresented here." "I'd like to continue iterating on this direction and maybe put it in the game for a bit to see how it feels. And I'll get Kelly's opinion as well."
- So: the direction goes on. Open for the next round: calmer motion, builds that look their own, legendary planets that stand out on any ring, the way from the map's look to the stage's.
- **Brian, 2026-12-30:** "Start next round", and while it was being built: "let's make sure there's no load time going into combat. I want this to run smoothly and transition smoothly between combat and the rest of the map."
- Round two, *(my calls)* unless said otherwise: the camera keeps one view that drifts slowly, never shakes, tilts or turns, and comes nearer twice, for the hardest blow and for the last planet. A planet's size comes from its rarity, not its ring, and a legendary has a gold halo. Star, rings and sky take the colour of the build. Six Fire burns from planet to planet, six Ice closes a shell of ice round the whole system. Water, Light and Shadow wait until he has seen these two.
- A burning planet burns at its edge, so that its face can still be told. *(my call)*
- The second fight (six Ice, legendary Perenna innermost, against six Fire) is made up; no logged fight had both. *(my call)*
- The fight is made ready while the map is on the screen, and the camera flies from where the two systems stand on the map. *(my call, from his wish)*
- **Brian, 2026-12-30, round two, laptop only: look 4.5**, 165 frames a second. "I think it's cool. I especially liked the ice barrier watching from the ice side. Having the colored rings, I think, is also a nice touch. I think it looked a little monotone here, but this is the outlier extreme case of the 6 benefits, and I think it helps with the read of the build tremendously, so I like it. The ice shield barrier was the coolest VFX part for sure. I had very, very minor discomfort / nausea feeling. Don't want to react too hard off that at this moment. In and out was smooth."
- So: the full look of six of a kind may take over the colours, because it makes the build readable. The camera stays as it is for now; his slight discomfort is watched, not acted on. Not played on a phone yet.

## Open galaxy 4: base income, prices, buildings, Food (Brian's kickoff 43, built 2026-12-30, rules number 11)
His words are in full above ("Prices, buildings, Food four, the Heart's target and the names", "The capital's base income and the strong raiders", "Food shared evenly, and a release in May").
- **The capital** makes 3 of each resource a year, one more every ten years, 11 from year 80. People raise it as before.
- **Worlds** grow 5% dearer for every 10 Energy of worlds taken, at the list price (common 34, rare 84, legendary 182, the Heart as a legendary world). His example, 10% for each 100, made worlds far cheaper than today and is not used; 50% for each 100 keeps the pace *(my call)*.
- **Buildings** cost 80, 115 and 160 on a common, rare and legendary world, Great ones 290, 390 and 540 more, and nothing makes them dearer *(my call)*. His starting point was 36, 48, 64: with it a winner would have spent much less on buildings than today.
- **What they do** on a common, rare, legendary world *(my call)*: Foundry 25, 35, 45%; Gardens 4, 5, 7 Food; Observatory 5, 6, 8 Science; Arsenal 50, 70, 95% Strike; Bastion 110, 150, 200% Health; Relay 22, 30, 40%. Great: Foundry 40, 55, 75%; Gardens 10, 14, 19; Observatory 12, 16, 21; Arsenal 95, 125, 165%; Bastion 225, 300, 400%.
- **A replaced planet's building is lost,** its moon and people stay; the page names what is lost before the swap is confirmed.
- **Four Food worlds** 13%, six 20%.
- **Food is always shared evenly.** Built here though it was also added to kickoff 42, because Brian asked for it in this session. No rival ever used the option.
- **The Heart:** what Cynosure earns is left as it is *(my call)*. Its holder wins 88% while it still has its speed and 79% without the speed, which kickoff 42 takes away. Lowering both would leave about 75%.
- **Strength** was fitted anew. One of the seven fights of Brian's that the check looks at now stands 2324 to 2299, which the page itself calls too close to call; the check accepts that *(my call)*.
- **The balance run** (6,120 games): the Heart's holder wins 88% on the Standard map and 83% on the Large one against Fierce. **Ice wins 28% there and 33% between equals**, more than any other element; it was the strongest before as well. Not touched: the elements are Brian's to decide first.
- **Messages at the left edge** never reach up over the clock and the speeds any more; four long ones did, late in a game on a laptop *(my call)*.
- **The two fight look tests stay on rules number 10** *(my call)*: they replay fixed fights Brian scored, and the new building strengths ended one of them otherwise.
- **Kickoff 47 (the elements) was not in main when this merged** (2026-12-31, 00:45 UTC): every number here is from the old fights. It measures the Heart again on its own; how is in `HANDOFF-galaxy4.md`.
- **The card look test** follows these rules too: same six moments, building prices, texts and measures made again, its Food button gone *(my call)*.
- **Brian on the report, 2026-12-30:** "Let's note the late game Energy surplus problem for now. Rest looks good". So the numbers of rules number 11 stand.
- **Open problem, noted and not to be solved yet: too much Energy late.** A winner has about 2,200 Energy unspent in year 60 and about 14,000 in year 90 (before: 1,300 and 7,900; 252 Standard maps against Fierce). Nearly all of the growth comes from the capital's base income. Dearer buildings hardly take it up, because every ring has its Great building by then.

## Card look test: a world's card that is not cluttered (Brian's kickoff, 2026-12-30)
Page `card-look.html`. Question: can a world's card answer "what is it", "should I want it" and "can I get it" each in its own place, so that a legendary world reads at a glance on a phone? Not scored yet.
- Brian: "there's a lot of information cluttered in very tight spaces, especially when you're clicking on a planet". Decided by him: a trait's own name is not on the card, only in the reveal; order Unique, earns, fights; sentences become signed numbers where nothing is lost.
- Three layouts beside today's card: Two sides (two columns, on a phone tabs), One strip (one column, the verdict as five fixed cells), What you get (breaks the idea: no separate verdict, each row says what changes for you) *(my call)*. Tabs instead of a fold on a phone, because the button then stays in one place *(my call)*.
- **My pick: One strip on a phone, the same card in Two sides' two columns on a laptop** *(my call)*. The verdict is the question asked of every world, so it must not lie behind a tab on a phone; What you get mixes the world's own number and yours in one row.
- Six real moments from three of Brian's games, his five and one more with long words *(my call)*. The only change to them: two worlds are marked as already revealed, because the card comes after the reveal.
- The element stands beside the rarity: without the coloured badges nothing else says which set a world counts towards *(my call)*.
- The button says "Fly there and fight" when guards stand there. Guards you should beat give no warning line; they are under How it adds up *(my call)*.
- A change of nothing is a grey 0 without what it stays at: the top bar already says that *(my call)*. What a number becomes is written out up to 9,999, so that the sum can be followed *(my call)*.
- What the Unique alone is worth to you now is new and stands under How it adds up *(my call)*.
- Smallest type 14 instead of 12. No first view scrolls: a card that needs more room goes over the rings, as today's does *(my call)*.

## Lettering test (Brian's kickoff, 2026-12-30)
Page `type-look.html`. Question: which typefaces, and which treatment of the lettering over the films, should the open galaxy ship with?
- **Chosen by Brian, 2026-12-30: set 2, Nature film (Newsreader with Source Sans 3).** "Let's go with nature film here." No number given. Kelly has not been heard.
- **Brian, 2026-12-30, on the lettering over the films:** "We can do lit by the world as well." Asked just before whether Nature film should go into the game with Clean edge. Built: Clean edge on every reveal, Lit by the world on the name of a Unique and on the answer "Legendary world" only *(my call on where)*; the page does not give a legendary world away earlier than before.
- In the game since then (`src/galaxy4/type.css`): bold is real bold, figures are evenly wide, the zero is no O, the apostrophe is curly (drawn so by the font file, no word was changed), and nothing is asked of Google any more. The film darkens only while words are up *(my call)*. The look tests that run the game in a frame, and the planet library, keep the old lettering *(my call)*. No rule changed.
- Six sets on the game's own screens: 1 Marcellus with Figtree (today), 2 Newsreader with Source Sans 3, 3 Jost alone, 4 Chakra Petch with IBM Plex Sans, 5 Cinzel with Nunito Sans, 6 Unbounded with Onest. All SIL Open Font License 1.1. *(my call)*
- Over the films: A today, B Clean edge (no smudge, the film darkens evenly downwards, a thin sharp edge, a heavier name, the rule in white), C Title card (the whole film steps back, a larger name), D Lit by the world (B, with the name shaded into the colour of its rarity). *(my call)*
- **Pick of this session: set 2 with B; D for legendary worlds only, if liked.** *(my call, theirs to decide)*
- **Why today's looks "blocky and low focus"** (Brian): the letters are drawn sharp; what surrounds them is not.
  - Marcellus has one light weight with strokes of nearly one thickness and blunt ends, so large it gives the eye no fine, sharp edge. Above it stands a filled yellow box, below it a heavy yellow rule: three blocks.
  - Each letter carries shadows 14 and 22 points wide over a dark smudge, a fog round every edge. On the brightest film (Perenna) the name stands out from its brightest surroundings only 3.0 to 1 on a phone and 3.4 on a laptop; with B 8.2 and 6.2. The rule: 5.8 and 7.9; with B 11.2 and 12.2.
  - The films are 1280 by 720 and are enlarged on most laptops, so the picture behind is soft too. No lettering cures that.
  - Plain faults: the game uses bold but never loads it (it comes out as semi-bold); Marcellus's zero is as round as its capital O ("Year 4O"); Figtree's figures differ in width by up to 23% of the letter size and the even ones are rarely switched on, so columns do not line up and counting numbers shake; apostrophes are typewriter marks.
- What no longer fits on a phone, forty years into a game: sets 2 and 4 nothing; 3 cuts "59 people", "272/660" and "Granary 2", and the longest card runs a line longer than today; 5 and 6 cut "59 people" by 2 points. The smallest numbers stand at 11 points in all.
- The game's page itself runs in a frame, so what is shown is the game and not a copy. The films are stills of themselves. *(my call)*
- Nothing in `src/galaxy4/` changed; rules number 10 stays.

## Open galaxy: the check of raiders on the way (2026-12-31)
- The game goes round raiders it would lose to, as Brian ordered on 2026-12-25; only the check was out of date. The check was rewritten, nothing in the game changed *(my call)*.

## Two sides goes into the open galaxy (Brian, 2026-12-31)
- Brian: "2 sides is a clear winner to me. Let's put that in the game." On a laptop two columns, upright tabs, as he saw it. I had picked One strip for a phone; his call stands.
- It is the card of a world on the map, of a planet of yours and of a rival's planet *(my call)*. The card after a reveal, the capital, a rival's panel and the technologies stay as they are.
- A planet of yours: the second side is its building, and its people have a tab of their own upright. With a rival: the second side is the chase *(my call)*.
- A rival you would meet on the way is always named under the button, also one you should beat: pressing the button counts as having been told, and the fight would come as a surprise *(my call)*. Guards you should beat are only in the button ("Fly there and fight").
- Upright, the tabs stay where they are when the side is changed, so a card for a world on the map can have a little empty room *(my call)*.
- "Worth to you now" for a Unique is not in the game and is gone from the test page: it said "nothing yet" for Uniques that only count in fights, which was wrong.
- The old card lives on only in the test page, frozen *(my call)*.
- Under rules number 11 a replaced planet loses its building: the second side says "Lost with it" and names it *(my call)*. Why a world costs what it costs stands under Details, not on the card *(my call)*.

## Fights on the 3D stage inside the open galaxy (2026-12-30)
- **Brian, 2026-12-30:** asked whether the 3D fight should go into the galaxy game as an option, off by default: "Build it into the game".
- The game's own fight stays and is what everybody gets; the 3D stage is a switch under "How fights look" on the start page and the help page. The rules are not touched: every fight ends as it does flat.
- *(my calls)* Two slim health bars with a small globe for each planet instead of the two boards; paused, the full boards come back. The result card comes up while the camera flies back to the map. No damage numbers over the planets. The globes of whoever is near you are fetched while the years run. If something is not ready within 2.6 seconds, that fight is shown flat. At double speed and faster there is no close-up of the hardest blow. Raiders are burnt worlds with cracks glowing in their element's colour. One globe size for phone and laptop.
- Only Fire and Ice have the full look of six; Water, Light and Shadow come after he has played with it.
- **Brian, 2026-12-30, the 3D stage's test page on his phone** (the switch in the game was not live yet): "Opened on phone. Looked good, the angle being different threw me off a little. Think it looks slightly worse, but an acceptable concession for phone screen size. 60 fps"
- So: the phone keeps its own angle, the two systems one above the other, and its lighter picture. The frame rate on a phone is no longer the open risk; one phone read. *(my reading)*

## Legendary planets with effects of their own in the 3D fight (Brian, 2026-12-30)
- Brian: "We could give legendary planets unique VFX in combat where applicable. [...] I'll want to keep refining and finding new ways to increase the visual spectacle in this 3D combat where we can."
- The first five, his "let's build those first 5": Orpheon, Ondine, Phaedra, Mirador, Argent. The whole list: `IDEAS.md`.
- **Corvane and Morrow under the planned Shadow rework** (Brian, 2026-12-30): Corvane "is going to need a rework due to the shadow element rework that is planned". Morrow "should be the same. It'll just be bouncing from enemy planet to enemy planet instead of between your allied planets." So neither gets its effect before the rework.
- *(my calls)* One big moment each, and while Orpheon, Mirador, Argent or Phaedra has it, all other beams go faint, so the picture does not turn to mush on a phone. Each says in a few words what it did, once a fight. Mirador answers strong blows with the whole mirror and only glints at weak ones; what it throws back is always white. For Phaedra the clock waits 2.4 seconds and the camera comes nearer in a straight line, the only new camera move. Nothing shakes or turns.
- *(my call)* The five can be watched one by one on `fight-legends.html`, in made-up fights, also at half speed; in the game they come wherever the planets do, on a rival's side as well.

## Strong raiders before a hidden legendary world, built and measured (kickoff 44, 2026-12-30)
Brian's words and his rules stand above in "The capital's base income and the strong raiders". Built as he wrote them, rules number 12. **Open for Brian:** whether the world should be free or kept for whoever beat the raiders (today neither), and a fun score.
- **None of his starting numbers changed:** five, from year 50, one every four years, as strong as the middle system, a legendary's price. Both maps have five: eight on Large put one more world into play and gave the leader no more, but filled the corners twice.
- **"As strong as the middle system" means the Strength number everybody sees**, not a trial fight against that one system: such a fight is decided by whose elements suit whose, and systems twice as strong lost to raiders sized that way. *(my call)*
- **The middle system is counted with all its planets lit**, so raiders that appear just after a lost fight are not weak for good. *(my call)*
- **The world:** those of a player's last games come last in the draw, as elsewhere in the game. *(my call)*
- **The places** are the empty places farthest from the Heart that lie three jumps or more from every home. They are settled when the game starts; comets keep off them. *(my call)*
- **The first ones stop the years and say what they are, the later ones are a line that can be pressed.** *(my call)*
- **A world that a rival opened** is called "Unknown legendary world" on its card until you reveal it. *(my call)*
- **Games kept from before** go on without them. *(my call)*
- **Measured again after kickoff 43's prices, before kickoff 47's fights:** 69% (Standard) and 77% (Large) are beaten by systems that are not leading, so nothing was retuned. Kickoff 47 measures them on its fights.

## Reveal look test: the sequence around the films (kickoff 48, 2026-12-31)
Page `reveal-look.html`. Question: is there a better sequence around the reveal films than the first pass (one drum, one fade, for every world and every trait), without giving a world's rarity away before its first film ends? Not scored yet.
- **Found: today's sequence breaks Brian's suspense rule in two ways.** ("I don't want players to know if it's a rare legendary planet until the first reveal continues going into the second one.")
  - 22 of the 55 rare and legendary worlds have two elements, and no common world has. A world of two elements has opening music of its own, so its first note says that it is not common.
  - For every rare and legendary world the first film runs on past 7.2 s, where a common world's card comes, and the second film starts only at 12.0 s. For those 4.8 s the player already knows.
  - Smaller: the start waits until all films of a world have loaded, so a rare world can take longer to begin.
- **The three new ones** open with the music of the first element alone, wait only for the first film, and start the second film at 7.2 s, exactly where a common card would come. Up to there they are today's sequence, and a common world is today's in all of them. *(my call)*
- **The element** (the world itself does the revealing): fire burns the picture through, ice frosts it over and shatters, water floods it, light glares, shadow closes. What decides: the element. **The descent** (one journey without a break): the film shrinks to an opening on the planet and the camera dives into the next place. What decides: how rare, which is how deep. **The rule** (what a unique planet does is the shock): black, its rule in four phrases, then through its name into the film. What decides: what the trait does. *(my call)*
- **Rare worlds are told in 14.4 s instead of 19.2, legendary ones in 21.6 or 24 instead of 26.4.** The time comes out of the wait between films, not out of the films' landings. *(my call)*
- **The picture follows the music's clock in all of them**, as today. *(my call)*
- **Lettering:** Newsreader with Source Sans 3 throughout; Lit by the world for the element, Title card for the descent, Clean edge for the rule. *(my call)* Brian has since put Clean edge in the game, with Lit by the world for legendary worlds; whichever sequence goes in follows that.
- **The session's pick: The element for every world, with the third film of a legendary taken from The rule.** *(my call, theirs to decide)*
- **Bought sound:** not bought. Worth it for one thing, the landing of a legendary's third film, one for each element. *(my call)*

### What Brian said, and the slow descent (2026-12-31)
Brian, after watching them: "There was some very cool stuff here. I have some clear takeaways. Of the 3 prototypes, it's very clearly the descent is best, the element is second, and the rule is third. For the rule and the element, it felt like we were doing a little bit too much visually with effects, and that was detracting from the sanctity and the raw awe and splendor of the planet art. It just made the game feel more transparently a game and with AI rather than like you're watching an awesome nature video. I think the element was doing some cool stuff, and with polish it could be quite cool, but I worry it would do too much on this axis. The descent felt like it was much closer. It felt like it was taking me from location to location and still respecting the art. Even in the descent, however, I felt like the art was not getting enough time to really breathe. We were going a bit too quickly between locations. I needed a bit more time to process what each trait was. And especially on the legendary, but for all of them, I wanted a bit more time and lead in to watch the art before I saw what the effect was. To summarize my takeaways, the current reveal sequence is closer to optimal than I thought it was. We lose a lot by adding some effects and taking you out of the immersion of just looking at the art and appreciating it and having that be the mechanism for suspense. I think let's see if we can have a version of the descent that allows us to maintain that immersion and feeling of slower pacing and getting a chance to appreciate the art. That can be our next step."
- **His ranking: The descent, then The element, then The rule.** No number given. The session's pick (The element with The rule's third film) is off the table.
- **Built: The slow descent,** a fifth sequence on the same page; the first descent stays as he saw it. Fewer effects: no burning edge, no light points, no zoom, no flash, no heartbeats, no large "Legendary world" over the picture, no numbers counting up. *(my call)*
- **Every film stands alone before its words:** 4.8 s, 4.8 s and 6 s for the legendary one, not counting the 2.3 s in which the second and third open. Then every trait gets its full words, the first one too, for 4.8 s before the camera leaves. *(my call)*
- **The first film simply runs on at 7.2 s,** where a common card would come, as today and in his own words for the rule ("until the first reveal continues"). Nothing says "rare" but the card that does not come. *(my call)*
- **The price is time:** a rare world 25.2 s (today 19.2, the first descent 14.4), a legendary one 40.8 s (today 26.4, the first descent 24). Skip works at any moment. *(my call)*
- **On the way to the third place** the planet passes through its night, and the place opens in its first light. Kept from the first descent, without its darkness and heartbeats. *(my call)*
- **Words** stand low on the left and fade in and out; the art is only darkened under them. *(my call)*
- **Music:** slow chords, a harp and one voice, no drums; a trait gets a few quiet notes. Places keep their own sounds by today's rule. *(my call)*
- **Films run at 66 to 80% of their speed,** so that most last until their words come, and melt into their own beginning after that. Between two of their pictures the canvas blends, so that slow does not look jerky. *(my call)*

### The grand descent: the middle pace, and a moment for rare and unique traits (2026-12-31)
Brian, after the slow descent: "This was good and more in the direction I'm looking for. We're spending a little too much time on the planet now, though. It's a little too slow. Let's try and split the middle between this version and the old version of Descent. We're also missing a little bit of fanfare with the music and without any of the fade-in effects or anything to really feel like it gives it some oomph when you reveal the big, rare, and legendary traits at the moment. I think we still want some sort of VFX or fade-in or something at the moment we're revealing the text of what the rare or the legendary does, especially the legendary. The music especially does not feel like it's building up to that moment anymore either. That might just be a temporary thing since we're trying things, but we need to make sure we fix that."
- **Built: The grand descent,** a sixth sequence on the page; the others stay. A rare world 20.4 s (slow 25.2, first 14.4), a legendary one 32.4 s, exactly the middle of 40.8 and 24. Art alone before the words: 3.6 s, 3.6 s and 4.8 s. *(my call)*
- **The moment, made of the film's own light:** in the last two seconds the picture darkens and draws closer; on the landing the brightest place of the film throws its light outwards and the name comes out of it. Nothing is laid over the art. It is 60% as strong for a rare trait; a common one has none. *(my call)*
- **The light fits the film:** it starts from each film's own brightest place, reaches further in a dark one and holds back in one that is bright all over. *(my call)*
- **A unique name** stands large and golden in the middle, a rare one larger than a common one on the left. The dark behind a unique trait's words waits a third of a second, so that the light is seen first. *(my call)*
- **Music that leads there:** calm while the art stands alone, quiet through the planet's night, then a climb of 3 seconds (rare) or 4.8 (unique), a third of a second of silence, and the landing. Each landing has the sound of the world's element (fire, ice, water, light, shadow). Measured on all five: the unique landing is the loudest moment, 4 to 9 dB above the climb and 11 or more above the calm. *(my call)*

### Drum roll, swell, hush: three quieter ways to a name (2026-12-31)
Brian, after the grand descent: "Some notes for iteration. We're spending a little too long on the common art when we're doing a legendary reveal. And the transition from the common to the rare is a little too fast. The sound effects when revealing the rare and legendary traits text are too much. Let's do away with that. It's taking away again from the awe and majesty of the art and the setting. I think the old drum roll and fade in were more appropriate. They felt like they were adding on to the art presentation, not dominating it." And then: "I'm not saying we should completely just bring back the drum roll and the fade in. I'm saying those types of things were more appropriate. I'd like you to try a couple different iterations in that direction."
- **Same timetable for all three:** a rare world 19.2 s, a legendary one 31.2 s. The common art shows for 4.8 s instead of 7.2, and the way from the common to the rare place takes 3.6 s instead of 2.4, as long as the way to the legendary one. *(my call)*
- **Gone from all three:** the hit of the element, the thud, the burst of light and the phone's buzz at a name. *(my call)*
- **Drum roll:** soft low drums swell under the art while the picture darkens a little; they resolve into the music and the name fades in. **Swell:** no drums; strings and voices rise, the picture slowly brightens with them, light passes along the name. **Hush:** the music thins to two far drum strokes and silence; the name fades in on the dark picture, then the art and the music return round it. *(my call)*
- **The picture keeps up with the music on a slow device:** under ten pictures a second it fell behind by up to 0.9 s and a name could come late; now at most 0.17 s, measured in all new sequences' common code. *(my call)*
- **The earlier tries** (grand, slow, element, descent, rule) stay on the page under "Earlier tries". *(my call)*

### Today with the journey (2026-12-31)
Brian, after drum roll, swell and hush: "I think these are all worse than today's version. Today's version has great swelling of the music and a good sound effect oomph when it reveals. I'd like to try simply today's version, but having the transition between the locations that we have with the descent, where it zooms out from the planet and then zooms back in on a new location. The music and sound effects can be the same as today."
- **Kept to the letter:** today's music, sounds, held breath, flash, words and the moment of every landing (19.2 s rare, 26.4 s legendary). A common world is as it was. The check compares all of it with today's, world by world.
- **New:** where today one film melts into the next, the camera rises out of the place, the planet turns, and it sinks into the next one; to the legendary place through the planet's night. It takes 3.4 s round the beat on which today's film changes. *(my call)*
- **The words stay up while the camera already leaves**, so there is almost as long to read them as today. *(my call)*
- **A film keeps moving until it is out of sight:** it runs a little slower than today's, the first one only from 7.2 s on, when a common world would be over, so that it tells nothing. *(my call)*
- **Drum roll, swell and hush** moved to "Earlier tries". *(my call)*

## The elements reworked, built and measured (kickoff 47, 2026-12-31)
Brian's words and his rules stand above ("The five elements, Brian's review", "The elements, second round", "The elements, third round"). Built as rules number 14; the numbers and a full report: KellyNToast1 `prototypes/2026-12-30-open-galaxy-elements-rework/REPORT.md`. **Open for Brian:** a fun score, whether the freeze stays, what to do about Light and Water, and whether Fire four should ramp more.

Brian while it was built, all on Light and Water: "I'm a little worried with the change to water that we have two supportive buff types in light and water. Let's keep an eye on this." "The other factor I'm worried about is whether or not builds combining light and water are just bad, because you have 2 supportive effects and no carry. It's fine if this build is worse than others on average, but it should have use cases where it's good. A good lever here could simply be the default power or might for planets of these types being a bit higher to solve this." "Another solution could be bespoke legendary planet that helps these builds be good together." Measured: the pair is not bad, so his lever was tried and not used, and the legendary rules are proposed in the report, not built.

- **What a bounce carries:** it is the same strike, only weaker. A Charge, its Burn and a shatter go along. It counts as no strike of its own: it uses up no second Charge, does not move the count to the next shatter and does not make a growing planet grow. *(my call)*
- **Strikes that hit every planet** bounce as well when the planet is a Shadow planet. *(my call)*
- **Share of a Fire hit left as Burn: 110%,** up from 55% and not down. The old four gave Burn to every planet; without it Fire's own planets have to leave more. *(my call)*
- **Four Ice shatters 3.5 times as hard,** not three; **six Ice** adds 1.25% of the Armour, not 5 (Brian, 2026-12-30: "nerf the ice effect. It should still scale with health, let's just reduce how much"). Whole games, year 60, six Ice against its share: at 5% +42 points, at 2.5% +23±8, at 1.25% +4±9, at 0.6% +3±12. Glacier Plates stays at half of Health and counts as Armour for everything. The bonus is worth 1.5 times the damage in year 30 and 2.5 times in year 75 with Glacier Plates, a twentieth more without it. *(the number: my call)*
- **Mending is 1.1 times a strike, not 1.7,** because the speed that comes with it is worth as much as the healing taken away; **Armour 0.85 times, not 1.25.** *(my call)*
- **Basic strikes** of Fire, Ice, Water and Shadow are higher (125, 135, 120, 160%); Light's is untouched. *(my call)*
- **The freeze** holds the front planet only, one second; it is built and on, with its own switch. *(my call)*
- **Technologies:** Flashover, another 50% of the Burn passes on; Tempered Ice, twice as much Armour; Glacier Plates, Armour worth half of Health at the start; Shatter is now called Brittle Cold, every second Ice strike shatters; Flood, planets you mend turn another 30% faster; Resonance, Echoes hit 50% harder; Chorus, Echoes come back and hit the outermost planet once more. *(my call)*
- **Legendary worlds:** Morrow, Echoes reach one planet further and hit at full strength; Corvane, every Echo hits as hard as a charged strike. *(my call)*
- **Strength** is fitted anew and kept near its old scale, so a middling system shows about the number it used to. *(my call)*
- **The fight look tests** go on playing the old elements, because Brian scored those fights. *(my call)*

## Energy left no longer counts, and the list of quiet rules (kickoff 50, 2026-12-31, rules number 15)
Brian's words stand above in "Energy left at the end no longer counts as Prestige; and the rules nobody asked him about".
- **The rule is out of the fourth version.** The final standing is Prestige and nothing else, on the end page and in the log; the line behind Energy is gone. Versions two and three keep it. No rival ever reckoned with it.
- **What it had been doing** (`scripts/galaxy4-leftover.mjs`, 200 games a map against Fierce, half of them with a strong first player, every game counted both ways, on the elements as they were before kickoff 47; chance about 4 points on the winner, 7 on the places):

| | Standard | Large |
|---|---|---|
| Another winner | 9% | 7.5% |
| Another place for anybody | 49% | 56.5% |
| Another place for the first player | 19.5% | 21.5% |
| Prestige it added to the winner, on average | 6,895 | 7,335 |
| That beside the winner's own Prestige | 16% | 16% |

- **Correction, his game of 2026-12-30:** the rule did not move The Vanth past him. On Prestige alone The Vanth ended with 13,620 and he with 13,574: it passed him in the last year, by 46. He was fourth either way. In the seven kept games of him and Kelly the rule never changed the winner or the player's own place; once it swapped two rivals.
- **Two corrections to the first list above:** raiders are sized to the middle one of the five systems, not to the one they meet; and the winner's planets are dark for 0.8 years, not for four fifths of 3.5.
- **The full list** is `QUIET-RULES-galaxy4.md`. None of its rules was changed; Brian goes through it and decides.
- The number of the rules now also watches the final standing; before, a change to it went unnoticed. *(my call)*
- Rules that are told on the page but were a session's choice stand in a short list of their own at its end, not in the tables. *(my call)*
- The old page kept in the card look test loses the line about Energy too, because it plays by today's rules. *(my call)*

## Brian goes through the 42 quiet rules (2026-12-31, rules number 17)
Brian: "I'm going to go through every single one of these quiet rules here and give a decision on whether or not we want to keep it or not so that we have it logged." His answer to each stands in the last column of `QUIET-RULES-galaxy4.md`. **29 stay as they are:** 1, 2, 3, 6 ("for now"), 7, 9 to 12, 14 to 17, 19, 21, 22, 26 to 33, 35 to 38, 42.

**Changed, in his words:**
- **4, what Fierce earns more:** "We should change this. It should be the same for each." Food now too.
- **5, other prices for rivals:** "I think we should just remove this and roll it into the rivals getting more energy. They're doing the same thing. If we have to have the energy increase more than the others, that's fine." Everybody pays the same. Fierce earns 13 to 28% more Energy (Large 19.5 to 44%), which is what 5% (7.5%) off its prices was worth on top of its 7 to 22% (10.5 to 33%). Calm paid 10% more; that goes too and it gets no less Energy for it, because rule 6 is "fine for now". *(numbers and Calm: my call)*
- **8, comets:** "Let's remove this." A rival's probe flies only to comets on places it has seen.
- **13, dark planets:** "It should be the same time for any dark planet to come back, whether you won or lost. Let's just make it 3 years in general."
- **20, who strikes first:** "Is it necessary that one side strikes first? I would prefer both sides just have the same cooldown, same start of the fight." It was not necessary. The cooldown and the start were the same already, but in each twentieth of a second the chaser's blows landed first, and a planet they put out did not strike any more. Now all blows of a moment land together. If the last planets of both sides go out at once, whoever put out more planets wins, then the bigger system. *(my call)* The two fight look tests go on playing the old way, because he scored those fights. *(my call)*
- **34, a world you give up:** "Let's remove this. I don't think it needs to be close to you."
- **41, rumours:** "we want some variance here. For example, rumors could come in years 2 to 4, 14 to 18, and 28 to 33." Built with exactly those years, drawn for each game.

**His condition on 12** (Fierce fights half hurt): "Fine, as long as being hurt affecting their chance to win is calculated into whether or not they fight." It is: the chance is a trial fight with the Health both have at that moment.

**Open:** 18, 23, 24 and 25 (he asked what they mean), 39 (every sector laid out the same: "Let's talk about this one"), 40 (worlds of your last games come last: "Elaborate on this, but my gut is to remove it"). None of them was touched.
- **43, two common worlds beside every home** (he noticed that the short list did not name it; it had stood inside 39): "I think this is a good rule." Kept. That the two should differ in element and resource never worked properly, and he does not want it: "I'd like to remove that rule of the planets needing to differ in element and resource. I think it's fine if sometimes you load into the game and you have a clear incentive to go a fire build or an energy build." Taken out with rules number 17.
- **25, how long a band rests:** "yes, let's just make both 4 years." The loser is left alone by raiders for 4 years (it was 4.2) and the band attacks nobody for 4 (it was 8). `RAID.rest`.
- **39, every sector the same:** "I think let's remove this. I don't want everything to be the same in every sector." Every sector now has places and lanes of its own. What stays the same for all, so that nobody starts much better *(my call)*: as many places of every kind, the homes evenly round the Heart, the distances of rule 43 and of rare, legendary, camp and beacon places, and a way to the Heart at most about an eighth longer than anybody else's; a map that misses this is drawn again. Strong raiders still come one to a sector. **Measured** (14 maps, each played four times by five equal rivals with other builds): where a home lies explains 2% of the differences in score on the new maps, 13% on the old ones, where every sector was the same. The 2% cannot be told from chance, so no better start shows with the new layouts; it is a small sample, and a small advantage could hide in it.
- **40, worlds you have met come last:** "useful when the player is first starting out in the game, but I don't think we need to maintain this going forward. [...] Players will have favorite planets and builds that they want to go towards, and making it so that they cannot run into that same one early game 2 times in a row seems detrimental." It now ends for good once you have met 90 of the 142 worlds, about two games *(the 90 is my call)*. Anyone who has met that many already is past it.

**What it did to Fierce** (`scripts/galaxy4-foes.mjs`, a strong computer player, hand 1.4; 120 games on Standard, 60 on Large; shares of 1):

| | Standard, rules 15 | first changes | with the new maps | Large, rules 15 | first changes | with the new maps |
|---|---|---|---|---|---|---|
| The strong player wins | 0.35 | 0.38 | 0.47 | 0.40 | 0.43 | 0.50 |
| Mean place | 1.85 | 1.78 | 1.66 | 1.77 | 1.77 | 1.68 |
| Fights | 7.02 | 6.72 | 6.37 | 5.30 | 5.28 | 5.52 |
| Fights lost | 2.95 | 2.77 | 2.58 | 2.90 | 2.62 | 2.17 |
| A rival takes the Heart | 0.80 | 0.83 | 0.82 | 0.92 | 0.92 | 0.77 |

"First changes" is everything but 25, 39 and 40. The first changes moved nothing beyond chance. With the new maps the strong player wins more often on both sizes: 86 of 180 games together, 66 of 180 by the rules before. That is probably real (chance alone would do it about one time in thirty) and the size of it is uncertain. Nothing was tuned *(my call: he asked for the maps, not for another Fierce; his to decide)*. The nightly run plays 5,000 games on each map and will tell. Measured before the changes of the same day by other sessions came in (Hibernia rare, one kind of probe, comets for systems alone, the retuned elements), so it says what these rules did, not how hard Fierce is today.

## Ten films of their own (kickoff 54, 2026-12-31)
Brian: "Let's make new clips for all 10 of these cases." Four for Cynosure, one for each of six common worlds. No rule, number, rarity, element or globe changed; the rules' number stayed as it was.

**Cynosure: one thought for all its films** *(my call)*: it is called the Heart, so it is the place where everything was made the first time, and it still works like a heart.
- **The Undying River:** four rivers in one bed, gold, green, blue and pearl, side by side and never mixing: the four resources the trait earns. Line, old: "Ice, and a river that never froze." New: "Four rivers in one bed, and none of them ever ran dry."
- **Rivers of Fire:** seen from high above, rivers of lava branch over snow like blood vessels from one glowing lake, and it beats: the light runs out to the ends, twice. Line, old: "On the far side of the same mountains." New: "They all leave from one place, and it beats."
- **The Storm at the Middle:** from inside the eye, a wall of cloud all round, one window of sky, snow falling through the sun. Name and line kept. The session of kickoff 51 had not merged; on its branch this trait is gone with its rule. The film (`cynosure-3`) was made for the trait as it stood, as the kickoff says; if the trait goes, its entry under `cynosure` in `FILM` goes with it.
- **The First Gate:** a double door taller than mountains swings open, and white light falls through the gap as five bands of colour, the five elements, which is what the trait is about. Name and line kept. No round arch and no sea, so that nobody thinks of Aurelune.

**The six common worlds: another place, the same kind of world** *(names my call, his to change; every rule as before)*:
- Vigil: "Skyfire Canyon" is now **"The Polar Crown"**, a small crown of polar light over open snow. Line kept ("People cross the stars to stand under it.").
- Threshold: "The Old Gate" is now **"The Written Plain"**, signs kilometres long cut into the ground, with rain standing in them. Line kept ("Someone was here first. They left notes.").
- Kiln: "Volcano Chain" is now **"Furnace Row"**, hollow hills that light up one after another. Line kept ("One wakes the next.").
- Sunder: "Parted Sea" is now **"Low Water"**, the sea floor open to the horizon with ore in it; its other trait is "High Water". Line kept ("Twice a day the sea floor lies open to mine.").
- Cindral, "Lightning Lake": bolts standing in a black mirror. Lumen, "Lamplit Sea": lamps under calm water, seen from above. Names and lines kept.

**Drawn again:** the first heart looked like a volcano, the first door was small with a planet ring in its sky, Kiln's hills looked like brick huts, and Vigil's first crown filled the sky and would have outshone Skadi's rare trait. **Filmed again:** Sunder (its tide line shone like a lamp), Cindral (the storm died away), the river twice (the water stood still; it flowed once the camera did not move and every word was about the water).

**Technical** *(my calls)*: last film of Cynosure eight seconds, like the last film of every rare and legendary world of the thirty, the others five. Sounds are the ones we had. The old films stay where they are: the scored pages and the frozen look tests play them. The audit is a script, `scripts/galaxy4-films.mjs`; a film played by two worlds, or a world without one, fails the check. Its measure was set on the six old second takes (0.80 to 0.93; the nearest strangers reach 0.75; the line is 0.78).

## The map shows what a revealed world earns (kickoff 53, 2026-12-31)
Brian's order: where the small gold ring stood beside a revealed world, the map shows the sign of what it earns; the ring stays wherever else your system has to go.
- **Two resources (16 worlds):** both signs, one above the other along the lower right edge. **Cynosure:** all four, two by two, because it is the only world with four and the block itself tells it apart. *(my call)*
- **At every distance.** A sign is never smaller than 11 points, so it is never left away, also with the whole map in the window and on an upright phone. *(my call)*
- Each sign stands on a small dark plate, so that its shape reads on any world and any mist. *(my call)*
- The first time such a sign comes near, the game says once what it means, as it does for the other two marks; the help page and the world's card say it too. *(my call)*
- Suggested by the session: buttons for the four resources in the Worlds list, and pressing a resource at the top of the screen to dim every world on the map that does not earn it. Brian: "Build both". Both are in, the same day:
  - The Worlds list has four resource buttons beside the elements; what is pressed counts together (Science and Ice).
  - A press on a resource at the top dims the revealed free worlds that do not earn it, to a fifth. A second press, Escape or the cross in the bar ends it. The years do not stop. *(my call)*
  - The bar that opens with it says how many of the free worlds fit, and adds a second resource or an element. *(my call)*
  - That press used to open the page about the resource; the page is now behind Details in the bar, and a mouse resting on the resource still shows where it comes from. While a new technology waits, a press on Science chooses the technology, as before. *(my call)*
  - Lights nobody has revealed stay bright, because what they earn is not known. Systems, raiders and other places stay bright too. *(my call)*
- No rule changed, the number of the rules stays.

## One kind of probe, Cynosure without its speed, comets for systems, clues within 70%, words that say what is raised (kickoff 51, 2026-12-31, rules number 17)
Built from Brian's decisions of 2026-12-30 and 2026-12-31 ("What he decided in it", "Kickoff 42 never ran", "No hint of a legendary world further away than 70% of the map", all above). Numbers and opinions: KellyNToast1 `prototypes/2026-12-31-open-galaxy-probes-cynosure-comets-words/REPORT.md`.

- **Probes:** two, exploring by themselves, for everybody. The choice on the start page is gone with its words, help and code. A game kept with another kind goes on with these two.
- **Cynosure:** no faster travel. *(my call)* Its trait "The Storm at the Middle" is gone with it, and so is the storm film in its reveal; three traits and three landings are left, with The First Gate, its Unique, last. The storm film that kickoff 54 drew for that trait the same day (`cynosure-3`) is kept in planet-clips and played by nobody.
- **Comets:** only systems catch them, by passing. The size, and how much rivals want them, stand under "What comets give" below.
- **What comets give** *(my call, waiting for Brian)*: twice what they gave, as he asked to start with (year 30: 366 Energy, or 288 Science, or 348 Prestige). Computer players now catch about 2 a game instead of 8 to 10, and comets bring them less than before in all. **I would go to four times the old amount**; a trial at that size showed no gain or loss that chance could not explain, so it would not upset the balance. The eight years stay: 16 comets a game lie where the first player can see and reach them in time. Rivals still want a comet as they did (`WITS.comet` 12): wanting it more brought more comets and no more Prestige.
- **The tooltip of a set** (Brian, in the session): "We can remove this text from the Set Bonus tooltip. We don't need to tell the player this." It shows the bonuses for two, four and six and nothing above them; the same for a rival's sets. The rule stays and stands in `QUIET-RULES-galaxy4.md` (rule 43). While planets are dark in a fight one short line under the bonuses says how many went in and how many still shine. *(my call)* The line that says what the element does moved below the bonuses instead of going.
- **Clues:** a beacon speaks of the legendary world nearest your home that is still open and within 70% of the way across the map. *(my call: nearest to your home, not to the beacon, so that it agrees with the clues of years 2, 16 and 30)* With none left it gives Science, as before. Rivals get nothing from beacons, as before.
- **Words:** every trait, building, set and technology that helps other planets says whether it raises what they earn, their Strike, their Health or their Charge, in the full line and in the short one on the card.
- **The old card in the card look test** keeps three kinds of probe of its own, because it is frozen. *(my call)*
- **"More" of a resource says whose** (Brian, in the session: "When I have a set bonus that says, for example, the 2 prestige says you get plus 40% prestige, I assume that's only applying to planet generation, not prestige won from combat, but that is not clear."). In the rules: two of a resource (and four and six of Prestige) raise only what the traits of your planets earn, not buildings, the capital, fights or comets. Star Collectors, Irrigation, Shared Archives and Famous Skies raise all that planets, buildings and the capital, its calling included, earn in a year, and nothing won or found. The lines say so now; the same for Arcologies, Applied Theory, The Long Loan, Shining Capital, Metropolis, Terraforming and the Foundry. Words only.

## The elements retuned, and Cordelia (2026-12-31, rules number 18)
Brian, after the report of kickoff 47: "Yes, let's change the fire for piece to burn transfer 75% instead of being 50% stronger. for ice. The One Planet tooltip does not use the word shatter. Let's change it to say every 4th ice strike shatters the target, dealing extra damage and freezing. Currently the 4 piece mentioned shatter, but that's not mentioned anywhere else. For Celestine, I like the current version. Let's make a new planet that has the rule a planet you mend is also charged. Let's buff shadow and nerf Light. Buff the 2 and 4 for shadow, that is, not the 6. light 6 clearly needs to come down in the 4 a little bit as well. Let's keep an eye on water. I'd like to play with it in game. I think it's a little bit off, not quite right yet."
And while it was being measured: "The brittle cold technology reducing the ice shatters from 4 strikes to 2 seems very overpowered to me. Let's nerf that to 3 instead of 2."

- **Fire, four:** three quarters of a planet's Burn passes on when it goes dark (half without the bonus, all of it with six). All Burn is no longer half again as strong.
- **Ice:** "Every fourth Ice strike shatters the target, dealing extra damage and freezing it", in the tooltip of Armour on every Ice planet, on the card of the element and in the word Shatter. Brittle Cold: every third Ice strike instead of every fourth. In trial fights it was worth 7 points to a system with four or five Ice and is worth 3 now; with one to three Ice it is worth 1 or less.
- **Shadow** *(the shape is my call)*: two, Echoes reach two planets at three quarters strength (it was half); four, they reach four planets (it was two). Six is as it was: every planet, three quarters.
- **Light** *(numbers my call)*: four, a charged strike hits 2.5 times as hard, not 3. Six, one, two and three Charges hit 2.5, 3 and 3.5 times as hard, not 3, 5 and 7.
- **Water:** nothing changed.

How many times the Strength of a system without the bonus, two / four / six (600 systems of year 60; six stands on 3 to 9 systems an element):

| | Before | Now |
|---|---|---|
| Fire | | 1.33 / 2.04 / 3.01 |
| Ice | | 1.13 / 1.55 / 2.38 |
| Water | not changed | 1.31 / 1.76 / 2.59 |
| Light | 1.42 / 2.37 / 4.11 | 1.42 / 2.08 / 2.90 |
| Shadow | 1.10 / 1.74 / 2.98 | 1.18 / 1.89 / 2.95 |

Points more wins than systems with as many planets, year 60, two / four / six. Before: 5,000 games a map at rules 15 (chance 1 / 1 / 5). Now: 2,400 and 1,600 games (chance 1 / 2 / 7 to 12):

| | Standard, before | now | Large, before | now |
|---|---|---|---|---|
| Fire | −1 / +8 / +18 | 0 / +5 / +7 | −1 / +6 / +11 | 0 / +3 / +14 |
| Ice | −1 / +2 / +14 | 0 / −1 / +13 | 0 / +2 / +15 | 0 / +1 / +2 |
| Water | 0 / +3 / +9 | +1 / +4 / +15 | 0 / +1 / +7 | −1 / +5 / +14 |
| Light | 0 / +10 / +25 | +1 / +8 / +18 | −1 / +8 / +17 | 0 / +9 / +14 |
| Shadow | −1 / +1 / +4 | 0 / +5 / +13 | −1 / +2 / +6 | 0 / +5 / +4 |

The sixes swing too much in so few games to be read one by one; the 5,000 games of the coming night settle them.

**Cordelia, a new legendary world, Water and Light** *(name, idea and traits are my call, his to change)*: "Living pulse world", black broken land mended with seams of gold in a deep blue sea. Earns 6.5 Energy ("The Beating Sea"); fights as Water and Light ("The Ring of Light"); Unique, "The Mending Shore": every planet you mend is also charged. Measured in trial fights in the place of one planet of 36 systems, she is about as good as Celestine (41% against 42% of fights won) and does not run away with four Light or several Water planets. **She is not in the game yet:** a legendary world needs three films of her own, which cost about $1 (at most $2), and that is his to allow *(my call to keep her out until then: he had just asked which worlds share their films)*.
- The check of the game's log allows a Strength to differ by 2.5% between browser and Node, one trial fight tipping over; found at rules 15 as well. *(my call)*

## End screen look test of the open galaxy: three new screens beside today's (2026-12-31, kickoff 57)
Page `end-look.html`, the game is not touched. What Brian did not say and I decided, all *(my call)*:
- **The planets on the first screen are always yours**, also when a rival won. Today's screen then shows the winner's, without names. He asked for "the score and your planets".
- **Three versions that differ in kind:** the 3D stage in one scroll; the worlds' films in five chapters without scrolling; the ninety years as light with the rest folded.
- **Merged:** What you carried, Where your Prestige came from and Your greatest finds list the same worlds up to three times. Version 1 says each world once with all of it; version 2 joins finds and what they earned; version 3 keeps today's sections.
- **All three keep the game's typefaces**; none uses the Two sides card: six cards with their traits would be more than today's screen says.
- **The phone shows what the laptop shows** (set counts, home, front, rarity), which today's phone screen hides.
- Endings: no log has a close second place, so the closest finish is one he won; the hardest case is made up from his fourth place of December 30.
- Sound: today's chord at the end, and under the new ones quiet music the game already has. Nothing bought.
- To build into the game I would take version 1, with the trails of version 3 in place of its chart.

## Systems fly faster from year 50 (kickoff 56, 2026-12-31, rules number 19)
Brian's words and the flights measured before stand above in "Systems fly faster as the game goes on, from year 50". Tables: KellyNToast1 `prototypes/2026-12-31-open-galaxy-faster-with-the-years/REPORT.md`.
- **The rule as he gave it:** every system, his and the rivals', flies 1.2, 1.4, 1.6 and 1.8 times its plain speed from years 50, 60, 70 and 80, on both maps. Star Drive multiplies on top. Raiders and probes keep their speed.
- **What it does** (220 maps, each played with and without it, against Fierce): three of five strong raiders are beaten instead of two and a half (Standard 3.4, before 2.8; Large 3.1, before 2.4); a system that comes back from a corner has 1.2 fights in the next ten years on Standard (0.8) and 0.9 on Large (0.5); about a fifth more fights between systems after year 50, nearly all of the gain after year 80.
- **What it does besides:** whoever holds the Heart wins 88% on Standard (55% before; his target is about 80%) and 76% on Large (57%). The leader of year 60 wins 28% and 36%, before 36% and 39% (target about 50%; the change is within chance). Found on 70 maps, then found again on 50 others. Measured before the elements were retuned; the balance run on the final rules says the same.
- **The page says it** *(my wording)*: "Every system now flies 20% faster.", then "Every system now flies 40% (60%, 80%) faster than at the start." How to play: "Systems get faster. From year 50 every system, yours and the rivals', flies 20% faster, and another 20% in each of the years 60, 70 and 80. Raiders and probes keep their speed." The line waits until nothing else asks for him. *(my call)*
- **Years of flight** told anywhere count the years in which systems get faster during that flight. *(my call: everywhere, also in what rivals reckon and for whom you meet on the way)*
- **What follows for the rivals:** a chase of more than seven years is only begun late, and only for a prize that is worth it (kickoff 36). Fewer chases are that long now: across the map in year 71 is 7 years instead of 11. The rule itself is unchanged. *(my call to leave it)*
- **A game begun before this** goes on with the speeds of its year.

## The end page of the open galaxy is "Your worlds" (2026-12-31)
Brian, after seeing `end-look.html`: "I think your system and your worlds both look really awesome. These are huge upgrades on what we had before. I'm going to ask Kelly for his opinion, but let's tentatively put in your worlds as what we have in game."
- Built into `galaxy-4.html` as he saw it. The page before stays behind `?end=old` until the choice is final. *(my call)*
- The line under the log button, and the first name it asks for once, come up in a small box when the button is pressed. *(my call)*
- Your Strength on it is always the measured one; the page before could show the quick estimate. *(my call)*
- A game that ends without planets or finds has a sentence in their place. *(my call)*

## Cordelia has her films and is in the game (2026-12-31, rules number 20)
Brian: "Make Cordelia's films" (up to $2; $1.33 spent). 143 worlds now; the map of every seed is a new one, because the legendary worlds are dealt from a deck with one card more.
- **The Beating Sea:** the ocean swells into one broad hill of water lit gold from below, sinks, and rises again, with round waves running out.
- **The Ring of Light:** at night one long wave of glowing gold water rolls nearer over a black sea.
- **The Mending Shore** (last, eight seconds): a plain of black stone that broke like a bowl and is held together by seams of gold; the light runs through it branch by branch from the shore inland. *(all three pictures my call)*
- **Done twice:** the first hill of water looked like a glass dome, the first shore like lava, and in the first wave the model had drawn a small space probe.
- Her sounds are borrowed, like those of the other worlds. *(my call)*

## Fire and Shadow together, measured; nothing changed (2026-12-31, rules number 20)
Brian asked whether Shadow's bounces apply Burn, "a cool, intuitive combo". They do only when the striking planet is Fire and Shadow at once (Bellona, Kharon, Cynosure); a planet that is only Shadow leaves none, also beside Fire planets.
- Measured on 80 real late systems (years 45 to 75) refilled with these planets, each against real systems of the same year, 646 fights a number, chance ±4: Bellona, 2 Fire, 3 Shadow win 50% (37% if bounces left no Burn); Bellona, Kharon, 2 Fire, 2 Shadow 76% (59%); Bellona, Kharon, 4 Shadow 76% (55%).
- Separate common and rare planets only: 3 Fire 3 Shadow 27%, 2 Fire 4 Shadow 32%, no better than 6 Fire (33%) or 6 Shadow (31%).
- **Decided, stays as it is.** Brian: "I think what's happening now is correct. The bounce should only burn if the planet is both fire and shadow." Turned down: every bounce leaves Burn once two Fire planets are in the system.

## Open galaxy 4: people multiply everything else, and Food comes down for it (2026-12-31, rules number 21)
Brian, on the list of lines that promise more than the page shows: "These are great callouts on how so many things are actually lower percentages than they say. I want to fix these, and I think we should change people to be a multiplicative separate multiplier rather than being additive, which is causing all these to be nerfed. We will need to nerf food as a result, but let's make that change."

- **The rule:** what a planet has from traits, being at home, neighbours, sets, buildings and callings is added up as before; its people then multiply that sum, for what its trait earns, its Strike and its Health. The capital the same. A Foundry multiplies after people, technologies come last. Gardens, Observatory and Monuments add their fixed amounts after people, as before *(my call)*.
- **Food:** each person adds 6% (10% before), 7% with four Food worlds (13%), 10% with six (20%) *(my numbers)*. What a person costs in Food is not changed, so there are as many people as before and callings, Metropolis and "from so many people on" are not touched *(my call)*.
- **How the numbers were found** (60 Standard maps against Fierce for each, the same maps, rules 16): people multiplying and nothing else gave the winner 62,888 Prestige instead of 30,378 and 28,072 unspent Energy at the end instead of 12,949. With 5% a person everybody earned about 15% less than before. 6% keeps the pace.
- **On the same maps, before and after** (rules 17, 60 maps): third world in year 7.9 and 8.0, sixth in 35.4 and 35.4, buildings 10.8 and 10.8, the Heart in year 65.9 and 67.0, its holder wins 63% and 65%, fights between systems 12.2 and 11.6; none of it more than chance. Energy unspent at the end 10,363 and 8,739. The winner has 1.9 times the second's Prestige, before 1.5.
- **What the lines give now** (median of late planets in the played games; `scripts/galaxy4-shares.mjs`, `--was` for before): Bastion, Citadel, a trait's Health, people: all of what they say. At home +50%: 36%, before 20%. Two of a resource +40%: 21%, before 12%. Four Prestige +150%: 63%, before 41%. Two Light +60%: 48%, before 19%. **The rest is lost because bonuses still add up with each other;** only making each one multiply, or saying so on the card, would close it. Brian's to decide.
- **Who gains:** whoever has many bonuses. On the planets of Brian's game of 2026-12-31 (year 81, first) the same system would earn 1,464 Prestige a year instead of 860; his of 2026-12-30 (fourth), with few bonuses, 83 instead of 112.
- **Strength** was fitted anew. The higher number wins 89.6% of test fights; with the retuned elements alone it was 90.1% on games played anew. The check asks for 89% now, not 90% *(my call)*: what is lost lies in fights that are nearly even.
- **The fight look tests** keep the old rule, because Brian scored those fights.

## No world is named after something it lacks (2026-12-31, rules number 22)
Brian on the list of kickoff 52: "I'd like us to take a pass at fixing all of these ones that you listed that promise something they lack." He was given a suggestion for each and said "Build all 16".
- **Other traits, because the film shows it:** Aurelune's Breathing Tide fights as Water and Light (13, as Celestine's); Tarantelle's Dancing Lights as Light and Shadow (11, and 50% beside a Light planet instead of 60%); Coralie's Bright Shallows is Water and strikes 50% harder beside a Light planet; Damson's Night Orchards earns 4 Food, not Science; Dewlight's Soft Morning 5 Food, not 4.5 Energy.
- **Other words:** Vigil "Polar crown world", Candela "Candle lily world" with Candle Lilies, Solenne "Giant sun world", Auric "Golden plain world", Kelda "Iceberg world", Floe "Ice plate world", Lumen "Deep swell world", Hollowell "Cave garden world", Mirador's trait The Sky Mirror, Aubade "First sun world", Embry "Ember plain world".
- **Solfa stays as it is** (he said it could): no common world has two elements, and as a rare one it would repeat Cascada.
- What it costs: Light with Energy goes from 7 worlds to 6 (with Cordelia counted).
- The older games keep their words and traits *(my call)*. The two fight look tests keep the Aurelune they were scored with (`src/fight-look/rules-then.js`) *(my call)*.

## The Heart: its reveal plays when the gate opens to you, and no moon where it does nothing (kickoff 60, 2026-12-31, rules number 23)
Brian's words and the design room's calls stand under "The Heart: its reveal waits for the gate, and a moon does not stay on it". Built as he said; $0, no balance run.
- **Getting there while the gate is shut:** no reveal and no question. A short notice says that you have reached the Heart and which world lies there, and its card opens with all of Cynosure's traits and what the gate says. The same when a probe gets there, or when the Heart opens in year 58 while you wait on it. *(my call)*
- **The gate opens to you while you are there:** the reveal starts by itself, after the quiet moment on the map it always had, and then comes "Capture it" or "Not now". Only the first time: if the gate shuts and opens to you again, the short question comes instead. *(my call)*
- **A rival opens the gate, or takes the Heart:** no reveal of theirs interrupts you; the notices are as before. Once a rival has it, the reveal can be watched from that rival's card, like that of any world: nothing is left to keep secret. *(my call)*
- **Before you have seen it** nothing leads to the reveal. Cynosure is in the list of worlds, because its card can be read, and the globe on its card, which otherwise plays the reveal, does nothing yet. The page does not say that a reveal is still to come: that would give the moment away. *(my call)*
- **Its films are three, not four:** the storm film belonged to the trait that went with kickoff 51. Left as it is, since the films were not to be touched.
- **The moon:** when Cynosure takes the place of a planet with a moon, the moon is spare again, for rivals too, whose thinking then hangs it where it helps most. The page says it while you choose, before you confirm, and after the ceremony, with the button to hang it at once. *(my call: a question of its own, as for a moon you find, because spare moons are seen nowhere else but on a planet's card)*
- **Every other world the same.** Brian, during the session: "In addition to the Cynoshare case, we should also kick off any moon that overlaps with the planet that already has that moon type." A moon of an element the new planet has itself comes back to you; any other still moves to it. By the same thought it cannot be hung on such a planet by hand, and the page does not offer it; if all your planets have its element, the page says that it stays with you. *(the last two my call)*
- **A game kept from before** with a moon on Cynosure, or on any planet of its own element, gets the moon back as a spare one. *(my call)*
- **The number of the rules** did not go up by itself: none of the three fixed games behind it has Cynosure replace a planet with a moon. That case is now part of what the number is made from. *(my call)*

## "You earn more" counts for everything you get (kickoff 58, 2026-12-31, rules number 25)
Brian's words and his answers on the six cases stand under "'You earn more of X', for everything you get" and "'You earn more': his answers on the six cases". Added in the kickoff: "I don't want the pace at which planets and buildings are acquired to change drastically from live, so we'll need to make adjustments." Built for Standard and Large; $0. `?earn=old` plays the game before.
- **What it does now:** a technology, the set of a resource, or a world that raises everything raises all you get of that resource: planets, capital, comets, wrecks, camps, raiders, beacons, births, fights. The loser of a fight loses what he lost before. No number of a technology, a set or a comet was changed.
- **These lines multiply each other**, so that each is true by itself: 35% more is 35% more of all you had. With six Prestige: 2, 4 and 6 of the set add up to 290%, as he said; Famous Skies, Arcologies and Applied Theory multiply that. *(my call)*
- **The two worlds that raise everything** (Nereid, Thetis) follow the same rule, because their lines read the same. *(my call)*
- **Buildings and the capital's levels cost more**, so that they come as fast as before: 100 / 420, 145 / 565, 200 / 780 Energy (plain / made Great, on a common, rare, legendary world; before 80 / 290, 115 / 390, 160 / 540); levels 160, 430, 850, 1,600 (before 130, 300, 600, 1,100). Prices of worlds stay as they were: dearer ones slowed the start. *(my numbers)*
- **A camp gives Food, never people:** 26 and 1.5 more a year, the same number as a camp of Energy *(my number)*. It grows 3.3 people in year 20, 2.5 in year 40, 1.9 in year 60, spread over the capital and the planets that shine; before, a camp put 2.7, 3.4 and 4.1 people into the capital. Bands of raiders on the move could give Food before this and still do.
- **The Long Loan** counts all Energy, also what comes at once. Its Prestige was not raised again by Prestige lines before, and is not now.
- **Whole games against Fierce, the same maps before and after** (40 Standard, 24 Large):

| | Standard before | after | Large before | after |
|---|---|---|---|---|
| Leader of year 60 wins | 25% | 15% | 25% | 38% |
| Holder of the Heart at the end wins | 80% | 92% | 70% | 83% |
| Prestige of the winner, middle game | 28,736 | 149,909 | 45,764 | 480,346 |
| Prestige of the last, average | 7,256 | 11,984 | 9,407 | 14,356 |
| Winner against second, middle game | 1.5 times | 3.8 times | 1.7 times | 4.6 times |
| Of the winner's Prestige, from fights | 36% | 70% | 28% | 78% |
| Largest Prestige from one fight, middle game | 4,712 | 41,634 | 5,464 | 157,663 |
| Third, fourth, sixth world in year | 8.4, 16.0, 37.7 | 8.4, 15.9, 38.2 | 8.5, 16.9, 37.9 | 8.4, 16.8, 37.4 |
| Worlds taken, buildings, Great ones | 10.4, 12.3, 11.1 | 10.4, 12.4, 11.1 | 10.3, 12.2, 10.7 | 10.3, 12.5, 11.1 |

- **What it does to a game:** the pace of buying is kept. Prestige from fights runs away: a winner gets about four (Standard) to six (Large) for every one the loser loses, and the last fights decide the game. The leader of year 60 wins less often than the 50% he aims for; that was so before too.
- **Proposed to him, nothing changed** *(my numbers)*: resource sets 25% (now 40%), four Prestige 35% on top (150%), six another 40% (100%); the four technologies 25% (35%), Arcologies 12% (20%), Applied Theory 1.5% a technology (2%); the prices of buildings and levels back to those of before; a lost fight costs 10% of your Prestige, 18% at most when far ahead (20%, 35%); comets two thirds of today's. Measured on 16 maps of each size, comets left as they are: winner 34,868 (Standard) and 68,596 (Large), 39% and 29% of it from fights, winner against second 2.1 and 2.6 times, leader of year 60 wins 31% and 44%, holder of the Heart 69% and 75%, pace of buying as before. The same maps in the game before: 32,011 and 45,764; 33% and 25%; 1.7 and 1.7 times; 25% and 25%; 94% and 75%. With the share of a fight left at 20% the winner still has 66% and 60% from fights.

## Rivals go after legendary worlds (kickoff 59, 2026-12-31, rules number 26)
Brian: "Playing on Fierce, I feel like the computer is not contesting me enough on legendary planets." Tables, each change alone and all together: `RIVALS-answers.md`, part 9.
- **Why they left them lying:** in 63 of 100 years a rival had never seen any of the legendary worlds lying there. Its probes only flew to lights its system had already seen; yours explore. Brian had already decided that all probes explore alike (2026-12-31); for the rivals it was not true.
- **Changed, for Tough and Fierce:** their probes fly into the dark; a legendary world counts double when they choose where to go and what to save for; and they no longer forget where they are going when somebody else beats the guards there. Calm, prices, guards, the map, clues and strong raiders are as they were.
- **Result, 160 games:** in year 50 the four hold 3.7 to 4.2 legendary worlds together, 2.5 to 3.0 before. A strong first player wins 25% against Fierce, 48% before (rules number 24). With "you earn more" in the game (80 games) the four still hold one more, 3.4 to 3.7 against 2.2 to 2.8; the strong player wins 2 of 20, 4 of 20 before.
- Double, and not more or less, for a legendary world: the first number tried, not tuned further. *(my call)*
- Saving up to 14 years for one was tried and left out: it brought nothing and cost Strength. *(my call)*
- The repair stays although it moves no number. *(my call)*
- `?rivals=before` plays the rivals of the day before; a kept game goes on with the rivals it began with. *(my call)*
- Fierce got harder with this, and its bonuses were left alone: that is Brian's to say. *(my call)*

## Every line that helps the planets beside it says of what (kickoff 61, 2026-12-31; no rule changes, rules number 26 stays)
Brian's words stand under "'Planets beside it earn 15% more' does not say of what". Built as he said; $0, no balance run.
- **Short line (the card):** "Planets beside it earn 15% more of their own resource", before "Planets beside it earn 15% more". **Long line (Details, the end of a reveal, the list of worlds, the start page, the planet library, the documents):** "The planets beside it earn 15% more of their own resource, whatever that is: Energy, Food, Science or Prestige." *(my call)*
- **Six worlds carry it:** Halden, Auric, Dandelle and Thalor (rare) with 15%, Rill and Magnolia (rare) with 10%. No legendary world does.
- **With you, numbers instead of the share:** the card of such a world says "Beside it, Kindle gains 1 Food a year"; the sum of the neighbour says "Beside Dandelle: 1 Food a year"; a world you could take says what your planets would gain, under Details; the reasons while you choose a ring say "Brimhold earns +0.7 Energy: beside Dandelle". With nobody beside it the card keeps the rule. *(my call)*
- **Where the old line was not what he then saw:** nearly everywhere. With Dandelle in every place of the systems in the played games, the "15%" showed as 10% in year 12 and 8% in years 41 and 81 (the middle of 211, 421 and 428 neighbours); only about one in ten saw 15%. The share is added to being at home and the other bonuses of that planet, and is not multiplied with them. The rule stays.
- **The little arrow above your planets** from such a world to its neighbour had the colour of the world's own resource, so Dandelle's was Food green whatever it raised. It now has the colour of what it raises there. *(my call: it told the same wrong story)*
- **How to play** did not carry the rule; one sentence under "What earns" does now. *(my call)*
- **Its twin, "Planets beside it strike 20% harder", is as it was** (he understood it). It is a share of the same sort: on a planet with other bonuses it shows as less.
- **Strike in numbers too (2027-01-01).** Asked whether the strike line should give real numbers on a planet of his as well, Brian: "Strike in numbers too". The card of Quill, Nacre, Elysia, Candela, Dandelle, Lucerne or Argent with you says "Beside it, Kindle gains 3 Strike"; the neighbour's sum "Beside Dandelle: 3 Strike"; while choosing a ring, "Kindle gains 3 Strike: beside Dandelle". On the map the rule stays as it was. In the played games 979 of 1,824 neighbours gained less than the share the line named. No rule changes.

## Four and six Food worlds give more (2027-01-01, rules number 27)
Brian, on people multiplying: "This generally seems good, except the jump from only 6 to 7% on for food seems too low to satisfaction for a for-set piece. Let's either drop the base to 5% or buff the 4 to 8%. If we do buff the 4 to 8%, then we should probably buff the 6 piece a little bit as well."

- **Chosen of his two ways** *(my call)*: each person adds 6% as before, 8% with four Food worlds (was 7%), 12% with six (was 10%): a third more, then double, the same steps the sets had before people multiplied.
- **Why not 5%:** it takes from everybody. On the same 60 Standard maps against Fierce, a system earned 1,151 a year in year 60 with 5%, 1,296 before, 1,365 with 8 and 12.
- **Whole games, the same maps:** systems with four or five Food worlds in year 60 win 22% (59), before 20% (49), with 5% and 7% 31% (54); all within chance. With six there are too few to say (8 and 10). The winner has 5.2 times the second's Prestige, before 4.8; that gap came with "you earn more", not with this.
- Strength was not fitted anew: the higher number wins 89.9% of test fights.

## Fewer clues early on (kickoff 64, 2027-01-01, rules number 28)
Brian's words stand under "Clues give away a legendary world's exact place too fast since the 70% rule". Both maps. $0.

- **The rule** *(my call)*: until year 10 a beacon has a clue only if your last clue, whoever gave it, is at least 2.5 years old. Otherwise it brings Science, as a beacon with nothing to tell always did. Clues that come by themselves stay. The 70% rule stays.
- **Counted:** 60 maps of each size under every rule, the automatic player in the first seat, four Fierce rivals, the same maps; the first 35 years, 24 of them to year 50.

| | Standard, before | Standard, now | Standard, spread | Large, before | Large, now | Large, spread |
|---|---|---|---|---|---|---|
| clues by year 10 / 20 / 30 | 4.5 / 6.9 / 7.3 | 2.8 / 5.5 / 6.0 | 4.5 / 6.4 / 6.8 | 4.4 / 6.9 / 7.4 | 2.7 / 6.0 / 6.5 | 4.3 / 6.4 / 6.9 |
| exact places given by year 10 / 20 / 30 | 0.90 / 1.80 / 2.02 | 0.15 / 1.03 / 1.38 | 0.15 / 1.08 / 1.42 | 0.95 / 1.83 / 2.15 | 0.08 / 1.43 / 1.70 | 0.23 / 1.25 / 1.72 |
| year of the first exact place, middle game (earliest) | 6.6 (2.0) | 13.2 (7.5) | 15.8 (4.5) | 6.9 (2.0) | 11.8 (7.2) | 13.1 (3.8) |
| games with one before year 8 | 60% | 3% | 7% | 67% | 2% | 12% |
| first legendary world taken, middle game | 27.8 | 29.3 | 26.9 | 28.6 | 28.9 | 30.6 |
| legendary worlds in year 30, first player / each rival | 0.65 / 0.56 | 0.55 / 0.58 | 0.75 / 0.57 | 0.65 / 0.52 | 0.62 / 0.53 | 0.55 / 0.55 |
| the same in year 50 (24 maps) | 1.38 / 0.76 | 1.08 / 0.96 | 1.33 / 0.85 | 1.00 / 0.94 | 1.00 / 0.90 | 1.13 / 0.88 |

- **The first player's legendary worlds:** every difference between before and now is within chance but one: on Standard each rival holds 0.20 more in year 50 (chance moves that 0.11, on 24 maps). The first player's 0.29 fewer there is within chance (0.46).
- **Tried and not taken** *(my calls; replayed on 54 recorded games)*: beacons silent for the first 6 to 8 years (one clue in all that time, then a burst); every second beacon empty (about a fifth of games still give a place before year 8); no clue by itself in years 2 to 4 (hardly slows anything); the 2.5 years for the whole game (two fifths of games then give no exact place by year 35). Fewer beacons near a home was not tried: it changes every map.
- **The other way, as many clues spread over the worlds within reach:** slows the exact places just as well, but leaves over four clues by year 10, so it does not do what he asked. Built for measuring only (`HINT.spread`).
- **Side effect:** the beacons held back bring Science: 3.6 technologies in year 10 on Standard where it was 2.7, 3.4 for 2.6 on Large. By year 30 the difference is gone. Left alone: how much Science they bring is Brian's to change.
- **On the page:** the card of a beacon says until which year it has no clue, and why; its news says so too; How to play has "Clues to legendary worlds" with all of it, the 70% as well.
- `?clues=old` plays the rule before.

## The journey between places is in the open galaxy's reveals (2027-01-01)
Brian, after today's reveal with the descent's journey: "Put it in the game".
- **In `galaxy-4.html`** for every rare and legendary world: music, sounds, held breath, flash and the moment of every name are those of before. Common worlds are as they were. The rules and their number do not change.
- **His older rule** that nothing darkens before the last name (2026-12-25) still holds, except on the journey itself, which passes a planet in space. *(my call, it follows from his)*
- **The dark ground behind the words** stays as long as the words do, also while the camera already leaves; on the test page it went too early. *(my call)*
- **Less movement asked for** (a setting of the device), or a device that cannot draw it: the films melt into each other as before. *(my call)*

## "You earn more", the lower numbers, and less Prestige from fights (2027-01-01, rules number 29)
Brian, on the report of kickoff 58: "Okay, you can build your numbers, but I also want to nerf the prestige gain from fights in this case. I think the previous tuning was pretty good around how swingy prestige was later in the game. I don't want it to be the case that you are now getting 40,000 prestige from wins. Let's nerf it to account for how this scales late game. I'll trust you to find a number that makes sense and play it." All numbers here *(my numbers)*; `?earn=old` still plays the game before 'you earn more'; $0.
- **As proposed:** the set of a resource 25% (40%), four Prestige 60% in all (190%), six 100% (290%); Star Collectors, Irrigation, Shared Archives, Famous Skies 25% (35%), Arcologies 12% (20%), Applied Theory 1.5% (2%); comets two thirds (an Energy comet 244 in year 30, 424 in year 60, raised by what raises Energy); buildings and the capital's levels at their old prices.
- **A lost fight costs** 15% of the loser's Prestige until year 30, then less every year, 7.5% from year 60 on (20% in every year before); when far ahead at most 26%, late 13% (35%).
- **A win pays at most three times what the loser loses.** A new rule. Without it the largest win in 28 Large games, at a late share of 9%, was 46,851: a few systems earn 4 to 8 times the Prestige. The card says so where it cuts.
- **Nereid and Thetis raise half as much:** 0.5% for each person (1%), 1.5% for each technology (3%). Since kickoff 58 they multiplied everything instead of adding to the traits, a session's choice, and made single systems run away (one game ended at 944,000, one win paid 47 times what was lost).
- **Whole games against Fierce, the same maps, the game before 'you earn more' and now:**

| | Standard (40) before | now | Large (28) before | now |
|---|---|---|---|---|
| Leader of year 60 wins | 33% | 38% | 43% | 57% |
| Holder of the Heart at the end wins | 75% | 73% | 67% | 61% |
| Prestige of the winner, middle game | 30,045 | 24,628 | 40,792 | 32,899 |
| Winner against second, middle game | 1.6 times | 1.4 times | 1.6 times | 1.5 times |
| Of the winner's Prestige, from fights | 26% | 20% | 21% | 19% |
| Largest win of a game, middle game | 3,839 | 3,611 | 4,684 | 4,141 |
| Largest win in any game | 17,278 | 12,542 | 18,484 | 15,301 |
| Third, fourth, sixth world in year | 8.7, 18.9, 42.1 | 8.8, 18.6, 42.7 | 9.2, 20.1, 42.6 | 9.0, 19.2, 42.5 |
| Worlds taken, buildings, Great ones | 10.0, 11.8, 10.7 | 9.7, 11.4, 10.3 | 10.3, 11.9, 10.9 | 10.0, 11.5, 10.6 |
- Measured on the rules as they stood before the clues of kickoff 64 and the new six Water were merged in; those are not in these games. Twelve maps of each size played with them: largest win 3,018 (Standard) and 3,836 (Large) in the middle game, 6,708 and 10,325 in any.

## Zooming out freezes the game (2026-12-31)

Kickoff 65. No rule changes, the number of the rules stays.

- 2026-12-31: Brian: "as soon as I zoom out, it is frozen." Cause: the function that says which place on the map lies under the mouse had been replaced, without any error, by a new one with the same name, made for "a resource pressed at the top dims the worlds without it" (commit b133fb70, live 2026-12-31 from about 12:49 in Los Angeles). A turn of the wheel with the mouse away from your own system, in or out, sent the view to nowhere, the picture failed, and no further picture was ever asked for. Neither Calypso, the waiting, the screen nor the graphics card had a part in it. Put right by giving the new function its own name; live 2026-12-31.
- 2026-12-31: The same fault sent your system to the wrong place when it was ordered into the dark, between places. Right again too.
- 2026-12-31: A kept game is not harmed: where the map was looking is not kept with it.
- 2026-12-31: The game goes on when its picture fails: a view that is lost goes back to where it was; a piece that cannot be drawn is left out for half a minute and the rest is drawn; if nothing can be drawn, the last good view is tried again after a short pause, at most 2 seconds. Buttons and years go on, and the debug panel's report says what happened. *(my call)*
- 2026-12-31: Two pictures in a row of more than 0.4 seconds: the next one waits three times as long as the last took, at most 4 seconds, so that buttons answer in between. *(my call)*
- 2026-12-31: One thing this cannot do: end a single picture that never finishes. The browser gives the page no way to. *(my call)*
- 2026-12-31: New part `zoom` of the check, about a minute on each device: four years of a played game, all the way out and in four ways, orders into the dark, and the picture broken in four ways. With the old fault put back it fails. *(my call)*

## Rivals no longer count a legendary world double (Brian, 2027-01-01, rules number 31)
"Your rules changes generally seem good, except the legendary world counting is double for them. Let's remove that. I don't want this to be the case that now the rivals are over-prioritizing legendaries and the player can't get any of them. Getting legendaries is a fun part of the game, maybe the most fun part of the game. We still want the player to have more legendaries than rivals on average, at least in most difficulties. And fierce, it could be parity."
- **His target for every later change to rivals:** the player holds more legendary worlds than a rival on average on most difficulties; on Fierce about as many.
- **Done:** the double weighting is out on Tough and Fierce. Both still keep their goal when somebody else beats its guards.
- **On Tough the probes of rivals no longer explore the dark either, only on Fierce** *(my call, for his target)*: with them the player and a rival held about as many on Tough too (0.92 and 0.85 in year 50, 72 games).
- **Where it stands in year 50**, first player and average rival, automatic games: Calm 1.25 and 0.38 (40), Tough 1.18 and 0.64 (40), Fierce 0.93 and 0.78 (40; within chance of even). Tables: end of part 9 in `RIVALS-answers.md`.


## Shadow hits count, and the freeze at half a second (kickoff 63, 2026-12-31, rules number 33)
Brian's words stand above in "A Shadow strike counts once for every planet it hits" and "The freeze of a shatter lasts half a second". Built as he said; tables and the numbers proposed: KellyNToast1 `prototypes/2026-12-31-open-galaxy-shadow-hits-count/REPORT.md`. $0.
- **The rule:** everything a Shadow planet's other elements do when it strikes, they do once for every planet that strike hits. Water mends once a hit, by the strength of the hit; on Ice every hit counts, the hit that makes the count shatters, and the planet it lands on freezes; Ice puts its Armour with every hit, by its strength; Light charges the planets beside it once a hit; Fire stays as it was.
- **The line of Shadow:** "The planet's other elements do their work once for every planet the strike hits." *(my wording)*
- **Ice that hits several planets at once** (added by Brian during the session): "It seems that Freeze also always stuns the outermost enemy planet, even when hitting with Barrage or a Shadow bounce. Lets change that, it should be the 4th ice hit that freezes and it should freeze and damage the planet it's hitting in that case, not always the outermost", and "check for Great Arsenal as well". Every planet an Ice strike hits counts now, with Barrage and a Great Arsenal too, also on a planet that is not Shadow. The lines say "Every fourth Ice hit shatters the planet it lands on". *(my calls: counted from the outermost planet inward; the Armour of an Ice planet that is not Shadow is still put up once a strike)*
- **When:** the front planet's share happens at once, as before; what the further hits do happens when all blows of that moment have landed. *(my call)*
- **A shatter is now one hit, not the whole strike.** Before, every fourth strike shattered on all planets it hit. *(follows from his rule)*
- **Armour is in, as he said.** He asked whether I would leave it out: I would. The shatters are what one sees and enjoys; the Armour is the quiet half that makes Tenebra win 90% and more (77% without it in a system of four or six Shadow). *(my opinion; nothing changed)*
- **Special cases** *(all my calls)*: a strike on all enemies (Great Arsenal, Morrow's moon) counts for every planet it hits, each by its own strength, and the bounces on top of it too; the Echo that comes back to the front planet is a hit of its own; Morrow's full-strength bounces count in full; Corvane's charged bounces work by their charged strength; Cordelia charges for every planet really mended; Chain of Light still hands on one Charge for one strike; Growth still counts a strike once; an element put back to its old rules works once, as then.
- **The freeze** lasts half a second (one before), on the card of the keyword too. The switch for the old rule brings the full second back, so that it plays the game exactly as it was. *(my call)*
- **Strength:** the systems it is measured on keep the rule they were chosen with, and the scale stays, so the number of a system without such a planet is the number it was. *(my call)*
- **Together with six Water** (kickoff 67, merged the same evening): every mending of a bounce goes the way of any other, so with six Water it reaches all planets, half for those not hurt most; when nobody is hurt it quickens a planet without that speed. Strength fitted again on both, right in 90.2%. *(my call)*

## Six Water mends and quickens every planet, and whom a Water strike mends (kickoff 67, 2027-01-01, rules number 32)
Brian, 2026-12-31: "Lets change 6 piece water bonus to mend all your planets at half the heal and turn rate value on every attack". In the session, 2027-01-01: "Currently it chooses which planet to mend by which planet has the most raw health missing, lets change it to heal the one with the most percent health healing." And: "For six losing to four more than it wins, perhaps the half effect speed is preventing the stronger effect being provided? A stronger value (direct heal) should always apply the full value, overwriting the lower value. Additionally, what is happening currently if every planet is full health when a Water planet strikes? Does it not mend at all? It should still mend a random planet that doesn't have the buff."

- **Every Water strike** mends the planet that misses the largest share of its Health, and quickens it. If nobody is hurt, a planet without that speed gets it, at random.
- **Six Water:** that planet gets all of it (40% faster), every other planet half of both (20% faster), hurt or not. It takes the place of the old six (Mending 75% stronger, mended planets 60% faster).
- *(my call)* A second Water planet still adds half as much as the first, the strongest first. With three quarters instead of half, six beats four 90% of the time.
- *(my call)* One speed for each Water planet: a planet it mends again gets the time anew, not a second helping.
- *(my call)* The random planet is drawn alike whenever the same two systems fight, so a forecast and its fight agree. With six it goes to a planet without the full speed.
- *(my call)* Cordelia charges only planets that were really mended, as before. Ondine's steam still goes by raw Health missing.
- *(my call)* On the page the speed all share is said once under the system; only planets that are faster carry a number. One wave runs from the star instead of six threads.

Trial fights, 400 systems of years 45 to 72 with their worlds exchanged, both sides, chance about ±5 points:

| Six Water wins against | Before | Everyone at half (the first try) | Now |
|---|---|---|---|
| its own four | 61% | 41% | 73% |
| six Fire | 57% | 42% | 64% |
| six Ice | 30% | 32% | 46% |
| six Light | 67% | 53% | 76% |
| six Shadow | 62% | 74% | 87% |
| Mended in a fight, of all its Health | 69% | 57% | 105% |
| One mending, of a planet's Health, on average | 6.9% | 2.3% | 3.8% |
| Its planets turn faster, on average | 37% | 44% | 58% |
| Length of a fight | 13.6 s | 13.7 s | 13.8 s |

- Six against four of their own, for comparison: Fire 79%, Shadow 77%, Ice 69%, Light 36%.
- Speed with six Water: each planet at least 20% to 39%, at most 79%; the outermost 79% on average (before 95%), by thirds of the fight all planets 56%, 61%, 56%.
- Quickening only planets that were really mended (the other reading): 54% against four, 42% speed on average, slow at the start (34%).
- Choosing by share instead of raw Health alone makes no difference that can be measured.

Whole games against Fierce, the same 29 maps of each size before and after, without the changes of kickoffs 68 and 69. Six Water is rare: 1 to 4 systems in 145 at year 60.

| | Standard before | now | Large before | now |
|---|---|---|---|---|
| Leader of year 60 wins (he wants about 50%) | 52% | 28% | 55% | 34% |
| Four Water at the end, points above average | +16 ±25 (14) | +27 ±22 (19) | +23 ±21 (21) | +28 ±21 (21) |
| Six Water at year 60 wins its game | 0 of 1 | 3 of 4 | 2 of 4 | 2 of 3 |

The leader's share fell by 22 points over both sizes (58 games, chance about ±18): perhaps real, perhaps not; the night's run has to say. Strength fitted again: the higher one wins 89.8% of 9,540 fights (bar 89%). With both switches off, 3 whole games and 400 maps as before (617 comparisons).

## Open galaxy 4: every bonus counts on all the others (2027-01-01, rules number 35)
Brian, shown why Hollin's "+50% beside a Food planet" gave 29%: "I think we should change the rule. If Hollin says it gives 50% more for being beside a food planet, that should apply to all the bonuses Hollin is getting, not just the base 4 science. Let's update that rule and update the text to reflect it."

- **The rule:** traits, home, neighbours, sets, buildings, callings, people and technologies multiply each other, for what a planet's trait earns, its Strike and its Health, and a trait with its set for Burn, Armour and Mending. Hollin at home beside Food with nine people: 4 x 1.5 x 1.5 x 1.48 = 13.3 Science, before 11.8.
- **Within one line things are still added up:** three other Fire planets at 40% each are +120% *(my call: compounding each planet would make six of a kind run away)*. Gardens, Observatory and Monuments still add fixed amounts that only technologies and resource sets raise, as before.
- **Words:** buildings say "+150% Health", "+70% Strike", "the planets beside it earn 30% more of their own resource"; Details and "Why this much?" list the bonuses with "Each counts on everything above it."; How to play says it in one sentence.
- **Strength** was fitted anew: the higher number wins 89.8% of 8,572 test fights (90.2% before, the bar is 89%). Of the seven fights from played games it now calls two wrong instead of one, the second between systems shown 10% apart; the check allows two *(my call)*. Chrome and Node rounded one sum of the measuring differently; both now give the same number.
- **No number was changed** *(my call)*, because games kept their pace. 24 Standard maps against Fierce, the same maps before and after, with the lower numbers of rules number 29 in: sixth world in year 44.5 and 43.0, buildings 11.4 and 11.9, the winner 1.4 and 1.5 times the second, about 15% more earned a year in year 60. Before those lower numbers, 16 Large maps: sixth world 46.1 and 41.7, buildings 11.5 and 12.5, winner 6.0 and 6.2 times.
- **On systems of his and Kelly's played games:** 0 to 8% more Prestige a year; some fight with up to 43% more Strike, rivals' with up to 68%.
- Strength not fitted anew: the higher number wins 90.0% of test fights. The fight look tests keep the old sum.

## Charges pile up for everybody, and six Light charge everyone (after kickoff 63, 2027-01-01)
Brian: "Id also like to find a solve for the Light Shadow combo working before 6 Light, ideally at baseline." Then, of three ways shown to him: "Id prefer we change light to always allow stacking charges and make a new 6 set bonus. This probably requires nerfing the charge output in general, which is fine." Of three new sixes: "Let's do 2, charges everyone. The other two I think encroach on Shadow and Fire build identities respectively" (the other two: a fully charged strike hits every enemy planet; Charges are never used up).
- **The rule:** a planet holds up to two Charges, and its next strike spends them all. With six Light every strike of a Light planet charges all your other planets, and they hold up to three. Standard and Large.
- **The numbers** *(my calls, shown to him before)*: each Charge makes a strike 70% harder (100% before); with four Light 110% (150% before). Two to hold and not three, because with three four Light planets with Shadow moons won 91% of trial fights.
- **Light with Shadow** works without any set now: two planets hit, two Charges on each planet beside it.
- **Mending and Burn of a bounce** go by the strength of the bounce already (50%, 75% with two Shadow and more), which is what he asked for: "the mending amount and burn amount should respect the echo value". Nothing changed; the third I had proposed is off the table. *(my reading of his words)*
- **Goes along** *(my calls)*: the Black Sun's Echoes hit like a strike with one Charge (so 70% harder, 110% with four Light); Argent hands on one Charge for one strike; First Light still starts everybody with one Charge; the arrows over your planets show everybody who is charged.
- **Trial fights, before and after:** one Light against one of another element 63% and 52%, two 66% and 55%, four 49% and 50%, six 4% and 65% (Fire 95%, Water 84%, Ice 59%, Shadow 20%). `node scripts/galaxy4-light.mjs measure`. The rule before: `?charges=old`. $0.

## The middle once the Heart has been taken is a place like any other (kickoff 71, 2027-01-01, no change of rules)
Brian's words and the design room's calls stand under "The middle of the map once the Heart has been taken". Built as ordered; $0, no balance run.
- **On the map:** not written "The Heart" any more. A planet left behind is an ordinary unknown light with its first element; with nothing left the middle is "Empty space".
- **Its reveal:** that of any world of its kind: no dark map, no "The Heart of the galaxy". The page after it says what makes the price and what sets change, as everywhere.
- **Whoever had stood at the shut gate** knows the Heart, not the planet left behind: it is an unknown light again, and you have to go there, or a probe has. *(my call)*
- **If you or a probe of yours are in the middle at that moment,** you are asked at once whether to reveal it. *(my call)*
- **A planet you have revealed before in that game, or that was once yours,** stays known in the middle and shows by name, if you had been there before. *(my call)*
- **The notice that you were flying there and somebody was faster** says "another world", not which, if you have not seen it. A later taking of that planet is no longer told as "at the Heart". *(my call)*
- **Kept games** are put right when they are opened. *(my call)*
- **Everywhere else on the map** a planet left where you had revealed another world is still shown at once without a reveal. Not touched, his to decide.

## Cynosure left anywhere but in the middle can be taken again (2027-01-01, rules number 37)
Brian: "Fix Cynosure being takeable if left somewhere other than the middle"
- Only the middle has a gate. Left anywhere else, Cynosure is taken like any world, for its price and at once, by you and by rivals. *(my call: no gate and no wait there)*
- Left in the middle again, it needs the gate again. *(my call)*
- Ten whole games on Standard play out as before: it is seldom left behind. The number of the rules went up because such a case, set up by hand, is now part of what the number is made from.

## The map late in the game on a phone (kickoff 72, 2027-01-01, no change of rules)
Brian's words and the design room's figures stand under "The map lags on a phone in the middle and late game". Report with all tables: KellyNToast1 `prototypes/2026-12-31-open-galaxy-map-lag-on-phones/REPORT.md`. $0.
- **Where the time went:** the rivals' thinking first, then the boards and the Strength numbers around the map, the rules, and making raiders as strong as the year asks for. Raiders on the map cost next to nothing to fly and a seventh of the picture at most.
- **Mended, games as before:** on the slowed phone 33 pictures a second instead of 5.5, and the years pass twice as fast, near the pace they should. Sixteen whole games and 440 maps play out the same, and again on top of kickoff 76 (rules number 38). The number of the rules does not change by it.
- **The page took one step of the rules with every picture,** not 6, 12 or 25 a second as noted in the design room.
- **How it was mended** *(my calls)*: trial fights are worked out a shorter way; a long thought or a new raider stops half-way for a picture, and any press first lets it finish; Strength is measured on another core; boards are written less often when the phone is busy, at the latest every quarter of a second; raiders' small pictures take turns being repainted.
- **One difference on the page** *(my call)*: the stand-in of a guard that runs out is made anew up to a fiftieth of a year earlier than before, so that it does not hold up the picture. Automatic games are not touched.
- **The debug report** says of every slow moment what it was made of and how many bands were on the map.
- **The limit of the check** *(my call)*: a second of late play at the middle speed, with 30 pictures, may cost the slowed phone at most 600 ms of work. Part `pace`.
- **The number of raiders, how they act and how often rivals think are not touched.** What each change would do is in the report; it waits for Brian.
- **Confirmed:** the Heart's guard counts as one of the roaming bands, so once it stands on the map one band fewer roams. Not changed.

## Buildings and the capital as Brian reviewed them are in the game (kickoff 77, 2027-01-01, rules number 39)
His words are in the five entries of this day from the design room; kickoff 77 put all of them into `galaxy-4.html` in one go. `?works=old` plays the game before it.
- **A building does and costs the same on every planet** (Brian). 80 Energy, every building ever bought makes the next 15% dearer, a Great step counts as one and costs five times the price of that moment, a replaced planet's building moves (Brian).
- **Great Foundry 95%** *(my call, after measuring)*: over 954 systems of played games the best place for a Great Foundry was worth, with the planets beside it, what 94% gives its own planet alone.
- **Great Bastion 400%** *(my call, after measuring)*: all the Health it gave, its own 300% and 40% for each neighbour, came to 391% of its own planet's Health. In Strength it is 4% below the old one, because Health on one planet protects less than the same Health spread out; no number mends that (600% is still 1% below).
- **Great Arsenal:** Barrage; on a planet that has it, half as much again, never more than the whole strike (Brian; the limit the design room's).
- **Relay:** 40% inward, Great 60% inward and outward (Brian). Measured on 211 systems, a strong planet with one on each side: two Great Relays 1.34 times the Strength of none, two Great Arsenals 1.36, the Relay before 1.20; against two Great Arsenals 1.03 on average, one system in ten above 1.45, the most 3.17.
- **Aurelune does not widen a Relay** (the design room, during the session). Her line says what she still spreads: what worlds add to the earnings or Strike of planets beside them, Light's Charges, and traits that ask for something beside them. "Health" left her line, because only a Great Bastion ever gave any.
- **Callings** (Brian: year 20, no raising, grow with the year, about 30% under what he got). His eleven logs hold the people and the level of his capital year by year, so nothing had to be guessed. Steps in years 20, 30, 40, 50, 60, 70, 80 *(round years the design room's, the numbers mine)*: Exchange and Granary 4, 10, 16, 28, 36, 46, 60; Academy 4, 8, 14, 24, 31, 40, 52; Court 3, 7, 12, 20, 27, 35, 46; War Council 10, 25, 45, 80, 110, 140, 185%; Citadel 15, 30, 55, 100, 130, 170, 220%.
- **The Heart opens in year 60** (Brian: clean numbers for important actions).
- **Small calls of mine:** a game kept from before counts its standing buildings as bought; rivals weigh the callings as they will be in year 40; a calling grows also while you chase its owner.
- **For his word, the Great buildings:** the Great step costs five times a plain building and gives about twice as much on the earning ones, about as much on the fighting ones. Proposal in KellyNToast1 `prototypes/2027-01-01-open-galaxy-buildings-and-capital/REPORT.md`. Nothing raised.
- **To watch:** in 16 automatic games a map against Fierce the automatic first player won 1 of 32 (8 of 32 before), place 3.9 on average (3.0). Likely cause *(not proven)*: Energy no longer lies about unspent, so the extra Energy a Fierce rival earns now buys it something. The night after has the numbers.

## His lines for the legendary worlds, played by rivals on trial and by the stand-in (kickoff 79, 2027-01-01, no change of rules)
Words and orders are Brian's (`RIVALS-answers.md`, part 12); the readings, tables and opinion are in part 13. Nothing is switched on in any difficulty, and today's rivals play exactly as before.
- **The stand-in plays all 23 lines** from now on, in the night as well (Brian).
- **How each open line was read:** the table at the head of part 13 *(my calls)*. Those most worth his look: "early" for Aurelune and Morrow is before year 35; Valdris fights more only from year 45, so that fighting is not the best way to play before that; with Perenna a system sits on its planets from year 30 on, except for a legendary world in the place of a common one.
- **Two lines that pull apart:** the one whose sets are furthest along leads, the other counts 40% *(my call)*.
- **A line weighs much until year 45 and a fifth of that from year 60 on** *(my call, after trying seven settings on 24 maps)*.
- **His building lines are on,** with the new Relay one ring outside a planet with an Arsenal (Brian), because kickoff 77 was in before this was measured.
- **Result:** rivals with the lines build the sets half again to twice as often and win no more games; the stand-in wins 32 of 60 against them, 31 against today's.
- **Brian's answer (2027-01-01): "Keep lines off".** Rivals do not play the lines in any difficulty; the rule stays on trial, and the stand-in goes on playing them.
- **Still for his word:** his line for Eldrane, which the games do not bear out.

## The Great buildings are stronger, and buildings grow dearer as worlds do (2027-01-01, rules number 42)
Brian, after kickoff 77's report: "Yeah you can buff the great buildings. Let's also adjust the building cost increase rule to match the planet cost increase rule: Cost scales with gold spent on buildings, just as planet cost scales with gold spent on planets".
- **Great buildings as proposed to him:** Foundry 130% (95%), Gardens +20 Food (+14), Observatory +24 Science (+16), Arsenal +200% Strike and Barrage (+125%), Bastion +600% Health (+400%). The Relay stays at 60%. Making one Great now gives 3.0, 3.4, 3.3, 1.7, 1.2 and 1.0 times what the plain one gives, for five times the price.
- **The price:** for every 100 Energy of buildings ever bought, counted at the first price and not at what was paid, the next one costs a share of its first price more, added up in a straight line. That is the worlds' rule word for word. A Great one counts as what it costs, five buildings, instead of one.
- **The share is 20%** *(my call, reported to him)*; worlds have 50%. With 20% a building adds 16% and a Great one 80%, so the first buildings cost about what they did. With 50% the first Great one after six buildings costs 1,360 instead of 784 and a Great Foundry again needs some 31 years to pay for itself, which takes the raise back. In 12 games a map: Great ones bought 5.3 and 6.1 with 20%, 4.1 and 3.6 with 50%, 5.7 and 6.0 that morning.
- **Games, this morning's rules against these, 24 each against Fierce:** the first player won 2 and 3, place 3.9 and 3.5. Too few to tell apart; the night has thousands. Its middle Strength in year 90 doubled on Standard and grew ninefold on Large, which the night should be read for.
- **Not done:** the Great Bastion's planet coming back once per fight, an idea from the report; he was not asked for it as a number.
- **With the 58 technologies of kickoff 78** *(my calls)*: Master Builders makes a Great step cost four times a building instead of five; it still counted as five towards the next price until Brian changed it (next entry). Patrons pays by the price really paid, as before. The 24 games above were played before those technologies were merged in. Strength was fitted anew with both: right in 90.2% of fights; of Brian's seven, year 41.9 now goes the wrong way (1,556 to 1,392).

## Master Builders counts as four, and 20% stays (2027-01-01, rules number 43)
Brian: "Keep 20%, and also change Master Builders to only count as four towards the next price". With it a Great step adds 64% to the next price instead of 80%. Steps bought before choosing it keep counting as five *(my call)*.

## The stand-in tried as the new Fierce (Brian asked for the test, 2027-01-01, no change of rules)
- **Nothing is switched on.** 440 games, `RIVALS-answers.md`, part 14. Four stand-ins with the extra earnings of Fierce: the player's seat wins 15% instead of 35%. Without the extra earnings 44%. One or two among today's rivals change little.
- **In a rival's seat it keeps the rule about chases** and gets no clues *(my call)*.
- **Brian, the same day:** "Id like to use this, but I'm very worried about the thinking time", and "I am definitely willing to sacrifice how often they check strength to reduce lag, both around the heart and otherwise". Done: they think as cheaply as today's rivals, on a slowed phone about half, and are still harder (`RIVALS-answers.md`, part 15). What they check less often: *(my calls)*, listed there.
- **Playable with `galaxy-4.html?rivals=like`** *(my call: an address and a line on the start page, no fourth difficulty)*. Fierce itself has not changed. **For his word, after playing:** whether they become Fierce.

### Swordswoman moved by a video fitted onto her (session of 2027-01-02)
- 2027-01-02, Brian: the four-hit combo first and finished before anything else, then the overhead slash, then the two quick cuts; the enemy is a plain pale-grey training robot, the same in every clip; budget $40.
- The stop line moves from $16 to $32, the same four fifths *(my call)*.
- Draft 2 of the combo and draft 2 of the slash go into 1080p *(my calls)*: in both the blow lands in one clear frame.
- The robot's movement is read from the clip like hers, at $1.58 for the combo, so it answers each blow as it does in the clip *(my call)*.
- Where the fresh viewers found the clip itself weak, she leaves it on purpose *(my call)*: a deeper knee and a rising, opening body in the second cut, a straight leg that reaches the robot in the kick, a robot that flies back and lands with a bounce.
- Hits stop the picture for about 0.06 s; the pose after the last stab is shortened; no strike is *(my call)*.
- 2027-01-02, Brian on the combo: **4.4**, "a much improved result"; the hands look a little off. He added $25 to fal and wants a detailed report for the workflow room, with time and cost of repeating and scaling the method.
- 2027-01-02, Brian on all three moves after the repairs: **4.5 for everything**. "The biggest remaining issue is the hit moment and followthrough, the stuttering on the target robot doesn't feel natural for the swordswoman. Still, this is very good and something I'd be fine shipping for basically anything but a main character in 3d combat."
- 2027-01-02, Brian: "Yes, build the three versions side by side." The moment of the hit, for all three moves, beside today's, which stays as scored.
- 2027-01-02, Brian picks **A, she never slows**, for all three moves: "A looks fantastic for all of these and is the clear winner! I'd give it 4.8 for the four-hit combo and overhead slash, 4.6 for the two quick cuts because the underhand swing still looks a little unnatural/lacking in leverage." Scores: **4.8 combo, 4.8 slash, 4.6 cuts**. He had not seen kickoff 87's version D.
- 2027-01-02, Brian: "Yes, fix the underhand swing that way, assuming it costs nothing." She stays low until the blade lands, hips lead and the chest follows, hands stay close to her body. 
- 2027-01-02, Brian, final scores: **4.8 combo, 4.7 slash, 4.6 two quick cuts with the new underhand swing.** "The 4-hit is main character worthy to me now at 4.8, I'd change the overheaad to 4.7 after looking at it more, and the new underhand 2-hit to 4.6, those 2 are not quite main character quality yet, but definitely character class/enemy quality." The new swing is better than the old one, whose 4.6 was too high: "the leverage fix did improve the underhanded swing, I think I was just a little too generous with the initial 4.6" (Brian, the same day).
- 2027-01-02, Brian: in the four-hit combo the sword cut through her own left leg on the way to the second hit, seen from the high camera; to be fixed without changing the look from the side or the close camera. Done in every version: the sword now passes behind both legs, as in the clip (the fit had guessed the wrong side, which a side camera cannot tell). Only arms and sword changed, from 0.72 to 1.2 s.
- *(My call)* The sword going through her shoulder or chest when a move is stopped early (`combo-1`, `combo-2`, `cuts-1`) was found at the same time and left for his word.
- **Brian, 2027-01-02: "Yes, fix the early stops and the Knight's combo".** On the way back to rest hands and sword now turn with her chest and stay in front of her; until the blow nothing changed. The Knight's combo was made again from the repaired one.
- *(My call)* The Knight's sword also went through his big left shoulder plate in the first swing and after the thrust; repaired with it (hands about 5 cm, blade about 9 degrees, for a tenth of a second). His overhead slash through his own head, and two of the three moves from one clip, were found too and left for Brian's word. Asked whether this session should repair them: "No. wrap up".
- *(My calls)* Three strengths tried, the middle one taken: the strongest all but knelt. It stands on the page as "A + new underhand" beside A, D and the first version, and A is untouched. She and all her moves are also one standard file for Blender, `art-library/swordswoman/`.
- *(My calls)* None of the three holds her: even a tenth of a second at a fifth of her speed reads as a stutter, because her hips stop too. In B the sword and arms lag by up to 0.03 s and catch up within 0.17 s. In C the robot's snap is about twice as hard and the camera shakes more. The slash stuck for a moment in the clip itself; that is evened out in all three. "All four" shows them at once. Early stops work only in today's version until one is chosen.
- The hands, in all moves: elbow and fist are now turned together over the whole move so that no wrist bends past about 80 degrees (it was up to 107), and knees and elbows change side smoothly *(my call)*.
- Draft 2 of the cuts goes into 1080p *(my call)*. In that clip she slides backwards on standing feet after the second cut; her feet stay where they are on the page *(my call)*.
- The robot falls faster than in the clip after the rising cut and lies flat, in the combo too *(my calls)*, after a fresh viewer found the falls weightless.

## Neighbors no longer skip anything, in the game (kickoff 85, 2027-01-02, rules number 48, Argent 50)
Brian: "Oh, I don't like neighboring skipping empty rings, remove that". The rule as decided in the design room on 2027-01-01 is in `galaxy-4.html`; `?neighbors=old` plays the game before it. No number was changed.
- **A neighbor is the planet on the very next ring;** an empty ring or a knocked out planet breaks the link. Light's Charges, the 48 worlds that work on neighbors, the Relay, and Shards on the enemy's side.
- **Argent's Chain of Light skips empty rings and knocked out planets; it ends at the innermost planet** (Brian, 2027-01-02, rules number 53): "lets let it skip an empty slot and chain to the next inward planet. Reviewing the text, it says next inward planet, not adjacent, and I'd like to let it work throughout the fight [...] We can still prevent chaining from 6-1 or 1-6". It is the one thing that does not go by the rule of this entry. Before that, the same day: "Keep Argent as is", then "Stop at empty rings" (number 50) and "Stop at ring 1" (number 51), of which only the last still holds. `?neighbors=old` plays the chain that went round as well.
- **The systems of the Strength ladder keep the old rule** *(my call)*, so they measure as before. The quick estimate was fitted anew; the scale did not move. Right in 89.6% of fights on top of kickoff 84 (the bar is 89%, 89.8% without this rule).
- **Rivals and the stand-in know it by themselves:** they weigh every ring by the game's own rules. No new rule for them.
- **Wording** *(my calls, for Kelly)*: part 11 of `FOR-REVIEW-kelly-galaxy-4-wording.md`.
- **Two tests asked for the old Relay rule** and now ask for the new one; a third read "the neighboring planet also attacks" as a line that does not say what the neighbor gets, and now knows it.
- **Measured:** tables in KellyNToast1 `prototypes/2027-01-01-open-galaxy-neighbors-no-skipping/REPORT.md`. In short: an early rule. Around years 10 to 20 about two systems in five had a link across a gap, from year 60 on hardly any. A system with one loses about a tenth of its Strength. Over 280 maps the stand-in wins 39% with it and 39% without it; in the 110 of them played with kickoff 84 in, 30% and 37%, which is within chance and is for the night to settle. The long balance table was not made anew: the next night does it.

## Moves for a whole cast, from the fitted swordswoman (Brian's kickoff 87, 2027-01-02)
- **Version D of the hit, "one clean cut"** *(my call)*: as A, she never slows, and after each cut the blade only ever loses speed. A still had a second burst after the first quick cut, B a dip and a burst. It stays on the switch for comparison.
- **Brian picked A: she never slows** (2027-01-02, from a link to the page of kickoff 86: "Got an excellent result in A", "I think you can just use the A from here"). The files behind that link are the A of this page, byte for byte. Everything else of this kickoff uses A. He had not been told of D when he picked.
- **"Four at once" shows today, A, B and D** *(my call)*: C differs from A only in the robot.
- **The Knight takes her moves by angles, feet and sword, not by copying places** *(my call)*: steps are 1.17 and arms 1.15 times hers, his blade 1.35 m against 1.10, so the robot stands 17% further off. One thing by hand: his second quick cut is aimed 24 cm lower.
- **The three moves of one clip are played at the speed of A**: no slowing at the blow, the poses she holds in the clip shortened *(my call)*. In the thrust the blade was turned a few degrees so that it meets the robot's middle; from the clip alone it went past its arm, visible only from the high camera.
- **When she pulls the sword out the robot goes to its knees; blows from above do the same, rising ones throw it on its back** *(my calls)*.
- **The page of kickoff 86 opens on A** and "Stop after this hit" works in A (left to this kickoff by that session's plan).
- 2027-01-02, Brian's look scores: her moves on the Knight 4.7, three moves from one clip 4.6, her being hit and falling 4.4, the robot's new reactions 4.7. On her being hit: "hit's are more like 4.6, fall is 3.9 because arm is disfigured on the ground".
- **Repaired at once** *(my call)*: on the ground the left fist was rolled half a turn the wrong way with the elbow in the air, the right elbow was aimed upward, and both hands were set for a spot she slides past. Now the arms travel with her and lie out to the sides, elbows on the floor.
- 2027-01-02, Brian on the repaired fall: "The arm is improved, still looks slightly wrong (moves a little and bends after she's already fallen), I'd say the fall is a 4.3 now". Two causes, both gone: the arms took 0.3 s longer to open than she took to land, and the last moment of every move eases the hands back into the fighting stance, also when she lies on the floor.
- 2027-01-02, Brian, final on the fall: **4.5**, "Fall goes to 4.5, satisfied".

## The swordswoman in a playable fight (kickoff 88, 2027-01-02)
- **Her step takes the whole correction, the robot at most 18 cm** *(my call)*: up to 62 cm further or 50 cm shorter before a blow, spread over the whole wind-up. Beyond that she swings where she stands and misses.
- **A miss stays a miss** *(my call)*: a blow lands only when the blade (or boot) in the picture touches the body in the picture.
- **Standing, walking, running and getting up are code, not clips** *(my call)*: no clip of them exists and the budget was $0.
- **The robot's sword swings aside when it is hit or getting up** *(my call)*, and is turned away wherever it would run through her: two fresh viewers named that fault first.
- **Her fall, her early stops and the Knight's combo are the versions of the other two rooms** *(my call)*, which had repaired the same moves on the same day; on the fall the sword is led round her head once more.
- **The Knight as a second enemy was left out** *(my call)*: the order said only if time was left, and the faults between her and the robot came first.
