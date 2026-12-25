# Joins the frames of scripts/light-film.mjs into one picture: python3 tools/light-sheet.py name [columns]
import sys, glob; from PIL import Image
n=sys.argv[1]; c=int(sys.argv[2]) if len(sys.argv)>2 else 4; f=sorted(glob.glob(f'check-output/light-look/{n}-[0-9][0-9].png')); I=[Image.open(x).convert('RGB') for x in f]; w,h=I[0].size; r=-(-len(I)//c); S=Image.new('RGB',(w*c,h*r))
for i,m in enumerate(I): S.paste(m,(i%c*w,i//c*h))
S.save(f'check-output/light-look/{n}.png')
