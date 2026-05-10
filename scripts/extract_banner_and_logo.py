#!/usr/bin/env python3
"""
Extract from design/Locktopus Realtor Website/images/image7.png:
  - public/images/hero-beach-banner.png — full beach strip with logo region inpainted (no logo)
  - public/images/logo-locktopus.png — logo crop with edge-connected transparency

Run: ./.venv/bin/python scripts/extract_banner_and_logo.py

Setup: ./.venv/bin/pip install Pillow opencv-python-headless numpy
"""

from __future__ import annotations

import argparse
from collections import deque
from pathlib import Path

from PIL import Image


def inpaint_logo_band_cv2(im: Image.Image, left: int, right: int, radius: int = 12) -> Image.Image:
    import cv2  # type: ignore[import-untyped]
    import numpy as np

    rgb = np.asarray(im.convert("RGB"), dtype=np.uint8)
    bgr = rgb[:, :, ::-1].copy()
    h, w = bgr.shape[:2]
    if left <= 0 or right >= w or left >= right:
        raise ValueError(f"Invalid inpaint band: {(left, right)} for width {w}")
    mask = np.zeros((h, w), dtype=np.uint8)
    mask[:, left:right] = 255
    out_bgr = cv2.inpaint(bgr, mask, radius, cv2.INPAINT_TELEA)
    out_rgb = out_bgr[:, :, ::-1]
    return Image.fromarray(out_rgb)


def bounding_box_logo_region(
    im: Image.Image,
    x0: int,
    x1: int,
    sand_threshold: int = 38,
) -> tuple[int, int, int, int]:
    """
    Return PIL crop box (left, upper, right, lower) with lower/right exclusive.
    """
    rgb = im.convert("RGB")
    w, h = rgb.size
    px = rgb.load()
    xs = range(max(0, x0), min(w, x1))
    ys = range(h)
    samples = [px[x, y][:3] for y in ys for x in xs]

    def median(vals: list[int]) -> int:
        s = sorted(vals)
        return s[len(s) // 2]

    mr = median([s[0] for s in samples])
    mg = median([s[1] for s in samples])
    mb = median([s[2] for s in samples])

    def is_sand(r: int, g: int, b: int) -> bool:
        return (
            abs(r - mr) <= sand_threshold
            and abs(g - mg) <= sand_threshold
            and abs(b - mb) <= sand_threshold
        )

    min_x, min_y = w, h
    max_x, max_y = -1, -1
    found = False
    for y in ys:
        for x in xs:
            r, g, b = px[x, y][:3]
            if not is_sand(r, g, b):
                found = True
                min_x = min(min_x, x)
                max_x = max(max_x, x)
                min_y = min(min_y, y)
                max_y = max(max_y, y)

    if not found:
        pad_w, pad_h = 620, 122
        l = (w - pad_w) // 2
        t = max(0, (h - pad_h) // 2 - 2)
        return (l, t, l + pad_w, t + pad_h)

    pad = 8
    left = max(0, min_x - pad)
    top = max(0, min_y - pad)
    right = min(w, max_x + pad + 1)
    bottom = min(h, max_y + pad + 1)
    return (left, top, right, bottom)


def transparent_edge_background(im: Image.Image, tol: int = 48) -> Image.Image:
    """BFS from border: pixels close to the mean border color become transparent."""
    rgba = im.convert("RGBA")
    w, h = rgba.size
    px = rgba.load()

    border: list[tuple[int, int]] = []
    for x in range(w):
        border.append((x, 0))
        border.append((x, h - 1))
    for y in range(h):
        border.append((0, y))
        border.append((w - 1, y))

    rs = [px[x, y][0] for x, y in border]
    gs = [px[x, y][1] for x, y in border]
    bs = [px[x, y][2] for x, y in border]
    br = sum(rs) // len(rs)
    bg = sum(gs) // len(gs)
    bb = sum(bs) // len(bs)

    def near_bg(r: int, g: int, b: int) -> bool:
        return abs(r - br) <= tol and abs(g - bg) <= tol and abs(b - bb) <= tol

    seen: set[tuple[int, int]] = set()
    q: deque[tuple[int, int]] = deque()
    for x, y in border:
        if near_bg(px[x, y][0], px[x, y][1], px[x, y][2]):
            q.append((x, y))
            seen.add((x, y))

    for x, y in border:
        if not near_bg(px[x, y][0], px[x, y][1], px[x, y][2]):
            seen.add((x, y))

    nbrs = ((-1, 0), (1, 0), (0, -1), (0, 1))
    while q:
        x, y = q.popleft()
        r, g, b, _ = px[x, y]
        if not near_bg(r, g, b):
            continue
        px[x, y] = (r, g, b, 0)
        for dx, dy in nbrs:
            nx, ny = x + dx, y + dy
            if 0 <= nx < w and 0 <= ny < h and (nx, ny) not in seen:
                seen.add((nx, ny))
                nr, ng, nb = px[nx, ny][:3]
                if near_bg(nr, ng, nb):
                    q.append((nx, ny))

    return rgba


def main() -> None:
    repo = Path(__file__).resolve().parents[1]
    src = repo / "design/Locktopus Realtor Website/images/image7.png"
    out_banner = repo / "public/images/hero-beach-banner.png"
    out_logo = repo / "public/images/logo-locktopus.png"

    parser = argparse.ArgumentParser()
    parser.add_argument("--banner-top", type=int, default=108)
    parser.add_argument("--banner-h", type=int, default=135)
    parser.add_argument(
        "--detect-band",
        type=float,
        nargs=2,
        metavar=("X0_RATIO", "X1_RATIO"),
        default=(0.41, 0.59),
        help="Fractions of banner width between 0 and 1 used to locate the logo (narrows sideways clutter).",
    )
    args = parser.parse_args()

    if not src.is_file():
        raise SystemExit(f"Missing source: {src}")

    full = Image.open(src).convert("RGB")
    W, H = full.size
    top = args.banner_top
    bh = args.banner_h
    bottom = min(H, top + bh)
    banner = full.crop((0, top, W, bottom))
    bw = banner.width

    x0_ratio, x1_ratio = args.detect_band
    band_x0 = max(1, min(bw - 2, int(bw * x0_ratio)))
    band_x1 = max(band_x0 + 1, min(bw - 1, int(bw * x1_ratio)))
    left, upper, right, lower = bounding_box_logo_region(banner, band_x0, band_x1)
    lw = right - left

    if lw < 32 or lw > bw - 4:
        raise RuntimeError(f"Unexpected logo band width={lw}px (bw={bw})")

    patched = inpaint_logo_band_cv2(banner, left, right, radius=12)
    out_banner.parent.mkdir(parents=True, exist_ok=True)
    patched.save(out_banner, optimize=True)

    logo_rgb = banner.crop((left, upper, right, lower))
    logo_rgba = transparent_edge_background(logo_rgb, tol=50)
    alpha = logo_rgba.split()[3]
    bbox = alpha.getbbox()
    if bbox:
        logo_rgba = logo_rgba.crop(bbox)

    logo_rgba.save(out_logo, optimize=True)

    print("Wrote", out_banner)
    print("Wrote", out_logo)
    print(f"Logo region (left..right excl)=({left}..{right}) width={lw}px (detect band {x0_ratio:.2f}–{x1_ratio:.2f})")


if __name__ == "__main__":
    main()
