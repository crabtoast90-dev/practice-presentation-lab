# The three acts: what the automatic players found

Written by `npm run roguelike-sim` (150 runs per starting hero and player). These numbers show where the game may be hollow or unfair. They do not show that it is fun, and no script can feel the timing.

## Danger

| Player | Act one beaten | Act two beaten | Whole run won | Starting as Aldric | Starting as Wren | Starting as Odile | Starting as Fenn | Starting as Bram | Starting as Isolde |
|---|---|---|---|---|---|---|---|---|---|
| Never misses, every press perfect | 100% | 100% | 100% | 100% then 100% | 100% then 100% | 100% then 100% | 100% then 100% | 100% then 100% | 100% then 100% |
| Never misses, half the presses perfect | 100% | 100% | 100% | 100% then 100% | 100% then 100% | 100% then 99% | 100% then 100% | 100% then 100% | 100% then 100% |
| Lands 88% | 88% | 80% | 65% | 89% then 61% | 82% then 54% | 85% then 58% | 89% then 65% | 94% then 75% | 92% then 75% |
| Lands two thirds | 13% | 2% | 0% | 11% then 0% | 7% then 0% | 3% then 0% | 15% then 0% | 30% then 1% | 12% then 0% |
| Lands half | 0% | 0% | 0% | 0% then 0% | 0% then 0% | 0% then 0% | 0% then 0% | 0% then 0% | 0% then 0% |

The hero columns read: act one beaten, then the whole run won.

Fight by fight, for the player who lands 88%:

| Fight | Won | Health lost | Hero turns | Enemies attack | Minutes |
|---|---|---|---|---|---|
| Act 1, first half | 100% | 13% | 4.0 | 3.3 | 0.7 |
| Act 1, second half | 99% | 11% | 5.5 | 4.9 | 1.0 |
| Act 1, elites | 100% | 14% | 6.1 | 3.7 | 1.0 |
| Act 1, from events | 100% | 11% | 3.5 | 3.2 | 0.6 |
| Act 1, boss | 90% | 29% | 6.4 | 5.7 | 1.3 |
| Act 2, first half | 100% | 8% | 5.7 | 3.6 | 1.0 |
| Act 2, second half | 98% | 8% | 7.0 | 5.7 | 1.2 |
| Act 2, elites | 100% | 13% | 7.3 | 5.7 | 1.3 |
| Act 2, from events | 100% | 2% | 4.9 | 1.6 | 0.8 |
| Act 2, boss | 95% | 20% | 8.7 | 6.1 | 1.7 |
| Act 3, first half | 100% | 10% | 6.0 | 3.9 | 1.0 |
| Act 3, second half | 97% | 10% | 6.5 | 5.6 | 1.2 |
| Act 3, elites | 99% | 12% | 7.8 | 4.8 | 1.4 |
| Act 3, from events | 100% | 5% | 4.3 | 3.2 | 0.8 |
| Act 3, boss | 87% | 33% | 9.6 | 8.6 | 2.0 |

Which enemies end runs (88% player): Quickshot + The Red Warden + Mender 28%, Masked Duelist + The Ashen Queen + Veiled Seer 28%, Thorn Witch + The Antler King + Mire Stalker 12%, Gargoyle + Cinder Knight + Gargoyle + Veiled Seer 5%, Cinder Knight + Masked Duelist + Veiled Seer + Cinder Knight 4%, Old Stump + Thorn Witch + Old Stump + Bone Wisp 4%, Cinder Knight + Gargoyle + Masked Duelist + Veiled Seer 3%, Mire Stalker + Bone Wisp + Old Stump + Mire Stalker 2%.

## Focus

Act one's first version let the 88% player spend Focus on 55% of turns, and Brian said that was too often. Now: 39% of turns spend it, and something could be bought on 59% of turns.

At hero turns from whole runs, every usable attack was tried and the rest of the fight played out many times from each. "About equal" means the best two are within what a player could never notice. Bram pays with health, so he is left out.

| Player | Turns measured | Only one attack usable | About equal | Best to build | Something was affordable but building was best |
|---|---|---|---|---|---|
| Never misses, half the presses perfect | 643 | 30% | 60% | 43% | 25% |
| Lands 88% | 785 | 28% | 48% | 41% | 24% |

Always doing the same thing, for the player who lands 88%:

| Habit | Act one | Act two | Whole run |
|---|---|---|---|
| Chooses sensibly | 88% | 80% | 65% |
| Spends whenever it can | 89% | 81% | 68% |
| Heavy whenever it can | 84% | 77% | 61% |
| Special whenever it can | 86% | 70% | 48% |
| Only quick attacks | 51% | 31% | 12% |

## Which heroes together

| Second hero | Runs | Whole run won |
|---|---|---|
| Aldric | 136 | 63% |
| Wren | 184 | 65% |
| Odile | 153 | 54% |
| Fenn | 142 | 63% |
| Bram | 161 | 73% |
| Isolde | 118 | 74% |

## Sameness

Runs that beat two acts held 25 found attacks and Relics. Two runs with the same starting hero share 26% of them.

## What one reward is worth

The 88% player starts the run already holding it. The number is how much further through the three acts it gets. Anything within 3 points is noise.

**Relics:** Giant’s Heart +18, Burnt Halo +13, Steady Gloves +13, Serpent Scale +12, Red Harvest +12, Broken Clock +12, Golden Apple +11, Red Thread +11, Warden’s Crown +11, Deep Satchel +10, Twin Moon Charm +10, Drill Book +8, Phoenix Feather +8, Spiked Buckler +7, Cracked Hourglass +7, Duelist’s Bell +7, Swift Boots +7, Quicksilver Vial +6, Pilgrim’s Lantern +6, Giant’s Tooth +6, Iron Thimble +6, Storm Bottle +6, Ember Coal +6, Wolf Fang +5, Whetstone +5, Broken Pike +4, Quick Fingers +4, Pocket Anvil +4, Prayer Beads +4, Red Ribbon +3, Marching Drum +3, Bag of Salt +3, Warden’s Key +3, Merchant’s Ring +3, Mirror Shard +3, War Horn +3, Full Purse +2, Coal Heart +2, Martyr’s Nail +2, The Fifth Ring +2, Old Chalice +2, Dented Crest +2, Tinderbox +1, Sworn Gauntlet +1, Clear Lens +1, Notched Bow +1, Loaded Dice +0, Box of Wicks +0, Choir Book 0, Sun Pin 0, Bone Whistle 0, Razor Ring -3, Glass Needle -8.

**Attacks:** Silent Cut (Wren) +9, Shadowstep (Wren) +8, Blade Storm (Wren) +8, Splinter Dance (Wren) +8, Bounty Cut (Wren) +7, Needle (Wren) +5, Black Rain (Fenn) +5, Cutthroat (Wren) +3, Mercy (Isolde) +3, Long Psalm (Isolde) +3, Pinning Shot (Fenn) +2, Wolf at the Throat (Fenn) +2, Ember Rain (Odile) +1, Shatter (Bram) +1, Aegis (Isolde) +1, Last Stand (Bram) +0, Dawnsong (Isolde) +0, Snare Shot (Fenn) +0, Banner Call (Aldric) +0, Ringing Blow (Aldric) 0, Tempering Blow (Bram) 0, Falling Star (Bram) -1, Spark (Odile) -1, Brand (Bram) -1, Soul Flare (Odile) -1, Running Shot (Fenn) -1, Thunderclap (Aldric) -1, Blood Price (Bram) -1, Frostfall (Odile) -2, Three Bells (Isolde) -2, Bulwark Blow (Aldric) -2, Kindle (Odile) -3, Mercy Arrow (Fenn) -3, Twin Suns (Odile) -3, Verdict (Isolde) -3, Howl (Fenn) -3, Candle Flick (Odile) -3, Long March (Aldric) -4, Martyr’s Gift (Bram) -4, Kingfall (Aldric) -5, Grace Note (Isolde) -7, Answering Cut (Aldric) -7.

| Always prefers | Whole run won |
|---|---|
| An attack over a Relic | 58% |
| A Relic over an attack | 83% |
| Anything, at random | 61% |

## Length

- Never misses, half the presses perfect: a won run is 19 fights and about 15 minutes of fighting, near 28 minutes with about 20 seconds at each stop and reward.
- Lands 88%: a won run is 19 fights and about 21 minutes of fighting, near 34 minutes with about 20 seconds at each stop and reward.
