# Zoo loop: automatic players

Written by `npm run zoo-sim`. 300 runs each, the same seeds for all, the same reward rule for all. "Cleared" means the last fight was won with a life left.

| Player | Cleared the run | Fights won of 8 | Species discovered of 30 | Average gene of a birth | Average rarity of a birth |
|---|---|---|---|---|---|
| Highest grades | **11%** | 5.1 | 6.3 | 1.30 (0 = C, 3 = S) | 0.51 (0 = common, 3 = epic) |
| Rarest animal | **34%** | 6.2 | 7.5 | 0.83 (0 = C, 3 = S) | 1.64 (0 = common, 3 = epic) |
| Weighs everything | **61%** | 7.2 | 7.6 | 1.35 (0 = C, 3 = S) | 1.35 (0 = common, 3 = epic) |
| Weighs all but the enemy | **62%** | 7.2 | 7.5 | 1.37 (0 = C, 3 = S) | 1.35 (0 = common, 3 = epic) |
| Weighs, but never breeds on | **23%** | 5.7 | 7.6 | 1.08 (0 = C, 3 = S) | 0.98 (0 = common, 3 = epic) |

## Is the hand a decision? (the player that weighs everything)

- Played a lower-grade card while holding a higher one: **54%** of hands.
- Its cards were as good as simply playing the five highest grades: 44% of hands.
- It made the rarest animal that hand allowed: 87% of hands.
- More than one animal was possible when it committed: 4% of hands. Cards played: 4.8.

## Fight by fight (the player that weighs everything)

| Fight | Won | Blows | Births: common / uncommon / rare / epic |
|---|---|---|---|
| 1 | 100% | 23 | 8% / 60% / 24% / 8% |
| 2 | 100% | 29 | 11% / 56% / 26% / 7% |
| 3 | 100% | 28 | 12% / 61% / 18% / 10% |
| 4 | 96% | 36 | 9% / 57% / 25% / 9% |
| 5 | 88% | 36 | 8% / 52% / 29% / 11% |
| 6 | 86% | 35 | 11% / 49% / 24% / 16% |
| 7 | 85% | 34 | 16% / 47% / 25% / 11% |
| 8 | 64% | 38 | 12% / 51% / 26% / 11% |

Born most often: Bear 467, Turtle 257, Bull 203, Lion 170, Cheetah 157, Tiger 122. Never born: none.

## The thing to protect

- Well bred (all A) with no counter against badly bred (C and B) with the counter, same species: the well-bred side wins **100%**.
- The counter alone, equal animals: the side with it wins 95%.
- Uncommons bred to all A against rares fresh from the deck (B, B, C, B): 97%.

## What one grade is worth

| All five one grade higher in | Wins |
|---|---|
| Power (B to A) | 89% |
| Speed (B to A) | 82% |
| Toughness (B to A) | 88% |
| Instinct (B to A) | 79% |
