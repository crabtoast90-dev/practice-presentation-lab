#!/bin/sh
# Rebuilds every sprite sheet in public/sprites from the saved drawings and the kit (no paid calls).  sh tools/sprites/build-all.sh <work-dir>
W=$1; mkdir -p $W/ns
for u in knight:k3 mage:m3; do n=${u%%:*}; d=${u##*:}
  node tools/sprites/render.mjs hero/sprites/$n-3d.json $W/$d
  for t in blue red; do python3 -I tools/sprites/finish.py $W/$d $n-3d public/sprites --team $t; done
  rm -rf $W/${d}ns; cp -r $W/$d $W/${d}ns; python3 -I -c "
import json; p='$W/${d}ns/frames.json'; m=json.load(open(p))
for a in m['anims'].values():
    for f in a['frames']: f['smear']=0
json.dump(m,open(p,'w'))"
  python3 -I tools/sprites/finish.py $W/${d}ns $n-3d $W/ns --team blue --style smooth
done
python3 -I tools/sprites/pack-configs.py $W
for f in hero/sprites/pack/*.json; do python3 -I tools/sprites/pack.py $f public/sprites; done
python3 -I tools/sprites/shadows.py public/sprites
