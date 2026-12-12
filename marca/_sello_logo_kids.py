# -*- coding: utf-8 -*-
"""Pone el logo de canal (esquina) en un MP4 ya montado."""
from __future__ import annotations

import subprocess
import sys
from pathlib import Path

FFMPEG = Path(r"C:\Users\X\Desktop\RAMÓN DEL POZO KIDS\_src_motor\ffmpeg.exe")
LOGO = Path(__file__).resolve().parent / "logo-kids.jpg"


def sello(src: Path) -> None:
    out = src.with_name(src.stem + "_lk.mp4")
    fc = "[1:v]scale=168:-1[lg];[0:v][lg]overlay=28:28[v]"
    cmd = [
        str(FFMPEG), "-y",
        "-i", str(src),
        "-i", str(LOGO),
        "-filter_complex", fc,
        "-map", "[v]", "-map", "0:a",
        "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "18", "-preset", "veryfast",
        "-c:a", "copy",
        "-movflags", "+faststart",
        str(out),
    ]
    print("Logo", src.name, flush=True)
    subprocess.check_call(cmd)
    out.replace(src)
    print("OK", src, flush=True)


if __name__ == "__main__":
    for p in sys.argv[1:]:
        sello(Path(p))
