# Rhythm fight balance

4000 simulated fights per row on the real chart (341 notes). Made by `npm run rhythm-sim`.

| Target | Result | Range | |
|---|---|---|---|
| Even, hits 90%: wins nearly always | 100% | 95% to 100% | pass |
| Even, hits 75%: wins about half | 57% | 40% to 60% | pass |
| Even, hits 55%: loses nearly always | 0% | 0% to 5% | pass |
| Over-levelled, hits 55%: wins most of the time | 76% | 65% to 95% | pass |

| Fight | Notes hit | Wins | Party fell | Boss still standing | Quick / team / burst payoffs | Party health left on a win |
|---|---|---|---|---|---|---|
| Even fight | 95% (95%) | 100% | 0% | 0% | 0% / 13% / 87% | 84% |
| Even fight | 90% (90%) | 100% | 0% | 0% | 0% / 43% / 57% | 68% |
| Even fight | 85% (85%) | 99% | 0% | 1% | 1% / 68% / 31% | 52% |
| Even fight | 80% (80%) | 87% | 0% | 13% | 7% / 78% / 15% | 37% |
| Even fight | 75% (75%) | 57% | 6% | 37% | 15% / 78% / 7% | 26% |
| Even fight | 70% (70%) | 19% | 39% | 42% | 26% / 72% / 2% | 18% |
| Even fight | 65% (65%) | 2% | 83% | 15% | 42% / 57% / 1% | 13% |
| Even fight | 60% (60%) | 0% | 99% | 1% | 59% / 41% / 0% | 10% |
| Even fight | 55% (55%) | 0% | 100% | 0% | 73% / 27% / 0% | 0% |
| Even fight | 45% (45%) | 0% | 100% | 0% | 93% / 7% / 0% | 0% |
| Even fight | 35% (35%) | 0% | 100% | 0% | 99% / 1% / 0% | 0% |
| Over-levelled | 95% (95%) | 100% | 0% | 0% | 0% / 13% / 87% | 91% |
| Over-levelled | 90% (90%) | 100% | 0% | 0% | 0% / 43% / 57% | 81% |
| Over-levelled | 85% (85%) | 100% | 0% | 0% | 1% / 68% / 31% | 71% |
| Over-levelled | 80% (80%) | 100% | 0% | 0% | 7% / 78% / 15% | 62% |
| Over-levelled | 75% (75%) | 100% | 0% | 0% | 15% / 78% / 6% | 52% |
| Over-levelled | 70% (70%) | 100% | 0% | 0% | 27% / 71% / 2% | 43% |
| Over-levelled | 65% (65%) | 99% | 0% | 1% | 43% / 56% / 1% | 33% |
| Over-levelled | 60% (60%) | 94% | 0% | 6% | 60% / 40% / 0% | 24% |
| Over-levelled | 55% (55%) | 76% | 4% | 20% | 74% / 26% / 0% | 16% |
| Over-levelled | 45% (45%) | 8% | 75% | 17% | 93% / 7% / 0% | 7% |
| Over-levelled | 35% (35%) | 0% | 100% | 0% | 99% / 1% / 0% | 0% |

Hammering all four keys without looking, over-levelled party: every 100 ms hits 100%, loses; every 130 ms hits 54%, loses; every 200 ms hits 100%, loses; every 300 ms hits 100%, loses; every 400 ms hits 71%, loses.
