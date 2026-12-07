"""Trim the supplied logo, make its white background transparent (colours untouched),
extract the sun emblem for icons, and report the brand greens."""
import sys, os
from collections import Counter
from PIL import Image, ImageChops

src, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
im = Image.open(src).convert("RGB")
# bounding box of non-white content
diff = ImageChops.difference(im, Image.new("RGB", im.size, (255, 255, 255))).convert("L")
bbox = diff.point(lambda v: 255 if v > 40 else 0).getbbox()
print("bbox", bbox, "size", im.size)
pad = 6
l, t, r, b = bbox
im = im.crop((max(l - pad, 0), max(t - pad, 0), min(r + pad, im.width), min(b + pad, im.height)))

def knock_out_white(img):
    rgba = img.convert("RGBA")
    px = rgba.load()
    for y in range(rgba.height):
        for x in range(rgba.width):
            r_, g_, b_, _ = px[x, y]
            # whiteness 0..1 from the darkest channel; anti-aliased edges keep partial alpha
            m = min(r_, g_, b_)
            if m >= 245:
                px[x, y] = (r_, g_, b_, 0)
            elif m > 200:
                a = int(255 * (245 - m) / 45)
                # un-premultiply against white so edges do not halo
                k = a / 255
                def f(c): return max(0, min(255, int(round((c - 255 * (1 - k)) / k)))) if k > 0 else c
                px[x, y] = (f(r_), f(g_), f(b_), a)
    return rgba

logo = knock_out_white(im)
logo.save(os.path.join(out, "logo.png"), optimize=True)
print("logo", logo.size)

# emblem: the sun mark is the left part; find the gap column before the wordmark
alpha = logo.split()[3]
cols = [sum(1 for y in range(logo.height) if alpha.getpixel((x, y)) > 60) for x in range(logo.width)]
# the emblem spans roughly the first ~30% of the logo; tightest crop of that region
em_r = int(logo.width * 0.285)
emblem = logo.crop((0, 0, em_r, logo.height))
eb = emblem.split()[3].point(lambda v: 255 if v > 30 else 0).getbbox()
emblem = emblem.crop(eb)
emblem.save(os.path.join(out, "emblem.png"), optimize=True)
print("emblem", emblem.size)

# brand colours (opaque pixels)
cnt = Counter()
for p in logo.getdata():
    if p[3] == 255:
        cnt[(p[0] // 8 * 8, p[1] // 8 * 8, p[2] // 8 * 8)] += 1
for c, n in cnt.most_common(8):
    print("#%02x%02x%02x" % c, n)
