"""Prépare une photo pour le site : crée les versions JPG et WebP, grande et mobile.

Usage (nécessite Pillow : pip install pillow) :
    python outils/optimiser_image.py ma_photo.jpg assets/img/projects/projet-kaya
Pour remplacer une image existante, réutilisez exactement son nom (sans extension).
"""
import sys
from PIL import Image, ImageOps

if len(sys.argv) != 3:
    sys.exit(__doc__)
source, target = sys.argv[1], sys.argv[2]
image = ImageOps.exif_transpose(Image.open(source)).convert("RGB")
for width, suffix in ((1200, ""), (600, "-600")):
    w = min(width, image.width)
    resized = image.resize((w, round(image.height * w / image.width)), Image.LANCZOS)
    resized.save(f"{target}{suffix}.jpg", quality=78, optimize=True, progressive=True)
    resized.save(f"{target}{suffix}.webp", quality=74, method=6)
print("Images créées :", target)
