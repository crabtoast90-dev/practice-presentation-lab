# Every planet of the Open Galaxy and its traits

Written from the game's own data by `node tools/galaxy4/content.mjs`; run it again after a change. The rules behind the words (Strike, Burn, home rings, people, sets) are in `DESIGN-galaxy4.md`.

**111 worlds:** 74 common, 21 rare, 16 legendary. 71 of them lie on the map of a game, and five more are where the systems start. Home climates: 34 hot, 43 mild, 34 cold.

- Every world has one trait that **earns** and one that **fights**. A legendary world also has a **unique** trait that changes a rule and that no other world has.
- Common worlds have two ordinary traits. A rare world has one trait of rare strength, a legendary world has a rare trait and its unique one.
- Prices before anything makes them dearer: 34, 70 and 130 Energy. Health: 150, 185 and 235.
- All numbers are those of a fresh planet with one person, away from home, with nothing beside it. "Beside" means on the ring next to it.

## What some planets do in a fight

These stand beside the Strike, as Burn and Echo do:

- **Barrage:** Each strike hits all enemy planets at once, not only the outermost. One planet alone takes all of it, each of four takes half, each of six 41%. What the strike leaves behind, such as Burn, is left on every one of them.
- **Haste:** It turns, and so strikes, this much faster than other planets on the same ring.
- **Frenzy:** It turns, and so strikes, this much faster with every second of a fight. At 5%, after 20 seconds it strikes twice as often.
- **Growth:** Each strike it makes in a fight makes all its next ones this much harder. A strike set off by an Echo counts too. It starts again in the next fight.
- **Revenge:** It strikes this much harder for each of your planets that has gone dark.
- **Rally:** All your planets turn, and so strike, this much faster for each of them that has gone dark. Only while this planet is still lit.
- **Rage:** The more it is hurt, the harder it strikes: up to this much, just before it goes dark.

## Which pairs exist

How many worlds carry each resource together with each element (a world with two of either counts in both; the Heart, which has everything, is left out).

| | Fire | Ice | Water | Light | Shadow | Worlds |
|---|---|---|---|---|---|---|
| Energy | 10 | 5 | 6 | 6 | 6 | 29 |
| Food | 9 | 4 | 9 | 6 | 5 | 29 |
| Science | 4 | 10 | 7 | 7 | 10 | 31 |
| Prestige | 7 | 7 | 6 | 9 | 5 | 31 |

## Legendary worlds (16)

| World | Home | Earns | Fights | Unique |
|---|---|---|---|---|
| **Argent**<br>Mirror world | Mild | **Mirror Fields**<br>*A plain full of mirrors, all facing the sun.*<br>+7 Energy a year. | **The Burning Point** (rare trait)<br>*A thousand mirrors, one spot.*<br>11 Strike, Charge. +30% for planets beside it. | **Chain of Light**<br>*It never strikes only once.*<br>When a charged planet strikes, its Charge passes on to the next planet inward. |
| **Aurelune**<br>Lantern ocean world | Mild | **Lantern Sea** (rare trait)<br>*The ocean stores daylight and works all night.*<br>+6.5 Prestige +6 Food a year. | **Breathing Tide**<br>*The sea opens to its floor, and shines.*<br>11 Strike, Charge | **The Drowned Gate**<br>*Every place is now next door.*<br>All your planets count as being beside each other, so whatever helps a neighbour helps all of them. |
| **Calypso**<br>Flowering sea world | Mild | **Petal Tides** (rare trait)<br>*The whole sea flowers twice a year.*<br>+6 Food +5 Prestige a year. | **The Undertow**<br>*It gives back more than it takes.*<br>14 Strike, 33 Mending | **The Great Flowering**<br>*Every new life is a feast here.*<br>Every person born anywhere in your system brings 8 Prestige and 8 Science. |
| **Corvane**<br>Eclipse world | Mild | **Needle Forest**<br>*Every needle points at something nobody has found.*<br>+7 Science a year. | **The Racing Dark** (rare trait)<br>*A wall of night crosses the world in an hour, and gold runs ahead of it.*<br>14 Strike, Charge, Echo. Fights as Light and Shadow at once. | **The Black Sun**<br>*Its moon hides the star, and lets the best of it past.*<br>Every planet that an Echo of yours sets off strikes charged. |
| **Cynosure**<br>The Heart | Mild | **The Undying River** (rare trait)<br>*Ice, and a river that never froze.*<br>+3.5 Energy +4 Food +4 Science +6.5 Prestige a year. | **Rivers of Fire** (rare trait)<br>*On the far side of the same mountains.*<br>14 Strike, 7.8 Burn, 18 Armour, 24 Mending, Charge, Echo. Fights as all five elements at once. | **The Storm at the Middle**<br>*Seas thrown high enough to snow back down.*<br>Your system travels 50% faster.<br><br>**The First Gate**<br>*Everything started here, and still remembers it.*<br>All your planets are at home on every ring, and each pair or four of a kind counts for more. |
| **Gemina**<br>Twin world | Mild | **Shared Skies** (rare trait)<br>*Two worlds, one harvest.*<br>+5 Energy +5 Science a year. | **Fire and Tide**<br>*One burns, one drowns.*<br>14 Strike, 8 Burn, 25 Mending. Fights as Fire and Water at once. | **The Twin**<br>*Everything here comes in pairs.*<br>Every element and every resource you have counts as one more planet of its kind towards its bonuses. |
| **Hestia**<br>Ember garden world | Hot | **Ember Fields**<br>*The ground is warm all winter.*<br>+7 Food a year. | **Umbrella of Fire** (rare trait)<br>*It comes down everywhere at once.*<br>14 Strike, Barrage, 9.9 Burn | **The Great Hearth**<br>*Every fire down there is a home, and every home fights.*<br>Every person adds twice as much to your strikes. |
| **Isolde**<br>Frozen lantern world | Cold | **Lantern Shallows**<br>*Half of it never freezes, and never goes dark.*<br>+7 Science a year. | **The Lit Gale** (rare trait)<br>*A wall of weather, lit from behind.*<br>12 Strike, 19 Armour, Charge. Fights as Ice and Light at once. | **The Pilgrim Lights**<br>*People cross the stars to stand under it.*<br>Each planet on a ring of its own climate also earns 2.5 Prestige a year. |
| **Kharon**<br>World between two stars | Hot | **Falling Fuel**<br>*It has more moons than it can hold, and they are made of fuel.*<br>+6.5 Energy a year. | **Ash Column** (rare trait)<br>*The smoke never clears. Neither does the fire.*<br>15 Strike, 10% Growth, 8.2 Burn, Echo. Fights as Fire and Shadow at once. | **Leash of the Star**<br>*Its fire does not go out.*<br>Your Burn never fades. |
| **Mirador**<br>Mirror ice world | Cold | **The Sun Mirror**<br>*One mirror, as wide as a country.*<br>+6.5 Prestige a year. | **Ice Lances** (rare trait)<br>*Clear, straight, and a kilometre long.*<br>12 Strike, 22 Armour | **What You Give**<br>*It gives back.*<br>30% of the damage your outermost planet takes goes back to whoever dealt it. |
| **Morrow**<br>Broken moon world | Cold | **Glass Craters**<br>*Each strike leaves a lake of light to study.*<br>+7 Science a year. | **Falling Sky** (rare trait)<br>*It drops pieces of its moon on them.*<br>17 Strike, Barrage, Echo | **The Broken Moon**<br>*Its heart is open, and it feeds all you have.*<br>Your Echoes reach one planet further inward, and strike at full strength. |
| **Nereid**<br>Drowned ruin world | Mild | **Drowned Streets**<br>*Someone built a city here, and then a sea.*<br>+6.5 Prestige a year. | **The Drowning Storm** (rare trait)<br>*It throws the sea into the sky.*<br>15 Strike, 26 Mending, Echo. Fights as Water and Shadow at once. | **The Answering Gate**<br>*What happens to one happens to all.*<br>Every planet and the capital earn 1% more for each person in your whole system. |
| **Ondine**<br>Steam and fire world | Hot | **Pillars of the Sea**<br>*Whole oceans, lifted within reach.*<br>+7 Food a year. | **Shore of Fire** (rare trait)<br>*Lava walks into the sea and the sea stands up.*<br>16 Strike, 11 Burn, 26 Mending. Fights as Fire and Water at once. | **The Opened Sea**<br>*Under the water, everything is still being made.*<br>The damage your Burn does mends your planets. |
| **Orpheon**<br>Spire world | Cold | **Echo Halls**<br>*Every sound ever made here can still be heard.*<br>+7 Science a year. | **The Long Shadow** (rare trait)<br>*At sunset it covers half the planet.*<br>13 Strike, 10% Growth, 17 Armour, Echo. Fights as Ice and Shadow at once. | **The Spire**<br>*All of it points one way.*<br>Your outermost planet adds 30% of the Strike of all your other planets to its own. |
| **Phaedra**<br>Reborn world | Hot | **Ash Orchards**<br>*Nothing grows like what grows after a fire.*<br>+7 Food a year. | **The First Spark** (rare trait)<br>*A dead mountain, lit again from the inside.*<br>13 Strike, 9.1 Burn, Charge. Fights as Fire and Light at once. | **Wings of Fire**<br>*It has died before. Then it opened its wings.*<br>In every fight, the first planet you lose comes back at once with 60% of its Health. |
| **Valdris**<br>Iron world | Hot | **Iron Rain**<br>*It rains weapons, more or less.*<br>+6.5 Energy a year. | **The Red March** (rare trait)<br>*It only knows one direction.*<br>17 Strike, 80% Rage, 9.4 Burn | **Field of Trophies**<br>*It remembers every victory, and stands on them.*<br>All your planets strike 6% harder for every fight you have won, before or after you found it. |

## Rare worlds (21)

| World | Home | Earns | Fights |
|---|---|---|---|
| **Anvil**<br>Hammered world | Hot | **Iron Rivers**<br>*It pours what others have to dig.*<br>+4.5 Energy a year. | **The Hammering** (rare trait)<br>*Each blow lands harder than the last.*<br>13 Strike, 15% Growth, 7.1 Burn |
| **Aurelle**<br>Diamond dust world | Cold | **Halo Fields**<br>*Three suns in the sky, and only one is real.*<br>+5.5 Prestige a year. | **Diamond Dust** (rare trait)<br>*The air itself is full of small suns.*<br>8.7 Strike, 11 Armour, Charge. Fights as Ice and Light at once. |
| **Bellona**<br>Smoke crown world | Hot | **Red Forges**<br>*Every engine in the sector was poured here.*<br>+4.5 Energy a year. | **The Smoke Crown** (rare trait)<br>*It wears its own war on its head.*<br>12 Strike, 50% Revenge, 6.4 Burn, Echo. Fights as Fire and Shadow at once. |
| **Cairn**<br>Fire under ice world | Cold | **Black River**<br>*It runs under the ice all winter, full of fish.*<br>+5 Food a year. | **The Frozen Fires** (rare trait)<br>*The ice has never reached the peaks.*<br>10 Strike, 5.7 Burn, 13 Armour. Fights as Fire and Ice at once. |
| **Cascada**<br>Boiling falls world | Hot | **Steam Gardens**<br>*Warm rain, every hour, on the hour.*<br>+5 Food a year. | **The Boiling Falls** (rare trait)<br>*A river falls into fire, and fire climbs the river.*<br>11 Strike, 6.3 Burn, 19 Mending. Fights as Fire and Water at once. |
| **Helion**<br>Flare world | Hot | **Red Horizon** (rare trait)<br>*It burns, it pays, and nobody forgets it.*<br>+4.5 Energy +4.5 Prestige a year. | **Touch of the Star**<br>*The flare reaches out and touches the ground.*<br>9.6 Strike, 5.3 Burn. +50% beside a Fire planet. |
| **Lucerne**<br>Crystal aurora world | Cold | **Crystal Towers**<br>*They drink the skyfire down to their roots.*<br>+5.5 Prestige a year. | **The Great Lens** (rare trait)<br>*It lights whoever stands beside it.*<br>9 Strike, Charge. +40% for planets beside it. |
| **Magnolia**<br>Great tree world | Mild | **The Great Tree** (rare trait)<br>*One tree, and it feeds a continent.*<br>+5 Food +4.5 Prestige a year. The planets beside it earn 10% more. | **Deep Sap**<br>*Cut it, and it closes.*<br>9 Strike, 21 Mending |
| **Mirage**<br>False sea world | Hot | **The False Sea**<br>*Ships have landed on it. None have floated.*<br>+5.5 Prestige a year. | **A Thousand Suns** (rare trait)<br>*You only ever see the one that is not there.*<br>9 Strike, 35% Haste, Charge |
| **Morwen**<br>Black tide world | Mild | **Lights Below**<br>*Something down there keeps count.*<br>+5 Science a year. | **The Black Tide** (rare trait)<br>*It comes in without a sound.*<br>11 Strike, 25 Mending, Echo. Fights as Water and Shadow at once. |
| **Nocturne**<br>Buried city world | Cold | **Lantern Fields** (rare trait)<br>*They farm by its light, and dig between harvests.*<br>+5 Food +5 Science a year. | **The Buried City**<br>*It goes down further than anyone has.*<br>9.5 Strike, Echo +40% Health |
| **Pellucid**<br>Living light world | Mild | **Lamplit Sea**<br>*Everything that grows here is new to someone.*<br>+5 Science a year. | **The Upward Rain** (rare trait)<br>*It rains upward here, and it glows.*<br>9.6 Strike, 16 Mending, Charge. Fights as Water and Light at once. |
| **Pyrrha**<br>Rift world | Hot | **Molten Core**<br>*Lava runs straight up from the middle of it.*<br>+4.5 Energy a year. | **Dirty Thunder** (rare trait)<br>*Its ash storms strike everything in reach.*<br>13 Strike, Barrage, 9.9 Burn |
| **Silvane**<br>Frozen lightning world | Cold | **Frozen Lightning** (rare trait)<br>*It struck, and stayed, and it can still be tapped.*<br>+4.5 Energy +5 Science a year. | **Ice Needles**<br>*They ring before they break.*<br>7.5 Strike, 13 Armour |
| **Skadi**<br>Storm-bound ice world | Cold | **Skyfire Poles** (rare trait)<br>*Half the visitors come to stare, half to measure.*<br>+4.5 Prestige +5 Science a year. | **Endless Gale**<br>*A storm wall as high as the sky.*<br>7.5 Strike, 13 Armour |
| **Skerry**<br>Ice cliff world | Cold | **Parted Sea**<br>*The other half falls off the edge of itself.*<br>+4.5 Energy a year. | **The Mile-High Ice** (rare trait)<br>*Walls of ice a mile high, and a sea behind them.*<br>10 Strike, 13 Armour, 17 Mending. Fights as Ice and Water at once. |
| **Solenne**<br>Sunlit sea world | Hot | **Lamplit Sea**<br>*By night the water gives the daylight back.*<br>+5.5 Prestige a year. | **The Burning Edge** (rare trait)<br>*The star fills half the sky.*<br>10 Strike, 5.5 Burn, Charge. Fights as Fire and Light at once. |
| **Tenebra**<br>Night and storm world | Cold | **The Cracked Moon**<br>*It has already survived the worst, and it kept a record.*<br>+5 Science a year. | **The Black Gale** (rare trait)<br>*You hear it long before you see it.*<br>10 Strike, 30% Rally, Echo, 13 Armour. Fights as Shadow and Ice at once. |
| **Thalor**<br>Waterspout world | Mild | **The Lifted Oceans** (rare trait)<br>*Whole oceans, lifted to where they are needed.*<br>+5 Food +3.5 Energy a year. The planets beside it earn 15% more. | **The Launching Storm**<br>*It throws the sea at them, faster every time.*<br>9 Strike, 6% Frenzy, 15 Mending |
| **Umbriel**<br>Whirling dark world | Cold | **Dark Harvest**<br>*Fuel, scooped from the edge of the whirl.*<br>+4.5 Energy a year. | **The Whirling Dark** (rare trait)<br>*Once it starts to turn, nothing slows it.*<br>13 Strike, 9% Frenzy, Echo |
| **Zephyrine**<br>Floating island world | Mild | **The Floating Isles** (rare trait)<br>*They sail, they pay, and everybody wants to live on one.*<br>+4.5 Energy +4.5 Prestige a year. | **Quick Skies**<br>*Nothing up here holds still.*<br>6.8 Strike, 20% Haste, Charge |

## Common worlds (74)

| World | Home | Earns | Fights |
|---|---|---|---|
| **Amberley**<br>Dune and field world | Hot | **Long Summer**<br>*The dunes store the sun, the fields spend it.*<br>+5 Food a year. | **Burning Dunes**<br>*Best not to be downwind.*<br>8.6 Strike, 4.7 Burn. +50% beside a Light planet. |
| **Ashlar**<br>Cratered fire world | Hot | **Old Scars**<br>*You can read its whole past in the rock.*<br>+4 Science a year. 50% more beside a Shadow planet. | **Glass Crater**<br>*The fire came from above, and stayed.*<br>8.6 Strike, 6.6 Burn |
| **Aubade**<br>First thaw world | Cold | **The Thaw Line**<br>*Spring crosses the whole planet, and you can walk beside it.*<br>+5 Science a year. | **First Sun**<br>*After a winter that long, it means it.*<br>6 Strike, Charge. +50% beside an Ice planet. |
| **Auric**<br>Gold river world | Mild | **Gold Rivers**<br>*It is only the mud. The harvest is real.*<br>+4 Food a year. The planets beside it earn 15% more. | **Glare**<br>*You see nothing else for a minute.*<br>6 Strike, Charge. +50% while outermost. |
| **Bastion**<br>Gas giant | Cold | **Fuel Seas**<br>*Scoop it straight from the clouds.*<br>+3.5 Energy a year. 20% more for each other Energy planet you have. | **Heavy Shadow**<br>*You would need a lot of guns.*<br>8.5 Strike, Echo +40% Health |
| **Bracken**<br>Overgrown world | Mild | **Deep Roots**<br>*Every year the harvest is bigger.*<br>+3.5 Food a year. 3% more for each year with you, up to 100%. | **Wild Growth**<br>*Cut it down and it is back by morning.*<br>8 Strike, 19 Mending |
| **Brasier**<br>Hot stone world | Hot | **Singing Stones**<br>*They ring as they cool, and crowds sit up all night to listen.*<br>+5 Prestige a year. 50% more beside a Fire planet. | **Red Hail**<br>*It arrives before the sound does.*<br>8.6 Strike, 4.7 Burn. +50% while outermost. |
| **Brimhold**<br>Sulphur world | Hot | **Restless Ground**<br>*It throws up ore by the hour.*<br>+4.5 Energy a year. | **Acid Lakes**<br>*Pressure builds, then finds a way out.*<br>8.6 Strike, 6.6 Burn |
| **Calder**<br>Crater farm world | Hot | **Crater Farms**<br>*Every crater is a garden with its own stove.*<br>+4 Food a year. 50% more from 5 people. | **Short Fuse**<br>*It was quiet for a whole week once.*<br>8.6 Strike, 50% Revenge, 4.7 Burn |
| **Candela**<br>Fire lily world | Mild | **Fire Lilies**<br>*They open one after another, exactly on time.*<br>+5 Science a year. | **Lantern Drift**<br>*They carry the light where it is needed.*<br>6 Strike, Charge. +20% for planets beside it. |
| **Cenote**<br>Blue well world | Mild | **Blue Wells**<br>*Nobody has found the bottom of a single one.*<br>+4 Science a year. 50% more beside a Water planet. | **Deep Spring**<br>*Whatever it loses, it finds again.*<br>8 Strike, 19 Mending |
| **Cindral**<br>Ash storm world | Hot | **Lightning Lake**<br>*Ships cross the dark to watch it.*<br>+5 Prestige a year. 50% more from 5 people. | **Ash Veil**<br>*One storm never waits for the last one to end.*<br>7.5 Strike, 25% Haste, 4.1 Burn |
| **Citrine**<br>Gold glass world | Hot | **Glass Waves**<br>*Lightning made them, and people pay to walk through.*<br>+5 Prestige a year. 50% more beside a Light planet. | **Burning Crest**<br>*Stand in the wrong place at noon and see.*<br>6 Strike, Charge. +50% beside a Fire planet. |
| **Corrin**<br>Drowned forest world | Mild | **Arch Roots**<br>*The tide turns wheels between them all day.*<br>+3.5 Energy a year. 20% more for each other Energy planet you have. | **Drowned Wood**<br>*What falls in here grows back.*<br>8 Strike, 19 Mending |
| **Crevane**<br>Deep crevasse world | Cold | **The Crevasse**<br>*Every century has its own shade of blue.*<br>+5 Science a year. | **Falling Walls**<br>*Both sides come down together.*<br>6.6 Strike, 9% Growth, 8.3 Armour |
| **Cypress**<br>Shadow marsh world | Mild | **Still Marsh**<br>*It feeds you well, if you do not stay late.*<br>+4 Food a year. 60% more beside a Shadow planet. | **Black Water**<br>*Things that sink here come back up.*<br>8.5 Strike, Echo. +50% beside a Water planet. |
| **Dawnmere**<br>Light column world | Cold | **Morning Columns**<br>*You can read by them all winter.*<br>+3.5 Energy a year. 20% more for each other Energy planet you have. | **Long Dawn**<br>*It is brighter every time you look.*<br>6 Strike, Charge +30% Health |
| **Dewlight**<br>Mist garden world | Hot | **Soft Morning**<br>*It lasts most of the day, and it feeds the grid.*<br>+4.5 Energy a year. | **Mist Gardens**<br>*Every drop is a lens.*<br>6 Strike, Charge. +50% beside a Water planet. |
| **Dusken**<br>Moss night world | Mild | **Night Moss**<br>*It grows best when nobody looks.*<br>+3.5 Food a year. 20% more for each other Food planet you have. | **Deep Dark**<br>*It closes over whatever is fired in.*<br>8.5 Strike, Echo +40% Health |
| **Elysia**<br>Lamplit meadow world | Mild | **Lamplit Meadows**<br>*You can bring in the harvest at midnight.*<br>+4 Food a year. 60% more beside a Light planet. | **Drifting Lights**<br>*They settle on whoever stands closest.*<br>6 Strike, Charge. +20% for planets beside it. |
| **Embry**<br>Night fire world | Hot | **Burning Night**<br>*The cracks draw a new picture every evening.*<br>+5 Prestige a year. 50% more beside a Shadow planet. | **Embers**<br>*You think it is out.*<br>8.6 Strike, 6.6 Burn |
| **Ferrow**<br>Lava lake world | Hot | **Lava Lake**<br>*It is the best view into a planet anywhere.*<br>+5 Science a year. | **Rolling Boil**<br>*The pressure has to go somewhere.*<br>8.6 Strike, 4.7 Burn. +50% while outermost. |
| **Frostmere**<br>Glacier world | Cold | **Striped Glacier**<br>*Its meltwater feeds half a dozen farms on the way down.*<br>+5 Food a year. | **Slow Weight**<br>*It moves a metre a day, and nothing stops it.*<br>6.6 Strike, 8.3 Armour +30% Health |
| **Fumara**<br>Spark geyser world | Hot | **Cinder Works**<br>*The sparks turn the wheels.*<br>+4.5 Energy a year. | **Spark Geysers**<br>*It throws a new hill every afternoon.*<br>8.6 Strike, 9% Growth, 4.7 Burn |
| **Glasswing**<br>Glass leaf world | Mild | **Glass Leaves**<br>*Each leaf bends the light its own way.*<br>+4 Science a year. 50% more from 5 people. | **Shimmer**<br>*You cannot tell which one is real.*<br>6 Strike, 5% Frenzy, Charge |
| **Gloam**<br>Endless dusk world | Mild | **Endless Dusk**<br>*The stars never set, so nobody stops counting.*<br>+5 Science a year. | **Afterimage**<br>*It is gone, and it still hits.*<br>8.5 Strike, Echo. +50% while outermost. |
| **Halcyon**<br>Hail garden world | Mild | **Hail Gardens**<br>*The plants here close like shutters, then open again.*<br>+5 Food a year. | **White Hail**<br>*As big as houses, and never late.*<br>6.6 Strike, 8.3 Armour. +50% beside an Ice planet. |
| **Halden**<br>Temperate world | Mild | **Deep Topsoil**<br>*Things grow here that grow nowhere else.*<br>+4 Food a year. The planets beside it earn 15% more. | **Mild Seasons**<br>*Wounds close overnight.*<br>8 Strike, 19 Mending |
| **Heliodor**<br>Sun crystal world | Hot | **Sun Pillars**<br>*They charge all day and hum all night.*<br>+4.5 Energy a year. | **Noon**<br>*There is no shade anywhere, and it is only getting brighter.*<br>6 Strike, 9% Growth, Charge |
| **Hibernia**<br>Frost light world | Cold | **Pillars of Light**<br>*Still air, cold enough to stand the light on end.*<br>+5 Prestige a year. 50% more as your outermost planet. | **Long Night**<br>*The ice has nothing to do but grow.*<br>6.6 Strike, 12 Armour |
| **Hoar**<br>Frost forest world | Cold | **Frost Forest**<br>*The trees froze standing, with every ring readable.*<br>+4 Science a year. 50% more beside a Food planet. | **Needle Frost**<br>*It grows inward.*<br>6.6 Strike, 9% Growth, 8.3 Armour |
| **Hollin**<br>Half-dead world | Mild | **The Green Line**<br>*It moves a mile every year, and nobody knows why.*<br>+4 Science a year. 50% more beside a Food planet. | **Rainwall**<br>*It rains hardest where it hurts.*<br>9 Strike, 15 Mending |
| **Hollowell**<br>Glowing cave world | Mild | **Under Sky**<br>*The gardens down here have never seen a sun.*<br>+5 Food a year. | **Hollow Ground**<br>*Every sound comes back, louder.*<br>8.5 Strike, 50% Revenge, Echo |
| **Hush**<br>Silent snow world | Cold | **Silent Snow**<br>*The best place in the galaxy to listen to it.*<br>+5 Science a year. | **White Dark**<br>*No sound, no edge, no way out.*<br>8.5 Strike, Echo. +50% while outermost. |
| **Iris**<br>Locked world | Cold | **Twilight Belt**<br>*One narrow ring of perfect weather.*<br>+5 Food a year. | **Two Faces**<br>*The frozen half is quarried for ice walls.*<br>6.6 Strike, 12 Armour |
| **Isfell**<br>Ice arch world | Cold | **Blue Arches**<br>*Ships fly through them for luck.*<br>+5.5 Prestige a year. | **Falling Arch**<br>*Sometimes it is not luck.*<br>6.6 Strike, 8.3 Armour. +50% while outermost. |
| **Kelda**<br>Iceberg sea world | Cold | **Burning Ice**<br>*Gas leaks from the sea bed and never goes out.*<br>+4.5 Energy a year. | **Ice Fleet**<br>*Mountains that drift wherever you need them.*<br>6.6 Strike, 8.3 Armour. +50% beside a Water planet. |
| **Kiln**<br>Furnace world | Hot | **Black Glass**<br>*Every lens in the Reach starts here.*<br>+5 Science a year. | **Volcano Chain**<br>*One wakes the next.*<br>8.6 Strike, 4.7 Burn. +50% beside a Fire planet. |
| **Kindle**<br>Burning grass world | Mild | **Burning Grass**<br>*It burns every year, and comes back thicker.*<br>+3.5 Food a year. 3% more for each year with you, up to 100%. | **Running Fire**<br>*It jumps from hill to hill.*<br>8.6 Strike, 4.7 Burn. +50% beside a Fire planet. |
| **Lodestar**<br>Magnet world | Cold | **Great Magnet**<br>*Every compass in the galaxy argues with it.*<br>+5 Science a year. | **Iron Ground**<br>*It throws back what it catches.*<br>8.5 Strike, 80% Rage, Echo |
| **Lorelei**<br>Waterfall world | Mild | **Glowing Falls**<br>*You can hear them singing from orbit.*<br>+5.5 Prestige a year. | **Undercut**<br>*The whole cliff comes down on whoever is outside.*<br>8 Strike, 14 Mending. +50% while outermost. |
| **Lumen**<br>Glowing sea world | Mild | **Lamplit Sea**<br>*By night the water gives the daylight back.*<br>+5 Prestige a year. 50% more beside a Light planet. | **Deep Swell**<br>*It mends whatever is dipped in it.*<br>9 Strike, 15 Mending |
| **Maren**<br>Ringed ice giant | Cold | **Ring Harvest**<br>*Ring ice, enough to fuel a fleet.*<br>+4.5 Energy a year. 40% more as your outermost planet. | **Calm Depths**<br>*Nothing reaches the bottom.*<br>7.5 Strike, 9.3 Armour |
| **Marigold**<br>Sunflower world | Mild | **Turning Fields**<br>*The whole planet follows its sun.*<br>+4 Food a year. 60% more beside a Light planet. | **Every Face**<br>*Ten million of them, all looking at you.*<br>6 Strike, Charge. +50% beside a Light planet. |
| **Marisol**<br>Island chain world | Mild | **The Spiral**<br>*Someone laid these islands out, or something did.*<br>+4 Science a year. 50% more beside a Water planet. | **Lagoon**<br>*Calm water, until it starts to turn.*<br>8 Strike, 5% Frenzy, 14 Mending |
| **Maw**<br>Red giant planet | Mild | **The Great Storm**<br>*It has been going for a thousand years. People come to look.*<br>+5 Prestige a year. 50% more as your outermost planet. | **Bottomless**<br>*There is a great deal of it to hit.*<br>8.5 Strike, Echo +40% Health |
| **Merrow**<br>Kelp sea world | Mild | **Kelp Towers**<br>*The forest reaches from the sea floor to the sun.*<br>+5 Food a year. | **Tangle**<br>*It holds on to what it is given.*<br>8 Strike, 14 Mending +30% Health |
| **Mirk**<br>Veiled world | Cold | **Rain of Fuel**<br>*Refineries here need no workers.*<br>+4.5 Energy a year. | **Closed Sky**<br>*It shows them nothing, until it is outside.*<br>8.5 Strike, Echo. +50% while outermost. |
| **Nacre**<br>Pearl world | Hot | **Pearl Sky**<br>*No one who lands here goes home.*<br>+5 Prestige a year. 50% more from 5 people. | **Soft Light**<br>*It carries further than it should.*<br>6 Strike, Charge. +20% for planets beside it. |
| **Obsid**<br>Obsidian world | Hot | **Night Glass**<br>*The heat below runs the whole grid.*<br>+4.5 Energy a year. | **Black Sails**<br>*You see yourself in it, and then you do not.*<br>8.5 Strike, Echo. +50% beside a Fire planet. |
| **Opaline**<br>Opal shore world | Mild | **Opal Shore**<br>*The fire inside the stone can be tapped.*<br>+4.5 Energy a year. | **Broken Colours**<br>*Each one arrives a moment after the last.*<br>6 Strike, 20% Haste, Charge |
| **Oriel**<br>Dune world | Hot | **Endless Noon**<br>*Mirrors of melted sand, and no night at all.*<br>+4.5 Energy a year. 40% more as your innermost planet. | **Glass Sands**<br>*It never cools down between shots.*<br>7.5 Strike, 25% Haste, 4.1 Burn |
| **Pallas**<br>Snow desert world | Cold | **Tablet Dunes**<br>*The wind turns another page every night.*<br>+3.5 Science a year. 3% more for each year with you, up to 100%. | **Drift**<br>*The snow gets into everything.*<br>6.6 Strike, 20% Haste, 8.3 Armour |
| **Pelagia**<br>Endless ocean world | Mild | **The Whole Sea**<br>*No land at all, and a great deal to write down.*<br>+3.5 Science a year. 3% more for each year with you, up to 100%. | **Long Waves**<br>*They have been building up for a whole planet.*<br>8 Strike, 14 Mending. +50% beside a Water planet. |
| **Quill**<br>Crystal flats | Mild | **Mirror Plains**<br>*They turn the whole sky into one eye.*<br>+4 Science a year. 50% more from 5 people. | **Brine Mirrors**<br>*They hand the light on.*<br>6 Strike, Charge. +20% for planets beside it. |
| **Ravel**<br>Black thread world | Hot | **Black Threads**<br>*Woven by the wind, worn on a hundred worlds.*<br>+5 Prestige a year. 50% more beside a Shadow planet. | **Snare**<br>*The more you pull, the tighter it holds.*<br>8.5 Strike, 9% Growth, Echo |
| **Rill**<br>River lace world | Mild | **River Lace**<br>*From above it looks like somebody drew it.*<br>+5 Prestige a year. The planets beside it earn 10% more. | **Quick Water**<br>*It never stands still long enough to be hit.*<br>8 Strike, 20% Haste, 14 Mending |
| **Rime**<br>Cracked ice world | Cold | **Deep Ice**<br>*A million years of weather, in order.*<br>+5 Science a year. | **Drifting Plates**<br>*Slabs of ice, lifted into orbit.*<br>6.6 Strike, 8.3 Armour. +50% while outermost. |
| **Saffron**<br>Golden giant | Cold | **Gilded Rings**<br>*People cross the stars to see them.*<br>+5.5 Prestige a year. | **Easy Winds**<br>*They carry the light a long way.*<br>6 Strike, 20% Haste, Charge |
| **Scoria**<br>Broken world | Hot | **The Long Fall**<br>*Nobody forgets standing at the edge.*<br>+5 Prestige a year. | **Open Rift**<br>*It is coming apart, and it aims the pieces.*<br>8.6 Strike, 5% Frenzy, 4.7 Burn |
| **Sirocco**<br>Fire dune world | Hot | **Seven Fires**<br>*They walk the same road every evening, and crowds watch.*<br>+5 Prestige a year. 50% more as your innermost planet. | **Fire Wind**<br>*It is already on the way back.*<br>7.5 Strike, 25% Haste, 4.1 Burn |
| **Snowmere**<br>Ice wave world | Cold | **Frozen Waves**<br>*The sea stopped in the middle of a storm.*<br>+5.5 Prestige a year. | **The Next Wave**<br>*It is still coming, very slowly.*<br>6.6 Strike, 8.3 Armour. +50% while outermost. |
| **Solfa**<br>Hot spring world | Mild | **Hot Springs**<br>*The rift warms half the farms.*<br>+4 Food a year. 60% more beside a Fire planet. | **Soft Ground**<br>*It swallows what is fired at it.*<br>8 Strike, 14 Mending +30% Health |
| **Sunder**<br>Tide-split world | Mild | **Parted Sea**<br>*Twice a day the sea floor lies open to mine.*<br>+4.5 Energy a year. | **High Water**<br>*The tide comes in on whoever is outside.*<br>8 Strike, 14 Mending. +50% while outermost. |
| **Tally**<br>Barren world | Hot | **Open Veins**<br>*The oldest carvings anywhere are on these rocks.*<br>+5 Prestige a year. 3% more for each year with you, up to 100%. | **Quiet Ground**<br>*You never see where it came from.*<br>8.5 Strike, 20% Haste, Echo |
| **Tansy**<br>Grassland world | Mild | **Golden Plains**<br>*Grain to the horizon, three times a year.*<br>+5 Food a year. | **Open Country**<br>*Nothing stands in the way of the sun.*<br>6.8 Strike, Charge |
| **Tarn**<br>Black ice world | Cold | **Black Ice**<br>*There is fuel under it as far as anyone has drilled.*<br>+3.5 Energy a year. 3% more for each year with you, up to 100%. | **Pressure Ridge**<br>*Two plates, neither giving way.*<br>6.6 Strike, 20% Rally, 8.3 Armour |
| **Tephra**<br>Ash farm world | Hot | **Ash Terraces**<br>*The best soil there is, if you sleep lightly.*<br>+5 Food a year. | **Falling Ash**<br>*It is still hot when it lands.*<br>8.6 Strike, 6.6 Burn |
| **Threshold**<br>Ruin world | Mild | **The Old Gate**<br>*Someone was here first. They left notes.*<br>+4 Science a year. +8 Science each time you win a fight. | **Quiet Shore**<br>*Whoever built it built it to last.*<br>8.5 Strike, Echo +40% Health |
| **Umber**<br>Canyon shade world | Hot | **The Long Shade**<br>*People book years ahead to walk one canyon.*<br>+5 Prestige a year. 50% more from 5 people. | **Ambush Country**<br>*It is always the canyon behind you.*<br>8.5 Strike, 20% Haste, Echo |
| **Varuna**<br>Endless rain world | Mild | **Endless Rain**<br>*The rain runs the turbines, all year long.*<br>+4.5 Energy a year. | **The Flood**<br>*It rises a little more with every hour.*<br>8 Strike, 9% Growth, 14 Mending |
| **Verdane**<br>Green giant | Mild | **Living Clouds**<br>*Something in there answers back. It is also delicious.*<br>+5 Food a year. | **Heavy Air**<br>*Whatever is said here is said twice.*<br>9.5 Strike, Echo |
| **Vigil**<br>Polar light world | Cold | **Skyfire Canyon**<br>*People cross the stars to stand under it.*<br>+5 Prestige a year. 50% more beside a Prestige planet. | **Black River**<br>*Water that never freezes, under walls that never melt.*<br>6.6 Strike, 8.3 Armour +30% Health |
| **Vitrine**<br>Glass and ice world | Cold | **Clear Ice**<br>*It carries light the way wire carries power.*<br>+4 Science a year. 50% more beside a Light planet. | **Cut Glass**<br>*Every edge of it is sharp.*<br>7.5 Strike, 9.3 Armour |

## Trait names used on more than one world

- **Black River**: Vigil, Cairn
- **Lamplit Sea**: Lumen, Solenne, Pellucid
- **Parted Sea**: Sunder, Skerry

The Heart, Cynosure, borrows its four films from Pyrrha, Skadi, Thalor and Aurelune. Every other film belongs to one world.
