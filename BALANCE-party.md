# Party fight: what the automatic players found

Written by `npm run party-sim`. These numbers show where the fight may be hollow. They do not show that it is fun.

## One fight

| Player | Guard | Wins | Minutes | Hero turns | Enemy turns | Attacks landed in full | Pressing | Guarding | Choosing | Watching |
|---|---|---|---|---|---|---|---|---|---|---|
| perfect (lands 100%) | on | 100% | 2.3 | 12.6 | 11.0 | 100% | 27% | 6% | 40% | 27% |
| good (lands 88%) | on | 100% | 3.4 | 20.5 | 12.2 | 65% | 23% | 5% | 45% | 27% |
| twothirds (lands 67%) | on | 100% | 6.7 | 44.2 | 18.8 | 34% | 19% | 4% | 50% | 28% |
| beginner (lands 50%) | on | 25% | 9.4 | 63.7 | 29.6 | 20% | 16% | 4% | 51% | 29% |
| perfect (lands 100%) | off | 100% | 2.3 | 12.6 | 11.0 | 100% | 27% | 0% | 40% | 33% |
| good (lands 88%) | off | 100% | 3.4 | 20.5 | 12.2 | 66% | 23% | 0% | 45% | 32% |
| twothirds (lands 67%) | off | 100% | 6.7 | 44.1 | 18.5 | 34% | 19% | 0% | 50% | 32% |
| beginner (lands 50%) | off | 69% | 11.6 | 79.3 | 31.5 | 17% | 16% | 0% | 51% | 32% |

## Is one attack nearly always right?

At every hero turn of 80 fights, each choice was tried and the rest of the fight played out 30 times. This is how often each attack was the best one.

| Player | Hero | Quick | Heavy | Special | Finisher (when ready) | Turns where it mattered little |
|---|---|---|---|---|---|---|
| perfect | Aldric | 28% | 35% | 37% | 73% | 80% |
| perfect | Wren | 33% | 11% | 56% | 85% | 73% |
| perfect | Odile | 33% | 42% | 25% | 99% | 48% |
| twothirds | Aldric | 42% | 24% | 35% | 62% | 62% |
| twothirds | Wren | 52% | 31% | 18% | 52% | 61% |
| twothirds | Odile | 32% | 14% | 53% | 51% | 51% |

## Spamming one attack

One hero uses only that attack (and finishers) while the other two choose sensibly; then all three do it.

| Player | Who | Choosing | Only quick | Only heavy | Only special |
|---|---|---|---|---|---|
| perfect | Aldric | 100%, 23 turns, 86% health | 100%, 25 turns, 83% health | 100%, 21 turns, 83% health | 100%, 26 turns, 85% health |
| perfect | Wren | 100%, 23 turns, 86% health | 100%, 26 turns, 85% health | 100%, 23 turns, 85% health | 100%, 23 turns, 86% health |
| perfect | Odile | 100%, 23 turns, 86% health | 100%, 24 turns, 88% health | 100%, 24 turns, 85% health | 100%, 28 turns, 99% health |
| perfect | Everyone | 100%, 23 turns, 86% health | 100%, 29 turns, 83% health | 100%, 21 turns, 83% health | 100%, 37 turns, 100% health |
| good | Aldric | 100%, 33 turns, 75% health | 100%, 34 turns, 72% health | 100%, 31 turns, 72% health | 100%, 33 turns, 78% health |
| good | Wren | 100%, 33 turns, 75% health | 100%, 37 turns, 76% health | 100%, 34 turns, 74% health | 100%, 34 turns, 73% health |
| good | Odile | 100%, 33 turns, 75% health | 100%, 36 turns, 73% health | 100%, 33 turns, 74% health | 100%, 43 turns, 97% health |
| good | Everyone | 100%, 33 turns, 75% health | 100%, 46 turns, 69% health | 100%, 33 turns, 67% health | 100%, 47 turns, 98% health |
| twothirds | Aldric | 100%, 63 turns, 49% health | 97%, 69 turns, 42% health | 96%, 64 turns, 38% health | 98%, 68 turns, 48% health |
| twothirds | Wren | 100%, 63 turns, 49% health | 100%, 68 turns, 50% health | 97%, 67 turns, 41% health | 97%, 68 turns, 43% health |
| twothirds | Odile | 100%, 63 turns, 49% health | 99%, 70 turns, 47% health | 99%, 64 turns, 45% health | 100%, 83 turns, 89% health |
| twothirds | Everyone | 100%, 63 turns, 49% health | 94%, 87 turns, 34% health | 60%, 69 turns, 15% health | 99%, 97 turns, 88% health |

## The three-fight run

| Player | Guard | Run won | Reached fight 2 | Reached fight 3 | Minutes (won runs) | Minutes per fight | Health after fights 1, 2, 3 |
|---|---|---|---|---|---|---|---|
| perfect | on | 100% | 100% | 100% | 9.2 | 2.7, 3.1, 3.5 | 90%, 78%, 61% |
| good | on | 96% | 100% | 100% | 13.3 | 3.9, 4.3, 5.1 | 81%, 62%, 37% |
| twothirds | on | 11% | 100% | 65% | 25.3 | 7.6, 8.2, 6.6 | 63%, 35%, 26% |
| beginner | on | 0% | 77% | 0% | - | 13.4, 6.8, 4.0 | 35%, 57%, 0% |
| perfect | off | 100% | 100% | 100% | 9.2 | 2.7, 3.1, 3.5 | 83%, 66%, 41% |
| good | off | 88% | 100% | 100% | 13.3 | 3.9, 4.2, 5.1 | 77%, 56%, 30% |
| twothirds | off | 7% | 100% | 75% | 24.9 | 7.5, 8.5, 6.5 | 63%, 33%, 24% |
| beginner | off | 0% | 98% | 5% | - | 13.7, 9.6, 5.9 | 39%, 32%, 0% |

| Always taking this reward (good player) | Run won |
|---|---|
| A new attack | 92% |
| A longer combo | 96% |
| A heal | 100% |
