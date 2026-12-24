# Report: 3D grid fight, Tidewatch (2026-12-24)
Page: https://crabtoast90-dev.github.io/practice-presentation-lab/grid.html. Cost $0.14 of $5, all sound effects. An original game on the kind of rules Othercide uses: its own name, fighters, enemies, place and sounds.

**The questions:** is a 0 to 100 timeline more interesting than plain move-then-act turns; does the half-way rule give a real choice each turn; how close can our 3D figures get to a look Brian would accept.

## Where every number came from
*Seen* = read off Brian's screenshots. *Published* = players' wikis and guides, read through search summaries only, so second-hand. *Guess* = ours.

Thing | Value here | Source
--- | --- | ---
Timeline 0 to 100, 100 points a turn, 50 left returns at 50, less returns at 100 | same | Brian's brief, published
Step straight / diagonal | 7 / 10 | published
Side hit, behind hit | x1.25 with half dodge, x1.5 with no dodge | published
How far round counts as behind | 150 degrees | published about 153
Armour | taken off each hit at the end | published
Least damage a hit can do | 5 | guess
Great sword blow | 30 points, 590 + 72 | published
Pistols | 25 points, 3 x (50 + a third of 72), 5 tiles | points seen; 5 or 6 tiles, sources differ
Covering shot | 10% health, reach 10 | health seen; reach: one source says 10, one unlimited
Covering shot fires 2 shots, once, until her next turn | 2 | guess
Delayed great blow | 30 points, lands after 30, 800 + 72, two tiles, ends the turn | guess
Spear | 30 points, 3 x (164 + a third of 72) | guess
Shield push | delays 25 | published
Shield push cost and damage | 20 points, 60 + a third of 72 | guess
Shield fighter cannot be delayed | yes | guess
Pistol fighter | 466 health, 27 armour, 11% dodge, 72 bonus, 5% critical | seen
Critical size | x1.38 | read from a blurry line, partly a guess
Shield fighter | 600 health, 2% dodge | seen
Shield fighter armour | 60 | guess
Sword fighter | 19 armour, 12% dodge | armour seen at an unknown level; dodge a guess
Sword fighter health | 540 | guess
Small enemy, all numbers (250 health, 8 armour, 10% dodge, 6 tiles, 2 x 88, back in 40) | | guess; its habit (furthest fighter, the rest surround) published
Big enemy health | 700 | **raised on purpose**, published 535 to 565: one front blow would always kill it and facing would not matter
Big enemy armour | 30 | published 25 to 35
Big enemy blow | 320, wind-up 380 after 25, strikes back for 120 | published "up to 400"; the split is a guess
Big enemy movement, return | 4 tiles, back in 55 | movement published as 6, lowered; return a guess
Board | 12 by 11 with columns and a pool | guess
Enemies | 5, then 4 at 95 and 4 at 190, shown 45 ahead | guess
Everyone's starting place on the timeline | | guess
Turning on the spot for free | yes | guess, added after the fresh player's game

## Scripted players
Three automatic players weigh a turn the same way and differ only in how much they may spend. 300 fights each, shuffled openings (`BALANCE-grid.md`).

Player | Wins | Health left | Her turns | Enemy turns | Turns past half-way
--- | --- | --- | --- | --- | ---
Never past half-way | 95% | 62% | 18.6 | 18.8 | 0%
Always past half-way | 64% | 29% | 10.6 | 19.4 | 94%
Chooses each turn | 98% | 73% | 13.8 | 14.2 | 38%

- Always going past half-way is clearly bad. Never doing it is safe, but takes a third more turns and costs some health. Choosing is best, by a modest margin on wins (98 against 95).
- The hunt is easy for a careful player. The order of the three stays the same when the enemy is nudged 5% harder or a little faster.
- **Length:** about 14 turns of hers and 14 of theirs. The moves alone take 2.7 minutes on the page clock (4.8 in the fresh player's 16-turn game); thinking time comes on top and was not measured.

## Fresh player (an agent that had not seen the code, playing by hand from screenshots)
Won in 16 turns with two of three standing. About nine of 16 turns were real decisions; the empty ones were nearly all Wren's.
- **Half-way rule:** a real choice on five turns, mostly Maren's: getting behind something and landing one huge blow costs just over 50. For Wren it does nothing: two volleys cost exactly 50 and the covering shot costs health, not points, so "shoot, shoot, cover, back at 50" is free. That comes from the studied numbers, so it was left as it is.
- **What it used to decide:** the ghost portrait at 50 or 100 and the count of enemy turns before then.
- **Fixed after it:** she can now turn on the spot for free and hits on her own back are explained; enemy cards say who they would really hit; critical chance, "that would kill her" and "nobody is there now" are shown; a covering shot that runs out says so; waves left are counted; small enemies no longer survive a side volley on 5 health; Maren's plume; close-ups that hid the target.
- **Left:** figures bunch up when six or more meet, and tall ones hide the tile behind them (turn the view). The changed version has been through the automatic check, not a second fresh player.

## Could not be checked here
- Frame rate: the cloud has no graphics card. A frame draws about 680,000 triangles; the page lowers its own resolution when it is slow.
- Sound: nobody has listened to it. Levels were set by measurement.
- The fan wiki pages themselves: opening them was blocked, so published numbers come from search summaries.
