"""Optional extension cards and a replaceable guide. The base lab runs locally."""

from typing import Literal

from fastapi import APIRouter
from pydantic import BaseModel, ConfigDict

router = APIRouter()


def question(prompt, choices, correct, why):
    return {"prompt": prompt, "choices": choices, "correct": correct, "why": why}


@router.get("/v1/lab/pack")
def pack():
    return {
        "fall": {
            "title": "Ay yolculuğu",
            "before": question(
                "Aynı yükseklikten bırakılan top nerede daha uzun süre düşer?",
                ["Dünya", "Ay", "Süre eşit"],
                1,
                "Ay'daki yerçekimi ivmesi daha küçüktür.",
            ),
            "after": question(
                "Hava direnci yokken aynı yükseklikten düşen topun süresini ne kısaltır?",
                ["Daha büyük yerçekimi ivmesi", "Daha ağır bir top", "Farklı bir renk"],
                0,
                "Aynı yolu daha büyük ivmeyle daha kısa sürede alır. Kütle bu denklemde yer almaz.",
            ),
        },
        "solution": {
            "title": "Boyayı ikiye katla",
            "before": question(
                "Son hacim sabitken daha çok boya çözünürse derişim nasıl değişir?",
                ["Azalır", "Aynı kalır", "Artar"],
                2,
                "Aynı hacme daha fazla boya düşer.",
            ),
            "after": question(
                "Son hacmi 250 mL olan çözeltide 1 g yerine 2 g boya kullanılırsa derişim nedir?",
                ["2 g/L", "8 g/L", "4 g/L"],
                1,
                "250 mL, 0,25 L eder. 2 ÷ 0,25 = 8 g/L.",
            ),
        },
        "leaf": {
            "title": "Yaprakları say",
            "before": question(
                "Aynı ışıkta iki eş yaprak yerine üç eş yaprak olursa toplam gösterge nasıl değişir?",
                ["Artar", "Azalır", "Aynı kalır"],
                0,
                "Işık alan her eş yaprak aynı katkıyı yapar.",
            ),
            "after": question(
                "Bu modelde ışık %25 iken tek yaprak 5 birim gösteriyor. Üç eş yaprak kaç birim gösterir?",
                ["5", "10", "15"],
                2,
                "Yapraklar birbirini gölgelemez. Üç eş yaprak 3 × 5 = 15 birim gösterir.",
            ),
        },
        "circuit": {
            "title": "Gerilimi değiştir",
            "before": question(
                "Direnç aynı kalırsa kapalı devrede gerilim arttığında akım nasıl değişir?",
                ["Azalır", "Artar", "Değişmez"],
                1,
                "Aynı dirençte akım gerilimle doğru orantılıdır.",
            ),
            "after": question(
                "10 Ω dirençte gerilimi 3 V yerine 6 V yaparsan akım ne olur?",
                ["0,6 A", "0,3 A", "6 A"],
                0,
                "6 V ÷ 10 Ω = 0,6 A.",
            ),
        },
    }


class Query(BaseModel):
    model_config = ConfigDict(extra="forbid")
    lab: Literal["fall", "solution", "leaf", "circuit"]
    axis: Literal[0, 1]


@router.post("/v1/lab/guide")
def guide(data: Query):
    # Temel's provider can replace this selection without receiving any student data.
    notes = {
        "fall": [
            "Yolun dört katına çıktığı iki ölçüm seç. Kronometredeki oranı yüksekliklerin oranıyla karşılaştır.",
            "Aynı topu, aynı yükseklikten bıraktığını düşün. Bir saniyede aldığı yolun Dünya ve Ay'da neden farklı olduğunu açıkla.",
        ],
        "solution": [
            "Boyayı iki kat büyük bir kaba yaydığını düşün. Aynı hacimdeki bir kaşıkta ne kadar boya kalır?",
            "Hacmi aynı iki bardağa farklı miktarda boya eklediğini düşün. Birim hacimdeki boya miktarını karşılaştır.",
        ],
        "leaf": [
            "Işık %25 iken ve %50 iken bulduğun değerleri karşılaştır. Işık ikiye katlanınca göstergenin de ikiye katlanıp katlanmadığına bak.",
            "Tek bir yaprağın göstergeye katkısını bul. Üç yaprağın katkısını toplama yoluyla tahmin et.",
        ],
        "circuit": [
            "10 ve 20 ohm seçeneklerini dene. İki ölçümde gerilimi aynı tutunca akımın nasıl değiştiğini açıkla.",
            "Direnci değiştirmeden iki farklı gerilim dene. İki sonuç için gerilimin akıma oranını hesapla.",
        ],
    }
    return {"source": "sample", "text": notes[data.lab][data.axis]}
