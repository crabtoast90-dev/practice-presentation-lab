# The three acts: what the automatic players found

Written by `npm run roguelike-sim` (150 runs per starting hero and player). These numbers show where the game may be hollow or unfair. They do not show that it is fun, and no script can feel the timing.

## Danger

| Player | Act one beaten | Act two beaten | Whole run won | Starting as Aldric | Starting as Wren | Starting as Odile | Starting as Fenn | Starting as Bram | Starting as Isolde |
|---|---|---|---|---|---|---|---|---|---|
| Never misses, every press perfect | 100% | 100% | 100% | 100% then 100% | 100% then 100% | 100% then 100% | 100% then 100% | 100% then 100% | 100% then 100% |
| Never misses, half the presses perfect | 100% | 100% | 99% | 100% then 98% | 100% then 99% | 100% then 97% | 100% then 99% | 100% then 100% | 100% then 99% |
| Lands 88% | 94% | 80% | 51% | 99% then 60% | 95% then 47% | 90% then 45% | 91% then 51% | 95% then 53% | 94% then 51% |
| Lands two thirds | 33% | 4% | 0% | 37% then 1% | 25% then 0% | 18% then 0% | 35% then 0% | 49% then 0% | 35% then 1% |
| Lands half | 1% | 0% | 0% | 4% then 0% | 0% then 0% | 0% then 0% | 4% then 0% | 0% then 0% | 0% then 0% |

The hero columns read: act one beaten, then the whole run won.

Fight by fight, for the player who lands 88%:

| Fight | Won | Health lost | Hero turns | Enemies attack | Minutes |
|---|---|---|---|---|---|
| Act 1, first half | 100% | 10% | 3.4 | 2.5 | 0.6 |
| Act 1, second half | 100% | 10% | 4.3 | 3.6 | 0.8 |
| Act 1, elites | 100% | 10% | 4.1 | 2.4 | 0.7 |
| Act 1, from events | 100% | 12% | 3.0 | 2.8 | 0.5 |
| Act 1, boss | 94% | 24% | 5.0 | 4.2 | 1.0 |
| Act 2, first half | 100% | 10% | 4.1 | 2.3 | 0.7 |
| Act 2, second half | 96% | 10% | 4.6 | 3.4 | 0.8 |
| Act 2, elites | 99% | 13% | 5.0 | 3.0 | 0.8 |
| Act 2, from events | 100% | 2% | 3.1 | 1.0 | 0.5 |
| Act 2, boss | 93% | 19% | 5.9 | 4.1 | 1.1 |
| Act 3, first half | 99% | 12% | 4.1 | 2.6 | 0.7 |
| Act 3, second half | 92% | 12% | 4.2 | 3.5 | 0.8 |
| Act 3, elites | 97% | 14% | 5.1 | 2.8 | 0.9 |
| Act 3, from events | 98% | 7% | 3.4 | 2.3 | 0.6 |
| Act 3, boss | 81% | 32% | 5.8 | 4.5 | 1.2 |

Which enemies end runs (88% player): Masked Duelist + The Ashen Queen + Veiled Seer 14%, Ash Hound + The Hollow King + Veiled Seer 11%, Cutpurse + The War Drummer + Cutpurse 7%, Thorn Witch + The Antler King + Mire Stalker 7%, Bone Wisp + The Bone Shepherd + Bone Wisp 5%, Masked Duelist + Gargoyle + Masked Duelist + Veiled Seer 5%, Ash Hound + Ash Hound + Cinder Knight + Gargoyle 4%, Quickshot + The Red Warden + Mender 4%.

## Focus

Act one's first version let the 88% player spend Focus on 55% of turns, and Brian said that was too often. Now: 42% of turns spend it, and something could be bought on 63% of turns.

At hero turns from whole runs, every usable attack was tried and the rest of the fight played out many times from each. "About equal" means the best two are within what a player could never notice. Bram pays with health, so he is left out.

| Player | Turns measured | Only one attack usable | About equal | Best to build | Something was affordable but building was best |
|---|---|---|---|---|---|
| Never misses, half the presses perfect | 534 | 29% | 58% | 40% | 31% |
| Lands 88% | 608 | 29% | 37% | 38% | 27% |

Always doing the same thing, for the player who lands 88%:

| Habit | Act one | Act two | Whole run |
|---|---|---|---|
| Chooses sensibly | 94% | 80% | 51% |
| Spends whenever it can | 96% | 80% | 55% |
| Heavy whenever it can | 91% | 74% | 47% |
| Special whenever it can | 90% | 71% | 36% |
| Only quick attacks | 73% | 26% | 6% |

## Which heroes together

| Second hero | Runs | Whole run won |
|---|---|---|
| Aldric | 142 | 50% |
| Wren | 123 | 44% |
| Odile | 157 | 52% |
| Fenn | 160 | 49% |
| Bram | 170 | 61% |
| Isolde | 148 | 48% |

## Sameness

Runs that beat two acts held 28 found attacks and Relics. Two runs with the same starting hero share 17% of them.

## What one reward is worth

The 88% player starts the run already holding it. The number is how much further through the three acts it gets. Anything within 3 points is noise.

**Relics:** Serpent Scale +14, Warden’s Crown +14, Giant’s Heart +14, Swift Boots +13, Red Harvest +11, Cracked Hourglass +11, Conductor’s Baton +10, Quicksilver Vial +9, Steady Gloves +9, Broken Clock +9, Burnt Halo +8, Full Purse +8, Twin Moon Charm +8, Deep Satchel +8, Phoenix Feather +8, Golden Apple +8, Mirror Shard +6, Whetstone +6, Giant’s Tooth +6, Drill Book +6, Red Thread +6, Pilgrim’s Lantern +6, Miser’s Coin +5, Iron Thimble +5, Duelist’s Bell +5, Hollow Crown +4, Merchant’s Ring +4, Prayer Beads +4, Tinderbox +3, Fencer’s Pin +3, Martyr’s Nail +3, Wolf Fang +3, Pocket Anvil +3, Bloody Bandage +3, Clear Lens +2, Bag of Salt +2, Warm Hands +2, Ember Coal +2, Thorned Plate +2, Spiked Buckler +2, Old Chalice +2, Overfull Cup +2, Storm Bottle +2, War Horn +2, Thunder Drum +2, Splitting Wedge +2, Warden’s Key +2, Master’s Medal +2, Banner Pole +2, Iron Memory +2, Dancer’s Bells +2, Broken Pike +1, Unbroken Chain +1, Loaded Dice +1, Third Bell +1, Bone Whistle +1, Marching Drum +1, Domino Stone +1, Notched Bow +1, Second Dagger +1, Red Candle +1, Sworn Gauntlet +1, Blood Trail +1, Red Ledger +1, Falling Anvil +1, Round Table +1, Long Fuse +1, Dented Crest +0, Salamander +0, Quick Fingers +0, Choir Book +0, Ash Jar +0, Echo Shell 0, Red Ribbon 0, The Fifth Ring 0, Coal Heart 0, Sun Pin 0, Eagle Feather 0, Box of Wicks -1, Razor Ring -9, Glass Needle -10.

**Attacks:** Red Tide (Bram) +8, Verdict (Isolde) +7, The Tall Angel (Isolde) +6, Running Shot (Fenn) +6, Aegis (Isolde) +6, Mercy (Isolde) +5, Shatter (Bram) +5, Ember Rain (Odile) +4, Frostfall (Odile) +4, Twin Suns (Odile) +4, Silent Cut (Wren) +4, Constellation (Isolde) +4, Falcon Dive (Fenn) +4, The Choir (Isolde) +4, Giant’s Fist (Bram) +4, Dragon Breath (Odile) +4, Long Psalm (Isolde) +4, Dawnsong (Isolde) +3, Spark (Odile) +3, Blood Price (Bram) +3, Martyr’s Gift (Bram) +3, Falling Star (Bram) +3, Kindle (Odile) +3, Candle Flick (Odile) +3, Black Sun (Odile) +3, Last Stand (Bram) +3, Brand (Bram) +3, Chain Lightning (Odile) +3, Black Rain (Fenn) +3, Howl (Fenn) +3, Soul Flare (Odile) +2, Pinning Shot (Fenn) +2, Lion’s Roar (Bram) +2, Wolf at the Throat (Fenn) +2, Tempering Blow (Bram) +2, Mercy Arrow (Fenn) +1, Blade Storm (Wren) +1, Hunting Flock (Fenn) +1, Splinter Dance (Wren) +0, Snare Shot (Fenn) +0, Spirit Stag (Fenn) +0, Bounty Cut (Wren) +0, Ricochet (Wren) -1, Shadowstep (Wren) -1, Grace Note (Isolde) -1, Three Bells (Isolde) -1, Thousand Petals (Wren) -2, Cutthroat (Wren) -4, Butterfly (Wren) -4, Royal Decree (Aldric) -6, Needle (Wren) -7, Falling Swords (Aldric) -9, Ringing Blow (Aldric) -10, Long March (Aldric) -10, The Old King (Aldric) -10, Thunderclap (Aldric) -12, Banner Call (Aldric) -13, Answering Cut (Aldric) -13, Bulwark Blow (Aldric) -13, Kingfall (Aldric) -15.

| Always prefers | Whole run won |
|---|---|
| A new attack over practising | 43% |
| Practising over a new attack | 51% |
| Anything, at random | 39% |

## Length

- Never misses, half the presses perfect: a won run is 18 fights and about 11 minutes of fighting, near 24 minutes with about 20 seconds at each stop and reward.
- Lands 88%: a won run is 18 fights and about 14 minutes of fighting, near 27 minutes with about 20 seconds at each stop and reward.
