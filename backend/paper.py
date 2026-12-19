"""In-memory reader for EşitAI's second A4 page. No automatic grade writes."""

import io
from functools import lru_cache

import cv2
import numpy as np
from fastapi import APIRouter, Depends, Header, HTTPException, Request
from PIL import Image, ImageOps
from starlette.concurrency import run_in_threadpool

from access import require_role

router = APIRouter()


def teacher(authorization: str = Header(default="")):
    return require_role(authorization, "teacher")


def normalized(ink):
    x, y, w, h = cv2.boundingRect(ink)
    if not h:
        return np.zeros((32, 32), np.float32)
    return (
        cv2.resize(
            ink[y : y + h, x : x + w], (32, 32), interpolation=cv2.INTER_AREA
        ).astype(np.float32)
        / 255
    )


@lru_cache(maxsize=1)
def templates():
    # A conservative aid for the three answer digits, not free-form transcription.
    # Pen stroke variants include a sloping lead-in, a curved 2 and a rounded 3.
    strokes = {
        1: [
            [(18, 25), (30, 10), (30, 56)],
            [(21, 18), (30, 10), (30, 55), (20, 55), (41, 55)],
        ],
        2: [
            [
                (13, 22),
                (19, 14),
                (30, 10),
                (42, 14),
                (45, 23),
                (42, 31),
                (14, 55),
                (48, 55),
            ],
            [(13, 19), (25, 11), (38, 12), (43, 22), (39, 32), (17, 53), (48, 53)],
        ],
        3: [
            [
                (15, 12),
                (44, 12),
                (28, 31),
                (39, 32),
                (46, 39),
                (45, 47),
                (36, 55),
                (24, 55),
                (14, 49),
            ],
            [
                (14, 17),
                (26, 10),
                (39, 12),
                (43, 19),
                (40, 26),
                (26, 31),
                (40, 34),
                (45, 43),
                (40, 51),
                (28, 56),
                (15, 51),
            ],
        ],
    }
    shapes = []
    for digit in range(10):
        samples = []
        for font in (
            cv2.FONT_HERSHEY_SIMPLEX,
            cv2.FONT_HERSHEY_DUPLEX,
            cv2.FONT_HERSHEY_PLAIN,
            cv2.FONT_HERSHEY_COMPLEX,
        ):
            for width in (2, 4, 6):
                tile = np.zeros((90, 90), np.uint8)
                cv2.putText(tile, str(digit), (12, 70), font, 2.5, 255, width)
                samples.append(normalized(tile))
        for stroke in strokes.get(digit, []):
            for slant in (-0.12, 0, 0.12):
                points = np.array([(round(x + slant * (y - 30)), y) for x, y in stroke])
                for width in (2, 4, 6):
                    tile = np.zeros((70, 70), np.uint8)
                    cv2.polylines(tile, [points], False, 255, width)
                    samples.append(normalized(tile))
        shapes.append(np.array(samples))
    return shapes


def digit_choice(ink):
    x, y, w, h = cv2.boundingRect(ink)
    if (
        h < 18
        or h > 69
        or x < 1
        or y < 1
        or x + w >= ink.shape[1]
        or y + h >= ink.shape[0]
    ):
        return None
    if w / h < 0.19 and np.count_nonzero(ink) > w * h * 0.55:
        return 0
    sample = normalized(ink)
    errors = np.array(
        [np.abs(group - sample).mean(axis=(1, 2)).min() for group in templates()]
    )
    first, second = errors.argsort()[:2]
    if (
        first in (1, 2, 3)
        and errors[first] < 0.19
        and errors[second] - errors[first] > 0.045
    ):
        return int(first) - 1
    return None


def align(gray):
    # Register four solid fiducials; outlines of empty answer boxes are hollow.
    _, mask = cv2.threshold(gray, 0, 255, cv2.THRESH_BINARY_INV + cv2.THRESH_OTSU)
    contours, _ = cv2.findContours(mask, cv2.RETR_LIST, cv2.CHAIN_APPROX_SIMPLE)
    h, w = gray.shape
    found = {}
    for c in contours:
        x, y, a, b = cv2.boundingRect(c)
        if not (
            0.007 * w < a < 0.065 * w
            and 0.65 < a / b < 1.45
            and cv2.contourArea(c) > 0.52 * a * b
        ):
            continue
        cx, cy = x + a / 2, y + b / 2
        if (
            min(cx, w - cx) > 0.28 * w
            or min(cy, h - cy) > 0.24 * h
            or mask[y : y + b, x : x + a].mean() < 157
        ):
            continue
        key = int(cx > w / 2) + 2 * int(cy > h / 2)
        dist = min(cx, w - cx) / w + min(cy, h - cy) / h
        if key not in found or dist < found[key][0]:
            found[key] = (dist, (cx, cy))
    if len(found) != 4:
        return None
    matrix = cv2.getPerspectiveTransform(
        np.float32([found[i][1] for i in range(4)]),
        np.float32([[28, 28], [567, 28], [28, 814], [567, 814]]) * 2,
    )
    return cv2.warpPerspective(gray, matrix, (1190, 1684))


def scan(data, code):
    try:
        with Image.open(io.BytesIO(data), formats=["JPEG", "PNG"]) as img:
            if img.width * img.height > 12_000_000:
                raise HTTPException(413)
            img = ImageOps.exif_transpose(img)
            img.thumbnail((1800, 2400))
            gray = np.asarray(img.convert("L"))
    except (ValueError, OSError, Image.DecompressionBombError) as exc:
        raise HTTPException(422) from exc
    if gray.shape[1] > gray.shape[0]:
        gray = np.rot90(gray)
    sheet = align(gray)
    if sheet is None:
        return {"state": "corners"}
    for view in (sheet, np.rot90(sheet, 2)):
        levels = [view[48:60, 204 + i * 20 : 216 + i * 20].mean() for i in range(40)]
        bits = "".join("1" if x < 128 else "0" for x in levels)
        if bits.startswith("1010") and bits.endswith("1100"):
            break
    else:
        return {"state": "corners"}
    if f"{int(bits[4:-4], 2):08X}" != code.upper():
        return {"state": "mismatch"}
    rows = []
    for i in range(6):
        y = (246 + 95 * i) * 2
        line = view[y - 34 : y + 34, 140:1070]
        cutoff = np.percentile(line, 85) * 0.69
        filled = [
            (view[y - 14 : y + 14, x * 2 - 14 : x * 2 + 14] < cutoff).mean()
            for x in [88, 220, 352]
        ]
        ink = (view[y - 35 : y + 35, 995:1065] < cutoff).astype(np.uint8) * 255
        has_digit = np.count_nonzero(ink) > 30
        marks = [j for j, v in enumerate(filled) if v > 0.06]
        if len(marks) == 1 and not has_digit and filled[marks[0]] > 0.48:
            rows.append({"choice": marks[0], "source": "mark"})
        elif not marks and has_digit:
            rows.append({"choice": digit_choice(ink), "source": "digit"})
        else:
            rows.append({"choice": None, "source": "unclear" if marks else "blank"})
    return {"state": "ok", "rows": rows}


@router.post("/v1/booklets/scan/{code}")
async def upload(code: str, request: Request, _: str = Depends(teacher)):
    if len(code) != 8 or not all(c in "0123456789abcdefABCDEF" for c in code):
        raise HTTPException(422)
    data = bytearray()
    async for block in request.stream():
        if len(data) + len(block) > 5 * 1024 * 1024:
            raise HTTPException(413)
        data.extend(block)
    return await run_in_threadpool(scan, data, code)
