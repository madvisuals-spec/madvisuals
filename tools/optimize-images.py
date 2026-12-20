#!/usr/bin/env python3
"""
MAD VISUALS — image optimiser.

Turns a photo or poster into the responsive WebP set the site uses and prints
the line to paste into js/projects.js.

    pip install pillow
    python3 tools/optimize-images.py "C:/Photos/night-ride.jpg" night-ride

Output:  assets/img/night-ride-480.webp, -960.webp, -1600.webp  (never upscaled)
"""
import os, sys
from PIL import Image, ImageOps, ImageStat

def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    src, name = sys.argv[1], sys.argv[2].lower().replace(' ', '-')
    out_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'img')
    os.makedirs(out_dir, exist_ok=True)
    im = ImageOps.exif_transpose(Image.open(src)).convert('RGB')
    w, h = im.size
    small = im.copy(); small.thumbnail((32, 32))
    r, g, b = (int(c * .55) for c in ImageStat.Stat(small).mean)
    widths = sorted({min(t, w) for t in (480, 960, 1600)})
    for t in widths:
        frame = im if t == w else im.resize((t, round(h * t / w)), Image.LANCZOS)
        frame.save(os.path.join(out_dir, f'{name}-{t}.webp'), 'WEBP', quality=78, method=6)
    print(f'Created {len(widths)} files in assets/img/. Paste this into CURATED in js/projects.js:\n')
    print("    { id: '%s', title: 'TITLE', category: 'photography', year: '2026', role: 'Photography'," % name)
    print("      description: 'One or two sentences.',")
    print("      cover: I('%s', %s, %d, %d, '#%02x%02x%02x') }," % (name, widths, w, h, r, g, b))

if __name__ == '__main__':
    main()
