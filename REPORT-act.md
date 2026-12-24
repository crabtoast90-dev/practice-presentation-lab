# Report: timed-press roguelike, act one (2026-12-24)
Page: https://crabtoast90-dev.github.io/practice-presentation-lab/act.html. Cost $0.31 of $10. `party.html` is unchanged.

**The questions:** is a run fun, does a second run feel different from the first, and does the fight stay dangerous for someone who is good at it? The first two are Brian's to answer.

**Answered (Dec 24, 2026): fun 4.4. A second run with another hero felt different.** His notes led to the three-act version, `roguelike.html`.

## The cues
For every blow the fighter coils back in its own wind-up drawing, the camera creeps in on them, and a sound rises. Then the blade's trail (or the fireball, or the knife) visibly travels and touches the target exactly on the press, where the sound also peaks (within 6 ms). Enemy blows work the same way. The closing box stays.

## The resource
Focus, 0 to 6 for each hero. Every landed press of a quick attack gives 1, a guard 1, a perfect guard 2. A heavy costs 3, a special 2.

## The fight
A guard halves a blow; a perfect guard takes nothing and strikes back. Cutpurses, the Captain and the boss attack in strings of three or four. A huge blow is announced a turn ahead in red with its damage; landing a heavy in full, or killing them, stops it. Later enemies come three and four at a time and act sooner. No enemy gained health to be more dangerous. Finishers appear only at the boss.

## The map and stops
Twelve steps, six fights on every road: fight, stop, fight, campfire or shop, the second hero, fight, stop, elite or ordinary fight, stop, fight, campfire, boss. **Shop:** two attacks, two Relics, a meal. **Chest:** one of three. **Campfire:** rest for half your health, or train one attack until you land it. **Event:** six of them, each a trade. **Elite:** an attack, a Relic and gold. **Boss:** an attack to learn and try in the yard.

## Attacks (found ones marked +)
- **Aldric.** Twin Cut (quick): two steady cuts. Ringing Blow + (quick): a perfect press breaks armour, 25% more damage all fight. Shieldsplitter (heavy): cuts through armour. Long March + (heavy): six blows, each stronger than the last. Bulwark Blow + (heavy): land it all and the next blow on the party is blocked. Shield Bash (special): land it all and they lose a turn. Banner Call + (special): land it all and everyone gains 2 Focus.
- **Wren.** Twin Fangs (quick): two fast stabs. Needle + (quick): a perfect press does double. Flurry (heavy): cuts through armour. Splinter Dance + (heavy): land it all and half the damage hits everyone else. Fan of Knives (special): hits every enemy. Cutthroat + (special): double damage under half health. Shadowstep + (special): land it all and she acts again, once a turn.
- **Odile.** Ember (quick): a spark, then a late one. Spark + (quick): each perfect press sets them on fire. Meteor (heavy): burns through armour. Soul Flare + (heavy): each perfect press gives back 1 Focus. Hearthlight (special): heals the party. Ember Rain + (special): fire on every enemy. Kindle + (special): land it all and they burn for three turns.

## Relics
Whetstone: perfect presses hit 30% harder. Ember Coal: each hero's first full attack in a fight sets fire. Iron Thimble: guards give 1 more Focus. Duelist's Bell: counters hit 60% harder. Red Thread: every kill heals everyone 6. Full Purse: fights pay half as much again. Quicksilver Vial: start fights with 3 more Focus. Marching Drum: attacks of five presses or more hit 40% harder. Warden's Key: stunned enemies take double. Phoenix Feather: once a run, a falling hero stands up. **Risks:** Glass Needle: 45% more damage, windows a quarter tighter. Razor Ring: perfect presses hit twice as hard, windows a fifth tighter.

## Warning signs (`BALANCE-act.md`, 400 runs per hero and player)

| Player | Runs won | Enemies attack per fight | Health lost per fight |
|---|---|---|---|
| Never misses (half the presses perfect) | 99% | 3.0 times | 10% |
| Lands 88% | 62% | 4.6 times | 25% |
| Lands two thirds | 1% | 6.5 times | 44% |
| Lands half | 0% | 8.0 times | 66% |

- **Danger:** a good player now loses about four runs in ten, mostly to the boss (it wins a third of the time). Last time that player almost never lost. The ends of the scale are weak: a player who never misses is still safe, and one who lands two thirds almost never wins, usually falling in the third or fourth fight.
- **The resource:** for a player who never misses, options were about equal on 75% of Aldric's turns, 48% of Wren's, 33% of Odile's (96, 75 and 43 last time). For the 88% player: 64, 44 and 22%. Aldric is still too flat.
- **Sameness:** two runs with the same starting hero share 23% of what they found. No reward is always right: the best add 10 to 12 points to the chance of winning (Phoenix Feather, Bulwark Blow, Red Thread, Ember Rain). Glass Needle costs an 88% player 12 points. Preferring Relics wins 65%, preferring attacks 57%. Always training instead of resting wins only 34%.
- **Length:** 0.9 minutes a fight and about 9 for the act, assuming 20 seconds a stop and quick choices. A first run will take longer.
- **Changed because of these:** heavies and specials hit harder and quick attacks a little less, since building was as good as spending; found attacks raised and three Relics lowered, since Relics were plainly the better pick; enemy blows raised at the end of the act and lowered at the start.

## A core mechanic for each hero (proposals, not built)
- **Aldric, Debt.** Every blow he guards is stored in his shield, and his next heavy gives it all back. He wants to be attacked, and to guard well.
- **Wren, Streak.** Perfect presses in a row, across turns, raise her damage. A miss or an unguarded blow drops it. She can cash it in for another turn.
- **Odile, Embers.** Each late press she lands leaves an ember in the air, up to four. Her next spell spends them all: they burn, burst or heal depending on the spell.

## The fresh reviewers (recordings and stills only)
- **When to press,** shown strips with the closing box hidden and no sound: the first read the fire well but the blades late, because the body arrived and the weapon did not. The blade trail came from that. A second fresh reviewer then named the right frame for all nine blows.
- **What it would pick:** real choices were the hero, the second hero, the shop and the reward. It called resting at full health and the biggest attack at training obvious. Most exciting: Razor Ring, then Soul Flare. Dullest: Red Thread (the numbers say it is one of the best).
- **Fixed from its notes:** enemy plans show their damage, every miss says why, a failed attempt to stop a wind-up says so, names no longer overlap on a phone, Focus is labelled there, the second hero says which attack they bring, training no longer shows a false health number.

## Not checked
Whether the timing feels right in the hands, how the rising sounds sit with the music, whether the act is fun, and speed on a real phone. The automatic check played whole runs with real presses, won and lost, with all three heroes, on laptop and phone sizes.
