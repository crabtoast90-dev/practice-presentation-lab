# Act one: what the automatic players found

Written by `npm run act-sim` (400 runs per hero and player). These numbers show where the act may be hollow. They do not show that it is fun.

## Danger

| Player | Runs won | Aldric | Wren | Odile | Fights won on the way | Times enemies attack per fight | Blows to guard per fight | Hero turns per fight | Health lost per fight |
|---|---|---|---|---|---|---|---|---|---|
| Never misses, every press perfect | 100% | 100% | 100% | 100% | 6.0 of 6 | 2.3 | 4.1 | 3.2 | 0% |
| Never misses, half the presses perfect | 100% | 100% | 100% | 100% | 6.0 of 6 | 3.0 | 5.3 | 3.7 | 10% |
| Lands 88% | 63% | 65% | 59% | 66% | 5.5 of 6 | 4.6 | 7.9 | 4.9 | 25% |
| Lands two thirds | 0% | 1% | 0% | 0% | 2.6 of 6 | 6.6 | 10.5 | 7.3 | 44% |
| Lands half | 0% | 0% | 0% | 0% | 0.7 of 6 | 8.0 | 11.8 | 9.6 | 65% |

Fight by fight, for the player who lands 88%:

| Fight | Won | Health lost | Enemies attack | Minutes |
|---|---|---|---|---|
| 1 | 100% | 18% | 3.5 times | 0.6 |
| 2 | 100% | 19% | 3.2 times | 0.6 |
| 3 | 100% | 17% | 3.8 times | 0.9 |
| 4 | 99% | 22% | 5.6 times | 1.0 |
| 5 | 94% | 19% | 5.6 times | 1.0 |
| 6, the boss | 68% | 55% | 6.6 times | 1.2 |
| 4, the elite | 99% | 24% | 5.1 times | 1.1 |

## The resource

At hero turns taken from whole runs, every usable attack was tried and the rest of the fight was played out many times from each. "About equal" means the best and the next best attack ended within 2% of each other. It was 96%, 75% and 43% last time.

| Player | Hero | Turns measured | Only one attack usable | About equal | Best to build (quick) | Best to spend | A spend was affordable but building was best |
|---|---|---|---|---|---|---|---|
| Never misses, every press perfect | Aldric | 144 | 2% | 90% | 71% | 29% | 70% |
| Never misses, every press perfect | Wren | 171 | 20% | 70% | 60% | 40% | 49% |
| Never misses, every press perfect | Odile | 161 | 3% | 71% | 61% | 39% | 60% |
| Never misses, half the presses perfect | Aldric | 158 | 4% | 72% | 42% | 58% | 40% |
| Never misses, half the presses perfect | Wren | 194 | 18% | 52% | 41% | 59% | 25% |
| Never misses, half the presses perfect | Odile | 202 | 6% | 25% | 22% | 78% | 17% |
| Lands 88% | Aldric | 234 | 2% | 62% | 36% | 64% | 35% |
| Lands 88% | Wren | 252 | 14% | 44% | 37% | 63% | 26% |
| Lands 88% | Odile | 231 | 7% | 19% | 26% | 74% | 19% |

Always doing the same thing, for the player who lands 88%:

| Habit | Runs won |
|---|---|
| Chooses sensibly | 62% |
| Spends whenever it can | 60% |
| Heavy whenever it can | 55% |
| Special whenever it can | 61% |
| Only quick attacks | 3% |

## Sameness

Runs that reached the boss, picking by a fixed taste: 5.7 found attacks and Relics at the end. Two runs with the same starting hero share 23% of what they found (picking at random: 13% across all runs). 0% is nothing in common, 100% is the same build.

What one reward is worth: the player who lands 88% starts the act already holding it.

| Reward | Runs won | Change |
|---|---|---|
| Phoenix Feather (Relic) | 77% | +14 |
| Red Thread (Relic) | 75% | +12 |
| Shadowstep (Wren) | 69% | +10 |
| Whetstone (Relic) | 70% | +7 |
| Quicksilver Vial (Relic) | 70% | +6 |
| Ember Rain (Odile) | 72% | +6 |
| Splinter Dance (Wren) | 64% | +5 |
| Bulwark Blow (Aldric) | 70% | +5 |
| Duelist’s Bell (Relic) | 68% | +4 |
| Cutthroat (Wren) | 62% | +4 |
| Long March (Aldric) | 69% | +3 |
| Ember Coal (Relic) | 66% | +3 |
| Marching Drum (Relic) | 65% | +2 |
| Ringing Blow (Aldric) | 67% | +2 |
| Kindle (Odile) | 67% | +2 |
| Banner Call (Aldric) | 66% | +1 |
| Needle (Wren) | 59% | +1 |
| Soul Flare (Odile) | 66% | +0 |
| Spark (Odile) | 66% | 0 |
| Iron Thimble (Relic) | 62% | -1 |
| Warden’s Key (Relic) | 62% | -1 |
| Full Purse (Relic) | 61% | -2 |
| Razor Ring (Relic) | 60% | -4 |
| Glass Needle (Relic) | 52% | -11 |

| Always prefers | Runs won |
|---|---|
| An attack over a Relic | 58% |
| A Relic over an attack | 66% |
| Anything, at random | 55% |
| Always trains, never rests | 33% |
| Seeks the elite | 65% |
| Seeks shops | 65% |
| Seeks chests | 64% |

## Length

| Player | Minutes per fight | Minutes of fighting in a won act | With about 20 seconds at each stop |
|---|---|---|---|
| Never misses, half the presses perfect | 0.7 | 4.0 | 8 |
| Lands 88% | 0.9 | 5.4 | 9 |
