# python3 dev/look.py out.png attack cam x0,y0,x1,y1 cols frame,frame,...   a few pictures from the built page (stills only, no videos)
import sys,base64,io,os
from multiprocessing import Pool
from pathlib import Path
from PIL import Image,ImageDraw
from playwright.sync_api import sync_playwright
U=(Path(__file__).resolve().parent.parent/os.environ.get('PAGE','warden-attacks.html')).as_uri()+'?still'
def go(a):
    n,cam,F=a;o={}
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page();g.goto(U);g.wait_for_selector('body.ready',timeout=200000)
        for f in F:o[f]=base64.b64decode(g.evaluate("([n,t,c])=>{renderAt(n,t,c);return document.getElementById('c').toDataURL('image/png')}",[n,f/60,cam]).split(',')[1])
    return o
if __name__=='__main__':
    out,n,cam,box,cols,F=sys.argv[1:7];F=[int(x) for x in F.split(',')];b=[int(x) for x in box.split(',')];cols=int(cols);R={}
    with Pool(3) as p:
        for r in p.map(go,[(n,cam,F[k::3]) for k in range(3) if F[k::3]]):R.update(r)
    W=int(sys.argv[7]) if len(sys.argv)>7 else 460;H=int(W*(b[3]-b[1])/(b[2]-b[0]));o=Image.new('RGB',(W*cols,H*-(-len(F)//cols)))
    for k,f in enumerate(F):
        i=Image.open(io.BytesIO(R[f])).convert('RGB').crop(b).resize((W,H),Image.LANCZOS);ImageDraw.Draw(i).text((5,5),f'{n} {f}',fill='white');o.paste(i,(k%cols*W,k//cols*H))
    o.save(out)
