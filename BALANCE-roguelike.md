# The three acts: what the automatic players found

Written by `npm run roguelike-sim` (150 runs per starting hero and player). These numbers show where the game may be hollow or unfair. They do not show that it is fun, and no script can feel the timing.

## Danger

| Player | Act one beaten | Act two beaten | Whole run won | Starting as Aldric | Starting as Wren | Starting as Odile | Starting as Fenn | Starting as Bram | Starting as Isolde |
|---|---|---|---|---|---|---|---|---|---|
| Never misses, every press perfect | 100% | 100% | 100% | 100% then 100% | 100% then 100% | 100% then 100% | 100% then 100% | 100% then 100% | 100% then 100% |
| Never misses, half the presses perfect | 100% | 100% | 97% | 100% then 97% | 100% then 97% | 100% then 97% | 99% then 97% | 100% then 99% | 100% then 97% |
| Lands 88% | 91% | 75% | 47% | 92% then 43% | 90% then 51% | 89% then 39% | 92% then 51% | 91% then 48% | 93% then 52% |
| Lands two thirds | 28% | 3% | 0% | 27% then 0% | 21% then 0% | 24% then 1% | 30% then 1% | 41% then 0% | 27% then 0% |
| Lands half | 4% | 0% | 0% | 4% then 0% | 4% then 0% | 4% then 0% | 8% then 0% | 4% then 0% | 0% then 0% |

The hero columns read: act one beaten, then the whole run won.

Fight by fight, for the player who lands 88%:

| Fight | Won | Health lost | Hero turns | Enemies attack | Minutes |
|---|---|---|---|---|---|
| Act 1, first half | 100% | 10% | 3.4 | 2.5 | 0.6 |
| Act 1, second half | 100% | 9% | 4.5 | 3.5 | 0.8 |
| Act 1, elites | 100% | 10% | 4.3 | 2.5 | 0.7 |
| Act 1, from events | 100% | 8% | 2.8 | 2.3 | 0.5 |
| Act 1, boss | 91% | 27% | 5.1 | 4.6 | 1.0 |
| Act 2, first half | 100% | 11% | 4.8 | 2.7 | 0.8 |
| Act 2, second half | 96% | 9% | 5.3 | 3.9 | 0.9 |
| Act 2, elites | 99% | 14% | 5.5 | 3.7 | 1.0 |
| Act 2, from events | 100% | 1% | 3.7 | 0.9 | 0.6 |
| Act 2, boss | 92% | 20% | 6.4 | 4.8 | 1.2 |
| Act 3, first half | 98% | 13% | 4.7 | 2.8 | 0.8 |
| Act 3, second half | 93% | 10% | 4.7 | 3.4 | 0.9 |
| Act 3, elites | 95% | 16% | 5.7 | 3.3 | 1.0 |
| Act 3, from events | 100% | 9% | 3.5 | 2.5 | 0.6 |
| Act 3, boss | 80% | 33% | 5.7 | 4.5 | 1.1 |

Which enemies end runs (88% player): Masked Duelist + The Ashen Queen + Veiled Seer 23%, Quickshot + The Red Warden + Mender 8%, Thorn Witch + The Antler King + Mire Stalker 8%, Cutpurse + The War Drummer + Cutpurse 8%, Bone Wisp + The Bone Shepherd + Bone Wisp 5%, Gargoyle + Cinder Knight + Gargoyle + Veiled Seer 4%, Old Stump + Thorn Witch + Old Stump + Bone Wisp 4%, Cinder Knight + Gargoyle + Masked Duelist + Veiled Seer 4%.

## Focus

Act one's first version let the 88% player spend Focus on 55% of turns, and Brian said that was too often. Now: 37% of turns spend it, and something could be bought on 56% of turns.

At hero turns from whole runs, every usable attack was tried and the rest of the fight played out many times from each. "About equal" means the best two are within what a player could never notice. Bram pays with health, so he is left out.

| Player | Turns measured | Only one attack usable | About equal | Best to build | Something was affordable but building was best |
|---|---|---|---|---|---|
| Never misses, half the presses perfect | 577 | 22% | 66% | 49% | 25% |
| Lands 88% | 580 | 25% | 38% | 50% | 32% |

Always doing the same thing, for the player who lands 88%:

| Habit | Act one | Act two | Whole run |
|---|---|---|---|
| Chooses sensibly | 91% | 75% | 47% |
| Spends whenever it can | 91% | 76% | 51% |
| Heavy whenever it can | 90% | 74% | 43% |
| Special whenever it can | 86% | 64% | 31% |
| Only quick attacks | 76% | 31% | 4% |

## Which heroes together

| Second hero | Runs | Whole run won |
|---|---|---|
| Aldric | 167 | 44% |
| Wren | 146 | 46% |
| Odile | 141 | 42% |
| Fenn | 162 | 49% |
| Bram | 149 | 59% |
| Isolde | 135 | 44% |

## Sameness

Runs that beat two acts held 29 found attacks and Relics. Two runs with the same starting hero share 22% of them.

## What one reward is worth

The 88% player starts the run already holding it. The number is how much further through the three acts it gets. Anything within 3 points is noise.

**Relics:** Giant’s Heart +16, Swift Boots +15, Serpent Scale +14, Cracked Hourglass +13, Conductor’s Baton +13, Steady Gloves +12, Giant’s Tooth +11, Deep Satchel +10, Warden’s Crown +10, Golden Apple +10, Red Harvest +10, Broken Clock +9, Full Purse +9, Red Thread +9, Quicksilver Vial +8, Whetstone +8, Twin Moon Charm +7, Bloody Bandage +7, Phoenix Feather +7, Blood Trail +6, Burnt Halo +6, Drill Book +5, Bag of Salt +5, Wolf Fang +5, Merchant’s Ring +5, The Fifth Ring +5, Domino Stone +5, Prayer Beads +5, Ember Coal +4, Miser’s Coin +4, Marching Drum +4, Duelist’s Bell +4, Warden’s Key +4, Notched Bow +4, Eagle Feather +4, Broken Pike +4, War Horn +4, Iron Thimble +4, Clear Lens +4, Spiked Buckler +4, Bone Whistle +4, Mirror Shard +3, Sun Pin +3, Pilgrim’s Lantern +3, Warm Hands +3, Echo Shell +3, Choir Book +3, Salamander +3, Tinderbox +3, Master’s Medal +3, Ash Jar +3, Falling Anvil +2, Thorned Plate +2, Dented Crest +2, Overfull Cup +2, Martyr’s Nail +2, Iron Memory +2, Pocket Anvil +2, Sworn Gauntlet +2, Banner Pole +2, Storm Bottle +2, Coal Heart +2, Thunder Drum +2, Splitting Wedge +2, Box of Wicks +2, Loaded Dice +2, Round Table +2, Red Candle +1, Quick Fingers +1, Red Ledger +1, Old Chalice +1, Red Ribbon +1, Second Dagger +0, Hollow Crown +0, Dancer’s Bells +0, Razor Ring -3, Glass Needle -11.

**Attacks:** Shatter (Bram) +7, Falling Star (Bram) +6, Thunderclap (Aldric) +5, Last Stand (Bram) +5, Blood Price (Bram) +5, Martyr’s Gift (Bram) +5, Brand (Bram) +4, Kindle (Odile) +4, Tempering Blow (Bram) +4, Frostfall (Odile) +4, Mercy (Isolde) +3, Spark (Odile) +3, Long March (Aldric) +3, Silent Cut (Wren) +3, Dawnsong (Isolde) +2, Ember Rain (Odile) +2, Three Bells (Isolde) +2, Verdict (Isolde) +2, Black Rain (Fenn) +2, Answering Cut (Aldric) +1, Soul Flare (Odile) +1, Banner Call (Aldric) +1, Pinning Shot (Fenn) +1, Bulwark Blow (Aldric) +0, Ringing Blow (Aldric) +0, Long Psalm (Isolde) 0, Twin Suns (Odile) 0, Candle Flick (Odile) -1, Wolf at the Throat (Fenn) -1, Needle (Wren) -1, Aegis (Isolde) -1, Shadowstep (Wren) -1, Splinter Dance (Wren) -2, Bounty Cut (Wren) -2, Grace Note (Isolde) -2, Kingfall (Aldric) -3, Running Shot (Fenn) -3, Snare Shot (Fenn) -4, Mercy Arrow (Fenn) -4, Cutthroat (Wren) -5, Blade Storm (Wren) -5, Howl (Fenn) -6.

| Always prefers | Whole run won |
|---|---|
| A new attack over practising | 40% |
| Practising over a new attack | 43% |
| Anything, at random | 34% |

## Length

- Never misses, half the presses perfect: a won run is 18 fights and about 12 minutes of fighting, near 25 minutes with about 20 seconds at each stop and reward.
- Lands 88%: a won run is 18 fights and about 15 minutes of fighting, near 28 minutes with about 20 seconds at each stop and reward.
