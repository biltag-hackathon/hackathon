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
CREATE TABLE IF NOT EXISTS ogretmen_sorulari (
    soru_id   INTEGER PRIMARY KEY AUTOINCREMENT,
    odev_id   TEXT NOT NULL REFERENCES odevler(odev_id) ON DELETE CASCADE,
    sinif_id  TEXT NOT NULL,
    sira      INTEGER NOT NULL,
    soru      TEXT NOT NULL,
    cevap     TEXT,
    cozum     TEXT,
    ipucu     TEXT,
    yardim    TEXT NOT NULL,
    vektor    BLOB NOT NULL
);
CREATE INDEX IF NOT EXISTS ix_ogretmen_sorulari_sinif ON ogretmen_sorulari(sinif_id);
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

# Öğretmenin seçtiği yardım düzeyi: asistan cevabı söyleyebilir mi, yalnızca ipucu mu verir, hiç mi yardım etmez.
YARDIM_DUZEYLERI = ("cevap", "ipucu", "yok")
KAYNAK_TURLERI = ("odev", "konu")

# Sütunlar açıkça sıralanır; eski veritabanlarına sonradan eklenen sütunlar sona düştüğü için `SELECT *` kullanılmaz.
_ODEV_SUTUNLARI = "odev_id, sinif_id, ders, baslik, son_tarih, sms_ozet, sesli_ozet, tur, yardim"
_ODEV_SUTUN_SAYISI = 9

# SMS etiketinde okunması kolay olsun diye karışabilecek karakterler (0/O, 1/I) çıkarıldı.
_KIMLIK_HARFLERI = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"


@dataclass(frozen=True)
class Odev:
    """Öğretmenin sınıfa yüklediği kaynak: ödev ya da konu anlatımı."""

    odev_id: str
    sinif_id: str
    ders: str
    baslik: str
    son_tarih: date | None
    sms_ozet: str
    sesli_ozet: str
    tur: str = "odev"  # odev | konu
    yardim: str = "ipucu"  # sorularda varsayılan yardım düzeyi: cevap | ipucu | yok


@dataclass(frozen=True)
class OgretmenSorusu:
    """Öğretmenin yüklediği soru; cevap ve çözüm yalnızca yardım düzeyi izin verirse öğrenciye ulaşır."""

    soru_id: int
    odev: Odev
    sira: int
    soru: str
    cevap: str | None
    cozum: str | None
    ipucu: str | None
    yardim: str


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
        self._sutun_ekle("odevler", "tur", "TEXT NOT NULL DEFAULT 'odev'")
        self._sutun_ekle("odevler", "yardim", "TEXT NOT NULL DEFAULT 'ipucu'")
        self._kilit = threading.Lock()

    def _sutun_ekle(self, tablo: str, sutun: str, tanim: str) -> None:
        """Önceki sürümle oluşturulmuş veritabanlarını yeni sütunlarla günceller."""
        mevcut = {s[1] for s in self._baglanti.execute(f"PRAGMA table_info({tablo})")}
        if sutun not in mevcut:
            self._baglanti.execute(f"ALTER TABLE {tablo} ADD COLUMN {sutun} {tanim}")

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
        sms_ozet: str,
        sesli_ozet: str,
        parcalar: list[str],
        vektorler: np.ndarray,
        tur: str = "odev",
        yardim: str = "ipucu",
        sorular: list[dict] | None = None,
        soru_vektorleri: np.ndarray | None = None,
    ) -> Odev:
        sorular = sorular or []
        if len(parcalar) != len(vektorler):
            raise ValueError("Parça ve vektör sayısı eşleşmiyor")
        if sorular and (soru_vektorleri is None or len(sorular) != len(soru_vektorleri)):
            raise ValueError("Soru ve vektör sayısı eşleşmiyor")
        if tur not in KAYNAK_TURLERI:
            raise ValueError(f"Kaynak türü {KAYNAK_TURLERI} olmalı")
        for duzey in [yardim, *(s.get("yardim") or yardim for s in sorular)]:
            if duzey not in YARDIM_DUZEYLERI:
                raise ValueError(f"Yardım düzeyi {YARDIM_DUZEYLERI} olmalı: {duzey}")
        with self._kilit, self._baglanti:
            odev = Odev(
                odev_id=self._yeni_kimlik(),
                sinif_id=sinif_id,
                ders=ders,
                baslik=baslik,
                son_tarih=son_tarih,
                sms_ozet=sms_ozet,
                sesli_ozet=sesli_ozet,
                tur=tur,
                yardim=yardim,
            )
            self._baglanti.execute(
                "INSERT INTO odevler (odev_id, sinif_id, ders, baslik, son_tarih, ipucu_modu, sms_ozet, "
                "sesli_ozet, olusturma, tur, yardim) VALUES (?,?,?,?,?,?,?,?,?,?,?)",
                (
                    odev.odev_id, sinif_id, ders, baslik,
                    son_tarih.isoformat() if son_tarih else None,
                    int(yardim != "cevap"), sms_ozet, sesli_ozet,
                    datetime.now(timezone.utc).isoformat(), tur, yardim,
                ),
            )
            self._baglanti.executemany(
                "INSERT INTO ogretmen_sorulari (odev_id, sinif_id, sira, soru, cevap, cozum, ipucu, yardim, vektor) "
                "VALUES (?,?,?,?,?,?,?,?,?)",
                [
                    (odev.odev_id, sinif_id, i, s["soru"], s.get("cevap"), s.get("cozum"), s.get("ipucu"),
                     s.get("yardim") or yardim, np.asarray(v, dtype=np.float32).tobytes())
                    for i, (s, v) in enumerate(zip(sorular, soru_vektorleri if sorular else []), start=1)
                ],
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
        sorgu = f"SELECT {_ODEV_SUTUNLARI} FROM odevler WHERE sinif_id = ?"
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
        sutunlar = ", ".join(f"o.{c.strip()}" for c in _ODEV_SUTUNLARI.split(","))
        sorgu = (
            f"SELECT {sutunlar}, p.sira, p.metin, p.vektor FROM parcalar p "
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
        n = _ODEV_SUTUN_SAYISI
        parcalar = [Parca(odev=_odev(s[:n]), sira=s[n], metin=s[n + 1]) for s in satirlar]
        vektorler = np.stack([np.frombuffer(s[n + 2], dtype=np.float32) for s in satirlar])
        return parcalar, vektorler

    def sorular(
        self,
        sinif_id: str,
        odev_id: str | None = None,
        sadece_aktif: bool = False,
        bugun: date | None = None,
    ) -> tuple[list[OgretmenSorusu], np.ndarray]:
        """Bir sınıfın öğretmen sorularını ve vektörlerini döndürür. Başka sınıfın sorusu asla gelmez."""
        sutunlar = ", ".join(f"o.{c.strip()}" for c in _ODEV_SUTUNLARI.split(","))
        sorgu = (
            f"SELECT {sutunlar}, s.soru_id, s.sira, s.soru, s.cevap, s.cozum, s.ipucu, s.yardim, s.vektor "
            "FROM ogretmen_sorulari s JOIN odevler o ON o.odev_id = s.odev_id "
            "WHERE s.sinif_id = ? AND o.sinif_id = ?"
        )
        parametreler: list = [sinif_id, sinif_id]
        if odev_id:
            sorgu += " AND o.odev_id = ?"
            parametreler.append(odev_id)
        if sadece_aktif:
            sorgu += " AND (o.son_tarih IS NULL OR o.son_tarih >= ?)"
            parametreler.append((bugun or date.today()).isoformat())
        sorgu += " ORDER BY o.olusturma DESC, s.sira"
        with self._kilit:
            satirlar = self._baglanti.execute(sorgu, parametreler).fetchall()
        if not satirlar:
            return [], np.zeros((0, 0), dtype=np.float32)
        n = _ODEV_SUTUN_SAYISI
        sorular = [
            OgretmenSorusu(soru_id=s[n], odev=_odev(s[:n]), sira=s[n + 1], soru=s[n + 2], cevap=s[n + 3],
                           cozum=s[n + 4], ipucu=s[n + 5], yardim=s[n + 6])
            for s in satirlar
        ]
        return sorular, np.stack([np.frombuffer(s[n + 7], dtype=np.float32) for s in satirlar])

    def soru_sayilari(self, sinif_id: str) -> dict[str, int]:
        with self._kilit:
            return dict(self._baglanti.execute(
                "SELECT odev_id, COUNT(*) FROM ogretmen_sorulari WHERE sinif_id = ? GROUP BY odev_id", (sinif_id,)
            ).fetchall())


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
        sms_ozet=satir[5],
        sesli_ozet=satir[6],
        tur=satir[7],
        yardim=satir[8],
    )
