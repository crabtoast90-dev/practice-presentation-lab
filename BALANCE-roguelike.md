# The three acts: what the automatic players found

Written by `npm run roguelike-sim` (150 runs per starting hero and player). These numbers show where the game may be hollow or unfair. They do not show that it is fun, and no script can feel the timing.

## Danger

| Player | Act one beaten | Act two beaten | Whole run won | Starting as Aldric | Starting as Wren | Starting as Odile | Starting as Fenn | Starting as Bram | Starting as Isolde |
|---|---|---|---|---|---|---|---|---|---|
| Never misses, every press perfect | 100% | 100% | 100% | 100% then 100% | 100% then 100% | 100% then 100% | 100% then 100% | 100% then 100% | 100% then 100% |
| Never misses, half the presses perfect | 100% | 100% | 98% | 100% then 97% | 100% then 99% | 100% then 97% | 100% then 98% | 100% then 98% | 100% then 99% |
| Lands 88% | 94% | 80% | 52% | 99% then 56% | 94% then 47% | 91% then 43% | 91% then 54% | 95% then 57% | 95% then 57% |
| Lands two thirds | 33% | 4% | 1% | 39% then 0% | 24% then 0% | 19% then 0% | 35% then 1% | 50% then 1% | 33% then 3% |
| Lands half | 1% | 0% | 0% | 4% then 0% | 0% then 0% | 0% then 0% | 4% then 0% | 0% then 0% | 0% then 0% |

The hero columns read: act one beaten, then the whole run won.

Fight by fight, for the player who lands 88%:

| Fight | Won | Health lost | Hero turns | Enemies attack | Minutes |
|---|---|---|---|---|---|
| Act 1, first half | 100% | 10% | 3.4 | 2.5 | 0.6 |
| Act 1, second half | 100% | 10% | 4.3 | 3.6 | 0.8 |
| Act 1, elites | 100% | 10% | 4.1 | 2.4 | 0.7 |
| Act 1, from events | 100% | 11% | 3.0 | 2.7 | 0.5 |
| Act 1, boss | 94% | 24% | 5.0 | 4.2 | 1.0 |
| Act 2, first half | 100% | 10% | 4.1 | 2.4 | 0.7 |
| Act 2, second half | 96% | 10% | 4.6 | 3.5 | 0.8 |
| Act 2, elites | 99% | 13% | 5.0 | 3.1 | 0.9 |
| Act 2, from events | 100% | 1% | 3.0 | 1.0 | 0.5 |
| Act 2, boss | 94% | 20% | 6.0 | 4.1 | 1.1 |
| Act 3, first half | 98% | 13% | 4.1 | 2.8 | 0.7 |
| Act 3, second half | 93% | 12% | 4.2 | 3.5 | 0.8 |
| Act 3, elites | 96% | 13% | 4.9 | 2.7 | 0.9 |
| Act 3, from events | 100% | 7% | 3.1 | 2.0 | 0.5 |
| Act 3, boss | 83% | 29% | 6.0 | 4.5 | 1.2 |

Which enemies end runs (88% player): Ash Hound + The Hollow King + Veiled Seer 11%, Masked Duelist + The Ashen Queen + Veiled Seer 10%, Thorn Witch + The Antler King + Mire Stalker 8%, Cutpurse + The War Drummer + Cutpurse 7%, Quickshot + The Red Warden + Mender 5%, Old Stump + Thorn Witch + Old Stump + Bone Wisp 4%, Cinder Knight + Masked Duelist + Veiled Seer + Cinder Knight 4%, Old Stump + Lantern Moth + Lantern Moth + Thorn Witch 3%.

## Focus

Act one's first version let the 88% player spend Focus on 55% of turns, and Brian said that was too often. Now: 41% of turns spend it, and something could be bought on 63% of turns.

At hero turns from whole runs, every usable attack was tried and the rest of the fight played out many times from each. "About equal" means the best two are within what a player could never notice. Bram pays with health, so he is left out.

| Player | Turns measured | Only one attack usable | About equal | Best to build | Something was affordable but building was best |
|---|---|---|---|---|---|
| Never misses, half the presses perfect | 538 | 28% | 55% | 42% | 30% |
| Lands 88% | 623 | 29% | 39% | 39% | 28% |

Always doing the same thing, for the player who lands 88%:

| Habit | Act one | Act two | Whole run |
|---|---|---|---|
| Chooses sensibly | 94% | 80% | 52% |
| Spends whenever it can | 95% | 81% | 52% |
| Heavy whenever it can | 90% | 75% | 47% |
| Special whenever it can | 91% | 72% | 36% |
| Only quick attacks | 75% | 27% | 3% |

## Which heroes together

| Second hero | Runs | Whole run won |
|---|---|---|
| Aldric | 142 | 52% |
| Wren | 123 | 50% |
| Odile | 157 | 53% |
| Fenn | 160 | 46% |
| Bram | 170 | 61% |
| Isolde | 148 | 51% |

## Sameness

Runs that beat two acts held 28 found attacks and Relics. Two runs with the same starting hero share 17% of them.

## What one reward is worth

The 88% player starts the run already holding it. The number is how much further through the three acts it gets. Anything within 3 points is noise.

**Relics:** Warden’s Crown +13, Serpent Scale +12, Swift Boots +11, Conductor’s Baton +11, Steady Gloves +9, Quicksilver Vial +9, Broken Clock +9, Red Harvest +9, Burnt Halo +9, Cracked Hourglass +8, Twin Moon Charm +8, Deep Satchel +8, Full Purse +8, Golden Apple +7, Giant’s Heart (Aldric) +6, Giant’s Heart (Aldric) +6, Giant’s Tooth +6, Iron Thimble +6, Phoenix Feather +5, Duelist’s Bell +5, Red Thread +5, Pilgrim’s Lantern +5, Prayer Beads (Odile) +5, Prayer Beads (Odile) +5, Mirror Shard +4, Martyr’s Nail +4, Hollow Crown +4, Whetstone +4, Thorned Plate +4, Drill Book +4, Old Chalice +4, Fencer’s Pin +3, Overfull Cup +3, Marching Drum +3, Storm Bottle +3, Merchant’s Ring +3, Iron Memory +2, Red Ledger +2, Bloody Bandage +2, Choir Book (Isolde) +2, Warm Hands +2, Round Table +2, Choir Book (Isolde) +2, Sworn Gauntlet +2, Third Bell +2, Wolf Fang +2, Coal Heart +2, Banner Pole +2, Blood Trail +2, Ember Coal +1, Miser’s Coin +1, Ash Jar +1, Pocket Anvil +1, Dented Crest +1, Sun Pin +1, Clear Lens +1, Salamander +1, Bag of Salt +1, Tinderbox +1, Red Candle +1, Long Fuse +1, Dancer’s Bells +1, Bone Whistle +1, Second Dagger +1, Red Ribbon +0, Quick Fingers +0, Domino Stone +0, War Horn +0, Thunder Drum +0, Master’s Medal +0, Broken Pike +0, Unbroken Chain +0, Notched Bow +0, Eagle Feather +0, Box of Wicks +0, Warden’s Key 0, Spiked Buckler 0, Falling Anvil 0, The Fifth Ring 0, Splitting Wedge 0, Loaded Dice -1, Echo Shell -2, Razor Ring -8, Glass Needle -11.

**Attacks:** Giant’s Heart (Aldric) +6, Giant’s Heart (Aldric) +6, Red Tide (Bram) +6, Prayer Beads (Odile) +5, Prayer Beads (Odile) +5, Black Sun (Odile) +4, Shatter (Bram) +4, Silent Cut (Wren) +4, Mercy (Isolde) +4, Howl (Fenn) +4, Running Shot (Fenn) +4, Candle Flick (Odile) +4, Twin Suns (Odile) +4, Dragon Breath (Odile) +4, Verdict (Isolde) +3, Ember Rain (Odile) +3, Dawnsong (Isolde) +3, Soul Flare (Odile) +2, Mercy Arrow (Fenn) +2, Choir Book (Isolde) +2, Choir Book (Isolde) +2, The Tall Angel (Isolde) +2, Kindle (Odile) +2, Blade Storm (Wren) +1, Brand (Bram) +1, Spirit Stag (Fenn) +1, Falcon Dive (Fenn) +1, Aegis (Isolde) +1, Wolf at the Throat (Fenn) +1, Splinter Dance (Wren) +1, Spark (Odile) +1, Shadowstep (Wren) +1, Bounty Cut (Wren) +1, Ricochet (Wren) +1, Hunting Flock (Fenn) +0, Blood Price (Bram) +0, Pinning Shot (Fenn) +0, Long Psalm (Isolde) +0, Martyr’s Gift (Bram) 0, Black Rain (Fenn) 0, Tempering Blow (Bram) 0, Thousand Petals (Wren) 0, Frostfall (Odile) 0, Constellation (Isolde) -1, Snare Shot (Fenn) -1, Lion’s Roar (Bram) -1, Falling Star (Bram) -1, Last Stand (Bram) -1, Grace Note (Isolde) -2, Cutthroat (Wren) -2, Giant’s Fist (Bram) -3, Royal Decree (Aldric) -3, Butterfly (Wren) -4, Three Bells (Isolde) -4, Needle (Wren) -6, Falling Swords (Aldric) -6, Thunderclap (Aldric) -6, Long March (Aldric) -7, Ringing Blow (Aldric) -8, Kingfall (Aldric) -9, Bulwark Blow (Aldric) -9, Banner Call (Aldric) -10, Answering Cut (Aldric) -11.

| Always prefers | Whole run won |
|---|---|
| A new attack over practising | 49% |
| Practising over a new attack | 50% |
| Anything, at random | 35% |

## Length

- Never misses, half the presses perfect: a won run is 18 fights and about 11 minutes of fighting, near 24 minutes with about 20 seconds at each stop and reward.
- Lands 88%: a won run is 18 fights and about 14 minutes of fighting, near 27 minutes with about 20 seconds at each stop and reward.
