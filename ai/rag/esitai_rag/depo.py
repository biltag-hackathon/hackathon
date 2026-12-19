"""Ödevlerin ve vektör parçalarının SQLite deposu.

Prototip için yerel SQLite kullanılır. Canlı sistemde aynı arayüz
Supabase PostgreSQL + pgvector ile değiştirilecek (TK, 2.2 / 2.6).
"""

from __future__ import annotations

import hashlib
import json
import secrets
import sqlite3
import threading
from dataclasses import dataclass, field
from datetime import date, datetime, timezone

import numpy as np

_SEMA = """
CREATE TABLE IF NOT EXISTS odevler (
    odev_id     TEXT PRIMARY KEY,
    sinif_id    TEXT NOT NULL,
    ders        TEXT NOT NULL,
    baslik      TEXT NOT NULL,
    son_tarih   TEXT,
    ipucu_modu  INTEGER NOT NULL DEFAULT 1,
    sms_ozet    TEXT NOT NULL,
    sesli_ozet  TEXT NOT NULL,
    olusturma   TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS parcalar (
    parca_id  INTEGER PRIMARY KEY AUTOINCREMENT,
    odev_id   TEXT NOT NULL REFERENCES odevler(odev_id) ON DELETE CASCADE,
    sinif_id  TEXT NOT NULL,
    sira      INTEGER NOT NULL,
    metin     TEXT NOT NULL,
    vektor    BLOB NOT NULL
);
CREATE INDEX IF NOT EXISTS ix_parcalar_sinif ON parcalar(sinif_id);
CREATE TABLE IF NOT EXISTS belgeler (
    belge_id  TEXT PRIMARY KEY,
    tur       TEXT NOT NULL,
    kazanim   TEXT,
    sinif     INTEGER,
    metin     TEXT NOT NULL,
    meta      TEXT NOT NULL,
    ozet      TEXT NOT NULL,
    vektor    BLOB NOT NULL
);
CREATE INDEX IF NOT EXISTS ix_belgeler_tur ON belgeler(tur, kazanim);
"""

# SMS etiketinde okunması kolay olsun diye karışabilecek karakterler (0/O, 1/I) çıkarıldı.
_KIMLIK_HARFLERI = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"


@dataclass(frozen=True)
class Odev:
    odev_id: str
    sinif_id: str
    ders: str
    baslik: str
    son_tarih: date | None
    ipucu_modu: bool
    sms_ozet: str
    sesli_ozet: str


@dataclass(frozen=True)
class Parca:
    odev: Odev
    sira: int
    metin: str


@dataclass(frozen=True)
class Belge:
    """Müfredat bilgi tabanındaki bir kayıt: kazanım, anlatım, soru veya kavram yanılgısı.

    Ödevlerden farkı: sınıfa (5A gibi) değil herkese açıktır; sınıf düzeyine (5) göre süzülür.
    """

    belge_id: str
    tur: str  # kazanim | anlatim | soru | yanilgi
    kazanim: str | None
    sinif: int | None
    metin: str
    meta: dict = field(default_factory=dict, hash=False, compare=False)


class Depo:
    def __init__(self, yol: str = ":memory:") -> None:
        self._baglanti = sqlite3.connect(yol, check_same_thread=False)
        self._baglanti.execute("PRAGMA foreign_keys = ON")
        self._baglanti.executescript(_SEMA)
        self._kilit = threading.Lock()

    def _yeni_kimlik(self) -> str:
        while True:
            kimlik = "".join(secrets.choice(_KIMLIK_HARFLERI) for _ in range(4))
            if not self._baglanti.execute(
                "SELECT 1 FROM odevler WHERE odev_id = ?", (kimlik,)
            ).fetchone():
                return kimlik

    def odev_ekle(
        self,
        *,
        sinif_id: str,
        ders: str,
        baslik: str,
        son_tarih: date | None,
        ipucu_modu: bool,
        sms_ozet: str,
        sesli_ozet: str,
        parcalar: list[str],
        vektorler: np.ndarray,
    ) -> Odev:
        if len(parcalar) != len(vektorler):
            raise ValueError("Parça ve vektör sayısı eşleşmiyor")
        with self._kilit, self._baglanti:
            odev = Odev(
                odev_id=self._yeni_kimlik(),
                sinif_id=sinif_id,
                ders=ders,
                baslik=baslik,
                son_tarih=son_tarih,
                ipucu_modu=ipucu_modu,
                sms_ozet=sms_ozet,
                sesli_ozet=sesli_ozet,
            )
            self._baglanti.execute(
                "INSERT INTO odevler VALUES (?,?,?,?,?,?,?,?,?)",
                (
                    odev.odev_id, sinif_id, ders, baslik,
                    son_tarih.isoformat() if son_tarih else None,
                    int(ipucu_modu), sms_ozet, sesli_ozet,
                    datetime.now(timezone.utc).isoformat(),
                ),
            )
            self._baglanti.executemany(
                "INSERT INTO parcalar (odev_id, sinif_id, sira, metin, vektor) VALUES (?,?,?,?,?)",
                [
                    (odev.odev_id, sinif_id, i, metin, np.asarray(v, dtype=np.float32).tobytes())
                    for i, (metin, v) in enumerate(zip(parcalar, vektorler))
                ],
            )
        return odev

    def odev_sil(self, sinif_id: str, odev_id: str) -> bool:
        with self._kilit, self._baglanti:
            imlec = self._baglanti.execute(
                "DELETE FROM odevler WHERE odev_id = ? AND sinif_id = ?", (odev_id, sinif_id)
            )
        return imlec.rowcount > 0

    def odevler(self, sinif_id: str, sadece_aktif: bool = False, bugun: date | None = None) -> list[Odev]:
        sorgu = "SELECT * FROM odevler WHERE sinif_id = ?"
        parametreler: list = [sinif_id]
        if sadece_aktif:
            sorgu += " AND (son_tarih IS NULL OR son_tarih >= ?)"
            parametreler.append((bugun or date.today()).isoformat())
        sorgu += " ORDER BY olusturma DESC"
        with self._kilit:
            satirlar = self._baglanti.execute(sorgu, parametreler).fetchall()
        return [_odev(s) for s in satirlar]

    def parcalar(
        self, sinif_id: str, sadece_aktif: bool = False, bugun: date | None = None
    ) -> tuple[list[Parca], np.ndarray]:
        """Bir sınıfın tüm parçalarını ve vektörlerini döndürür. Başka sınıfın verisi asla gelmez."""
        sorgu = (
            "SELECT o.*, p.sira, p.metin, p.vektor FROM parcalar p "
            "JOIN odevler o ON o.odev_id = p.odev_id WHERE p.sinif_id = ? AND o.sinif_id = ?"
        )
        parametreler: list = [sinif_id, sinif_id]
        if sadece_aktif:
            sorgu += " AND (o.son_tarih IS NULL OR o.son_tarih >= ?)"
            parametreler.append((bugun or date.today()).isoformat())
        with self._kilit:
            satirlar = self._baglanti.execute(sorgu, parametreler).fetchall()
        if not satirlar:
            return [], np.zeros((0, 0), dtype=np.float32)
        parcalar = [Parca(odev=_odev(s[:9]), sira=s[9], metin=s[10]) for s in satirlar]
        vektorler = np.stack([np.frombuffer(s[11], dtype=np.float32) for s in satirlar])
        return parcalar, vektorler


    # --- Müfredat bilgi tabanı ----------------------------------------------

    def degismis_belgeler(self, belgeler: list[Belge]) -> list[Belge]:
        """Metni değişmemiş belgeleri ayıklar; yeniden yüklemede boşuna embedding hesaplanmaz."""
        with self._kilit:
            mevcut = dict(self._baglanti.execute("SELECT belge_id, ozet FROM belgeler").fetchall())
        return [b for b in belgeler if mevcut.get(b.belge_id) != _ozet(b)]

    def belgeleri_yaz(self, belgeler: list[Belge], vektorler: np.ndarray) -> None:
        if len(belgeler) != len(vektorler):
            raise ValueError("Belge ve vektör sayısı eşleşmiyor")
        with self._kilit, self._baglanti:
            self._baglanti.executemany(
                "INSERT OR REPLACE INTO belgeler VALUES (?,?,?,?,?,?,?,?)",
                [
                    (b.belge_id, b.tur, b.kazanim, b.sinif, b.metin,
                     json.dumps(b.meta, ensure_ascii=False), _ozet(b),
                     np.asarray(v, dtype=np.float32).tobytes())
                    for b, v in zip(belgeler, vektorler)
                ],
            )

    def belgeler(
        self,
        turler: tuple[str, ...] | None = None,
        azami_sinif: int | None = None,
        kazanimlar: tuple[str, ...] | None = None,
        idler: tuple[str, ...] | None = None,
    ) -> tuple[list[Belge], np.ndarray]:
        kosullar, parametreler = [], []
        for alan, degerler in (("tur", turler), ("kazanim", kazanimlar), ("belge_id", idler)):
            if degerler is not None:
                if not degerler:
                    return [], np.zeros((0, 0), dtype=np.float32)
                kosullar.append(f"{alan} IN ({','.join('?' * len(degerler))})")
                parametreler += list(degerler)
        if azami_sinif is not None:
            kosullar.append("(sinif IS NULL OR sinif <= ?)")
            parametreler.append(azami_sinif)
        sorgu = "SELECT belge_id, tur, kazanim, sinif, metin, meta, vektor FROM belgeler"
        if kosullar:
            sorgu += " WHERE " + " AND ".join(kosullar)
        with self._kilit:
            satirlar = self._baglanti.execute(sorgu, parametreler).fetchall()
        if not satirlar:
            return [], np.zeros((0, 0), dtype=np.float32)
        belgeler = [Belge(s[0], s[1], s[2], s[3], s[4], json.loads(s[5])) for s in satirlar]
        return belgeler, np.stack([np.frombuffer(s[6], dtype=np.float32) for s in satirlar])

    def belge_sayilari(self) -> dict[str, int]:
        with self._kilit:
            return dict(self._baglanti.execute("SELECT tur, COUNT(*) FROM belgeler GROUP BY tur").fetchall())


def _ozet(belge: Belge) -> str:
    icerik = json.dumps([belge.tur, belge.kazanim, belge.sinif, belge.metin, belge.meta], ensure_ascii=False, sort_keys=True)
    return hashlib.sha256(icerik.encode()).hexdigest()[:16]


def _odev(satir: tuple) -> Odev:
    return Odev(
        odev_id=satir[0],
        sinif_id=satir[1],
        ders=satir[2],
        baslik=satir[3],
        son_tarih=date.fromisoformat(satir[4]) if satir[4] else None,
        ipucu_modu=bool(satir[5]),
        sms_ozet=satir[6],
        sesli_ozet=satir[7],
    )
