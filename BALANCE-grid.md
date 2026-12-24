# Balance: the 3D grid fight

Written by `npm run grid-sim`. Three scripted players that weigh a turn the same way and differ only in how much of the 100 action points they may spend. Every fight starts from a shuffled opening: who stands where, who goes first, the enemies' tiles and timing.

| Player | Fights | Wins | Health left | Fighters standing | Her turns | Enemy turns | Timeline length | Turns past half-way | Side or behind hits (both sides) | Interruptions | Falling Tides (hits) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Never spends past half-way | 300 | 95% | 62% | 2.7 of 3 | 18.6 | 18.8 | 300 | 0% | 42% | 1.9 | 2.4 (2.1) |
| Always spends past half-way | 300 | 64% | 29% | 1.5 of 3 | 10.6 | 19.4 | 348 | 94% | 41% | 1.9 | 0.7 (0.9) |
| Chooses each turn | 300 | 98% | 73% | 2.9 of 3 | 13.8 | 14.2 | 279 | 38% | 44% | 1.7 | 1.2 (1.3) |

## How steady is that?

The same three players with the enemy nudged a little (120 shuffled fights each). The last row is the page's own opening: every fight there begins with the same few turns, so one early choice sways the whole row. Do not read it as a measure of difficulty.

| Change | Never | Always | Chooses |
|---|---|---|---|
| as built | 95% wins, 62% health | 64% wins, 29% health | 98% wins, 73% health |
| enemies hit 5% harder | 96% wins, 61% health | 61% wins, 26% health | 98% wins, 72% health |
| enemies hit 5% softer | 94% wins, 65% health | 70% wins, 32% health | 99% wins, 77% health |
| enemies return 3 later | 98% wins, 63% health | 76% wins, 34% health | 100% wins, 76% health |
| enemies return 3 sooner | 93% wins, 61% health | 50% wins, 20% health | 98% wins, 67% health |
| the opening on the page | 95% wins, 61% health | 82% wins, 19% health | 94% wins, 59% health |
