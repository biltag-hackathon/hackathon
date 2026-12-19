"""Güncel Türk İşaret Dili Sözlüğü'nden (Aile ve Sosyal Hizmetler Bakanlığı)
kelime -> işaret videosu adres listesini toplar. Videolar indirilmez; yalnızca
adresleri saklanır, uygulama internet varken videoyu doğrudan sözlükten oynatır.

Kullanım:  python3 -I veri/araclar/tid_sozluk_topla.py
Çıktı:     packages/shared/src/tid-sozluk.json

Kaynak: https://tidsozluk.aile.gov.tr  (prototip içindir; gerçek kullanımda
Bakanlıktan izin alınacaktır).
"""

from __future__ import annotations

import hashlib
import html
import os
import tempfile
import json
import math
import re
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

SITE = "https://tidsozluk.aile.gov.tr"
LETTERS = "ABCÇDEFGHIİJKLMNOÖPRSŞTUÜVYZ"
OUT = Path(__file__).resolve().parents[2] / "packages/shared/src/tid-sozluk.json"


CACHE = Path(os.environ.get("TID_CACHE", Path(tempfile.gettempdir()) / "tid-sozluk-onbellek"))


def get(url: str) -> str:
    """Sayfayı getirir (önbellekten ya da siteden). Site isteği reddederse bekleyip
    yeniden dener; yarıda kalırsa tekrar çalıştırınca kaldığı yerden devam eder."""
    CACHE.mkdir(parents=True, exist_ok=True)
    cached = CACHE / (hashlib.sha1(url.encode()).hexdigest() + ".html")
    if cached.exists():
        return cached.read_text(encoding="utf-8")
    time.sleep(1.0)
    for attempt in range(10):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "EsitAI-prototip/1.0"})
            with urllib.request.urlopen(req, timeout=30) as r:
                text = r.read().decode("utf-8", "replace")
            if "Request Rejected" not in text:
                cached.write_text(text, encoding="utf-8")
                return text
            reason = "istek reddedildi"
        except Exception as e:
            reason = str(e)
        wait = 20 * (attempt + 1)
        print(f"  {reason}; {wait} sn bekleniyor: {url}", file=sys.stderr)
        time.sleep(wait)
    raise RuntimeError("sayfa alınamadı: " + url)


ITEM = re.compile(
    r'<div class="rezult_item row".*?</a>\s*</div>', re.S
)


def parse(page: str) -> list[dict]:
    out = []
    for block in ITEM.findall(page):
        m = re.search(r'id="s_(\d+)"', block)
        h = re.search(r"<h3[^>]*>(.*?)</h3>", block, re.S)
        vids = re.findall(r'src="/vidz_proc/(\d+)/degiske/([^"#]+?)_cr_0\.1\.mp4', block)
        if not (m and h and vids):
            continue
        title = html.unescape(re.sub(r"\s+", " ", h.group(1))).strip()
        out.append(
            {
                "id": m.group(1),
                "baslik": title,
                "videolar": [f"{d}/degiske/{name}" for d, name in vids],
            }
        )
    return out


def main() -> None:
    entries: dict[str, dict] = {}
    for letter in LETTERS:
        base = f"{SITE}/tr/Alfabetik/Arama/{urllib.parse.quote(letter)}"
        first = get(base)
        total = int(re.search(r'data-total="(\d+)"', first).group(1))
        pages = math.ceil(total / 10)
        found = parse(first)
        for p in range(2, pages + 1):
            found += parse(get(f"{base}?p={p}"))
        for e in found:
            entries[e["id"]] = e
        print(f"{letter}: {total} kayıt, {len(found)} okundu", file=sys.stderr, flush=True)

    words: dict[str, str] = {}
    videos: dict[str, list[str]] = {}
    for e in sorted(entries.values(), key=lambda e: e["id"]):
        videos[e["id"]] = e["videolar"]
        for part in re.split(r"\s*,\s*", e["baslik"]):
            key = part.strip().replace("I", "ı").replace("İ", "i").lower()
            if key and key not in words:
                words[key] = e["id"]

    data = {
        "kaynak": "Güncel Türk İşaret Dili Sözlüğü, T.C. Aile ve Sosyal Hizmetler Bakanlığı",
        "adres": SITE,
        "video_kok": SITE + "/vidz_proc/",
        "video_son": "_cr_0.5.mp4",
        "not": "Prototip. Videolar indirilmez, internet varken sözlükten oynatılır. Gerçek kullanımda izin alınacaktır.",
        "kelimeler": dict(sorted(words.items())),
        "videolar": videos,
    }
    OUT.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"{len(entries)} işaret, {len(words)} kelime -> {OUT}", file=sys.stderr)


if __name__ == "__main__":
    main()
