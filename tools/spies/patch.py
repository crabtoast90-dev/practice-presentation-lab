# Lay a soft-edged piece of one picture over another of the same layout: a good fix without the wear that every whole-picture edit adds.   python3 tools/spies/patch.py base.png piece.png out.png x0 y0 x1 y1 [soft]   (fractions of the picture)
# Prints how far the two pictures are shifted against each other in that piece, in pixels, after lining them up.
import sys, numpy as np; from PIL import Image, ImageDraw, ImageFilter
b, p = (Image.open(f).convert('RGB') for f in sys.argv[1:3]); x0, y0, x1, y1 = map(float, sys.argv[4:8]); soft = int(sys.argv[8]) if len(sys.argv) > 8 else 24
W, H = b.size; box = [int(x0 * W), int(y0 * H), int(x1 * W), int(y1 * H)]
g = lambda im: np.asarray(im.convert('L').crop(box), float); A, B = g(b), g(p); A -= A.mean(); B -= B.mean()
c = np.fft.ifft2(np.fft.fft2(A) * np.conj(np.fft.fft2(B))).real; dy, dx = np.unravel_index(c.argmax(), c.shape); dy -= A.shape[0] * (dy > A.shape[0] / 2); dx -= A.shape[1] * (dx > A.shape[1] / 2)
print('shift', dx, dy); q = Image.new('RGB', b.size); q.paste(p, (int(dx), int(dy)))
m = Image.new('L', b.size, 0); ImageDraw.Draw(m).rectangle([box[0] + soft * 2, box[1] + soft * 2, box[2] - soft * 2, box[3] - soft * 2], fill=255); m = m.filter(ImageFilter.GaussianBlur(soft)); b.paste(q, (0, 0), m); b.save(sys.argv[3])
