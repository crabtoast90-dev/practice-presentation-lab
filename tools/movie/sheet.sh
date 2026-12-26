# A contact sheet of pictures.   sh tools/movie/sheet.sh out.jpg columns file ...
o=$1; c=$2; shift 2; n=$#; i=""; f=""; k=0; for p in "$@"; do i="$i -i $p"; f="$f[$k]scale=640:360:force_original_aspect_ratio=decrease,pad=640:360,setsar=1[v$k];"; k=$((k+1)); done
l=""; j=0; while [ $j -lt $n ]; do l="$l[v$j]"; j=$((j+1)); done
ffmpeg -v error -y $i -filter_complex "$f${l}concat=n=$n:v=1,tile=${c}x$(( (n+c-1)/c ))" -frames:v 1 -q:v 3 $o
