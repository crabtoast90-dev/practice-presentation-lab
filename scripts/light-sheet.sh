#!/bin/sh
# Join stills from scripts/light-look.mjs into one picture: sh scripts/light-sheet.sh out columns name name ...
o=$1; c=$2; shift 2; python3 - "$o" "$c" "$@" <<'P'
import sys; from PIL import Image
o,c,*n=sys.argv[1:]; c=int(c); I=[Image.open(f'check-output/light-look/{x}.png').convert('RGB') for x in n]; w,h=I[0].size; r=-(-len(I)//c); S=Image.new('RGB',(w*c,h*r))
for i,m in enumerate(I): S.paste(m,(i%c*w,i//c*h))
S.save(f'check-output/light-look/{o}.png')
P
