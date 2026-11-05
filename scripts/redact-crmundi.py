#!/usr/bin/env python3
"""
Redact private data from the CRMundi production screenshots before they are published.

The originals are real production screens and must never be committed. This script reads
  <dir>/crmundi-{chat,selfbooking,gerente}-original.png
and writes
  <dir>/crmundi-{chat,selfbooking,gerente}-redacted.png

Usage (Pillow only, in a throwaway venv, never as a project dependency):
  python3 -m venv /tmp/redact-venv && /tmp/redact-venv/bin/pip install pillow
  /tmp/redact-venv/bin/python scripts/redact-crmundi.py ../portfolio-wt/incoming

Boxes are (x0, y0, x1, y1) in ORIGINAL pixel coordinates (screens are ~2930x1660).
  blur: strong Gaussian blur, so the area keeps its shape but no text is legible.
  box:  solid rounded box filled with the colour sampled at `sample` (for short values
        on flat backgrounds, where a blur of a tiny area could still hint at the digits).
Always re-check the outputs at full size after changing coordinates.
"""
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter

BLUR_RADIUS = 18
BLUR_PASSES = 2

# Tenant code under the CRMundi logo (top-left), same position on all three screens.
TENANT = ('blur', (288, 42, 440, 66))

REDACTIONS = {
    'chat': [
        TENANT,
        # Conversation list: avatars, contact names, message previews, tags, phones, badges.
        ('blur', (436, 700, 1052, 1662)),
        # Open conversation header: group avatar, group name and tag chip.
        ('blur', (1078, 92, 1625, 142)),
        ('blur', (1078, 92, 1160, 196)),
        # Message bubbles: sender names, quoted replies and message text.
        ('blur', (1108, 180, 2178, 302)),
        ('blur', (1108, 334, 2178, 628)),
        ('blur', (1108, 698, 1528, 884)),
        ('blur', (1108, 952, 2178, 1204)),
    ],
    'selfbooking': [
        TENANT,
        # Columns from the first data row down: emission codes (SB-...), flight numbers,
        # values (R$), passengers and clients.
        ('blur', (488, 588, 694, 1660)),
        ('blur', (966, 588, 1156, 1660)),
        ('blur', (1828, 680, 2074, 1660)),
        ('blur', (2076, 680, 2236, 1660)),
        ('blur', (2238, 680, 2516, 1660)),
    ],
    'gerente': [
        TENANT,
        # Counts in "O que merece atenção hoje" (1, 67, 407, 15) on the light-grey bubble.
        ('box', (530, 440, 552, 463), (430, 430)),
        ('box', (530, 469, 564, 493), (430, 430)),
        ('box', (551, 499, 601, 524), (430, 430)),
        ('box', (530, 529, 564, 554), (430, 430)),
        # Receivables answer: R$ / US$ amounts.
        ('box', (674, 711, 1014, 746), (430, 690)),
        # DRE table values visible behind the assistant panel.
        ('blur', (2536, 866, 2706, 1546)),
    ],
}


def blur(im: Image.Image, rect: tuple[int, int, int, int]) -> None:
    x0, y0, x1, y1 = rect
    pad = BLUR_RADIUS * 2
    outer = (max(x0 - pad, 0), max(y0 - pad, 0), min(x1 + pad, im.width), min(y1 + pad, im.height))
    region = im.crop(outer)
    for _ in range(BLUR_PASSES):
        region = region.filter(ImageFilter.GaussianBlur(BLUR_RADIUS))
    inner = region.crop((x0 - outer[0], y0 - outer[1], x1 - outer[0], y1 - outer[1]))
    im.paste(inner, (x0, y0))


def box(im: Image.Image, rect: tuple[int, int, int, int], sample: tuple[int, int]) -> None:
    colour = im.getpixel(sample)
    # Slightly darker than the surface so the redaction reads as intentional.
    fill = tuple(max(c - 18, 0) for c in colour[:3])
    ImageDraw.Draw(im).rounded_rectangle(rect, radius=8, fill=fill)


def main() -> None:
    if len(sys.argv) != 2:
        sys.exit('usage: redact-crmundi.py <dir with crmundi-*-original.png>')
    folder = Path(sys.argv[1])
    for name, ops in REDACTIONS.items():
        src = folder / f'crmundi-{name}-original.png'
        out = folder / f'crmundi-{name}-redacted.png'
        im = Image.open(src).convert('RGB')
        for op in ops:
            if op[0] == 'blur':
                blur(im, op[1])
            else:
                box(im, op[1], op[2])
        im.save(out, optimize=True)
        print(f'{out} ({im.width}x{im.height}, {len(ops)} redactions)')


if __name__ == '__main__':
    main()
