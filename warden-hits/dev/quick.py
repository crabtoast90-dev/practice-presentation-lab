# fast look at the numbers while posing (check.py does the real run on the page)
import json,subprocess,sys,tempfile,os,pickle
from pathlib import Path
H=Path(__file__).resolve().parent;sys.path.insert(0,str(H.parent));import check
f=tempfile.mktemp('.json');subprocess.run(['node',str(H/'export.mjs'),f],check=True);d=json.load(open(f));os.unlink(f)
check.ADV=d['ADV'];cache=Path(tempfile.gettempdir())/'warden-attacker.pkl';A=check.Body(d['A']);D=check.Body(d['D'])
if cache.exists():a=pickle.load(open(cache,'rb'))
else:a=check.measure(A);pickle.dump(a,open(cache,'wb'))
if __name__=='__main__':check.report(check.measure(D,A),a)
