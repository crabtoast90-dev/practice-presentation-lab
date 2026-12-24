# Balance: the 3D grid fight

Written by `npm run grid-sim`. Three scripted players that weigh a turn the same way and differ only in how much of the 100 action points they may spend.

| Player | Fights | Wins | Health left | Fighters standing | Her turns | Enemy turns | Timeline length | Turns past half-way | Side or behind hits (both sides) | Interruptions | Falling Tides (hits) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Never spends past half-way | 200 | 80% | 38% | 2.1 of 3 | 17.4 | 19.4 | 306 | 0% | 47% | 2.4 | 2.4 (3.2) |
| Always spends past half-way | 200 | 88% | 32% | 1.5 of 3 | 11.1 | 18.2 | 352 | 98% | 42% | 2.7 | 1.5 (1.5) |
| Chooses each turn | 200 | 100% | 66% | 2.6 of 3 | 14.8 | 14.3 | 290 | 30% | 55% | 1.9 | 0.5 (0.5) |

## How steady is that?

The same three players with the enemy nudged a little (60 fights each).

| Change | Never | Always | Chooses |
|---|---|---|---|
| as built | 80% wins, 38% health | 88% wins, 32% health | 100% wins, 66% health |
| enemies hit 5% harder | 90% wins, 58% health | 90% wins, 32% health | 100% wins, 65% health |
| enemies hit 5% softer | 98% wins, 66% health | 17% wins, 5% health | 100% wins, 69% health |
| enemies return 3 later | 85% wins, 66% health | 72% wins, 10% health | 100% wins, 82% health |
| enemies return 3 sooner | 70% wins, 22% health | 8% wins, 1% health | 98% wins, 73% health |
