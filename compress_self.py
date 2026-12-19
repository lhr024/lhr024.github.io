import os
from PIL import Image, ImageOps

d = "docs/photos/winter"
for f in sorted(os.listdir(d)):
    p = os.path.join(d, f)
    if not f.lower().endswith((".jpg", ".jpeg", ".png")):
        continue
    if not f.lower().startswith("p5"):  # only the P5 set (2026.12.19 snow photos)
        continue
    if not f.lower().endswith(".png"):  # skip the already-compressed P5-*.jpg
        continue
    before = os.path.getsize(p)
    im = Image.open(p)
    im.seek(0)  # MPO: primary frame
    im = ImageOps.exif_transpose(im)  # bake orientation
    if max(im.size) > 2560:
        im.thumbnail((2560, 2560), Image.LANCZOS)
    im = im.convert("RGB")
    # keep the exact original filename for JPEGs (Windows paths are
    # case-insensitive: writing "P1-1.jpg" over "P1-1.JPG" is the SAME file)
    # this batch is renumbered: P5-N.png -> P6-N.jpg, so it does not overwrite
    # the P5-1/2/3.jpg photos used by the 風にのって topic
    base = os.path.basename(p)
    base = "P6" + base[2:] if base.lower().startswith("p5") else base
    out = os.path.join(d, os.path.splitext(base)[0] + ".jpg")
    im.save(out + ".tmp", "JPEG", quality=85, optimize=True)  # EXIF stripped
    os.replace(out + ".tmp", out)
    if out != p:
        os.remove(p)
    print(f, "->", os.path.basename(out), im.size,
          f"{before/1e6:.1f}MB -> {os.path.getsize(out)/1e6:.1f}MB")
