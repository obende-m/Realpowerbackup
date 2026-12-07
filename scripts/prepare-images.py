"""
Prepare the client's installation photographs for the website.

- Reads the untouched originals from ../images (never modified).
- Applies gentle, natural corrections (levels, white balance, contrast,
  colour, sharpening) plus per-image fixes (crop of a camera geotag overlay,
  removal of a black edge strip, exposure lift for a dim hallway).
- Writes enhanced copies to public/images/work/ with descriptive names.
- Writes a before/after comparison sheet for review.

Usage:  python scripts/prepare-images.py <originals_dir> <output_dir> [compare_dir]
"""
import os
import sys

from PIL import Image, ImageEnhance, ImageFilter, ImageOps, ImageStat, ImageDraw

SRC, OUT = sys.argv[1], sys.argv[2]
CMP = sys.argv[3] if len(sys.argv) > 3 else None
MAX_SIDE = 1920
P = "WhatsApp Image 2026-12-04 at "

# original file -> (output name, options)
# crop is a fraction box (left, top, right, bottom) of the oriented image.
PLAN = {
    "19.55.08.jpeg": ("felicity-dual-inverter-balcony", {}),
    "19.55.18.jpeg": ("firman-hybrid-system-marble", {}),
    "19.55.24.jpeg": ("felicity-dual-inverter-stairwell", {"gamma": 0.94}),
    "19.55.38 (1).jpeg": ("felicity-dual-system-feature-wall", {}),
    "19.55.38 (2).jpeg": ("felicity-inverter-battery-tower", {}),
    "19.55.39 (2).jpeg": ("felicity-wall-battery-system", {"gamma": 0.92}),
    # black strip on the right edge removed
    "19.55.39.jpeg": ("felicity-inverter-closeup", {"crop": (0.0, 0.0, 0.985, 1.0)}),
    "19.55.40 (1).jpeg": ("rooftop-array-boundary-wall", {}),
    "19.55.40 (2).jpeg": ("multi-inverter-charge-controller-room", {}),
    "19.55.40 (3).jpeg": ("felicity-inverter-battery-marble", {}),
    "19.55.40.jpeg": ("rooftop-estate-array", {}),
    "19.55.41 (1).jpeg": ("rooftop-blue-roof-skyline", {}),
    "19.55.41 (3).jpeg": ("rooftop-blue-roof-hillside", {}),
    "19.55.42 (1).jpeg": ("rooftop-parapet-array", {}),
    "19.55.42 (2).jpeg": ("firman-office-battery-bank", {}),
    "19.55.42 (3).jpeg": ("rooftop-large-flat-array", {"gamma": 0.95}),
    "19.55.42.jpeg": ("dual-inverter-battery-room", {}),
    # camera geotag / timestamp overlay sits on plain roof sheeting below the
    # array: cropped above it, the whole installation is kept.
    "19.55.43 (1).jpeg": ("rooftop-red-roof-array", {"crop": (0.0, 0.0, 1.0, 0.765)}),
    "19.55.43 (2).jpeg": ("rooftop-ridge-array", {}),
    "19.55.44 (2).jpeg": ("rooftop-tiled-roof-array", {}),
    # dim hallway: exposure lifted
    "19.55.44.jpeg": ("felicity-hallway-wall-system", {"gamma": 0.88, "wb": 0.4, "contrast": 1.04}),
    "19.55.45 (1).jpeg": ("rooftop-courtyard-array", {}),
    "19.55.45 (2).jpeg": ("rooftop-stone-coated-roof", {}),
    "19.55.45 (3).jpeg": ("firman-hybrid-inverter-pair", {}),
    "19.55.45.jpeg": ("rooftop-courtyard-array-wide", {}),
    "19.55.46.jpeg": ("rooftop-long-array", {}),
}


def gray_world(im: Image.Image, strength: float) -> Image.Image:
    """Partial grey-world white balance: nudges channel means together."""
    r, g, b = ImageStat.Stat(im).mean
    avg = (r + g + b) / 3
    gains = [1 + strength * (avg / c - 1) if c else 1 for c in (r, g, b)]
    gains = [min(max(x, 0.9), 1.1) for x in gains]  # never more than 10%
    chans = [ch.point(lambda v, k=k: min(255, int(v * k))) for ch, k in zip(im.split(), gains)]
    return Image.merge("RGB", chans)


def enhance(im: Image.Image, o: dict) -> Image.Image:
    if "crop" in o:
        w, h = im.size
        l, t, r, b = o["crop"]
        im = im.crop((int(l * w), int(t * h), int(r * w), int(b * h)))
    im = gray_world(im, o.get("wb", 0.35))
    im = ImageOps.autocontrast(im, cutoff=(0.4, 0.08), preserve_tone=True)
    g = o.get("gamma", 1.0)
    if g != 1.0:
        lut = [min(255, int(255 * ((i / 255) ** g))) for i in range(256)]
        im = im.point(lut * 3)
    im = ImageEnhance.Contrast(im).enhance(o.get("contrast", 1.06))
    im = ImageEnhance.Color(im).enhance(o.get("color", 1.06))
    if max(im.size) > MAX_SIDE:
        im.thumbnail((MAX_SIDE, MAX_SIDE), Image.LANCZOS)
    im = im.filter(ImageFilter.UnsharpMask(radius=1.4, percent=o.get("sharpen", 55), threshold=3))
    return im


os.makedirs(OUT, exist_ok=True)
pairs = []
for src, (name, opts) in PLAN.items():
    path = os.path.join(SRC, P + src)
    orig = ImageOps.exif_transpose(Image.open(path)).convert("RGB")
    out = enhance(orig.copy(), opts)
    dest = os.path.join(OUT, name + ".jpg")
    out.save(dest, "JPEG", quality=90, optimize=True, progressive=True)
    print(f"{src:22s} -> {name}.jpg {out.size}")
    pairs.append((name, orig, out))

if CMP:
    os.makedirs(CMP, exist_ok=True)
    T = 380
    for i in range(0, len(pairs), 6):
        chunk = pairs[i : i + 6]
        sheet = Image.new("RGB", (T * 4 + 30, (T + 24) * 3), "white")
        d = ImageDraw.Draw(sheet)
        for j, (name, a, b) in enumerate(chunk):
            x = (j % 2) * (T * 2 + 30)
            y = (j // 2) * (T + 24)
            for k, im in enumerate((a, b)):
                t = im.copy()
                t.thumbnail((T - 6, T - 6))
                sheet.paste(t, (x + k * T, y + 20))
            d.text((x + 2, y + 4), name + "   (before | after)", fill="red")
        sheet.save(os.path.join(CMP, f"compare_{i // 6}.jpg"), quality=88)
