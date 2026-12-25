# Surfaces, small map globe and spinning sheet of the added worlds, free, on this machine. Needs `npx vite --port 4401`.   sh tools/galaxy4/globes.sh <scratch dir> id...
set -e; cd "$(dirname "$0")/../.."; D=$1; shift; T=$$; mkdir -p $D
for f in tools/planets/discs.mjs tools/orbit/spin.mjs; do sed 's#planet-lab.html#galaxy4-lab.html#g' $f > $(dirname $f)/_$T-$(basename $f); done
python3 tools/galaxy4/blend.py "$@"; node tools/planets/_$T-discs.mjs "$@"
node tools/orbit/_$T-spin.mjs $D 72 "$@"; python3 tools/orbit/spin.py $D
rm -f tools/planets/_$T-discs.mjs tools/orbit/_$T-spin.mjs
