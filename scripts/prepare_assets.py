from pathlib import Path
from collections import deque
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets"
OUT.mkdir(exist_ok=True)

# Remove only the connected background, keeping the character's dark outlines.
image = Image.open(ROOT / "our_charcter.jpg").convert("RGBA")
w, h = image.size
pixels = image.load()
visited = bytearray(w * h)
queue = deque()
# The gaps between the legs are enclosed by the ground shadows.
queue.extend(((455, 800), (1130, 800)))
for x in range(w):
    queue.extend(((x, 0), (x, h - 1)))
for y in range(h):
    queue.extend(((0, y), (w - 1, y)))
while queue:
    x, y = queue.popleft()
    i = y * w + x
    if visited[i]:
        continue
    visited[i] = 1
    r, g, b, a = pixels[x, y]
    if max(r, g, b) > 55:
        continue
    pixels[x, y] = (r, g, b, 0)
    for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
        if 0 <= nx < w and 0 <= ny < h and not visited[ny * w + nx]:
            queue.append((nx, ny))
for name, box in (
    ("bloom-wave", (100, 15, 660, 985)),
    ("bloom-celebrate", (815, 15, 1460, 985)),
):
    cropped = image.crop(box)
    # Keep all source pixels and smooth only the cutout's transparency edge.
    # Lossless exports avoid adding compression blocks to the supplied artwork.
    cropped.putalpha(cropped.getchannel("A").filter(ImageFilter.GaussianBlur(0.4)))
    cropped.save(OUT / f"{name}.webp", lossless=True, method=6)
    if name == "bloom-wave":
        # Conventional resampling for dense screens, not a generated redraw.
        high_density = cropped.resize((cropped.width * 2, cropped.height * 2), Image.Resampling.LANCZOS)
        high_density.save(OUT / f"{name}-hd.webp", lossless=True, method=6)

logo = Image.open(ROOT / "Bloom Logo" / "2.png").convert("RGBA").crop((48, 183, 445, 276))
for y in range(logo.height):
    for x in range(logo.width):
        r, g, b, a = logo.getpixel((x, y))
        # Retain the supplied mark, with a transparent background and brand ink.
        alpha = 255 - min(r, g, b)
        logo.putpixel((x, y), (47, 43, 57, alpha))
logo.save(OUT / "bloom-logo.png")
