# Paid fal calls for Varuna's rain (Brian, 2026-12-29: up to $3), with the code, the two allowed models and the limits of gen-5.py; written into the galaxy4 ledger.   python3 -I tools/galaxy4/gen-6.py jobs.json
import os
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'gen-5.py')).read()
for a, b in (("'hero/galaxy4/calls-worlds.jsonl', 25.0, 161.63", "'hero/galaxy4/calls.jsonl', 28.29, 156.80"), ('Open galaxy 4, thirty worlds, call', "Open galaxy 4, Varuna's rain, call")):
    assert src.count(a) == 1; src = src.replace(a, b.replace("'", "\\'") if 'rain' in b else b)
exec(compile(src, 'gen-6', 'exec'))
