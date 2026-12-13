# Worked example from bc-022 (2026-12-13): inputs (legacy.json from the WFS in EPSG:3005, the Google Earth screenshot path, the crop box) are specific to that listing; adapt them.
"""Shade the part of cell 1105634 held under older legacy placer claims, on the Google Earth close-up."""
import json, os
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from shapely.geometry import shape, Polygon
from shapely.ops import unary_union, transform
from pyproj import Transformer

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = "C:/Users/wolow/AppData/Local/Temp/claude-chrome-screenshots-gbzKsW/screenshot-1797197197139-8.jpg"
j = json.load(open(os.path.join(HERE, "legacy.json")))
g = {f["properties"]["TENURE_NUMBER_ID"]: shape(f["geometry"]) for f in j["features"]}
to_ll = Transformer.from_crs(3005, 4326, always_xy=True).transform
cell = transform(to_ll, g[1105634])
legacy = transform(to_ll, unary_union([g[387271], g[387593]]))
overlap = cell.intersection(legacy)

im = Image.open(SRC).convert("RGB")
a = np.asarray(im).astype(int)
# yellow outline pixels: strong R and G, weak B
ys, xs = np.where((a[:, :, 0] > 200) & (a[:, :, 1] > 170) & (a[:, :, 2] < 90))
sel = (ys > 120) & (ys < 600) & (xs > 400) & (xs < 1100)
ys, xs = ys[sel], xs[sel]
s, d = xs + ys, xs - ys
px = {
    "NW": (xs[np.argmin(s)], ys[np.argmin(s)]),
    "SE": (xs[np.argmax(s)], ys[np.argmax(s)]),
    "NE": (xs[np.argmax(d)], ys[np.argmax(d)]),
    "SW": (xs[np.argmin(d)], ys[np.argmin(d)]),
}
print("outline corners (px):", px)
lonmin, latmin, lonmax, latmax = cell.bounds
ll = {"NW": (lonmin, latmax), "NE": (lonmax, latmax), "SE": (lonmax, latmin), "SW": (lonmin, latmin)}
# least-squares affine lon/lat -> pixel
A = np.array([[ll[k][0], ll[k][1], 1] for k in ll])
bx = np.array([px[k][0] for k in ll]); by = np.array([px[k][1] for k in ll])
cx, *_ = np.linalg.lstsq(A, bx, rcond=None); cy, *_ = np.linalg.lstsq(A, by, rcond=None)
P = lambda lon, lat: (cx[0] * lon + cx[1] * lat + cx[2], cy[0] * lon + cy[1] * lat + cy[2])
res = [np.hypot(*(np.array(P(*ll[k])) - np.array(px[k]))) for k in ll]
print("corner fit residuals (px):", [round(r, 1) for r in res])

ov = Image.new("RGBA", im.size, (0, 0, 0, 0))
dv = ImageDraw.Draw(ov)
geoms = [overlap] if overlap.geom_type == "Polygon" else list(overlap.geoms)
for poly in geoms:
    pts = [P(x, y) for x, y in poly.exterior.coords]
    dv.polygon(pts, fill=(220, 40, 40, 90))
    # hatch
    minx, miny, maxx, maxy = Polygon(pts).bounds
    hatch = Image.new("L", im.size, 0); dh = ImageDraw.Draw(hatch)
    for k in range(int(minx - (maxy - miny)), int(maxx), 14):
        dh.line([(k, maxy), (k + (maxy - miny), miny)], fill=255, width=2)
    mask = Image.new("L", im.size, 0); ImageDraw.Draw(mask).polygon(pts, fill=255)
    hl = Image.new("RGBA", im.size, (255, 80, 80, 200))
    ov.paste(hl, (0, 0), Image.fromarray((np.asarray(hatch) & np.asarray(mask)).astype("uint8")))
    dv.line(pts, fill=(255, 60, 60, 255), width=3)
comp = Image.alpha_composite(im.convert("RGBA"), ov).convert("RGB")

box = (368, 96, 1202, 565)
comp = comp.crop(box)
d = ImageDraw.Draw(comp)
BOLD = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 22)
SMALL = ImageFont.truetype("C:/Windows/Fonts/arial.ttf", 15)
def outlined(xy, text, font, fill):
    x, y = xy
    for dx in (-2, -1, 0, 1, 2):
        for dy in (-2, -1, 0, 1, 2):
            if dx or dy: d.text((x + dx, y + dy), text, font=font, fill=(0, 0, 0))
    d.text((x, y), text, font=font, fill=fill)
outlined((642 - box[0], 146 - box[1]), "1105634", BOLD, (255, 215, 0))
c = overlap.representative_point(); cxp, cyp = P(c.x, c.y)
outlined((cxp - box[0] - 120, cyp - box[1] + 10), "Older claim: not included", SMALL, (255, 120, 120))
w, h = comp.size
out = Image.new("RGB", (w, h + 26), (12, 12, 12)); out.paste(comp, (0, 0))
ImageDraw.Draw(out).text((10, h + 5), "Imagery: Google Earth  |  Outlines: BC Mineral Titles registry", font=SMALL, fill=(220, 220, 220))
os.makedirs(os.path.join(HERE, "up2"), exist_ok=True)
out.save(os.path.join(HERE, "up2", "Quesnel_River_Placer_Claim_1105634_Open_Ground.jpg"), quality=90)
print("overlap %.2f ha" % (transform(Transformer.from_crs(4326, 3005, always_xy=True).transform, overlap).area / 1e4))
