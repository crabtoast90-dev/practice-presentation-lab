# The operation, played by scripts

96 operations, 16 of each player. `npm run registry-operation-sim` rewrites this. The players are plain: read the differences, not the absolute numbers.

| Player | Of the board done | Nights | People home | Said yes | Days | Heat at the end |
|---|---|---|---|---|---|---|
| planner | 33% | 1.9 | 1.8 | 2.4 | 5.4 | 2.9 |
| planner, likes to fight them out | 42% | 1.9 | 1.9 | 2.9 | 6.7 | 2.9 |
| loud, likes to fight them out | 42% | 1.6 | 0.8 | 2.3 | 6.3 | 5.8 |
| loud, likes the hunt | 48% | 2.0 | 0.6 | 2.3 | 7.8 | 4.5 |
| wanderer | 39% | 1.9 | 1.8 | 2.9 | 6.3 | 2.8 |
| planner, likes taking them back | 55% | 2.0 | 1.8 | 0.0 | 7.7 | 2.1 |

## The four nights

| Night | Reached | Fought | Won | Won with four or more jobs behind it | Won with fewer | Alarm | Captured each |
|---|---|---|---|---|---|---|---|
| Walk them out | 45 | 0 | - | - (0) | - (0) | - | - |
| Extraction under fire, Reyes | 35 | 35 | 83% | 83% (35) | - (0) | 46% | 0.6 |
| Extraction under fire, Imani | 37 | 37 | 73% | 75% (36) | 0% (1) | 68% | 1.6 |
| Extraction under fire, Teddy | 11 | 11 | 91% | 91% (11) | - (0) | 18% | 0.3 |
| Take them back | 30 | 30 | 97% | 97% (30) | - (0) | 23% | 0.3 |
| Take one of yours back | 1 | 1 | 0% | 0% (1) | - (0) | 100% | 3.0 |
| The hunt | 23 | 23 | 91% | 91% (23) | - (0) | 100% | 0.2 |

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
