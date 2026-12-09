"""
Second-pass refinement of the client's installation photographs.

These files have already been through scripts/prepare-images.py (white balance,
levels, +6% contrast and colour, light sharpening, 1920px cap). The untouched
originals are no longer available, so this pass works on those copies and is
deliberately conservative about anything the first pass already did: it adds
no further global contrast or saturation.

What it does add, driven by per-image measurements rather than a fixed recipe:

  1. Shadow recovery and highlight rolloff, scaled by how much each image
     actually clips. These are phone photographs; several crush their shadows.
  2. Local contrast ("clarity") on the luminance channel only — a large-radius
     unsharp mask. This is what lifts flat plant-room interiors.
  3. Chroma denoise. WhatsApp compression leaves colour blotching in shadows;
     blurring Cb/Cr removes it without touching detail, which lives in luma.
  4. Luminance-only sharpening with a threshold, so JPEG blocking and colour
     fringes are not amplified.
  5. Re-encode at quality 92 with no chroma subsampling, to stop the
     generation loss that repeated 90-quality saves cause.

It does NOT upscale. Most of these files are 780-1280px on the long edge
because WhatsApp compressed them; resampling up would invent detail that was
never photographed. Higher-resolution copies from the phone are the only real
fix for that, and are still worth asking the client for.

Usage:  python scripts/refine-images.py <input_dir> <output_dir> [compare_dir]
"""
import os
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

SRC, OUT = sys.argv[1], sys.argv[2]
CMP = sys.argv[3] if len(sys.argv) > 3 else None


def measure(y: np.ndarray) -> dict:
    """Clipping and sharpness, on a 0-1 luma plane."""
    lap = -4 * y[1:-1, 1:-1] + y[:-2, 1:-1] + y[2:, 1:-1] + y[1:-1, :-2] + y[1:-1, 2:]
    return {
        "clip_lo": float((y < 0.016).mean()),
        "clip_hi": float((y > 0.984).mean()),
        "sharp": float((lap * 255).var()),
        "std": float(y.std()),
    }


def blur(plane: np.ndarray, radius: float) -> np.ndarray:
    """Gaussian blur of a 0-1 float plane, via PIL."""
    im = Image.fromarray(np.clip(plane * 255, 0, 255).astype(np.uint8), "L")
    return np.asarray(im.filter(ImageFilter.GaussianBlur(radius))).astype(np.float32) / 255


def refine(im: Image.Image) -> Image.Image:
    ycc = im.convert("YCbCr")
    y, cb, cr = (np.asarray(c).astype(np.float32) / 255 for c in ycc.split())
    m = measure(y)

    # 1. Shadow recovery, proportional to how much is actually crushed.
    #    A Gaussian weight confines the lift to the darkest tones.
    lift = min(0.22, 0.9 * m["clip_lo"] + 0.035)
    y = y + lift * (1 - y) * np.exp(-((y / 0.26) ** 2))

    #    Highlight rolloff, likewise only where the image is blowing out.
    if m["clip_hi"] > 0.012:
        roll = min(0.14, 2.2 * m["clip_hi"])
        y = y - roll * y * np.exp(-(((1 - y) / 0.20) ** 2))

    y = np.clip(y, 0, 1)

    # 2. Local contrast. Softer images get more; already-crisp ones get little.
    clarity = 0.42 if m["sharp"] < 600 else 0.30 if m["sharp"] < 2000 else 0.20
    radius = max(6.0, min(im.size) / 90)
    y = np.clip(y + clarity * (y - blur(y, radius)), 0, 1)

    # 3. Chroma denoise: colour noise lives here, detail does not.
    cb = blur(cb, 1.3)
    cr = blur(cr, 1.3)

    # 4. Luminance sharpening, thresholded so flat areas stay clean.
    amount = 0.75 if m["sharp"] < 600 else 0.55 if m["sharp"] < 2000 else 0.35
    detail = y - blur(y, 1.0)
    detail = np.where(np.abs(detail) < 0.012, 0.0, detail)
    y = np.clip(y + amount * detail, 0, 1)

    planes = [Image.fromarray(np.clip(p * 255, 0, 255).astype(np.uint8), "L") for p in (y, cb, cr)]
    return Image.merge("YCbCr", planes).convert("RGB")


os.makedirs(OUT, exist_ok=True)
pairs = []
for name in sorted(os.listdir(SRC)):
    if not name.lower().endswith((".jpg", ".jpeg")):
        continue
    before = Image.open(os.path.join(SRC, name)).convert("RGB")
    after = refine(before)
    dest = os.path.join(OUT, name)
    after.save(dest, "JPEG", quality=92, optimize=True, progressive=True, subsampling=0)
    kb = os.path.getsize(dest) / 1024
    print(f"{name:42s} {after.size[0]}x{after.size[1]}  {kb:5.0f} KB")
    pairs.append((name, before, after))

if CMP:
    os.makedirs(CMP, exist_ok=True)
    T = 400
    for i in range(0, len(pairs), 4):
        chunk = pairs[i : i + 4]
        sheet = Image.new("RGB", (T * 4 + 30, (T + 24) * 2), "white")
        d = ImageDraw.Draw(sheet)
        for j, (name, a, b) in enumerate(chunk):
            x = (j % 2) * (T * 2 + 30)
            y0 = (j // 2) * (T + 24)
            for k, pic in enumerate((a, b)):
                t = pic.copy()
                t.thumbnail((T - 6, T - 6))
                sheet.paste(t, (x + k * T, y0 + 20))
            d.text((x + 2, y0 + 4), f"{name}   (before | after)", fill="red")
        sheet.save(os.path.join(CMP, f"refine_{i // 4}.jpg"), quality=88)
