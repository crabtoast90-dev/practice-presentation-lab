# What each resource, planet, technology and calling of the capital is worth, by difficulty

Made every night on GitHub's machines (`.github/workflows/nightly.yml`), or by `npm run galaxy4-sim -- --foes=fierce --kinds=std --n=200` (and with `--size=large`): the first player thinks like the rivals but has no bonus. The same between equals: `BALANCE-galaxy4.md`.

## Fierce, Standard map

### What each resource is worth

From 4000 games on 4000 maps (numbers 1 to 4000), rules number 54. The games are played by the computer players, the four rivals with the bonus of Fierce, so this is what a resource is worth to them. A fifth is even.

| Worlds held that earn it | Year | Systems with none or one win | With two or three | With four or more | Goes together with winning | Sure |
|---|---|---|---|---|---|---|
| Energy | 30 | 18% (11385) | 23% (7259) | 25% (1356) | +0.08 ±0.01 | yes |
| Energy | 60 | 19% (9989) | 21% (8298) | 18% (1713) | 0.00 ±0.02 | no |
| Food | 30 | 20% (9821) | 20% (8594) | 22% (1585) | +0.01 ±0.02 | no |
| Food | 60 | 21% (8061) | 20% (8026) | 19% (3913) | -0.02 ±0.02 | yes |
| Science | 30 | 20% (11234) | 20% (7783) | 18% (983) | -0.01 ±0.01 | no |
| Science | 60 | 21% (9893) | 20% (8449) | 15% (1658) | -0.03 ±0.02 | yes |
| Prestige | 30 | 18% (17370) | 33% (2597) | 48% (33) | +0.19 ±0.01 | yes |
| Prestige | 60 | 13% (12323) | 30% (6843) | 43% (834) | +0.28 ±0.01 | yes |

| Earned a year, all four taken together | Year | The winner earned | The others | Ten more a year goes with | The usual gap | That gap goes with | Sure |
|---|---|---|---|---|---|---|---|
| Energy | 30 | 41 | 37 | +1.2 ±0.3 points | 19 | +2 ±1 points | yes |
| Energy | 60 | 99 | 92 | +0.2 ±0.1 points | 43 | +1 ±1 points | yes |
| Food | 30 | 63 | 63 | +0.4 ±0.2 points | 40 | +2 ±1 points | yes |
| Food | 60 | 171 | 165 | +0.1 ±0.1 points | 119 | +1 ±1 points | yes |
| Science | 30 | 51 | 52 | +0.4 ±0.1 points | 41 | +2 ±1 points | yes |
| Science | 60 | 141 | 142 | +0.1 ±0.1 points | 110 | +1 ±1 points | yes |
| Prestige | 30 | 35 | 25 | +3.3 ±0.2 points | 22 | +7 ±1 points | yes |
| Prestige | 60 | 165 | 92 | +1.2 ±0.1 points | 90 | +12 ±1 points | yes |

How the numbers were reached:
- **Worlds held:** how many worlds earning the resource a system had on its rings, awake or not, counted at the start of the year; in brackets how many systems that was. "Goes together with winning" compares the five systems of the same game: 0 is no link at all, +1 would mean that whoever holds most always wins.
- **Earned a year:** what planets, capital and technologies bring in, with every planet awake. Fights, comets and wrecks are left out, and so is the bonus a rival gets from the difficulty, so its extra earnings are not read as worth.
- **Ten more a year:** how many points of chance out of a hundred go with ten more of it, while the other three stay as they are, comparing only systems of the same game. Ten is much in year 30 and little in year 60, so "the usual gap" says how far apart the systems of one game typically are, and what that much more goes with. Prestige is the score itself, so part of its number is no surprise.
- **Sure:** the margin (±) is where 95 of 100 redraws of the maps fall; "no" means that the number could be nothing but chance. Going together is not the same as causing: a system that is winning also has the Energy for more worlds.

### What each planet is worth

From 4000 games, counted from run to run since rules number 54. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even, and a world a system begins the game with is not counted as taken.

| Rarity | Its holder at the end won | Allowing for who took it | Worlds held at the end, all games |
|---|---|---|---|
| The Heart | 47% | +11 ±1 | 3971 |
| Legendary | 27% | +2 ±1 | 32012 |
| Rare | 20% | 0 ±1 | 28389 |
| Common | 14% | -1 ±1 | 48744 |

| World | Rarity | Earns | Its holder at the end won | Holder's place | Taken in year | Allowing for who took it | Games behind it | Taken in, of games it was in | |
|---|---|---|---|---|---|---|---|---|---|
| Nereid | legendary | Prestige | 57% | 1.8 | 56 | +30 ±2 | 1644 | 1704 of 1729 |  |
| Cynosure | the Heart | Energy and Food and Science and Prestige | 47% | 2.1 | 67 | +11 ±1 | 3971 | 3986 of 4000 |  |
| Celestine | legendary | Prestige and Food | 37% | 2.3 | 53 | +11 ±2 | 1595 | 1650 of 1737 |  |
| Aurelune | legendary | Prestige and Food | 36% | 2.4 | 53 | +11 ±2 | 1561 | 1595 of 1656 |  |
| Gemina | legendary | Energy and Science | 34% | 2.5 | 52 | +10 ±2 | 1546 | 1597 of 1662 |  |
| Proserpine | legendary | Prestige | 33% | 2.4 | 56 | +6 ±2 | 1430 | 1562 of 1718 |  |
| Chiara | rare | Prestige | 32% | 2.5 | 51 | +7 ±2 | 1076 | 1128 of 1399 |  |
| Calypso | legendary | Food and Prestige | 31% | 2.5 | 56 | +6 ±2 | 1481 | 1565 of 1712 |  |
| Thetis | legendary | Science | 30% | 2.6 | 54 | +6 ±2 | 1430 | 1584 of 1721 |  |
| Nacre | common | Prestige | 29% | 2.6 | 54 | +6 ±2 | 974 | 1103 of 2586 |  |
| Lucerne | rare | Prestige | 28% | 2.6 | 54 | +4 ±2 | 971 | 1021 of 1423 |  |
| Magnolia | rare | Food and Prestige | 27% | 2.6 | 47 | +6 ±2 | 1003 | 1116 of 1431 |  |
| Nephele | rare | Prestige and Food | 27% | 2.6 | 47 | +5 ±2 | 991 | 1098 of 1385 |  |
| Iridane | rare | Prestige and Science | 26% | 2.6 | 51 | +5 ±2 | 895 | 1034 of 1384 |  |
| Kharon | legendary | Energy | 26% | 2.7 | 52 | +1 ±2 | 1580 | 1633 of 1676 |  |
| Aurelle | rare | Prestige | 25% | 2.6 | 52 | +5 ±2 | 883 | 945 of 1384 |  |
| Mirador | legendary | Prestige | 25% | 2.7 | 58 | +2 ±2 | 1340 | 1449 of 1688 |  |
| Corvane | legendary | Science | 25% | 2.8 | 53 | -1 ±2 | 1680 | 1736 of 1776 |  |
| Isolde | legendary | Science | 25% | 2.7 | 54 | +1 ±2 | 1322 | 1494 of 1675 |  |
| Zephyrine | rare | Energy and Prestige | 25% | 2.6 | 51 | +4 ±2 | 899 | 1013 of 1428 |  |
| Tally | common | Prestige | 24% | 2.7 | 53 | +4 ±2 | 688 | 862 of 2542 |  |
| Solenne | rare | Prestige | 24% | 2.7 | 54 | +2 ±2 | 900 | 995 of 1400 |  |
| Ravel | common | Prestige | 24% | 2.8 | 56 | +5 ±2 | 815 | 1020 of 2577 |  |
| Umber | common | Prestige | 23% | 2.8 | 57 | +2 ±2 | 751 | 954 of 2502 |  |
| Tenebra | rare | Science | 23% | 2.9 | 46 | -2 ±2 | 1260 | 1322 of 1435 |  |
| Orpheon | legendary | Science | 22% | 2.9 | 52 | -1 ±2 | 1495 | 1566 of 1700 |  |
| Helion | rare | Energy and Prestige | 22% | 2.7 | 53 | +3 ±2 | 809 | 1023 of 1444 |  |
| Mirage | rare | Prestige | 22% | 2.8 | 57 | +1 ±2 | 673 | 782 of 1386 |  |
| Ondine | legendary | Food | 22% | 2.9 | 53 | -3 ±2 | 1582 | 1643 of 1721 |  |
| Perenna | legendary | Energy | 22% | 2.9 | 54 | -2 ±2 | 1501 | 1558 of 1707 |  |
| Eldrane | legendary | Energy | 22% | 2.9 | 53 | -2 ±2 | 1457 | 1536 of 1657 |  |
| Maw | common | Prestige | 22% | 2.8 | 52 | +1 ±2 | 767 | 957 of 2572 |  |
| Victrix | rare | Prestige | 22% | 2.8 | 57 | +2 ±2 | 684 | 807 of 1371 |  |
| Hestia | legendary | Food | 22% | 2.9 | 57 | -3 ±2 | 1638 | 1715 of 1803 |  |
| Olympe | rare | Prestige and Energy | 21% | 2.7 | 52 | +3 ±2 | 770 | 962 of 1384 |  |
| Skadi | rare | Prestige and Science | 21% | 2.9 | 48 | +3 ±2 | 818 | 980 of 1434 |  |
| Citrine | common | Prestige | 21% | 2.7 | 55 | +1 ±2 | 687 | 888 of 2567 |  |
| Lumen | common | Prestige | 21% | 2.9 | 55 | +3 ±2 | 565 | 782 of 2553 |  |
| Saffron | common | Prestige | 21% | 2.9 | 54 | +3 ±2 | 672 | 868 of 2567 |  |
| Morwen | rare | Science | 21% | 3.0 | 48 | 0 ±2 | 1055 | 1147 of 1398 |  |
| Tarantelle | rare | Food | 21% | 3.0 | 46 | -2 ±2 | 1211 | 1279 of 1432 |  |
| Argent | legendary | Energy | 20% | 2.9 | 53 | -4 ±2 | 1346 | 1419 of 1593 |  |
| Nivane | legendary | Food | 20% | 3.0 | 53 | -3 ±2 | 1483 | 1567 of 1671 |  |
| Rill | common | Prestige | 20% | 2.9 | 55 | +1 ±2 | 554 | 768 of 2546 |  |
| Meloria | common | Prestige | 20% | 2.8 | 56 | +2 ±2 | 610 | 848 of 2558 |  |
| Phaedra | legendary | Food | 20% | 3.0 | 54 | -5 ±2 | 1496 | 1584 of 1731 |  |
| Dandelle | common | Food | 19% | 3.1 | 41 | -1 ±2 | 1224 | 1441 of 2657 |  |
| Cordelia | legendary | Energy | 19% | 2.9 | 54 | -4 ±2 | 1417 | 1521 of 1686 |  |
| Bellona | rare | Energy | 19% | 3.0 | 49 | -2 ±2 | 1064 | 1192 of 1462 |  |
| Coralie | common | Prestige | 19% | 2.9 | 55 | +2 ±2 | 581 | 791 of 2599 |  |
| Scoria | common | Prestige | 19% | 3.0 | 55 | +2 ±2 | 538 | 788 of 2632 |  |
| Morrow | legendary | Science | 18% | 3.0 | 62 | -3 ±2 | 712 | 1117 of 1672 |  |
| Embry | common | Prestige | 18% | 2.9 | 56 | +1 ±2 | 564 | 819 of 2588 |  |
| Pellucid | rare | Science | 18% | 3.1 | 46 | -3 ±2 | 907 | 1035 of 1462 |  |
| Quill | common | Science | 18% | 3.1 | 43 | 0 ±2 | 858 | 1152 of 2643 |  |
| Elysia | common | Food | 18% | 3.2 | 43 | -2 ±2 | 1182 | 1416 of 2670 |  |
| Candela | common | Science | 17% | 3.2 | 41 | -1 ±2 | 851 | 1189 of 2642 |  |
| Snowmere | common | Prestige | 17% | 3.0 | 56 | +1 ±2 | 493 | 727 of 2571 |  |
| Hibernia | rare | Food | 17% | 3.2 | 48 | -3 ±2 | 1082 | 1168 of 1428 |  |
| Cindral | common | Prestige | 17% | 3.0 | 61 | 0 ±2 | 592 | 843 of 2598 |  |
| Sirocco | common | Prestige | 17% | 2.9 | 56 | 0 ±2 | 510 | 727 of 2576 |  |
| Lorelei | common | Prestige | 17% | 3.1 | 54 | +1 ±2 | 514 | 745 of 2580 |  |
| Valdris | legendary | Energy | 17% | 3.1 | 56 | -6 ±2 | 1276 | 1359 of 1712 |  |
| Vigil | common | Prestige | 16% | 2.9 | 54 | 0 ±2 | 529 | 765 of 2558 |  |
| Skerry | rare | Energy | 16% | 3.2 | 45 | -3 ±2 | 662 | 855 of 1440 |  |
| Tarn | common | Energy | 16% | 3.1 | 46 | -1 ±2 | 867 | 1240 of 2709 |  |
| Cypress | common | Food | 16% | 3.3 | 44 | -1 ±2 | 782 | 1242 of 2611 |  |
| Thalor | rare | Food and Energy | 16% | 3.2 | 44 | -2 ±2 | 811 | 981 of 1377 |  |
| Violane | rare | Science | 16% | 3.2 | 50 | -3 ±2 | 652 | 845 of 1406 |  |
| Umbriel | rare | Energy | 16% | 3.1 | 49 | -4 ±2 | 710 | 871 of 1401 |  |
| Cataline | rare | Energy and Food | 15% | 3.2 | 48 | -2 ±2 | 769 | 1007 of 1388 |  |
| Strata | common | Prestige | 15% | 2.9 | 53 | 0 ±3 | 477 | 718 of 2572 |  |
| Damson | common | Food | 15% | 3.4 | 45 | -3 ±2 | 791 | 1255 of 2618 |  |
| Nocturne | rare | Food and Science | 15% | 3.2 | 44 | -2 ±2 | 885 | 1073 of 1443 |  |
| Auric | common | Food | 15% | 3.3 | 43 | -2 ±2 | 773 | 1206 of 2668 |  |
| Gyre | common | Energy | 15% | 3.3 | 48 | +1 ±2 | 459 | 1062 of 2707 |  |
| Aubade | common | Science | 14% | 3.4 | 39 | -2 ±2 | 539 | 1058 of 2641 |  |
| Bastion | common | Energy | 14% | 3.2 | 48 | -1 ±2 | 611 | 1135 of 2728 |  |
| Brasier | common | Prestige | 14% | 3.0 | 55 | -1 ±2 | 548 | 798 of 2571 |  |
| Halgrim | rare | Science | 14% | 3.3 | 50 | -2 ±3 | 494 | 756 of 1446 |  |
| Verdane | common | Food | 14% | 3.4 | 43 | -2 ±2 | 734 | 1212 of 2575 |  |
| Obsid | common | Energy | 14% | 3.2 | 56 | -2 ±2 | 593 | 1129 of 2743 |  |
| Cascada | rare | Food | 14% | 3.3 | 47 | -4 ±2 | 898 | 1039 of 1429 |  |
| Halden | common | Food | 14% | 3.4 | 43 | -2 ±2 | 609 | 1199 of 2647 |  |
| Vernelle | rare | Food and Energy | 14% | 3.2 | 46 | -1 ±2 | 808 | 1079 of 1445 |  |
| Merrow | common | Food | 14% | 3.4 | 42 | -1 ±2 | 571 | 1139 of 2621 |  |
| Lazuline | rare | Energy | 14% | 3.2 | 50 | -4 ±3 | 506 | 745 of 1438 |  |
| Tourmaline | common | Food | 14% | 3.5 | 41 | 0 ±2 | 635 | 1191 of 2639 |  |
| Gloam | common | Science | 14% | 3.3 | 47 | -1 ±2 | 575 | 1113 of 2695 |  |
| Glasswing | common | Science | 13% | 3.3 | 43 | -1 ±2 | 689 | 1117 of 2626 |  |
| Isfell | common | Prestige | 13% | 3.0 | 54 | -1 ±2 | 492 | 724 of 2572 |  |
| Nautile | rare | Science | 13% | 3.3 | 51 | -5 ±2 | 679 | 857 of 1394 |  |
| Dewlight | common | Food | 13% | 3.4 | 43 | -1 ±2 | 742 | 1213 of 2636 |  |
| Tansy | common | Food | 13% | 3.4 | 45 | -2 ±2 | 730 | 1221 of 2648 |  |
| Anvil | rare | Energy | 13% | 3.3 | 51 | -3 ±3 | 542 | 752 of 1371 |  |
| Marigold | common | Food | 13% | 3.4 | 47 | -1 ±2 | 698 | 1210 of 2678 |  |
| Opaline | common | Energy | 13% | 3.2 | 49 | -1 ±2 | 571 | 1050 of 2768 |  |
| Librane | common | Energy | 13% | 3.2 | 47 | 0 ±2 | 673 | 1167 of 2709 |  |
| Hollowell | common | Food | 12% | 3.4 | 46 | -4 ±2 | 761 | 1270 of 2566 |  |
| Fontane | common | Food | 12% | 3.5 | 44 | -3 ±2 | 532 | 1120 of 2620 |  |
| Corrin | common | Energy | 12% | 3.3 | 48 | -2 ±2 | 341 | 1001 of 2698 |  |
| Silvane | rare | Energy and Science | 12% | 3.3 | 46 | -1 ±2 | 585 | 865 of 1345 |  |
| Cairn | rare | Food | 12% | 3.4 | 47 | -5 ±2 | 862 | 1000 of 1396 |  |
| Marisol | common | Science | 12% | 3.4 | 49 | -2 ±2 | 506 | 1054 of 2744 |  |
| Dawnmere | common | Energy | 12% | 3.2 | 49 | -2 ±2 | 559 | 1044 of 2800 |  |
| Threshold | common | Science | 12% | 3.4 | 48 | -3 ±2 | 603 | 1101 of 2707 |  |
| Lagune | common | Science | 12% | 3.5 | 48 | -3 ±2 | 371 | 1000 of 2713 |  |
| Solfa | common | Food | 11% | 3.5 | 42 | -2 ±2 | 540 | 1064 of 2582 |  |
| Hoar | common | Science | 11% | 3.5 | 45 | 0 ±2 | 333 | 969 of 2590 |  |
| Heliodor | common | Energy | 11% | 3.2 | 51 | -1 ±2 | 631 | 1145 of 2740 |  |
| Mirk | common | Energy | 11% | 3.2 | 48 | -3 ±2 | 613 | 1122 of 2745 |  |
| Varuna | common | Energy | 11% | 3.3 | 50 | -1 ±2 | 471 | 1059 of 2646 |  |
| Dusken | common | Food | 11% | 3.5 | 46 | -5 ±2 | 760 | 1236 of 2609 |  |
| Pyrrha | rare | Energy | 11% | 3.3 | 52 | -4 ±2 | 575 | 795 of 1411 |  |
| Ferrow | common | Science | 11% | 3.5 | 48 | -4 ±2 | 346 | 990 of 2733 |  |
| Frostmere | common | Food | 11% | 3.5 | 45 | -1 ±2 | 470 | 1078 of 2808 |  |
| Hush | common | Science | 11% | 3.4 | 45 | -1 ±2 | 586 | 1156 of 2715 |  |
| Anthra | common | Energy | 10% | 3.4 | 50 | -2 ±2 | 379 | 1045 of 2652 |  |
| Cenote | common | Science | 10% | 3.5 | 49 | -2 ±2 | 370 | 986 of 2688 |  |
| Pelagia | common | Science | 10% | 3.5 | 47 | -3 ±2 | 422 | 962 of 2702 |  |
| Lodestar | common | Science | 10% | 3.4 | 45 | -4 ±2 | 538 | 1083 of 2664 |  |
| Maren | common | Energy | 10% | 3.3 | 48 | +1 ±2 | 353 | 1027 of 2686 |  |
| Iris | common | Food | 10% | 3.5 | 50 | -3 ±2 | 565 | 1120 of 2802 |  |
| Halcyon | common | Food | 10% | 3.6 | 53 | -2 ±2 | 466 | 1113 of 2776 |  |
| Crevane | common | Science | 10% | 3.5 | 45 | -3 ±2 | 356 | 997 of 2622 |  |
| Sunder | common | Energy | 10% | 3.5 | 48 | -2 ±2 | 392 | 1010 of 2689 |  |
| Bracken | common | Food | 10% | 3.6 | 41 | -3 ±2 | 552 | 1112 of 2662 |  |
| Floe | common | Energy | 10% | 3.5 | 51 | -3 ±2 | 292 | 950 of 2727 |  |
| Hollin | common | Science | 9% | 3.5 | 47 | -1 ±2 | 410 | 983 of 2671 |  |
| Amberley | common | Food | 9% | 3.6 | 47 | -4 ±2 | 514 | 1128 of 2661 |  |
| Pinea | common | Science | 9% | 3.6 | 54 | -4 ±2 | 389 | 1048 of 2719 |  |
| Calder | common | Food | 9% | 3.6 | 51 | -3 ±2 | 507 | 1163 of 2667 |  |
| Kiln | common | Science | 8% | 3.6 | 52 | -4 ±2 | 379 | 1022 of 2728 |  |
| Tephra | common | Food | 8% | 3.6 | 44 | -5 ±2 | 569 | 1126 of 2701 |  |
| Kindle | common | Food | 8% | 3.6 | 45 | -4 ±2 | 501 | 1066 of 2642 |  |
| Ashlar | common | Science | 8% | 3.6 | 52 | -3 ±2 | 387 | 953 of 2712 |  |
| Oriel | common | Energy | 8% | 3.4 | 49 | -1 ±2 | 331 | 1045 of 2681 |  |
| Kelda | common | Energy | 8% | 3.4 | 49 | -3 ±2 | 304 | 960 of 2690 |  |
| Brimhold | common | Energy | 7% | 3.7 | 50 | -2 ±2 | 382 | 1001 of 2676 |  |
| Fumara | common | Energy | 7% | 3.4 | 51 | -2 ±2 | 427 | 1053 of 2697 |  |
| Vitrine | common | Science | 6% | 3.7 | 46 | -4 ±2 | 290 | 932 of 2599 |  |
| Rime | common | Science | 6% | 3.7 | 40 | -5 ±2 | 300 | 974 of 2636 |  |
| Pallas | common | Science | 4% | 3.6 | 42 | -4 ±2 | 268 | 918 of 2568 |  |

How the numbers were reached:
- **Its holder at the end won:** of the games in which some system took the world and still held it in year 90, the share that this system won, with its average place and the average year it took the world. "Games behind it" counts those games; the other column also counts games in which it was given up again.
- **Allowing for who took it:** a strong system takes more and better worlds, so the plain number flatters some. This one takes everybody who ever took the world, kept or not, and holds them against all systems that took any world at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that those who took it won 5 games in a hundred more than such systems do. It cannot allow for everything: who can pay for a legendary world has saved more.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases, a little wider where several games share a map. With 143 worlds, about 7 fall outside their margin by luck. A world is marked "too few" below 60 games.

### How often each technology wins

From 4000 games, counted from run to run since rules number 54. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even.

| Technology | Belongs to | A system that learned it won | Allowing for who learned it | Among its first three | With two or more planets of its element | Learned in year | Systems that learned it | |
|---|---|---|---|---|---|---|---|---|
| Wonders | Prestige | 31% | +7 ±1 | +2 ±3 (570) | - | 46 | 5718 of 20000 |  |
| Famous Skies | Prestige | 30% | +6 ±1 | +4 ±5 (236) | - | 51 | 4653 of 20000 |  |
| Pageants | Prestige | 27% | +6 ±1 | - | - | 44 | 9009 of 20000 |  |
| Monuments | Prestige | 27% | +5 ±1 | - | - | 61 | 4977 of 20000 |  |
| Focus | Light | 25% | +1 ±1 | +14 ±7 (135) | 0 ±1 (4525) | 55 | 4730 of 20000 |  |
| First Light | Light | 25% | +1 ±1 | - | 0 ±1 (5489) | 49 | 5618 of 20000 |  |
| Resonance | Shadow | 25% | 0 ±1 | +3 ±6 (179) | 0 ±1 (4107) | 51 | 4176 of 20000 |  |
| Overcharge | Light | 25% | +1 ±1 | +5 ±4 (361) | 0 ±1 (4486) | 49 | 4847 of 20000 |  |
| Great Lenses | Light | 25% | +1 ±1 | +1 ±4 (344) | 0 ±1 (4378) | 49 | 4695 of 20000 |  |
| Undertow | Water | 24% | +2 ±1 | -1 ±4 (452) | 0 ±1 (4415) | 44 | 4772 of 20000 |  |
| Heralds | Prestige | 24% | +1 ±1 | 0 ±2 (1191) | - | 39 | 6360 of 20000 |  |
| Nightfall | Shadow | 24% | -1 ±1 | -2 ±4 (365) | -1 ±1 (4392) | 47 | 4698 of 20000 |  |
| Chorus | Shadow | 24% | 0 ±1 | - | -1 ±1 (6029) | 48 | 6396 of 20000 |  |
| Deep Wells | Water | 24% | +1 ±1 | -1 ±4 (352) | 0 ±1 (4237) | 45 | 4476 of 20000 |  |
| Lightspeed | Light | 24% | +1 ±1 | - | -1 ±1 (4245) | 48 | 4400 of 20000 |  |
| Twin Strike | Shadow | 23% | 0 ±1 | - | -1 ±1 (5617) | 45 | 6011 of 20000 |  |
| Afterimage | Shadow | 22% | -1 ±1 | -1 ±4 (511) | -1 ±1 (3916) | 42 | 4339 of 20000 |  |
| Flood | Water | 22% | 0 ±1 | - | -1 ±1 (5925) | 43 | 6719 of 20000 |  |
| Spring Tide | Water | 22% | 0 ±1 | +1 ±3 (668) | -1 ±1 (5240) | 42 | 6342 of 20000 |  |
| Star Collectors | Energy | 21% | +2 ±1 | +3 ±1 (3513) | - | 21 | 7148 of 20000 |  |
| Second Wind | Water | 21% | 0 ±1 | - | -2 ±1 (5850) | 44 | 6574 of 20000 |  |
| Prospectors | Energy | 21% | +1 ±1 | +3 ±1 (5396) | - | 19 | 10900 of 20000 |  |
| Patrons | Energy | 21% | +1 ±1 | - | - | 34 | 6992 of 20000 |  |
| Applied Theory | Science | 20% | 0 ±1 | - | - | 27 | 12338 of 20000 |  |
| Bulk Orders | Energy | 20% | 0 ±1 | 0 ±1 (3964) | - | 26 | 10400 of 20000 |  |
| Metropolis | Food | 20% | +1 ±1 | - | - | 45 | 11252 of 20000 |  |
| The Long Loan | Energy | 20% | +1 ±1 | - | - | 38 | 8660 of 20000 |  |
| Shining Capital | none | 20% | +2 ±1 | +3 ±1 (4775) | - | 19 | 9567 of 20000 |  |
| Star Drive | none | 20% | +2 ±1 | +3 ±2 (1875) | - | 23 | 4611 of 20000 |  |
| Tempered Ice | Ice | 19% | -1 ±2 | too few (35) | -1 ±2 (967) | 52 | 995 of 20000 |  |
| Jubilee | Food | 19% | -1 ±1 | - | - | 32 | 12826 of 20000 |  |
| Slingshot | fighting | 19% | -1 ±2 | - | - | 60 | 885 of 20000 |  |
| Ambush | fighting | 19% | 0 ±1 | - | - | 44 | 4063 of 20000 |  |
| Breakthrough | Science | 19% | -1 ±1 | - | - | 27 | 10290 of 20000 |  |
| Kindling | Fire | 18% | -2 ±1 | +1 ±3 (690) | -2 ±1 (5309) | 42 | 6252 of 20000 |  |
| Wildfire | Fire | 18% | -3 ±1 | -1 ±4 (405) | -2 ±1 (3876) | 44 | 4276 of 20000 |  |
| Settlers | Food | 18% | -1 ±1 | -2 ±1 (4152) | - | 25 | 11420 of 20000 |  |
| Census | Food | 18% | -1 ±1 | -1 ±1 (5686) | - | 20 | 11754 of 20000 |  |
| Survey Corps | Science | 18% | -1 ±1 | -2 ±1 (3622) | - | 21 | 9981 of 20000 |  |
| Terraforming | none | 18% | 0 ±1 | - | - | 23 | 4388 of 20000 |  |
| Flashover | Fire | 18% | -3 ±1 | - | -2 ±1 (7013) | 39 | 9699 of 20000 |  |
| Salvage | none | 18% | 0 ±1 | 0 ±1 (4791) | - | 14 | 7733 of 20000 |  |
| Shared Archives | Science | 18% | -1 ±1 | -2 ±1 (3872) | - | 16 | 8637 of 20000 |  |
| Field Tests | Science | 18% | -2 ±1 | -2 ±1 (4568) | - | 14 | 9555 of 20000 |  |
| Tinderbox | Fire | 18% | -3 ±1 | 0 ±4 (459) | -2 ±1 (3397) | 42 | 3981 of 20000 |  |
| Irrigation | Food | 17% | -2 ±1 | -2 ±1 (4446) | - | 20 | 9689 of 20000 |  |
| Shards | Ice | 17% | -2 ±1 | - | -2 ±1 (3483) | 45 | 3676 of 20000 |  |
| Brittle Cold | Ice | 17% | -2 ±1 | - | -2 ±1 (2958) | 45 | 3177 of 20000 |  |
| Arcologies | none | 17% | 0 ±1 | - | - | 31 | 5860 of 20000 |  |
| Backdraft | Fire | 16% | -4 ±1 | - | -3 ±1 (3756) | 43 | 3924 of 20000 |  |
| Glacier Plates | Ice | 16% | -2 ±1 | -1 ±3 (867) | -2 ±1 (3127) | 35 | 4724 of 20000 |  |
| Long Watch | none | 15% | -2 ±1 | - | - | 46 | 4662 of 20000 |  |
| Cold Snap | Ice | 14% | -4 ±2 | -5 ±6 (163) | -4 ±2 (1454) | 39 | 1553 of 20000 |  |
| Siege Craft | fighting | 14% | -3 ±3 | too few (58) | - | 51 | 348 of 20000 |  |
| Comet Catchers | none | 13% | -3 ±1 | -5 ±2 (1116) | - | 25 | 2853 of 20000 |  |
| Master Builders | none | 12% | -3 ±2 | - | - | 37 | 1560 of 20000 |  |
| Veterans | fighting | 11% | -3 ±2 | - | - | 37 | 1131 of 20000 |  |
| Hardened Crust | fighting | 10% | -6 ±3 | -8 ±6 (183) | - | 27 | 452 of 20000 |  |

How the numbers were reached:
- **A system that learned it won:** of all systems that learned the technology, the share that won their game. A technology nearly everybody learns has to come out near a fifth, and a late one comes out high, because systems that are ahead get further.
- **Allowing for who learned it:** reached the same way as for planets. The systems that learned it are held against all systems that learned any technology at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that they won 5 games in a hundred more than such systems do. It cannot allow for the choice itself: a player takes the one of three that suits it best.
- **Among its first three, and with two or more planets of its element:** the same number for only these systems, held against others like them (those learning one of their first three; those with as many planets of that element at that moment). In brackets how many systems that is.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases. With 58 technologies, about 3 fall outside their margin by luck.

### How often each calling of the capital wins

From 4000 games, counted from run to run since rules number 54. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even.

| Calling | Systems that chose it | Chosen in year | It won | Allowing for who chose it | |
|---|---|---|---|---|---|
| Exchange | 9437 of 20000 | 20 | 17% | -1 ±1 |  |
| Academy | 7598 of 20000 | 20 | 22% | +1 ±1 |  |
| Granary | 2965 of 20000 | 20 | 22% | +1 ±1 |  |
| Court | 0 of 20000 | - | - | - | nobody chose it |
| War Council | 0 of 20000 | - | - | - | nobody chose it |
| Citadel | 0 of 20000 | - | - | - | nobody chose it |

How the numbers were reached:
- **Allowing for who chose it:** the systems that chose it are held against all systems that chose any calling at a like moment (same part of the game, same place in Strength, first, second or further back in Prestige), as for planets.
- This table shows only what the players chose. The computer players of Tough and Fierce choose among the three that bring Energy, Food and Science, whichever they earn least of; so it cannot say whether one calling is better than another. The fair test can.

**The fair test of the callings.** 200 maps, each played six times, counted from run to run since rules number 54: the same game up to year 20, where the first player is dealt another calling each time and plays on as it otherwise would. These games are in no other table.

| Calling dealt to the first player | It won | Against the average of the six | Games |
|---|---|---|---|
| Court, dealt | 22.0% ±5.8 | +4.3 ±4.5  | 200 |
| Academy, dealt | 19.0% ±5.5 | +1.3 ±4.4  | 200 |
| War Council, dealt | 18.0% ±5.3 | +0.3 ±4.4  | 200 |
| Exchange, dealt | 17.0% ±5.2 | -0.7 ±4.2  | 200 |
| Citadel, dealt | 16.0% ±5.1 | -1.7 ±3.6  | 200 |
| Granary, dealt | 14.5% ±4.9 | -3.2 ±3.7  | 200 |

| The Granary against | Points of winning | More than chance |
|---|---|---|
| Exchange, on the same maps | -2.5 ±5.8 | no |
| Academy, on the same maps | -4.5 ±6.1 | no |
| Court, on the same maps | -7.5 ±6.2 | yes |
| War Council, on the same maps | -3.5 ±6.6 | no |
| Citadel, on the same maps | -1.5 ±5.8 | no |

It says what a calling is worth to this computer player, which builds around it by its own rules; the margins (±) are where chance alone falls in 95 of 100 cases.

### How often each building wins

From 4000 games, counted from run to run since rules number 54. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even.

| Building | Systems that had one | A system with one won | Allowing for who built it | The first in year | Built in all, for each system that had one | All of them, on average in year | On Energy worlds | On Food worlds | On Science worlds | On Prestige worlds | |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Foundry | 8645 of 20000 | 26% | +4 ±1 | 38 | 1.5 | 41 | 30% | 40% | 15% | 62% |  |
| Great Foundry | 8086 of 20000 | 27% | +4 ±1 | 52 | 1.4 | 55 | 32% | 39% | 16% | 62% |  |
| Gardens | 13290 of 20000 | 20% | -1 ±1 | 15 | 3.6 | 22 | 37% | 40% | 16% | 12% |  |
| Great Gardens | 11367 of 20000 | 19% | -1 ±1 | 47 | 3.2 | 54 | 40% | 37% | 15% | 17% |  |
| Observatory | 8585 of 20000 | 19% | -2 ±1 | 23 | 3.5 | 28 | 22% | 17% | 54% | 12% |  |
| Great Observatory | 8030 of 20000 | 18% | -1 ±1 | 46 | 3.0 | 55 | 26% | 18% | 48% | 17% |  |
| Arsenal | 18986 of 20000 | 20% | +1 ±1 | 57 | 1.5 | 60 | 32% | 38% | 37% | 24% |  |
| Great Arsenal | 18089 of 20000 | 21% | +1 ±1 | 64 | 1.4 | 67 | 35% | 38% | 38% | 25% |  |
| Bastion | 10531 of 20000 | 15% | -3 ±1 | 56 | 1.6 | 58 | 29% | 38% | 26% | 19% |  |
| Great Bastion | 8481 of 20000 | 15% | -3 ±1 | 67 | 1.5 | 69 | 35% | 37% | 25% | 22% |  |
| Relay | 8973 of 20000 | 26% | +1 ±1 | 68 | 1.2 | 68 | 29% | 36% | 27% | 27% |  |
| Great Relay | 8001 of 20000 | 28% | +1 ±1 | 74 | 1.2 | 74 | 31% | 36% | 28% | 28% |  |

How the numbers were reached:
- **Allowing for who built it:** reached the same way as for technologies. Each system counts once for each building, at the moment of its first one, and is held against all systems that built any building at a like moment (same part of the game, same place in Strength, first, second or further back in Prestige); a Great one only against others that made one Great. It cannot allow for the choice itself.
- **On worlds of a resource:** of all built, the share that stands on a world earning it; a world that earns two counts for both, so a row can come to more than 100%. A building that moved with its planet's replacement is not counted again.

### How often each set bonus wins

From 4000 games, rules number 54. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even. Each cell: how often such a system won, then how much more often than systems holding as many planets, then how many systems that was.

| In year 30 | Without it | The bonus of two | Of four | Of six |
|---|---|---|---|---|
| Fire | 19% (0 ±1, 12419) | 21% (0 ±1, 6748) | 24% (0 ±3, 803) | 23% (-4 ±16, 30) |
| Ice | 19% (0 ±1, 13039) | 21% (-1 ±1, 6296) | 25% (+1 ±3, 652) | 15% (-14 ±25, 13, too few) |
| Water | 17% (-2 ±1, 11421) | 23% (+2 ±1, 7450) | 33% (+9 ±2, 1102) | 37% (+10 ±17, 27, too few) |
| Light | 17% (-2 ±1, 12712) | 23% (+2 ±1, 6541) | 35% (+11 ±3, 732) | 47% (+17 ±23, 15, too few) |
| Shadow | 18% (-1 ±1, 12464) | 22% (+1 ±1, 6630) | 34% (+10 ±3, 894) | 33% (+5 ±26, 12, too few) |
| Energy | 17% (0 ±1, 11295) | 23% (0 ±1, 7187) | 27% (+1 ±2, 1460) | 28% (-1 ±12, 58) |
| Food | 19% (0 ±1, 9605) | 20% (0 ±1, 8764) | 23% (0 ±2, 1614) | 24% (-6 ±22, 17, too few) |
| Science | 20% (0 ±1, 11067) | 20% (0 ±1, 7822) | 22% (0 ±2, 1094) | 18% (-9 ±21, 17, too few) |
| Prestige | 18% (-2 ±1, 17206) | 34% (+11 ±2, 2758) | 46% (+18 ±15, 35) | 100% (+71 ±89, 1, too few) |

| In year 60 | Without it | The bonus of two | Of four | Of six |
|---|---|---|---|---|
| Fire | 20% (+1 ±1, 9254) | 20% (-1 ±1, 8764) | 20% (-1 ±2, 1759) | 25% (+2 ±5, 223) |
| Ice | 19% (0 ±1, 9942) | 20% (0 ±1, 8216) | 21% (0 ±2, 1709) | 23% (0 ±7, 133) |
| Water | 15% (-4 ±1, 7871) | 21% (+1 ±1, 9343) | 27% (+7 ±2, 2416) | 42% (+19 ±4, 370) |
| Light | 15% (-4 ±1, 8403) | 21% (+1 ±1, 8557) | 29% (+8 ±2, 2828) | 38% (+15 ±6, 212) |
| Shadow | 16% (-3 ±1, 8787) | 21% (0 ±1, 8313) | 30% (+8 ±2, 2808) | 41% (+19 ±9, 92) |
| Energy | 19% (0 ±1, 9772) | 21% (0 ±1, 8283) | 21% (-1 ±2, 1862) | 27% (+4 ±9, 83) |
| Food | 20% (+1 ±1, 7733) | 20% (0 ±1, 8168) | 20% (-1 ±1, 3625) | 19% (-4 ±4, 474) |
| Science | 20% (+1 ±1, 9625) | 20% (0 ±1, 8493) | 19% (-2 ±2, 1814) | 28% (+5 ±10, 68) |
| Prestige | 12% (-7 ±1, 11910) | 30% (+9 ±1, 7182) | 43% (+20 ±3, 886) | 64% (+41 ±18, 22, too few) |

How the numbers were reached:
- **Which bonus:** the highest one a system had at the start of that year, as the game counts it, with every planet awake. A system with the bonus of six is not counted again under four or two, so a column shows what stopping there goes with.
- **More often than systems holding as many planets:** a system that is ahead holds more planets and so reaches more bonuses, which flatters the plain number. This one holds each system against all systems with the same number of planets in that year: +5 means 5 games in a hundred more than those. It cannot allow for everything: who reaches six of a kind has often chosen its worlds well in other ways too.
- **Elements carry resources:** the worlds of an element do not earn all resources equally often, so an element's numbers are partly those of its resources. Most often: Fire with Energy (14 worlds) and least with Science (5), Ice with Science (11 worlds) and least with Food (7), Water with Food (16 worlds) and least with Energy (9), Light with Prestige (12 worlds) and least with Energy (6), Shadow with Science (11 worlds) and least with Prestige (7).
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases. With 54 cells in a table, about 3 fall outside their margin by luck.
## Fierce, Large map

### What each resource is worth

From 4000 games on 4000 maps (numbers 1 to 4000), rules number 54. The games are played by the computer players, the four rivals with the bonus of Fierce, so this is what a resource is worth to them. A fifth is even.

| Worlds held that earn it | Year | Systems with none or one win | With two or three | With four or more | Goes together with winning | Sure |
|---|---|---|---|---|---|---|
| Energy | 30 | 18% (10802) | 23% (7651) | 23% (1547) | +0.06 ±0.02 | yes |
| Energy | 60 | 20% (9231) | 20% (8841) | 16% (1928) | -0.02 ±0.02 | yes |
| Food | 30 | 19% (9860) | 20% (8786) | 22% (1354) | +0.01 ±0.02 | no |
| Food | 60 | 20% (7880) | 20% (8422) | 20% (3698) | -0.01 ±0.02 | no |
| Science | 30 | 20% (11209) | 20% (7924) | 17% (867) | -0.02 ±0.01 | yes |
| Science | 60 | 22% (9679) | 19% (8817) | 13% (1504) | -0.05 ±0.02 | yes |
| Prestige | 30 | 17% (16698) | 33% (3234) | 44% (68) | +0.24 ±0.01 | yes |
| Prestige | 60 | 11% (11349) | 29% (7533) | 47% (1118) | +0.32 ±0.01 | yes |

| Earned a year, all four taken together | Year | The winner earned | The others | Ten more a year goes with | The usual gap | That gap goes with | Sure |
|---|---|---|---|---|---|---|---|
| Energy | 30 | 42 | 39 | +0.6 ±0.3 points | 20 | +1 ±1 points | yes |
| Energy | 60 | 103 | 97 | 0.0 ±0.1 points | 47 | 0 ±1 points | no |
| Food | 30 | 64 | 62 | +0.5 ±0.2 points | 39 | +2 ±1 points | yes |
| Food | 60 | 179 | 166 | +0.1 ±0.0 points | 122 | +1 ±1 points | yes |
| Science | 30 | 50 | 51 | +0.3 ±0.1 points | 39 | +1 ±1 points | yes |
| Science | 60 | 143 | 143 | +0.1 ±0.0 points | 110 | +1 ±1 points | yes |
| Prestige | 30 | 39 | 26 | +3.5 ±0.2 points | 23 | +9 ±1 points | yes |
| Prestige | 60 | 193 | 100 | +1.2 ±0.0 points | 100 | +14 ±1 points | yes |

How the numbers were reached:
- **Worlds held:** how many worlds earning the resource a system had on its rings, awake or not, counted at the start of the year; in brackets how many systems that was. "Goes together with winning" compares the five systems of the same game: 0 is no link at all, +1 would mean that whoever holds most always wins.
- **Earned a year:** what planets, capital and technologies bring in, with every planet awake. Fights, comets and wrecks are left out, and so is the bonus a rival gets from the difficulty, so its extra earnings are not read as worth.
- **Ten more a year:** how many points of chance out of a hundred go with ten more of it, while the other three stay as they are, comparing only systems of the same game. Ten is much in year 30 and little in year 60, so "the usual gap" says how far apart the systems of one game typically are, and what that much more goes with. Prestige is the score itself, so part of its number is no surprise.
- **Sure:** the margin (±) is where 95 of 100 redraws of the maps fall; "no" means that the number could be nothing but chance. Going together is not the same as causing: a system that is winning also has the Energy for more worlds.

### What each planet is worth

From 4000 games, counted from run to run since rules number 54. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even, and a world a system begins the game with is not counted as taken.

| Rarity | Its holder at the end won | Allowing for who took it | Worlds held at the end, all games |
|---|---|---|---|
| The Heart | 40% | +9 ±1 | 3962 |
| Legendary | 25% | +2 ±1 | 38604 |
| Rare | 19% | 0 ±1 | 38953 |
| Common | 15% | -1 ±1 | 32801 |

| World | Rarity | Earns | Its holder at the end won | Holder's place | Taken in year | Allowing for who took it | Games behind it | Taken in, of games it was in | |
|---|---|---|---|---|---|---|---|---|---|
| Nereid | legendary | Prestige | 54% | 1.9 | 57 | +29 ±2 | 2183 | 2240 of 2371 |  |
| Cynosure | the Heart | Energy and Food and Science and Prestige | 40% | 2.3 | 67 | +9 ±1 | 3962 | 3981 of 4000 |  |
| Celestine | legendary | Prestige and Food | 35% | 2.4 | 57 | +10 ±2 | 1931 | 1990 of 2326 |  |
| Aurelune | legendary | Prestige and Food | 32% | 2.5 | 56 | +9 ±2 | 2075 | 2131 of 2339 |  |
| Iridane | rare | Prestige and Science | 31% | 2.5 | 48 | +10 ±2 | 1207 | 1427 of 2335 |  |
| Proserpine | legendary | Prestige | 30% | 2.5 | 59 | +5 ±2 | 1785 | 1897 of 2404 |  |
| Nacre | common | Prestige | 30% | 2.5 | 51 | +6 ±2 | 719 | 831 of 2226 |  |
| Lucerne | rare | Prestige | 30% | 2.5 | 52 | +4 ±2 | 1281 | 1338 of 2279 |  |
| Gemina | legendary | Energy and Science | 29% | 2.6 | 57 | +5 ±2 | 1980 | 2060 of 2338 |  |
| Chiara | rare | Prestige | 29% | 2.6 | 50 | +6 ±2 | 1623 | 1703 of 2386 |  |
| Calypso | legendary | Food and Prestige | 29% | 2.6 | 58 | +6 ±2 | 1770 | 1887 of 2439 |  |
| Nephele | rare | Prestige and Food | 28% | 2.6 | 45 | +6 ±2 | 1396 | 1583 of 2403 |  |
| Thetis | legendary | Science | 27% | 2.7 | 57 | +4 ±2 | 1629 | 1791 of 2297 |  |
| Citrine | common | Prestige | 27% | 2.7 | 50 | +7 ±3 | 458 | 653 of 2230 |  |
| Aurelle | rare | Prestige | 26% | 2.7 | 51 | +5 ±2 | 1274 | 1388 of 2376 |  |
| Umber | common | Prestige | 25% | 2.8 | 56 | +6 ±3 | 473 | 663 of 2163 |  |
| Magnolia | rare | Food and Prestige | 25% | 2.7 | 44 | +6 ±2 | 1353 | 1550 of 2325 |  |
| Zephyrine | rare | Energy and Prestige | 25% | 2.6 | 45 | +5 ±2 | 1243 | 1493 of 2389 |  |
| Ravel | common | Prestige | 25% | 2.7 | 53 | +4 ±3 | 533 | 734 of 2231 |  |
| Mirador | legendary | Prestige | 24% | 2.7 | 60 | +2 ±2 | 1488 | 1636 of 2400 |  |
| Solenne | rare | Prestige | 24% | 2.7 | 50 | +4 ±2 | 1244 | 1375 of 2324 |  |
| Victrix | rare | Prestige | 24% | 2.7 | 54 | +4 ±2 | 835 | 1043 of 2347 |  |
| Mirage | rare | Prestige | 23% | 2.8 | 54 | +3 ±2 | 866 | 1017 of 2393 |  |
| Strata | common | Prestige | 23% | 2.7 | 49 | +3 ±3 | 346 | 573 of 2192 |  |
| Meloria | common | Prestige | 23% | 2.7 | 54 | +3 ±3 | 394 | 602 of 2206 |  |
| Tally | common | Prestige | 23% | 2.8 | 51 | +3 ±3 | 468 | 637 of 2188 |  |
| Corvane | legendary | Science | 23% | 2.9 | 57 | -2 ±2 | 2145 | 2191 of 2334 |  |
| Isolde | legendary | Science | 21% | 2.9 | 55 | 0 ±2 | 1509 | 1697 of 2327 |  |
| Kharon | legendary | Energy | 21% | 2.9 | 57 | -2 ±2 | 2100 | 2166 of 2298 |  |
| Olympe | rare | Prestige and Energy | 21% | 2.8 | 47 | +3 ±2 | 1007 | 1392 of 2348 |  |
| Lumen | common | Prestige | 21% | 2.9 | 53 | +3 ±3 | 379 | 560 of 2182 |  |
| Saffron | common | Prestige | 21% | 2.8 | 47 | +2 ±3 | 474 | 609 of 2243 |  |
| Coralie | common | Prestige | 21% | 2.8 | 50 | +3 ±3 | 398 | 597 of 2210 |  |
| Cindral | common | Prestige | 20% | 2.9 | 54 | +1 ±3 | 419 | 613 of 2260 |  |
| Skadi | rare | Prestige and Science | 20% | 2.8 | 45 | +2 ±2 | 1154 | 1407 of 2363 |  |
| Maw | common | Prestige | 20% | 2.8 | 50 | +4 ±3 | 486 | 665 of 2215 |  |
| Hestia | legendary | Food | 20% | 3.0 | 60 | -3 ±2 | 2018 | 2072 of 2366 |  |
| Vigil | common | Prestige | 20% | 2.8 | 49 | +4 ±3 | 361 | 573 of 2259 |  |
| Helion | rare | Energy and Prestige | 20% | 2.8 | 48 | +2 ±2 | 1092 | 1442 of 2397 |  |
| Tarantelle | rare | Food | 20% | 3.0 | 45 | -3 ±2 | 1761 | 1858 of 2351 |  |
| Isfell | common | Prestige | 19% | 3.0 | 52 | +5 ±3 | 308 | 507 of 2288 |  |
| Orpheon | legendary | Science | 19% | 3.0 | 57 | -2 ±2 | 1788 | 1874 of 2393 |  |
| Eldrane | legendary | Energy | 19% | 3.0 | 57 | -4 ±2 | 1769 | 1866 of 2307 |  |
| Ondine | legendary | Food | 19% | 3.0 | 57 | -4 ±2 | 2003 | 2072 of 2343 |  |
| Rill | common | Prestige | 19% | 3.0 | 47 | +1 ±3 | 362 | 551 of 2198 |  |
| Tenebra | rare | Science | 19% | 3.1 | 46 | -4 ±2 | 1968 | 2050 of 2379 |  |
| Halden | common | Food | 19% | 3.3 | 40 | 0 ±2 | 406 | 889 of 2237 |  |
| Dandelle | common | Food | 19% | 3.2 | 40 | 0 ±2 | 860 | 1079 of 2314 |  |
| Valdris | legendary | Energy | 19% | 3.1 | 54 | -3 ±2 | 1220 | 1317 of 2344 |  |
| Lorelei | common | Prestige | 19% | 2.9 | 51 | +2 ±3 | 342 | 562 of 2179 |  |
| Elysia | common | Food | 18% | 3.2 | 45 | -2 ±2 | 797 | 1042 of 2277 |  |
| Brasier | common | Prestige | 18% | 3.0 | 53 | +3 ±3 | 366 | 612 of 2238 |  |
| Nocturne | rare | Food and Science | 18% | 3.2 | 38 | +1 ±2 | 1231 | 1532 of 2331 |  |
| Snowmere | common | Prestige | 18% | 2.9 | 53 | 0 ±3 | 330 | 533 of 2200 |  |
| Sirocco | common | Prestige | 18% | 2.9 | 52 | +1 ±3 | 371 | 568 of 2194 |  |
| Quill | common | Science | 18% | 3.1 | 41 | 0 ±2 | 594 | 916 of 2264 |  |
| Scoria | common | Prestige | 18% | 2.9 | 50 | -1 ±3 | 356 | 578 of 2293 |  |
| Perenna | legendary | Energy | 18% | 3.0 | 59 | -3 ±2 | 1832 | 1914 of 2339 |  |
| Nivane | legendary | Food | 18% | 3.2 | 56 | -3 ±2 | 1808 | 1913 of 2338 |  |
| Phaedra | legendary | Food | 18% | 3.1 | 57 | -4 ±2 | 1754 | 1864 of 2406 |  |
| Morwen | rare | Science | 17% | 3.1 | 44 | -3 ±2 | 1549 | 1725 of 2368 |  |
| Argent | legendary | Energy | 17% | 3.1 | 56 | -5 ±2 | 1593 | 1673 of 2211 |  |
| Morrow | legendary | Science | 17% | 3.1 | 61 | -5 ±2 | 615 | 1069 of 2361 |  |
| Pellucid | rare | Science | 17% | 3.2 | 42 | -2 ±2 | 1256 | 1433 of 2339 |  |
| Embry | common | Prestige | 17% | 3.1 | 52 | 0 ±3 | 381 | 593 of 2247 |  |
| Cordelia | legendary | Energy | 17% | 3.0 | 56 | -5 ±2 | 1609 | 1731 of 2347 |  |
| Cataline | rare | Energy and Food | 16% | 3.1 | 42 | 0 ±2 | 1047 | 1509 of 2332 |  |
| Bellona | rare | Energy | 16% | 3.1 | 47 | -3 ±2 | 1509 | 1702 of 2359 |  |
| Violane | rare | Science | 16% | 3.2 | 44 | -3 ±2 | 885 | 1210 of 2367 |  |
| Opaline | common | Energy | 16% | 3.2 | 51 | 0 ±2 | 368 | 842 of 2460 |  |
| Thalor | rare | Food and Energy | 16% | 3.2 | 38 | -2 ±2 | 1189 | 1517 of 2344 |  |
| Hibernia | rare | Food | 16% | 3.2 | 45 | -4 ±2 | 1568 | 1705 of 2376 |  |
| Cascada | rare | Food | 15% | 3.3 | 43 | -4 ±2 | 1167 | 1403 of 2307 |  |
| Umbriel | rare | Energy | 15% | 3.2 | 48 | -4 ±2 | 937 | 1204 of 2347 |  |
| Tarn | common | Energy | 15% | 3.2 | 45 | -3 ±2 | 627 | 939 of 2376 |  |
| Verdane | common | Food | 15% | 3.3 | 44 | -1 ±2 | 499 | 929 of 2256 |  |
| Vernelle | rare | Food and Energy | 15% | 3.1 | 43 | 0 ±2 | 1017 | 1559 of 2351 |  |
| Glasswing | common | Science | 15% | 3.4 | 41 | 0 ±2 | 448 | 867 of 2334 |  |
| Candela | common | Science | 14% | 3.3 | 40 | -1 ±2 | 616 | 909 of 2294 |  |
| Gyre | common | Energy | 14% | 3.4 | 49 | 0 ±2 | 273 | 826 of 2295 |  |
| Skerry | rare | Energy | 14% | 3.2 | 41 | -2 ±2 | 839 | 1145 of 2276 |  |
| Hollowell | common | Food | 14% | 3.5 | 46 | -2 ±2 | 476 | 982 of 2306 |  |
| Sunder | common | Energy | 13% | 3.2 | 50 | 0 ±3 | 231 | 822 of 2318 |  |
| Fontane | common | Food | 13% | 3.4 | 42 | +1 ±2 | 328 | 871 of 2248 |  |
| Obsid | common | Energy | 13% | 3.2 | 54 | -2 ±2 | 397 | 904 of 2480 |  |
| Varuna | common | Energy | 13% | 3.3 | 49 | -1 ±2 | 319 | 842 of 2345 |  |
| Dewlight | common | Food | 13% | 3.4 | 48 | -2 ±2 | 545 | 986 of 2400 |  |
| Damson | common | Food | 13% | 3.4 | 42 | -3 ±2 | 531 | 983 of 2258 |  |
| Merrow | common | Food | 13% | 3.4 | 41 | -3 ±2 | 393 | 883 of 2341 |  |
| Mirk | common | Energy | 13% | 3.4 | 49 | -2 ±2 | 405 | 882 of 2488 |  |
| Dusken | common | Food | 13% | 3.5 | 42 | -3 ±2 | 497 | 880 of 2248 |  |
| Solfa | common | Food | 13% | 3.4 | 44 | -3 ±2 | 390 | 882 of 2329 |  |
| Threshold | common | Science | 12% | 3.4 | 48 | -1 ±2 | 383 | 824 of 2346 |  |
| Marisol | common | Science | 12% | 3.5 | 47 | -2 ±3 | 326 | 790 of 2359 |  |
| Tansy | common | Food | 12% | 3.5 | 41 | -1 ±2 | 522 | 958 of 2387 |  |
| Cypress | common | Food | 12% | 3.4 | 43 | -4 ±2 | 516 | 921 of 2256 |  |
| Auric | common | Food | 12% | 3.5 | 42 | -2 ±2 | 504 | 952 of 2361 |  |
| Silvane | rare | Energy and Science | 12% | 3.2 | 40 | -3 ±2 | 807 | 1336 of 2366 |  |
| Lodestar | common | Science | 12% | 3.5 | 47 | -5 ±2 | 361 | 844 of 2356 |  |
| Gloam | common | Science | 12% | 3.4 | 44 | -3 ±2 | 396 | 850 of 2397 |  |
| Bracken | common | Food | 12% | 3.5 | 40 | -2 ±2 | 347 | 890 of 2345 |  |
| Heliodor | common | Energy | 12% | 3.3 | 51 | -1 ±2 | 408 | 944 of 2455 |  |
| Nautile | rare | Science | 11% | 3.4 | 47 | -5 ±2 | 826 | 1177 of 2296 |  |
| Hush | common | Science | 11% | 3.4 | 43 | -4 ±2 | 396 | 871 of 2373 |  |
| Maren | common | Energy | 11% | 3.3 | 45 | 0 ±2 | 248 | 865 of 2444 |  |
| Crevane | common | Science | 11% | 3.4 | 42 | -3 ±3 | 195 | 740 of 2280 |  |
| Tourmaline | common | Food | 11% | 3.5 | 41 | -1 ±2 | 409 | 921 of 2305 |  |
| Iris | common | Food | 11% | 3.4 | 48 | -2 ±2 | 364 | 858 of 2526 |  |
| Dawnmere | common | Energy | 11% | 3.3 | 49 | -1 ±2 | 393 | 858 of 2475 |  |
| Pyrrha | rare | Energy | 11% | 3.3 | 45 | -5 ±2 | 741 | 1150 of 2380 |  |
| Cenote | common | Science | 10% | 3.5 | 46 | -3 ±3 | 258 | 792 of 2385 |  |
| Corrin | common | Energy | 10% | 3.4 | 52 | -1 ±3 | 240 | 805 of 2291 |  |
| Kindle | common | Food | 10% | 3.5 | 44 | -3 ±2 | 369 | 899 of 2367 |  |
| Hoar | common | Science | 10% | 3.5 | 45 | -3 ±3 | 253 | 814 of 2244 |  |
| Halgrim | rare | Science | 10% | 3.4 | 46 | -6 ±2 | 583 | 959 of 2326 |  |
| Fumara | common | Energy | 10% | 3.4 | 50 | -2 ±2 | 268 | 867 of 2358 |  |
| Lazuline | rare | Energy | 10% | 3.4 | 48 | -5 ±2 | 647 | 1029 of 2403 |  |
| Cairn | rare | Food | 10% | 3.5 | 41 | -6 ±2 | 1139 | 1421 of 2334 |  |
| Librane | common | Energy | 10% | 3.3 | 46 | -4 ±2 | 439 | 973 of 2463 |  |
| Floe | common | Energy | 10% | 3.4 | 46 | 0 ±3 | 194 | 759 of 2382 |  |
| Marigold | common | Food | 10% | 3.5 | 50 | -4 ±2 | 492 | 889 of 2356 |  |
| Pallas | common | Science | 10% | 3.6 | 40 | -1 ±3 | 177 | 732 of 2308 |  |
| Frostmere | common | Food | 10% | 3.6 | 51 | -2 ±2 | 344 | 892 of 2538 |  |
| Anvil | rare | Energy | 9% | 3.4 | 45 | -5 ±2 | 712 | 1125 of 2403 |  |
| Kiln | common | Science | 9% | 3.5 | 51 | -5 ±2 | 279 | 839 of 2458 |  |
| Rime | common | Science | 9% | 3.6 | 43 | -4 ±3 | 151 | 699 of 2191 |  |
| Ashlar | common | Science | 9% | 3.4 | 55 | -5 ±3 | 263 | 800 of 2429 |  |
| Halcyon | common | Food | 9% | 3.6 | 56 | -3 ±2 | 310 | 892 of 2519 |  |
| Bastion | common | Energy | 9% | 3.4 | 52 | -3 ±2 | 416 | 898 of 2415 |  |
| Brimhold | common | Energy | 9% | 3.5 | 53 | -1 ±3 | 240 | 792 of 2353 |  |
| Pelagia | common | Science | 9% | 3.5 | 49 | -4 ±2 | 299 | 807 of 2421 |  |
| Calder | common | Food | 8% | 3.5 | 51 | -4 ±2 | 343 | 918 of 2337 |  |
| Hollin | common | Science | 8% | 3.7 | 46 | -3 ±2 | 271 | 827 of 2402 |  |
| Tephra | common | Food | 8% | 3.6 | 45 | -4 ±2 | 383 | 916 of 2338 |  |
| Kelda | common | Energy | 8% | 3.5 | 49 | +1 ±3 | 219 | 790 of 2427 |  |
| Oriel | common | Energy | 8% | 3.4 | 50 | 0 ±2 | 212 | 825 of 2339 |  |
| Aubade | common | Science | 8% | 3.5 | 42 | -2 ±3 | 345 | 789 of 2316 |  |
| Lagune | common | Science | 7% | 3.6 | 46 | -5 ±3 | 285 | 769 of 2356 |  |
| Anthra | common | Energy | 7% | 3.5 | 49 | -3 ±2 | 258 | 846 of 2329 |  |
| Amberley | common | Food | 7% | 3.7 | 48 | -5 ±2 | 345 | 897 of 2299 |  |
| Vitrine | common | Science | 6% | 3.7 | 43 | -5 ±3 | 158 | 749 of 2362 |  |
| Pinea | common | Science | 6% | 3.6 | 53 | -5 ±2 | 274 | 787 of 2408 |  |
| Ferrow | common | Science | 5% | 3.7 | 45 | -6 ±3 | 224 | 773 of 2434 |  |

How the numbers were reached:
- **Its holder at the end won:** of the games in which some system took the world and still held it in year 90, the share that this system won, with its average place and the average year it took the world. "Games behind it" counts those games; the other column also counts games in which it was given up again.
- **Allowing for who took it:** a strong system takes more and better worlds, so the plain number flatters some. This one takes everybody who ever took the world, kept or not, and holds them against all systems that took any world at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that those who took it won 5 games in a hundred more than such systems do. It cannot allow for everything: who can pay for a legendary world has saved more.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases, a little wider where several games share a map. With 143 worlds, about 7 fall outside their margin by luck. A world is marked "too few" below 60 games.

### How often each technology wins

From 4000 games, counted from run to run since rules number 54. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even.

| Technology | Belongs to | A system that learned it won | Allowing for who learned it | Among its first three | With two or more planets of its element | Learned in year | Systems that learned it | |
|---|---|---|---|---|---|---|---|---|
| Wonders | Prestige | 33% | +7 ±1 | +5 ±3 (556) | - | 47 | 5936 of 20000 |  |
| Famous Skies | Prestige | 33% | +8 ±1 | +3 ±5 (264) | - | 49 | 4978 of 20000 |  |
| Monuments | Prestige | 30% | +5 ±1 | - | - | 60 | 5286 of 20000 |  |
| Pageants | Prestige | 28% | +7 ±1 | - | - | 44 | 9435 of 20000 |  |
| Heralds | Prestige | 26% | +2 ±1 | -2 ±2 (1311) | - | 38 | 6638 of 20000 |  |
| Focus | Light | 26% | +2 ±1 | +10 ±7 (136) | 0 ±1 (4864) | 55 | 5062 of 20000 |  |
| Overcharge | Light | 24% | +1 ±1 | +4 ±4 (345) | -1 ±1 (4757) | 50 | 5072 of 20000 |  |
| First Light | Light | 24% | +1 ±1 | - | -1 ±1 (5843) | 49 | 5979 of 20000 |  |
| Great Lenses | Light | 24% | +1 ±1 | 0 ±4 (366) | -1 ±1 (4502) | 49 | 4851 of 20000 |  |
| Resonance | Shadow | 23% | -1 ±1 | -2 ±6 (204) | -1 ±1 (4398) | 51 | 4484 of 20000 |  |
| Lightspeed | Light | 23% | 0 ±1 | - | -2 ±1 (4316) | 49 | 4466 of 20000 |  |
| Deep Wells | Water | 22% | 0 ±1 | -1 ±4 (342) | -1 ±1 (4718) | 46 | 4967 of 20000 |  |
| Chorus | Shadow | 22% | -1 ±1 | - | -1 ±1 (6244) | 48 | 6619 of 20000 |  |
| Undertow | Water | 22% | 0 ±1 | -3 ±4 (457) | -1 ±1 (4817) | 44 | 5207 of 20000 |  |
| Twin Strike | Shadow | 22% | 0 ±1 | - | 0 ±1 (5853) | 44 | 6250 of 20000 |  |
| Second Wind | Water | 22% | 0 ±1 | - | -1 ±1 (6121) | 45 | 6805 of 20000 |  |
| Afterimage | Shadow | 21% | -1 ±1 | -2 ±4 (474) | -1 ±1 (4064) | 43 | 4454 of 20000 |  |
| Nightfall | Shadow | 21% | -1 ±1 | +1 ±4 (389) | -2 ±1 (4722) | 48 | 5035 of 20000 |  |
| Flood | Water | 21% | 0 ±1 | - | 0 ±1 (6184) | 43 | 6957 of 20000 |  |
| Shining Capital | none | 21% | +3 ±1 | +4 ±1 (4672) | - | 19 | 9321 of 20000 |  |
| Patrons | Energy | 21% | +1 ±1 | - | - | 34 | 7075 of 20000 |  |
| Spring Tide | Water | 21% | 0 ±1 | -1 ±3 (669) | -1 ±1 (5393) | 42 | 6555 of 20000 |  |
| Star Drive | none | 20% | +3 ±1 | +7 ±2 (1864) | - | 23 | 4370 of 20000 |  |
| Metropolis | Food | 20% | +1 ±1 | - | - | 45 | 11130 of 20000 |  |
| Prospectors | Energy | 20% | +1 ±1 | +2 ±1 (5470) | - | 19 | 11083 of 20000 |  |
| Applied Theory | Science | 20% | 0 ±1 | - | - | 28 | 12501 of 20000 |  |
| Star Collectors | Energy | 20% | +1 ±1 | +2 ±1 (3477) | - | 21 | 7428 of 20000 |  |
| Bulk Orders | Energy | 20% | 0 ±1 | 0 ±1 (4063) | - | 26 | 10833 of 20000 |  |
| Jubilee | Food | 19% | 0 ±1 | - | - | 32 | 12705 of 20000 |  |
| The Long Loan | Energy | 19% | +1 ±1 | - | - | 37 | 8622 of 20000 |  |
| Census | Food | 18% | -1 ±1 | 0 ±1 (5613) | - | 19 | 11401 of 20000 |  |
| Breakthrough | Science | 18% | -1 ±1 | - | - | 27 | 10211 of 20000 |  |
| Terraforming | none | 18% | -1 ±1 | - | - | 23 | 4331 of 20000 |  |
| Settlers | Food | 18% | -2 ±1 | -1 ±1 (3957) | - | 26 | 11167 of 20000 |  |
| Survey Corps | Science | 18% | -1 ±1 | -1 ±1 (3494) | - | 21 | 9868 of 20000 |  |
| Arcologies | none | 18% | 0 ±1 | - | - | 31 | 5551 of 20000 |  |
| Field Tests | Science | 18% | -1 ±1 | -1 ±1 (4496) | - | 14 | 9334 of 20000 |  |
| Irrigation | Food | 18% | -1 ±1 | -3 ±1 (4323) | - | 19 | 9397 of 20000 |  |
| Flashover | Fire | 18% | -3 ±1 | - | -1 ±1 (7375) | 38 | 9942 of 20000 |  |
| Shared Archives | Science | 18% | -1 ±1 | -2 ±1 (3893) | - | 15 | 8413 of 20000 |  |
| Shards | Ice | 18% | -2 ±1 | - | -2 ±1 (3754) | 45 | 3917 of 20000 |  |
| Salvage | none | 18% | -1 ±1 | -1 ±1 (4917) | - | 13 | 7714 of 20000 |  |
| Ambush | fighting | 18% | -1 ±1 | - | - | 43 | 4142 of 20000 |  |
| Kindling | Fire | 17% | -4 ±1 | -2 ±3 (790) | -2 ±1 (5412) | 42 | 6429 of 20000 |  |
| Glacier Plates | Ice | 17% | -2 ±1 | 0 ±3 (876) | -2 ±1 (3237) | 34 | 4748 of 20000 |  |
| Brittle Cold | Ice | 16% | -3 ±1 | - | -3 ±1 (3204) | 46 | 3383 of 20000 |  |
| Wildfire | Fire | 16% | -4 ±1 | -3 ±4 (407) | -2 ±1 (4146) | 45 | 4519 of 20000 |  |
| Tinderbox | Fire | 16% | -4 ±1 | -4 ±4 (504) | -3 ±1 (3539) | 41 | 4135 of 20000 |  |
| Long Watch | none | 16% | -1 ±1 | - | - | 47 | 4262 of 20000 |  |
| Backdraft | Fire | 16% | -5 ±1 | - | -4 ±1 (3889) | 44 | 4039 of 20000 |  |
| Tempered Ice | Ice | 15% | -4 ±2 | too few (48) | -4 ±2 (1219) | 52 | 1238 of 20000 |  |
| Cold Snap | Ice | 15% | -4 ±2 | 0 ±7 (147) | -4 ±2 (1569) | 41 | 1653 of 20000 |  |
| Hardened Crust | fighting | 15% | -2 ±3 | -2 ±5 (210) | - | 23 | 439 of 20000 |  |
| Master Builders | none | 15% | -1 ±2 | - | - | 37 | 1415 of 20000 |  |
| Slingshot | fighting | 15% | -3 ±2 | - | - | 59 | 934 of 20000 |  |
| Comet Catchers | none | 14% | -3 ±1 | -4 ±2 (1197) | - | 23 | 2830 of 20000 |  |
| Veterans | fighting | 13% | -3 ±2 | - | - | 36 | 1004 of 20000 |  |
| Siege Craft | fighting | 11% | -5 ±3 | -6 ±9 (69) | - | 50 | 352 of 20000 |  |

How the numbers were reached:
- **A system that learned it won:** of all systems that learned the technology, the share that won their game. A technology nearly everybody learns has to come out near a fifth, and a late one comes out high, because systems that are ahead get further.
- **Allowing for who learned it:** reached the same way as for planets. The systems that learned it are held against all systems that learned any technology at a like moment: in the same part of the game (split at years 10, 20, 30, 45, 60 and 75), at the same place in Strength, and first, second or further back in Prestige. +5 means that they won 5 games in a hundred more than such systems do. It cannot allow for the choice itself: a player takes the one of three that suits it best.
- **Among its first three, and with two or more planets of its element:** the same number for only these systems, held against others like them (those learning one of their first three; those with as many planets of that element at that moment). In brackets how many systems that is.
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases. With 58 technologies, about 3 fall outside their margin by luck.

### How often each calling of the capital wins

From 4000 games, counted from run to run since rules number 54. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even.

| Calling | Systems that chose it | Chosen in year | It won | Allowing for who chose it | |
|---|---|---|---|---|---|
| Exchange | 9022 of 20000 | 20 | 18% | -1 ±1 |  |
| Academy | 7796 of 20000 | 20 | 22% | +1 ±1 |  |
| Granary | 3182 of 20000 | 20 | 22% | +1 ±1 |  |
| Court | 0 of 20000 | - | - | - | nobody chose it |
| War Council | 0 of 20000 | - | - | - | nobody chose it |
| Citadel | 0 of 20000 | - | - | - | nobody chose it |

How the numbers were reached:
- **Allowing for who chose it:** the systems that chose it are held against all systems that chose any calling at a like moment (same part of the game, same place in Strength, first, second or further back in Prestige), as for planets.
- This table shows only what the players chose. The computer players of Tough and Fierce choose among the three that bring Energy, Food and Science, whichever they earn least of; so it cannot say whether one calling is better than another. The fair test can.

**The fair test of the callings.** 200 maps, each played six times, counted from run to run since rules number 54: the same game up to year 20, where the first player is dealt another calling each time and plays on as it otherwise would. These games are in no other table.

| Calling dealt to the first player | It won | Against the average of the six | Games |
|---|---|---|---|
| Court, dealt | 20.5% ±5.6 | +4.9 ±4.5  | 200 |
| Granary, dealt | 16.5% ±5.2 | +0.9 ±3.8  | 200 |
| War Council, dealt | 16.5% ±5.2 | +0.9 ±4.0  | 200 |
| Exchange, dealt | 14.0% ±4.8 | -1.6 ±3.8  | 200 |
| Academy, dealt | 13.0% ±4.7 | -2.6 ±4.2  | 200 |
| Citadel, dealt | 13.0% ±4.7 | -2.6 ±3.5  | 200 |

| The Granary against | Points of winning | More than chance |
|---|---|---|
| Exchange, on the same maps | +2.5 ±6.3 | no |
| Academy, on the same maps | +3.5 ±6.1 | no |
| Court, on the same maps | -4.0 ±6.5 | no |
| War Council, on the same maps | 0.0 ±5.7 | no |
| Citadel, on the same maps | +3.5 ±5.4 | no |

It says what a calling is worth to this computer player, which builds around it by its own rules; the margins (±) are where chance alone falls in 95 of 100 cases.

### How often each building wins

From 4000 games, counted from run to run since rules number 54. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even.

| Building | Systems that had one | A system with one won | Allowing for who built it | The first in year | Built in all, for each system that had one | All of them, on average in year | On Energy worlds | On Food worlds | On Science worlds | On Prestige worlds | |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Foundry | 9733 of 20000 | 26% | +4 ±1 | 36 | 1.6 | 40 | 35% | 44% | 18% | 60% |  |
| Great Foundry | 9268 of 20000 | 26% | +4 ±1 | 50 | 1.5 | 53 | 36% | 44% | 18% | 59% |  |
| Gardens | 12929 of 20000 | 20% | -1 ±1 | 16 | 3.5 | 22 | 39% | 38% | 16% | 14% |  |
| Great Gardens | 11381 of 20000 | 20% | -1 ±1 | 46 | 3.2 | 53 | 41% | 36% | 16% | 19% |  |
| Observatory | 8360 of 20000 | 19% | -2 ±1 | 23 | 3.3 | 28 | 25% | 17% | 53% | 13% |  |
| Great Observatory | 7816 of 20000 | 18% | -1 ±1 | 46 | 3.0 | 54 | 28% | 18% | 48% | 18% |  |
| Arsenal | 19241 of 20000 | 20% | +1 ±1 | 55 | 1.6 | 59 | 32% | 36% | 37% | 23% |  |
| Great Arsenal | 18561 of 20000 | 20% | +1 ±1 | 62 | 1.5 | 66 | 34% | 36% | 38% | 24% |  |
| Bastion | 10073 of 20000 | 15% | -4 ±1 | 55 | 1.6 | 57 | 32% | 38% | 26% | 20% |  |
| Great Bastion | 8402 of 20000 | 15% | -3 ±1 | 66 | 1.5 | 69 | 36% | 37% | 26% | 23% |  |
| Relay | 10230 of 20000 | 24% | +1 ±1 | 67 | 1.2 | 68 | 31% | 35% | 26% | 29% |  |
| Great Relay | 9332 of 20000 | 24% | 0 ±1 | 73 | 1.2 | 73 | 33% | 35% | 27% | 31% |  |

How the numbers were reached:
- **Allowing for who built it:** reached the same way as for technologies. Each system counts once for each building, at the moment of its first one, and is held against all systems that built any building at a like moment (same part of the game, same place in Strength, first, second or further back in Prestige); a Great one only against others that made one Great. It cannot allow for the choice itself.
- **On worlds of a resource:** of all built, the share that stands on a world earning it; a world that earns two counts for both, so a row can come to more than 100%. A building that moved with its planet's replacement is not counted again.

### How often each set bonus wins

From 4000 games, rules number 54. The games are played by the computer players, the four rivals with the bonus of Fierce. A fifth is even. Each cell: how often such a system won, then how much more often than systems holding as many planets, then how many systems that was.

| In year 30 | Without it | The bonus of two | Of four | Of six |
|---|---|---|---|---|
| Fire | 20% (+1 ±1, 12074) | 20% (-1 ±1, 7007) | 20% (-3 ±3, 889) | 30% (+3 ±16, 30) |
| Ice | 19% (0 ±1, 12559) | 21% (0 ±1, 6701) | 22% (-2 ±3, 721) | 26% (-2 ±20, 19, too few) |
| Water | 17% (-2 ±1, 11097) | 22% (+2 ±1, 7726) | 28% (+5 ±2, 1136) | 49% (+22 ±14, 41) |
| Light | 17% (-2 ±1, 12592) | 24% (+3 ±1, 6579) | 32% (+8 ±3, 814) | 53% (+25 ±23, 15, too few) |
| Shadow | 18% (-1 ±1, 12328) | 22% (+1 ±1, 6763) | 26% (+2 ±3, 891) | 22% (-6 ±21, 18, too few) |
| Energy | 18% (0 ±1, 10739) | 22% (0 ±1, 7554) | 23% (-2 ±2, 1638) | 28% (0 ±11, 69) |
| Food | 19% (0 ±1, 9664) | 21% (0 ±1, 8937) | 22% (0 ±2, 1389) | 40% (+12 ±28, 10, too few) |
| Science | 20% (+1 ±1, 11053) | 20% (0 ±1, 7992) | 19% (-3 ±3, 939) | 25% (-1 ±21, 16, too few) |
| Prestige | 17% (-2 ±1, 16518) | 34% (+11 ±1, 3409) | 44% (+18 ±10, 73) | - (0) |

| In year 60 | Without it | The bonus of two | Of four | Of six |
|---|---|---|---|---|
| Fire | 21% (+2 ±1, 8522) | 20% (-1 ±1, 9152) | 18% (-3 ±2, 2085) | 19% (-3 ±5, 241) |
| Ice | 20% (0 ±1, 9225) | 21% (0 ±1, 8533) | 19% (-2 ±2, 2064) | 19% (-4 ±6, 178) |
| Water | 15% (-4 ±1, 7160) | 21% (+1 ±1, 9598) | 26% (+5 ±1, 2814) | 34% (+12 ±4, 428) |
| Light | 15% (-4 ±1, 7776) | 21% (0 ±1, 8807) | 30% (+8 ±1, 3149) | 34% (+11 ±5, 268) |
| Shadow | 17% (-2 ±1, 8307) | 21% (+1 ±1, 8604) | 26% (+5 ±1, 2975) | 25% (+3 ±8, 114) |
| Energy | 20% (+1 ±1, 9022) | 20% (-1 ±1, 8758) | 19% (-3 ±2, 2126) | 20% (-2 ±8, 94) |
| Food | 20% (+1 ±1, 7548) | 20% (0 ±1, 8534) | 20% (-1 ±1, 3552) | 21% (-2 ±4, 366) |
| Science | 21% (+1 ±1, 9396) | 20% (0 ±1, 8865) | 15% (-5 ±2, 1671) | 24% (+1 ±10, 68) |
| Prestige | 10% (-9 ±1, 10955) | 30% (+8 ±1, 7838) | 46% (+24 ±2, 1178) | 72% (+50 ±15, 29, too few) |

How the numbers were reached:
- **Which bonus:** the highest one a system had at the start of that year, as the game counts it, with every planet awake. A system with the bonus of six is not counted again under four or two, so a column shows what stopping there goes with.
- **More often than systems holding as many planets:** a system that is ahead holds more planets and so reaches more bonuses, which flatters the plain number. This one holds each system against all systems with the same number of planets in that year: +5 means 5 games in a hundred more than those. It cannot allow for everything: who reaches six of a kind has often chosen its worlds well in other ways too.
- **Elements carry resources:** the worlds of an element do not earn all resources equally often, so an element's numbers are partly those of its resources. Most often: Fire with Energy (14 worlds) and least with Science (5), Ice with Science (11 worlds) and least with Food (7), Water with Food (16 worlds) and least with Energy (9), Light with Prestige (12 worlds) and least with Energy (6), Shadow with Science (11 worlds) and least with Prestige (7).
- **How sure:** the margin (±) is what chance alone does in 95 of 100 cases. With 54 cells in a table, about 3 fall outside their margin by luck.
