# Ideas (parking lot)

Anything beyond the current scope goes here, not into the build. The user decides if and when any of it moves into PLAN.md.

- VRoid + three-vrm toon 3D as a pipeline for generic cel-shaded NPCs or crowds that can repeat (from the D test, 2026-10-19).
- Anime-specific image-to-3D (e.g. StdGEN, 2025) as one more lab tab: a cheap RunPod test (est. under $0.50) of whether anime 3D from a single image has caught up. Not run.
- Unity lilToon capture (old E1): only worth it if the real game is in Unity and uses 3D for NPCs or crowds, to see how good generic toon 3D can look. Skipped.
- 3D heroes in Unreal from bought packs (Fab modular packs, MetaHuman for realistic): workable for ~10 good-looking characters if the characters are designed FROM the pack and the 2D art is made from the 3D (renders, paint-overs, render-guided AI art), not by making a pack match finished splash art (that repeats Homecoming's generic look). Needs Unreal on Brian's computer; packs are Brian's purchase. Parked 2026-10-19.
- If a future project uses realistic art, rerun this lab with one realistic hero: expected (untested) A still safe, C (video) stronger, B (puppet) weaker since See-through is anime-trained, Unreal MetaHuman 3D a serious contender if costumes are handled.

- Fight v2 follow-ups (2026-12-21): a dedicated flinch pose per hero for being hit (the knight uses her post-strike recovery); idle drawings turned side-on to match the attack poses; smear frames drawn by the model instead of blended, if paused frames ever matter.
- Fight follow-ups (from Brian's 3.7, 2026-12-21): battlefield test and sorceress wind-up fix done the same day (`battle.html`); still open: a polish pass on effects and sound if the full-screen view is ever wanted; battlefield speed: done the same day (outlines and grey drawn in ahead of time, one effects layer); if it still lags on the phone, next is drawing the heroes on the effects layer instead of as page images.
- Sorceress poses with more energy (Brian: 3.4, "quite muted", 2026-12-21): redraw her wind-up, cast, recoil and defeat with bigger, clearer shapes (wide stance, arm fully out, cape flaring, a strong lean), the way the knight's palm strike and Judgment read; each pose about $0.10.
- Sound follow-ups (Brian, 2026-12-21): battlefield effects get cacophonous with five duels: give the front duels priority and thin the back ones (fewer, quieter, maybe only hits and knockouts), and a lower voice cap. Music: ask for an A and a B section (or a mid-track change) for a little more variance, and steer instrumentation away from solo flute and woodwinds (they came out grainy) toward strings, piano, brass and percussion; generate several takes per cue from the two cheap models (Lyria 3 Pro, MiniMax 2.6) and let Brian pick favourites.
- Atlas 3D worlds (closed by Brian 2026-12-22 after test 2: city 4.3, valley 4.6, but small play space and slow to make; Evenfall v2 beat it at no cost). Kept only for reference: if a game needs a walkable 3D place, first try the light version (`world.html?version=light`) on the laptop, then a mid-size cut of the sharp one; for commercial use, make it with paid credit.
- Atlas scenes, from test 2 (2026-12-22): wet streets lose their neon reflections in a splat; a game would add them back with a cheap shiny floor layer or painted-on glow decals. Lantern strings and cables could be added as simple 3D lines. Distant mountains could be a separate painted sky backdrop at full resolution.
- Sprite follow-ups (2026-12-23): a true running animation for drawn units (they walk fast now); a second attack per unit; an archer; a bigger one-on-one attack view for the anime units; the sideways walk frames redrawn as eight real steps.
- Strike, if the integrated version wins (2026-12-23): let the enemy's attacks use the same idea (parry on the beat); a party where each hero owns one instrument of the band; a longer combo that walks through a whole chorus; a calibration step for wireless headphones (they add a delay the page can only warn about).
- Sprite character design (Brian's scores, 2026-12-23): the smooth mage's face has little personality and the swordswoman could be more appealing. Pick from several reference pictures (about $0.05 to $0.07 each) before any animation is drawn, since every frame copies the reference.
- Animal follow-ups (2026-12-23): a real eight-step elephant walk; patterns that reach the face on heavily marked individuals; a second attack per animal; a sideways-lying and a sleeping idle for the zoo screens.
- Animal fight, the last bit of "very minorly unnatural" (Brian, 2026-12-23): waiting animals could react to a near miss or a knockout, circle, or growl instead of standing in place.
- (Built 2026-12-23, scored 4.7) Animal battlefield, make the fight readable (Brian, 2026-12-23: "it's just chaos and I can't really tell what's going on"): slower blows, fewer at once, one spotlit exchange at a time, damage numbers only on big hits, names only when they matter. Also a heavy pattern that reaches the face, since Duke "looks a bit off".
- Animals in the smooth finish for the whole cast: it scored 4.9 against 4.6 on the cheetah; the other four are untested in it.
- Rhythm fight follow-ups (2026-12-23): give the Spark and the Guardian their own body shapes (they share figures with the Marksman and the Striker, so only color tells them apart); let a party's line-up change how the full burst looks or what it is worth; a drawn backdrop for fight one, whose field is plain next to the other two; boss moves tied to a certain bar of the song; progression between fights.
- If jobs return (2026-12-23): automatic jobs did not change how Brian played. Test jobs that change the notes in their lane or ask for a choice during the song.

## Strike
- From Brian after version I (2026-12-24): "several different characters, each with multiple different attacks and songs to avoid repetition fatigue"; "unlocking new combos throughout a run if this were a run based game".
- A different finisher depending on which attack set it off (Brian, 2026-12-24: "This seems costly as it balloons the number of moves we need"). A cheaper cut: same move, different last blow.
- Version J with the combos drawn from a deck you build during a run, instead of a fixed order.
- Strike and the rhythm idle RPG pitch are now in "a similar space" (Brian, 2026-12-24). If both live on, the strongest parts to carry over from Strike are the choreographed finishers and the drop that has to be earned *(my read)*.
- Longer or second groove phrases in the song itself, so a player who misses hears new music instead of a dressed-up repeat (needs new song material, out of scope for the polish).
- The enemy's spells land on the beat with a note of the song, so her turn belongs to the music too.

## Zoo
- Jobs, facilities and resources: animals work in the zoo between fights (Brian wants to try this later).
- The book of animals carries over between runs, so discovering all thirty becomes a goal across runs.
- Animals grow or age over a run, so an old favourite has to be replaced or bred on.
- Brew with two animals from the zoo as parents instead of one parent and a hand.
- Tell a player which trait would turn a brew they almost have into something new, as a hint they can buy or earn.
- Rare looks (an all-white or all-black coat) as a reason to keep breeding a strong line.

Planet reveal, out of scope for the test:
- Common worlds could share a small pool of clips by type, tinted to the globe, so every reveal has a second of ground footage.
- A world could change after you settle it, and its postcard with it.
- A second survey, years later, that finds one more trait on a world you thought you knew.
- One clip for each common world, and its own song for each rare world (Brian wanted "a little more" from the common ones). About $10.

Space 4X, out of scope for the test (left out by the design sheet): fighting, a tech tree, diplomacy, buildings, more rivals, other maps, anything kept between games. The orbiting planets idea is also set aside, not dropped.
- Its own clips for Threshold and Vigil, which borrow Aurelune's gate and Skadi's lights (about $2).
- More than one legendary whenever a rival is on the map: in Brian's game the rival took the only one.


Orbit, out of scope for the combat toy:
- Let the player choose what a planet aims at (outermost, weakest, the one that just fired) as something to research.
- Two planets that cross the firing line together could combine their shots, so lap times that line up become a build.
- A stance between fights: turn the whole system so the slow cannon fires first.
- A ring that costs something (heat near the star, cold far out), so the best ring for a fight is not always the best for the city.
- In real time with pause: pause by itself the first time each job is used.
- Planet identity you can read at a glance (Brian): colour themes by build (red planets tend to be fire), and effects on a planet that show what its buildings changed, the way an enemy board in The Bazaar can be sized up quickly.
- One shared health bar for each system instead of planets going dark (Brian's first lean, softened after version C). Worth a side by side if fights turn out to snowball.
- Fights that end in a partial victory, on the map, without leaving it (Brian).

Party (`party.html`), out of scope for the test:
- A map of fights to choose between, elites and shops.
- Positioning: a front and a back row, so an attack or a guard depends on where people stand.
- A guard that answers back: a perfect guard starts a short counter string.
- Two heroes sharing one string, each pressing for their own blows.
- Enemies that bend the string you know: a frost that slows it, a parry that asks for one more press.
- The more dangerous the string, the faster or stranger its rhythm, as a cursed reward.

Party, after act one (2026-12-24), not built (a mechanic for each hero, more acts and a third hero came with `roguelike.html`):
- Co-op, one hero each.
- A harder setting for players who never miss: enemy strings with a late last blow, two enemies attacking as one.
- An easier setting for people who land two thirds: a miss skips one blow instead of ending the attack.
- Enemies that answer a habit (one that punishes the same attack twice).
- A view from behind the hero; something kept between runs.

## System
Out of scope for the wandering system (2026-12-24):
- Real time on the map with pause, now that both systems move as one piece.
- Something worth buying late in a game: a fourth building that changes a planet's job, or moons that carry one more.
- Rings with a nature (hot inside, cold outside) that suit some planets, so the best ring is not only about speed and danger.
- Planets that remember: fights survived, planets put out, a name you give it.
- A second rival, so the rich middle is fought over from three sides.
- Planet pairs that do something together when they share an edge.
- Kickoff list, not built: technology tree, population, gates, more than one job per planet, anything kept between games.

## Grid 3D
Out of scope for the first study (`grid.html`), kept for later.
- A third enemy: a leaper that ignores the ground between, or a shooter that makes the columns matter for them too.
- A second hunt with a different board, or one that must be held for a number of time units.
- Fighters gaining skills between hunts; two chosen from three.
- Bosses with parts to hit and a turn that is more than one marker on the timeline.
- More delayed and reaction skills, so two fighters' markers can be lined up on purpose.
- Royal Squad's family layer on top.
### From the open galaxy
- Saving a game and coming back to it. A game is about 35 minutes.
- Rivals that talk: a word when they pass you, and a price for peace.
- More than one player star class to start from.
- Legendary worlds that answer each other when both are in one system.

### From the open galaxy, second version
- Do buildings earn their place? A version with only planets, people and technologies, side by side, would answer it.
- A capital that can be put under siege in the last years.
- Probes with a second job (a decoy, a watch post), once their first one is clear.
- Stages for a planet's people: a new trait line at five and ten people, as he described for some planets.

### From the open galaxy, fourth version
- **OPEN QUESTION (Brian, 2026-12-25): should planets keep fixed identities, or be made anew each game?** Fixed ones give "very strong identity and thematic resonance for the Legendary/unique bonuses especially", but it "reduces game to game variance pretty meaningfully". He is "kind of torn on it, but I do like the identities". Nothing decided, nothing built. The ways on the table:
  1. Fixed identities and a larger library: "The solve may just be a larger clip and planet library (300 worlds?) so that you less frequently run into the same ones". A game uses 71 of today's 111 worlds, so 300 give about four games before repeats must come. Very roughly $75 to $100 in clips at this batch's prices, and the site has no room for them until the clips are smaller or kept elsewhere (914 MB of about 1 GB used).
  2. Wholly random planets: the most variety, but each clip was drawn for one planet's globe, colours and trait, so footage would often not fit, and nobody could hope for or recognise "the one with the Eclipse".
  3. A middle way *(Claude's)*: legendary worlds stay fixed; common and rare ones keep name, look and filmed trait and roll the other one each game. No new clips, but more balance work, and players must read a planet again instead of knowing it.
- **Solved 2026-12-28 with way 3 below, within two places of the prey: chasing was the fastest way to travel** (Brian, 2026-12-25; then no change: "I can just not abuse this"). A system moves about 30% faster than the quicker of the two while it chases an enemy, which it needs, or it "could never catch them in most cases". But then "the fastest way to move around is technically to click on enemies and chase them if they are in the direction you want to go, instead of clicking the actual location you want". His two solves, with his own doubts:
  1. While chasing, no other order for the system for X years or until the fight. "Don't love this, what if you discover something nearby while chasing?"
  2. Enemy systems are only visible within a sight range, so there is not always somebody to chase in the right direction. "Greatly mitigates the problem but doesn't totally solve it, and also makes the game feel more lonely."
  3. *(my suggestion)* The extra speed only starts close to the enemy, within a few years' flight. It still closes the gap at the end and a chase can be dropped at any time, but crossing the map by chasing is no faster than flying. Its doubt: catching somebody far away takes longer, so measure how many chases still end in a fight.
- Brian: "Could have combined traits/set bonuses, like having 2 water and 2 fire means you also get 2 Steam, etc.." (his backlog, 2026-12-25).
- A different world at the Heart each game; now it is always the same one.
- The site is near its 1 GB limit: make older clips smaller before the next batch.
- **Stranger worlds** (Brian, 2026-12-25: most worlds show something from Earth, "a few for some novelty could be interesting"; costs clips, so it waits for his picks and a budget). *(my concepts)* Few, only Rares and Legendaries: one familiar thing doing something impossible.
  - The bar is Phaedra. Brian: "the wings of fire concept was visually awesome to see the clip/art for, and the legendary output of reviving a planet was a "holy shit that's OP" moment". So the power does exactly what the picture shows.
  - The bar for a Rare is Mirage. Brian on Mirage and Phaedra: "both are great examples of how to make something cool for their rarity level. A Thousand Suns was visually awesome".
  - One theme through a whole world is Calypso. Brian: "In this case all 3 effects shared a visual and gameplay theme, beautiful." One sea of flowers in three pictures (petals on the tide, petals pulled under, the giant flower opening), and three traits about growing and giving back (Food and Prestige, mending, a reward for every new life). A new legendary world starts from one theme, then gets its three traits.
  - *The Standing Sea:* an ocean that has risen into walls with a dry road between them. Its power: your outermost planet cannot be hit for the first seconds of a fight.
  - *The Hollow World:* a planet cracked open, a second small sun and a city of light inside. Its power: it can hold a second building.
  - *The Folding World:* the land creases and folds over itself like paper. Its power: your innermost and outermost planets count as neighbours.
  - *The Stopped World:* an explosion frozen halfway, its pieces hanging still. Its power: when a planet of yours would go dark, the enemy stands still for two seconds.
  - *The Mirror:* a sea so still that another planet looks back out of it. Its power: it copies the rare trait of the planet beside it.
  - *The Loom:* threads of light strung from the ground to the moon, weaving. Its power: every element you have counts for one planet more.

### From the open galaxy, third version
- Answers to a lead that were not built: score won in stages (a prize in years 30, 60 and 90), an earlier end once somebody cannot be caught, a hidden goal for each player, help for those who trail beyond cheaper prices, a last age with rules of its own. The Final Trial was turned down by Brian.
- Saving a game: at four rivals and 90 years it is about an hour.
- Rivals that act together against the leader and say so on the map, not only in a message.
- Lightfast *(from its build)*: a saint's own finisher each (only Sunniva has one now); a bigger enemy made of a whole organ; the rose window losing panes as saints fall.

### To improve in the open galaxy, fourth version
- **Elite raider camps.** Brian, 2026-12-25: "Elite raider camps with large resource rewards. Tougher fights to leverage your combat power on". Fourth open galaxy. Today a camp is always measured against the middle one of all systems (about half of what would make an even fight), so a strong fighting build gains little from being far ahead; elites would be measured above it.
- **Raising a planet's rarity.** Brian, 2026-12-25: "Have a rare way to increase a planets rarity, no new clips required, but set effects for upgrading a planet to match now being Rare or Legendary (can't upgrade a legendary). Ideally would require a Legendary unique for every planet, which could be too difficult design wise, only upgrading one rank would also be fine". Fourth open galaxy. For scale: today that would be 74 rare versions of common worlds, and 95 unique traits if every common and rare world could become legendary; one rank up needs 74 rare traits and 21 unique ones.
- **Teaching the rivals from Brian's own thinking.** Brian, 2026-12-25: "Idea for training a stronger enemy AI: present me with a screenshot and description of gamestate, then ask me what my thoughts and approach to the situation would be." Tuning weights is at its end (`DECISIONS.md`), so this is the next way to better rivals. Each answer becomes a rule in words, then in code, and counts only if it wins against today's rivals (more than 40% in duels of two against three). First set: `RIVALS-questions.md`. **Done, 2026-12-26:** five rules are in (fighting first late only on Fierce), three dropped (`RIVALS-answers.md`, parts 5 and 6).
- **Burn that ramps.** Brian, 2026-12-28: "In general while it makes sense Burn falls off, I want it to be a ramping damage source over the course of the fight in most cases, I think that is just more intuitive." For his examination of each type. Today Burn fades as fast as a steady attacker adds it: in his fight of year 58.9 his Burn on the Cael stopped growing after six seconds and their mending held it, while theirs on him never faded (Kharon) and grew a hundredfold in ten (`DECISIONS.md`, "Brian's game of year 33 to 90").
- **Strikes shared between the two outermost planets.** Brian, 2026-12-28: "I'm definitely considering changing the rule that all attacks hit the outermost planet, I think it makes things very snowbally, might go to something like 67/33% or 50/50% for the two outermost." With it, the all-or-nothing endings: his fights with the Cael ended 100% to 0% or 0% to 91% with one technology enough to turn them, and in 20,000 computer-played trial fights the winner kept 90% of its Health on average. Kickoff 33 puts that number into every balance run.
- **What the forecast says of a fight on an edge.** "It could go either way, and they look a little stronger" stood before a fight that ended 0% to 91%. Since such fights end all or nothing, the words could say so *(design room)*. Not asked for.
- **A rival that crosses the map for the leader.** In Brian's Prestige win of 2026-12-28 the Cael were six times his Strength from year 76, a fight would have decided the game for them, and they never came: he stood 10 to 12 years away and rivals begin no chase over seven. He saw it himself ("Could have lost if the Cael [...] had decided to come after me"). Whether Fierce should make that trip late in the game is his to say; today the edge of the map is safe by one number *(design room)*. **Decided 2026-12-28:** the limit goes late in the game (Kickoff 36). **Built 2026-12-29.**
- **Something to buy after year 75.** The rivals end with thousands of Energy because every planet has its building and the good worlds are gone (`RIVALS-answers.md`, part 5).
- **Capital specialization depth.** Brian, 2026-12-25: "Right now the system is simple and the correct choice is usually to take the resource you have the least generation of, which is the opposite of what we want from a specialization system".
- **Smarter rivals instead of bonuses.** Brian, 2026-12-25: "The difficulty bonuses given to computers on the hardest level slingshot them so far ahead on economy/prestige that the only way to win is as a player is to get a stronger combat build and run around fighting them. I don't want to act right now because I think it is winnable as a player so I don't want to make it easier, but longterm we need to invest in making the enemy AI smarter so we don't have to give artificial bonuses". Today on Fierce: 35% more Energy, Science and Prestige at the start, 110% more from year 60, and prices 25% lower.
- **Fighting power that is too sharp** (Brian, 2026-12-25, his words in `DECISIONS.md`; target for now: the best late build about 30 times a system that is doing fine, not over 100). Measured in the design room on his own year-78 system against the Prestige leader, rebuilt from his screenshot *(Claude's numbers and options; nothing built)*:
  - Plain strikes a second were only 1.7 times theirs. Echo and Charge made that 18 times more damage (2.7 times for the rival); Burn, Mending and Armour, worked out from each multiplied strike, 4 times more again (1.9 for the rival). Technologies took the shown Strength from 23 times theirs to 98 with five fitting ones and about 600 with twelve.
  - The Heart's "each pair or four of a kind counts for more" was worth about 2.6 times by itself, moons 2.2 times, people at 20% each about 1.5 times. With every legendary rule and technology taken away he was still 4.6 times as strong.
  - Staying alive is the sharper half: without technologies his hits could be divided by 15 and theirs multiplied by 142, and he would still win. Mending grows with his own multiplied strikes.
  - The shown Strength misjudges some combinations: it gives Corvane's rule more than double, and taking the rule away hardly changes the real fight.
  - Options: (1) an Echo is a plain copy, so its Burn, Mending and Armour come from the plain strike; (2) a planet answers one Echo between its own strikes; (3) a ceiling on Mending, a share of a planet's Health each second; (4) people add to earning and Health but not to Strike, and Hestia's unique trait becomes "people also add to strikes"; (5) an element's technologies add up in one line instead of each multiplying another step; (6) defence that pays: the Prestige lost depends on how badly a fight was lost. Tried on his build with five technologies (hits could be divided by 68, theirs multiplied by 308): option 1 alone 30 and 149, option 2 alone 24 and 164, both 14 and 73. A principle under all of it: keywords add, only legendary worlds multiply.
- **Three things that could go** *(Claude's, asked for by Brian, who wants no subtraction pass now)*: moons as their own system (their use, a second element for a planet, could be one choice of whatever replaces buildings); the four all-purpose fighting technologies (Hardened Crust, Siege Craft, Ambush, Slingshot, the four least chosen); wrecks.
- **Prestige as a way to win.** Brian, 2026-12-25 (`RIVALS-answers.md`): "Winning off planets that produce prestige late game I do not think is a very viable strategy currently (we should probably do something about this)"; "I would never build a Prestige system (we should address this and buff Prestige set bonuses)"; and late in a game "occasionally high Prestige payoff planets (we probably need to design more of these)". He never opens on a Prestige planet, "I still think we should offer them though".
- **Something to spend Energy on late.** Brian, 2026-12-25: "We should probably have some additional late game thing to spend Energy on, Science and Food automatically scale in power the stronger your build is, Energy doesn't and you can actually run out of things to do for value."
- **A bigger game.** Brian, 2026-12-25: "a larger library of planets (and clips as a result) and a larger map, as well as settings options for number of opponents and map size." *(Claude's note)*: by his own play, common worlds stop mattering from the middle of a game, so new worlds could lean towards rare and legendary ones.
- **The capital's calling:** two designs are left for a brainstorm of their own, The Seventh Planet and The Charter (Brian, 2026-12-25). *(Claude's flag)*: Warlord is a weaker Field of Trophies (Valdris), Nursery is close to The Great Flowering (Calypso) and The Seventh Planet is The Twin (Gemina) for one trait, which blurs "only legendary worlds break rules".
- **Buildings should not make planets dearer.** Brian, 2026-12-26: "that does seem off, lets note that as something to change." Today's rule makes the right play to build nothing until the planets are final (the rivals session, `RIVALS-answers.md` part 5: "a rival that buys buildings first can never pay for the legendary").
- **More good worlds on the table, a bigger galaxy.** Brian, 2026-12-26, the most valuable thing to address, on hold until the question of selling a game with the clips is answered. *(Claude's note)*: by year 60 a game holds about 13 rare and legendary worlds for about 30 planets; about 20 would let every system get down to two commons. A game uses 6 of the 15 legendary worlds besides the Heart, 12 of the 21 rare ones and 57 of the 74 common ones, so a richer mix or a somewhat bigger map can be tried from the worlds that exist, with no new clips, at the price of seeing the same good worlds more often from game to game.
- **A moon that raises a planet's rarity.** Kelly's pitch, relayed by Brian, 2026-12-26: "It should be another type of moon that gives the planet +1 rarity level." It joins Brian's "Raising a planet's rarity" above. *(Claude's note)*: it would add good worlds to a game without new clips, which is what the rivals session found missing, and it extends moons instead of adding a system. Open: what one level up gives (Health and a trait of rare strength are simple; a rare world made legendary would need a unique trait written for each of the 21).

- **A log of a whole game.** Brian, 2026-12-26: "Should we add a button at the end of the game to upload a log of the entire game so you can see and study all of my decisions and their context?" *(Claude's answer)*: yes. A button on the end page that saves or shares one small file: the game as it stood at each of his decisions (it already keeps itself as plain facts and remakes the map from its number) and what he chose. No server, no account. With it the rivals' rules can be asked what they would have bought in his place at every purchase, which names the rules they are missing; and Kelly's games show where a new player stalls. Not built.
- **The rings after dust, on a phone.** Brian, 2026-12-26: "I initially liked the colored rings showing dust reveal locations, but they over cluttered and drowned out other information when I zoomed out (this was played on mobile)". *(Claude, from the code)*: on a phone a ring only leaves when its place is pressed, it never shrinks with the map, and its pink is almost The Vanth's. Proposed: rings only for a few seconds after "Show me", then a small mark in a colour no rival has, gone once the place is surveyed or pressed. Not built.
- **Dearer rare and legendary worlds.** Brian, 2026-12-26: "We should increase the cost of Rares and Legendaries. I have not been highly prioritizing Energy planets yet im able to go around and purchase all the most expensive planets, that shouldn't be the case". Measured in the design room (`DECISIONS.md`, "Dearer rare and legendary worlds"): a Fierce rival spends a sixth of its Energy on them. Three shapes: a plain raise; a price that climbs with the legendary worlds already held; a price that climbs with the years. Settled by Brian on 2026-12-27: rare 20% dearer, legendary 40%, and no price that climbs with the legendary worlds held ("I do not like the rule of legendaries increasing the price of subsequent ones"). "Buildings should not make planets dearer" stays open beside it.

## Around the game, for a release of the open galaxy (2026-12-27, design room)
Brian means to ship it on Steam and mobile. He asked how easy several languages would be and what else around the game Claude could carry: "Great, let's make sure to record these opportunities." None of this is built. *(The list and the sizes are Claude's.)*
- **Several languages.** Translating is quick. The work is once: gather the roughly 600 phrases, spread over eight files, into one table per language; rewrite the 15 or so places where code builds a sentence in English word order; check every language's fit on the phone cards; load lettering for Chinese, Japanese, Korean and Russian; have the check fail when a phrase lacks a translation. A native speaker should read the store page and the key terms of each language before launch. No voices and no words inside the clips, which makes this game cheaper than most. First languages by Steam's own survey: Simplified Chinese, then Spanish; Russian is third on Steam.
- **Settings.** Sound levels, game speed, text size, language, reduced motion. (Brian: "Settings is probably another one".)
- **Accessibility.** A colour-blind-safe option first, since the five elements are told apart by colour.
- **Tutorial and an encyclopedia in the game.** The planet library already reads the game's data.
- **Achievements, statistics, a history of games played.**
- **A daily galaxy.** Every map comes from a number, so everyone can be given the same map for a day.
- **Saves that survive an update, cloud saves, controller and Steam Deck.**
- **Store writing.** Page text, patch notes, press kit, the answers to Steam's questions on AI-made content, first drafts of a privacy policy for a lawyer to check.
- **Trailer footage.** The scripts that film the game for the check can film for a trailer.
- **Key art.** Brian, on Claude calling this a weak spot: "I disagree you are weak here." Steam allows AI-made capsule art if it is declared, and this game declares its clips anyway. Make many candidates and let Brian and Kelly choose.
- **Balance after launch.** Game logs and simulated games measure a change before it ships.
- **Player feedback in any language.** Read reviews and reports, sort them, draft replies for Brian to send.
- **How it is sold on phones** *(Claude's proposal, the call is Brian's and Kelly's)*: free to start with one purchase for the whole game, the free part the same as the Steam demo.
- Not Claude's: opening accounts, paying fees, judging fun, holding a real iPhone.
- **Buildings stop making worlds dearer, and buildings a little stronger.** Brian, 2026-12-28: "I want to remove the rule that buying buildings increases the cost of planets, though it will require some economy retuning that I don't want to have to do this moment"; and "I think buildings are a bit undertuned, but not sure how much." Measured in the design room (`DECISIONS.md`, "Buildings against worlds"): for the same Energy a building adds about four tenths of what a world adds, and in the game he won his buildings cost about as much again in dearer worlds as they cost to build. Waits for his word; the retune can be measured in a scratch copy first.

- **The Registry's four games, if they are picked up again** *(Claude's notes)*: more than one terminal and yard, so a second night is a new place; Reyes's answers changing with how loudly she came in; the other two spies waiting by the car for the yard; his gift used by whoever holds it on the next night.
- **The showdown as a locked-in sequence** (Brian, 2026-12-28, after the Registry card game): "you would lock in all 3/5 cards you wanted to play in sequence at once, then have them all be revealed against your opponents in a more cinematic sequence". He also liked "reacting to what happened and changing my choices". And: "if we are going to go the card route, we should make a deeper card combat system than this."
- **Seduction as "an all or nothing thing"**, not one of three card plays (Brian, 2026-12-28).
- **The Registry's squad fight, if it is picked up again** (Brian, 2026-12-29): reaching the target unseen should not bring Hollis by itself ("I felt cheated"); figures made again at the castle's detail with heads of the right size ("bobblehead figures", "low fidelity"); not fewer turns, but polish and real stakes; not every mission a rescue: "ways to get someone out beforehand, and other reasons to fight".
- **Open galaxy 4: a technology that only adds damage shown as a loss of Strength** (Brian, 2026-12-29: "Lets make a note about the Flashover case, definitely not ideal to be representing a raw power up as power down."). On Kelly's system Flashover ended fights sooner, and against a rival holding Calder (strikes harder for every planet it has lost) he won with 56% of his Health left instead of all of it; the Strength number read that as −76. Open: what the card says of such a technology, and whether Strength should count a faster win for anything. See `DECISIONS.md`, "Notes from watching Kelly play".
- **The Registry's operation, if it is picked up again** *(Claude's notes)*: a second place to fight in; a walk-out that does not cost one of the two nights, since it has no fight; something worth doing with days left over; watchers with more than one face.
- **Legendary planets with effects of their own in the 3D fight** (Brian, 2026-12-30: "We could give legendary planets unique VFX in combat where applicable. For example, Orpheon [...] could have beams of energy showing from the inner planets charging the outermost one before it fires. Similarly, Ondine, which makes your burn heal, could have a steam-like effect on your planets. These are examples. I'll want to keep refining and finding new ways to increase the visual spectacle in this 3D combat where we can."). Checked against the game: Orpheon's Spire gives your outermost planet 30% of all others' Strike, Ondine's Opened Sea lets your Burn mend you. *Claude's list for the others:* seen at a moment: Mirador (blows on your outermost thrown back), Phaedra (the first planet lost bursts back to life), Argent (Charge jumping on inward), Kharon (Burn that never dies down), Morrow (Echoes reaching one planet further), Corvane (an Echo setting off a charged strike), Aurelune (all planets linked). Only stronger, so a steady look instead of a moment: Valdris, Eldrane, Celestine, Perenna, Hestia, Nivane. Nothing in a fight to show with their Unique: Calypso, Thetis, Proserpine, Isolde, Nereid, Gemina, Cynosure; their strikes could still look their own. *Built 2026-12-30: Orpheon, Ondine, Phaedra, Mirador, Argent (`fight-legends.html`).* **The whole list of what the 3D fight does not show yet, with how often each comes up, hours and my order:** `DECISIONS.md`, "Every fight on the 3D stage, built" (kickoff 80, 2027-01-02). **Built for all of them on 2027-01-02.**
- **Swordswoman, if the video route passes** *(Claude's notes)*: looser, longer cloth and loose hair made into her model, since she has only a tight bun and one cloak; a face that moves.
- **Smaller moves** *(Claude's note, not tried)*: two thirds of a move's file is cloak and hair worked out beforehand. Worked out on the player's machine instead, a move would be about 30 to 60 KB at 30 pictures a second; the risk is cloth that goes through her at the fast cuts.
- **A bank of reactions** *(Claude's note)*: the robot's falls as named pieces (folds at the waist, goes to its knees, thrown on its back, spun aside) that take the blow's place, direction and force, so that an attack picks one and nobody writes one per attack.

## From the swordswoman's playable fight (2027-01-02)
- **A block or a dodge** *(Claude's note)*: the robot's wind-up already reads; nothing answers it yet.
- **The robot takes a blow on its own blade** *(Claude's note)*: today swords never meet.
- **Two enemies at once** *(Claude's note)*: nobody knows yet whom she turns to.
