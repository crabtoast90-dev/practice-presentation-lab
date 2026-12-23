#!/bin/sh
# Rebuilds public/animals from the saved drawings (no paid calls).  sh tools/animals/build.sh
python3 -I tools/animals/slither.py; python3 -I tools/animals/pack-configs.py; T=$(mktemp -d)
for u in ${@:-cheetah cheetah-smooth elephant eagle cobra frog}; do python3 -I tools/sprites/pack.py hero/animals/pack/$u.json $T | tail -1; done
python3 -I tools/sprites/shadows.py $T
python3 -I tools/animals/finish.py $T
for f in $T/*.json; do n=$(basename $f .json); n=${n%-blue}; n=${n%-pixel}; n=${n%-smooth}; cp $f public/animals/$n.json; cp ${f%.json}.webp public/animals/$n.webp; done
[ -f tools/animals/maps.py ] && python3 -I tools/animals/maps.py
