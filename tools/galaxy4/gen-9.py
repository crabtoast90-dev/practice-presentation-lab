# Paid fal calls for Cordelia's three films (Brian, 2026-12-31: up to $2), with the code, the two allowed models and the limits of gen-5.py; written into the galaxy4 ledger.   python3 -I tools/galaxy4/gen-9.py jobs.json
import os
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'gen-5.py')).read()
for a, b in (("'hero/galaxy4/calls-worlds.jsonl', 25.0, 161.63", "'hero/galaxy4/calls.jsonl', 32.74, 30.74"), ('Open galaxy 4, thirty worlds, call', 'Open galaxy 4, Cordelia, ledger call'), ("this test ${t:.2f} · fal ~${BEFORE + t:.2f}", "this session ${t - BEFORE:.2f} of $2")):
    assert src.count(a) == 1, a; src = src.replace(a, b)
exec(compile(src, 'gen-9', 'exec'))
