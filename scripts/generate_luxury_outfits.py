from __future__ import annotations

import math
from dataclasses import dataclass
from pathlib import Path

import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter


ROOT = Path(__file__).resolve().parents[1]
IMAGE_DIR = ROOT / "images"
CANVAS_SIZE = (1024, 1536)
DRAW_SCALE = 3


@dataclass(frozen=True)
class Palette:
    deep: tuple[int, int, int]
    base: tuple[int, int, int]
    light: tuple[int, int, int]
    accent: tuple[int, int, int]
    trim: tuple[int, int, int]


OUTFITS = {
    "top-aurora-wings": {
        "slot": "top",
        "source": "layer-top-cream-v1.png",
        "output": "layer-top-aurora-wings-v2.png",
        "effect": "effect-top-aurora-wings-v2.png",
        "palette": Palette((126, 32, 82), (222, 78, 139), (255, 170, 205), (190, 112, 221), (255, 232, 154)),
    },
    "top-rose-regalia": {
        "slot": "top",
        "source": "layer-top-leaf-v1.png",
        "output": "layer-top-rose-regalia-v2.png",
        "effect": "effect-top-rose-regalia-v2.png",
        "palette": Palette((73, 22, 59), (169, 42, 82), (247, 152, 177), (104, 26, 92), (244, 202, 91)),
    },
    "top-celestial-crystal": {
        "slot": "top",
        "source": "layer-top-navy-v1.png",
        "output": "layer-top-celestial-crystal-v2.png",
        "effect": "effect-top-celestial-crystal-v2.png",
        "palette": Palette((17, 29, 70), (38, 59, 122), (116, 213, 229), (142, 116, 218), (255, 221, 113)),
    },
    "dress-lotus-tide": {
        "slot": "dress",
        "source": "layer-dress-pearl-v1.png",
        "output": "layer-dress-lotus-tide-v2.png",
        "effect": "effect-dress-lotus-tide-v2.png",
        "leg_protect_y": 1325,
        "palette": Palette((41, 91, 126), (85, 181, 185), (219, 255, 244), (202, 153, 219), (255, 232, 151)),
    },
    "dress-rose-cascade": {
        "slot": "dress",
        "source": "layer-dress-rose-v1.png",
        "output": "layer-dress-rose-cascade-v2.png",
        "effect": "effect-dress-rose-cascade-v2.png",
        "leg_protect_y": 1065,
        "palette": Palette((83, 19, 55), (181, 40, 78), (255, 151, 177), (115, 27, 92), (244, 197, 82)),
    },
    "dress-celestial-wings": {
        "slot": "dress",
        "source": "layer-dress-lavender-v1.png",
        "output": "layer-dress-celestial-wings-v2.png",
        "effect": "effect-dress-celestial-wings-v2.png",
        "leg_protect_y": 1390,
        "palette": Palette((12, 23, 61), (31, 50, 108), (102, 199, 219), (133, 104, 207), (255, 220, 109)),
    },
}


class Canvas:
    def __init__(self) -> None:
        self.image = Image.new("RGBA", (CANVAS_SIZE[0] * DRAW_SCALE, CANVAS_SIZE[1] * DRAW_SCALE), (0, 0, 0, 0))
        self.draw = ImageDraw.Draw(self.image, "RGBA")

    @staticmethod
    def point(point: tuple[float, float]) -> tuple[int, int]:
        return round(point[0] * DRAW_SCALE), round(point[1] * DRAW_SCALE)

    def line(self, points: list[tuple[float, float]], fill: tuple[int, int, int, int], width: float) -> None:
        self.draw.line([self.point(point) for point in points], fill=fill, width=max(1, round(width * DRAW_SCALE)), joint="curve")

    def polygon(
        self,
        points: list[tuple[float, float]],
        fill: tuple[int, int, int, int],
        outline: tuple[int, int, int, int] | None = None,
        width: float = 1,
    ) -> None:
        scaled = [self.point(point) for point in points]
        self.draw.polygon(scaled, fill=fill)
        if outline:
            self.draw.line(scaled + [scaled[0]], fill=outline, width=max(1, round(width * DRAW_SCALE)), joint="curve")

    def ellipse(
        self,
        bounds: tuple[float, float, float, float],
        fill: tuple[int, int, int, int],
        outline: tuple[int, int, int, int] | None = None,
        width: float = 1,
    ) -> None:
        scaled = tuple(round(value * DRAW_SCALE) for value in bounds)
        self.draw.ellipse(scaled, fill=fill, outline=outline, width=max(1, round(width * DRAW_SCALE)))

    def downsample(self) -> Image.Image:
        return self.image.resize(CANVAS_SIZE, Image.Resampling.LANCZOS)


def curved_panel(
    canvas: Canvas,
    top_left: tuple[float, float],
    top_right: tuple[float, float],
    bottom_left: tuple[float, float],
    bottom_right: tuple[float, float],
    fill: tuple[int, int, int, int],
    outline: tuple[int, int, int, int] | None = None,
    width: float = 1.5,
    sway: float = 0,
) -> None:
    left = bezier_points(
        top_left,
        (top_left[0] - 18 + sway, top_left[1] + (bottom_left[1] - top_left[1]) * .28),
        (bottom_left[0] - 22 + sway, top_left[1] + (bottom_left[1] - top_left[1]) * .72),
        bottom_left,
        32,
    )
    hem = bezier_points(
        bottom_left,
        (bottom_left[0] + (bottom_right[0] - bottom_left[0]) * .28, bottom_left[1] + 12),
        (bottom_left[0] + (bottom_right[0] - bottom_left[0]) * .72, bottom_right[1] + 12),
        bottom_right,
        18,
    )
    right = bezier_points(
        bottom_right,
        (bottom_right[0] + 22 + sway, top_right[1] + (bottom_right[1] - top_right[1]) * .72),
        (top_right[0] + 18 + sway, top_right[1] + (bottom_right[1] - top_right[1]) * .28),
        top_right,
        32,
    )
    top = bezier_points(
        top_right,
        (top_right[0] - 12, top_right[1] - 4),
        (top_left[0] + 12, top_left[1] - 4),
        top_left,
        12,
    )
    canvas.polygon(left + hem + right + top, fill, outline, width)


def curved_band(
    canvas: Canvas,
    left: float,
    right: float,
    top: float,
    bottom: float,
    fill: tuple[int, int, int, int],
    outline: tuple[int, int, int, int],
    width: float = 2,
) -> None:
    upper = bezier_points((left, top + 4), (left + 55, top - 4), (right - 55, top - 4), (right, top + 4), 28)
    lower = bezier_points((right, bottom - 4), (right - 55, bottom + 6), (left + 55, bottom + 6), (left, bottom - 4), 28)
    canvas.polygon(upper + lower, fill, outline, width)


def bezier_points(
    start: tuple[float, float],
    control_one: tuple[float, float],
    control_two: tuple[float, float],
    end: tuple[float, float],
    count: int = 36,
) -> list[tuple[float, float]]:
    points: list[tuple[float, float]] = []
    for index in range(count + 1):
        t = index / count
        u = 1 - t
        points.append((
            u ** 3 * start[0] + 3 * u * u * t * control_one[0] + 3 * u * t * t * control_two[0] + t ** 3 * end[0],
            u ** 3 * start[1] + 3 * u * u * t * control_one[1] + 3 * u * t * t * control_two[1] + t ** 3 * end[1],
        ))
    return points


def curve(
    canvas: Canvas,
    start: tuple[float, float],
    control_one: tuple[float, float],
    control_two: tuple[float, float],
    end: tuple[float, float],
    fill: tuple[int, int, int, int],
    width: float,
) -> None:
    canvas.line(bezier_points(start, control_one, control_two, end), fill, width)


def petal(
    canvas: Canvas,
    root: tuple[float, float],
    tip: tuple[float, float],
    left_control: tuple[float, float],
    right_control: tuple[float, float],
    fill: tuple[int, int, int, int],
    outline: tuple[int, int, int, int],
    width: float = 2,
) -> None:
    left = bezier_points(root, left_control, left_control, tip, 28)
    right = bezier_points(tip, right_control, right_control, root, 28)
    canvas.polygon(left + right, fill, outline, width)


def gem(canvas: Canvas, x: float, y: float, size: float, color: tuple[int, int, int], effect: Canvas | None = None) -> None:
    dark = (28, 49, 96, 245)
    points = [(x, y - size), (x + size * .78, y - size * .2), (x + size * .58, y + size * .78),
              (x, y + size * 1.15), (x - size * .58, y + size * .78), (x - size * .78, y - size * .2)]
    canvas.polygon(points, (*color, 245), dark, 1.8)
    canvas.polygon([(x - size * .48, y - size * .15), (x, y - size * .72), (x + size * .3, y - size * .12), (x, y + size * .35)], (255, 255, 255, 170))
    if effect:
        effect.line([(x, y - size * .8), (x, y + size * .75)], (255, 255, 244, 220), 1.5)
        effect.ellipse((x - 2.8, y - size * .55, x + 2.8, y - size * .55 + 5.6), (255, 255, 255, 235))


def pearl_chain(canvas: Canvas, points: list[tuple[float, float]], radius: float = 3.4, effect: Canvas | None = None) -> None:
    for index, (x, y) in enumerate(points):
        canvas.ellipse((x - radius, y - radius, x + radius, y + radius), (255, 247, 215, 245), (176, 143, 93, 210), 1)
        canvas.ellipse((x - radius * .45, y - radius * .55, x + radius * .05, y - radius * .05), (255, 255, 255, 225))
        if effect and index % 3 == 0:
            effect.ellipse((x - radius * .52, y - radius * .75, x + radius * .52, y + radius * .29), (255, 255, 245, 205))


def rose(canvas: Canvas, x: float, y: float, radius: float, color: tuple[int, int, int], effect: Canvas | None = None) -> None:
    for index in range(8):
        angle = index * math.tau / 8
        px = x + math.cos(angle) * radius * .48
        py = y + math.sin(angle) * radius * .38
        canvas.ellipse((px - radius * .45, py - radius * .33, px + radius * .45, py + radius * .33), (*color, 235), (112, 27, 65, 215), 1.2)
    canvas.ellipse((x - radius * .48, y - radius * .42, x + radius * .48, y + radius * .42), (197, 47, 91, 245), (255, 211, 137, 230), 1.3)
    spiral: list[tuple[float, float]] = []
    for index in range(32):
        angle = index / 31 * math.tau * 1.65
        distance = radius * .05 + index / 31 * radius * .34
        spiral.append((x + math.cos(angle) * distance, y + math.sin(angle) * distance * .72))
    canvas.line(spiral, (255, 199, 213, 235), 1.6)
    if effect:
        effect.ellipse((x - radius * .2, y - radius * .2, x + radius * .2, y + radius * .2), (255, 235, 154, 225))


def lotus(canvas: Canvas, x: float, y: float, scale: float, effect: Canvas | None = None) -> None:
    colors = [(234, 255, 248, 225), (207, 242, 237, 235), (221, 180, 228, 205)]
    for index, offset in enumerate((-2, -1, 0, 1, 2)):
        root = (x + offset * 12 * scale, y + abs(offset) * 4 * scale)
        tip = (x + offset * 18 * scale, y - (30 - abs(offset) * 5) * scale)
        petal(canvas, root, tip, (root[0] - 15 * scale, root[1] - 14 * scale), (root[0] + 15 * scale, root[1] - 14 * scale), colors[index % len(colors)], (115, 91, 145, 220), 1.3)
    curve(canvas, (x - 38 * scale, y + 5 * scale), (x - 12 * scale, y + 16 * scale), (x + 14 * scale, y + 16 * scale), (x + 40 * scale, y + 4 * scale), (255, 226, 141, 235), 2.5)
    if effect:
        effect.ellipse((x - 5 * scale, y - 12 * scale, x + 5 * scale, y - 2 * scale), (255, 255, 224, 225))


def star(canvas: Canvas, x: float, y: float, radius: float, color: tuple[int, int, int, int]) -> None:
    points: list[tuple[float, float]] = []
    for index in range(16):
        angle = -math.pi / 2 + index * math.pi / 8
        length = radius if index % 2 == 0 else radius * .22
        points.append((x + math.cos(angle) * length, y + math.sin(angle) * length))
    canvas.polygon(points, color)


def draw_scallops(canvas: Canvas, start_x: float, end_x: float, y: float, count: int, color: tuple[int, int, int, int], radius: float) -> None:
    step = (end_x - start_x) / count
    points: list[tuple[float, float]] = [(start_x, y)]
    for index in range(count):
        center = start_x + (index + .5) * step
        for sample in range(9):
            angle = math.pi + sample / 8 * math.pi
            points.append((center + math.cos(angle) * step * .5, y + math.sin(angle) * radius))
    canvas.line(points, color, 2)


def garment_mask(source: Image.Image, default: Image.Image, slot: str) -> np.ndarray:
    source_array = np.asarray(source, dtype=np.int16)
    default_array = np.asarray(default, dtype=np.int16)
    difference = np.max(np.abs(source_array - default_array), axis=2)
    mask = difference >= (7 if slot == "dress" else 14)
    region = np.zeros(mask.shape, dtype=bool)
    if slot == "top":
        region[300:558, 275:735] = True
    else:
        region[540:1405, 90:930] = True
    mask &= region
    density = np.asarray(Image.fromarray(mask.astype(np.uint8) * 255).filter(ImageFilter.BoxBlur(1.1)), dtype=np.uint8)
    return mask & (density >= 62)


def protected_subject_mask(source: Image.Image, default: Image.Image, leg_protect_y: int | None = None) -> np.ndarray:
    source_array = np.asarray(source, dtype=np.int16)
    default_array = np.asarray(default, dtype=np.int16)
    difference = np.max(np.abs(source_array - default_array), axis=2)
    shared_subject = (difference < 14) & (np.min(default_array, axis=2) < 242)
    red = source_array[:, :, 0]
    green = source_array[:, :, 1]
    blue = source_array[:, :, 2]
    likely_skin = (
        (red > 175)
        & (red > green + 8)
        & (green > blue + 4)
        & (red - blue > 18)
        & (green - blue < 70)
    )

    # Only body zones are protected. The garment itself is often unchanged in
    # pale references, so protecting the entire shared foreground would erase
    # embroidery drawn over cream fabric.
    zones = Image.new("L", CANVAS_SIZE, 0)
    draw = ImageDraw.Draw(zones)
    draw.ellipse((354, 22, 674, 350), fill=255)
    draw.polygon([(365, 120), (435, 130), (461, 430), (380, 430), (348, 310)], fill=255)
    draw.polygon([(589, 130), (660, 120), (676, 310), (646, 430), (565, 430)], fill=255)
    draw.polygon([(222, 230), (300, 312), (418, 357), (405, 485), (377, 570), (338, 566), (280, 442)], fill=255)
    draw.polygon([(606, 348), (668, 345), (682, 515), (714, 670), (795, 790), (754, 860), (694, 770), (650, 620)], fill=255)
    if leg_protect_y is not None:
        draw.rectangle((385, leg_protect_y, 628, 1535), fill=255)
    body_zones = np.asarray(zones, dtype=np.uint8) > 0
    protected_core = (shared_subject | likely_skin) & body_zones
    expanded = Image.fromarray(protected_core.astype(np.uint8) * 255).filter(ImageFilter.MaxFilter(17))
    softened = expanded.filter(ImageFilter.GaussianBlur(2.2))
    return np.asarray(softened, dtype=np.uint8)


def recolor(source: Image.Image, mask: np.ndarray, palette: Palette) -> Image.Image:
    source_array = np.asarray(source, dtype=np.float32)
    luminance = source_array[:, :, 0] * .299 + source_array[:, :, 1] * .587 + source_array[:, :, 2] * .114
    normalized = np.clip((luminance - 18) / 230, 0, 1)
    low = np.array(palette.deep, dtype=np.float32)
    middle = np.array(palette.base, dtype=np.float32)
    high = np.array(palette.light, dtype=np.float32)
    lower_t = np.clip(normalized / .62, 0, 1)[:, :, None]
    upper_t = np.clip((normalized - .62) / .38, 0, 1)[:, :, None]
    lower = low * (1 - lower_t) + middle * lower_t
    upper = middle * (1 - upper_t) + high * upper_t
    mapped = np.where((normalized < .62)[:, :, None], lower, upper)
    fine_texture = (source_array - luminance[:, :, None]) * .16
    mapped = np.clip(mapped + fine_texture, 0, 255)
    result = source_array.copy()
    result[mask] = mapped[mask]
    return Image.fromarray(result.astype(np.uint8), "RGB").convert("RGBA")


def restore_subject(image: Image.Image, source: Image.Image, protected: np.ndarray) -> Image.Image:
    protection = Image.fromarray(protected, "L")
    return Image.composite(source.convert("RGBA"), image, protection)


def apply_overlay(base: Image.Image, overlay: Image.Image, protected: np.ndarray) -> Image.Image:
    overlay_array = np.array(overlay, dtype=np.uint8)
    keep = (255 - protected).astype(np.float32) / 255
    overlay_array[:, :, 3] = (overlay_array[:, :, 3].astype(np.float32) * keep).astype(np.uint8)
    return Image.alpha_composite(base, Image.fromarray(overlay_array, "RGBA"))


def finish_effect(effect: Image.Image, protected: np.ndarray) -> Image.Image:
    effect_array = np.array(effect, dtype=np.uint8)
    keep = (255 - protected).astype(np.float32) / 255
    effect_array[:, :, 3] = (effect_array[:, :, 3].astype(np.float32) * keep).astype(np.uint8)
    core = Image.fromarray(effect_array, "RGBA")
    glow = core.filter(ImageFilter.GaussianBlur(5.5))
    glow_array = np.array(glow, dtype=np.uint8)
    glow_array[:, :, 3] = (glow_array[:, :, 3].astype(np.float32) * .58).astype(np.uint8)
    return Image.alpha_composite(Image.fromarray(glow_array, "RGBA"), core)


def top_aurora(static: Canvas, effect: Canvas, palette: Palette) -> None:
    curved_panel(static, (419, 369), (511, 370), (421, 546), (511, 548), (255, 157, 196, 255), (154, 43, 102, 235), 1.6, -2)
    curved_panel(static, (511, 370), (605, 369), (511, 548), (603, 546), (235, 119, 177, 255), (138, 38, 102, 235), 1.6, 2)

    left_sleeve = (
        bezier_points((420, 373), (404, 347), (384, 329), (366, 343), 20)
        + bezier_points((366, 343), (342, 367), (343, 414), (360, 440), 20)[1:]
        + bezier_points((360, 440), (375, 449), (397, 453), (414, 445), 14)[1:]
        + bezier_points((414, 445), (425, 419), (426, 393), (420, 373), 18)[1:]
    )
    right_sleeve = [(1024 - x, y) for x, y in left_sleeve]
    static.polygon(left_sleeve, (248, 139, 184, 255), (138, 38, 102, 235), 1.5)
    static.polygon(right_sleeve, (232, 112, 172, 255), (138, 38, 102, 235), 1.5)
    curve(static, (385, 347), (361, 377), (365, 415), (381, 440), (255, 211, 229, 220), 2.2)
    curve(static, (639, 347), (663, 377), (659, 415), (643, 440), (255, 202, 224, 205), 2.2)
    wing_specs = (
        ((414, 395), (350, 326), (368, 379), (356, 314), (177, 242, 235, 152)),
        ((411, 407), (326, 374), (367, 414), (342, 350), (206, 178, 229, 140)),
        ((410, 416), (350, 432), (377, 425), (365, 409), (135, 215, 229, 128)),
    )
    for root, tip, left_control, right_control, fill in wing_specs:
        petal(static, root, tip, left_control, right_control, fill, (*palette.deep, 218), 1.5)
        static.line([root, tip], (244, 255, 250, 180), 1.4)
        effect.line([root, tip], (222, 255, 247, 225), 1.8)
        mirrored = lambda point: (1024 - point[0], point[1])
        petal(static, mirrored(root), mirrored(tip), mirrored(left_control), mirrored(right_control), fill, (*palette.deep, 218), 1.5)
        static.line([mirrored(root), mirrored(tip)], (244, 255, 250, 180), 1.4)
        effect.line([mirrored(root), mirrored(tip)], (222, 255, 247, 225), 1.8)
    neckline = bezier_points((420, 366), (470, 382), (550, 382), (602, 366), 16)
    pearl_chain(static, neckline[::2], 3.7, effect)
    for x in (448, 480, 512, 544, 576):
        curve(static, (x, 382), (x - 10, 430), (x + 8, 500), (x, 542), (*palette.trim, 155), 2)
    petal(static, (512, 436), (486, 402), (477, 424), (503, 445), (180, 241, 239, 230), (*palette.deep, 240), 1.8)
    petal(static, (512, 436), (538, 402), (521, 445), (547, 424), (217, 174, 225, 220), (*palette.deep, 240), 1.8)
    gem(static, 512, 437, 9, palette.accent, effect)
    draw_scallops(static, 422, 602, 548, 14, (*palette.trim, 225), 5)
    for x in range(438, 590, 22):
        effect.ellipse((x - 2, 529, x + 2, 533), (255, 252, 219, 210))


def top_rose(static: Canvas, effect: Canvas, palette: Palette) -> None:
    shoulder_petals = (
        ((411, 391), (353, 338), (372, 378), (365, 329), (126, 27, 78, 220)),
        ((411, 402), (330, 382), (369, 413), (350, 360), (169, 42, 82, 205)),
        ((414, 414), (357, 433), (380, 424), (374, 405), (112, 25, 74, 220)),
    )
    for root, tip, left_control, right_control, fill in shoulder_petals:
        petal(static, root, tip, left_control, right_control, fill, (*palette.trim, 235), 1.7)
        curve(static, root, ((root[0] + tip[0]) / 2, root[1] - 4), ((root[0] + tip[0]) / 2, tip[1] + 4), tip, (255, 163, 187, 165), 1.4)
        mirrored = lambda point: (1024 - point[0], point[1])
        petal(static, mirrored(root), mirrored(tip), mirrored(left_control), mirrored(right_control), fill, (*palette.trim, 235), 1.7)
        curve(static, mirrored(root), mirrored(((root[0] + tip[0]) / 2, root[1] - 4)), mirrored(((root[0] + tip[0]) / 2, tip[1] + 4)), mirrored(tip), (255, 163, 187, 165), 1.4)
    neckline = [(415, 365), (448, 357), (480, 359), (512, 370), (544, 359), (577, 357), (610, 365)]
    static.line(neckline, (*palette.trim, 245), 4)
    draw_scallops(static, 418, 606, 373, 15, (255, 221, 146, 225), 5)
    for x in (446, 480, 512, 544, 578):
        curve(static, (x, 374), (x - 15, 420), (x + 12, 495), (x, 542), (255, 205, 108, 205), 2.4)
    curve(static, (434, 505), (470, 470), (554, 470), (590, 505), (255, 211, 126, 225), 3)
    curve(static, (434, 505), (470, 536), (554, 536), (590, 505), (255, 179, 200, 160), 2)
    for x, y, radius in ((456, 386, 10), (512, 407, 15), (568, 386, 10)):
        rose(static, x, y, radius, (210, 54, 96), effect)
    gem(static, 512, 480, 8, palette.trim, effect)
    draw_scallops(static, 418, 606, 548, 16, (*palette.trim, 235), 5)
    effect.line(neckline, (255, 236, 174, 220), 1.8)


def top_celestial(static: Canvas, effect: Canvas, palette: Palette) -> None:
    left_crystals = [
        [(407, 369), (386, 326), (379, 372), (350, 346), (365, 396), (335, 395), (382, 430), (416, 405)],
        [(403, 384), (371, 365), (386, 414), (356, 408), (395, 438), (419, 409)],
    ]
    right_crystals = [[(1024 - x, y) for x, y in points] for points in left_crystals]
    for index, points in enumerate(left_crystals + right_crystals):
        fill = (117, 221, 232, 180) if index % 2 == 0 else (159, 135, 226, 170)
        static.polygon(points, fill, (73, 151, 190, 245), 2.2)
        effect.line([points[0], points[len(points) // 2], points[-1]], (220, 255, 255, 225), 2)
    collar = [(445, 356), (470, 333), (512, 353), (554, 333), (579, 356), (556, 382), (468, 382)]
    static.polygon(collar, (19, 32, 79, 245), (*palette.trim, 235), 2.5)
    gem(static, 512, 353, 11, palette.light, effect)
    constellation = [(446, 470), (478, 425), (512, 457), (548, 408), (582, 472), (548, 509), (502, 488), (468, 522)]
    static.line(constellation, (132, 222, 232, 225), 2.6)
    effect.line(constellation, (180, 250, 252, 215), 1.8)
    for index, (x, y) in enumerate(constellation):
        gem(static, x, y, 4.5 + index % 3, palette.accent if index % 2 else palette.light, effect)
    static.line([(419, 545), (606, 545)], (*palette.trim, 245), 4)


def dress_lotus(static: Canvas, effect: Canvas, palette: Palette) -> None:
    panels = (
        ((414, 585), (466, 586), (230, 1242), (407, 1312), (112, 223, 211, 68), -10),
        ((455, 582), (505, 584), (355, 1302), (505, 1340), (216, 180, 230, 52), -4),
        ((519, 584), (570, 582), (519, 1340), (668, 1302), (185, 221, 237, 54), 4),
        ((558, 586), (610, 585), (617, 1312), (794, 1242), (91, 190, 222, 66), 10),
    )
    for top_left, top_right, bottom_left, bottom_right, fill, sway in panels:
        curved_panel(static, top_left, top_right, bottom_left, bottom_right, fill, (100, 157, 178, 105), 1.1, sway)
        effect.line(bezier_points(top_left, (top_left[0] - 12, 800), (bottom_left[0] - 14, 1090), bottom_left, 32), (211, 255, 247, 118), 1.4)
    curved_band(static, 407, 617, 552, 603, (35, 105, 119, 238), (*palette.trim, 240), 2)
    pearls = [(430 + index * 13, 580 + math.sin(index * .8) * 3) for index in range(13)]
    pearl_chain(static, pearls, 4.1, effect)
    for x in (396, 454, 512, 570, 628):
        curve(static, (x, 620), (x - 30, 780), (x + 35, 1040), (x, 1250), (239, 255, 249, 150), 2.2)
    lotus(static, 512, 974, 1.35, effect)
    lotus(static, 400, 1125, .72, effect)
    lotus(static, 626, 1125, .72, effect)
    curve(static, (205, 1248), (370, 1324), (654, 1324), (820, 1248), (*palette.trim, 230), 4)
    curve(static, (225, 1264), (385, 1342), (642, 1342), (800, 1264), (235, 255, 249, 210), 2)


def dress_rose(static: Canvas, effect: Canvas, palette: Palette) -> None:
    curved_band(static, 410, 614, 552, 604, (100, 21, 71, 242), (*palette.trim, 245), 2.3)
    for x in (440, 474, 512, 550, 584):
        gem(static, x, 580 + abs(512 - x) * .03, 5.2 if x != 512 else 8.5, palette.trim if x == 512 else palette.accent, effect)
    ruffle_curves = [
        ((305, 882), (425, 950), (582, 905), (696, 780)),
        ((292, 963), (432, 1040), (594, 1015), (714, 905)),
        ((316, 1025), (438, 1085), (601, 1080), (700, 1000)),
    ]
    for index, points in enumerate(ruffle_curves):
        curve(static, *points, (255, 209, 139, 225), 3.1)
        sparkle_points = bezier_points(*points, 18)[::3]
        for x, y in sparkle_points:
            static.ellipse((x - 2.2, y - 2.2, x + 2.2, y + 2.2), (255, 230, 166, 210))
        effect.line(bezier_points(*points, 28), (255, 229, 159, 205), 1.8)
    vines = [
        ((398, 650), (455, 735), (425, 830), (510, 910)),
        ((621, 650), (565, 740), (600, 830), (520, 910)),
    ]
    for points in vines:
        curve(static, *points, (245, 202, 101, 220), 2.7)
        effect.line(bezier_points(*points, 32), (255, 232, 146, 200), 1.5)
    for x, y, radius in ((405, 686, 14), (604, 754, 12), (514, 908, 18), (380, 982, 11), (645, 942, 11)):
        rose(static, x, y, radius, (217, 53, 96), effect)
    for x, y in ((438, 735), (574, 814), (465, 862), (553, 1005)):
        static.polygon([(x, y), (x - 13, y + 5), (x - 4, y + 18)], (55, 129, 91, 210), (37, 87, 61, 180), 1)


def dress_celestial(static: Canvas, effect: Canvas, palette: Palette) -> None:
    side_panels = (
        ((414, 581), (452, 591), (218, 1115), (372, 1228), (87, 206, 224, 76), -12),
        ((435, 591), (475, 599), (284, 930), (408, 1090), (119, 222, 232, 68), -8),
    )
    for top_left, top_right, bottom_left, bottom_right, fill, sway in side_panels:
        curved_panel(static, top_left, top_right, bottom_left, bottom_right, fill, (85, 179, 213, 150), 1.2, sway)
        mirrored = lambda point: (1024 - point[0], point[1])
        curved_panel(static, mirrored(top_right), mirrored(top_left), mirrored(bottom_right), mirrored(bottom_left), (139, 109, 216, fill[3]), (111, 139, 204, 150), 1.2, -sway)
        effect.line(bezier_points(top_left, (top_left[0] - 40, 760), (bottom_left[0] - 25, 985), bottom_left, 30), (190, 248, 255, 190), 1.6)
        effect.line(bezier_points(mirrored(top_left), (mirrored(top_left)[0] + 40, 760), (mirrored(bottom_left)[0] + 25, 985), mirrored(bottom_left), 30), (211, 198, 255, 180), 1.6)
    curved_band(static, 405, 619, 551, 608, (18, 34, 82, 244), (*palette.trim, 245), 2.4)
    gem(static, 512, 580, 10, palette.light, effect)
    constellation = [(352, 905), (414, 810), (478, 865), (520, 726), (578, 830), (650, 744), (704, 924), (628, 1065), (510, 996), (408, 1110)]
    static.line(constellation, (115, 215, 229, 220), 2.8)
    effect.line(constellation, (176, 247, 250, 220), 1.8)
    for index, (x, y) in enumerate(constellation):
        gem(static, x, y, 5 + index % 3, palette.accent if index % 2 else palette.light, effect)
    for x, y, radius in ((402, 720, 8), (607, 680, 6), (465, 1035, 7), (586, 1130, 9), (512, 1210, 11)):
        star(static, x, y, radius, (*palette.trim, 230))
        star(effect, x, y, radius * .72, (255, 246, 181, 220))
    curve(static, (210, 1260), (385, 1340), (642, 1340), (814, 1260), (*palette.trim, 235), 4)


DRAWERS = {
    "top-aurora-wings": top_aurora,
    "top-rose-regalia": top_rose,
    "top-celestial-crystal": top_celestial,
    "dress-lotus-tide": dress_lotus,
    "dress-rose-cascade": dress_rose,
    "dress-celestial-wings": dress_celestial,
}


def generate(item_id: str, config: dict[str, object], default: Image.Image) -> tuple[Path, Path]:
    source = Image.open(IMAGE_DIR / str(config["source"])).convert("RGB")
    slot = str(config["slot"])
    palette = config["palette"]
    assert isinstance(palette, Palette)
    leg_protect_y = config.get("leg_protect_y")
    protected = protected_subject_mask(source, default, int(leg_protect_y) if leg_protect_y is not None else None).copy()
    if item_id == "top-aurora-wings":
        sleeve_zones = Image.new("L", CANVAS_SIZE, 0)
        sleeve_draw = ImageDraw.Draw(sleeve_zones)
        sleeve_draw.polygon([(420, 368), (383, 326), (352, 348), (342, 408), (358, 448), (414, 452)], fill=255)
        sleeve_draw.polygon([(604, 368), (641, 326), (672, 348), (682, 408), (666, 448), (610, 452)], fill=255)
        source_array = np.asarray(source, dtype=np.int16)
        neutral_fabric = (
            (np.min(source_array, axis=2) > 185)
            & ((np.max(source_array, axis=2) - np.min(source_array, axis=2)) < 42)
        )
        release = (np.asarray(sleeve_zones, dtype=np.uint8) > 0) & neutral_fabric
        protected[release] = 0
    mask = garment_mask(source, default, slot) & (protected < 96)
    base = recolor(source, mask, palette)
    base = restore_subject(base, source, protected)

    static = Canvas()
    effect = Canvas()
    DRAWERS[item_id](static, effect, palette)
    rendered = apply_overlay(base, static.downsample(), protected)
    rendered_effect = finish_effect(effect.downsample(), protected)

    output_path = IMAGE_DIR / str(config["output"])
    effect_path = IMAGE_DIR / str(config["effect"])
    rendered.convert("RGB").save(output_path, optimize=True)
    rendered_effect.save(effect_path, optimize=True)
    return output_path, effect_path


if __name__ == "__main__":
    default_image = Image.open(IMAGE_DIR / "anime-princess-default-v1.png").convert("RGB")
    if default_image.size != CANVAS_SIZE:
        raise ValueError(f"Unexpected canvas size: {default_image.size}")
    for outfit_id, outfit_config in OUTFITS.items():
        outfit, effect = generate(outfit_id, outfit_config, default_image)
        print(outfit.relative_to(ROOT))
        print(effect.relative_to(ROOT))
