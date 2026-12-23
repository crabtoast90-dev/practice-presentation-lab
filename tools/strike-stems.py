# Strike test: separate a music try into parts with Demucs on fal ($0.0007 a second of audio, per model).
#   python3 -I tools/strike-stems.py <track.mp3> <out-dir> <model>
import base64, json, os, sys, urllib.request
src, out, model = sys.argv[1:4]; os.makedirs(out, exist_ok=True)
auth = {'Authorization': f'Key {os.environ["FAL_KEY"]}'} if os.environ.get('FAL_KEY') else {}
body = {'audio_url': 'data:audio/mpeg;base64,' + base64.b64encode(open(src, 'rb').read()).decode(), 'model': model, 'shifts': 2, 'output_format': 'wav'}
req = urllib.request.Request('https://fal.run/fal-ai/demucs', data=json.dumps(body).encode(), headers={'Content-Type': 'application/json', **auth})
r = json.load(urllib.request.urlopen(req, timeout=600))
for k, v in r.items():
    if isinstance(v, dict) and v.get('url'): urllib.request.urlretrieve(v['url'], f'{out}/{model}-{k}.wav'); print(k)
