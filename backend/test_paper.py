import cv2
import numpy as np
from fastapi.testclient import TestClient

from main import app
from paper import scan, teacher

code = "AB123CDE"


def sheet():
    img = np.full((1684, 1190), 255, np.uint8)
    for x in (56, 1134):
        for y in (56, 1628):
            img[y - 16 : y + 16, x - 16 : x + 16] = 0
    for i, bit in enumerate("1010" + format(int(code, 16), "032b") + "1100"):
        if bit == "1":
            img[44:64, 202 + i * 20 : 218 + i * 20] = 0
    for i in range(6):
        y = 492 + i * 190
        for j in range(3):
            x = 176 + 264 * j
            cv2.rectangle(
                img,
                (x - 22, y - 22),
                (x + 22, y + 22),
                0,
                -1 if i == j or i == 4 else 2,
            )
    cv2.putText(img, "2", (1012, 1080), cv2.FONT_HERSHEY_SIMPLEX, 1.8, 0, 4)
    return img


def jpg(image):
    return cv2.imencode(".jpg", image)[1].tobytes()


def test_perspective_and_ambiguous_answers():
    img = sheet()
    matrix = cv2.getPerspectiveTransform(
        np.float32([[0, 0], [1189, 0], [0, 1683], [1189, 1683]]),
        np.float32([[105, 12], [1150, 124], [63, 1611], [1130, 1520]]),
    )
    warped = cv2.warpPerspective(img, matrix, (1190, 1684), borderValue=230)
    for view in (img, warped, np.rot90(img)):
        rows = scan(jpg(view), code)["rows"]
        assert [row["choice"] for row in rows] == [0, 1, 2, 1, None, None]
        assert [row["source"] for row in rows][-3:] == ["digit", "unclear", "blank"]
    assert scan(jpg(img), "00000000")["state"] == "mismatch"
    assert scan(jpg(img[200:, :]), code)["state"] == "corners"


def test_upload_gate():
    route = "/v1/booklets/scan/" + code
    client = TestClient(app)
    assert client.post(route, content=jpg(sheet())).status_code == 401
    app.dependency_overrides[teacher] = lambda: "teacher"
    try:
        assert client.post(route, content=b"invalid").status_code == 422
        assert client.post(route, content=jpg(sheet())).json()["state"] == "ok"
        assert (
            client.post(route, content=b"1" * (5 * 1024 * 1024 + 1)).status_code == 413
        )
    finally:
        del app.dependency_overrides[teacher]


def test_pen_strokes_and_unknown_shapes():
    from paper import digit_choice

    for expected, pts in enumerate(
        [
            [(25, 24), (35, 12), (35, 55)],
            [
                (18, 24),
                (24, 15),
                (35, 13),
                (44, 19),
                (46, 28),
                (37, 37),
                (18, 54),
                (49, 54),
            ],
            [
                (19, 16),
                (46, 16),
                (31, 32),
                (43, 33),
                (47, 38),
                (47, 48),
                (39, 55),
                (27, 55),
                (20, 50),
            ],
        ]
    ):
        ink = np.zeros((70, 70), np.uint8)
        cv2.polylines(ink, [np.array(pts)], False, 255, 4)
        assert digit_choice(ink) == expected
    assert digit_choice(np.ones((70, 70), np.uint8) * 255) is None
