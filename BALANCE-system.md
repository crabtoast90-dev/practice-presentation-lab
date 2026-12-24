# Balance of the wandering system

Written by `npm run system-sim` from 1000 games a row against the Vanth. 30 worlds, 30 turns. Computer players show whether choices matter, not whether they are fun.

Player | wins the game | its middle score | the Vanth's | middle gap | worlds surveyed | worlds captured | fights | fights won | planets at the end
--- | --- | --- | --- | --- | --- | --- | --- | --- | ---
Plays like the Vanth | 63% | 494 | 415 | 137 | 25.6 | 5.7 | 3.5 | 80% | 5.5
Never moves its rings | 36% | 458 | 508 | 130 | 25.6 | 5.8 | 3.3 | 50% | 5.5
Sets its rings for income only | 53% | 561 | 524 | 148 | 25.8 | 6.1 | 3.2 | 46% | 5.6
Only economy buildings | 49% | 501 | 483 | 136 | 25.7 | 6.0 | 3.4 | 61% | 5.5
Only military buildings | 43% | 378 | 405 | 116 | 25.5 | 5.5 | 3.5 | 80% | 5.4
Always goes for the rarest world | 48% | 444 | 446 | 130 | 26.8 | 6.7 | 2.7 | 67% | 5.5
Never attacks | 44% | 443 | 475 | 141 | 26.5 | 6.8 | 1.9 | 61% | 5.6
Attacks at even odds | 49% | 369 | 395 | 123 | 25.4 | 5.4 | 3.7 | 91% | 5.2

## 1. Snowball

- The side that **lost the first fight still won the game 41%** of the time (993 games with a fight). 50% would mean the first fight decides nothing.
- It won the next fight 13% of the time.
- The side ahead at half time won 70%.
- First fight on turn 15 (middle), it knocked out 4.5 of the loser's buildings and 1.2 of the winner's, and darkened 1.6 of the loser's planets.
- All fights: 31.5 s long at normal speed (15% end early with everything dark), 39.9 actions. Spoils 33 Supply in the middle, against a turn's income of 16.

## 2. Placement

A player who never moves its rings wins 36% of games, one who sets them for income only 53%, one who sets them for the moment 63%.

Planets held | orders that would win a fight now | best order | middle order | worst order (share of hull left, mine minus theirs)
--- | --- | --- | --- | ---
3 | 50% | 0.35 | 0.23 | 0.05
4 | 55% | 0.30 | 0.14 | -0.04
5 | 67% | 0.55 | 0.31 | 0.07

In 29% of the positions looked at, the order alone decides who would win.

## 3. Buildings

Only economy wins 49%, only military 43%, choosing each time 63%. The one that chooses builds economy 67% of the time: 87% in turns 1 to 10, 60% in 11 to 20, 65% after.

## 4. Capture

Always going for the rarest world it knows wins 48%, weighing each one 63%.

World | player takes it | Vanth take it | middle turn | player wins with it
--- | --- | --- | --- | ---
Pyrrha (rare, beam) | 25% | 27% | 13 | 69%
Helion (rare, pulse) | 31% | 39% | 14 | 70%
Skadi (rare, shield) | 24% | 33% | 16 | 56%
Thalor (rare, repair) | 20% | 29% | 16 | 55%
Morrow (legendary, cannon) | 54% | 40% | 16 | 67%
Aurelune (legendary, prosper) | 34% | 41% | 22 | 76%
Common, red (6) | 19% each | 19% each | | 60%
Common, blue (5) | 13% each | 13% each | | 60%
Common, green (4) | 10% each | 10% each | | 56%
Common, gold (9) | 17% each | 17% each | | 69%

Places open at the end: 5.9. Supply left over: 262. By taste of the Vanth, the player wins: heat 65%, cold 70%, water 68%, light 50%. Fight years: 2.
