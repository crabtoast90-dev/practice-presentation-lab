import sys,time
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page(viewport={'width':1920,'height':1080});bad=[]
    g.on('console',lambda m:bad.append(m.text) if m.type in('error','warning') else None);g.on('pageerror',lambda e:bad.append(str(e)))
    t=time.time();g.goto((Path(__file__).resolve().parent.parent/(sys.argv[1] if len(sys.argv)>1 else 'warden-attacks.html')).as_uri()+'?still')
    try:g.wait_for_selector('body.ready',timeout=120000)
    except Exception as e:bad.append('not ready')
    print('loaded in %.1f s'%(time.time()-t));t=time.time()
    if 'not ready' not in bad:
        for n in(30,31,32):g.evaluate("t=>{renderAt('sweep',t,'high');return document.getElementById('c').toDataURL('image/png').length}",n/60)
        print('%.2f s a frame'%((time.time()-t)/3))
    print('errors:',bad)
