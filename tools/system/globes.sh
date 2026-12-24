# Makes a new world's finished pictures for system.html, free, on this machine: surfaces, small map globe, spinning sheet. Needs `npx vite --port 4401`.
#   sh tools/system/globes.sh <scratch dir> all|spin id...     (all: surfaces, small globe and spin; spin: only the spinning sheet, for worlds whose surfaces exist)
# Uses the scripts in tools/planets and tools/orbit, pointed at system-lab.html, which knows the new worlds too.
set -e; cd "$(dirname "$0")/../.."; D=$1; M=$2; shift 2; mkdir -p $D
for f in tools/planets/maps.mjs tools/planets/discs.mjs tools/orbit/spin.mjs; do sed 's#planet-lab.html#system-lab.html#g' $f > $(dirname $f)/_$(basename $f); done
if [ $M = all ]; then node tools/planets/_maps.mjs $D/raw 1536 "$@"; python3 tools/planets/maps.py $D/raw "$@"; node tools/planets/_discs.mjs "$@"; fi
rm -rf $D/spin; node tools/orbit/_spin.mjs $D/spin 72 "$@"; python3 tools/orbit/spin.py $D/spin
rm -f tools/planets/_maps.mjs tools/planets/_discs.mjs tools/orbit/_spin.mjs
