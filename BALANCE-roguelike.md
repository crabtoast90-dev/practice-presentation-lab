# The three acts: what the automatic players found

Written by `npm run roguelike-sim` (150 runs per starting hero and player). These numbers show where the game may be hollow or unfair. They do not show that it is fun, and no script can feel the timing.

## Danger

| Player | Act one beaten | Act two beaten | Whole run won | Starting as Aldric | Starting as Wren | Starting as Odile | Starting as Fenn | Starting as Bram | Starting as Isolde |
|---|---|---|---|---|---|---|---|---|---|
| Never misses, every press perfect | 100% | 100% | 100% | 100% then 100% | 100% then 100% | 100% then 100% | 100% then 100% | 100% then 100% | 100% then 100% |
| Never misses, half the presses perfect | 100% | 100% | 98% | 100% then 99% | 100% then 97% | 100% then 97% | 100% then 99% | 100% then 97% | 100% then 99% |
| Lands 88% | 92% | 78% | 48% | 94% then 45% | 93% then 49% | 89% then 41% | 90% then 45% | 93% then 53% | 95% then 57% |
| Lands two thirds | 34% | 3% | 0% | 29% then 0% | 27% then 1% | 25% then 0% | 41% then 0% | 50% then 0% | 33% then 0% |
| Lands half | 1% | 0% | 0% | 0% then 0% | 0% then 0% | 0% then 0% | 4% then 0% | 0% then 0% | 0% then 0% |

The hero columns read: act one beaten, then the whole run won.

Fight by fight, for the player who lands 88%:

| Fight | Won | Health lost | Hero turns | Enemies attack | Minutes |
|---|---|---|---|---|---|
| Act 1, first half | 100% | 10% | 3.4 | 2.5 | 0.6 |
| Act 1, second half | 100% | 11% | 4.6 | 3.7 | 0.8 |
| Act 1, elites | 100% | 10% | 4.3 | 2.4 | 0.7 |
| Act 1, from events | 100% | 7% | 2.9 | 2.4 | 0.5 |
| Act 1, boss | 93% | 26% | 5.0 | 4.4 | 1.0 |
| Act 2, first half | 100% | 11% | 4.2 | 2.5 | 0.7 |
| Act 2, second half | 96% | 10% | 4.7 | 3.5 | 0.8 |
| Act 2, elites | 99% | 14% | 5.2 | 3.2 | 0.9 |
| Act 2, from events | 100% | 2% | 3.3 | 1.0 | 0.5 |
| Act 2, boss | 93% | 21% | 6.0 | 4.2 | 1.1 |
| Act 3, first half | 98% | 13% | 4.2 | 2.8 | 0.7 |
| Act 3, second half | 93% | 12% | 4.4 | 3.5 | 0.8 |
| Act 3, elites | 96% | 15% | 5.1 | 2.9 | 0.9 |
| Act 3, from events | 98% | 11% | 3.4 | 2.2 | 0.6 |
| Act 3, boss | 78% | 33% | 6.0 | 4.7 | 1.2 |

Which enemies end runs (88% player): Masked Duelist + The Ashen Queen + Veiled Seer 16%, Ash Hound + The Hollow King + Veiled Seer 10%, Cutpurse + The War Drummer + Cutpurse 8%, Thorn Witch + The Antler King + Mire Stalker 7%, Quickshot + The Red Warden + Mender 6%, Bone Wisp + The Bone Shepherd + Bone Wisp 4%, Old Stump + Thorn Witch + Old Stump + Bone Wisp 4%, Gargoyle + Cinder Knight + Gargoyle + Veiled Seer 4%.

## Focus

Act one's first version let the 88% player spend Focus on 55% of turns, and Brian said that was too often. Now: 42% of turns spend it, and something could be bought on 63% of turns.

At hero turns from whole runs, every usable attack was tried and the rest of the fight played out many times from each. "About equal" means the best two are within what a player could never notice. Bram pays with health, so he is left out.

| Player | Turns measured | Only one attack usable | About equal | Best to build | Something was affordable but building was best |
|---|---|---|---|---|---|
| Never misses, half the presses perfect | 546 | 26% | 55% | 44% | 32% |
| Lands 88% | 601 | 24% | 45% | 44% | 32% |

Always doing the same thing, for the player who lands 88%:

| Habit | Act one | Act two | Whole run |
|---|---|---|---|
| Chooses sensibly | 92% | 78% | 48% |
| Spends whenever it can | 94% | 79% | 53% |
| Heavy whenever it can | 91% | 73% | 48% |
| Special whenever it can | 90% | 74% | 38% |
| Only quick attacks | 72% | 25% | 4% |

## Which heroes together

| Second hero | Runs | Whole run won |
|---|---|---|
| Aldric | 181 | 50% |
| Wren | 171 | 41% |
| Odile | 137 | 39% |
| Fenn | 135 | 50% |
| Bram | 136 | 60% |
| Isolde | 140 | 51% |

## Sameness

Runs that beat two acts held 28 found attacks and Relics. Two runs with the same starting hero share 18% of them.

## What one reward is worth

The 88% player starts the run already holding it. The number is how much further through the three acts it gets. Anything within 3 points is noise.

**Relics:** Serpent Scale +15, Giant’s Heart (Aldric) +12, Giant’s Heart (Aldric) +12, Golden Apple +12, Swift Boots +12, Cracked Hourglass +11, Twin Moon Charm +11, Warden’s Crown +11, Steady Gloves +11, Conductor’s Baton +11, Red Harvest +11, Whetstone +10, Broken Clock +10, Burnt Halo +9, Giant’s Tooth +8, Deep Satchel +7, Quicksilver Vial +7, Pilgrim’s Lantern +7, Ember Coal +7, Full Purse +7, Spiked Buckler +7, Drill Book +7, Phoenix Feather +6, Merchant’s Ring +6, Storm Bottle +6, Red Thread +6, Miser’s Coin +5, War Horn +5, Iron Thimble +5, Mirror Shard +5, Master’s Medal +5, Duelist’s Bell +4, Wolf Fang +4, The Fifth Ring +4, Broken Pike +4, Blood Trail +4, Prayer Beads +3, Pocket Anvil +3, Coal Heart +3, Domino Stone +3, Long Fuse +3, Marching Drum +2, Echo Shell +2, Notched Bow +2, Hollow Crown +2, Tinderbox +2, Salamander +2, Second Dagger +2, Fencer’s Pin +2, Box of Wicks +2, Ash Jar +2, Bloody Bandage +2, Sun Pin +2, Dancer’s Bells +2, Round Table +2, Warden’s Key +2, Bag of Salt +2, Third Bell +2, Quick Fingers +1, Eagle Feather +1, Clear Lens +1, Overfull Cup +1, Warm Hands +1, Splitting Wedge +1, Bone Whistle +1, Choir Book +1, Loaded Dice +1, Falling Anvil +1, Thunder Drum +1, Unbroken Chain +1, Thorned Plate +1, Red Candle +0, Banner Pole +0, Martyr’s Nail 0, Sworn Gauntlet 0, Red Ribbon 0, Iron Memory -1, Red Ledger -1, Dented Crest -1, Old Chalice -1, Razor Ring -4, Glass Needle -10.

**Attacks:** Giant’s Heart (Aldric) +12, Giant’s Heart (Aldric) +12, Pinning Shot (Fenn) +9, Spirit Stag (Fenn) +8, Falcon Dive (Fenn) +7, Black Sun (Odile) +6, Kindle (Odile) +5, Running Shot (Fenn) +5, Ember Rain (Odile) +5, Spark (Odile) +4, Soul Flare (Odile) +4, Howl (Fenn) +4, Mercy Arrow (Fenn) +4, Snare Shot (Fenn) +3, Wolf at the Throat (Fenn) +3, Black Rain (Fenn) +3, Martyr’s Gift (Bram) +3, Twin Suns (Odile) +3, Dragon Breath (Odile) +3, Royal Decree (Aldric) +2, Frostfall (Odile) +2, Shatter (Bram) +2, Aegis (Isolde) +1, Long Psalm (Isolde) +1, Mercy (Isolde) +1, Brand (Bram) +1, Silent Cut (Wren) +1, Verdict (Isolde) +1, Candle Flick (Odile) +1, Blood Price (Bram) +0, The Tall Angel (Isolde) +0, Giant’s Fist (Bram) +0, Thunderclap (Aldric) -1, Constellation (Isolde) -1, Lion’s Roar (Bram) -1, Bulwark Blow (Aldric) -1, Tempering Blow (Bram) -1, Shadowstep (Wren) -2, Last Stand (Bram) -2, Three Bells (Isolde) -2, Needle (Wren) -2, Dawnsong (Isolde) -2, Answering Cut (Aldric) -3, Falling Star (Bram) -3, Banner Call (Aldric) -3, Bounty Cut (Wren) -3, Butterfly (Wren) -4, Ringing Blow (Aldric) -5, Kingfall (Aldric) -5, Splinter Dance (Wren) -5, Thousand Petals (Wren) -5, Grace Note (Isolde) -5, Blade Storm (Wren) -6, Cutthroat (Wren) -6, Long March (Aldric) -6.

| Always prefers | Whole run won |
|---|---|
| A new attack over practising | 38% |
| Practising over a new attack | 52% |
| Anything, at random | 32% |

## Length

- Never misses, half the presses perfect: a won run is 18 fights and about 11 minutes of fighting, near 24 minutes with about 20 seconds at each stop and reward.
- Lands 88%: a won run is 18 fights and about 14 minutes of fighting, near 27 minutes with about 20 seconds at each stop and reward.
