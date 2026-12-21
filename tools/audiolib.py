# Small audio helpers shared by the sound tools: decode with ffmpeg, measure loudness, write files.
import subprocess, numpy as np

SR = 44100


def load(path, sr=SR, mono=False):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-f', 'f32le', '-ac', '1' if mono else '2', '-ar', str(sr), '-'],
                         capture_output=True, check=True).stdout
    a = np.frombuffer(raw, np.float32).copy()
    return a if mono else a.reshape(-1, 2)


def save(path, x, sr=SR, args=()):
    x = np.ascontiguousarray(x, np.float32)
    ch = 1 if x.ndim == 1 else x.shape[1]
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ac', str(ch), '-ar', str(sr), '-i', '-', *args, path],
                   input=x.tobytes(), check=True)


def lufs(x, sr=SR):
    """Integrated loudness from ffmpeg's ebur128 filter (with gating)."""
    x = np.ascontiguousarray(x, np.float32); ch = 1 if x.ndim == 1 else x.shape[1]
    r = subprocess.run(['ffmpeg', '-v', 'info', '-nostats', '-f', 'f32le', '-ac', str(ch), '-ar', str(sr), '-i', '-', '-af', 'ebur128=peak=true', '-f', 'null', '-'],
                       input=x.tobytes(), capture_output=True)
    t = r.stderr.decode()
    s = t[t.rfind('Summary:'):]
    def grab(key):
        i = s.find(key); return float(s[i + len(key):].split()[0]) if i >= 0 else None
    return {'I': grab('I:'), 'LRA': grab('LRA:'), 'TP': grab('Peak:')}


def short_term_max(x, sr=SR, win=0.4):
    """Loudest 400 ms window, as dB RMS (unweighted; good enough to even out short effects)."""
    m = x.mean(1) if x.ndim == 2 else x
    n = int(sr * win); hop = n // 4
    if len(m) <= n:
        return 20 * np.log10(np.sqrt(np.mean(m ** 2)) + 1e-9)
    e = [np.mean(m[i:i + n] ** 2) for i in range(0, len(m) - n, hop)]
    return 10 * np.log10(max(e) + 1e-12)
