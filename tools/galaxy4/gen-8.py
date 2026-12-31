# Paid fal calls for the ten films of 2026-12-31 (kickoff 54: up to $6), with the code, the two allowed models and the limits of gen-5.py; written into the galaxy4 ledger.   python3 -I tools/galaxy4/gen-8.py jobs.json
import os
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'gen-5.py')).read()
for a, b in (("'hero/galaxy4/calls-worlds.jsonl', 25.0, 161.63", "'hero/galaxy4/calls.jsonl', 32.63, 26.63"), ('Open galaxy 4, thirty worlds, call', 'Open galaxy 4, ten films, ledger call'), ("this test ${t:.2f} · fal ~${BEFORE + t:.2f}", "this session ${t - BEFORE:.2f} of $6")):
    assert src.count(a) == 1, a; src = src.replace(a, b)
exec(compile(src, 'gen-8', 'exec'))
