# Makes a hybrid's surfaces, small map globe and spinning sheet, free, on this machine. Needs `npx vite --port 4401`.   sh tools/galaxy/globes.sh <scratch dir> id...
set -e; cd "$(dirname "$0")/../.."; D=$1; shift; mkdir -p $D
for f in tools/planets/discs.mjs tools/orbit/spin.mjs; do sed 's#planet-lab.html#galaxy-lab.html#g' $f > $(dirname $f)/_$(basename $f); done
python3 tools/galaxy/blend.py "$@"; node tools/planets/_discs.mjs "$@"
rm -rf $D/spin; node tools/orbit/_spin.mjs $D/spin 72 "$@"; python3 tools/orbit/spin.py $D/spin
rm -f tools/planets/_discs.mjs tools/orbit/_spin.mjs
