#!/bin/sh
# From the two paid models to the figure in the game, for one name whose numbers are in fit.py; about six minutes.   sh tools/registry-operation/figure.sh kaya <folder for pictures> ["lay bake paint"]
# The third word redoes only some steps: cut or seat changed: leave it out; triangle counts: "thin lay bake paint"; colours, gloss, bare arms: "paint"; joints, rig: "none".
set -e; cd "$(dirname "$0")/../.."; n=$1; out=$2; steps=$3
[ "$steps" = none ] || python3 tools/registry-operation/forge.py "$n" $steps | grep -v "Saved\|^Fra\|^Info\|^$"
python3 tools/registry-operation/assemble.py "$n"
[ -f "hero/registry-operation/master-$n-head.npz" ] || python3 -I tools/registry-operation/archive.py "$n"
node scripts/registry-operation-figures-head.mjs "$n" "old:$n"
node scripts/registry-operation-figures.mjs "$out" "$n,old:$n" far
