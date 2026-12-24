# Balance of the wandering system

Written by `npm run system-sim` from 1000 games a row against the Vanth. 30 worlds, 30 turns. Computer players show whether choices matter, not whether they are fun.

Player | wins the game | its middle score | the Vanth's | middle gap | worlds surveyed | worlds captured | fights | fights won | planets at the end
--- | --- | --- | --- | --- | --- | --- | --- | --- | ---
Plays like the Vanth | 63% | 433 | 372 | 144 | 28.7 | 6.1 | 3.1 | 79% | 5.5
Never moves its rings | 38% | 405 | 467 | 139 | 28.7 | 6.2 | 2.9 | 52% | 5.4
Sets its rings for income only | 49% | 487 | 482 | 149 | 28.8 | 6.4 | 2.9 | 46% | 5.6
Only economy buildings | 51% | 454 | 439 | 143 | 28.6 | 6.4 | 3.1 | 58% | 5.5
Only military buildings | 50% | 359 | 367 | 115 | 28.7 | 5.9 | 3.2 | 78% | 5.4
Always goes for the rarest world | 44% | 395 | 420 | 142 | 28.7 | 6.2 | 2.6 | 63% | 5.4
Never attacks | 43% | 388 | 447 | 144 | 28.9 | 6.8 | 1.8 | 64% | 5.5
Attacks at even odds | 46% | 316 | 354 | 117 | 28.7 | 5.8 | 3.3 | 86% | 5.2

## 1. Snowball

- The side that **lost the first fight still won the game 39%** of the time (993 games with a fight). 50% would mean the first fight decides nothing.
- It won the next fight 24% of the time.
- The side ahead at half time won 67%.
- First fight on turn 13 (middle), it knocked out 4.0 of the loser's buildings and 1.1 of the winner's, and darkened 1.7 of the loser's planets.
- All fights: 31.4 s long at normal speed (17% end early with everything dark), 39.1 actions. Spoils 24 Supply in the middle, against a turn's income of 13.

## 2. Placement

A player who never moves its rings wins 38% of games, one who sets them for income only 49%, one who sets them for the moment 63%.

Planets held | orders that would win a fight now | best order | middle order | worst order (share of hull left, mine minus theirs)
--- | --- | --- | --- | ---
3 | 53% | 0.30 | 0.17 | -0.06
4 | 54% | 0.35 | 0.14 | -0.10
5 | 60% | 0.49 | 0.21 | -0.06

In 34% of the positions looked at, the order alone decides who would win.

## 3. Buildings

Only economy wins 51%, only military 50%, choosing each time 63%. The one that chooses builds economy 55% of the time: 78% in turns 1 to 10, 53% in 11 to 20, 51% after.

## 4. Capture

Always going for the rarest world it knows wins 44%, weighing each one 63%.

World | player takes it | Vanth take it | middle turn | player wins with it
--- | --- | --- | --- | ---
Pyrrha (rare, beam) | 30% | 37% | 14 | 68%
Helion (rare, pulse) | 36% | 50% | 13 | 62%
Skadi (rare, shield) | 35% | 46% | 16 | 53%
Thalor (rare, repair) | 26% | 42% | 17 | 48%
Morrow (legendary, cannon) | 59% | 39% | 14 | 71%
Aurelune (legendary, prosper) | 34% | 32% | 25 | 77%
Common, red (6) | 19% each | 19% each | | 59%
Common, blue (5) | 14% each | 14% each | | 60%
Common, green (4) | 11% each | 10% each | | 56%
Common, gold (9) | 17% each | 15% each | | 68%

Places open at the end: 5.8. Supply left over: 112. By taste of the Vanth, the player wins: heat 58%, cold 75%, water 73%, light 45%. Fight years: 2.
