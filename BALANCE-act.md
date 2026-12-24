# Act one: what the automatic players found

Written by `npm run act-sim` (400 runs per hero and player). These numbers show where the act may be hollow. They do not show that it is fun.

## Danger

| Player | Runs won | Aldric | Wren | Odile | Fights won on the way | Times enemies attack per fight | Blows to guard per fight | Hero turns per fight | Health lost per fight |
|---|---|---|---|---|---|---|---|---|---|
| Never misses, every press perfect | 100% | 100% | 100% | 100% | 6.0 of 6 | 2.3 | 4.1 | 3.2 | 0% |
| Never misses, half the presses perfect | 99% | 99% | 99% | 99% | 6.0 of 6 | 3.0 | 5.3 | 3.7 | 10% |
| Lands 88% | 62% | 63% | 60% | 63% | 5.5 of 6 | 4.6 | 7.9 | 4.9 | 25% |
| Lands two thirds | 1% | 1% | 0% | 1% | 2.5 of 6 | 6.5 | 10.4 | 7.3 | 44% |
| Lands half | 0% | 0% | 0% | 0% | 0.7 of 6 | 8.0 | 11.8 | 9.6 | 66% |

Fight by fight, for the player who lands 88%:

| Fight | Won | Health lost | Enemies attack | Minutes |
|---|---|---|---|---|
| 1 | 100% | 18% | 3.5 times | 0.6 |
| 2 | 100% | 19% | 3.2 times | 0.6 |
| 3 | 100% | 17% | 3.7 times | 0.9 |
| 4 | 97% | 21% | 5.7 times | 1.0 |
| 5 | 95% | 19% | 5.6 times | 1.0 |
| 6, the boss | 66% | 56% | 6.6 times | 1.2 |
| 4, the elite | 98% | 24% | 5.1 times | 1.1 |

## The resource

At hero turns taken from whole runs, every usable attack was tried and the rest of the fight was played out many times from each. "About equal" means the best and the next best attack ended within 2% of each other. It was 96%, 75% and 43% last time.

| Player | Hero | Turns measured | Only one attack usable | About equal | Best to build (quick) | Best to spend | A spend was affordable but building was best |
|---|---|---|---|---|---|---|---|
| Never misses, every press perfect | Aldric | 153 | 3% | 89% | 71% | 29% | 70% |
| Never misses, every press perfect | Wren | 169 | 10% | 78% | 54% | 46% | 47% |
| Never misses, every press perfect | Odile | 147 | 1% | 70% | 59% | 41% | 58% |
| Never misses, half the presses perfect | Aldric | 197 | 5% | 75% | 42% | 58% | 39% |
| Never misses, half the presses perfect | Wren | 193 | 15% | 48% | 39% | 61% | 27% |
| Never misses, half the presses perfect | Odile | 166 | 3% | 33% | 29% | 71% | 26% |
| Lands 88% | Aldric | 264 | 2% | 64% | 35% | 65% | 34% |
| Lands 88% | Wren | 250 | 17% | 44% | 39% | 61% | 24% |
| Lands 88% | Odile | 210 | 6% | 22% | 27% | 73% | 21% |

Always doing the same thing, for the player who lands 88%:

| Habit | Runs won |
|---|---|
| Chooses sensibly | 62% |
| Spends whenever it can | 58% |
| Heavy whenever it can | 48% |
| Special whenever it can | 60% |
| Only quick attacks | 2% |

## Sameness

Runs that reached the boss, picking by a fixed taste: 5.7 found attacks and Relics at the end. Two runs with the same starting hero share 23% of what they found (picking at random: 14% across all runs). 0% is nothing in common, 100% is the same build.

What one reward is worth: the player who lands 88% starts the act already holding it.

| Reward | Runs won | Change |
|---|---|---|
| Phoenix Feather (Relic) | 74% | +12 |
| Bulwark Blow (Aldric) | 74% | +11 |
| Red Thread (Relic) | 72% | +10 |
| Ember Rain (Odile) | 72% | +10 |
| Whetstone (Relic) | 70% | +8 |
| Kindle (Odile) | 70% | +8 |
| Shadowstep (Wren) | 65% | +5 |
| Ember Coal (Relic) | 67% | +5 |
| Long March (Aldric) | 68% | +5 |
| Duelist’s Bell (Relic) | 67% | +5 |
| Spark (Odile) | 67% | +4 |
| Marching Drum (Relic) | 65% | +3 |
| Quicksilver Vial (Relic) | 65% | +3 |
| Banner Call (Aldric) | 66% | +3 |
| Cutthroat (Wren) | 62% | +2 |
| Iron Thimble (Relic) | 64% | +2 |
| Soul Flare (Odile) | 65% | +2 |
| Warden’s Key (Relic) | 64% | +2 |
| Splinter Dance (Wren) | 62% | +2 |
| Ringing Blow (Aldric) | 65% | +2 |
| Needle (Wren) | 61% | +2 |
| Razor Ring (Relic) | 63% | +1 |
| Full Purse (Relic) | 62% | +1 |
| Glass Needle (Relic) | 50% | -12 |

| Always prefers | Runs won |
|---|---|
| An attack over a Relic | 57% |
| A Relic over an attack | 65% |
| Anything, at random | 55% |
| Always trains, never rests | 34% |
| Seeks the elite | 62% |
| Seeks shops | 65% |
| Seeks chests | 63% |

## Length

| Player | Minutes per fight | Minutes of fighting in a won act | With about 20 seconds at each stop |
|---|---|---|---|
| Never misses, half the presses perfect | 0.7 | 4.0 | 8 |
| Lands 88% | 0.9 | 5.4 | 9 |
