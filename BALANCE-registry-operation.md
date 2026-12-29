# The operation, played by scripts

96 operations, 16 of each player. `npm run registry-operation-sim` rewrites this. The players are plain: read the differences, not the absolute numbers.

| Player | Of the board done | Nights | People home | Said yes | Days | Heat at the end |
|---|---|---|---|---|---|---|
| planner | 33% | 1.9 | 1.8 | 2.4 | 5.4 | 2.9 |
| planner, likes to fight them out | 43% | 1.9 | 1.9 | 2.9 | 6.8 | 2.9 |
| loud, likes to fight them out | 43% | 1.5 | 0.9 | 2.2 | 6.1 | 5.4 |
| loud, likes the hunt | 47% | 2.0 | 0.6 | 2.2 | 7.9 | 4.7 |
| wanderer | 39% | 1.9 | 1.9 | 2.9 | 6.3 | 3.2 |
| planner, likes taking them back | 53% | 1.8 | 1.4 | 0.0 | 7.5 | 3.2 |

## The four nights

| Night | Reached | Fought | Won | Won with four or more jobs behind it | Won with fewer | Alarm | Captured each |
|---|---|---|---|---|---|---|---|
| Walk them out | 43 | 0 | - | - (0) | - (0) | - | - |
| Extraction under fire, Reyes | 35 | 35 | 94% | 94% (35) | - (0) | 40% | 0.3 |
| Extraction under fire, Imani | 37 | 37 | 70% | 72% (36) | 0% (1) | 62% | 1.5 |
| Extraction under fire, Teddy | 10 | 10 | 100% | 100% (10) | - (0) | 20% | 0.0 |
| Take them back | 27 | 27 | 89% | 89% (27) | - (0) | 81% | 0.6 |
| Take one of yours back | 2 | 2 | 50% | 50% (2) | - (0) | 100% | 1.0 |
| The hunt | 24 | 24 | 83% | 83% (24) | - (0) | 100% | 0.3 |

## Every job changes something on the night

Each job is done once on a bare operation. Shown: which values of the fight it moved, or what else.

| Job | What it moves |
|---|---|
| Trace | the meeting: opens it |
| Read their life | the meeting: opens the promise, and shows who can win them |
| Leave word | the meeting: trust to begin with |
| The meeting | the meeting: their yes: opens two of the four nights, and they help with their gift |
| Stand in | guards |
| Walk it | walk |
| Find a way in | entry |
| Plant a cache | cache |
| Lay the way out | exit |
| Shadow the ace | ace.reads.0, ace.reads.1, ace.known.0, ace.known.1 |
| Listen in | listen |
| Draw them off | wound.kaya, guards, ace.near, 2 days more |
| Thin the watch | wound.kaya, thin, ace.near |
| Work, clerk | fog |
| Work, dispatcher | van |
| Work, steward | guards |
| Do their favour, clerk | boat |
| Do their favour, dispatcher | van |
| Do their favour, steward | guards |
| Burn them, clerk | wound.kaya, cars, ace.near |
| Burn them, dispatcher | wound.kaya, novans, van, ace.near |
| Burn them, steward | wound.kaya, crowd, guards, ace.near |
| Train with a gift | trained.kaya:windstep |
| Lie low | wound.kaya, more |

Board reached by the planning players: 44%. Jobs that change nothing: 0.
