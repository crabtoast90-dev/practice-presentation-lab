# Results

Scores come from the SCORE panel (look 1-5, "would I pay for this as a skin?"), copied into LOG.md and summarised here. Effort per format: Brian's minutes, agent sessions, dollars.

## Verdict (2026-10-19)
**A (shader card) is the default; B (shader puppet) is a viable plus on top of A where it fits the game.** C (Kling reveal) is viable but not ideal (inconsistent, several tries per keeper); D (VRoid toon 3D) is parked for generic NPCs and crowds; M (Meshy image-to-3D) is out.

## Beyond the lab (reasoning, not tested; see IDEAS.md)
- Conclusions are for the anime (Hassaku) style. For realistic art, expect A still safe, video stronger, puppets weaker, Unreal MetaHuman 3D viable.
- Bought 3D packs (Unity or Unreal) look generic when made to match finished art (Homecoming); they work when characters are designed from the pack and the 2D art is made from the 3D.

## 2D acting test (knight, 2026-12-21)
Question: can an illustrated hero perform one move at a quality Brian accepts, with the agent doing all the generating? Move: a side palm strike. Tab **F Acting** (knight): "Video take" and "Pose swaps". Bar: look 4.0 per button. Kill rules: Part A fails at more than 3 attempts per keeper, more than $2 per keeper, or a best take with visible identity drift or a seam; Part B fails at more than 3 attempts per pose.

part | attempts | keepers | attempts per keeper | dollars | dollars per keeper | agent min | Brian min | kill rules
--- | --- | --- | --- | --- | --- | --- | --- | ---
A video (Kling 4.5) | 6 drafts at 480p + 1 conversion to 1080p | 1 (draft 6) | 6 | $1.98 ($1.19 drafts + $0.80 to 1080p) | $1.98 | ~22 (drafts, screening, cutting out 97 frames) | 0 so far (watching finals only) | **FAIL** on attempts per keeper (6 > 3). Passes on dollars ($1.98 < $2, barely), identity (no visible drift) and seam (1.4/255).
B pose swaps (Nano Banana 3) | 3 (one per pose) | 3 | 1 per pose | $0.24 | $0.08 per pose | ~8 (prompts, screening, cutout, alignment) | 0 so far | **PASS** (1 attempt per pose, limit 3)

Shared work, not in either part: the Acting tab, smear frames, check steps (~12 agent min, $0).

Why the drafts were rejected (Part A):
- Draft 1: the palm pushed toward the camera and read as a "stop" hand, not a strike; the hand also touched the frame edge.
- Drafts 2-4: good strikes, but the arm or cape left the tall (9:16) frame for half a second or more, which would show as a hard cut on a transparent stage. My framing mistake, not the model's; drafts 5-6 used a square frame.
- Draft 5: the clearest open-palm strike, but the back boot turned into a plain heeled shoe for about 0.75 s (outfit change).
- Draft 6 (kept): flat-hand side strike, feet planted, both boots stay armoured, face steady, ends on the still. Reads more like a chop than an open palm.
- Read without my framing mistake, the square-frame drafts gave 1 keeper in 2 attempts ($1.19 per keeper), which would pass. The rule is applied to the raw count.

What looked off in Part B: her expression changes from the still's soft smile to a stern fighting face; the poses are drawn a little crisper than the original art; they came out about 10% larger than the still, fixed by scaling to the still's head-to-belt height and ground line (no extra generation).

Scores (Brian, 2026-12-21; bar 4.0):
- **Video take: look 3.9**, just under the bar. Brian: "Agree with your take, it looks more like a chop and the motion is just barely not quite natural. That being said, it's BARELY, this is significantly better than previous animation attempts of still images and is quite fluid and high quality in general. If we could make this more consistently match the prompt, I'd consider this viable, which is different from before where animation often felt exaggerated and unnatural."
- **Pose swaps: look 4.2**, clears the bar. Brian: "This reads quite good, I would be quite happy with this if it's scalable to all actions. At fast speed like this, it also reads quite fluid. No other notes, pretty happy."

Verdict: **pose swaps pass** (kill rule and bar): the agent did all the generating, 1 attempt per pose, $0.08 a pose, and Brian only watched the result. **Video take fails** on attempts per keeper (6 > 3) and sits just under the bar (3.9); Brian calls it close to viable if it followed the prompt more consistently, a clear step up from earlier video and pose-swap attempts. Open question for pose swaps: does it scale to every action (more moves, more heroes) at the same 1 try per pose?

## Test rules
- Adopt a format at a SHOWCASE look of 4+ on both laptop and phone.
- A format that costs twice the effort must beat the cheaper one by a full point.
- Kill rules: B no higher than A → drop puppets. C with a visible seam or over $5 per keeper → video for rare reveals only. D at 3 or lower → 3D for map chibis only.

## Scores and effort

format | hero | card laptop | card phone | showcase laptop | showcase phone | pay? | Brian min | agent sessions | dollars | verdict
--- | --- | --- | --- | --- | --- | --- | --- | --- | --- | ---
A shader card | sorceress | 4 | 4 | 4 | 4 | yes | setup only | part of session 0 | ~$0.01 (mask) | adopt: showcase 4 (device split to confirm)
A shader card | knight | 3 | 3 | 3 | 3 | yes | setup only | part of session 0 | ~$0.01 (mask) | not adopted (3 < 4)
B shader puppet | sorceress | 4.4 overall | | | | - | 0 | session 0 (tools built) + est. 10-20 agent min per new character | $0.06 split + ~$0.01 mask | beats A (kill rule passes, puppets stay); by the effort rule it needs +1 over A and has +0.4, Brian: A stays the default, B a viable plus on top where it fits
C Kling reveal | sorceress | 4 | 4 | 4 | 4 | yes | setup only | part of session 0 | $1.68 (3 clips, 1 kept) | viable but not ideal: ties A at far higher cost (fails the 1-point rule) and needs several tries per keeper
C Kling reveal | knight | 3 | 3 | 3 | 3 | no | setup only | part of session 0 | $1.68 (3 clips, 1 kept) | not adopted
D toon 3D | sorceress | 3 | - | 4 | - | no | 10-15 (rough VRoid build) | part of session 0 | $0 | no-go for heroes: no better than A, pay no, and only Brian can make it look like the splash art; fine for generic NPCs and crowds
M AI 3D (Meshy) | sorceress | 1 | - | 1 | - | no | 0 (no hand modelling) | part of session 0 | 44 Meshy credits (~$0.88) | rejected by eye, no number given: "looks like a smeared 3d painting", uncanny
E Unity lilToon | sorceress | - | - | - | - | - | - | - | - | optional

Scores 2026-10-19, from Brian in chat ("4 on everything" for the sorceress, "3 on everything" for the knight); Brian confirmed the same scores on laptop and phone.
Brian on C: "The C animations don't look great here. The Sorceress was definitely better and is borderline for me, but if it's going to cost me $1 a character I'd probably skip it based on this, but if we could refine it to get higher quality without ballooning cost I might do it." Later: "I'm pretty weary of the inconsistency of needing multiple attempts to get a good looking AI generated video for the animation. This (C) is cheap enough that it could be fine (I'd be willing to pay $100 for one of these for each of 100 characters for instance), but we can log it as a viable but non-ideal option for now."

Brian on M (Meshy): "The mesh test looks pretty bad. There are some aspects where I can see promise, but overall it looks like a smeared 3d painting and looks kind of horrifying/uncanny valley, very far from looking pleasant."
Brian on D's build: a rough VRoid sorceress took him 10-15 minutes; it's generic (no gold accents, clothes not like the sorceress). "I'm definitely out of my depth trying to manually create character models like that, would prefer avoiding that workflow unless it looks way better than I'm expecting."

Scores pasted from the panel (laptop, 2026-10-19): sorceress A card 4 (pay blank), A showcase 4 yes, C card 4 yes, C showcase 4 yes, D card 3 no, D showcase 4 no, M card 1 no, M showcase 1 no; knight A card 3 yes, A showcase 3 yes, C card 3 no, C showcase 3 no.
Brian on D: "The model does look decent. It's not Unreal Engine quality, but it's a solid cel-shaded anime character. It looks just how I made it though, and I cannot be the one making these characters look unique, if you are unable to alter the look/customize the look of these characters to match the splash art, it's a no-go. This seems like a fine potential pipeline for generic good looking cel-shaded characters for other projects though, maybe for town NPC's or a crowd where we can repeat for example."

Brian on B after the hair depth was cut: "It looks good now. I'd score B at 4.4." Earlier: "If we cut the hair portion of the depth, I think it's a clear improvement on A."

## Measured
- C seam: first and last frames differ from the still by about 2 on a 0-255 scale (tools/seam.py) for every attempt, too small to see. No visible seam.
- C cost per keeper: $1.68 (sorceress and knight each), under the $5 kill line. The rejected first call cost nothing.
- Phone pass (cloud, software graphics): load under 1 s locally. FPS has to be read on a real phone with `?debug`, because the cloud has no graphics chip.

## 2D fight slice v2 (both heroes, 2026-12-21)
Question: do pose swaps hold across many poses and two heroes, in the full fight scene? Page: **Fight** link in the lab's tab bar (`fight.html`). Every frame of each hero is a Nano Banana 3 Edit drawing (idle regenerated too), cut out with rembg isnet-anime, standing on one ground line with the belt on one vertical line; one or two smear frames between poses; the strike (palm) and release (Judgment) drawings land on the hit-stop frame. Budget $6 fal.
Pass rules (stated before scoring): average attempts per pose at or under 1.5, no pose over 3, and each hero's face sheet reads as one person.

hero | pose | attempts | kept | why retried
--- | --- | --- | --- | ---
knight | idle | 1 | yes |
knight | guard (Aegis) | 1 | yes |
knight | charge (Judgment) | 1 | yes |
knight | release (Judgment) | 1 | yes |
knight | defeat | 1 | yes |
knight | wind-up (remade) | 3 | yes | 1 and 2: arm reached forward, too close to the strike; 3: palm cocked back by her ear
knight | strike (remade) | 1 | yes |
knight | recoil (remade) | 2 | yes | 1: worried face with a sweat drop (my prompt reused the sorceress's wince)
sorceress | idle | 1 | yes |
sorceress | wind-up | 2 | yes | 1: arm reaching forward like a release, and a rounder, wide-eyed face that read younger (off-model)
sorceress | release | 2 | yes | 1: same rounder, wide-eyed face
sorceress | recoil | 1 | yes |
sorceress | defeat | 1 | yes |

measure | value
--- | ---
poses attempted | 13 (10 new + the knight's 3 acting-test poses remade, see below)
poses kept | 13
attempts | 18, **1.38 per pose** (rule: 1.5 or less: **pass**); most for one pose: 3 (rule: 3 or less: **pass**)
dollars | $1.55 fal ($0.12 per kept pose, $0.086 per attempt)
agent minutes | ~30 (canvases, prompts, screening 4 face sheets, cut-out and alignment ~15; page, pose timing, frame-by-frame check ~15)
Brian minutes | 0 so far (watching the fight only)
face sheets | knight: one person, one soft-smile family in all 8 poses; sorceress: one person, heavy-lidded sly look in idle, wind-up, release; a wince on recoil and a tired look on defeat (asked for) - **pass** by my read, Brian to confirm

The two flaws from the acting test:
- **Stern expression: fixed.** The prompt now names her soft closed-mouth smile. All 5 new knight poses kept it at the first try. The 3 reused acting-test poses (wind-up, strike, recoil) still had the stern face and stood out on the face sheet, so I remade them (6 of the 18 attempts); the old ones stay in `hero/acting/`.
- **Poses crisper than the source: fixed by design.** The idle is redrawn by the same model, so every frame on screen shares one drawing style; the original art is no longer shown next to them.

Still looking off (my read): the one-frame smears are blurry streaks if you pause on them (at speed they read as motion); the knight's hit reaction is her post-strike recovery pose, not a dedicated flinch; idle poses face front-ish while attack poses turn side-on, so the first frame of each move also turns her.

Scores (Brian, 2026-12-21; bar 4.0):
- **Full fight: look 3.7**, under the bar. Brian: "This is fairly close but my hangups are: 1. The attack pose for the Sorceress looks unnatural (this we could fix with some more attempts pretty easily). 2. I don't think this is quite high enough quality for taking up the whole screen. As presented these 2 characters are blown up and the major focus on the screen, and while the poses look fairly fluid it reads more like an amateur game than a professional one (the first pass SFX and VFX play into this too). However, if these were say two of 10 sprites on a screen and drastically sized down, I think this would easily clear the quality bar (assuming we fixed the Sorceress pose). If there were a battlefield with small versions of this going I would be perfectly happy with that."
- **Same person throughout: yes, both heroes.** Brian: "Yes each person reads as the same character for sure, I'm quite happy with the consistency."

Verdict: **pose swaps scale** across many poses and two heroes (1.38 attempts per pose, max 3, $0.12 a pose, consistency confirmed by Brian), so the method passes. **The full-screen fight presentation misses the bar (3.7):** two big heroes as the focus of the screen read as amateur, helped down by first-pass effects and sound. Brian expects it to clear the bar as small sprites, several to a screen (a battlefield), once the sorceress's attack pose is fixed.

## Battlefield test (fight v2 follow-up, 2026-12-21)
Question (from Brian's 3.7): do the same pose swaps clear the bar when the heroes are small, several to a screen? Page: **Battle** link in the tab bar (`battle.html`): five knight-vs-sorceress duels on one field (two further back, three in front; heroes about 160-230 px tall on a 900 px screen, against 660 px on the fight page). Each duel runs on its own clock with its own hit-stop, effects, health bars and knockout, then starts again; each round randomly favours one side, so both endings show. Sound starts on the first tap, each duel panned to where it stands.

Sorceress pose fix first (Brian: her attack pose looked unnatural; he pointed to the wind-up with her hand behind her head):
- Wind-up redrawn: 2 attempts, kept attempt 3 overall (she lets go of the cape and lifts both hands, palms up, gathering power). $0.17.
- Cast release also redrawn before Brian named the wind-up: 2 attempts, kept attempt 3 overall (a relaxed reach from her natural stance). $0.15.
- Count, stated plainly: the wind-up has now had 4 attempts in total and so has the release (2 in the first pass, 2 in this fix), one over the 3-per-pose rule if both rounds are counted together. Across all 13 poses: 22 attempts, 1.69 per pose, over the 1.5 line. The first pass alone passed (1.38).
- Both new drawings also replace the old ones on the fight page, since it uses the same frames.

measure | value
--- | ---
dollars | $0.32 (fix) · fight v2 and battlefield together $1.88 of the $6 budget
agent minutes | ~25 (pose fix ~8, battle page ~12, checks ~5)
Brian minutes | 0 so far
check | 5 duels, 105 hits in 40 s of fight time, every hit on the strike or release drawing, 10 knockouts; real-time speed 6-8 fps in the cloud's software graphics (the full-screen fight page reads 10 fps there too), to be read on the phone with `battle.html?debug`

Score (Brian, 2026-12-21; bar 4.0): **battlefield look 4.2, clears the bar.** Brian: "For whatever reason, the site seemed to be lagging and it was playing quite slowly, but it still proved my hypothesis correct. I think this quality level was more than good enough for a battlefield where there are multiple enemies going on. As long as we're not zoomed in super close, these poses look totally fine as battle animations."

Verdict: **pose swaps pass as battle animation at battlefield size** (4.2, against 3.7 for the full-screen two-hero fight), with the agent doing all the generating at about $0.12 a pose and each hero reading as one person. Open problem: the page ran slowly on Brian's device, so the slowness is not only the cloud; speed work comes before any real use (ideas in IDEAS.md).

Speed fix (2026-12-21, after Brian saw the battlefield lag on his device): same look, about 3x faster in the cloud's software graphics (6 fps before, 13-21 fps after; the full-screen fight page reads 10 there). What changed: the ink outline is drawn into smaller battlefield pictures once (`public/battle/`, `tools/battle-frames.py`) instead of live on 10 heroes every frame; the casting glow is a soft disc behind the hero instead of a live glow filter; the knocked-out grey is a ready-made picture faded in; all five duels draw their effects on one shared layer instead of five; nothing is redrawn when it has not changed. The only live filter left is the 0.2 s hit flash. Visible difference: the glow is a round halo rather than one hugging her outline. $0, ~15 agent minutes. Real speed to confirm on the phone with `battle.html?debug`.

Scores after the speed fix (Brian, 2026-12-21): **runs smoothly** on his device. **Look 4.2 overall** (same as before), **knight 4.4, sorceress 3.4.** Brian: "This matches my expectations, I'd revise the look score to 4.2. It ran smoothly now, I think the Knight looks quite good and I'd give about a 4.4, the Sorceress is more like a 3.4 because her poses are quite muted, but I'm sure we could solve that. Overall this approach meets the bar I'd want for a battlefield for a non-3d game."

Verdict: **adopted as the battlefield approach for a non-3D game**: illustrated heroes acting through model-drawn pose swaps, at battlefield size. The knight clears the bar on her own (4.4); the sorceress does not yet (3.4): her poses are too muted and need bigger, clearer shapes.

## Sound and music test (2026-12-21)
Question: can generated sound reach the ship bar (4.0) today? Brian finds code-made effects a little below ship quality and found generated music far below it before; he leans toward buying music. Pages: **Fight** and **Battle** both have a **Set 1 / Set 2** switch and a **Sounds** soundboard; the blind music test is **Music** in the tab bar (`battle.html?listen`).

**Part A, effects.** 11 events (sword strike, palm strike, guard block, spell wind-up, spell cast, spell hit, flinch, knockout, win, loss, button press) plus 3 extras that cover Set 1's other moments (swing, shield up, beam).
- Set 1: the pages' code-made sounds, untouched (no flinch or button sound, and no win/loss on the battlefield, as before).
- Set 2: ElevenLabs Sound Effects v3 on fal, 3 takes per event, trimmed, faded, evened out, a low boom and a shimmer layered under the sword strike, a thump under the palm strike and spell hit, a boom under the knockout; mixed with a random take and small pitch change, at most 10 sounds at once, far duels quieter and duller, music dipping under big hits, one master level into a limiter.

measure | value
--- | ---
tries | 55 takes for 42 kept (14 events x 3 + 9 layer pieces generated once; 4 re-rolls for 3 takes that swelled instead of hitting)
dollars | $0.115 in all: about $0.003 a kept take, $0.008 an event (3 takes and its share of the layers)
loudest moment in an 8 s busy battle (check) | -1.3 to -1.8 dBFS after the limiter, no clipping

**Part B, music.** Two briefs (`audio/music-briefs.json`): a driving battle theme (~90 s) and a calm menu theme (~60 s), instrumental, looping. Each on three models, 2 attempts each; of each pair the one with the cleaner loop is in the blind test, beside a human-made CC0 control cut by the same loop cutter (`tools/music-loop.py`). Order shuffled; the key stays encoded until Brian has scored.

model (fal) | price | per brief | lengths it gave (battle / menu) | commercial use on its fal page
--- | --- | --- | --- | ---
Lyria 3 Pro (Google) | $0.08 a track | $0.16 for 2 tries | 91 and 89 s / 35 and 58 s (no length setting; asked for 60) | "Commercial use" badge; outputs carry a SynthID watermark
MiniMax Music 2.6 | $0.15 a track | $0.30 | 119 and 124 s / 144 and 153 s (no length setting) | "Commercial use" badge
ElevenLabs Music v2.5 | $0.60 per started minute | $2.40 battle, $1.20 menu | 110 s each (asked) / 60 s each | "Commercial use" badge
Human control | free (CC0) | - | Battle Theme A 96 s / Town Theme RPG 97 s (cynicmusic, OpenGameArt) | CC0, credited in CREDITS.md

Each fal page states only the "Commercial use" licence badge; none spells out further terms on the page itself (the model makers' own terms are not quoted there).

Loop check (`audio/music-check.txt`, each loop decoded and played twice end to end): all 8 loops decode to their exact length (laptop and phone check), no click at any seam, no loudness step over 1 dB, all at -16 LUFS with peaks between -2 and -7 dBFS. Two seams are worth an ear (the beat reads weaker across the seam, or the sound change there is the biggest in the track): menu A and menu B.

Blind key revealed after scoring (its SHA-256 matched the one recorded in DECISIONS.md before Brian scored).

brief | track | source | Brian (1-5) | cost of the kept track (2 tries)
--- | --- | --- | --- | ---
battle | A | ElevenLabs Music v2.5 | 3 | $2.40
battle | B | human control (Battle Theme A, CC0) | 3 | free
battle | C | **MiniMax Music 2.6** | **4** | $0.30
battle | D | Lyria 3 Pro | 3 | $0.16
menu | A | human control (Town Theme RPG, CC0) | 2 | free
menu | B | ElevenLabs Music v2.5 | 2 | $1.20
menu | C | **Lyria 3 Pro** (24 s loop) | **4** | $0.16
menu | D | MiniMax Music 2.6 | 3 | $0.30

Effects scores (Brian, 2026-12-21): **Set 2 on the fight page 4.3**: "pretty good, I wouldn't consider them AAA quality, but definitely proves we can clear the quality bar I'd have for ship." **Set 2 on the battlefield 4.2**: "with so many firing constantly it gets a little cacophony. Still pretty good though, and nothing we could solve with some focus and direction." Set 1 was not given a number (his earlier view: fine, a little below ship).

Music (Brian): scores ranged 2-4, "middling overall, but I want to be clear: This is way WAY better than what we were making for Homecoming, and easily clears the bar of something I'd be comfortable shipping." Critique: "1. Could use just a LITTLE more variance in some of the pieces. 2. the sound quality of certain instruments, particularly Woodwinds and Flutes stood out as feeling grainy and not quality." Overall: "an emphatic yes that we can hit a quality bar I'm comfortable with ... especially considering this was a first pass in less than an hour and we could pick our favorites and refine over time."

Verdict: **effects pass** (4.3 fight, 4.2 battlefield; bar 4.0). **Music passes the written rule**: a generated track at 4.0 in each brief (MiniMax battle, Lyria menu), each a point above its human control rather than within 0.3 of it. Caveats, stated plainly: one listener, one score per track; both controls were cut into loops by my cutter, and the two menu loops my check flagged for an ear at the seam (the control and ElevenLabs) are the two that scored 2, so the controls may be undersold. The cheapest models won both briefs; ElevenLabs, 8-15x the price, scored 3 and 2. Generating sound is adopted; buying music is no longer needed to clear the bar.

effort | value
--- | ---
dollars | $4.63 fal (effects $0.12, music $4.52)
agent minutes | ~50 (generation ~10, loop cutter and checks ~15, engine and pages ~15, check, merge, records ~10)
Brian minutes | see LOG.md (listening and scoring)

## Arena: combined battle screen (test 5, 2026-12-21)
Question: the layers each passed alone (pose swaps 4.2 on the battlefield, comic HUD 4.1/4.2). Together on one screen, does the whole still read as good enough to ship (bar 4.0)? Page: **Arena** link in the tab bar (`arena.html`): one 5-vs-5 battle (knights left, sorceresses right, back row of three at 0.27 scale, front row of two at 0.33), an illustrated backdrop with parallax, haze and light in code, the comic interface (top strip with round and timer, a card per fighter with portrait, health and charge, a featured-unit panel, damage numbers, win/loss banner), the existing effects plus a knockout beat (freeze, flash, speed lines, punch-in, K.O.! stamp).

measure | value
--- | ---
dollars | $0.07 of the $3 (backdrop: Nano Banana 3 Edit, 1 attempt of 3 allowed, kept)
agent minutes | ~32 (1 session)
Brian minutes | scoring only
check | full battle in 46.5 s on laptop and phone: 40 actions, 64 hits all on the attacker's strike or release drawing with the target in recoil; knockouts 4 knights / 5 sorceresses; victory banner; no interface box overlapping another or a unit's feet. Over 8 seeds the knights win 6, every battle has knockouts on both sides.
speed | cloud (no GPU, software graphics) over 10 s of fighting: laptop size 59.4-59.7 fps average (worst second 56-57), phone size 60; the page's own work is 0.2 ms of the 16.7 ms frame. Light shafts as a live soft mask cost ~10 fps in software and were replaced by a small pre-made picture. Real laptop number to confirm with `arena.html?debug`.

Score (Brian, 2026-12-21; bar 4.0): **whole screen look 4.2, clears the bar.** Brian: "I'd give the whole screen 4.2, it looks pretty good, with weeks or months to polish this could definitely look appealing and alive!"

Verdict: **the combined screen holds the bar**: the layers do not drag each other down (4.2, the same as the battlefield alone). First thing to change: the sorceress's muted poses (her 3.4 from the battlefield still shows when ten units fight); then a bigger field on a portrait phone.


## World Labs Atlas: 2D backdrops and a 3D world (2026-12-21)
Question: is Atlas useful for our games? Pages: `arena.html?backdrops` (Set 1 and Set 2, blind) and `world.html`. Scored 2026-12-22; blind key opened after scoring and its SHA-256 matched the one recorded before.

2D backdrops | Atlas | control (Nano Banana 3 Edit)
--- | --- | ---
pictures made | 12 (2 rounds of 6 angles) | 4 (1 per angle)
usable / shown | 4 / 2 | 4 / 2
attempts per keeper shown | 6 | 2
cost | not published, see COSTS.md | $0.35

3D world | value
--- | ---
made from | 1 concept painting (1 attempt), 24 generated views, 2 drafts, 1 high-quality scene (~18 min), 1 solid model (51 s)
walkable | ~300 m2, ~31 m end to end: courtyard ~13 x 12 m, gateway, steps, forecourt
falls apart | outside the invisible walls: behind the lion and past the forecourt's end wall
file size | sharp 31.9 MB (2,000,000 dots), light ~8 MB (524,288 dots), solid model 16.5 MB (299,999 triangles)
frame rate | **unverified**: 46 fps laptop size, 42 phone size in the cloud, which has no graphics card; live counter on the page
sharp vs light | sharp is clearly crisper on the floor, carvings and up close; light looks soft
splat vs solid model | the solid model's floor and close surfaces are blurry; the splat looks better
effort | ~45 agent minutes for both parts; dollars in COSTS.md

Licence (Atlas Terms of Service dated 12.17.26; my reading, not legal advice): made with **paid** access, we own the output and may use it commercially. Made with **free, trial or promotional** credit, World Labs keeps the rights and only personal, non-commercial use is allowed; paying later does not change that. Whether this test's credit was paid or free is not known here. They may ask for credit, they train on inputs and outputs unless you opt out in account settings, and the terms bar "competitive benchmarking of the Services".

Scores (Brian, 2026-12-22; bar 4.0) | source | look
--- | --- | ---
Set 1 | control, Nano Banana 3 Edit | 4.0
Set 2 | Atlas | 4.1
3D world | Atlas | 4.3

Brian: Set 1 "looks like good 2d background art. I would be happy to ship this, though I'm fairly confident Claude can create things of similar quality for $0"; Set 2 "same notes as set 1, just slightly better"; 3D world "This was pretty good. The fidelity of the individual pieces of material is a step higher than either Petalwind vale or Ember Lake. It feels like a real 3d environment I'm walking around in from a PS3 or PS4 game. That being said, it took quite a while to load and was pretty laggy, so performance seemed like a potential red flag."

Notes held back until scoring: Atlas kept the painting style and the layout of the place well, but its pictures stop at 1280x720 and it broke when the camera went behind what was painted. The control is higher resolution and got a usable picture at every angle first time, but in one unused angle it mirrored the order of the ruins, and it tends to reuse the original's foreground.

Update (Brian, 2026-12-22, with the second Atlas brief): the courtyard scored **4.4** and ran at **165 fps** on his laptop, so the 3D world clears the speed bar after all.

Verdict against the pass rules: **2D passes narrowly** (both sets clear 4.0; Atlas beats the control by 0.1, one person, one scoring, so close to a tie). **3D passes on looks and the fight area, fails on speed** (laggy on Brian's device; no fps number given; the light version was not scored).
Recommendation (Claude's, not yet ruled on by Brian): **park both.** 2D: use Nano Banana 3 Edit by default, 2 pictures per keeper against 6 and about $0.09 each. 3D: look again only if a game needs a walkable 3D place, starting with whether the light version runs smoothly.

## Atlas test 2: varied, colorful scenes (2026-12-22)
Question: does Atlas hold the courtyard's quality (look 4.4, 165 fps on Brian's laptop) on varied, colorful scenes? Pages: `world.html?scene=city` and `world.html?scene=valley` (Scene button cycles; C shows the concept picture beside the scene). Same method as the courtyard: concept painting -> camera and depth -> 24 generated views with depth -> draft -> one high-quality scene; light version = the draft; walk map from the depth views.

 | neon city | lakeside valley
--- | --- | ---
concept attempts | 2, picked 1 (clearest crossing, most sign colors) | 2, picked 1 (bridge, stream and shrine steps give the most depth)
Atlas attempts | 1 camera read, 24 views (2 requests), 1 draft, 1 high-quality: no retries | same
walkable | ~230 m2: the street and crossing, ~10.5 x 22 m | ~235 m2: the meadow, ~17 x 21 m, lake and stream walled off
file size | sharp 32.3 MB (2,000,000 dots), light 8.5 MB | sharp 33.2 MB, light 8.7 MB
time | draft ~1.5 min, high-quality ~18 min | draft ~1 min, high-quality ~18 min
cost | $0.07 fal + $5.50 Atlas + unpriced camera read and views | same
frame rate | not measurable here (no graphics card); same dot count as the courtyard, so expect about the same | same
load time | 4 to 5 min in the cloud check (the courtyard: 2 s in the same run); the cloud check runs many pages at once with no graphics card, so this is unconfirmed: please note how long it takes on the laptop | same

What held up: colors match the concepts closely in both (no drift to brown or green); signs stay sharp with abstract symbols and no readable words; balconies, awnings, fruit crates, barrels, lanterns, the bridge railing and the shrine's roof and lantern are crisp at walking distance; looking back past the start and at the far ends the places still hold together (Atlas invented a believable continuation of the street and the meadow); the 1.75 m figure is human-sized against doors and shrine steps.

What broke, and where:
- City, wet pavement: the concept's colored neon reflections in the puddles are gone. The puddles became dark stains on the cobbles, with only a few specks of color. Splats cannot do mirror reflections that change as you move.
- City, thin things: the cables and lantern strings are mostly gone, so the lanterns float. The pagoda is darker and less golden than in the concept.
- Valley, leaves up close: within a metre or two, the pink and yellow trees show dark streaks across the leaves. Flowers at your feet are soft.
- Valley, distance: the mountains and sky look soft and painterly, like a backdrop. Fine at a glance, flat when you stare.
- Both: the drafts (light version) are blurry up close; the sharp version is clearly better, as with the courtyard.

Credit: unknown whether paid or free. The API does not report balances, and the usage page (https://atlas.worldlabs.ai/settings/usage/developer) needs Brian's login. No credit was bought and no payment was added. If it was free or trial credit, the licence allows personal, non-commercial use only (see the courtyard section).
Effort: one agent session, ~1 h 15 min including the two ~18-minute waits; Brian's minutes: see LOG.md.

Scores (Brian, 2026-12-22, walking; bar 4.0) | look
--- | ---
Neon city | 4.3
Lakeside valley | 4.6

Brian: city "had some charm and more style to it than I expected. The quality I would describe as "good" not great though, and it had some pain points: Some things like fruit in carts were smeared when I actually got close, and since this is just a picture it appeared like I could walk down multiple streets but there was actually an invisible wall and the play space was pretty small." Valley "quite nice, it has its own easter style aesthetic and does it very well. It did still have some of the fuzzyness/smearing if I actually went up close and examined the leaves on the trees though."

Verdict (Brian): **Atlas is closed as an option for now.** "Evenfall v2 achieved superior scores in less time and with no cost. Atlas took much longer to generate a fraction of the playable space." Both scenes clear the 4.0 bar on looks, so colorful scenes are not the problem; the play space is. Each scene is a ~230 m2 patch that looks bigger than it is (streets and paths you can see but not enter), and close-ups smear.

## Sprite pipeline test (2026-12-23)

Question: can we make small 2D units with real frame-by-frame motion that clear 4.0 on a battlefield, at a cost and number of tries a whole cast can bear? Pages: `sprites.html` (side by side), `spritebattle.html` (5 against 5). Research: `RESEARCH-sprites.md`. fal spend $4.59 of $10, 62 calls.

Unit, route, finish | Tries per kept animation | Cost with misses | Blind reviewer, before the last pass | Brian
--- | --- | --- | --- | ---
Knight, drawn frames, smooth | 1.4 (7 sheets for 5) | $0.64 | 3.7 | **4.3**
Knight, drawn frames, pixel | 1.2 | $0.48 | 3.8 | **4.3**
Knight, 3D render, smooth | no paid tries | $0 | 2.6 | 3.7
Knight, 3D render, pixel | no paid tries | $0 | 2.7 | 3.6
Knight, repainted 3D, smooth | 2.0 | $0.87 | 3.3 | **4.3**
Knight, repainted 3D, pixel | converted from the smooth one | $0 more | 3.4 | **4.0**
Anime swordswoman, drawn frames, pixel | 1.4 | $0.79 | 4.3 | **4.1**
Mage, drawn frames, smooth | 1.0 | $0.43 | made after the review | not scored alone
Mage, drawn frames, pixel | 1.0 | $0.38 | made after the review | not scored alone
Anime mage, drawn frames, pixel | 1.0 | $0.45 | made after the review | not scored alone
Dedicated sprite tool | skipped: every good one needs a sign-up | about $1 *(my estimate)* | - | -

The repainted mage (made before the review) cost $0.62. The runs of the swordswoman and the repainted knight are a sixth animation, inside their cost.

What we learned *(my read)*:
- **Drawn frames win.** Once the prompts were settled, three new units came out on their first try, 15 of 15 sheets, about $0.40 to $0.45 each and roughly five minutes per unit, drawing time included.
- One whole animation per picture keeps the character the same from frame to frame. Separate pictures would drift.
- Slim anime proportions show motion better than the squat kit body: longer limbs, clearer poses, more room for cloth and hair.
- The two finishes cost the same to draw. Pixel art hides small drift better.
- The 3D render has the most accurate motion and costs nothing, but the kit's squat body and simple face look like a toy next to the painted field.

What failed:
- Walks: the image model draws the steps of a walk out of order. Four paid tries were spent asking for better legs before finding that reordering the frames fixes it for free.
- Repainting the 3D frames: figures came back too big twice, and the helmet turned into a hood in two defeats. It needed the most tries for a middling look.
- First 3D walk: the sword arm swung a big blade across the face. Holding that arm steady fixed it.
- First defeat of the drawn pixel knight broke into noise and floated. Redrawn once.
- The anime look by 3D render was not made: the kit body cannot give those proportions.
- First battlefield: too many attacks at once made a pile. At most three swings and two casts now run together.

## Strike test (2026-12-23): music built into a timed-press attack

https://crabtoast90-dev.github.io/practice-presentation-lab/strike.html

Version | Whole attack with sound (Brian) | What it is
--- | --- | ---
A, plain | 3.9 | good effects and a battle track, nothing synced
B, integrated | 3.9 | presses on the beat, music that builds, hits as notes, a signature per combo

Effort: one agent session, ~$1.97 fal. Music route: one generated track (Lyria 3.5) that holds an exact tempo, separated into parts, plus single generated notes placed by code. Of four music makers tried, only Lyria 3.5 held the asked tempo.

Brian (2026-12-23): "These both had promise but didn't quite get there for me."
- A: "Worked well, didn't feel like it was really doing anything new. A solid execution on existing gameplay in the genre."
- B: "I did sense that it was doing some new things, some things were working, some weren't." Scored level with A because "the integration of the music for each attack into the overall music wasn't really working. It felt off that using the attack took me out of the flow of the overarching combat music and into it's own, especially B which had a very different almost country-esque vibe to it which was a jarring mismatch".

Idea | Felt? | Brian's words
--- | --- | ---
Music builds | yes, worked well | "The dip built anticipation, and having the music louder and triumphant after the successful combo (especially the 5 hit) was enjoyable."
Hits are notes | tentative like | "Added something special to the normal hit SFX of version A... more stylized music and accompanying SFX could make this sing."
Signature | instruments not noticed | "I did notice reward SFX for completing the combos, and it was satisfying."
On the beat | no | "Didn't notice this."

Likely causes in the build *(my read)*: when a combo starts, the page jumps the track to its quiet section and drops most of the band, so the battle music really does stop; the 5-press tune is a fast solo violin run, which reads as a country fiddle against a rock and orchestra track.

### Strike round 2: attacks that stay inside the music (2026-12-23)

Version | Brian's score | AI listener: stays in the song (0 to 10, not told which version) | Cost
--- | --- | --- | ---
B, round 1 | 3.9 | 1 | (round 1)
C, accents | 4.2 | 10 | round 2 in all: ~$2.04 fal
D, her own track | 4.5 | 10 |
D, tag team | 3.6 | 10 (2 when the two bands swapped outright) |
E, it builds (round 3) | 4.1 | not asked | ~$0.06 fal

The listener is weak evidence: it gave B the same complaint Brian did, but it rated the tag team 10 where Brian heard two tracks fighting. Do not use it to judge whether two tracks fit together.

Round 5, version G, "Straight through" (2026-12-23): the same song in its own order, for flow. **Brian: 4.6, then 4.7 after the polish: the best of the test.** $0: no new music.
- Brian: "YES!!! This worked really well!!!! I'd give it a 4.6 for now, but I think if we polish up the high moments we can get it even higher!" "we found the version that works!!"
- **Answer of the Strike test:** let one song play in its own order and make the fight ride it. Ordinary combos earn the song's next build; the big combo is that build, and its last blow is the song's own drop. Jumping around in a song (F, 4.5) or stacking layers on it (E, 4.1) both lost to this.
- Polish after the 4.6, scored **4.7** ("Great job, we can increase this score to 4.7"): "The ride the build moment felt like it could use more energy, and the hit SFX could match the music better." The build now darkens the field, adds embers and a camera push, thins the low end step by step and gives it all back on the drop. The old orchestral hits, tuned to other notes than the song's F minor, became electronic ones that play the note the song is holding.
- A perfect fight lasts about 2.5 minutes and plays the song almost from start to end: 17 or 18 combos, 6 drops, and 2 repeats of a phrase as the only departures. Version F skipped every 8 seconds.
- Simulated "good" player: wins 96 to 100%, 3 to 4 minutes, about 6 to 12 phrase repeats. That is where it could still sound loopy.
- Ordinary combos get no added notes: the song itself brightens on each hit and throws an echo on the finisher.

Round 4, version F, "One long song" (2026-12-23): the listening test's song in the playable fight. **Brian: 4.5**, level with D. $0: no new music.
- Brian: "The drops do hit pretty hard, that part feels mostly fixed." The wait before the first square: "I didn't really notice or mind this". With misses it "Stayed relatively fresh". "Most of the issues with the structure were solved."
- What is left, the flow: "there was just a lot of skipping in order to account for reacting to the player actions, so it didn't really feel like the song had any flow to it. It felt like I was listening to a bunch of clips of different parts of the same song being skipped around, instead of having the real flow of a song, which made it a lot less pleasant to listen to."
- Best moment: "at max energy the hit feel of the Dawnbreak attack was great. The timing of the hits matched the beat perfectly, this was a really satisfying payoff."
- Why it sounds like clips: a quick player cuts each drop after about 3 bars, and the song's phrases run 4 to 8, so the song is cut mid-phrase about every 8 seconds.
- Five finished combos in a row win, each with a different drop; the song's last drop only plays on the winning blow. Skips land on bar lines, and a miss returns to the earlier groove on the same beat.
- Energy gives power: x1 to x1.8 damage over four levels. The enemy has 750 health here (550 in A to E). Simulated wins: perfect play 100%, good play about 85%, sloppy about 1%.
- Measured from real-time recordings: each drop is louder than the last, and each build starts at most about 2 dB under the music it replaces. A build runs nearly as loud as its drop, so the drop opens up through its bass, crash and boom more than through volume.

Listening test (listen.html, 2026-12-23): a recorded fight with five combos and five different drops, two ways. Brian picked one long song: "Both sounded decent, but I think the narrative of the fight makes more sense as one long song". Cost ~$2.08 fal.
- One long song (Lyria 3.5, $0.10): five drops with different melodies (likeness 0.21 to 0.56 on a scale where a repeat scores 0.7 to 0.9), one key.
- Five songs in one tempo and matching keys, one per energy level: likeness 0.20 to 0.43.
- Every join in both is within about 10 ms of the beat. The AI listener found the five songs less joined-up than the one song, but its scores swung from 7 to 2 on nearly the same file, so it was not used to decide.

Brian on E (2026-12-23), 4.1:
- "I actually liked the energy bar visualization you added and think this would be cool for gameplay, you could get more powerful as the energy escalates to match the music."
- "The dimming of the music during the combo was too much and really hurt the feeling of the energy building/escalating."
- "The higher energy levels didn't sound good on top of each other, they felt like they were clashing similarly to the tag team, though not as unpleasantly."
- "The drop on combo complete is cool, but it got repetitive having it be the same every time. We'd need songs that are longer and have different beat drop potential moments". "the dimming but also the repetitive beat drop melody undermined the building of energy."

Brian (2026-12-23):
- C: "It's solid, and the music parts adds onto the known formula. One issue identified here is that while the sound crescendo on combo completion is satisfying, it doesn't really get to shine because the volume of the track resets back to default immediately after any other action."
- D: "The buildup during combo into beat drop on succeed REALLY worked. I think combined with the potential fixes I identified for C above, this has real promise."
- Tag team: "The idea here is cool, but it will require really deliberate and meticulous musical design to make all the possible track combinations sound good together. These two did not, the second track felt like it was fighting the first one in quite an unpleasant manner." He does not want to write it off: "this seems like the type of task AI can do better than a human through meticulous analysis of the music."

Battlefield, look in motion (Brian, 2026-12-23; bar 4.0) | look
--- | ---
Drawn knights, pixel | **4.3**
Drawn knights, smooth | **4.1**
Drawn anime | **4.1**
Repainted 3D | knights **4.3**, mages 3.9
Pose-swap heroes | 3.7
3D render | not scored

Brian: repainted 3D, smooth: "I can't really tell the difference between this and Drawn Frames". Swordswoman: "Solid quality, the individual aesthetical design could be better (the character could be more appealing), but the quality is good." Drawn knights, smooth: "My biggest issue with the Smooth finish was the mages face, which looked very low personality, otherwise I thought it was generally on par and in some cases better than the pixel." Pose-swap heroes: 3.7 "because the sorceress animation/poses are poor".

Verdict: **the sprite route passes.** Drawn frames cleared 4.0 in every version scored, and beat the pose-swap heroes on the same field (4.1 to 4.3 against 3.7). The 3D render alone does not pass. Repainted 3D matches drawn frames on the smooth knight but costs more tries, so drawn frames is the one to build with *(my read)*. What is left is character design, not the pipeline: the smooth mage's face and the swordswoman's appeal *(my read)*.

### Strike version H: the polish of G (2026-12-23)
Sixteen switchable changes on top of G in seven rounds, same fight, same song; Brian, 2026-12-24: "Good work, didn't significant change my overall fun score though." No number given (G is 4.7). Every change, measurement and doubt: `POLISH-LOG.md`. Effort: one session, no minutes from Brian, $0.01.

### Strike version I: the drop streak (2026-12-24)
Question: does an escalating move for 2, 3, 4 and 5 drops in a row raise the fun? **Fun: 4.8 (Brian, 2026-12-24).** "The cinematic high moment attack choreographed to match the music really works. This is sick." Against it: choosing "pretty heavily incentivized spamming the easier of the two attacks to complete", and "It does get repetitive". Open it with `?v=I`. Measured: a perfect fight shows all four moves and lasts 2.5 minutes; every blow is within 12 ms of its beat; the last blow lands about as loud as the drop that earned it. Simulated good players see five in a row in roughly a third to a half of fights (`BALANCE.md`). Effort: one session, $0, existing drawings and sounds.

### Strike version J: non-stop (2026-12-24)
Question: is the fight more fun when the game deals the combos and the song simply plays through once? `strike.html` opens on J. Brian played it (2026-12-24), no number: "I think this has promise, I got into a rhythm both listening and playing, but it needs some adjustments." Measured: in every simulated and played-through fight the song never jumps, and each combo's last hit lands within 1 ms of its bar when pressed perfectly; a perfect fight is 22 combos in 2.4 minutes and ends on the fifth move. Simulated good players win about 92% of fights and see five in a row in about 16%; sloppy ones never win (`BALANCE.md`). In a real-time run at phone size in the cloud the picture held 60 frames a second. Effort: one session, $0, existing drawings and sounds.

### Strike version K: finishers (2026-12-24)
Question: with Brian's five changes to J, is this direction worth pursuing? `strike.html` opens on K. **Fun: 4.7 (Brian, 2026-12-24), and closed for now:** fun to play, but "functionally a rhythm game with one button input and different theming". Measured, not heard: at the first drop a missed one plays about 11 dB quieter than a landed one; the song never jumps; each last hit is within 1 ms of its bar when pressed perfectly; the page and the rules agree press for press in four scripted fights on laptop and phone. Pressed at the exact moment, a fight is 18 combos in 2.0 minutes with all four finishers on drops. Simulated good players win about 92% and see the first three finishers every time; sloppy ones see the first in 95% of fights and never win (`BALANCE.md`). In real time at phone size a frame took 17 ms, 19 at the slowest 1% (no graphics card here). G and H's sound and picture are identical to the scored build. $0. Effort: one agent session.

## Animal sprite test (2026-12-23)

Question: can the drawn-frame recipe make animal units that clear 4.0 on a battlefield, across five body shapes, with individuals of a species looking different? Pages: `animals.html` (side by side), `animalbattle.html` (5 against 5). fal spend $3.37 of $10, 48 calls.

Animal | Tries per kept animation | Cost, reference and misses included | Fresh reviewer, before the last pass | Brian
--- | --- | --- | --- | ---
Cheetah (four legs, fast) | 1.2 | $0.48 | 4.0 | **4.6**
Cheetah, smooth finish | 1.2 | $0.51 | 4.1 | **4.9**
Elephant (large, heavy) | 1.4 | $0.65 | 3.7 | **4.6**
Eagle (flyer) | 1.0 | $0.44 | 4.2 | **4.7**
Spitting cobra (no legs, ranged) | 1.2, slither made in code | $0.50 | 3.9 | **4.7**
Frog (very small, hops) | 1.0 | $0.41 | 4.2 | **4.7**
Six cheetahs from one sprite | code | $0 | 4.0 | **4.2**, "mostly good, Duke looks a bit off but not egregiously so"
Six frogs from one sprite | code | $0 | 3.9 | **4.6**
Battlefield | - | $0.07 backdrop | 3.5 | **4.2**, "visually it looks good, but it's just chaos and I can't really tell what's going on"

Effort: one agent session. The other $0.31 went on the three styles not picked.

What fought back:
- **Elephant walk.** The model would not draw clear leg swaps. Two tries, then a six-frame loop picked from both. Still a small hitch.
- **Cobra slither.** Two tries drew random curves instead of a travelling wave. Made in code from one drawn frame, for free.
- **Lying down.** "Rolls onto its side" drew a leaping pose with shut eyes. "Asleep on its belly, legs folded" worked at once.

What we learned *(my read)*: gallop, flap, swoop, hop, tongue lash and spit all came out on the first try. The model draws every animal on the same pixel grid, so a big one shows chunkier pixels; the elephant's were split in code. Colours, patterns, size and the gold marker cost nothing per individual, once each sheet has a map of coat, marks and scarf.

Verdict (Brian, 2026-12-23): **the animal pipeline passes on all five body shapes**, 4.6 to 4.9 per animal, above every sprite unit scored before. The smooth finish beat pixel art on the cheetah (4.9 against 4.6). The field clears the bar on looks, but **the fight cannot be followed**: that is the next thing to solve, and it is a design problem, not a drawing one *(my read)*.

**Readable fight (2026-12-23):** the same animals taking turns, no new drawings, $0. A fresh viewer given only still pictures named attacker and target correctly for all 14 blows it was shown, and gave 4 of 5 for following it and 4 of 5 for looks, before the last pass. Brian: **4.7** for looks, "it's good. It feels very minorly unnatural, but it works well." On following it: "I can 100% tell what's going on now." The first version scored 4.2.

## Rhythm fight, first playable (2026-12-23)
Page: `rhythm.html`. $0. One agent session. Song: songB2 bars 19 to 103, uncut; 109 s to the last drop. Each rest at a drop: about 3.8 s without notes to play, 3.2 s of it after the drop.

Simulated wins (4,000 fights each, `BALANCE-rhythm.md`): even fight at 90% of notes 100%, 75% 59%, 55% 0%; over-levelled at 55% 85%. All inside Brian's targets.

Fresh reviewer (an agent, judging from pictures and real-time play, without sound): split screen, could watch the drop and its blows, only just the wind-up, not the ordinary hits or either health bar. Notes under the fight: could watch the wind-up, drop and return, and saw ordinary hits at the edge of vision, but the notes sit twice as close together and builds are harder to read. Verdict: notes under the fight serves the goal better, split is easier to play.

**Scores (Brian, 2026-12-23): fun with notes under the fight 4.8, fun in split screen 4.4.** Did he watch the payoff at the drops: "Yes absolutely, and I was super excited and hyped when my team did an extended combo attack when I did well."

"This is REALLY promising, the notes under the screen moment and playing it was an immediate Aha! Seeing your units attack right above your successful timing hits is an awesome feedback plus. I did not mind the downtime to watch the big attacks and get a breather. This rhythm difficulty was a bit much for me, though I did adjust and get better, would be nice to have a difficulty toggle for the rhythm aspect here. But overall I am completely sold on this being something worth building. Excellent job."

Scored on what is now called Hard (341 notes). Easy (164) and Medium (254) were added after and are not scored. All three meet his win-rate targets in simulation (`BALANCE-rhythm.md`).

## Rhythm fight, songs and jobs (2026-12-23)
Page: `rhythm.html`. One agent session, overnight polish included. Cost in `COSTS.md`. Three fights, three difficulties each, four jobs, a party picker. Fight one without jobs is the scored one, unchanged.

| | Fight two (Nephra) | Fight three (Yorune) |
|---|---|---|
| Song tries | 6 | 9 |
| First try to playable chart | 11 minutes | about 14 minutes |
| Asked for | 110 BPM, D minor, four drops | 130 BPM |
| Measured | 110.0 BPM, E flat minor, drops at 22, 48, 74 and 114 s | 130.0 BPM, centred on D, six usable drops, last at 118 s |
| Rests at the drops | 3.8 s | 3.5 to 3.7 s |

All win-rate targets are met on every fight and difficulty (`BALANCE-rhythm.md`). Wins at 75% of notes for some line-ups:

| Party | Fight one, Easy | Fight one, Medium | Fight one, Hard | Fight two, Easy | Fight two, Medium | Fight two, Hard | Fight three, Easy | Fight three, Medium | Fight three, Hard |
|---|---|---|---|---|---|---|---|---|---|
| 3 Striker, Guardian | **90** | **92** | **94** | 81 | 88 | 91 | 68 | 76 | 80 |
| Guardian, 3 Spark | 82 | 87 | 90 | **94** | **96** | **98** | 75 | 77 | 82 |
| 3 Marksman, Guardian | 45 | 44 | 45 | 31 | 27 | 28 | **80** | **86** | **90** |
| 2 Striker, Marksman, Guardian | 82 | 85 | 87 | 73 | 80 | 85 | 73 | 80 | 84 |
| 4 Striker | 68 | 70 | 69 | 56 | 57 | 57 | 59 | 64 | 64 |
| Striker, Marksman, Guardian, Spark | 62 | 60 | 60 | 66 | 65 | 68 | 56 | 55 | 56 |
| 4 Marksman | 58 | 61 | 62 | 46 | 51 | 52 | 62 | 65 | 66 |
| 3 Guardian, Spark | 20 | 21 | 16 | 53 | 48 | 55 | 17 | 14 | 13 |
| 4 Guardian | 2 | 1 | 0 | 12 | 4 | 4 | 1 | 0 | 1 |

What slowed the songs down: Lyria's tempo is steady but often not the one asked for, and several tries had swung parts, a loose beat, shouted words or a repeated drop. `tools/rhythm-measure.py` now tells a steady track from a loose one, so the next song only needs its stages read off and a boss.

Two fresh reviewers (agents, pictures only, no sound) played fights two and three with two line-ups each. Both named the Marksman clearest and the Spark least clear, and both prompted a pass: see `DECISIONS.md`. 

**Scores (Brian, 2026-12-23, on Medium):** 4.7 in general. Nephra 4.5, Yorune 4.7. Jobs: "add about .1 score", and "No job changed how I played no". "I'm satisfied with this prototype for now, I've learned what I needed to". So the songs repeat, and automatic jobs matter to the win rate but hardly to the player.

## Zoo loop, first playable (2026-12-23)

Question: does the hand now give a real decision, and is the loop of brew, fight, reward fun? Page `zoo.html`. Design: KellyNToast1 `prototypes/2026-12-23-animal-genes-hand/DESIGN.md`. **Fun 3.7 (Brian, 2026-12-23), shelved for now:** "There is something fun in a silly and whimsical way about the animal auto battling, but the core loop of playing the cards and getting an animal isn't really working. I'd give this a 3.7 on fun, going to shelve this for now I think". Look of the new animals: not scored.

**Automatic players** (300 runs each, full numbers in `BALANCE-zoo.md`):

| Player | Cleared the run | Fights won of 8 | Species discovered of 30 | Average gene of a birth | Average rarity of a birth |
|---|---|---|---|---|---|
| Highest grades | **11%** | 5.1 | 6.3 | 1.30 (0 = C, 3 = S) | 0.51 (0 = common, 3 = epic) |
| Rarest animal | **34%** | 6.2 | 7.5 | 0.83 (0 = C, 3 = S) | 1.64 (0 = common, 3 = epic) |
| Weighs everything | **61%** | 7.2 | 7.6 | 1.35 (0 = C, 3 = S) | 1.35 (0 = common, 3 = epic) |
| Weighs all but the enemy | **62%** | 7.2 | 7.5 | 1.37 (0 = C, 3 = S) | 1.35 (0 = common, 3 = epic) |
| Weighs, but never breeds on | **23%** | 5.7 | 7.6 | 1.08 (0 = C, 3 = S) | 0.98 (0 = common, 3 = epic) |

The best play used a lower-grade card while holding a higher one in 54% of hands. It made the rarest animal the hand allowed 87% of the time. Ignoring the enemy costs it nothing; not breeding costs it most of its wins.

**Fresh reviewer who played a run** (an agent, before the last pass; 6 of 8 won): the game asked it to "find the rarest animal this hand can make, then use the parent with the S". Three of eight rounds were real choices, a fourth a mild one. The enemy decided one brew. Rewards did not feel like deck building. Losing taught it nothing. The last pass added a recap after each fight, real numbers in the enemy preview, won and raised cards in the next hand, and a squad that is no longer matched to the enemy for you.

**Fresh reviewer who looked at every new animal in motion** (an agent, before the last pass): none look like a different set from the first five; the wave works, keep it. Faults it found and that were fixed: gold marker flooding dark fur, a backwards shark frame, the turtle's vanishing scarf, a sliding crab, a pink polar bear.

Animal | Tries per kept animation | Cost, reference and misses included | Note
--- | --- | --- | ---
Dog (common) | 1.0 | $0.40 | 
Cat (common) | 1.0 | $0.40 | 
Goat (common) | 1.0 | $0.41 | 
Boar (common) | 1.0 | $0.41 | 
Horse (common) | 1.0 | $0.39 | 
Crab (common) | 1.2 | $0.56 | walk redrawn, legs hardly moved
Lizard (common) | 1.0 | $0.43 | 
Wolf (uncommon) | 1.0 | $0.39 | 
Bear (uncommon) | 1.0 | $0.40 | 
Bat (uncommon) | 1.0 | $0.41 | one defeat frame left out
Owl (uncommon) | 1.0 | $0.45 | one defeat frame left out
Bull (uncommon) | 1.0 | $0.40 | 
Stag (uncommon) | 1.0 | $0.39 | 
Turtle (uncommon) | 1.2 | $0.48 | attack redrawn, scarf vanished
Scorpion (uncommon) | 1.0 | $0.43 | 
Shark (uncommon) | 1.2 | $0.48 | swim redrawn, tail hardly moved; one backwards attack frame left out
Lion (rare) | 1.2 | $0.50 | defeat redrawn, scarf lost in the mane
Rhino (rare) | 1.0 | $0.40 | 
Crocodile (rare) | 1.0 | $0.44 | 
Komodo dragon (rare) | 1.0 | $0.42 | 
Orca (rare) | 1.0 | $0.40 | 
Tiger (epic) | 1.0 | $0.43 | 
Polar bear (epic) | 1.0 | $0.42 | 
Hippo (epic) | 1.0 | $0.41 | 
Great white shark (epic) | 1.0 | $0.45 | 

The wave: one try, $0.07. fal in total: $10.78 of $20, 155 calls. No animal is a token.

## Planet reveal (2026-12-24)
Clip | shows | try used | tries | clip cost | reviewer
--- | --- | --- | --- | --- | ---
cinder-1 | volcano chain along a rift | 2 | 2 | $0.80 | 3.9 (lava still pours like water)
cinder-2 | lightning in an ash column over a lava lake | 2 (8 s) | 2 | $1.04 | 4.0
boreas-1 | storm wall over a glacier | 1 | 1 | $0.40 | 4.2
boreas-2 | aurora over an ice canyon | 2 (8 s) | 2 | $1.04 | 4.3
vesper-1 | glowing ocean under rings | 2 | 2 | $0.80 | 4.4
vesper-2 | the sea split open to its floor | 2 | 2 | $0.80 | 4.2
vesper-3 | the ruined gate | 2 (9 s) | 2 | $1.12 | 4.5

Clip costs leave out the stills. Web copies: 17.9 MB for all seven, 1.8 to 3.4 MB each. Brian: "quite sold on this being a hook for a game". Look 4.8 overall, legendary and rare 5.0, common 4.4 (2026-12-24). Kelly: legendary and rare 5.0, common 3.0. Total for the test in `COSTS.md`.

Planet reveal, second map (`planets-2.html`, 2026-12-24): seven common worlds with one spare clip each, $0. Look 4.6 for common worlds, up from 4.4 (Brian). Kelly: not yet scored.

Space 4X (`space.html`, 2026-12-24): fun **3.5** (Brian), one score for the whole. $0, one session. The rival read as wanting things once he saw the circle; the reveal still excited, but repeated clips lost their novelty and the game was too simple. Kelly: not yet scored.
Orbit combat toy (`orbit.html`, 2026-12-24): $0.15 of sound effects, no new pictures. Fresh viewers seeing only silent still frames, right answers out of 24, before and after the extra pass: A free fire 11, 18; B firing line 6, 18; C firing line with emphasis 7, 20; D one at a time 17, 17. Arranging changes who wins in all three matchups (30 of 120, 7 of 24 and 9 of 24 arrangements win; the lazy start loses each). Brian (Dec 23, 2026, Los Angeles), how well he could follow it: A 3.4, B 3.7, **C 4.3**, D 4.5; look 3.7. He would put C in the game, faster. Kelly: not yet scored.

## The wandering system (`system.html`, 2026-12-24)
Clip | shows | try used | tries | clip cost | reviewer
--- | --- | --- | --- | --- | ---
morrow-1 | pieces of a moon raining on a dark plain | 1 | 1 | $0.40 | 8
morrow-2 | a crater with a lake of molten glass | 1 | 1 | $0.40 | 9
morrow-3 | the broken moon | 2 (9 s) | 2 | $1.44 | first try 7
helion-1 | a giant star on the horizon | 1 | 1 | $0.40 | 8.5
helion-2 | a flare coming down to the ground | 1 (8 s) | 1 | $0.64 | 8.5
thalor-1 | waterspouts standing in the sea | 2 | 2 | $0.80 | first try 6.5
thalor-2 | a column of sea thrown out of a storm | 1 (8 s) | 1 | $0.64 | 8
gate-2 | drowned blocks on a quiet shore | 1 | 1 | $0.40 | not sent to the reviewer
light-2 | a black river under green light | 1 | 1 | $0.40 | not sent to the reviewer

Reviewer scores are out of 10, from still frames. The second tries were judged by Claude only. Eleven stills: $0.80. All: $6.32 of $10. A finished clip came to about $0.70, down from $1.03.
Reading a system at a glance: six fresh viewers, one picture each of a system they had never seen (three before the extra pass, three after). Each planet's job 30 of 30, which planet is hit first 6 of 6, what the system is built to do 6 of 6. Not known at a glance: that gold domes and steel spires are upgrades was right but always a guess; planet toughness is not shown outside a fight.
Brian, 2026-12-24: fun **3.7**, look **3.9** overall, **4.6** for the reveals with clips. "This has some promise, the core concept was pretty easy to understand", but "the strategic depth is not very high". Kelly: not yet scored. Full notes in KellyNToast1 `prototypes/2026-12-23-system-4x/REPORT.md`.
Look and fun: Brian not yet scored.

## Timed-press party (2026-12-24)
Page `party.html`. Question: is choosing an attack, then landing its timed presses, fun with a party, short fights and no song? **Yes.**

part | fun (Brian) | paid
--- | --- | ---
Single fight | 4.3 | $0.62 for both
Three-fight run | 4.4 |

One agent session. Scored at 4x the first version's hero damage. Report: `REPORT-party.md`.

## Timed-press roguelike, act one (2026-12-24)
Page `act.html`. Question: is a run fun, does a second run feel different, does the fight stay dangerous for a good player? **Fun 4.4** (Brian). A second run with another hero felt different: yes. Danger: "reasonably so, tuning was solid. A little too easy but no changes needed right now." Paid: $0.31. One agent session. Report: `REPORT-act.md`.

## Timed-press roguelike, three acts (2026-12-24)
Page `roguelike.html`. Question: does the act hold up as a whole game, with six heroes who each play their own way? **Fun 4.6 through act one, 3.8 after** (Brian, 2026-12-24): new attacks and ranks came too fast. Annoyed by: "No". Paid: $8.52. One agent session. Report: `REPORT-roguelike.md`.

## 3D grid fight, Tidewatch (2026-12-24)
Fun 4.1, feels like the real thing 4.7, figures 3.4, place 3.6 (Brian, 2026-12-24, Los Angeles). One agent session, $0.14. Report: `REPORT-grid.md`.

## The open galaxy (2026-12-24)
Page `galaxy.html`. Question: three times the size, two rivals, real time with pause and planets that combine: does he still want the next planet at the end? Paid: $0. One agent session, two whole games by fresh players.
Brian, 2026-12-25 (31 years, on his phone): fun **4.4**, look **4.3**. Wanted the next planet: yes. Real time better than turns: "Yes for sure". A build: "Not really", the pieces are there but the page did not say what they do. Next version: `galaxy-2.html`.

## Code-drawn film (2026-12-24)
Folder `film/`. Question: does a posted motion-design workflow, run word for word, give a film good enough to use? All five checks pass, first run and last. Paid: $0. One agent session, six fix rounds.
Look: final 4.5, first try 4.2 (Brian).

## Two Hollow Wardens, hit reactions (2026-12-24)
Folder `warden-hits/`. Question: does the code-film way of working (write blind, measure, fix in rounds) make good 3D character animation? Numbers: `checks-first-run.txt` and `checks-final-run.txt`; the rounds and the fresh reviewers' lists: `HITS-LOG.md`. Paid: $0. One agent session, six fix rounds.
Look: high camera 4.6, close 3.9; first try 1.9 high, 2.7 close (Brian). Worst hit the slam: his wrists spin round the handle as the sword flips over.

## Hollow Warden, three new attacks (2026-12-25)
Folder `warden-attacks/`. Question: does the way of working that made the hit reactions also make new attacks, in one session? Yardstick: the first attack's 4.1. Thrust, sweep and shoulder ram, each its own loop. Numbers: `checks-first-run.txt` and `checks-final-run.txt`; the rounds and the fresh reviewers' lists: `ATTACKS-LOG.md`. Paid: $0. One agent session, six fix rounds.
Result: failed, not scored. Brian, Dec 26, 2026: "Not going to bother scoring, can shortly summarize by saying this did not produce better animations than other methods despite taking significant time." About 1 hour 54 minutes.
## The open galaxy, second version (2026-12-25)
Page `galaxy-2.html`. Question: does he know what his planets put out, does the clock stop when he wants it to? Paid: $0. One agent session.
Brian, 2026-12-25 (a whole game, 12,333 to 4,443 and 2,947): fun **4.8**, look **4.6**. What his planets put out: "For the most part yes, and I ended up going Legendary Planets with a Shadow bend". Pausing "generally worked very well". Decided by year 45 to 50.

## The open galaxy, third version (2026-12-25)
Page `galaxy-3.html`. Question: with four rivals, twice the map and Prestige at stake, are years 60 to 90 worth playing? Paid: $28.37 of $30 (66 clips and their first pictures). One agent session, two hours.
Kelly, 2026-12-25 (relayed by Brian): fun **4.7**, look **4.7**. "game board needs a lot of work, clips are fucking sick". "He loves it and thinks it's already 80% of the way there. It's already good and is by far the best prototype we have. He played through the first game all the way to the end despite losing and wanted to see it through, and wanted to play again." Against it: probes need too much steering, chases and raider fights that did not start, once a system that could not move. Brian: not yet scored.

## The open galaxy, fourth version (2026-12-25)
Page `galaxy-4.html`. Question: does a second and third game still hold something new, and is the steering out of the way? Paid: $19.12 of $20 (52 clips, three of them drawn twice, and their first pictures). One agent session. Not yet scored.
After Brian's playtest notes, the same day: Pathfinders, being told, reveals with music per element and one clip or more for every world, Corvane legendary. Paid: $6.17 more (22 clips and their first pictures). Fun **4.8** (Brian, 2026-12-25, after about six games).
With rivals that play by his rules (sessions 42 and 43, $0; Fierce with a fifth of its old bonuses, Tough with none): fun **4.8** (Brian, 2026-12-26). Did they feel smarter: "Yes a bit". Nothing annoyed him.
The Large map, Brian, 2026-12-26, one game against Fierce: fun **4.8**. Common worlds at the end: "0, I had 5 legendaries and demolished the enemies on Fierce". Look not asked. Paid: $0. One agent session.
Strong raiders before a hidden legendary world (kickoff 44, 2026-12-30, rules number 12): not yet played by Brian. Paid: $0. One agent session.

## The grid fight's new look, Lightfast (2026-12-25)
Page `lightfast.html`. Question: can a 3D game like this look good, with the same fight? Paid: $0.16, sounds only. One agent session, about four hours. Fresh critics (other Claude sessions, screenshots only) went from cool 4.0 to 4.2; characters 4.2, place 3.9, effects 4.3, interface 3.8 in the last round, before its five points were fixed. Not yet scored by Brian.
Kelly, 2026-12-25 (relayed by Brian): look **4.5**, feels like Othercide **4.5**. "The turn order preview constantly moving around as you are seeing where you can move is distracting"; "Loves the walls dynamically hiding from view/fading so you can pan the camera, thinks this is incredibly well done"; "Generally impressed by the graphics and visual style, though there is a lot of clipping on capes when moving for Sunniva"; "pretty sold on this game idea after seeing this, thinks we can definitely make this high quality. Excellent prototype result."

## Generated swordswoman (2026-12-26)
Page `swordswoman.html`. Question: does a generated body, animated from video clips, beat a fighter built in code? Paid: $6.45 of $15 (pictures by Seedream 5.0 Pro, models by Tripo H3.5, five clips by Muse Video 2). One agent session. Checks: first try 39 of 48, final 60 of 60 with the hit added. Fresh reviewers named both slashes and the combo right, first try and final; taking a hit was never named (fail). 

Brian, 2026-12-26, one score for both cameras ("You can assume same scores for high and close here"):

What | Score
--- | ---
Model | **4.3**
Slash A (from the video clip) | 3.5
Slash B (from words) | 3.3
Two cuts (from a video clip) | 2.7
First try | 3.0
A fighter made this way in a game seen from the high camera | "No"

Verdict: the generated body passes and beats the knight's 4.0; the animation fails, from a clip as from words.

## The movie studio, one movie (2026-12-26)
Page `movie.html`. Question: after making one movie, does it feel like mine? Paid: $21.64. One agent session. **Brian, 2026-12-26, first version (he cut the trailer): fun 3.2, look 3.4, "it felt like my movie" 4.3.** **Second version, the game cuts it (Brian, 2026-12-26): fun 3.6, look 3.9, "it felt like my movie" 4.4.** Shelved. A fresh reviewer (another Claude session, pictures only, no sound) gave the first version "it felt like my movie" 3.6 and look 3.7, before its points were fixed. A second one, on the fixed version: 3.7 and 4.0.

## Spy splash art, one character (2026-12-26)
Page `spies.html`. Question: can we make a splash art good enough that it alone sells the game? Paid: $6.83. One agent session. **Brian, 2026-12-26, best picture of each: Kohaku 4.7, Tsumugi 4.4, Rin 3.6; "the average would be significantly lower", and none is the character he had in mind: "too flashy and colorful".** Two reviewers who had not seen the work (other Claude sessions) would each stop on a store page for a different one: Tsumugi first, then Rin first; neither mistook any of them for an existing character or found any too young or too explicit.
**Round two, lethal first (2026-12-26):** five spies, eight finalists. Paid model $1.75 for Sayo and Mikage; Nagi, Kaya and Fuyu free by ComfyUI, run in the cloud. **Brian, 2026-12-26: Sayo 4.7 (corridor) and 4.5 (lunge), Mikage 4.7 and 4.7, Nagi 3.8 and 3.6, Kaya 4.3, Fuyu 4.0.** "These are much much better and look great"; "Paid is much better, we should use that for sure"; Sayo is "an excellent portrayal of the realistic version of the character I had in mind". A fresh reviewer put Mikage in the armchair first and found that the free pictures are a different style from the paid ones.

## The spy game, one week and one mission (2026-12-27)
Page `spy.html`. Questions: does the week visibly change the night, and which of the four minigames are worth building on? Paid: $3.28. One agent session. **Brian, 2026-12-27: fun 3.7, look 4.4 (character art 4.7, interface 3.5); getting in 2.8, the conversation 3.9, the window 3.7, getting out 3.5.** The week did change the night for him; preparing gave away too many answers and the week felt "pretty laid out for me". Not continued for now. Scripted players (`BALANCE-spy.md`, 200 weeks each, night 0 to 100): nothing opened 34, spent at random 92, the best five locks 97; so preparing matters a great deal and which things are prepared matters little. A fresh player who had not seen the work (another Claude session, no sound, the one press made for it) would replay getting in, and stopped caring in getting out, which was then made tighter.

## Suno against our music generators (2026-12-28)
Pages `suno-listen.html` (blind) and `rhythm.html?fight=four`. Question: does Suno make better game music than Lyria and MiniMax on the same briefs? **Yes, by a little.** Brian, 2026-12-28: best battle 4.7 (Suno; Lyria 3.5 4.5; MiniMax 4.2), best menu 4.4 (Suno; Lyria 3 Pro 4.3; Lyria 3.5 3.9). Rhythm fight on a Suno song: fun 4.7, the song "a little better" than the other three. Paid: $0.40. One agent session. Report: KellyNToast1, `prototypes/2026-12-28-suno-music/REPORT.md`.

## The Registry, the night as a card game (2026-12-29)
Page `registry-cards.html`. Question: is a duel of reads fun enough to be the whole mission? **Brian, 2026-12-28: fun 3.6.** "I was reading and then making informed guesses"; not enough depth, and "forcing everything into a card battle structure limited the fantasy". Paid: $0.54. One agent session. Scripted players (`BALANCE-registry.md`): random cards beat Hollis 16 in 100, using what was seen 29, thinking ahead 54; no one order always best; no gift never or always worth it. A fresh player (another Claude session) felt one real read against Hollis and called her "more like arithmetic"; the yard "felt like reading someone". Report: KellyNToast1, `prototypes/2026-12-28-registry-cards/REPORT.md`.

## The Registry, one night as four games (2026-12-29)
Page `registry-night.html`. Question: can minigames carry a mission when they are built around gifts and around what `spy.html` (fun 3.7) taught us? **Brian, 2026-12-29: fun 3.8**; reaching 2.6, convincing 3.8, the yard 2.4, Hollis 3.7. "The boss fight of this session was better than the cards, but the cards were better than the reaching/ the yard minigames, and convincing was also better in the card session." Paid: $2.15 of $5. One agent session. Scripted players (`BALANCE-registry-night.md`): an average player wins each game 66 to 80 times in 100, a careful one 73 to 100, a poor one 16 to 59; no single gift or preparation makes a game automatic. A fresh player would play the yard again first and felt they were "only picking an option" in convincing him; the pointers that caused it are gone since. Report: KellyNToast1, `prototypes/2026-12-28-registry-minigames/REPORT.md`.

## The Registry, the night as squad combat (2026-12-29)
Page `registry-squad.html`, laptop only. Question: do superhuman spies, sneaking, ambushing and using lent gifts, make squad tactics special? **Fun 3.9, look of the fight 3.4, look of the figures 2.4 (Brian, 2026-12-29).** "This is the most promising of the 3 prototypes to me", "by far the best vehicle for the gifts to shine", but "more tedious and intensive to play"; he would not play another night. On the figures: "The model art here was not remotely comparable to other prototypes. They looked like bobblehead figures and were low fidelity." On the length: "I don't necessarily agree that we need fewer or quicker turns, XCOM missions take a lot of turns, they just have a lot more polish and real stakes, which a prototype doesn't have." Exploration closed. Paid: $10.94 of $15. One agent session. Scripted squads (`BALANCE-registry-squad.md`): sneaking brings Reyes home more often than going in loud, guns do about four fifths of the harm, no gift decides the night. Report, with both fresh players' nights unedited: KellyNToast1, `prototypes/2026-12-28-registry-team/REPORT.md`.

## Kaya made Kelly's way (2026-12-29)
Page `figure-test-kaya.html`, laptop only. Question: can a spy be made in Blender for nothing, and does she look cleaner in the fight than the paid one? **Look 3.6; the old paid Kaya 2.8, the castle rogue 3.8 (Brian, 2026-12-29).** "The face is not Kaya"; "I wouldn't want to use it at this time, though its fine for a prototype." $0, one agent session. Head one part in 7.1 of her height, 79,207 triangles, twelve copies loaded in under 3 seconds in the cloud.

## The Registry, an operation in Seattle (2026-12-29)
Page `registry-operation.html`, laptop only. Question: with clean figures, a loop that leads into the mission, and a fight that is less work to play, is this something he would play again? Not scored by Brian yet. $13.34, one agent session. Two fresh players (Claude sessions) would both play again; both found one or both nights far too easy, which was worked on after each. Crossing the terminal unseen went from 27 clicks and 51 seconds to 1 click and 12; an enemy turn with shots from 3.1 to 0.9 seconds.

## Fight look test, 2D stage (2026-12-30)
Page `fight-look.html`. Question: does the same fight on a stage of its own look enough better than today's to be worth building in? **Look (Brian, 2026-12-30): Today about 4.3, Staged about 4.5**, device not said. Not the right direction: the planets no longer circle, and the lap as a planet's cooldown is lost. $0.15, one agent session.

## Fight look test, 3D stage (2026-12-30)
Page `fight-look-3d.html`. Question: does the same fight on a 3D stage look enough better than today's to be worth building in, and does it stay smooth on a phone? Not scored by Brian yet; frame rate on a real phone not yet read. $0.15, one agent session.
Round two, 2026-12-30: calm camera (13 camera moves in the first fight before, 2 now), six Fire and six Ice with looks of their own, from the map and back with 0 ms of waiting once ready (cloud). **Brian, 2026-12-30, laptop only: look 4.5**, 165 frames a second, in and out smooth, "very, very minor discomfort / nausea feeling". Phone: not yet. $0, one agent session.
Brian on his phone, 2026-12-30: 60 frames a second, "slightly worse, but an acceptable concession for phone screen size"; no number.
In the open galaxy since 2026-12-30 as a switch (`galaxy-4.html?fight3d`): not scored yet. Seven kinds of fight end as they do flat, on laptop and phone; $0, one agent session.

## Card look test (2026-12-30)
Page `card-look.html`. Question: can a world's card answer what it is, whether to want it and whether you can get it, each in its own place? **Brian chose Two sides** (2026-12-31: "2 sides is a clear winner to me"), and it is in the game; no number given yet, Kelly not asked yet. $0, two agent sessions' worth of work in one. On a phone the guarded legendary goes from 100 words that scroll to 71 that do not (One strip); the number of separate pieces stays about the same (28 and 31). 129 worlds tried on a phone 360 wide: today's card scrolls on all, the new ones on none.

## Lettering test of the open galaxy (2026-12-31)
Page `type-look.html`. Question: which typefaces, and which lettering over the films, should the game ship with? Brian chose Nature film (Newsreader with Source Sans 3), 2026-12-30, no number, and it is in the game; Kelly not yet asked. $0, one agent session.

## Reveal look test of the open galaxy (2026-12-31)
Page `reveal-look.html`. Question: is there a better sequence around the reveal films than today's? Three new ones beside it. Brian, 2026-12-31, no number: "it's very clearly the descent is best, the element is second, and the rule is third"; and "the current reveal sequence is closer to optimal than I thought it was". A slow descent with fewer effects was built the same day ("good and more in the direction I'm looking for", but "a little too slow" and missing "oomph", no number), then the grand descent, at the middle pace and with a climb and a landing (its sound effects at the names "are too much", no number), then three quieter ways, drum roll, swell and hush ("all worse than today's version"), then today's reveal with the descent's journey between the places: "Put it in the game" (Brian, 2027-01-01), and it is; not scored yet. Kelly not yet asked. $0, one agent session.

## Swordswoman moved by a video fitted onto her (2027-01-02)
Page `swordswoman-video-fit.html`. Question: does a Kling clip fitted onto our swordswoman reach 4.0 for an attack, with the four changes from a developer's post that Brian scored 4.7? Paid: $17.93 of $40. One agent session of about two and a half hours. All three moves are finished: four-hit combo, overhead slash, two quick cuts. Two viewers who had not seen the work: the first listed thirteen faults, the second, after the repairs, gave 3 of 5; what the second disliked most was repaired after that and not judged again. A third fresh viewer, on all three moves with the new hands, gave 3 of 5 to each: good poses, lunges and grip, weak robot; the robot's fall was repaired after that. **Look: combo 4.4 (Brian, 2027-01-02, before the hands were put right: "some aspects that look a little off (mostly around the hands), but the overall movement is quite good"). After the repairs, all three moves: 4.5 (Brian, 2027-01-02).** "The biggest remaining issue is the hit moment and followthrough, the stuttering on the target robot doesn't feel natural for the swordswoman. Still, this is very good and something I'd be fine shipping for basically anything but a main character in 3d combat." **With the hit repaired (version A, she never slows), Brian, 2027-01-02: 4.8 combo, 4.8 slash, 4.6 cuts.** **Final, the same day, after looking longer and with the new underhand swing: 4.8 combo, 4.7 slash, 4.6 cuts.** "The 4-hit is main character worthy to me now at 4.8, I'd change the overheaad to 4.7 after looking at it more, and the new underhand 2-hit to 4.6, those 2 are not quite main character quality yet, but definitely character class/enemy quality." The repair cost nothing and took about 20 minutes of work.

## Moves for a whole cast (kickoff 87, 2027-01-02)
Page `video-fit-scaling.html`. Question: what can be shared between characters, made cheaper or made free? Paid: $5.38 of $10. One agent session of about an hour. Three of her moves on the Knight with no new video; three new moves from one clip at $1.79 each (the three before came to $17.93 with their drafts, about $6 each); her being hit three ways and the robot's reactions to six attacks in code for nothing. Fresh viewers twice: 2.5 to 3.5 of 5 before the last repairs (robot squatting on its toes, a kick through its shoulder, her fall like a plank), all repaired after that and not judged again. **Look (Brian, 2027-01-02): her moves on the Knight 4.7, three moves from one clip 4.6, her being hit and falling 4.4, the robot's new reactions 4.7** ("hit's are more like 4.6, fall is 3.9 because arm is disfigured on the ground"). With the arms repaired the fall alone is **4.3**: "The arm is improved, still looks slightly wrong (moves a little and bends after she's already fallen), I'd say the fall is a 4.3 now". Repaired again the same day, the arms land with her and then lie still: **4.5** ("Fall goes to 4.5, satisfied").

## The swordswoman in a playable fight (kickoff 88, 2027-01-02)
Page `swordswoman-fight.html`. Question: does the score of the fitted moves survive when the player decides when and where? $0. One agent session of about an hour and a half. Fresh viewers three times: high camera 3.5 of 5 each time, close camera 2.5, 2.5, then 3; attacks 4. The last one's first two faults were repaired afterwards and not judged again. Brian's scores: not yet given.
