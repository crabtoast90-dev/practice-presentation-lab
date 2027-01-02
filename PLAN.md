# Plan

Each item can be pasted alone into a fresh session. Every session reads `CLAUDE.md` first, follows the money rules and the merge rule, adds steps to `npm run check` for what it builds, logs paid calls in `COSTS.md`, and writes effort (Brian's minutes, agent sessions, dollars) next to the format's scores in `RESULTS.md`.

**Lanes:** items in different lanes touch different files and can run at the same time; inside a lane, in order.
**SHARED files** (name them when an item touches them; the second branch to merge rebases and reruns the check):
- tab bar + hero switch: `src/ui/tab-bar.js` (and `FORMATS` in `src/lab/data.js`)
- size toggle: `src/ui/size-toggle.js` (layout in `src/style.css`: `#hand`, `#slot`)
- score panel: `src/ui/score-panel.js`
- showcase framing: `src/formats/fit.js`
- `src/main.js` (one `else if` per format), `index.html`, `src/style.css`, `scripts/check.mjs`, `src/lab/data.js` (each lane edits its own block)

## Lane A: shader card (setup session)
- [x] **A0. Setup.** Starter from the game kit, sim dropped, lab shell (tab bar, hero switch, size toggle, score panel), Pages deploy, check on laptop and phone with screenshots for every tab at both sizes, phone load time and FPS, PLAN / COSTS / DECISIONS / CREDITS / RESULTS.
- [x] **A1. Shader card.** `src/formats/shader-card.js`, masks `public/heroes/*-fx.png` (BiRefNet). Hover/drag tilt, holo foil, rim light, halo, idle bob, both heroes, both sizes. *Done when:* the check shows A for both heroes at both sizes on laptop and phone and the tilt test passes.

## Lane C: Kling reveal (setup session)
- [x] **C1. Card-is-born reveal.** `tools/kling.sh` (Kling 3.0 Pro on fal, hero as start and end frame, 5 s), `tools/seam.py`, `tools/encode-reveal.sh`, `src/formats/reveal.js`, clips in `public/reveal/`. 3-4 attempts per hero, best kept as WebM, the rest behind `?take=N`. *Done when:* both heroes play the reveal at both sizes, seam under 3/255, cost per keeper in COSTS.md and RESULTS.md.

## Lane B: shader puppet (sorceress only)
- [x] **B1. Split into layers with See-through on RunPod.** Read https://github.com/mitmul/see-through first and say what GPU and how long it needs. Start one RunPod pod through the REST API (`rest.runpod.io`, key injected), run See-through on `hero/herosorceress.png`, download the layers to `hero/layers/`, then terminate the pod and confirm with the API that it is gone. Estimate the cost first: ask Brian if one run could pass $2. Files: `hero/layers/`, `COSTS.md`, `CREDITS.md`. *Done when:* the layers are in the repo, a contact sheet of them is shown to Brian, the pod reads terminated, and COSTS.md has the row.
- [x] **B2. Clean the layers.** Done as code, not by hand: `tools/prep-puppet.py` keeps the original art as the base and uses the layers only under moving hair; blinks squash each eye to its lash line over sampled skin colour, mouth shapes stretch the mouth (no generated eyes or mouths). Fill the holes behind hair and arms (in-painting on fal if needed, logged), make a closed-eye layer and 2-3 mouth shapes that stay on-model (discard anything younger or more revealing). Files: `hero/layers/`, `public/puppet/`. *Done when:* Brian sees each cleaned layer and the eye and mouth swaps side by side.
- [x] **B3. Puppet tab.** `src/formats/puppet.js`: layers on parallax planes that follow the same tilt as A, breathing, hair sway, blinking, mouth swaps; both sizes. SHARED: `src/lab/data.js` (B to `live`, puppet numbers), `src/main.js`, `scripts/check.mjs`. *Done when:* the check shows B at both sizes on laptop and phone, not frozen, and Brian scores it. Kill rule: if B scores no higher than A, drop puppets.

## Lane D: toon 3D (sorceress only)
- [x] **D1. VRM from Brian.** Brian makes the sorceress in VRoid and adds `hero/hero.vrm` (upload to the repo on GitHub, or attach it to the session). *Done when:* the file is on main.
- [x] **D2. Toon 3D tab.** After D1. `src/formats/toon3d.js` with `@pixiv/three-vrm` (pinned), MToon shading, an idle animation, spring-bone hair, a blink; framed like the art at both sizes. SHARED: `src/lab/data.js`, `src/main.js`, `scripts/check.mjs`, `package.json`. *Done when:* the check shows D at both sizes on laptop and phone, not frozen, phone load under 5 s, and Brian scores it. Kill rule: 3 or lower means 3D is for map chibis only.

## Lane M: AI image to 3D (Meshy), added after setup
- [x] **M1. Meshy test.** `src/formats/meshy3d.js`, `public/meshy/sorceress.glb`: Meshy image to 3D from the sorceress art, auto-rig, three idle clips (44 credits). SHARED: `FORMATS`/`HEROES` in `src/lab/data.js`, `src/main.js`, `src/style.css`, `scripts/check.mjs`. *Done when:* the check shows M at both sizes on laptop and phone and Brian scores it against D's effort.

## Lane E: Unity lilToon (optional, S4)
- [ ] ~~**E1. Unity capture.**~~ Skipped 2026-10-19: same VRM as D, so it can't fix likeness, D's blocker (see IDEAS.md). After D1. The same VRM in Unity with lilToon through the official Claude Code Unity plugin; showcase screenshots and a short clip into `public/unity/`, shown in a new E tab (stills + video, like C). SHARED: `FORMATS` in `src/lab/data.js`, `src/main.js`, `scripts/check.mjs`. *Done when:* tab E shows the captures at both sizes and Brian scores it.

## Lane F: 2D acting test (knight), added 2026-12-21
- [x] **F1. Acting tab.** Part A: Kling 4.5 video of one move (side palm strike), start and end on the still, up to 6 drafts at 480p, keeper to 1080p, background removed per frame (rembg isnet-anime), transparent WebM. Part B: Nano Banana 3 wind-up, strike, recoil at the same scale, at most 4 attempts per pose. `src/formats/acting.js`, `public/acting/`, `hero/acting/`, `tools/fal.py`, `tools/screen.py`, `tools/acting-build.py`. SHARED: `FORMATS`/`HEROES`/`LAB` in `src/lab/data.js`, `src/main.js`, `src/ui/score-panel.js` (score per button), `src/style.css`, `index.html`, `scripts/check.mjs`. *Done when:* both buttons play on laptop and phone at both sizes, RESULTS.md has attempts, keepers, dollars and minutes per part with pass/fail on the kill rules, and Brian scores each button (bar 4.0). Scored 2026-12-21: poses 4.2 (pass), video 3.9 (fail on attempts per keeper, just under the bar).

## Lane G: 2D fight slice v2, added 2026-12-21
- [x] **G1. Fight page with pose swaps.** `fight.html` (from `fight-slice/index.html`), `public/fight/`, `hero/fight/`, `tools/fight-pose.py`, `tools/fight-build.py`, `tools/face-sheet.py`. SHARED: tab bar link `src/ui/tab-bar.js`, `src/style.css`, `vite.config.js` (second page), `scripts/check.mjs` (fight steps). Knight: idle, guard, charge, release, defeat + wind-up, strike, recoil; sorceress: idle, wind-up, release, recoil, defeat; at most 3 attempts per pose; one face sheet per hero. *Done when:* the page deploys and is linked, every move, a win and a loss are checked frame by frame, RESULTS.md has the numbers, and Brian scores a full fight (bar 4.0). Scored 2026-12-21: 3.7 (under the bar; full-screen reads amateur, would pass as small sprites; sorceress attack pose to fix); both heroes read as one person.
- [x] **G2. Battlefield test.** `battle.html`: five small duels on one field, same drawings and timing as `fight.html`. Sorceress wind-up and release redrawn first. SHARED: tab bar link `src/ui/tab-bar.js`, `src/style.css`, `vite.config.js`, `scripts/check.mjs` (battle steps). *Done when:* the page deploys and is linked, the check steps 40 s with every hit on its drawing and at least one knockout, and Brian scores it (bar 4.0). Scored 2026-12-21: 4.2 (pass); it lagged on Brian's device. After the speed fix: runs smoothly, 4.2 overall, knight 4.4, sorceress 3.4 (poses too muted); approach adopted for a non-3D battlefield.

- [x] **G3. Arena (test 5).** `arena.html` from `battle.html`: one 5-vs-5 battle on an illustrated backdrop (Nano Banana 3 Edit, at most 3 attempts, $3 fal), the comic interface (top strip, unit cards, featured-unit panel, damage numbers, win/loss banner), the existing effects and a knockout beat; 60 fps on a laptop. `public/arena/`, `hero/arena/`, `tools/arena-backdrop.py`. SHARED: tab bar link `src/ui/tab-bar.js`, `src/style.css`, `vite.config.js`, `scripts/check.mjs` (arena steps). *Done when:* the page deploys and is linked, the check runs a full battle with at least one knockout on each side, and Brian gives one look score for the whole screen on the laptop (bar 4.0). Scored 2026-12-21: 4.2 (pass), $0.07.

## Lane S: sound and music, added 2026-12-21
- [x] **S1. Sound test.** Part A: 11 events (plus 3 extras: swing, shield up, beam) as Set 1 (the pages' code-made sounds, untouched) and Set 2 (ElevenLabs Sound Effects v3, 3 takes each, trimmed, evened out, a body and tail layered under the heavy hits), mixed by `src/audio/sound.js` (random take and small pitch change, a cap on voices, far duels quieter and duller, music dips under big hits, one master level into a limiter); Set 1 / Set 2 switch and a soundboard on both pages. Part B: a battle and a menu brief on Lyria 3 Pro, MiniMax Music 2.6 and ElevenLabs Music (2 attempts each), looped by `tools/music-loop.py`, checked by `tools/music-check.py`, plus a CC0 human-made control per brief, blind as A-D on `battle.html?listen` (**Music** in the tab bar). Files: `audio/`, `public/audio/`, `src/audio/`, `tools/audio-gen.py`, `tools/audiolib.py`, `tools/sfx-build.py`, `tools/music-loop.py`, `tools/music-check.py`, `battle.html`, `fight.html`. SHARED: tab bar link `src/ui/tab-bar.js`, `src/style.css`, `scripts/check.mjs` (sound steps). *Done when:* both pages switch sets, the blind page is deployed and linked, and Brian has scored Set 1, Set 2 and each music track. Pass: Set 2 at 4.0+; music: a generated track at 4.0+ and within 0.3 of the control. Budget $6 fal. Scored 2026-12-21: effects 4.3 fight / 4.2 battlefield (pass); music best generated 4 in each brief vs controls 3 and 2 (pass); $4.63.

## Lane W: World Labs Atlas test, added 2026-12-21
- [x] **W1. 2D backdrops and 3D world.** Part A: four new angles of the arena backdrop from Atlas and four from Nano Banana 3 Edit (the control), best two of each behind the arena battle as Set 1 and Set 2, blind (`arena.html?backdrops`). Part B: one concept painting turned into a walkable courtyard (`world.html`, `src/world/`, `public/world/`). Tools: `tools/atlas*.py`; sources in `hero/atlas/`. SHARED: `src/ui/tab-bar.js`, `src/style.css`, `vite.config.js`, `package.json`, `scripts/check.mjs`. *Done when:* both pages are live and linked, and Brian scores Set 1, Set 2 and the 3D world (bar 4.0 each; Atlas must beat the control in 2D; the world also needs a fight-sized area that holds up from every side and a steady 60 fps on Brian's laptop). Scored 2026-12-22: Set 1 (control) 4.0, Set 2 (Atlas) 4.1, 3D world 4.3 on looks but slow to load and laggy, so it misses the speed bar.

## Wrap-up
- [x] **R1. Verdict.** After Brian's scores. Fill `RESULTS.md` (scores, effort, which rules fired), live-site check, README and CREDITS complete. *Done when:* RESULTS.md names the adopted format(s) and the live check passes.
- [x] **W2. Varied, colorful scenes (second Atlas test, added 2026-12-22).** Does Atlas hold the courtyard's quality (Brian: look 4.4, 165 fps on his laptop) on varied, colorful scenes? Scene A neon city at night after rain (many-colored glowing signs with no readable words, wet pavement, market stalls, lanterns, balconies, cables, an open crossing big enough for a fight, one tall landmark). Scene B lakeside valley (trees in several strong colors, flowers, water, a bridge, a shrine or pavilion as the landmark, mountains behind, an open clearing big enough for a fight; warm light, not brown or all green). Steps: up to 3 concept images per scene on fal, pick the most varied color and material with the clearest depth; same method as W1 (pose, extra views, draft splat, then one high-quality splat unless the draft is clearly broken); both scenes added to `world.html` as choices (`?scene=city`, `?scene=valley`, Scene button), courtyard, walking, figure, walls and fps counter kept; C shows the concept picture beside the scene; check up close and from the side (signs, reflections, leaves, water, thin objects, distant scenery, color against the concept). Budget: Atlas $15, fal $1, existing prepaid credit only; if credit runs short, finish the city first. SHARED: `src/world/world.js`, `src/world/data.js`, `world.html`, `scripts/check.mjs`. *Done when:* both scenes are live and Brian gives one look score per scene while walking.
  - [x] Page ready: scene choice, concept picture on C, walk-map tool takes any area, check covers every scene (no money spent).
  - [x] Concepts, Atlas scenes, walk maps, records (2026-12-22: city and valley live, draft + high-quality each, $11.00 Atlas priced + unpriced views, $0.27 fal).
  - [x] Brian walks both scenes and gives one look score each: city 4.3, valley 4.6. Atlas closed for now (2026-12-22).

## Sprite pipeline test (2026-12-23)
- [x] **S1. Research note.** `RESEARCH-sprites.md`, a source for every claim.
- [x] **S2. One knight by three routes plus one extra, two finishes, five animations.** `sprites.html`. Dedicated tool skipped (sign-up needed). Anime swordswoman added on Brian's request.
- [x] **S3. Sprite battlefield.** `spritebattle.html`: ten units, switch between sprite sets and the pose-swap heroes; second unit type is a mage. Shared files touched: `scripts/check.mjs` (new `sprites` group), `vite.config.js`.
- [x] **S4. Blind review and one more pass.**
- [x] **S5. Brian scores looks in motion (done 2026-12-23):** one per route, one for the battlefield, one for the anime unit. Scores go in `RESULTS.md`.

## Animal sprite test (2026-12-23)
Can the drawn-frame recipe make animal units that clear 4.0, across five body shapes?
- [x] **N1. Style pick.** Four cheetah finishes; Brian picked C, semi-realistic.
- [x] **N2. Five animals, five animations each.** `animals.html`: cheetah (also smooth), elephant, eagle, spitting cobra, frog.
- [x] **N3. Individuals from one sprite, in code.** Six cheetahs and six frogs: coat, pattern, size, a gold top-grade marker.
- [x] **N4. Zoo battlefield.** `animalbattle.html`, on the sprite battlefield's fight code. Shared files touched: `scripts/check.mjs` (new `animals` group), `vite.config.js`, `src/sprites/sim.js`, `tools/sprites/pack.py` (both only gained options; old fights are identical).
- [x] **N5. Fresh review and one more pass.**
- [x] **N6. Brian scores looks in motion (done 2026-12-23):** one per animal, one for the cheetah row, one for the battlefield. Then the studio recipe gets an animals section.
- [x] **N7. A fight you can follow** (Brian, 2026-12-23: "do the fight adjustment"). `animalbattle.html` opens on **One at a time**; **All at once** keeps the scored version (`?v=all`). Shared files touched: `src/sprites/sim.js` (option only), `scripts/check.mjs`.
- [x] **N8. Brian scores the readable fight (done 2026-12-23):** 4.7 for looks against 4.2 for the first one, and he can follow it.

## Lane T: timed presses with the music built in, added 2026-12-23
- [x] **T1. Strike page (major).** `strike.html`, `src/strike/` (numbers, rules, sound, picture), `public/strike/`, `audio/strike/`, `tools/strike-*.py`. SHARED: tab bar link `src/ui/tab-bar.js`, `src/style.css`, `vite.config.js`, `package.json`, `scripts/check.mjs` (strike steps). Route note in DECISIONS.md. Budget: fal $10, ask at $8. *Done when:* the page is live on laptop and phone, both versions play start to finish, each of the four ideas switches on and off, the check passes with real key presses and its screenshots are opened, a fresh reviewer has played both versions and its notes got one more pass, and Brian gives two scores (version A, version B).
  - [x] Built, checked with real presses, reviewed by a fresh reviewer, final pass done (2026-12-23, ~$1.97 fal).
  - [x] Brian scores (2026-12-23): A 3.9, B 3.9. Felt: music builds (worked well), hits as notes (tentative like), the combo-complete reward; not on the beat.
- [x] **T2. Strike round 2: attacks that stay inside the music (built 2026-12-23; Brian: C 4.2, D 4.5, tag team 3.6).** Two new versions beside A and B on the same page. **C, accents:** the battle track never jumps, stops or thins out; hits play notes that fit whatever chord is sounding, in the band's own instruments; the dip, the loud return and the combo-complete reward stay; no separate tunes. **D, her own track:** one stylized electronic battle track made for one character, where a combo is the build-up and the finisher is the drop, with matching hit sounds. **Party probe for D:** a second arrangement of the same song (same tempo, key and chords), handed over on a beat when the other character acts. Budget: what is left of the Strike test's fal $10 (~$8.03 left, ask at $8 spent). SHARED: `scripts/check.mjs`. *Done when:* live, checked, a fresh reviewer has compared how each attack enters and leaves the music, and Brian scores C and D.
- [x] **T3. Strike round 3: the fight builds the music (Brian: "Build round 3", 2026-12-23; E scored 4.1, below D's 4.5).** Version E, next to D. Only player actions move the music; the enemy's turn never lowers it. Fight-long energy in about four steps: each finished combo raises the song a step for good (more parts, not just louder), a missed press costs one step, and the last step is kept for the winning run. The drop plays its full length before the next build may start. *Done when:* live, checked, reviewed, and Brian scores it against D's 4.5.
- [x] **T3b. Listening test: a longer song with different drops (Brian: "Make listening test", 2026-12-23).** `listen.html`: one recorded fight, two ways to build the music. Published; *done when* Brian says whether it flows, repeats and builds. If it passes: energy picks the section, the song stays full during a combo, and energy also gives power.
- [x] **T3c. Strike round 4: the long song in the playable fight (Brian: "Build round 4", 2026-12-23).** Version F, live next to A to E: one long song, five drops, energy gives power. A finished combo always opens a drop not heard yet, even after a miss (changed from the proposal: the song's second stretches turned out to be near copies). *Done when* Brian scores it against D's 4.5. Scored 4.5.
- [x] **T3d. Strike round 5: the song plays straight through (Brian: "Build round 5", 2026-12-23).** Version G, live next to A to F. The song runs in its own order. Ordinary combos fill the energy; at full energy the song moves into its own build and the big combo lands the drop. Short of energy, the groove repeats whole phrases. *Done when* Brian scores it against D and F (4.5 each), above all on flow. Scored 4.6: "YES!!! This worked really well!!!!"
- [x] **T3e. Fast polish of version G, then close (Brian, 2026-12-23).** More energy while riding the build and on its drop; hit sounds tuned to the song. **Scored 4.7. The Strike test is closed: G is the version that works.**
- [x] **T3f. Polish of version G as version H (Brian, 2026-12-23).** `strike.html` opens on H; `POLISH-LOG.md`. SHARED: `scripts/check.mjs`.
  - [x] A the press, B sound balance, C the build and the drop (rounds 1 to 3).
  - [ ] Brian scores H (G is 4.7).
  - [x] D help for a first-time player (round 4).
  - [x] E phone and performance (round 5).
  - [x] F small visual finish (round 6).
  - [x] Last sweep for faults (round 7). Waiting for Brian's score.
- [ ] **T4. Tag team, second try (proposed 2026-12-23, after T3).** One song written as parts that share one drum kit, one bass and one set of chords, with a separate lead for each fighter, and only one lead playing at a time. The parts are written as actual notes, not generated audio, so every pairing can be checked exactly, note by note, for clashes, crowded pitch ranges and rhythm before it reaches Brian; an AI listener is a rough extra opinion at most (Brian, 2026-12-23).

## Rhythm fight, first playable (Brian, 2026-12-23)
Is a rhythm game where an RPG party fights as well as you play fun, and where should the notes sit? `rhythm.html`, `src/rhythm/`.
- [x] **Y1. Song and chart.** Bars 19 to 103 of songB2 uncut, five builds and drops; the notes are measured from the song (`tools/rhythm-song.py`, `tools/rhythm-chart.py`).
- [x] **Y2. Rules and balance.** `src/rhythm/sim.js`, `npm run rhythm-sim`, `BALANCE-rhythm.md`.
- [x] **Y3. Two layouts, one switch,** a stats switch, a timing check, a result card. SHARED files touched: `vite.config.js`, `package.json`, `scripts/check.mjs` (new `rhythm` group).
- [x] **Y4. Fresh review and one more pass.**
- [x] **Y5. Brian scores fun twice:** notes under the fight **4.8**, split screen 4.4; yes, he watched the payoff.
- [x] **Y6. Difficulty toggle** he asked for: Easy, Medium, Hard (Hard is the chart he scored).

## Rhythm fight, songs and jobs (Brian, 2026-12-23)
Does a second song land, and do heroes with different jobs change how you play? Same page, `rhythm.html`.
- [x] **J1. A second song,** measured and charted at three difficulties, with its own boss. From first try to playable chart: 11 minutes, six tries.
- [x] **J2. Four jobs and a party picker;** the fight without jobs stays as scored.
- [x] **J3. Balance:** all targets met on every fight and difficulty (`BALANCE-rhythm.md`).
- [x] **J4. Fresh review and a pass on its notes.**
- [x] **J5. Overnight polish (his permission):** a third song and boss, drawn bosses and backdrops, sound pass, phone view.
- [x] **J6. Brian scores:** 4.7 in general; new songs 4.5 (Nephra) and 4.7 (Yorune); jobs add about 0.1. No job changed how he played. Played on Medium. Closed for now.

## Zoo loop, first playable (Brian, 2026-12-23)
Does the hand now give a real decision, and is the loop of brew, fight, reward fun? Page `zoo.html`; design in KellyNToast1 `prototypes/2026-12-23-animal-genes-hand/DESIGN.md`. Scored for fun first.
- [x] **Z1. The whole loop with name tokens:** brew, birth, squad, fight, reward, eight fights, result.
- [x] **Z2. Automatic players** (`npm run zoo-sim`, `BALANCE-zoo.md`): the one that weighs everything is clearly ahead.
- [x] **Z3. Twenty-five new animals drawn,** commons to epics, and a drawn wave for the sea animals.
- [x] **Z4. Two fresh reviewers** (one played a run, one looked at every animal in motion) and one more pass on their notes.
- [x] **Z5. Brian scores:** fun 3.7, shelved for now (2026-12-23). The new animals were not given a look score.

## The planet reveal (Brian, 2026-12-23)
Can we make a planet reveal that looks great, with generated video of the world's wonders? And after one, does he want to see the next? Page `planets.html`; design in KellyNToast1 `prototypes/2026-12-23-planet-reveal/DESIGN.md`.
- [x] **P1. Video bake-off:** `planet-bakeoff.html`, one still, three models.
- [x] **P2. Twelve globes from trait lists,** $0 each.
- [x] **P3. Seven probe clips,** each still agreed as the same world before it was animated.
- [x] **P4. Star map, twelve reveals, naming, postcards, atlas, settling three.**
- [x] **P5. Fresh reviewer on every clip,** and one more pass on its notes.
- [x] **P6. Brian scored (4.8 overall, legendary and rare 5.0, common 4.4):** look (one decimal) for the legendary, rare and common reveals; whether he wanted the next one; whether clips and globes match; the ruins.

## The drop streak, Strike version I (Brian, 2026-12-24)
A choreographed move for 2, 3, 4 and 5 drops in a row, growing in power and ceremony. Page `strike.html` (version I; G and H unchanged).
- [x] **I1. Four moves on the song's own accents,** picture and sound, laptop and phone.
- [x] **I2. Balance** (`npm run sim`) and its own check (`--part=streak`).
- [x] **I3. Brian scored fun 4.8,** against G's 4.7: does the streak make you play for it, and does five feel worth it?

## Non-stop, Strike version J (Brian, 2026-12-24)
The game deals the combos to a chart of the song, which plays once with no loops or skips. Page `strike.html` (version J; G, H and I unchanged).
- [x] **J1. Chart, six combos, the coming rhythm on screen, power, a song that can run out.**
- [x] **J2. Balance** (`npm run sim`) and its own check (`--part=nonstop`).
- [x] **J3. Brian played it, no number:** "I think this has promise", and five changes that became version K. Asked: is losing the choice worth the variety and the pace, does it feel too much like a rhythm game, and is it still repetitive on a second fight?

## Finishers, Strike version K (Brian, 2026-12-24)
Brian's five changes to J: energy sets off the finishers, the drop has to be earned, two versions of the song, no health for the hero, and a combo you can see coming. Page `strike.html` (version K; G to J unchanged).
- [x] **K1. Four finishers set off by energy,** each once a fight, with a build of their own.
- [x] **K2. A quiet and a big version of the whole song,** switched by whether the drop was landed.
- [x] **K3. A lane that shows every press on its way,** and new combos played to you first. No enemy attacks, no hero health.
- [x] **K4. Balance** (`npm run sim`) and its own check (`--part=finishers`).
- [x] **K4b. The lane moved to just above the fighters** (Brian), old place at `?lane=low`.
- [x] **K5. Brian scored fun 4.7** and closed the direction for now (2026-12-24). The bar does not stay in this form. Close-out: KellyNToast1 `prototypes/2026-12-22-timed-press-music/CLOSEOUT.md`.

## Readable quick attacks, Strike version L (Brian, 2026-12-25)
Question: with the attack itself showing when to press, are quick combos readable the first time without a bar? Page `strike.html` (version L; A to K unchanged). SHARED: `scripts/check.mjs`.
- [x] **L1. Every blow winds up into its press:** hold, coil, lunge, blade trail, and a tone that peaks on the press.
- [x] **L2. The run can be read ahead:** three boxes at once, wider windows on quick presses, a still line of marks for each combo.
- [x] **L3. Checked:** new check part `readable`; a fresh viewer read the moment with the boxes hidden.
- [ ] **L4. Brian plays it.** Fun score against K's 4.7, and: could you read a combo the first time you met it?
- [x] **L5. Kelly played it (2026-12-25):** look 3.8, music 4.0, fun 3. Notes in KellyNToast1 `prototypes/2026-12-23-strike-polish/README.md`.

## The simple space 4X (Brian, 2026-12-24)
Is the simplest game around the planet reveal fun: you explore a star map, one rival does the same, and finding a planet plays the reveal? Page `space.html`; design in KellyNToast1 `prototypes/2026-12-23-space-4x/DESIGN.md`. Scored for fun.
- [x] **S1. Alone:** map, two ships, surveying, settling, building a ship, a target score, results.
- [x] **S2. With the rival,** which follows one kind of signal and says what it is after.
- [x] **S3. Automatic players** (`npm run space-sim`, `BALANCE-space.md`): weighing worlds clearly beats grabbing them.
- [x] **S4. Three new worlds, free part:** a second legendary and two rares have globes, traits and rules. They stay off the map until they have footage.
- [ ] **S5. Footage:** one clip for each of nine common worlds, two each for the new rares, three for the new legendary (16 clips). Not bought: Brian has not OK'd the money, and the 3.5 points at the game first.
- [x] **S6. Brian scored fun 3.5** (one score for the whole). The rival did seem to want things; by the end he no longer wanted the next planet.

## The orbit combat toy (Brian, 2026-12-24)
Can he follow a fight between two orbiting systems, and does where he puts a planet matter? Page `orbit.html`; kickoff in KellyNToast1 `prototypes/2026-12-23-orbit-combat-toy/`.
- [x] **O1. Rules and three matchups** where a good arrangement wins and the lazy one loses (`npm run orbit-sim`, `BALANCE-orbit.md`).
- [x] **O2. Four versions of the same fight,** one click apart, effects and sounds.
- [x] **O3. Fresh viewers on every version,** and one more pass on the weakest version's notes. Before the pass, out of 24: A 11, B 6, C 7, D 17. After: A 18, B 18, C 20, D 17.
- [x] **O4. Brian scored (Dec 23, 2026, Los Angeles):** how well he could follow it: A 3.4, B 3.7, C 4.3, D 4.5. Look 3.7. He picks C, "at faster planet orbit speed".
- [x] **O5. 2x and 4x speed buttons,** asked for by Brian. C's slow moments keep their full length at every speed.

## The timed-press party (Brian, 2026-12-24)
Is choosing an attack, then landing its timed presses, fun with a party and short fights, and no song setting the pace? Page `party.html`; handoff `HANDOFF-party.md`.
- [x] **T1. One party fight,** three against three, guard on a switch, timing setting.
- [x] **T2. A three-fight run** with three rewards to pick from and a boss.
- [x] **T3. A fresh reviewer** reads it from recordings, and one more pass on the notes.
- [x] **T4. Brian scores** the single fight 4.3 and the run 4.4 (2026-12-24). Next steps come from the design room.

## The wandering system (Brian, 2026-12-24)
Joined at the smallest size, are the two halves fun together: does a planet with a lasting job make him want the next one, does he care where he puts it, can he read an enemy system at a glance? Page `system.html`; kickoff in KellyNToast1 `prototypes/2026-12-23-system-4x/`.
- [x] **W1. The map, the moving system, two probes, capture into orbit, building.** Thirty worlds, two legendary.
- [x] **W2. The rival as a moving system, and fights on the map.** Deployed together with W1.
- [x] **W3. Reading a system at a glance,** fresh viewers before and after one more pass.
- [x] **W4. New footage:** seven clips, and one more each for Threshold and Vigil.
- [x] **W5. A fresh player plays a whole game.**
- [x] **W6. Brian scored** it: fun 3.7, look 3.9, reveals with clips 4.6. After his notes every reveal names the rarity, and rare and legendary worlds always play their clips.

## Timed-press roguelike, act one (Brian, 2026-12-24)
Is a run fun, does a second run feel different, does the fight stay dangerous for a good player? Page `act.html`; kickoff in KellyNToast1 `prototypes/2026-12-24-timed-press-roguelike/`.
- [x] **R1. The attack tells you when to press; who to hit is its own step.** Live first.
- [x] **R2. The changed fight:** Focus, guard strings, counters, wind-ups to race, more enemies acting sooner.
- [x] **R3. The run:** branching map, shop, campfire training, events, chests, Relics, 21 attacks, a second hero, elite and boss.
- [x] **R4. Measurements, fresh reviewer, one more pass.**
- [x] **R5. Brian scored** it: fun 4.4. "New attacks with cool effects" excited him most. He asked for the bigger version.

## Timed-press roguelike, three acts (Brian, 2026-12-24)
"Lets add the per character mechanics, add 3 new characters, add a 2nd and 3rd act, and lots more item and event content." Page `roguelike.html`; handoff `HANDOFF-roguelike.md`. `act.html` stays as scored.
- [x] **R6. His changes:** the combo always finishes, scarcer Focus, slots of any kind, coming presses shown early, risky Relics rare.
- [x] **R7. Six heroes,** each with a way of their own; hold and release for the archer.
- [x] **R8. Three acts,** a third hero, 25 kinds of enemy, two bosses to meet in acts one and two, two elites in each act.
- [x] **R9. Content:** 78 attacks that each gain a second effect, 81 Relics, 15 supplies, 44 events with pictures, gifts that last three fights.
- [x] **R10. Brian scored** it: fun 4.6 through act one, 3.8 after, "as progression stopped being interesting". Finished for now.
- [ ] **R11. The slowdown** (`roguelike-slow.html`; the scored page stays): built and live. About 8 new attacks a run instead of 15, never one that replaces another, four ranks instead of eight, Focus on 25% of turns instead of 42%, Fenn draws with the press that picks the target. Open: Brian says whether progression holds through act two.
- [ ] **R12. Co-op for two players, one hero each** (`coop.html`, `HANDOFF-coop.md`): built and checked, playable with a computer partner. Online play is on. Kelly, Dec 25, 2026: looks 3.7, fun 4.3. First round of notes built. Open: Brian's score, and new backdrops at the shrine's quality (needs a budget).

## The 3D grid fight (Brian, 2026-12-24)
Study base for Royal Squad: one hunt on a timeline of 0 to 100, three fighters, two kinds of enemy. Kickoff: KellyNToast1 `prototypes/2026-12-24-grid-3d-study/KICKOFF.md`.
- [x] Rules without pictures, three scripted players over shuffled openings (`BALANCE-grid.md`). SHARED: `package.json`.
- [x] Figures (three suits, two enemies), the Low Court, two cameras.
- [x] The page: timeline, previews, half-way line, interruption, delayed strike. SHARED: `vite.config.js`, `scripts/check.mjs`.
- [x] Check with real clicks, screenshots opened; a fresh player's game and a pass on it.
- [ ] Brian's scores: fun, how close it feels, figures, place. Then the KellyNToast1 records.
## The open galaxy (Brian, 2026-12-24)
At three times the size, in real time, does he still want the next planet at the end, does he have a build of his own, and is placing a planet a real choice? Page `galaxy.html`; kickoff in KellyNToast1 `prototypes/2026-12-24-open-galaxy-4x/`.
- [x] **O1. Rules, kinds, buildings, rivals that follow a build,** measured before any picture.
- [x] **O2. The map, the clock, travel, the board, building.**
- [x] **O3. Two rivals, raiders, fights on the map, the Heart.**
- [x] **O4. Teaching:** every number before you let go, lines between planets that help each other, first-time tips.
- [x] **O5. Hybrid worlds and the legendary hunt,** from footage we had.
- [x] **O6. Brian scores it:** fun 4.4, look 4.3 (2026-12-25).

## The open galaxy, second version (Brian, 2026-12-25)
Does he now know what his planets put out, what each element does, and why a ring is better? Does the clock stop when he wants it to? Page `galaxy-2.html`; the first version stays at `galaxy.html`.
- [x] **G1. Four resources, a capital, one earning and one fighting trait per planet,** people, technologies, fewer and dearer buildings. Measured before the page.
- [x] **G2. A clock that waits:** starts paused, stops on arrival and on anything that needs him, never starts by itself.
- [x] **G3. Fights stop the years** and are watched close up. Every fight costs no time, so stalling builds are no longer punished.
- [x] **G4. Probe and system told apart,** and a second press before the system moves.
- [x] **G5. Reasons in words** for every number: planet cards, choosing a ring, dragging. SHARED: `vite.config.js`, `package.json`, `scripts/check.mjs`.
- [x] **G6. Brian scores it:** fun 4.8, look 4.6 (2026-12-25).

## The open galaxy, third version (Brian, 2026-12-25)
Two hours of polish on his notes, up to $30 of clips, four rivals and twice the map. Page `galaxy-3.html`; the second version stays at `galaxy-2.html`. The questions: is there something to find in every part of the game, does a fight for the lead matter, and are years 60 to 90 worth playing?
- [x] **H1. Twice the map:** 211 places, four rivals, 81 worlds of which a game holds 71, dust that clears in years 30, 46 and 62, comets.
- [x] **H2. The lead:** tougher rivals in three strengths, and Prestige that can be taken in a fight. The Final Trial is not built (his call).
- [x] **H3. Words:** numbers and keywords with explanations in place of sentences, probes 1 and 2 with years beside every target, walls beside strike.
- [x] **H4. Reveals:** the rarest trait last, with its emblem, its rarity, its numbers and how they compare; 66 new clips.
- [x] **H5. Fights** as a light show, a chase that keeps up, a truce only between the two who fought.
- [x] **H6. Check and simulator** of its own. SHARED: `vite.config.js`, `package.json`, `scripts/check.mjs`.
- [x] **H7. Scored by Kelly:** fun 4.7, look 4.7 (2026-12-25, relayed by Brian). Brian watched and has not scored it.

## The open galaxy, fourth version (Brian and Kelly, 2026-12-25)
All of Kelly's notes on the third version and Brian's from watching, plus more worlds, a start that moves, and up to $20 of clips. Page `galaxy-4.html`; the third version stays at `galaxy-3.html`. The question: does a second and third game still hold something new?
- [x] **I1. Steering:** probes that explore by themselves, wait with a glow, are taken by click or keys 1 and 2, queue stops with Shift and head for the dark; the system has the same button and leaves at once.
- [x] **I2. Fights that always start:** raiders can always be attacked, roaming ones too; chases keep up; nobody gets stuck after a fight.
- [x] **I3. New choices:** three kinds of probe, six callings for the capital, bonuses for six of a kind, fighting traits that speed up during a fight.
- [x] **I4. Fewer repeats:** 111 worlds instead of 81, no world twice in a game, worlds of the last games come last, a map that turns and other neighbours each time.
- [x] **I5. Reading it:** rarity on every plate, a log, messages that take you there, home ring in the reveal, reveals that wait and can be watched again, a new end screen.
- [x] **I6. Check and simulator** of its own, with a part for every way of steering. SHARED: `vite.config.js`, `package.json`, `scripts/check.mjs`.
- [x] **I7. Brian's first playtest notes (2026-12-25):** Pathfinders always explore alone and are three; being told when a world can be paid for; what you will have on arrival; reveals that keep the rarity open until the last landing, with music per element; a clip for every world; Break Away and the discount for whoever trails removed; Corvane is legendary; no large signs over the art.
- [x] **I9. Clips on their own site:** in the public repository `planet-clips` with its own GitHub Pages site (Cloudflare's builds failed without a reason). This site went from 954 to 644 MB (Brian, 2026-12-25).
- [x] **I10. The reveal ends on a card, own planets say all they do, straight through raiders it beats, a rival's yearly output, five years to open the gate of the Heart, short reveals for common worlds, hidden guards on unknown legendary worlds** (Brian, 2026-12-25).
- [ ] **I8. Brian and Kelly score it:** fun and look, one decimal each.
- [x] **I11. A second map size, Large** (2026-12-26): from the worlds that exist, found in simulated games; Standard unchanged. SHARED: `scripts/galaxy4-check.mjs` parts `sizes` and `large`.
- [x] **I12. Brian plays one game on Large** (2026-12-26): fun **4.8**, common worlds at the end: "0, I had 5 legendaries and demolished the enemies on Fierce". Whether travelling felt long: not answered.

## The grid fight's new look, Lightfast (Brian, 2026-12-25)
Can a 3D game like this look good, with the same fight? Page `lightfast.html`; Tidewatch stays at `grid.html`.
- [x] **L1. A new theme:** stained-glass saints against black iron, on a rose window at night.
- [x] **L2. Figures, place, effects, interface and sound,** all new; rules untouched. SHARED: `vite.config.js`, `scripts/check.mjs`.
- [x] **L3. Rounds of polish** after fresh critics' looks; check on laptop and phone, live check.
- [x] **L4. Kelly scores it:** look 4.5, feels like Othercide 4.5 (2026-12-25), and her notes done.
- [ ] **L5. Brian scores it:** fun, figures, place, effects, one decimal each.

## Polish while Brian is out (2026-12-25, all eight approved: "Ok those are approved, quick note on 3: do a pass on buildings, including a redesign or replacement for Relays, which are currently by far the best late game building due to their muktiplicative nature")
Order *(my call)*: 3 first, since the rivals must learn the buildings as they will be.
- [x] P3 Balance of the builds, a pass on buildings, the Relay redesigned or replaced
- [x] P1 (tried, no gain, bonuses stay: `DECISIONS.md`) Smarter rivals at the same difficulty, bonuses cut only as far as better play makes up for it
- [x] P2 Watch every reveal (111 worlds)
- [x] P4 A whole game at phone size
- [x] P5 Explain Strength and Health like the resources
- [x] P6 An ending that shows how the game was decided
- [x] P7 (clips done: 20 s to 11 s on a slow line, fetched ahead) Speed: loading, late map
- [x] P8 Three written designs for capital specialization (`DESIGN-capital-callings.md`, nothing built)
- [x] P9 After all of it: an exhaustive design document of the game, every detail except the list of single planets' traits, as the reference for a new master design chat (Brian, 2026-12-25)
- [x] P10 A separate document with every single planet and its traits, generated from the data (Brian, 2026-12-25)
- P7 also: clips load too slowly on a phone (Brian, 2026-12-25: "Only issue is the reveal clips are taking a long time to load ... We should be cognizant of phone loading for clips though")

## Generated swordswoman (Brian, 2026-12-26)
- [x] W1 One generated character, a slash from words and one from a video clip, two cuts, taking a hit, both cameras, clip beside her: `swordswoman.html`, `HANDOFF-swordswoman.md`
- [x] W2 Brian's scores (2026-12-26), slash A told to be from the clip and B from words, KellyNToast1 updated

## The movie studio, one movie (`movie.html`, Brian 2026-12-26)
- [x] M1 Style, a test shot per combination, then 24 clips, three stars, four pieces of music
- [x] M2 The steps of play, from the studio to the box office
- [x] M3 Its check, ten random movies, sheet of six random movies
- [x] M4 Fresh reviewer's movie, and the fixes it led to (the captain fits any star, cards on the player's own footage, premise kept whole, budgets that add up, hit or flop)
- [x] M5 Brian scored it: fun 3.2, look 3.4, "it felt like my movie" 4.3
- [x] M6 The game cuts the trailer. Brian, 2026-12-26: fun 3.6, look 3.9, "it felt like my movie" 4.4. Shelved for now

## Super Anime Spies, first splash art (`spies.html`, Brian 2026-12-26)
- [x] S1 Three takes in words, four picture models compared, a sheet of twelve
- [x] S2 Four finalists fixed and checked at full size, two reviewers who had not seen the work, `hero/spies/STYLE-NOTE.md`
- [x] S3 Brian, 2026-12-26: Kohaku 4.7, Tsumugi 4.4, Rin 3.6 (best picture of each). None is the character he had in mind
- [x] S4 Round two, lethal first: Sayo and Mikage by the paid model, Nagi, Kaya and Fuyu free by ComfyUI, on the same page
- [x] S5 Brian, 2026-12-26: Sayo 4.7 (corridor) and 4.5 (lunge), Mikage 4.7 and 4.7, Nagi 3.8 and 3.6, Kaya 4.3, Fuyu 4.0. Sayo and Mikage usable "right out of the box"
- [x] S6 Every distinct picture stored at full quality by character, `art-library/spies/`. No more spies for now

## The Registry, one night as four games (`registry-night.html`, Brian 2026-12-28)
Kickoff in KellyNToast1 `prototypes/2026-12-28-registry-minigames/`; content `prototypes/2026-12-28-registry-one-night/SHEET.md`.
- [x] R1 All four games plain, playable from the first screen to the last
- [x] R2 Reyes, Hollis, the terminal and the yard drawn; seven sounds
- [x] R3 Quick check: each game can be won and lost, no gift makes one automatic; the page's own check plays whole nights by real clicks
- [x] R4 A fresh player who had not seen the work, and the fixes it led to
- [x] R5 Brian played it (fun 3.8, 2026-12-29): fun, each game, the five questions of the kickoff

## Spy game, one week and one mission (`spy.html`, Brian 2026-12-26)
- [x] W1 The rules of the week and four minigames, 200 scripted weeks of each way of spending
- [x] W2 The whole loop by real clicks, briefing to last cable, laptop and phone
- [x] W3 People and places drawn, sounds and three pieces of music
- [x] W4 A fresh player who had not seen the work, and the fixes it led to
- [x] W5 Brian, 2026-12-27: fun 3.7, look 4.4; getting in 2.8, conversation 3.9, window 3.7, getting out 3.5. Direction set aside; next a loop closer to Sigma Theory

## Open galaxy 4, dearer rare and legendary worlds (Brian, 2026-12-27)
- [x] D1 Rare 84, legendary 182, on both sizes; rules number 2; measured on 200 maps before and after
- [x] D2 Brian played one game: fun 4.8, "Legendary pricing felt reasonable"
- [x] D3 His bug: no clue about a legendary world that a dust cloud still hides (Large only); rules number 3

## Open galaxy 4, a world's card at a glance (Brian, 2026-12-28)
Kickoff in KellyNToast1 `prototypes/2026-12-28-open-galaxy-world-cards/`. SHARED within the game: `main.js`, `words.js`, `reveal.js`, `style.css` of `src/galaxy4/`.
- [x] **W1. The card** shows name, every trait and the one thing to do without scrolling, on a phone and in a small window; the same card on the map, with you and with a rival.
- [x] **W2. One order for traits** everywhere: Unique, earns, fights. Brian saw both ways and put the Unique first.
- [x] **W3. The check** opens every world's card (`--part=cards`).
- [ ] Look score for the new card.

## Open galaxy 4, what each resource and each planet is worth (Brian, 2026-12-28)
Kickoff in KellyNToast1 `prototypes/2026-12-28-open-galaxy-resource-worth/`. SHARED: `scripts/galaxy4-sim.mjs`, `scripts/galaxy4-check.mjs`. Nothing in `src/`.
- [x] **W1. Resources:** worlds held and points a year against winning, in every balance run, both sizes.
- [x] **W2. Planets:** how often each wins, allowing for who took it, piled up from run to run.
- [x] **W3. The same from played games' logs.**
- [x] **W4. One wide reading against Fierce,** and the set of four Food worlds switched off in a scratch copy.

## Open galaxy 4, two systems in range always fight (Brian, 2026-12-28)
Kickoff in KellyNToast1 `prototypes/2026-12-28-open-galaxy-meeting-fights/`. SHARED within the game: `data.js`, `game.js`, `main.js`, `reveal.js`, `style.css`, `brain.js`, `wits.js` of `src/galaxy4/`.
- [x] **M1. The rule:** any two systems in range fight, chased or not; not in the truce, not against a dark system, one fight at a time. Rules number 5, both sizes.
- [x] **M2. A chase holds,** says why when it ends without the fight, and is faster only within two places of the one chased.
- [x] **M3. Told beforehand:** the card of a place, orders on the map, a system coming near; going round rivals you would lose to.
- [x] **M4. Small changes:** story lines out of reveals, the text under a set bonus gone, comets times three.
- [x] **M5. The rivals** keep clear of those they would lose to and use the truce to get away.
- [x] **M6. Measured** in three states on the same 164 maps for each setting. Fights fell (10.7 a game among equals on Large, under the line of 12).
- [ ] Brian plays one game: fun score, and did any fight take him by surprise?

## Open galaxy 4, sets that hold and Strength by trial fights (Brian, 2026-12-28)
Kickoff in KellyNToast1 `prototypes/2026-12-28-open-galaxy-true-strength/`. SHARED within the game: `core.js`, `game.js`, `main.js`, `view.js`, `brain.js`, `wits.js`, `log.js` of `src/galaxy4/`.
- [x] S1 Set bonuses hold through a fight; the forecast plays the very fight; rules number 6
- [x] S2 Strength measured by trial fights: the higher one wins 91 in 100, with a check that fails under 90
- [x] S3 Whole games in three states, trial fights set by set, the winner's Health in every balance run
- [ ] S4 Brian plays one game with it: fun score

## Open galaxy 4, thirty more worlds (Brian, 2026-12-28)
- [x] T1 Twelve rare, six legendary, twelve common worlds, 54 clips from the two models fal marks for commercial use ($17.91 of $25)
- [x] T2 Measured before and after, 200 games for each setting on both sizes; fights no sharper; rules number 4
- [ ] T3 Brian goes through all thirty: which to change or drop; look score for the new reveals as a set (Brian and Kelly)

## Open galaxy 4, technologies, callings and the night on GitHub's machines (Brian, 2026-12-28)
Kickoff 34 in KellyNToast1 `prototypes/2026-12-28-open-galaxy-nightly-stats/`. No page and no rule changes, no score.
- [x] Section three, how often each technology wins, in every balance run and from logs; the check asks for it.
- [x] Section four, the callings, and the fair test (`--callings=200`).
- [x] The night on GitHub's machines, started by a push to `nightly-request`; one full night on main.
- [ ] Switch the scheduled task over to it (the design room).

## Suno against our music generators (Brian, 2026-12-28)
Record in KellyNToast1 `prototypes/2026-12-28-suno-music/`. SHARED: `scripts/check.mjs`.
- [x] Three prompts for Suno; Brian ran each twice and downloaded twelve songs unheard
- [x] Blind page `suno-listen.html`: seven battle and seven menu loops, same loudness, shuffled, key hidden
- [x] Four Suno songs for the rhythm fight measured; the steady one charted as fight four
- [x] Brian's scores: every blind track, then fun for the rhythm fight on the new song (best battle 4.7 and best menu 4.4, both Suno; fun 4.7)

## The Registry, the night as a card game (`registry-cards.html`, Brian 2026-12-28)
Kickoff 28, record in KellyNToast1 `prototypes/2026-12-28-registry-cards/`. SHARED: `scripts/check.mjs`, `vite.config.js`.
- [x] Rules, 252 written results, a fresh reviewer read every line
- [x] Opponent that mixes its choice; quick check in `BALANCE-registry.md`
- [x] Page, pictures of Hollis and Reyes ($0.54), check by real clicks on laptop and phone
- [x] A fresh player's night: reading or guessing
- [x] Brian played: fun 3.6 (2026-12-28), not enough depth

## The Registry, the night as squad combat (`registry-squad.html`, Brian 2026-12-28)
Kickoff 30, record in KellyNToast1 `prototypes/2026-12-28-registry-team/`. SHARED: `scripts/check.mjs`, `vite.config.js`.
- [x] The castle's 3D fight copied into its own page; Royal Squad untouched
- [x] Sneaking, sight on the ground, ambush, the alarm that stays up
- [x] Escort and way out: playable from the terminal to the door, live
- [x] Four own and twelve lent gifts as abilities
- [x] Hollis: shows her next move, five gifts, Last Breath, one of hers to keep
- [x] Eight figures, the place in three parts, sound and two pieces of music
- [x] Quick check in `BALANCE-registry-squad.md`; check by real clicks until Reyes joins
- [x] A fresh player's night, twice, and what they found put right (nobody has played since the last changes)
- [x] Brian plays: fun 3.9, look of the fight 3.4, figures 2.4 (2026-12-29). He closed the exploration; nothing further is planned here

## Open galaxy 4, late in the game a rival crosses the map (Brian, 2026-12-29)
Kickoff 36 in KellyNToast1 `prototypes/2026-12-28-open-galaxy-late-chase/`. Rules number 7.
- [x] The rule, his own game as the test, 40 maps a size before and after
- [ ] Brian plays one game with it: fun score

## Open galaxy 4, what you were flying for is gone (Brian, 2026-12-29)
Kickoff 35 in KellyNToast1 `prototypes/2026-12-28-open-galaxy-prize-gone/`. The page only, no rule changes.
- [x] The stop, its switch, the check of 22 cases
- [ ] Brian plays one game with it: fun score

## Open galaxy 4, what came of watching Kelly play: rules and numbers (Brian, 2026-12-29)
Kickoff 38 in KellyNToast1 `prototypes/2026-12-29-open-galaxy-kelly-rules-notes/`. Rules number 8.
- [x] Technology cards, the straight chase, the Great Relay, rain for Varuna and Tourmaline, six Light as a build-around
- [ ] Brian says what a card should say of a technology like Flashover (proposal in `DECISIONS.md`)
- [ ] Brian plays one game with it: fun score

## Open galaxy 4, the page after watching Kelly play (Brian, 2026-12-29)
Kickoff 37 in KellyNToast1 `prototypes/2026-12-29-open-galaxy-kelly-page-notes/`. No rule changed.
- [x] The eleven notes, each with a check that plays it
- [ ] Brian or Kelly plays one game with it: look score for the page

## Kaya made Kelly's way (Brian, 2026-12-29)
Kickoff in KellyNToast1 `prototypes/2026-12-29-kelly-way-spy/`. One figure, nothing paid.
- [x] The tool in a cloud session, Kaya at full detail, her game copy, the page, the checks
- [x] Brian scored each figure: rogue 3.8, this Kaya 3.6, old Kaya 2.8
- [x] The remade paid Kaya added as D
- [ ] Brian scores D

## Open galaxy 4, the frame rate late in the game, and the worlds found in this game (Brian, 2026-12-29)
Kickoff 39 in KellyNToast1 `prototypes/2026-12-29-open-galaxy-compendium-frame-rate/`. The page only, no rule changes.
- [x] What a late picture costs, measured and mended, with a check that keeps it
- [x] The list of this game's worlds, and the planet library beside the game
- [ ] Brian or Kelly plays one game with it: look score for the list, and whether it is smooth after the Heart (`?debug` shows the frame rate)

## The Registry, an operation in Seattle (`registry-operation.html`, Brian 2026-12-29)
Kickoff and sheet in KellyNToast1 `prototypes/2026-12-29-registry-operation/`. The scored `registry-squad.html` stays as it is.
- [x] Figures made again at full detail, heads of the right size
- [x] Ten days in the city, three leads, the meeting, four nights, what carries over
- [x] Moving together with one click, short enemy turns, sneaking that pays
- [x] Carrying the fallen, three more kinds of opponent, close shots
- [ ] Brian plays two operations: fun, look of the fight, look of the figures

## Fight look test, 2D stage (`fight-look.html`, 2026-12-30)
- [x] Today and Staged, the same fight to the same result, laptop and phone
- [x] Brian scores the look of each: Today about 4.3, Staged about 4.5; not built in, next is 3D with circling planets

## Fight look test, 3D stage (`fight-look-3d.html`, 2026-12-30)
- [x] The same fight on a 3D stage to the same result, planets circling, laptop and phone, three steps of quality
- [x] Round two: calm camera, legendary planets large on any ring, full looks for six Fire and six Ice, a second fight, from the map into the fight and back without a wait
- [x] Brian scores the look on his laptop: 4.5, 165 frames a second (2026-12-30)
- [x] Brian opens it on his phone: 60 frames a second, looks slightly worse than on the laptop, acceptable; the other angle threw him off a little (2026-12-30)
- [x] In the open galaxy as a switch, off by default ("Build it into the game", 2026-12-30): any fight, raiders, speeds, pause, skip
- [x] Every fight on the stage, for every player, no switch (Brian, 2027-01-01; kickoff 80)
- [ ] Brian plays late fights on his phone with `?debug` and pastes the report
- [ ] Brian plays a whole game with it: nausea fight after fight, whether it clashes with the map, laptop and phone
- [x] Orpheon, Ondine, Phaedra, Mirador and Argent show what they do in 3D fights; `fight-legends.html` plays each by itself (Brian: "let's build those first 5", 2026-12-30)
- [x] Everything else the stage did not show (Brian: "Can build all 10", 2027-01-02): six Water, Light and Shadow, the other legendary planets, raiders, buildings, moons, ten technologies
- [ ] Brian scores the effects on `fight-legends.html` (six groups, 38 fights), the first five included

## Card look test (`card-look.html`, 2026-12-30)
- [x] Today's card and three layouts on six real moments, laptop and phone, with the table of measures
- [x] Brian says which one is built into the game: Two sides (2026-12-31)
- [x] Two sides in `galaxy-4.html`: worlds on the map, your planets, a rival's planets
- [ ] Brian and Kelly score the look of the new card in the game
- [ ] Brian and Kelly read the 23 short Unique lines

## Open galaxy 4, strong raiders before a hidden legendary world (Brian's kickoff 44, 2026-12-30)
- [x] Five at the edge of the map from year 50, behind one switch; rivals, stop, log and card know them (rules number 12)
- [x] Whole games before and after on both maps, on the prices before and after kickoff 43
- [x] A check that loses to them, comes back, wins, sees the reveal and takes the world, on laptop and phone
- [ ] Brian plays a game with them: fun score, and whether the world should be free or kept for the victor
- [ ] Measured on the new fights (kickoff 47 does it)

## Lettering test of the open galaxy (`type-look.html`, 2026-12-31)
- [x] Six sets of typefaces and four treatments of the lettering over the films, on the game's own screens, laptop and phone
- [x] Brian chooses the typefaces: Nature film, Newsreader with Source Sans 3 (2026-12-30)
- [x] Over the films: Clean edge, with Lit by the world for legendary worlds (Brian, 2026-12-30)
- [x] The chosen lettering is in the game
- [ ] Brian looks at it in the game, on his phone too

## Reveal look test of the open galaxy (`reveal-look.html`, 2026-12-31)
- [x] Today's reveal and three new sequences on the same seven worlds and ten commons in a row, laptop and phone, with sound and a table of measures
- [x] The check fails if a sequence gives the rarity away before the end of the first film
- [x] Brian ranks the three: The descent, The element, The rule (2026-12-31, no number)
- [x] A slow descent: fewer effects, every film alone before its words, more time for each trait
- [x] Brian on the slow descent: "more in the direction I'm looking for", a little too slow, and no oomph at the rare and legendary moment (2026-12-31)
- [x] The grand descent: the middle pace, music that climbs, light at the landing
- [x] Brian on the grand descent: the common art a little too long, the way to the rare one a little too fast, the sound effects at the names too much (2026-12-31)
- [x] Three quieter ways on one timetable: drum roll, swell, hush
- [x] Brian on drum roll, swell and hush: "all worse than today's version" (2026-12-31)
- [x] Today's reveal, music and sounds, with the descent's journey between the places
- [x] Brian: "Put it in the game" (2027-01-01); in `galaxy-4.html`, rare and legendary worlds
- [ ] Brian and Kelly score the look of a reveal with the journey, in the game, sound on
- [ ] Pictures a second on a real phone (`?debug`), above all the one that is picked
- [ ] The chosen sequence goes into the game (`HANDOFF-reveal-look.md`)

## Open galaxy 4, the elements retuned (Brian, 2026-12-31, after kickoff 47)
- [x] Four Fire 75%, Ice says "shatters" on one planet, Brittle Cold every third strike, Shadow two and four up, Light four and six down (rules number 18)
- [x] Cordelia, a legendary world with the rule "a planet you mend is also charged": rule, globe, traits, words, measured
- [x] Cordelia's three films ($1.33, Brian: up to $2), in the game (rules number 20)
- [ ] Brian gives Cordelia a look score
- [ ] Brian plays with Water and says what is off

## Open galaxy 4, the elements reworked (Brian's kickoff 47, 2026-12-31)
- [x] Fire's Burn passes on, Shadow's strikes bounce on, every fourth Ice strike shatters and freezes, Water quickens what it mends; Light untouched; each of the four and the freeze behind a switch of its own (rules number 14)
- [x] Sets, technologies, legendary rules, words, Strength, rivals, documents; each new thing to be seen on the map and on the 3D stage
- [x] Whole games before and after on both maps, with kickoffs 43 and 44 in the game; 42 was not
- [ ] Brian plays a game with it and gives a fun score
- [ ] Brian decides: four Fire passes on more instead of burning harder; the freeze; a legendary rule for Light and Water

## Open galaxy 4, rivals go after legendary worlds (Brian's kickoff 59, 2026-12-31)
- [x] Why they left them lying: a table of reasons, automatic games and Brian's own
- [x] Tough and Fierce think differently, each change measured alone; today's rivals behind `?rivals=before`
- [x] Before and after in 160 whole games on both maps
- [x] Counting a legendary world double taken out (Brian, 2027-01-01); the player ahead on Calm and Tough, even on Fierce
- [ ] Brian plays a game on Fierce and says whether he is contested enough
- [ ] Brian decides: is Fierce too hard now, and should its bonuses come down

## End screen look test of the open galaxy (2026-12-31)
Page `end-look.html`. Question: which look makes the end of the game read like a game, with the same content, as a page?
- [x] Today's screen and three new ones on five endings, laptop and phone; every number compared with today's screen by the check
- [x] Measures on the page and in the report
- [ ] Look score of each version, laptop and phone: Brian
- [ ] Look score of each version, laptop and phone: Kelly
- [ ] Brian picks what goes into the game

## Open galaxy 4, "Planets beside it earn more" says of what (Brian's kickoff 61, 2026-12-31)
- [x] The short and the long line, for all six worlds that carry it, and everywhere they are shown. No rule changes.
- [x] On a planet of his: what the planets beside it really gain, in numbers, on both cards.
- [x] The check fails for a line of this kind without its "of what", and for a number that the planet does not gain.
- [x] "Strike 20% harder" in numbers on a planet of his too (Brian, 2027-01-01).

## Open galaxy 4, zooming out freezes the game (Brian's kickoff 65, 2026-12-31)

- [x] The freeze made to happen, its cause found and put right.
- [x] The game goes on when a picture of the map fails or is slow (`src/galaxy4/guard.js`, `main.js`).
- [x] A check that zooms all the way out and in on laptop and phone (`--part=zoom`).

## Open galaxy 4, Burn in the report after a fight (Brian's kickoff 70, 2026-12-31)

- [x] Burn counted and shared by what each planet laid, inside its Damage, told apart on the bar.
- [x] The last tick of Burn and blows thrown back by Mirador go to the right planet.
- [x] A check that holds the planets' Damage against what the enemy lost (`--part=report`).
- [x] The lines for four and six Prestige end after "more Prestige" (Brian's added note).

## Swordswoman moved by a video fitted onto her (Brian's kickoff 86, 2027-01-02)
- [x] Page `swordswoman-video-fit.html`: resting stance, robot that reacts, two cameras, quarter speed, clip above and her below, cloth and hair on and off, links to the three earlier pages.
- [x] Four-hit combo with all four changes: own first frame, half-speed clip, pose read per frame and put right by hand, cloth and hair last. Can be left after each of the first three hits.
- [x] Overhead slash.
- [x] Two quick cuts; can be left after the first.
- [x] Brian's look score for the combo: 4.4.
- [x] Brian's look scores: 4.5 for all three moves.
- [x] The moment of the hit in three new versions beside today's, for all three moves (Brian, 2027-01-02: "Yes, build the three versions side by side"): A she never slows, B the blade drags, C A with a robot hit harder.
- [x] Brian picks A for all three moves: 4.8 combo, 4.8 slash, 4.6 cuts. Its early stops are baked.
- [x] The page opens on A and stops early in A (kickoff 87, which works on the same page).
- [x] The underhand swing of the two quick cuts driven from legs and hips, beside the one he scored 4.6.
- [x] Her, her skeleton and all moves as one file for Blender (`art-library/swordswoman/`).
- [x] The sword no longer goes through her own legs on the way to the combo's second hit; all three moves tested against her real body and cloak.
- [x] Stopped early, she no longer takes the sword through her own shoulder or chest on the way back to rest; the Knight's combo is clear of his leg and his shoulder plate.
- [x] Found here, put right in kickoff 88: the Knight's overhead slash through his own helmet, `c-sweep` through her left arm and chest, `c-low` through head and cloak.
- [x] Brian's final scores: 4.8 combo (main character quality), 4.7 slash, 4.6 cuts with the new swing (class and enemy quality).

## Moves for a whole cast, from the fitted swordswoman (Brian's kickoff 87, 2027-01-02)
- [x] The hit: a fifth version, D, beside the others. Brian picked A; the first page now opens on A and can be stopped early in it.
- [x] Overhead slash, four-hit combo and two quick cuts on the castle's Knight, no new video.
- [x] Three attacks from one clip: long thrust, level sweep, low diagonal cut.
- [x] She is hit, in code: light, heavy with a step back, thrown on her back.
- [x] The robot's reactions in code, old and new on a switch.
- [x] Brian's four look scores (2027-01-02): her moves on the Knight 4.7, three moves from one clip 4.6, her being hit and falling 4.4, the robot's new reactions 4.7.
- [x] The fall, 3.9 "because arm is disfigured on the ground": both arms repaired.
- [x] The fall with the arms repaired: 4.3 (Brian). Its last complaint, arms moving after she has fallen, repaired too: 4.5 ("Fall goes to 4.5, satisfied").
- [ ] Left out: resting stance, walk and run from code or a library (step 5 of the kickoff, only if time was left).

## The swordswoman in a playable fight (Brian's kickoff 88, 2027-01-02)
- [x] Free repairs: the sweep led by the hips, no blade through her own body in the sweep, the diagonal, the heavy hit and the fall; the Knight with the reworked underhand swing and his overhead slash clear of his own helmet.
- [x] `swordswoman-fight.html`: she stands, walks, runs, six attacks, is hit three ways, gets up; the robot walks up, strikes, reacts, gets up; two cameras, quarter speed, keys and touch.
- [x] Distance correction; attacks tried from too near, too far, walking, mid-swing, from the side, struck in mid-attack.
- [x] Filmed, three rounds of fresh viewers, their worst faults repaired.
- [ ] Brian's two look scores: high camera, close camera.
- [ ] Left out: the Knight as a second enemy.
