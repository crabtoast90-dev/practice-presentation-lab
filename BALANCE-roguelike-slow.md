# The three acts, slower progression: what the automatic players found

Written by `npm run roguelike-sim` (150 runs per starting hero and player). These numbers show where the game may be hollow or unfair. They do not show that it is fun, and no script can feel the timing.

## Danger

| Player | Act one beaten | Act two beaten | Whole run won | Starting as Aldric | Starting as Wren | Starting as Odile | Starting as Fenn | Starting as Bram | Starting as Isolde |
|---|---|---|---|---|---|---|---|---|---|
| Never misses, every press perfect | 100% | 100% | 100% | 100% then 100% | 100% then 100% | 100% then 100% | 100% then 100% | 100% then 100% | 100% then 100% |
| Never misses, half the presses perfect | 100% | 99% | 97% | 99% then 96% | 100% then 95% | 100% then 95% | 100% then 98% | 100% then 99% | 100% then 99% |
| Lands 88% | 93% | 75% | 45% | 95% then 41% | 89% then 41% | 92% then 35% | 93% then 41% | 93% then 57% | 93% then 54% |
| Lands two thirds | 35% | 3% | 0% | 33% then 0% | 27% then 0% | 27% then 0% | 40% then 0% | 53% then 3% | 29% then 0% |
| Lands half | 2% | 1% | 0% | 4% then 0% | 0% then 0% | 0% then 0% | 4% then 0% | 0% then 0% | 4% then 0% |

The hero columns read: act one beaten, then the whole run won.

Fight by fight, for the player who lands 88%:

| Fight | Won | Health lost | Hero turns | Enemies attack | Minutes |
|---|---|---|---|---|---|
| Act 1, first half | 100% | 10% | 3.7 | 2.6 | 0.6 |
| Act 1, second half | 100% | 9% | 5.2 | 3.8 | 0.9 |
| Act 1, elites | 100% | 10% | 4.9 | 2.7 | 0.8 |
| Act 1, from events | 100% | 13% | 3.1 | 2.6 | 0.5 |
| Act 1, boss | 93% | 26% | 5.5 | 4.2 | 1.0 |
| Act 2, first half | 100% | 11% | 5.0 | 2.8 | 0.8 |
| Act 2, second half | 95% | 11% | 6.0 | 4.2 | 1.0 |
| Act 2, elites | 99% | 11% | 6.2 | 3.3 | 1.0 |
| Act 2, from events | 100% | 2% | 3.9 | 1.2 | 0.6 |
| Act 2, boss | 93% | 20% | 7.3 | 4.4 | 1.3 |
| Act 3, first half | 99% | 14% | 5.2 | 3.3 | 0.9 |
| Act 3, second half | 91% | 14% | 5.7 | 4.4 | 1.0 |
| Act 3, elites | 98% | 13% | 6.3 | 3.1 | 1.1 |
| Act 3, from events | 99% | 7% | 3.7 | 2.5 | 0.6 |
| Act 3, boss | 77% | 33% | 7.1 | 5.1 | 1.4 |

Which enemies end runs (88% player): Ash Hound + The Hollow King + Veiled Seer 13%, Masked Duelist + The Ashen Queen + Veiled Seer 12%, Thorn Witch + The Antler King + Mire Stalker 7%, Cutpurse + The War Drummer + Cutpurse 7%, Quickshot + The Red Warden + Mender 6%, Old Stump + Thorn Witch + Old Stump + Bone Wisp 5%, Gargoyle + Cinder Knight + Gargoyle + Veiled Seer 4%, Cinder Knight + Gargoyle + Masked Duelist + Veiled Seer 3%.

## Focus

Act one's first version let the 88% player spend Focus on 55% of turns, and Brian said that was too often. Now: 25% of turns spend it, and something could be bought on 53% of turns.

At hero turns from whole runs, every usable attack was tried and the rest of the fight played out many times from each. "About equal" means the best two are within what a player could never notice. Bram pays with health, so he is left out.

| Player | Turns measured | Only one attack usable | About equal | Best to build | Something was affordable but building was best |
|---|---|---|---|---|---|
| Never misses, half the presses perfect | 656 | 37% | 53% | 46% | 34% |
| Lands 88% | 585 | 39% | 35% | 47% | 38% |

Always doing the same thing, for the player who lands 88%:

| Habit | Act one | Act two | Whole run |
|---|---|---|---|
| Chooses sensibly | 93% | 75% | 45% |
| Spends whenever it can | 96% | 79% | 47% |
| Heavy whenever it can | 88% | 63% | 33% |
| Special whenever it can | 97% | 74% | 44% |
| Only quick attacks | 81% | 30% | 6% |

## Which heroes together

| Second hero | Runs | Whole run won |
|---|---|---|
| Aldric | 143 | 48% |
| Wren | 159 | 41% |
| Odile | 151 | 42% |
| Fenn | 157 | 46% |
| Bram | 151 | 55% |
| Isolde | 139 | 38% |

## Sameness

Runs that beat two acts held 22 found attacks and Relics. Two runs with the same starting hero share 13% of them.

## Length

- Never misses, half the presses perfect: a won run is 19 fights and about 14 minutes of fighting, near 27 minutes with about 20 seconds at each stop and reward.
- Lands 88%: a won run is 19 fights and about 17 minutes of fighting, near 30 minutes with about 20 seconds at each stop and reward.
