# Camera helpers for Atlas (three.js axes: x right, y up, looking along -z; quaternion xyzw).
import math, json
import numpy as np
def quat(yaw, pitch):   # degrees; yaw + turns left, pitch + looks up
    y, p = math.radians(yaw) / 2, math.radians(pitch) / 2
    return [math.cos(y) * math.sin(p), math.sin(y) * math.cos(p), -math.sin(y) * math.sin(p), math.cos(y) * math.cos(p)]
def look(pos, at):
    d = [a - b for a, b in zip(at, pos)]
    return quat(math.degrees(math.atan2(-d[0], -d[2])), math.degrees(math.atan2(d[1], math.hypot(d[0], d[2]))))
def cam(pos, q, fx, w=1280, h=720):
    return {'extrinsics': {'position': [float(v) for v in pos], 'quaternion': [float(v) for v in q], 'coordinateSystem': 'rub'},
            'intrinsics': {'fx': fx, 'fy': fx, 'cx': w / 2, 'cy': h / 2, 'width': w, 'height': h}}
def rot(q):
    x, y, z, w = q
    return np.array([[1-2*(y*y+z*z), 2*(x*y-z*w), 2*(x*z+y*w)], [2*(x*y+z*w), 1-2*(x*x+z*z), 2*(y*z-x*w)], [2*(x*z-y*w), 2*(y*z+x*w), 1-2*(x*x+y*y)]])
def frames(outdir):   # posed frames of a finished task, as the next task's input
    out = []
    for f in json.load(open(outdir + '/operation.json'))['response']['frames']:
        g = {'imageAsset': {'assetId': f['imageAsset']['assetId']}, 'camera': f['camera']}
        if f.get('depth'): g['depth'] = {'depthAsset': {'assetId': f['depth']['depthAsset']['assetId']}}
        out.append(g)
    return out
def depth(path):
    import OpenEXR
    p = list(OpenEXR.File(path).channels().values())[0].pixels.astype(float)
    return p if p.ndim == 2 else p[..., 0]
def points(cam, d, step=8):   # world positions of the depth map's pixels -> (v, u, 3)
    i, e = cam['intrinsics'], cam['extrinsics']; v, u = np.mgrid[0:d.shape[0]:step, 0:d.shape[1]:step]; z = d[::step, ::step]
    return np.stack([(u - i['cx']) / i['fx'] * z, -(v - i['cy']) / i['fy'] * z, -z], -1) @ rot(e['quaternion']).T + np.array(e['position'])
