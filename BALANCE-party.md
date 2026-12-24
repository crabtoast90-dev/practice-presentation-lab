# Party fight: what the automatic players found

Written by `npm run party-sim`. These numbers show where the fight may be hollow. They do not show that it is fun.

## One fight

| Player | Guard | Wins | Minutes | Hero turns | Enemy turns | Attacks landed in full | Pressing | Guarding | Choosing | Watching |
|---|---|---|---|---|---|---|---|---|---|---|
| perfect (lands 100%) | on | 100% | 0.8 | 5.0 | 1.7 | 100% | 26% | 1% | 46% | 27% |
| good (lands 88%) | on | 100% | 1.2 | 7.9 | 2.1 | 68% | 22% | 1% | 50% | 27% |
| twothirds (lands 67%) | on | 99% | 2.2 | 15.1 | 4.9 | 32% | 18% | 3% | 51% | 28% |
| beginner (lands 50%) | on | 60% | 3.3 | 22.9 | 8.7 | 17% | 16% | 4% | 52% | 29% |
| perfect (lands 100%) | off | 100% | 0.8 | 5.0 | 1.7 | 100% | 26% | 0% | 46% | 28% |
| good (lands 88%) | off | 100% | 1.2 | 7.8 | 2.1 | 68% | 22% | 0% | 50% | 28% |
| twothirds (lands 67%) | off | 99% | 2.2 | 15.1 | 4.9 | 32% | 18% | 0% | 51% | 31% |
| beginner (lands 50%) | off | 76% | 3.6 | 25.0 | 9.0 | 16% | 16% | 0% | 52% | 32% |

## Is one attack nearly always right?

At every hero turn of 80 fights, each choice was tried and the rest of the fight played out 30 times. This is how often each attack was the best one.

| Player | Hero | Quick | Heavy | Special | Finisher (when ready) | Turns where it mattered little |
|---|---|---|---|---|---|---|
| perfect | Aldric | 54% | 46% | 0% | 0% | 96% |
| perfect | Wren | 38% | 15% | 47% | 0% | 75% |
| perfect | Odile | 49% | 51% | 0% | 0% | 43% |
| twothirds | Aldric | 40% | 25% | 36% | 92% | 53% |
| twothirds | Wren | 51% | 34% | 15% | 100% | 50% |
| twothirds | Odile | 33% | 34% | 33% | 67% | 47% |

## Spamming one attack

One hero uses only that attack (and finishers) while the other two choose sensibly; then all three do it.

| Player | Who | Choosing | Only quick | Only heavy | Only special |
|---|---|---|---|---|---|
| perfect | Aldric | 100%, 7 turns, 96% health | 100%, 7 turns, 100% health | 100%, 6 turns, 96% health | 100%, 9 turns, 93% health |
| perfect | Wren | 100%, 7 turns, 96% health | 100%, 9 turns, 98% health | 100%, 7 turns, 95% health | 100%, 8 turns, 100% health |
| perfect | Odile | 100%, 7 turns, 96% health | 100%, 10 turns, 100% health | 100%, 7 turns, 96% health | 100%, 11 turns, 98% health |
| perfect | Everyone | 100%, 7 turns, 96% health | 100%, 18 turns, 77% health | 100%, 6 turns, 96% health | 100%, 16 turns, 100% health |
| good | Aldric | 100%, 10 turns, 94% health | 100%, 12 turns, 85% health | 100%, 9 turns, 90% health | 100%, 12 turns, 83% health |
| good | Wren | 100%, 10 turns, 94% health | 100%, 13 turns, 91% health | 100%, 11 turns, 91% health | 100%, 11 turns, 92% health |
| good | Odile | 100%, 10 turns, 94% health | 100%, 13 turns, 91% health | 100%, 10 turns, 94% health | 100%, 15 turns, 93% health |
| good | Everyone | 100%, 10 turns, 94% health | 100%, 21 turns, 66% health | 100%, 9 turns, 85% health | 100%, 20 turns, 95% health |
| twothirds | Aldric | 98%, 20 turns, 64% health | 98%, 24 turns, 54% health | 96%, 20 turns, 54% health | 98%, 23 turns, 61% health |
| twothirds | Wren | 98%, 20 turns, 64% health | 99%, 24 turns, 62% health | 97%, 21 turns, 57% health | 95%, 23 turns, 57% health |
| twothirds | Odile | 98%, 20 turns, 64% health | 97%, 25 turns, 59% health | 97%, 21 turns, 58% health | 94%, 29 turns, 63% health |
| twothirds | Everyone | 98%, 20 turns, 64% health | 92%, 34 turns, 43% health | 84%, 21 turns, 40% health | 78%, 35 turns, 57% health |

## The three-fight run

| Player | Guard | Run won | Reached fight 2 | Reached fight 3 | Minutes (won runs) | Minutes per fight | Health after fights 1, 2, 3 |
|---|---|---|---|---|---|---|---|
| perfect | on | 100% | 100% | 100% | 2.8 | 1.0, 0.9, 0.9 | 93%, 93%, 85% |
| good | on | 100% | 100% | 100% | 4.0 | 1.4, 1.2, 1.4 | 93%, 89%, 74% |
| twothirds | on | 49% | 100% | 86% | 7.5 | 2.6, 2.5, 2.4 | 71%, 56%, 41% |
| beginner | on | 0% | 77% | 9% | 8.6 | 4.1, 2.9, 2.4 | 53%, 48%, 49% |
| perfect | off | 100% | 100% | 100% | 2.8 | 1.0, 0.9, 0.9 | 89%, 89%, 77% |
| good | off | 100% | 100% | 100% | 4.0 | 1.4, 1.2, 1.5 | 91%, 87%, 69% |
| twothirds | off | 50% | 100% | 84% | 7.5 | 2.6, 2.5, 2.5 | 71%, 54%, 39% |
| beginner | off | 2% | 98% | 21% | 10.8 | 4.4, 3.4, 2.9 | 59%, 45%, 31% |

| Always taking this reward (good player) | Run won |
|---|---|
| A new attack | 99% |
| A longer combo | 100% |
| A heal | 100% |
