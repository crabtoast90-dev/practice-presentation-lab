# Where does each music try pause and drop? Loudness every half second.   python3 tools/planets/music-look.py files
import sys, os; sys.path.insert(0, 'tools'); import numpy as np; from audiolib import load, SR, lufs
for f in sys.argv[1:]:
    x = load(f, mono=True); n = SR // 10; e = np.array([np.sqrt(np.mean(x[i:i + n] ** 2)) for i in range(0, len(x) - n, n)]); d = 20 * np.log10(e + 1e-6)
    j = max(range(20, len(d) - 30), key=lambda i: d[i:i + 15].mean() - d[i - 8:i].max() * .5 - d[i - 8:i].mean() * .5)
    print(os.path.basename(f), f'{len(x) / SR:.1f}s', 'biggest jump at', round(j / 10, 1), f'{d[j - 8:j].mean():.0f} -> {d[j:j + 15].mean():.0f} dB'); print('  ', ' '.join(f'{int(v)}' for v in [d[i:i + 10].mean() for i in range(0, len(d) - 9, 10)]))
