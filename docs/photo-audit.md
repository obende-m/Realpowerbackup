# Photo audit

The originals in `../images/` are unchanged. The enhanced copies are in `public/images/work/`, produced by `scripts/prepare-images.py`.

**Applied to every used photo:** partial white balance, gentle levels with minimal highlight clipping, +6% contrast and colour, light sharpening, and a long-edge cap of 1920 px.

**Second pass (refinement), by `scripts/refine-images.py`:** the originals were no longer
available, so this pass ran on the enhanced copies above and deliberately added no further
global contrast or saturation. Per image, measured rather than fixed: shadow recovery and
highlight rolloff scaled to the actual clipping, local contrast on the luminance channel,
chroma denoise to clear WhatsApp colour blotching, thresholded luminance-only sharpening,
and re-encoding at quality 92 with no chroma subsampling to stop generation loss.

**Not done:** no upscaling. Most of these files are 780-1280 px on the long edge because
WhatsApp compressed them in transit. Resampling up would invent detail that was never
photographed. Higher-resolution copies taken straight off the phone remain the only real
fix, and are still worth requesting.

**Watermark check:** every image was inspected at full resolution. No camera-brand watermarks (e.g. "TECNO Spark 7 Pro") were present. Manufacturer logos on the equipment (Felicity Solar, Firman) are part of the installations and were kept.

## Used on the website (26)

| Original (`WhatsApp Image 2026-12-04 at …`) | Website file | Notes |
| --- | --- | --- |
| 19.55.08 | felicity-dual-inverter-balcony.jpg | — |
| 19.55.18 | firman-hybrid-system-marble.jpg | — |
| 19.55.24 | felicity-dual-inverter-stairwell.jpg | Slight exposure lift |
| 19.55.38 (1) | felicity-dual-system-feature-wall.jpg | — |
| 19.55.38 (2) | felicity-inverter-battery-tower.jpg | — |
| 19.55.39 (2) | felicity-wall-battery-system.jpg | Slight exposure lift |
| 19.55.39 | felicity-inverter-closeup.jpg | Black strip on the right edge cropped off |
| 19.55.40 (1) | rooftop-array-boundary-wall.jpg | — |
| 19.55.40 (2) | multi-inverter-charge-controller-room.jpg | — |
| 19.55.40 (3) | felicity-inverter-battery-marble.jpg | — |
| 19.55.40 | rooftop-estate-array.jpg | — |
| 19.55.41 (1) | rooftop-blue-roof-skyline.jpg | Homepage hero |
| 19.55.41 (3) | rooftop-blue-roof-hillside.jpg | — |
| 19.55.42 (1) | rooftop-parapet-array.jpg | — |
| 19.55.42 (2) | firman-office-battery-bank.jpg | — |
| 19.55.42 (3) | rooftop-large-flat-array.jpg | Slight exposure lift |
| 19.55.42 | dual-inverter-battery-room.jpg | — |
| 19.55.43 (1) | rooftop-red-roof-array.jpg | **Camera geotag overlay removed by cropping.** The overlay (wind speed, time, date, coordinates) covered the bottom 23% over plain roof sheeting only; the full array is kept. |
| 19.55.43 (2) | rooftop-ridge-array.jpg | — |
| 19.55.44 (2) | rooftop-tiled-roof-array.jpg | — |
| 19.55.44 | felicity-hallway-wall-system.jpg | Dim hallway: exposure lifted. The dark patch on the wall is a real mark on the wall, not an edit. |
| 19.55.45 (1) | rooftop-courtyard-array.jpg | — |
| 19.55.45 (2) | rooftop-stone-coated-roof.jpg | — |
| 19.55.45 (3) | firman-hybrid-inverter-pair.jpg | Highest-resolution photo in the set |
| 19.55.45 | rooftop-courtyard-array-wide.jpg | — |
| 19.55.46 | rooftop-long-array.jpg | — |

## Not used (8 photos, 2 videos)

| Original | Reason |
| --- | --- |
| 19.55.38 | Near-duplicate of 19.55.24 (same stairwell installation) |
| 19.55.39 (1) | Low resolution (486 px wide) and motion blur |
| 19.55.39 (3) | Lower-resolution duplicate of 19.55.18 |
| 19.55.41 (2) | Low resolution (468 px wide) |
| 19.55.41 | Low resolution (468 px wide) |
| 19.55.43 | Low resolution (468 px wide) |
| 19.55.43 (3) | Upper half out of focus |
| 19.55.44 (1) | Near-duplicate of 19.55.42 (2) (same office installation) |
| Video 19.55.37 (9 s) | Shows a burnt or damaged panel. Possibly useful as a repair case study if the company wants that; please advise. |
| Video 19.55.38 (59 s) | Handheld, 358×642 px walkthrough of a blue-roof array; too low-quality for the site |

Higher-resolution versions of the excluded photos (taken from the phone rather than forwarded over WhatsApp, which compresses images) would allow them to be used.
