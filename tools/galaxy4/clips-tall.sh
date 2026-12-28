# The middle of every clip, for phones held upright: clips/ to tall/ in the planet-clips repository, cloned beside this one.   sh tools/galaxy4/clips-tall.sh
cd "${CLIPS_DIR:-$(dirname "$0")/../../../planet-clips}"; mkdir -p tall
ls clips/*.mp4 | xargs -P 4 -I{} sh -c 'f={}; o=tall/$(basename $f); x=360; case $f in *two-gate*|*vesper-3*) x=520;; *tenebra-2*|*proserpine-1*) x=190;; *iridane-2*) x=270;; esac; [ $o -nt $f ] || ffmpeg -v error -y -threads 1 -i $f -an -vf crop=560:720:$x:0 -c:v libx264 -preset medium -crf 27 -profile:v high -pix_fmt yuv420p -g 24 -movflags +faststart $o'
