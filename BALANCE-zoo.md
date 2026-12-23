# Zoo loop: automatic players

Written by `npm run zoo-sim`. 300 runs each, the same seeds for all, the same reward rule for all. "Cleared" means the last fight was won with a life left.

| Player | Cleared the run | Fights won of 8 | Species discovered of 30 | Average gene of a birth | Average rarity of a birth |
|---|---|---|---|---|---|
| Highest grades | **5%** | 4.8 | 6.2 | 1.24 (0 = C, 3 = S) | 0.49 (0 = common, 3 = epic) |
| Rarest animal | **28%** | 6.1 | 7.3 | 0.81 (0 = C, 3 = S) | 1.61 (0 = common, 3 = epic) |
| Weighs everything | **46%** | 6.8 | 7.5 | 1.27 (0 = C, 3 = S) | 1.30 (0 = common, 3 = epic) |
| Weighs all but the enemy | **47%** | 6.9 | 7.5 | 1.29 (0 = C, 3 = S) | 1.30 (0 = common, 3 = epic) |
| Weighs, but never breeds on | **14%** | 5.4 | 7.6 | 1.01 (0 = C, 3 = S) | 0.98 (0 = common, 3 = epic) |

## Is the hand a decision? (the player that weighs everything)

- Played a lower-grade card while holding a higher one: **53%** of hands.
- Its cards were as good as simply playing the five highest grades: 45% of hands.
- It made the rarest animal that hand allowed: 87% of hands.
- More than one animal was possible when it committed: 5% of hands. Cards played: 4.8.

## Fight by fight (the player that weighs everything)

| Fight | Won | Blows | Births: common / uncommon / rare / epic |
|---|---|---|---|
| 1 | 100% | 23 | 8% / 60% / 24% / 8% |
| 2 | 100% | 29 | 11% / 57% / 23% / 9% |
| 3 | 100% | 29 | 10% / 56% / 22% / 11% |
| 4 | 94% | 37 | 8% / 62% / 22% / 8% |
| 5 | 87% | 37 | 11% / 55% / 25% / 9% |
| 6 | 79% | 37 | 17% / 52% / 22% / 10% |
| 7 | 77% | 36 | 14% / 52% / 24% / 10% |
| 8 | 49% | 39 | 19% / 46% / 25% / 10% |

Born most often: Bear 501, Turtle 271, Bull 174, Lion 156, Cheetah 147, Scorpion 128. Never born: none.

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
