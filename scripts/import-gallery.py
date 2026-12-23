#!/usr/bin/env python3
"""Import customer-provided machining photos from a 7z archive extracted by Actions."""
from pathlib import Path
from PIL import Image, ImageOps
import re
import sys

source = Path(sys.argv[1] if len(sys.argv) > 1 else ".photo-import")
files = sorted(path for path in source.rglob("*") if path.is_file() and path.suffix.lower() in (".jpg", ".jpeg", ".png", ".webp"))
if not files:
    print("No photographs present in extracted archive; nothing to import.")
    sys.exit(0)
if len(files) > 250:
    raise SystemExit("Too many images: limit 250.")

destination = Path("assets/aksa-photos")
thumbs = destination / "thumbs"
thumbs.mkdir(parents=True, exist_ok=True)
count = 0

for path in files:
    if path.stat().st_size > 25_000_000:
        print("Skipping image above 25 MB:", path.name)
        continue
    match = re.search(r"(\d{4})$", path.stem)
    if not match:
        print("Skipping unexpected filename:", path.name)
        continue
    photo_id = match.group(1)
    with Image.open(path) as source_img:
        image = ImageOps.exif_transpose(source_img).convert("RGB")
        if image.width * image.height > 50_000_000:
            print("Skipping oversized dimensions:", path.name)
            continue
        full = image.copy()
        full.thumbnail((1250, 950), Image.Resampling.LANCZOS)
        full.save(destination / f"photo-{photo_id}.webp", "WEBP", quality=78, method=6)
        preview = image.copy()
        preview.thumbnail((540, 400), Image.Resampling.LANCZOS)
        preview.save(thumbs / f"photo-{photo_id}.webp", "WEBP", quality=65, method=6)
        count += 1

if count:
    home = Path("index.html")
    if home.exists():
        text = home.read_text(encoding="utf-8")
        target = '<a href="#machine-showcase">Machines</a>'
        replacement = target + '\n      <a href="gallery.html">Real Photos</a>'
        if 'href="gallery.html"' not in text and target in text:
            home.write_text(text.replace(target, replacement, 1), encoding="utf-8")
    print(f"Imported {count} real workshop photos and thumbnails.")
else:
    print("No eligible image files were imported.")
