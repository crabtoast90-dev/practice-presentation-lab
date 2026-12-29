# The operation, played by scripts

96 operations, 16 of each player. `npm run registry-operation-sim` rewrites this. The players are plain: read the differences, not the absolute numbers.

| Player | Of the board done | Nights | People home | Said yes | Days | Heat at the end |
|---|---|---|---|---|---|---|
| planner | 33% | 2.0 | 1.9 | 2.5 | 5.5 | 2.9 |
| planner, likes to fight them out | 44% | 1.8 | 1.7 | 3.0 | 6.8 | 3.4 |
| loud, likes to fight them out | 42% | 1.5 | 0.8 | 2.1 | 6.1 | 6.2 |
| loud, likes the hunt | 45% | 1.9 | 0.5 | 1.9 | 7.3 | 4.9 |
| wanderer | 40% | 1.9 | 1.6 | 2.9 | 6.3 | 3.1 |
| planner, likes taking them back | 55% | 2.0 | 1.6 | 0.0 | 7.8 | 3.4 |

## The four nights

| Night | Reached | Fought | Won | Won with four or more jobs behind it | Won with fewer | Alarm | Captured each |
|---|---|---|---|---|---|---|---|
| Walk them out | 45 | 0 | - | - (0) | - (0) | - | - |
| Extraction under fire, Reyes | 30 | 30 | 80% | 80% (30) | - (0) | 50% | 0.9 |
| Extraction under fire, Imani | 39 | 39 | 72% | 71% (38) | 100% (1) | 82% | 1.7 |
| Extraction under fire, Teddy | 8 | 8 | 88% | 88% (8) | - (0) | 50% | 0.5 |
| Take them back | 31 | 31 | 84% | 84% (31) | - (0) | 71% | 1.1 |
| Take one of yours back | 0 | 0 | - | - (0) | - (0) | - | - |
| The hunt | 24 | 24 | 63% | 63% (24) | - (0) | 100% | 1.0 |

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
