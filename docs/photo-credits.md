# Photograph credits

## The company's own photographs

Everything in `public/images/work/` was supplied by Real Power Backup Invention
Limited and shows the company's own installations. Originals are untouched; the
files in the repository are enhanced copies. See `docs/photo-audit.md`.

These remain the site's primary imagery: they show real work, for real clients,
and no stock library can substitute for that.

## Licensed stock photographs

Files in `public/images/stock/` were supplied by the client from
[Unsplash](https://unsplash.com) and are used under the
[Unsplash License](https://unsplash.com/license), which permits commercial use
without permission or payment. Attribution is not required, but is recorded here
as good practice.

| File | Photographer | Used on |
| --- | --- | --- |
| `aerial-array-rows.jpg` | Bernd Dittrich | Home page hero |
| `installer-drilling-panel.jpg` | Markus Spiske | Home — "How we work" |
| `control-cabinet.jpg` | Raymond Sime | Products — "Need help selecting" band |
| `distribution-gear.jpg` | Sergio Martins | Products & Solutions banner (cropped to exclude third-party branding) |
| `ground-array-sky.jpg` | Sasun Bughdaryan | About page banner |
| `array-rows-blue-sky.jpg` | American Public Power Association | Site-wide call-to-action band |
| `rooftop-array-sunset.jpg` | Nuno Marques | Contact page banner |
| `installer-fitting-panel.jpg` | Bill Mead | About — values, portrait column |
| `solar-farm-hillside.jpg` | Harisankar | Services — page banner |
| `panels-against-sky.jpg` | Benjamin Jopen | About — figures band |
| `linesmen-on-pylon.jpg` | Kris Tian | About — vision & mission, portrait column |

Each file in the repository is a cropped, resized and optimised copy. The
originals are not stored here.

Registered in `src/content/stock.ts`, with alt text, dimensions and credit.

## Adding more

1. Confirm the licence allows commercial use, and that attribution requirements
   can be met.
2. Crop and optimise it (see `scripts/prepare-images.py` for the house settings:
   long edge no more than ~2400px, JPEG quality 82, progressive).
3. Register it in `src/content/stock.ts` with descriptive alt text.
4. Add a row to the table above.

Do not add a photograph only to fill a space. If a section has nothing real to
show, it probably does not need a picture.
