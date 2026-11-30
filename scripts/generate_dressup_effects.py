from __future__ import annotations

import math
from pathlib import Path

from PIL import Image, ImageDraw


ROOT = Path(__file__).resolve().parents[1]
OUTPUT_DIR = ROOT / "images"
FRAME_COUNT = 18
PALETTE = [
    (0, 0, 0),
    (255, 255, 255),
    (255, 220, 104),
    (118, 224, 255),
    (255, 124, 177),
    (91, 112, 225),
    (169, 250, 225),
    (255, 158, 107),
    (215, 184, 255),
    (255, 245, 174),
    (190, 246, 255),
    (255, 194, 220),
    (220, 211, 255),
] + [(0, 0, 0)] * 243
FLAT_PALETTE = [channel for color in PALETTE for channel in color]


def new_frame(size: tuple[int, int]) -> Image.Image:
    frame = Image.new("P", size, 0)
    frame.putpalette(FLAT_PALETTE)
    return frame


def sparkle(draw: ImageDraw.ImageDraw, x: float, y: float, radius: int, color: int) -> None:
    if radius < 2:
        return
    draw.polygon(
        [(x, y - radius), (x + radius * 0.3, y - radius * 0.3), (x + radius, y),
         (x + radius * 0.3, y + radius * 0.3), (x, y + radius),
         (x - radius * 0.3, y + radius * 0.3), (x - radius, y),
         (x - radius * 0.3, y - radius * 0.3)],
        fill=color,
    )
    ray = radius + max(3, radius // 2)
    draw.line((x, y - ray, x, y + ray), fill=9, width=1)
    draw.line((x - ray, y, x + ray, y), fill=9, width=1)
    draw.ellipse((x - 2, y - 2, x + 2, y + 2), fill=1)


def gem(draw: ImageDraw.ImageDraw, x: float, y: float, size: int, color: int) -> None:
    draw.polygon(
        [(x, y - size), (x + size, y - size * 0.25), (x + size * 0.65, y + size),
         (x, y + size * 1.35), (x - size * 0.65, y + size), (x - size, y - size * 0.25)],
        fill=color,
        outline=5,
    )
    draw.polygon([(x - size * 0.45, y - size * 0.15), (x, y - size * 0.7),
                  (x + size * 0.25, y - size * 0.1), (x, y + size * 0.35)], fill=1)


def feather_mote(draw: ImageDraw.ImageDraw, x: float, y: float, flip: int = 1, scale: float = 1) -> None:
    points = [
        (x, y + 9 * scale),
        (x - 4 * flip * scale, y + 3 * scale),
        (x - 3 * flip * scale, y - 6 * scale),
        (x + 2 * flip * scale, y - 12 * scale),
        (x + 5 * flip * scale, y - 3 * scale),
        (x + 3 * flip * scale, y + 5 * scale),
    ]
    draw.polygon(points, fill=6, outline=3)
    draw.line((x, y + 8 * scale, x + 2 * flip * scale, y - 10 * scale), fill=1, width=2)


def orbit_arc(
    draw: ImageDraw.ImageDraw,
    center_y: int,
    radius_x: int,
    radius_y: int,
    phase: float,
    color: int,
    width: int,
) -> None:
    start = math.degrees(phase) % 360
    bounds = (120 - radius_x, center_y - radius_y, 120 + radius_x, center_y + radius_y)
    draw.arc(bounds, start=start - 42, end=start + 58, fill=color, width=width)


def comet(draw: ImageDraw.ImageDraw, x: float, y: float, phase: float, color: int) -> None:
    tail = 15
    tail_x = x - math.cos(phase) * tail
    tail_y = y - math.sin(phase) * tail
    draw.line((tail_x, tail_y, x, y), fill=10, width=3)
    draw.ellipse((x - 4, y - 4, x + 4, y + 4), fill=color, outline=1, width=1)
    draw.ellipse((x - 1, y - 1, x + 1, y + 1), fill=1)


def effect_frames(kind: str, tier: str) -> list[Image.Image]:
    size = (240, 150) if kind == "hat" else (240, 100)
    base_points = (
        [(27, 35), (211, 42), (190, 108), (48, 113), (120, 19), (222, 86), (82, 39), (160, 35)]
        if kind == "hat"
        else [(20, 22), (220, 21), (42, 76), (198, 74), (120, 14), (227, 52), (78, 24), (163, 22)]
    )
    active_count = {"rare": 5, "epic": 6, "legendary": 8}[tier]
    minimum_size = {"rare": 5, "epic": 5, "legendary": 6}[tier]
    pulse_size = {"rare": 7, "epic": 10, "legendary": 13}[tier]
    travel = {"rare": 5, "epic": 8, "legendary": 11}[tier]
    frames: list[Image.Image] = []

    for frame_index in range(FRAME_COUNT):
        frame = new_frame(size)
        draw = ImageDraw.Draw(frame)
        phase = frame_index / FRAME_COUNT * math.tau

        for index, (base_x, base_y) in enumerate(base_points[:active_count]):
            pulse = (math.sin(phase + index * 1.45) + 1) / 2
            radius = minimum_size + round(pulse * pulse_size)
            x = base_x + math.sin(phase + index) * travel
            y = base_y + math.cos(phase + index * 0.8) * (travel * 0.7)
            sparkle(draw, x, y, radius, (2, 3, 4, 8)[index % 4])

        if tier == "rare":
            glint_x = 120 + math.sin(phase) * (52 if kind == "hat" else 66)
            glint_y = (96 if kind == "hat" else 59) + math.cos(phase * 2) * 4
            gem(draw, glint_x, glint_y, 6, 4)

        if tier in {"epic", "legendary"}:
            center_y = 78 if kind == "hat" else 50
            radius_x = 72 if kind == "hat" else 88
            radius_y = 25 if kind == "hat" else 20
            orbit_arc(draw, center_y, radius_x, radius_y, phase, 10, 2 if tier == "epic" else 3)
            orbit_x = 120 + math.cos(phase) * radius_x
            orbit_y = center_y + math.sin(phase) * radius_y
            comet(draw, orbit_x, orbit_y, phase, 3)
            gem(draw, orbit_x, orbit_y, 6 if tier == "epic" else 8, 3)
            feather_mote(draw, 196 + math.sin(phase) * 13, 43 + math.cos(phase) * 14, scale=1.3)

        if tier == "legendary":
            center_y = 90 if kind == "hat" else 60
            orbit_arc(draw, center_y, 50, 15, -phase * 1.4, 12, 2)
            for index, color in enumerate((3, 4, 8, 2)):
                angle = -phase * 1.4 + index * math.tau / 4
                x = 120 + math.cos(angle) * 50
                y = center_y + math.sin(angle) * 15
                gem(draw, x, y, 5, color)
            feather_mote(draw, 41 + math.cos(phase) * 12, 42 + math.sin(phase) * 13, flip=-1, scale=1.4)
            crown_y = 63 if kind == "hat" else 48
            crown_pulse = 2 + round((math.sin(phase * 2) + 1) * 2)
            sparkle(draw, 120, crown_y, 9 + crown_pulse, 2)

        frames.append(frame)

    return frames


def save_effect(kind: str, tier: str) -> Path:
    output = OUTPUT_DIR / f"dressup-{kind}-{tier}-v2.gif"
    frames = effect_frames(kind, tier)
    frames[0].save(
        output,
        save_all=True,
        append_images=frames[1:],
        duration=85,
        loop=0,
        transparency=0,
        disposal=2,
        optimize=False,
    )
    return output


if __name__ == "__main__":
    for effect_kind in ("hat", "glasses"):
        for effect_tier in ("rare", "epic", "legendary"):
            print(save_effect(effect_kind, effect_tier).relative_to(ROOT))
