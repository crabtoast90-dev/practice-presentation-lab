# Paid fal calls for Hibernia's second film (Brian, 2026-12-31: up to $2), with the code, the two allowed models and the limits of gen-5.py; written into the galaxy4 ledger.   python3 -I tools/galaxy4/gen-7.py jobs.json
import os
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'gen-5.py')).read()
for a, b in (("'hero/galaxy4/calls-worlds.jsonl', 25.0, 161.63", "'hero/galaxy4/calls.jsonl', 28.06, 157.09"), ('Open galaxy 4, thirty worlds, call', "Open galaxy 4, Hibernia's second film, call")):
    assert src.count(a) == 1; src = src.replace(a, b.replace("'", "\\'") if 'film' in b else b)
exec(compile(src, 'gen-7', 'exec'))
