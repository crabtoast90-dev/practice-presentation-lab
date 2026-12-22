import sys
from PIL import Image
o,w,c,*f=sys.argv[1:];w=int(w);c=int(c);I=[Image.open(x) for x in f];h=int(w*I[0].height/I[0].width);S=Image.new('RGB',(w*c,h*-(-len(I)//c)))
for i,m in enumerate(I):S.paste(m.resize((w,h),Image.LANCZOS),(i%c*w,i//c*h))
S.save(o,quality=90)
