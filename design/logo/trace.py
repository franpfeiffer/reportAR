# Traces the potholes from the source art into SVG path data in 1024 logo units.
import sys, numpy as np, potrace
from PIL import Image
im = np.asarray(Image.open(sys.argv[1]).convert("RGB")).astype(int)
h, w, _ = im.shape  # 2048
dark = (im.sum(axis=2) < 400)  # teal ~ (34,82,82) vs mist ~ (237,242,235)
yy, xx = np.mgrid[0:h, 0:w]
road_v = (xx > 812) & (xx < 1236)
road_h = (yy > 812) & (yy < 1236)
center = ((xx > 990) & (xx < 1058) & ~road_h) | ((yy > 990) & (yy < 1058) & ~road_v)
pin = (xx > 700) & (xx < 1350) & (yy > 480) & (yy < 1520)
mask = dark & (road_v | road_h) & ~center & ~pin
bm = potrace.Bitmap(~mask)  # potracer traces the False pixels
plist = bm.trace(turdsize=20, opttolerance=0.3)
s = 0.5
def f(p): return f"{p.x*s:.1f},{p.y*s:.1f}"
d = []
for curve in plist:
    d.append("M" + f(curve.start_point))
    for seg in curve.segments:
        if seg.is_corner: d.append("L" + f(seg.c) + "L" + f(seg.end_point))
        else: d.append("C" + f(seg.c1) + " " + f(seg.c2) + " " + f(seg.end_point))
    d.append("Z")
print("".join(d))
