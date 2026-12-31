#!/usr/bin/env python3
"""Key solid green or magenta while preserving baked-in contact shadows.
Use --key-color auto (default), green, or magenta. Supply --mask-dir
with a grayscale <stem>.png matte for each complex shot instead of keying.
White keeps the foreground, black removes the screen. Include shadows in the matte.

--key-color white is a rescue mode for photos already made on a white background,
or for transparent PNGs that kept a white/gray patch around the shadow. It is never
chosen by auto. Not for white, cream, or gray products: reshoot those on green.
"""
import argparse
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


def _step(lo, hi, x):
    t = np.clip((x - lo) / np.maximum(hi - lo, 1e-6), 0, 1)
    return t * t * (3 - 2 * t)


def key_white(path, holes=False):
    """Turn a white background, and the gray shadow on it, into real transparency."""
    im = Image.open(path).convert("RGBA")
    white = Image.new("RGBA", im.size, (255, 255, 255, 255))
    a = np.asarray(Image.alpha_composite(white, im).convert("RGB")).astype(np.float32)
    border = np.concatenate([a[0], a[-1], a[:, 0], a[:, -1]])
    key_col = np.median(border, axis=0)
    if key_col.min() < 222 or np.ptp(key_col) > 12 or np.mean(np.max(abs(border - key_col), axis=1) < 24) < 0.85:
        raise ValueError(f"Expected a uniform white border, got {key_col.tolist()}")
    f = np.clip(a / key_col, 0, 1)
    top, light = f.max(-1), f @ np.array([0.2126, 0.7152, 0.0722], np.float32)
    sat = (top - f.min(-1)) / np.maximum(top, 1 / 255)
    # A shadow on white is gray. Only its dark part may carry a tint bounced off the product.
    limit = 0.07 + 0.35 * (1 - light)
    labels, _ = ndimage.label((sat < limit * 1.3) & (light > 0.3))
    edge = np.unique(np.concatenate([labels[0], labels[-1], labels[:, 0], labels[:, -1]]))
    outer = np.isin(labels, edge[edge != 0])
    # White areas enclosed by the product: a gap to open, or a real white label to keep.
    inner, n = ndimage.label(~outer & (labels > 0) & (light > 0.96))
    size = ndimage.sum(inner > 0, inner, range(1, n + 1)) if n else []
    enclosed = [i + 1 for i, s in enumerate(size) if s > BIG_ENCLOSED_GREEN_PX]
    if holes and enclosed:
        outer |= np.isin(labels, np.unique(labels[np.isin(inner, enclosed)]))
    product = ndimage.binary_opening(~outer, iterations=1)
    if product.sum() < 0.01 * product.size:
        raise ValueError("No clear subject on white. Reshoot on green or supply a matte.")
    gray = outer & (light < 0.93)
    share = float(gray.sum() / product.sum())
    if share > 0.6:
        raise ValueError(f"Too much gray outside the subject ({share:.0%}). The product is probably white, cream, or gray. Reshoot on green.")
    # A bad cutout ends in the middle of its shadow. Fade from the gray found at that cut.
    start = 0.97
    hollow = np.asarray(im)[..., 3] < 20
    if hollow.any():
        cut = ndimage.binary_dilation(hollow, iterations=4) & ~ndimage.binary_dilation(hollow, iterations=1) & outer & (light > 0.7)
        if cut.sum() > 50:
            start = min(start, float(np.percentile(light[cut], 25)))
    shadow = np.clip((start - light) / start, 0, 1)
    solid = np.where(outer, _step(limit * 0.8, limit * 1.3, sat), 1.0)
    rgb = f.copy()
    # Unmix the 1-3 px rim where the product is blended with white.
    core = ndimage.binary_erosion(product, iterations=3)
    if core.any():
        rim = ~core & ndimage.binary_dilation(core, iterations=5) & ndimage.binary_dilation(outer, iterations=3) & (solid > 0.02)
        far = outer & ~ndimage.binary_dilation(~outer, iterations=2)
        ci = ndimage.distance_transform_edt(~core, return_distances=False, return_indices=True)
        fi = ndimage.distance_transform_edt(~far, return_distances=False, return_indices=True)
        fore, back = f[ci[0], ci[1]], f[fi[0], fi[1]]
        gap = fore - back
        size = (gap ** 2).sum(-1)
        mix = np.clip(((f - back) * gap).sum(-1) / np.maximum(size, 1e-6), 0, 1)
        use = rim & (size > 0.03) & (mix < 0.92)
        solid = np.where(use, np.minimum(solid, mix), solid)
        rgb = np.where(use[..., None], fore, rgb)
        shadow = np.where(use, shadow[fi[0], fi[1]], shadow)
    alpha = solid + (1 - solid) * shadow
    rgb = rgb * (solid / np.maximum(alpha, 1e-3))[..., None] * key_col
    out = np.dstack([np.clip(rgb, 0, 255), alpha * 255])
    result = Image.fromarray((out + 0.5).astype(np.uint8))
    result.info["white"] = 0 if holes else len(enclosed)
    return result


def key_image(path, color="auto", mask=None, holes=False):
    """Return an RGBA PIL Image with plain green keyed out, shadow kept."""
    im = Image.open(path).convert("RGB")
    if mask:
        matte = Image.open(mask).convert("L")
        if matte.size != im.size or matte.getextrema() == (0, 0):
            raise ValueError("Invalid matte")
        im.putalpha(matte)
        return im
    if color == "white":
        return key_white(path, holes)
    a = np.asarray(im).astype(np.float32)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]

    # Key color = median border color.
    border_px = np.concatenate([a[0], a[-1], a[:, 0], a[:, -1]])
    key_col = np.median(border_px, axis=0)
    scores = {"green": key_col[1] - max(key_col[0], key_col[2]),
              "magenta": min(key_col[0], key_col[2]) - key_col[1]}
    if key_col.min() > 222 and np.ptp(key_col) <= 12:
        raise ValueError("White background. Reshoot on green #00FF00. If that is impossible and the product is not white, cream, or gray, use --key-color white.")
    if color == "auto":
        color = max(scores, key=scores.get)
    d_key = scores[color]
    if d_key <= 25 or np.mean(np.max(abs(border_px-key_col), axis=1)<40)<0.85:
        raise ValueError(f"Expected uniform {color} border, got {key_col.tolist()}")
    dominance = g - np.maximum(r, b) if color=="green" else np.minimum(r, b)-g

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

    # Spread foreground RGB behind the soft matte to avoid a colored rim.
    if not np.any(alpha >= 0.90):
        raise ValueError("No opaque subject. Change key color or supply a matte.")
    if color == "green":
        rgb[..., 1][semi] = np.minimum(rgb[..., 1], np.maximum(rgb[..., 0],rgb[..., 2])+8)[semi]
    else:
        spill = np.maximum(0, np.minimum(rgb[...,0],rgb[...,2])-rgb[...,1]-8)
        for c in (0, 2):
            rgb[...,c][semi] -= spill[semi]
    edge = (alpha<=0.01) & ndimage.binary_dilation(alpha>0.01, iterations=3)
    if np.any(edge):
        ids = ndimage.distance_transform_edt(alpha<=0.01, return_distances=False, return_indices=True)
        rgb[edge] = rgb[ids[0][edge], ids[1][edge]]
    alpha_img = Image.fromarray((alpha * 255).astype(np.uint8))
    alpha_img = alpha_img.filter(ImageFilter.GaussianBlur(0.8))
    rgba = np.dstack([rgb.astype(np.uint8), np.asarray(alpha_img)])
    result = Image.fromarray(rgba)
    result.info["screen"] = color
    return result


def summarize(name, img):
    arr = np.asarray(img).astype(np.int16)
    alpha = arr[..., 3]
    visible = alpha > 128
    if img.info.get("screen") == "magenta":
        score = np.minimum(arr[..., 0], arr[..., 2]) - arr[..., 1]
    else:
        score = arr[..., 1] - np.maximum(arr[..., 0], arr[..., 2])
    spill = int((visible & (score > 45)).sum()) if img.info.get("screen") else 0
    fraction = spill/max(1, int(visible.sum()))
    if fraction>0.001:
        print("REVIEW: residual key color exceeds 0.1% of visible area", file=sys.stderr)
    if "white" in img.info:
        print("REVIEW: %s was cut from white. Compare edges, white labels, and holes with the original." % name, file=sys.stderr)
        if img.info["white"]:
            print("REVIEW: %s keeps %d enclosed white area(s). If they are gaps, not labels, rerun with --open-holes." % (name, img.info["white"]), file=sys.stderr)
    semi_px = int(((alpha > 12) & (alpha <= 200)).sum())
    print(
        "%s  size=%dx%d  alpha-bbox=%s  shadow-semi-px=%d  key-color-visible-px=%d"
        % (name, img.width, img.height, img.getchannel("A").getbbox(),
           semi_px, spill)
    )


def main(argv):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("input_dir")
    parser.add_argument("output_dir")
    parser.add_argument("--key-color", choices=["auto", "green", "magenta", "white"], default="auto")
    parser.add_argument("--mask-dir")
    parser.add_argument("--open-holes", action="store_true", help="white mode: open enclosed white gaps, for example inside a bag handle")
    args = parser.parse_args(argv[1:])
    input_dir, output_dir = args.input_dir, args.output_dir
    if os.path.realpath(input_dir)==os.path.realpath(output_dir):
        parser.error("Use a separate output directory")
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

    if len({os.path.splitext(f)[0].casefold() for f in names})!=len(names):
        parser.error("Duplicate image stem")
    failures = 0
    for name in names:
        out_name = os.path.splitext(name)[0] + ".png"
        try:
            cut = key_image(os.path.join(input_dir, name), args.key_color,
                            os.path.join(args.mask_dir, out_name) if args.mask_dir else None, args.open_holes)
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
