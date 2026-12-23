"""Strike listening test: one long song ordered section by section, in exact bars (150 BPM, 1.6 s a bar), from ElevenLabs Music 2.5 on fal.
$0.60 per minute of music, rounded up. usage: strike-song.py <plan.json> <name> [seed]
plan.json: {"base": [styles for all], "avoid": [...], "ref": {"file","start_ms","end_ms","strength"}, "sections": [[label, bars, [styles], adherence], ...]}"""
import base64, json, math, os, sys, urllib.request, urllib.error
plan, name = json.load(open(sys.argv[1])), sys.argv[2]; seed = int(sys.argv[3]) if len(sys.argv) > 3 else 7
auth = {'Authorization': f'Key {os.environ["FAL_KEY"]}'} if os.environ.get('FAL_KEY') else {}
ch = []
for i, (label, bars, styles, adh) in enumerate(plan['sections']):
    c = {'text': f'[{label}]', 'duration_ms': int(round(bars * 1600)), 'positive_styles': plan['base'] + styles if i == 0 else styles + plan['base'][:3], 'negative_styles': plan['avoid'], 'context_adherence': adh}
    r = plan.get('ref')
    if r and i == 0: c['audio_reference'] = {'audio_url': 'data:audio/mpeg;base64,' + base64.b64encode(open(r['file'], 'rb').read()).decode(), 'start_ms': r['start_ms'], 'end_ms': r['end_ms'], 'strength': r['strength']}
    ch.append(c)
sec = sum(c['duration_ms'] for c in ch) / 1000; print(f'{sec:.1f} s, about ${.6 * math.ceil(sec / 60):.2f}')
if '--dry' in sys.argv: sys.exit()
body = {'composition_plan': {'chunks': ch}, 'seed': seed, 'output_format': 'mp3_44100_192'}
req = urllib.request.Request('https://fal.run/elevenlabs/music/v2.5', data=json.dumps(body).encode(), headers={'Content-Type': 'application/json', **auth})
try: r = json.load(urllib.request.urlopen(req, timeout=570))
except urllib.error.HTTPError as e: sys.exit(f'failed {e.code} {e.read().decode()[:800]}')
urllib.request.urlretrieve(r['audio']['url'], f'audio/strike/long-raw/{name}.mp3'); print('saved', name)
