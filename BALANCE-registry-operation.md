# The operation, played by scripts

96 operations, 16 of each player. `npm run registry-operation-sim` rewrites this. The players are plain: read the differences, not the absolute numbers.

| Player | Of the board done | Nights | People home | Said yes | Days | Heat at the end |
|---|---|---|---|---|---|---|
| planner | 33% | 1.9 | 1.8 | 2.4 | 5.4 | 3.1 |
| planner, likes to fight them out | 43% | 1.9 | 1.8 | 2.9 | 6.7 | 3.8 |
| loud, likes to fight them out | 42% | 1.5 | 0.8 | 2.1 | 6.1 | 5.9 |
| loud, likes the hunt | 45% | 1.9 | 0.5 | 1.9 | 7.3 | 4.9 |
| wanderer | 40% | 1.9 | 1.9 | 2.9 | 6.3 | 3.5 |
| planner, likes taking them back | 55% | 2.0 | 1.8 | 0.0 | 7.8 | 2.6 |

## The four nights

| Night | Reached | Fought | Won | Won with four or more jobs behind it | Won with fewer | Alarm | Captured each |
|---|---|---|---|---|---|---|---|
| Walk them out | 46 | 0 | - | - (0) | - (0) | - | - |
| Extraction under fire, Reyes | 30 | 30 | 90% | 90% (30) | - (0) | 63% | 0.8 |
| Extraction under fire, Imani | 39 | 39 | 72% | 74% (38) | 0% (1) | 97% | 1.8 |
| Extraction under fire, Teddy | 8 | 8 | 75% | 75% (8) | - (0) | 25% | 0.6 |
| Take them back | 31 | 31 | 97% | 97% (31) | - (0) | 48% | 0.2 |
| Take one of yours back | 0 | 0 | - | - (0) | - (0) | - | - |
| The hunt | 24 | 24 | 71% | 71% (24) | - (0) | 100% | 0.8 |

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
