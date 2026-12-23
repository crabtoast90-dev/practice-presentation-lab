# Claude cannot hear. This asks an audio model on fal for a written opinion on a sound file (a few cents a call; log it).
#   python3 -I tools/strike-listen.py "<question>" file.mp3 [file2.mp3 ...]     one call per file, printed as text
import base64, json, os, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor
q, files = sys.argv[1], sys.argv[2:]
auth = {'Authorization': f'Key {os.environ["FAL_KEY"]}'} if os.environ.get('FAL_KEY') else {}
def ask(f):
    body = {'audio_url': 'data:audio/mpeg;base64,' + base64.b64encode(open(f, 'rb').read()).decode(), 'prompt': q, 'model': os.environ.get('LISTEN_MODEL', 'google/gemini-3.1-pro-preview'), 'temperature': 0.2, 'reasoning': True}
    req = urllib.request.Request('https://fal.run/openrouter/router/audio', data=json.dumps(body).encode(), headers={'Content-Type': 'application/json', **auth})
    try: r = json.load(urllib.request.urlopen(req, timeout=300))
    except urllib.error.HTTPError as e: return f, f'failed {e.code} {e.read().decode()[:300]}', None
    return f, r.get('output'), r.get('usage')
with ThreadPoolExecutor(4) as ex:
    for f, out, u in ex.map(ask, files): print(f'##### {os.path.basename(f)}  usage {u}\n{out}\n')
