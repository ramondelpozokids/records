# -*- coding: utf-8 -*-
"""Logo de canal en esquina. SUSCRÍBETE solo al cierre, pequeño, esquina."""
from __future__ import annotations

from functools import lru_cache
from pathlib import Path

from PIL import Image, ImageDraw

MARCA = Path(__file__).resolve().parent
SUSCRIBE = MARCA / "suscribete.png"
LOGO_KIDS = MARCA / "logo-kids.png"
if not LOGO_KIDS.exists():
    LOGO_KIDS = MARCA / "logo-kids.jpg"
END_SEC = 6.0


@lru_cache(maxsize=1)
def _src() -> Image.Image:
    return Image.open(SUSCRIBE).convert("RGBA")


def _fit(max_w: int) -> Image.Image:
    src = _src()
    if src.width <= max_w:
        return src
    nh = max(1, int(src.height * max_w / src.width))
    return src.resize((max_w, nh), Image.Resampling.LANCZOS)


@lru_cache(maxsize=1)
def _logo() -> Image.Image:
    return Image.open(LOGO_KIDS).convert("RGBA")


def paste_logo_kids(canvas: Image.Image, cierre: bool = False) -> None:
    """Siempre arriba a la izquierda, circular, visible."""
    if not LOGO_KIDS.exists():
        return
    W, H = canvas.size
    side = int(min(W, H) * 0.22)
    lg = _logo().resize((side, side), Image.Resampling.LANCZOS)
    if lg.mode != "RGBA":
        lg = lg.convert("RGBA")
    mask = Image.new("L", (side, side), 0)
    ImageDraw.Draw(mask).ellipse((1, 1, side - 2, side - 2), fill=255)
    canvas.paste(lg.convert("RGB"), (22, 22), mask)


def paste_suscribete(canvas: Image.Image, cierre: bool = False) -> None:
    if not cierre or not SUSCRIBE.exists():
        return
    W, H = canvas.size
    bar = _fit(max(280, int(W * 0.62)))
    x = (W - bar.width) // 2
    y = H - bar.height - 56
    rgba = canvas.convert("RGBA")
    rgba.paste(bar, (x, y), bar)
    canvas.paste(rgba.convert("RGB"))
