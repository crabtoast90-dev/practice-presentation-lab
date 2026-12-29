# What each resource, planet, technology and calling of the capital is worth, by difficulty

Made every night on GitHub's machines (`.github/workflows/nightly.yml`), or by `npm run galaxy4-sim -- --foes=fierce --kinds=std --n=200` (and with `--size=large`): the first player thinks like the rivals but has no bonus. The same between equals: `BALANCE-galaxy4.md`.

## Fierce, Standard map

### What each resource is worth

From 5000 games on 5000 maps (numbers 1 to 5000), rules number 7. The games are played by the computer players, the four rivals with the bonus of Fierce, so this is what a resource is worth to them. A fifth is even.

| Worlds held that earn it | Year | Systems with none or one win | With two or three | With four or more | Goes together with winning | Sure |
|---|---|---|---|---|---|---|
| Energy | 30 | 22% (12765) | 18% (10506) | 16% (1729) | -0.06 ±0.01 | yes |
| Energy | 60 | 22% (11412) | 19% (11056) | 15% (2532) | -0.06 ±0.01 | yes |
| Food | 30 | 16% (12942) | 22% (10443) | 38% (1615) | +0.14 ±0.01 | yes |
| Food | 60 | 17% (12354) | 19% (7999) | 31% (4647) | +0.14 ±0.01 | yes |
| Science | 30 | 17% (12756) | 23% (10736) | 27% (1508) | +0.09 ±0.01 | yes |
| Science | 60 | 18% (13117) | 22% (10114) | 25% (1769) | +0.07 ±0.01 | yes |
| Prestige | 30 | 22% (19600) | 14% (5160) | 9% (240) | -0.11 ±0.01 | yes |
| Prestige | 60 | 23% (13648) | 17% (9113) | 12% (2239) | -0.10 ±0.01 | yes |

| Earned a year, all four taken together | Year | The winner earned | The others | Ten more a year goes with | The usual gap | That gap goes with | Sure |
|---|---|---|---|---|---|---|---|
| Energy | 30 | 55 | 52 | +0.1 ±0.2 points | 28 | 0 ±0 points | no |
| Energy | 60 | 173 | 144 | +0.2 ±0.0 points | 108 | +2 ±1 points | yes |
| Food | 30 | 76 | 63 | +1.4 ±0.1 points | 42 | +6 ±1 points | yes |
| Food | 60 | 204 | 160 | +0.3 ±0.0 points | 128 | +4 ±1 points | yes |
| Science | 30 | 68 | 62 | +0.9 ±0.1 points | 46 | +5 ±1 points | yes |
| Science | 60 | 173 | 155 | +0.2 ±0.0 points | 98 | +2 ±0 points | yes |
| Prestige | 30 | 26 | 30 | -0.7 ±0.3 points | 22 | -2 ±1 points | yes |
| Prestige | 60 | 115 | 120 | -0.2 ±0.1 points | 89 | -2 ±0 points | yes |

How the numbers were reached:
- **Worlds held:** how many worlds earning the resource a system had on its rings, awake or not, counted at the start of the year; in brackets how many systems that was. "Goes together with winning" compares the five systems of the same game: 0 is no link at all, +1 would mean that whoever holds most always wins.
- **Earned a year:** what planets, capital and technologies bring in, with every planet awake. Fights, comets and wrecks are left out, and so is the bonus a rival gets from the difficulty, so its extra earnings are not read as worth.
- **Ten more a year:** how many points of chance out of a hundred go with ten more of it, while the other three stay as they are, comparing only systems of the same game. Ten is much in year 30 and little in year 60, so "the usual gap" says how far apart the systems of one game typically are, and what that much more goes with. Prestige is the score itself, so part of its number is no surprise.
- **Sure:** the margin (±) is where 95 of 100 redraws of the maps fall; "no" means that the number could be nothing but chance. Going together is not the same as causing: a system that is winning also has the Energy for more worlds.

### What each planet is worth

From 5000 games, counted from run to run since rules number 7. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even, and a world a system begins the game with is not counted as taken.

| Rarity | Its holder at the end won | Allowing for who took it | Worlds held at the end, all games |
|---|---|---|---|
| The Heart | 81% | +21 ±1 | 4944 |
| Legendary | 32% | +4 ±1 | 26182 |
| Rare | 18% | -1 ±1 | 39384 |
| Common | 13% | -1 ±1 | 70832 |

| World | Rarity | Earns | Its holder at the end won | Holder's place | Taken in year | Allowing for who took it | Games behind it | Taken in, of games it was in | |
|---|---|---|---|---|---|---|---|---|---|
| Cynosure | the Heart | Energy and Food and Science and Prestige | 81% | 1.3 | 67 | +21 ±1 | 4944 | 4966 of 5000 |  |
| Nivane | legendary | Food | 43% | 2.3 | 41 | +14 ±2 | 1271 | 1318 of 1407 |  |
| Orpheon | legendary | Science | 39% | 2.5 | 40 | +9 ±2 | 1315 | 1359 of 1432 |  |
| Isolde | legendary | Science | 38% | 2.4 | 40 | +8 ±2 | 1307 | 1340 of 1415 |  |
| Ondine | legendary | Food | 37% | 2.5 | 40 | +7 ±2 | 1347 | 1402 of 1470 |  |
| Gemina | legendary | Energy and Science | 37% | 2.4 | 39 | +9 ±2 | 1355 | 1398 of 1470 |  |
| Hestia | legendary | Food | 36% | 2.5 | 46 | +5 ±2 | 1225 | 1284 of 1409 |  |
| Thetis | legendary | Science | 36% | 2.5 | 41 | +8 ±2 | 1174 | 1271 of 1422 |  |
| Corvane | legendary | Science | 35% | 2.6 | 49 | 0 ±2 | 1266 | 1311 of 1431 |  |
| Morrow | legendary | Science | 35% | 2.7 | 44 | +6 ±2 | 1250 | 1298 of 1419 |  |
| Aurelune | legendary | Prestige and Food | 34% | 2.4 | 42 | +3 ±2 | 1269 | 1319 of 1363 |  |
| Celestine | legendary | Prestige and Food | 32% | 2.4 | 42 | +4 ±2 | 1316 | 1355 of 1428 |  |
| Eldrane | legendary | Energy | 32% | 2.6 | 42 | +3 ±2 | 1282 | 1345 of 1451 |  |
| Kharon | legendary | Energy | 31% | 2.7 | 44 | +2 ±2 | 1326 | 1381 of 1486 |  |
| Phaedra | legendary | Food | 30% | 2.7 | 42 | +2 ±2 | 1143 | 1236 of 1344 |  |
| Nereid | legendary | Prestige | 30% | 2.4 | 43 | +3 ±2 | 1254 | 1345 of 1414 |  |
| Tenebra | rare | Science | 29% | 2.8 | 42 | +4 ±2 | 1544 | 1590 of 1809 |  |
| Perenna | legendary | Energy | 28% | 2.7 | 43 | +1 ±2 | 1207 | 1287 of 1423 |  |
| Vernelle | rare | Food and Energy | 28% | 2.7 | 43 | +7 ±2 | 1253 | 1428 of 1743 |  |
| Mirador | legendary | Prestige | 27% | 2.6 | 47 | +1 ±2 | 1258 | 1336 of 1498 |  |
| Iris | common | Food | 27% | 2.8 | 44 | +4 ±2 | 973 | 1520 of 3486 |  |
| Calypso | legendary | Food and Prestige | 27% | 2.5 | 44 | 0 ±2 | 1209 | 1299 of 1424 |  |
| Proserpine | legendary | Prestige | 27% | 2.5 | 47 | -1 ±2 | 1206 | 1303 of 1447 |  |
| Cairn | rare | Food | 26% | 2.8 | 44 | +3 ±2 | 1306 | 1407 of 1816 |  |
| Halcyon | common | Food | 26% | 2.8 | 47 | +4 ±2 | 953 | 1572 of 3578 |  |
| Frostmere | common | Food | 25% | 2.9 | 44 | +4 ±2 | 999 | 1571 of 3577 |  |
| Nocturne | rare | Food and Science | 25% | 2.8 | 40 | +5 ±2 | 1256 | 1438 of 1834 |  |
| Argent | legendary | Energy | 24% | 2.8 | 43 | -1 ±2 | 1153 | 1245 of 1417 |  |
| Aurelle | rare | Prestige | 23% | 2.8 | 47 | 0 ±2 | 1410 | 1477 of 1860 |  |
| Verdane | common | Food | 22% | 3.1 | 37 | +2 ±2 | 978 | 1565 of 3273 |  |
| Dusken | common | Food | 22% | 3.0 | 37 | +2 ±2 | 1038 | 1578 of 3277 |  |
| Tarn | common | Energy | 20% | 3.0 | 41 | -1 ±2 | 1415 | 1785 of 3299 |  |
| Tarantelle | rare | Food | 20% | 3.0 | 45 | -1 ±2 | 1078 | 1280 of 1814 |  |
| Silvane | rare | Energy and Science | 20% | 2.9 | 43 | +2 ±2 | 1110 | 1368 of 1844 |  |
| Tansy | common | Food | 20% | 3.1 | 43 | +2 ±2 | 1022 | 1662 of 3358 |  |
| Umbriel | rare | Energy | 20% | 3.1 | 41 | -1 ±2 | 1163 | 1275 of 1807 |  |
| Cataline | rare | Energy and Food | 20% | 2.9 | 43 | +1 ±2 | 1198 | 1442 of 1829 |  |
| Valdris | legendary | Energy | 20% | 2.9 | 47 | -4 ±2 | 1049 | 1195 of 1430 |  |
| Hollowell | common | Food | 19% | 3.0 | 41 | +2 ±2 | 1108 | 1670 of 3301 |  |
| Crevane | common | Science | 19% | 3.1 | 45 | +5 ±2 | 822 | 1560 of 3265 |  |
| Skadi | rare | Prestige and Science | 19% | 2.9 | 44 | -1 ±2 | 1361 | 1477 of 1855 |  |
| Dandelle | common | Food | 19% | 3.1 | 38 | +2 ±2 | 1104 | 1651 of 3352 |  |
| Chiara | rare | Prestige | 19% | 2.9 | 49 | -3 ±2 | 1348 | 1414 of 1824 |  |
| Halgrim | rare | Science | 19% | 3.1 | 47 | 0 ±2 | 836 | 1215 of 1813 |  |
| Cypress | common | Food | 18% | 3.1 | 38 | 0 ±2 | 940 | 1499 of 3212 |  |
| Pellucid | rare | Science | 18% | 3.1 | 43 | 0 ±2 | 1259 | 1405 of 1851 |  |
| Auric | common | Food | 18% | 3.1 | 40 | +1 ±2 | 1136 | 1637 of 3409 |  |
| Elysia | common | Food | 18% | 3.2 | 42 | +1 ±2 | 1101 | 1663 of 3366 |  |
| Cascada | rare | Food | 18% | 3.1 | 43 | 0 ±2 | 1217 | 1394 of 1843 |  |
| Iridane | rare | Prestige and Science | 18% | 2.9 | 47 | -3 ±2 | 1274 | 1439 of 1842 |  |
| Magnolia | rare | Food and Prestige | 17% | 2.9 | 44 | -2 ±2 | 1340 | 1458 of 1765 |  |
| Rime | common | Science | 17% | 3.1 | 40 | +3 ±2 | 663 | 1427 of 3217 |  |
| Morwen | rare | Science | 17% | 3.2 | 43 | 0 ±2 | 1250 | 1403 of 1826 |  |
| Nephele | rare | Prestige and Food | 17% | 2.9 | 45 | -1 ±2 | 1297 | 1458 of 1824 |  |
| Hoar | common | Science | 17% | 3.2 | 42 | +3 ±2 | 750 | 1487 of 3252 |  |
| Mirage | rare | Prestige | 17% | 2.9 | 51 | -2 ±2 | 1201 | 1332 of 1836 |  |
| Skerry | rare | Energy | 17% | 3.1 | 43 | 0 ±2 | 1165 | 1357 of 1800 |  |
| Tephra | common | Food | 16% | 3.1 | 41 | 0 ±2 | 757 | 1538 of 3301 |  |
| Bellona | rare | Energy | 16% | 3.2 | 44 | -3 ±2 | 1212 | 1356 of 1783 |  |
| Lucerne | rare | Prestige | 16% | 3.0 | 49 | -4 ±2 | 1228 | 1353 of 1803 |  |
| Amberley | common | Food | 16% | 3.2 | 41 | -1 ±2 | 714 | 1525 of 3357 |  |
| Thalor | rare | Food and Energy | 16% | 3.0 | 42 | 0 ±2 | 1211 | 1403 of 1809 |  |
| Victrix | rare | Prestige | 16% | 3.0 | 49 | -3 ±2 | 1175 | 1292 of 1792 |  |
| Tally | common | Prestige | 16% | 3.0 | 48 | -2 ±2 | 1012 | 1295 of 3255 |  |
| Marigold | common | Food | 16% | 3.1 | 43 | +1 ±2 | 1034 | 1661 of 3369 |  |
| Floe | common | Energy | 15% | 3.2 | 44 | +2 ±2 | 705 | 1466 of 3318 |  |
| Vigil | common | Prestige | 15% | 3.0 | 47 | 0 ±2 | 1055 | 1322 of 3245 |  |
| Isfell | common | Prestige | 15% | 3.0 | 44 | 0 ±2 | 1115 | 1349 of 3185 |  |
| Gloam | common | Science | 15% | 3.3 | 39 | +1 ±2 | 773 | 1472 of 3331 |  |
| Olympe | rare | Prestige and Energy | 15% | 3.0 | 50 | -6 ±2 | 1211 | 1416 of 1767 |  |
| Solenne | rare | Prestige | 14% | 3.1 | 48 | -5 ±2 | 1315 | 1438 of 1850 |  |
| Calder | common | Food | 14% | 3.2 | 43 | 0 ±2 | 899 | 1586 of 3369 |  |
| Umber | common | Prestige | 14% | 3.1 | 49 | -3 ±2 | 1072 | 1333 of 3254 |  |
| Anvil | rare | Energy | 14% | 3.2 | 48 | -3 ±2 | 956 | 1253 of 1813 |  |
| Meloria | common | Prestige | 14% | 3.1 | 46 | -1 ±2 | 1090 | 1352 of 3232 |  |
| Zephyrine | rare | Energy and Prestige | 14% | 3.0 | 45 | -4 ±2 | 1279 | 1429 of 1767 |  |
| Hibernia | common | Prestige | 14% | 3.1 | 44 | -2 ±2 | 1096 | 1335 of 3169 |  |
| Snowmere | common | Prestige | 13% | 3.1 | 44 | -2 ±2 | 1136 | 1371 of 3204 |  |
| Bracken | common | Food | 13% | 3.3 | 41 | 0 ±2 | 812 | 1541 of 3334 |  |
| Solfa | common | Food | 13% | 3.3 | 42 | 0 ±2 | 738 | 1485 of 3290 |  |
| Fontane | common | Food | 13% | 3.2 | 40 | +2 ±2 | 841 | 1635 of 3316 |  |
| Maren | common | Energy | 13% | 3.3 | 40 | 0 ±2 | 787 | 1488 of 3317 |  |
| Hush | common | Science | 13% | 3.4 | 36 | +1 ±2 | 728 | 1440 of 3303 |  |
| Ravel | common | Prestige | 13% | 3.1 | 48 | -3 ±2 | 1088 | 1318 of 3110 |  |
| Heliodor | common | Energy | 13% | 3.3 | 46 | -2 ±2 | 983 | 1649 of 3421 |  |
| Pallas | common | Science | 13% | 3.3 | 44 | +4 ±2 | 509 | 1408 of 3297 |  |
| Librane | common | Energy | 12% | 3.3 | 39 | -1 ±2 | 995 | 1551 of 3429 |  |
| Helion | rare | Energy and Prestige | 12% | 3.1 | 50 | -6 ±2 | 1237 | 1479 of 1836 |  |
| Kelda | common | Energy | 12% | 3.4 | 42 | -1 ±2 | 749 | 1519 of 3354 |  |
| Glasswing | common | Science | 12% | 3.3 | 44 | -1 ±2 | 751 | 1472 of 3321 |  |
| Threshold | common | Science | 12% | 3.4 | 40 | -1 ±2 | 653 | 1347 of 3312 |  |
| Coralie | common | Prestige | 12% | 3.2 | 47 | -3 ±2 | 1112 | 1384 of 3264 |  |
| Nacre | common | Prestige | 12% | 3.1 | 47 | -5 ±2 | 1228 | 1495 of 3256 |  |
| Violane | rare | Science | 12% | 3.3 | 50 | -4 ±2 | 895 | 1204 of 1816 |  |
| Pyrrha | rare | Energy | 12% | 3.3 | 49 | -4 ±2 | 896 | 1208 of 1807 |  |
| Kindle | common | Food | 12% | 3.3 | 40 | -2 ±2 | 653 | 1428 of 3334 |  |
| Maw | common | Prestige | 11% | 3.2 | 44 | -4 ±2 | 1102 | 1317 of 3207 |  |
| Halden | common | Food | 11% | 3.3 | 39 | 0 ±2 | 899 | 1567 of 3370 |  |
| Obsid | common | Energy | 11% | 3.4 | 45 | -2 ±2 | 737 | 1490 of 3462 |  |
| Scoria | common | Prestige | 11% | 3.2 | 50 | -5 ±2 | 875 | 1276 of 3243 |  |
| Mirk | common | Energy | 11% | 3.4 | 39 | -2 ±2 | 887 | 1429 of 3410 |  |
| Quill | common | Science | 11% | 3.5 | 40 | 0 ±2 | 677 | 1432 of 3266 |  |
| Damson | common | Science | 11% | 3.5 | 40 | -1 ±2 | 585 | 1295 of 3331 |  |
| Merrow | common | Food | 11% | 3.3 | 39 | 0 ±2 | 716 | 1496 of 3309 |  |
| Lazuline | rare | Energy | 11% | 3.3 | 52 | -5 ±2 | 836 | 1210 of 1817 |  |
| Aubade | common | Science | 10% | 3.3 | 40 | -1 ±2 | 670 | 1471 of 3304 |  |
| Ferrow | common | Science | 10% | 3.5 | 45 | -1 ±2 | 469 | 1352 of 3415 |  |
| Candela | common | Science | 10% | 3.4 | 43 | 0 ±2 | 715 | 1484 of 3249 |  |
| Citrine | common | Prestige | 10% | 3.2 | 47 | -6 ±2 | 1106 | 1414 of 3275 |  |
| Lodestar | common | Science | 10% | 3.5 | 38 | +1 ±2 | 620 | 1405 of 3332 |  |
| Saffron | common | Prestige | 10% | 3.2 | 47 | -4 ±2 | 1106 | 1374 of 3153 |  |
| Nautile | rare | Science | 10% | 3.4 | 48 | -4 ±2 | 1067 | 1367 of 1905 |  |
| Lorelei | common | Prestige | 10% | 3.2 | 46 | -3 ±2 | 1048 | 1375 of 3198 |  |
| Brasier | common | Prestige | 10% | 3.2 | 48 | -6 ±2 | 979 | 1340 of 3235 |  |
| Vitrine | common | Science | 10% | 3.4 | 46 | +2 ±2 | 505 | 1370 of 3254 |  |
| Sirocco | common | Prestige | 9% | 3.2 | 53 | -5 ±2 | 737 | 1164 of 3207 |  |
| Strata | common | Prestige | 9% | 3.2 | 50 | -5 ±2 | 775 | 1166 of 3208 |  |
| Bastion | common | Energy | 9% | 3.4 | 40 | -3 ±2 | 798 | 1402 of 3433 |  |
| Embry | common | Prestige | 9% | 3.2 | 51 | -6 ±2 | 839 | 1250 of 3193 |  |
| Dewlight | common | Energy | 9% | 3.4 | 43 | -3 ±2 | 874 | 1527 of 3350 |  |
| Dawnmere | common | Energy | 8% | 3.5 | 44 | -3 ±2 | 844 | 1430 of 3319 |  |
| Cindral | common | Prestige | 8% | 3.3 | 49 | -6 ±2 | 774 | 1193 of 3163 |  |
| Rill | common | Prestige | 8% | 3.3 | 46 | -5 ±2 | 915 | 1287 of 3282 |  |
| Opaline | common | Energy | 8% | 3.5 | 43 | -3 ±2 | 797 | 1465 of 3361 |  |
| Cenote | common | Science | 8% | 3.6 | 45 | -1 ±2 | 488 | 1301 of 3385 |  |
| Lumen | common | Prestige | 7% | 3.3 | 48 | -5 ±2 | 974 | 1285 of 3174 |  |
| Fumara | common | Energy | 7% | 3.5 | 44 | -4 ±2 | 676 | 1505 of 3362 |  |
| Pinea | common | Science | 7% | 3.7 | 49 | -3 ±2 | 372 | 1292 of 3353 |  |
| Marisol | common | Science | 7% | 3.6 | 45 | -1 ±2 | 566 | 1373 of 3383 |  |
| Kiln | common | Science | 7% | 3.6 | 49 | -2 ±2 | 368 | 1295 of 3428 |  |
| Varuna | common | Energy | 7% | 3.5 | 43 | -2 ±2 | 880 | 1585 of 3326 |  |
| Corrin | common | Energy | 6% | 3.6 | 41 | -3 ±2 | 687 | 1439 of 3362 |  |
| Sunder | common | Energy | 6% | 3.6 | 40 | -3 ±2 | 642 | 1404 of 3271 |  |
| Brimhold | common | Energy | 6% | 3.5 | 43 | -5 ±2 | 550 | 1434 of 3344 |  |
| Gyre | common | Energy | 6% | 3.5 | 41 | -3 ±2 | 732 | 1467 of 3352 |  |
| Anthra | common | Energy | 6% | 3.6 | 43 | -5 ±2 | 568 | 1450 of 3324 |  |
| Lagune | common | Science | 6% | 3.7 | 49 | 0 ±2 | 421 | 1343 of 3419 |  |
| Hollin | common | Science | 6% | 3.7 | 43 | -1 ±2 | 458 | 1336 of 3388 |  |
| Oriel | common | Energy | 6% | 3.6 | 44 | -4 ±2 | 469 | 1395 of 3319 |  |
| Ashlar | common | Science | 5% | 3.7 | 55 | -1 ±2 | 373 | 1278 of 3453 |  |
| Pelagia | common | Science | 3% | 3.8 | 44 | -2 ±2 | 472 | 1365 of 3359 |  |

How the numbers were reached:
- **Its holder at the end won:** of the games in which some system took the world and still held it in year 90, the share that this system won, with its average place and the average year it took the world. "Games behind it" counts those games; the other column also counts games in which it was given up again.
- **Allowing for who took it:** a strong system takes more and better worlds, so the plain number flatters some. This one takes everybody who ever took the world, kept or not, and holds them against all systems that took any world at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that those who took it won 5 games in a hundred more than such systems do. It cannot allow for everything: who can pay for a legendary world has saved more.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases, a little wider where several games share a map. With 141 worlds, about 7 fall outside their margin by luck. A world is marked "too few" below 60 games.

### How often each technology wins

From 5000 games, counted from run to run since rules number 7. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even.

| Technology | Belongs to | A system that learned it won | Allowing for who learned it | Among its first three | With two or more planets of its element | Learned in year | Systems that learned it | |
|---|---|---|---|---|---|---|---|---|
| Shatter | Ice | 33% | +7 ±1 | - | +4 ±1 (9058) | 44 | 9541 of 25000 |  |
| Tempered Ice | Ice | 28% | +4 ±1 | +6 ±2 (1218) | +1 ±1 (8810) | 40 | 9914 of 25000 |  |
| Chorus | Shadow | 27% | +2 ±1 | - | +2 ±1 (11043) | 45 | 12108 of 25000 |  |
| Resonance | Shadow | 27% | 0 ±1 | -1 ±4 (328) | 0 ±1 (6750) | 47 | 6988 of 25000 |  |
| Nightfall | Shadow | 27% | +1 ±1 | 0 ±3 (683) | 0 ±1 (8179) | 44 | 8770 of 25000 |  |
| Focus | Light | 26% | 0 ±1 | +1 ±3 (906) | +1 ±1 (9815) | 45 | 11580 of 25000 |  |
| First Light | Light | 25% | -1 ±1 | - | +1 ±1 (11233) | 43 | 12865 of 25000 |  |
| Ambush | fighting | 24% | +4 ±1 | - | - | 44 | 11776 of 25000 |  |
| Glacier Plates | Ice | 24% | +4 ±1 | +3 ±1 (2850) | +3 ±1 (9564) | 35 | 14775 of 25000 |  |
| Slingshot | fighting | 24% | -1 ±1 | - | - | 55 | 5372 of 25000 |  |
| Great Lenses | Light | 23% | -2 ±1 | -1 ±3 (653) | -1 ±1 (7429) | 44 | 7962 of 25000 |  |
| Metropolis | Food | 23% | +3 ±1 | - | - | 46 | 17177 of 25000 |  |
| Undertow | Water | 23% | -1 ±1 | +1 ±3 (929) | 0 ±1 (8172) | 40 | 8901 of 25000 |  |
| Deep Wells | Water | 23% | 0 ±1 | 0 ±3 (556) | +1 ±1 (8480) | 42 | 8726 of 25000 |  |
| Siege Craft | fighting | 23% | -2 ±1 | -5 ±4 (311) | - | 52 | 3287 of 25000 |  |
| Flood | Water | 22% | +1 ±1 | - | +1 ±1 (12232) | 38 | 13788 of 25000 |  |
| Irrigation | Food | 21% | +1 ±1 | +3 ±1 (8340) | - | 19 | 15596 of 25000 |  |
| Settlers | Food | 21% | 0 ±1 | +2 ±1 (7279) | - | 25 | 17474 of 25000 |  |
| Applied Theory | Science | 21% | 0 ±1 | - | - | 26 | 20810 of 25000 |  |
| Shared Archives | Science | 21% | +1 ±1 | +1 ±1 (8272) | - | 16 | 15232 of 25000 |  |
| Survey Corps | Science | 20% | 0 ±1 | -1 ±1 (7298) | - | 21 | 16751 of 25000 |  |
| Flashover | Fire | 20% | -1 ±1 | - | +1 ±1 (11013) | 32 | 21027 of 25000 |  |
| Wildfire | Fire | 20% | -3 ±1 | -5 ±3 (759) | -1 ±1 (7134) | 40 | 7811 of 25000 |  |
| Shining Capital | none | 20% | +1 ±1 | +2 ±1 (9508) | - | 19 | 17015 of 25000 |  |
| Arcologies | none | 18% | 0 ±1 | - | - | 30 | 17909 of 25000 |  |
| Bulk Orders | Energy | 18% | -3 ±1 | -3 ±1 (8087) | - | 24 | 18310 of 25000 |  |
| Star Collectors | Energy | 18% | -2 ±1 | -2 ±1 (8354) | - | 21 | 16516 of 25000 |  |
| The Long Loan | Energy | 18% | -2 ±1 | - | - | 36 | 16896 of 25000 |  |
| Kindling | Fire | 18% | -3 ±1 | -6 ±2 (970) | -1 ±1 (7173) | 38 | 8027 of 25000 |  |
| Terraforming | none | 17% | -2 ±1 | - | - | 24 | 9400 of 25000 |  |
| Star Drive | none | 17% | 0 ±1 | +2 ±1 (3150) | - | 29 | 9620 of 25000 |  |
| Heralds | Prestige | 16% | -3 ±1 | -6 ±1 (2887) | - | 38 | 13935 of 25000 |  |
| Hardened Crust | fighting | 16% | -3 ±1 | -4 ±3 (986) | - | 31 | 2654 of 25000 |  |
| Famous Skies | Prestige | 15% | -3 ±1 | -8 ±3 (676) | - | 49 | 11363 of 25000 |  |
| Monuments | Prestige | 14% | -2 ±1 | - | - | 58 | 13371 of 25000 |  |

How the numbers were reached:
- **A system that learned it won:** of all systems that learned the technology, the share that won their game. A technology nearly everybody learns has to come out near a fifth, and a late one comes out high, because systems that are ahead get further.
- **Allowing for who learned it:** reached the same way as for planets. The systems that learned it are held against all systems that learned any technology at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that they won 5 games in a hundred more than such systems do. It cannot allow for the choice itself: a player takes the one of three that suits it best.
- **Among its first three, and with two or more planets of its element:** the same number for only these systems, held against others like them (those learning one of their first three; those with as many planets of that element at that moment). In brackets how many systems that is.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases. With 35 technologies, about 2 fall outside their margin by luck.

### How often each calling of the capital wins

From 5000 games, counted from run to run since rules number 7. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even.

| Calling | Systems that chose it | Raised to, on average | Raised to the top | It won | Allowing for who chose it | |
|---|---|---|---|---|---|---|
| Exchange | 10863 of 25000 | level 4.8 | 84% | 23% | +3 ±1 |  |
| Academy | 9786 of 25000 | level 4.4 | 61% | 17% | -2 ±1 |  |
| Granary | 4351 of 25000 | level 4.4 | 61% | 19% | -2 ±1 |  |
| Court | 0 of 25000 | - | - | - | - | nobody chose it |
| War Council | 0 of 25000 | - | - | - | - | nobody chose it |
| Citadel | 0 of 25000 | - | - | - | - | nobody chose it |

How the numbers were reached:
- **Raised to:** the level at the end, from 1 to 5. **Allowing for who chose it:** the systems that chose it are held against all systems that chose any calling at a like moment (same part of the game, same place in Strength, first, second or further back in Prestige), as for planets.
- This table shows only what the players chose. The computer players of Tough and Fierce choose among the three that bring Energy, Food and Science, whichever they earn least of; so it cannot say whether one calling is better than another. The fair test can.

**The fair test of the callings.** 200 maps, each played six times, counted from run to run since rules number 7: the same game up to year 22, where the first player is dealt another calling each time and plays on as it otherwise would. These games are in no other table.

| Calling dealt to the first player | It won | Against the average of the six | Raised to, on average | Raised to the top | Games |
|---|---|---|---|---|---|
| Granary, dealt | 23.0% ±5.8 | +1.7 ±4.0 | level 4.2 | 53% | 200 |
| Citadel, dealt | 23.0% ±5.8 | +1.7 ±4.2 | level 4.0 | 42% | 200 |
| Exchange, dealt | 22.5% ±5.8 | +1.2 ±4.1 | level 4.8 | 89% | 200 |
| War Council, dealt | 21.0% ±5.7 | -0.3 ±4.2 | level 4.2 | 44% | 200 |
| Court, dealt | 19.5% ±5.5 | -1.8 ±3.8 | level 4.2 | 43% | 200 |
| Academy, dealt | 19.0% ±5.5 | -2.3 ±4.2 | level 4.1 | 45% | 200 |

| The Granary against | Points of winning | More than chance |
|---|---|---|
| Exchange, on the same maps | +0.5 ±6.0 | no |
| Academy, on the same maps | +4.0 ±6.5 | no |
| Court, on the same maps | +3.5 ±5.3 | no |
| War Council, on the same maps | +2.0 ±6.7 | no |
| Citadel, on the same maps | 0.0 ±6.7 | no |

It says what a calling is worth to this computer player, which raises it and builds around it by its own rules; the margins (±) are where chance alone falls in 95 of 100 cases.
## Fierce, Large map

### What each resource is worth

From 5000 games on 5000 maps (numbers 1 to 5000), rules number 7. The games are played by the computer players, the four rivals with the bonus of Fierce, so this is what a resource is worth to them. A fifth is even.

| Worlds held that earn it | Year | Systems with none or one win | With two or three | With four or more | Goes together with winning | Sure |
|---|---|---|---|---|---|---|
| Energy | 30 | 22% (12078) | 19% (10914) | 17% (2008) | -0.05 ±0.01 | yes |
| Energy | 60 | 22% (10443) | 19% (11769) | 16% (2788) | -0.06 ±0.01 | yes |
| Food | 30 | 16% (13001) | 22% (10607) | 36% (1392) | +0.13 ±0.01 | yes |
| Food | 60 | 17% (12133) | 19% (8534) | 29% (4333) | +0.12 ±0.01 | yes |
| Science | 30 | 17% (12766) | 23% (10788) | 23% (1446) | +0.08 ±0.01 | yes |
| Science | 60 | 18% (12669) | 22% (10627) | 22% (1704) | +0.06 ±0.01 | yes |
| Prestige | 30 | 22% (18210) | 16% (6457) | 7% (333) | -0.09 ±0.01 | yes |
| Prestige | 60 | 22% (12309) | 19% (9915) | 14% (2776) | -0.07 ±0.01 | yes |

| Earned a year, all four taken together | Year | The winner earned | The others | Ten more a year goes with | The usual gap | That gap goes with | Sure |
|---|---|---|---|---|---|---|---|
| Energy | 30 | 59 | 55 | +0.3 ±0.2 points | 30 | +1 ±1 points | yes |
| Energy | 60 | 188 | 154 | +0.2 ±0.0 points | 118 | +3 ±1 points | yes |
| Food | 30 | 79 | 66 | +1.1 ±0.1 points | 44 | +5 ±1 points | yes |
| Food | 60 | 210 | 169 | +0.2 ±0.0 points | 133 | +3 ±1 points | yes |
| Science | 30 | 71 | 64 | +0.8 ±0.1 points | 47 | +4 ±1 points | yes |
| Science | 60 | 186 | 165 | +0.2 ±0.0 points | 104 | +2 ±0 points | yes |
| Prestige | 30 | 30 | 33 | -0.7 ±0.2 points | 25 | -2 ±1 points | yes |
| Prestige | 60 | 137 | 136 | -0.1 ±0.1 points | 99 | -1 ±0 points | yes |

How the numbers were reached:
- **Worlds held:** how many worlds earning the resource a system had on its rings, awake or not, counted at the start of the year; in brackets how many systems that was. "Goes together with winning" compares the five systems of the same game: 0 is no link at all, +1 would mean that whoever holds most always wins.
- **Earned a year:** what planets, capital and technologies bring in, with every planet awake. Fights, comets and wrecks are left out, and so is the bonus a rival gets from the difficulty, so its extra earnings are not read as worth.
- **Ten more a year:** how many points of chance out of a hundred go with ten more of it, while the other three stay as they are, comparing only systems of the same game. Ten is much in year 30 and little in year 60, so "the usual gap" says how far apart the systems of one game typically are, and what that much more goes with. Prestige is the score itself, so part of its number is no surprise.
- **Sure:** the margin (±) is where 95 of 100 redraws of the maps fall; "no" means that the number could be nothing but chance. Going together is not the same as causing: a system that is winning also has the Energy for more worlds.

### What each planet is worth

From 5000 games, counted from run to run since rules number 7. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even, and a world a system begins the game with is not counted as taken.

| Rarity | Its holder at the end won | Allowing for who took it | Worlds held at the end, all games |
|---|---|---|---|
| The Heart | 74% | +23 ±1 | 4943 |
| Legendary | 27% | +1 ±1 | 36200 |
| Rare | 17% | -1 ±1 | 55266 |
| Common | 13% | -1 ±1 | 47049 |

| World | Rarity | Earns | Its holder at the end won | Holder's place | Taken in year | Allowing for who took it | Games behind it | Taken in, of games it was in | |
|---|---|---|---|---|---|---|---|---|---|
| Cynosure | the Heart | Energy and Food and Science and Prestige | 74% | 1.4 | 66 | +23 ±1 | 4943 | 4974 of 5000 |  |
| Corvane | legendary | Science | 36% | 2.5 | 57 | 0 ±2 | 1835 | 1905 of 2379 |  |
| Nivane | legendary | Food | 35% | 2.5 | 49 | +9 ±2 | 1776 | 1851 of 2419 |  |
| Hestia | legendary | Food | 33% | 2.6 | 53 | +3 ±2 | 1735 | 1823 of 2375 |  |
| Aurelune | legendary | Prestige and Food | 32% | 2.4 | 51 | +4 ±2 | 1951 | 2000 of 2310 |  |
| Isolde | legendary | Science | 30% | 2.7 | 49 | +2 ±2 | 1909 | 1990 of 2374 |  |
| Orpheon | legendary | Science | 30% | 2.7 | 50 | +3 ±2 | 1884 | 1930 of 2391 |  |
| Eldrane | legendary | Energy | 28% | 2.8 | 49 | +2 ±2 | 1829 | 1905 of 2414 |  |
| Tenebra | rare | Science | 28% | 2.8 | 40 | +4 ±2 | 2347 | 2408 of 2992 |  |
| Gemina | legendary | Energy and Science | 28% | 2.6 | 49 | +3 ±2 | 1984 | 2062 of 2399 |  |
| Celestine | legendary | Prestige and Food | 28% | 2.6 | 50 | +2 ±2 | 1863 | 1942 of 2347 |  |
| Ondine | legendary | Food | 27% | 2.8 | 50 | +1 ±2 | 1864 | 1956 of 2440 |  |
| Morrow | legendary | Science | 27% | 2.8 | 51 | +1 ±2 | 1737 | 1790 of 2354 |  |
| Kharon | legendary | Energy | 27% | 2.8 | 50 | 0 ±2 | 1775 | 1847 of 2354 |  |
| Nocturne | rare | Food and Science | 25% | 2.8 | 37 | +6 ±2 | 1798 | 2096 of 3009 |  |
| Vernelle | rare | Food and Energy | 25% | 2.8 | 39 | +4 ±1 | 1877 | 2226 of 3084 |  |
| Phaedra | legendary | Food | 25% | 2.9 | 49 | +1 ±2 | 1631 | 1738 of 2443 |  |
| Iris | common | Food | 25% | 2.9 | 47 | +4 ±2 | 731 | 1345 of 3208 |  |
| Nereid | legendary | Prestige | 24% | 2.6 | 51 | +3 ±2 | 1859 | 1986 of 2369 |  |
| Mirador | legendary | Prestige | 24% | 2.7 | 53 | 0 ±2 | 1544 | 1653 of 2372 |  |
| Perenna | legendary | Energy | 24% | 2.8 | 49 | 0 ±2 | 1497 | 1614 of 2360 |  |
| Cairn | rare | Food | 24% | 2.9 | 39 | +3 ±2 | 1764 | 2064 of 3033 |  |
| Frostmere | common | Food | 24% | 2.9 | 47 | +4 ±2 | 672 | 1203 of 3129 |  |
| Thetis | legendary | Science | 23% | 2.8 | 48 | +2 ±2 | 1555 | 1694 of 2380 |  |
| Aurelle | rare | Prestige | 23% | 2.8 | 43 | +2 ±2 | 2003 | 2116 of 3017 |  |
| Tarn | common | Energy | 22% | 2.9 | 43 | +1 ±2 | 967 | 1375 of 2909 |  |
| Halcyon | common | Food | 22% | 3.0 | 50 | +4 ±2 | 612 | 1254 of 3182 |  |
| Proserpine | legendary | Prestige | 21% | 2.7 | 52 | -1 ±2 | 1654 | 1822 of 2402 |  |
| Calypso | legendary | Food and Prestige | 21% | 2.8 | 51 | -1 ±2 | 1658 | 1778 of 2378 |  |
| Verdane | common | Food | 20% | 3.0 | 40 | +2 ±2 | 696 | 1301 of 2859 |  |
| Argent | legendary | Energy | 20% | 2.9 | 50 | -3 ±2 | 1481 | 1610 of 2407 |  |
| Chiara | rare | Prestige | 20% | 3.0 | 46 | -1 ±2 | 1884 | 1991 of 2989 |  |
| Cypress | common | Food | 19% | 3.0 | 39 | +1 ±2 | 705 | 1269 of 2844 |  |
| Silvane | rare | Energy and Science | 19% | 3.0 | 38 | +1 ±2 | 1511 | 2066 of 3082 |  |
| Magnolia | rare | Food and Prestige | 19% | 2.9 | 41 | 0 ±1 | 2067 | 2300 of 3048 |  |
| Skadi | rare | Prestige and Science | 18% | 2.9 | 42 | 0 ±2 | 1883 | 2153 of 3041 |  |
| Halgrim | rare | Science | 18% | 3.1 | 45 | 0 ±2 | 1186 | 1772 of 3038 |  |
| Hoar | common | Science | 18% | 3.3 | 46 | +4 ±2 | 477 | 1207 of 2884 |  |
| Dandelle | common | Food | 18% | 3.1 | 38 | +1 ±2 | 756 | 1316 of 2997 |  |
| Hollowell | common | Food | 18% | 3.1 | 39 | +2 ±2 | 757 | 1317 of 2798 |  |
| Victrix | rare | Prestige | 17% | 2.9 | 47 | -1 ±2 | 1651 | 1893 of 3036 |  |
| Umbriel | rare | Energy | 17% | 3.2 | 39 | -2 ±2 | 1609 | 1859 of 2994 |  |
| Rime | common | Science | 17% | 3.2 | 39 | +4 ±2 | 413 | 1132 of 2806 |  |
| Dusken | common | Food | 17% | 3.2 | 40 | 0 ±2 | 681 | 1234 of 2854 |  |
| Thalor | rare | Food and Energy | 17% | 3.0 | 39 | +1 ±2 | 1697 | 2126 of 3059 |  |
| Isfell | common | Prestige | 17% | 3.1 | 43 | 0 ±2 | 802 | 1071 of 2783 |  |
| Tarantelle | rare | Food | 17% | 3.2 | 40 | -2 ±2 | 1503 | 1885 of 3047 |  |
| Tansy | common | Food | 17% | 3.2 | 46 | +1 ±2 | 707 | 1301 of 2956 |  |
| Vigil | common | Prestige | 17% | 3.0 | 44 | 0 ±2 | 710 | 1008 of 2791 |  |
| Pellucid | rare | Science | 17% | 3.2 | 40 | 0 ±2 | 1719 | 2016 of 2988 |  |
| Elysia | common | Food | 17% | 3.2 | 44 | +2 ±2 | 774 | 1355 of 2990 |  |
| Skerry | rare | Energy | 17% | 3.2 | 40 | 0 ±2 | 1567 | 1950 of 3024 |  |
| Solenne | rare | Prestige | 16% | 3.0 | 46 | -3 ±2 | 1859 | 2037 of 2982 |  |
| Nephele | rare | Prestige and Food | 16% | 2.9 | 43 | -2 ±1 | 1934 | 2238 of 3031 |  |
| Cataline | rare | Energy and Food | 16% | 3.0 | 40 | -1 ±2 | 1609 | 2111 of 3079 |  |
| Snowmere | common | Prestige | 16% | 3.0 | 41 | -1 ±2 | 766 | 1011 of 2756 |  |
| Valdris | legendary | Energy | 16% | 3.1 | 49 | -5 ±2 | 1179 | 1398 of 2333 |  |
| Iridane | rare | Prestige and Science | 16% | 3.0 | 43 | -4 ±2 | 1837 | 2122 of 3036 |  |
| Auric | common | Food | 16% | 3.2 | 40 | 0 ±2 | 751 | 1295 of 2941 |  |
| Hibernia | common | Prestige | 16% | 3.1 | 43 | -1 ±2 | 817 | 1084 of 2791 |  |
| Amberley | common | Food | 15% | 3.2 | 44 | +1 ±2 | 459 | 1154 of 2893 |  |
| Lucerne | rare | Prestige | 15% | 3.1 | 46 | -3 ±2 | 1692 | 1869 of 3032 |  |
| Merrow | common | Food | 15% | 3.2 | 40 | +3 ±2 | 473 | 1195 of 2886 |  |
| Marigold | common | Food | 15% | 3.2 | 45 | 0 ±2 | 651 | 1258 of 2881 |  |
| Meloria | common | Prestige | 15% | 3.1 | 45 | -1 ±2 | 745 | 1038 of 2746 |  |
| Morwen | rare | Science | 15% | 3.3 | 39 | -1 ±2 | 1701 | 2000 of 3032 |  |
| Zephyrine | rare | Energy and Prestige | 15% | 3.0 | 42 | -3 ±1 | 1909 | 2188 of 3026 |  |
| Mirage | rare | Prestige | 15% | 3.0 | 49 | -3 ±2 | 1615 | 1858 of 2999 |  |
| Cascada | rare | Food | 15% | 3.2 | 40 | -1 ±2 | 1629 | 2012 of 3043 |  |
| Bellona | rare | Energy | 14% | 3.2 | 40 | -3 ±2 | 1767 | 2031 of 3003 |  |
| Crevane | common | Science | 14% | 3.3 | 44 | +2 ±2 | 472 | 1209 of 2887 |  |
| Tally | common | Prestige | 14% | 3.1 | 47 | -3 ±2 | 716 | 1011 of 2800 |  |
| Maren | common | Energy | 14% | 3.3 | 41 | +1 ±2 | 487 | 1201 of 2968 |  |
| Gloam | common | Science | 14% | 3.4 | 41 | 0 ±2 | 520 | 1203 of 2929 |  |
| Ravel | common | Prestige | 14% | 3.0 | 47 | -4 ±2 | 727 | 997 of 2710 |  |
| Umber | common | Prestige | 14% | 3.2 | 49 | -2 ±2 | 751 | 1043 of 2746 |  |
| Nacre | common | Prestige | 13% | 3.1 | 44 | -3 ±2 | 892 | 1203 of 2811 |  |
| Helion | rare | Energy and Prestige | 13% | 3.1 | 46 | -4 ±1 | 1666 | 2097 of 2980 |  |
| Floe | common | Energy | 13% | 3.3 | 43 | 0 ±2 | 465 | 1166 of 2988 |  |
| Halden | common | Food | 13% | 3.3 | 40 | 0 ±2 | 557 | 1203 of 2915 |  |
| Kindle | common | Food | 13% | 3.3 | 44 | -2 ±2 | 470 | 1175 of 2863 |  |
| Kelda | common | Energy | 13% | 3.4 | 42 | 0 ±2 | 452 | 1144 of 2990 |  |
| Violane | rare | Science | 13% | 3.3 | 43 | -2 ±2 | 1187 | 1723 of 3008 |  |
| Anvil | rare | Energy | 13% | 3.3 | 42 | -4 ±2 | 1297 | 1827 of 3057 |  |
| Pallas | common | Science | 13% | 3.3 | 44 | +2 ±2 | 271 | 1029 of 2819 |  |
| Olympe | rare | Prestige and Energy | 13% | 3.1 | 45 | -5 ±1 | 1835 | 2201 of 3039 |  |
| Glasswing | common | Science | 13% | 3.4 | 41 | 0 ±2 | 559 | 1170 of 2921 |  |
| Fontane | common | Food | 13% | 3.3 | 41 | +3 ±2 | 538 | 1232 of 2904 |  |
| Nautile | rare | Science | 13% | 3.4 | 42 | -1 ±2 | 1311 | 1860 of 3076 |  |
| Maw | common | Prestige | 12% | 3.1 | 42 | -4 ±2 | 796 | 1059 of 2808 |  |
| Calder | common | Food | 12% | 3.3 | 44 | -1 ±2 | 539 | 1250 of 2946 |  |
| Solfa | common | Food | 12% | 3.3 | 41 | +1 ±2 | 422 | 1169 of 2871 |  |
| Tephra | common | Food | 12% | 3.4 | 43 | -1 ±2 | 492 | 1233 of 2931 |  |
| Heliodor | common | Energy | 12% | 3.3 | 47 | -3 ±2 | 654 | 1295 of 3024 |  |
| Bracken | common | Food | 12% | 3.3 | 41 | 0 ±2 | 494 | 1117 of 2875 |  |
| Vitrine | common | Science | 12% | 3.3 | 47 | +4 ±2 | 304 | 1099 of 2823 |  |
| Librane | common | Energy | 11% | 3.4 | 41 | 0 ±2 | 671 | 1247 of 3119 |  |
| Hush | common | Science | 11% | 3.5 | 40 | -1 ±2 | 518 | 1154 of 2955 |  |
| Citrine | common | Prestige | 11% | 3.1 | 45 | -5 ±2 | 734 | 1087 of 2772 |  |
| Coralie | common | Prestige | 11% | 3.2 | 45 | -4 ±2 | 778 | 1080 of 2759 |  |
| Lodestar | common | Science | 11% | 3.5 | 41 | -1 ±2 | 453 | 1147 of 2972 |  |
| Scoria | common | Prestige | 11% | 3.3 | 48 | -4 ±2 | 589 | 946 of 2771 |  |
| Saffron | common | Prestige | 11% | 3.2 | 46 | -3 ±2 | 759 | 1036 of 2740 |  |
| Ferrow | common | Science | 11% | 3.4 | 46 | -2 ±2 | 314 | 1117 of 3081 |  |
| Lumen | common | Prestige | 10% | 3.2 | 47 | -3 ±2 | 614 | 991 of 2758 |  |
| Threshold | common | Science | 10% | 3.4 | 45 | -1 ±2 | 444 | 1091 of 2952 |  |
| Dewlight | common | Energy | 10% | 3.4 | 44 | -3 ±2 | 557 | 1227 of 2986 |  |
| Obsid | common | Energy | 10% | 3.5 | 47 | -3 ±2 | 524 | 1202 of 3119 |  |
| Sirocco | common | Prestige | 10% | 3.2 | 52 | -5 ±2 | 484 | 872 of 2791 |  |
| Anthra | common | Energy | 10% | 3.5 | 43 | -2 ±2 | 342 | 1141 of 2997 |  |
| Aubade | common | Science | 10% | 3.4 | 44 | +1 ±2 | 416 | 1166 of 2832 |  |
| Candela | common | Science | 10% | 3.4 | 43 | 0 ±2 | 481 | 1202 of 2883 |  |
| Strata | common | Prestige | 9% | 3.3 | 46 | -6 ±2 | 520 | 909 of 2792 |  |
| Damson | common | Science | 9% | 3.5 | 44 | -1 ±2 | 392 | 1102 of 2880 |  |
| Mirk | common | Energy | 9% | 3.5 | 43 | -2 ±2 | 675 | 1240 of 3141 |  |
| Opaline | common | Energy | 9% | 3.4 | 43 | -3 ±2 | 567 | 1202 of 2951 |  |
| Bastion | common | Energy | 9% | 3.4 | 42 | -3 ±2 | 579 | 1206 of 3105 |  |
| Cindral | common | Prestige | 9% | 3.3 | 50 | -6 ±2 | 539 | 939 of 2778 |  |
| Pyrrha | rare | Energy | 9% | 3.4 | 43 | -5 ±2 | 1258 | 1819 of 3038 |  |
| Marisol | common | Science | 9% | 3.4 | 47 | -2 ±2 | 304 | 1055 of 2948 |  |
| Lorelei | common | Prestige | 9% | 3.3 | 44 | -5 ±2 | 679 | 1031 of 2738 |  |
| Quill | common | Science | 9% | 3.5 | 46 | -1 ±2 | 470 | 1154 of 2903 |  |
| Gyre | common | Energy | 9% | 3.6 | 43 | 0 ±2 | 442 | 1183 of 2917 |  |
| Lazuline | rare | Energy | 9% | 3.5 | 46 | -6 ±2 | 1094 | 1766 of 3058 |  |
| Embry | common | Prestige | 8% | 3.3 | 49 | -6 ±2 | 611 | 999 of 2766 |  |
| Dawnmere | common | Energy | 8% | 3.6 | 46 | -2 ±2 | 509 | 1220 of 2949 |  |
| Rill | common | Prestige | 8% | 3.3 | 43 | -6 ±2 | 567 | 963 of 2703 |  |
| Brasier | common | Prestige | 8% | 3.4 | 46 | -5 ±2 | 630 | 988 of 2691 |  |
| Varuna | common | Energy | 7% | 3.5 | 41 | -1 ±2 | 559 | 1252 of 2925 |  |
| Fumara | common | Energy | 6% | 3.7 | 44 | -5 ±2 | 407 | 1176 of 2916 |  |
| Lagune | common | Science | 6% | 3.6 | 53 | 0 ±2 | 246 | 998 of 2964 |  |
| Kiln | common | Science | 6% | 3.7 | 53 | -2 ±2 | 247 | 1094 of 3054 |  |
| Oriel | common | Energy | 6% | 3.7 | 47 | -3 ±2 | 266 | 1082 of 2902 |  |
| Cenote | common | Science | 6% | 3.7 | 48 | 0 ±2 | 307 | 1024 of 3046 |  |
| Corrin | common | Energy | 5% | 3.6 | 47 | -2 ±2 | 368 | 1110 of 2914 |  |
| Brimhold | common | Energy | 5% | 3.7 | 45 | -2 ±2 | 303 | 1055 of 2944 |  |
| Ashlar | common | Science | 5% | 3.7 | 53 | -2 ±2 | 250 | 1075 of 3119 |  |
| Sunder | common | Energy | 5% | 3.8 | 43 | -3 ±2 | 405 | 1182 of 2958 |  |
| Hollin | common | Science | 4% | 3.7 | 48 | -2 ±2 | 307 | 1062 of 3073 |  |
| Pinea | common | Science | 4% | 3.9 | 50 | -4 ±2 | 250 | 1005 of 3027 |  |
| Pelagia | common | Science | 2% | 3.8 | 46 | -1 ±2 | 272 | 1044 of 2996 |  |

How the numbers were reached:
- **Its holder at the end won:** of the games in which some system took the world and still held it in year 90, the share that this system won, with its average place and the average year it took the world. "Games behind it" counts those games; the other column also counts games in which it was given up again.
- **Allowing for who took it:** a strong system takes more and better worlds, so the plain number flatters some. This one takes everybody who ever took the world, kept or not, and holds them against all systems that took any world at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that those who took it won 5 games in a hundred more than such systems do. It cannot allow for everything: who can pay for a legendary world has saved more.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases, a little wider where several games share a map. With 141 worlds, about 7 fall outside their margin by luck. A world is marked "too few" below 60 games.

### How often each technology wins

From 5000 games, counted from run to run since rules number 7. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even.

| Technology | Belongs to | A system that learned it won | Allowing for who learned it | Among its first three | With two or more planets of its element | Learned in year | Systems that learned it | |
|---|---|---|---|---|---|---|---|---|
| Shatter | Ice | 33% | +7 ±1 | - | +4 ±1 (9673) | 44 | 10182 of 25000 |  |
| Tempered Ice | Ice | 27% | +4 ±1 | +6 ±2 (1271) | +1 ±1 (9530) | 40 | 10577 of 25000 |  |
| Chorus | Shadow | 25% | +1 ±1 | - | +1 ±1 (11800) | 44 | 12862 of 25000 |  |
| Resonance | Shadow | 25% | -1 ±1 | -3 ±4 (355) | -1 ±1 (7409) | 47 | 7609 of 25000 |  |
| Nightfall | Shadow | 25% | 0 ±1 | -2 ±3 (714) | 0 ±1 (8944) | 45 | 9510 of 25000 |  |
| Focus | Light | 24% | -1 ±1 | -1 ±3 (848) | 0 ±1 (10574) | 46 | 12301 of 25000 |  |
| First Light | Light | 24% | -1 ±1 | - | 0 ±1 (12064) | 44 | 13624 of 25000 |  |
| Glacier Plates | Ice | 24% | +4 ±1 | +1 ±1 (2743) | +3 ±1 (10294) | 35 | 15128 of 25000 |  |
| Ambush | fighting | 24% | +3 ±1 | - | - | 43 | 11755 of 25000 |  |
| Siege Craft | fighting | 23% | -1 ±1 | 0 ±4 (333) | - | 52 | 3290 of 25000 |  |
| Great Lenses | Light | 23% | -1 ±1 | 0 ±3 (643) | 0 ±1 (7715) | 45 | 8218 of 25000 |  |
| Metropolis | Food | 23% | +2 ±1 | - | - | 46 | 17597 of 25000 |  |
| Undertow | Water | 22% | -1 ±1 | -2 ±2 (1016) | 0 ±1 (8687) | 40 | 9442 of 25000 |  |
| Slingshot | fighting | 22% | -2 ±1 | - | - | 55 | 5324 of 25000 |  |
| Irrigation | Food | 22% | +1 ±1 | +2 ±1 (8258) | - | 19 | 15663 of 25000 |  |
| Applied Theory | Science | 21% | 0 ±1 | - | - | 26 | 21120 of 25000 |  |
| Deep Wells | Water | 21% | -1 ±1 | -2 ±3 (543) | 0 ±1 (8942) | 43 | 9202 of 25000 |  |
| Shared Archives | Science | 21% | +1 ±1 | +1 ±1 (8191) | - | 17 | 15224 of 25000 |  |
| Survey Corps | Science | 21% | 0 ±1 | -1 ±1 (7319) | - | 20 | 16740 of 25000 |  |
| Flood | Water | 21% | -1 ±1 | - | 0 ±1 (12833) | 38 | 14425 of 25000 |  |
| Settlers | Food | 20% | 0 ±1 | +1 ±1 (7290) | - | 25 | 17502 of 25000 |  |
| Shining Capital | none | 20% | +1 ±1 | +3 ±1 (9569) | - | 18 | 16762 of 25000 |  |
| Flashover | Fire | 20% | -1 ±1 | - | 0 ±1 (11706) | 31 | 21486 of 25000 |  |
| Wildfire | Fire | 19% | -2 ±1 | -6 ±3 (818) | -1 ±1 (7803) | 40 | 8481 of 25000 |  |
| Arcologies | none | 19% | +1 ±1 | - | - | 30 | 17922 of 25000 |  |
| Star Collectors | Energy | 19% | -2 ±1 | -2 ±1 (8370) | - | 21 | 16854 of 25000 |  |
| The Long Loan | Energy | 19% | -1 ±1 | - | - | 36 | 17273 of 25000 |  |
| Bulk Orders | Energy | 19% | -2 ±1 | -3 ±1 (8023) | - | 24 | 18593 of 25000 |  |
| Star Drive | none | 18% | +1 ±1 | +3 ±1 (3205) | - | 27 | 9288 of 25000 |  |
| Kindling | Fire | 17% | -3 ±1 | -6 ±3 (919) | -2 ±1 (7586) | 38 | 8417 of 25000 |  |
| Terraforming | none | 17% | -2 ±1 | - | - | 24 | 9296 of 25000 |  |
| Heralds | Prestige | 17% | -3 ±1 | -4 ±1 (2914) | - | 37 | 14723 of 25000 |  |
| Famous Skies | Prestige | 17% | -2 ±1 | -9 ±3 (678) | - | 48 | 12038 of 25000 |  |
| Monuments | Prestige | 16% | -1 ±1 | - | - | 55 | 14318 of 25000 |  |
| Hardened Crust | fighting | 15% | -4 ±1 | -3 ±3 (980) | - | 29 | 2500 of 25000 |  |

How the numbers were reached:
- **A system that learned it won:** of all systems that learned the technology, the share that won their game. A technology nearly everybody learns has to come out near a fifth, and a late one comes out high, because systems that are ahead get further.
- **Allowing for who learned it:** reached the same way as for planets. The systems that learned it are held against all systems that learned any technology at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that they won 5 games in a hundred more than such systems do. It cannot allow for the choice itself: a player takes the one of three that suits it best.
- **Among its first three, and with two or more planets of its element:** the same number for only these systems, held against others like them (those learning one of their first three; those with as many planets of that element at that moment). In brackets how many systems that is.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases. With 35 technologies, about 2 fall outside their margin by luck.

### How often each calling of the capital wins

From 5000 games, counted from run to run since rules number 7. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even.

| Calling | Systems that chose it | Raised to, on average | Raised to the top | It won | Allowing for who chose it | |
|---|---|---|---|---|---|---|
| Exchange | 10411 of 25000 | level 4.8 | 87% | 23% | +4 ±1 |  |
| Academy | 10131 of 25000 | level 4.5 | 69% | 18% | -2 ±1 |  |
| Granary | 4458 of 25000 | level 4.5 | 65% | 18% | -3 ±1 |  |
| Court | 0 of 25000 | - | - | - | - | nobody chose it |
| War Council | 0 of 25000 | - | - | - | - | nobody chose it |
| Citadel | 0 of 25000 | - | - | - | - | nobody chose it |

How the numbers were reached:
- **Raised to:** the level at the end, from 1 to 5. **Allowing for who chose it:** the systems that chose it are held against all systems that chose any calling at a like moment (same part of the game, same place in Strength, first, second or further back in Prestige), as for planets.
- This table shows only what the players chose. The computer players of Tough and Fierce choose among the three that bring Energy, Food and Science, whichever they earn least of; so it cannot say whether one calling is better than another. The fair test can.

**The fair test of the callings.** 200 maps, each played six times, counted from run to run since rules number 7: the same game up to year 22, where the first player is dealt another calling each time and plays on as it otherwise would. These games are in no other table.

| Calling dealt to the first player | It won | Against the average of the six | Raised to, on average | Raised to the top | Games |
|---|---|---|---|---|---|
| Granary, dealt | 22.0% ±5.8 | +5.7 ±4.2 | level 4.3 | 55% | 200 |
| Exchange, dealt | 17.5% ±5.3 | +1.3 ±3.9 | level 4.9 | 91% | 200 |
| Court, dealt | 17.0% ±5.2 | +0.8 ±4.1 | level 4.2 | 40% | 200 |
| Academy, dealt | 16.5% ±5.2 | +0.3 ±4.3 | level 4.1 | 44% | 200 |
| War Council, dealt | 12.5% ±4.6 | -3.7 ±3.7 | level 4.2 | 39% | 200 |
| Citadel, dealt | 12.0% ±4.5 | -4.2 ±3.7 | level 4.0 | 42% | 200 |

| The Granary against | Points of winning | More than chance |
|---|---|---|
| Exchange, on the same maps | +4.5 ±6.4 | no |
| Academy, on the same maps | +5.5 ±6.5 | no |
| Court, on the same maps | +5.0 ±6.5 | no |
| War Council, on the same maps | +9.5 ±6.2 | yes |
| Citadel, on the same maps | +10.0 ±6.2 | yes |

It says what a calling is worth to this computer player, which raises it and builds around it by its own rules; the margins (±) are where chance alone falls in 95 of 100 cases.
