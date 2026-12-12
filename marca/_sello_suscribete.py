# -*- coding: utf-8 -*-
"""SUSCRÍBETE solo en los últimos 4 s, pequeño, esquina inferior derecha."""
from __future__ import annotations

import subprocess
import sys
from pathlib import Path

FFMPEG = Path(r"C:\Users\X\Desktop\RAMÓN DEL POZO KIDS\_src_motor\ffmpeg.exe")
BAR = Path(__file__).resolve().parent / "suscribete.png"
END = 4.0


def duration(path: Path) -> float:
    out = subprocess.run(
        [str(FFMPEG), "-hide_banner", "-i", str(path)],
        capture_output=True,
        text=True,
        errors="replace",
    )
    for line in (out.stderr or "").splitlines():
        if "Duration:" in line:
            hms = line.split("Duration:")[1].split(",")[0].strip()
            h, m, s = hms.split(":")
            return int(h) * 3600 + int(m) * 60 + float(s)
    raise RuntimeError("sin duración")


def sello(src: Path) -> Path:
    dur = duration(src)
    t0 = max(0.0, dur - END)
    out = src.with_name(src.stem + "_suscribete.mp4")
    fc = (
        f"[1:v]scale=280:-1[bar];"
        f"[0:v][bar]overlay=x=W-w-28:y=H-h-28:enable='gte(t,{t0:.3f})'[v]"
    )
    cmd = [
        str(FFMPEG), "-y",
        "-i", str(src),
        "-i", str(BAR),
        "-filter_complex", fc,
        "-map", "[v]", "-map", "0:a",
        "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "18", "-preset", "veryfast",
        "-c:a", "copy",
        "-movflags", "+faststart",
        str(out),
    ]
    print("Sello cierre", src.name, flush=True)
    subprocess.check_call(cmd)
    out.replace(src)
    print("OK", src, flush=True)
    return src


if __name__ == "__main__":
    for p in sys.argv[1:]:
        sello(Path(p))
