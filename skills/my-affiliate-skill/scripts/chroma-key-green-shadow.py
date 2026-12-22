#!/usr/bin/env python3
"""Chroma-key plain-green product shots, KEEPING the baked-in shadow.

Current production method (approved 2026-12-22):
  1. Generate each product shot on a PLAIN GREEN background with the
     product's own soft contact shadow baked into the image.
  2. Run this script: chroma key removes ONLY the plain green; the
     baked-in shadow is preserved as semi-transparent dark pixels.
  3. Composite the transparent PNG over the plain light-blue video
     background `#92E0FD`. Do NOT add a template `drop-shadow` — the
     baked-in shadow is the only shadow (stacking both creates a black
     blotch under the product).
  4. QC: zoom under the product — no black/dark artifacts, no green
     fringe, shadow soft and natural.

How it works:
  - Key color is sampled from the image border (median border color).
  - Green-dominant pixels connected to the border (plus large enclosed
    green areas, e.g. inside a strap loop) are keyable background.
    Small enclosed green details of the product itself (e.g. a light-
    green button charm) are not border-connected and stay opaque.
  - In the keyable region, alpha is derived from how far the pixel's
    green dominance falls below the pure key color: pure green ->
    alpha 0, shadow (darker green) -> partial alpha with unmixed dark
    color, product -> alpha 1. A dead zone near pure green keeps
    background noise fully removed.
  - Edge/shadow pixels are despilled (green capped near max(r, b)) so
    no green fringe remains, and alpha is lightly blurred for a clean
    anti-aliased edge.

Usage:
  python3 scripts/chroma-key-green-shadow.py <input-dir> <output-dir>

Processes every image (png/jpg/jpeg/webp) in <input-dir> and writes a
transparent RGBA PNG with the same base name into <output-dir>,
preserving the original image size (no cropping, scaling, or
alignment). Prints a per-file summary: size, alpha bounding box,
semi-transparent shadow pixel count, and remaining strong-green
visible pixel count (should be ~0 outside genuine green product
details).

Dependencies: numpy, Pillow, scipy
  pip install numpy Pillow scipy
"""
import os
import sys

try:
    import numpy as np
    from PIL import Image, ImageFilter
    from scipy import ndimage
except ImportError as exc:
    sys.stderr.write(
        "ERROR: missing dependency (%s).\n"
        "This script requires numpy, Pillow, and scipy.\n"
        "Install them with:  pip install numpy Pillow scipy\n" % exc.name
    )
    sys.exit(2)

IMAGE_EXTS = {".png", ".jpg", ".jpeg", ".webp"}
# Enclosed green clusters larger than this are background (e.g. inside a
# strap loop); smaller ones are product detail and stay opaque.
BIG_ENCLOSED_GREEN_PX = 300


def key_image(path):
    """Return an RGBA PIL Image with plain green keyed out, shadow kept."""
    im = Image.open(path).convert("RGB")
    a = np.asarray(im).astype(np.float32)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]

    # Key color = median border color.
    border_px = np.concatenate([a[0], a[-1], a[:, 0], a[:, -1]])
    key_col = np.median(border_px, axis=0)
    d_key = key_col[1] - max(key_col[0], key_col[2])
    if d_key <= 25:
        raise ValueError(
            "border is not plain green (median border RGB %s); "
            "generate the shot on a plain green background first"
            % (key_col.astype(int).tolist(),)
        )
    dominance = g - np.maximum(r, b)

    candidate = dominance > 25
    labels, n = ndimage.label(candidate)
    border_labels = np.unique(np.concatenate([
        labels[0, :], labels[-1, :], labels[:, 0], labels[:, -1]
    ]))
    border_labels = border_labels[border_labels != 0]
    keyable = np.isin(labels, border_labels)
    # Large enclosed green areas are background too; small enclosed
    # green details belong to the product and stay opaque.
    if n:
        sizes = ndimage.sum(np.ones_like(labels), labels, range(1, n + 1))
        big = [i + 1 for i, s in enumerate(sizes) if s > BIG_ENCLOSED_GREEN_PX]
        keyable = keyable | np.isin(labels, big)

    # Alpha in keyable region from green-dominance deficit vs pure key.
    # Dead zone near pure green so background noise stays fully removed.
    ratio = dominance / d_key
    alpha_key = np.clip((0.94 - ratio) / 0.94, 0, 1)
    alpha = np.where(keyable, alpha_key, 1.0)

    # Unmix foreground color where semi-transparent (the shadow).
    rgb = a.copy()
    semi = keyable & (alpha > 0.01) & (alpha < 0.99)
    for c in range(3):
        rgb[..., c] = np.where(
            semi,
            (a[..., c] - (1 - alpha) * key_col[c]) / np.maximum(alpha, 0.01),
            rgb[..., c],
        )
    rgb = np.clip(rgb, 0, 255)

    # Despill shadow + edge: cap green at max(r, b) + 8 where keyed or
    # near the keyed edge, so no green fringe survives.
    dist = ndimage.distance_transform_edt(~keyable)
    despill = semi | ((dist <= 4) & (alpha > 0))
    cap = np.maximum(rgb[..., 0], rgb[..., 2]) + 8
    rgb[..., 1] = np.where(despill, np.minimum(rgb[..., 1], cap), rgb[..., 1])

    alpha_img = Image.fromarray((alpha * 255).astype(np.uint8))
    alpha_img = alpha_img.filter(ImageFilter.GaussianBlur(0.8))
    rgba = np.dstack([rgb.astype(np.uint8), np.asarray(alpha_img)])
    return Image.fromarray(rgba, "RGBA")


def summarize(name, img):
    arr = np.asarray(img).astype(np.int16)
    alpha = arr[..., 3]
    visible = alpha > 128
    strong_green = int(
        (visible & ((arr[..., 1] - np.maximum(arr[..., 0], arr[..., 2])) > 45)).sum()
    )
    semi_px = int(((alpha > 12) & (alpha <= 200)).sum())
    print(
        "%s  size=%dx%d  alpha-bbox=%s  shadow-semi-px=%d  strong-green-visible-px=%d"
        % (name, img.width, img.height, img.getchannel("A").getbbox(),
           semi_px, strong_green)
    )


def main(argv):
    if len(argv) != 3:
        sys.stderr.write(
            "Usage: python3 scripts/chroma-key-green-shadow.py "
            "<input-dir> <output-dir>\n"
        )
        return 2
    input_dir, output_dir = argv[1], argv[2]
    if not os.path.isdir(input_dir):
        sys.stderr.write("ERROR: input dir not found: %s\n" % input_dir)
        return 2
    names = sorted(
        f for f in os.listdir(input_dir)
        if os.path.splitext(f)[1].lower() in IMAGE_EXTS
        and os.path.isfile(os.path.join(input_dir, f))
    )
    if not names:
        sys.stderr.write(
            "ERROR: no images (png/jpg/jpeg/webp) found in %s\n" % input_dir
        )
        return 2
    os.makedirs(output_dir, exist_ok=True)

    failures = 0
    for name in names:
        out_name = os.path.splitext(name)[0] + ".png"
        try:
            cut = key_image(os.path.join(input_dir, name))
        except Exception as exc:  # keep processing the rest of the batch
            failures += 1
            sys.stderr.write("FAILED %s: %s\n" % (name, exc))
            continue
        cut.save(os.path.join(output_dir, out_name))
        summarize(out_name, cut)
    print("Done: %d/%d image(s) keyed -> %s"
          % (len(names) - failures, len(names), output_dir))
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
