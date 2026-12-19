"""Başlangıç (baseline) değerlendirmesi: modeli diyalog örneklerinde çalıştırır ve puanlar.

Her kayıtta son asistan mesajı hariç geçmiş modele verilir; modelin cevabı kurallara göre
puanlanır (puanla.py) ve referans cevapla karşılaştırılır (chrF).

Arka uçlar:
  --arka referans                       Referans cevapları puanlar (betik ve veri sağlaması, model gerekmez)
  --arka llamacpp --model x.gguf        llama-cpp-python ile yerel GGUF (CPU/GPU)
  --arka openai --url http://host:8000/v1 --model ad    vLLM / llama-server gibi OpenAI uyumlu sunucu
  --arka hf --model google/gemma-4-E4B-it [--adapter lora_klasoru]   transformers (+ peft), Colab için

Örnek:
  python baseline.py --veri ../veri/ornek --arka llamacpp --model gemma-4-E4B-it-Q4_K_M.gguf --etiket e4b-q4
Çıktı: sonuclar/<etiket>.jsonl (kayıt kayıt) ve sonuclar/<etiket>.ozet.json
"""
import argparse
import json
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from istemler import mesajlari_hazirla  # noqa: E402
from puanla import chrf, kontroller, ozetle  # noqa: E402


def oku(p):
    p = Path(p)
    return [json.loads(s) for s in p.read_text(encoding="utf-8").splitlines() if s.strip()] if p.exists() else []


def veri_yukle(klasor, bolum):
    k = Path(klasor)
    son = f".{bolum}.jsonl" if bolum else ".jsonl"
    kayitlar = oku(k / f"sms_diyalog{son}") + oku(k / f"ses_diyalog{son}")
    sorular = {s["id"]: s for s in oku(k / "soru_bankasi.jsonl")}
    return kayitlar, sorular


class Referans:
    def __init__(self, a):
        pass

    def uret(self, msgs, kayit):
        return kayit["mesajlar"][-1]["metin"], 0.0


class LlamaCpp:
    def __init__(self, a):
        from llama_cpp import Llama
        self.llm = Llama(model_path=a.model, n_ctx=4096, n_threads=a.thread, n_gpu_layers=a.gpu_katman, verbose=False)
        self.llm.create_chat_completion(messages=[{"role": "user", "content": "merhaba"}], max_tokens=4)
        self.a = a

    def uret(self, msgs, kayit):
        t0, ilk, out = time.time(), None, ""
        for ch in self.llm.create_chat_completion(messages=msgs, max_tokens=self.a.max_token,
                                                   temperature=self.a.sicaklik, stream=True):
            d = ch["choices"][0]["delta"].get("content")
            if d:
                ilk = ilk or time.time() - t0
                out += d
        return out, ilk or time.time() - t0


class OpenAIUyumlu:
    def __init__(self, a):
        self.a = a

    def uret(self, msgs, kayit):
        import urllib.request
        govde = json.dumps({"model": self.a.model, "messages": msgs, "max_tokens": self.a.max_token,
                            "temperature": self.a.sicaklik, "reasoning_effort": "none"}).encode()
        istek = urllib.request.Request(self.a.url.rstrip("/") + "/chat/completions", govde,
                                       {"Content-Type": "application/json"})
        with urllib.request.urlopen(istek, timeout=120) as y:
            return json.load(y)["choices"][0]["message"]["content"], None


class HF:
    def __init__(self, a):
        import torch
        from transformers import AutoModelForCausalLM, AutoTokenizer
        self.tok = AutoTokenizer.from_pretrained(a.model)
        self.model = AutoModelForCausalLM.from_pretrained(a.model, torch_dtype=torch.bfloat16, device_map="auto")
        if a.adapter:
            from peft import PeftModel
            self.model = PeftModel.from_pretrained(self.model, a.adapter)
        self.model.eval()
        self.a, self.torch = a, torch

    def uret(self, msgs, kayit):
        ids = self.tok.apply_chat_template(msgs, add_generation_prompt=True, return_tensors="pt").to(self.model.device)
        with self.torch.no_grad():
            out = self.model.generate(ids, max_new_tokens=self.a.max_token, do_sample=self.a.sicaklik > 0,
                                      temperature=max(self.a.sicaklik, 1e-5))
        return self.tok.decode(out[0, ids.shape[1]:], skip_special_tokens=True), None


ARKALAR = {"referans": Referans, "llamacpp": LlamaCpp, "openai": OpenAIUyumlu, "hf": HF}


def calistir(a, motor=None):
    """motor verilirse (uret(msgs, kayit) -> (metin, ilk_token_sn)) onu kullanır; Colab defteri böyle çağırır."""
    kayitlar, sorular = veri_yukle(a.veri, a.bolum)
    if a.limit:
        kayitlar = kayitlar[: a.limit]
    if not kayitlar:
        sys.exit(f"{a.veri} içinde diyalog bulunamadı (bolum={a.bolum!r})")
    motor = motor or ARKALAR[a.arka](a)
    cikis = Path(a.cikis)
    cikis.mkdir(parents=True, exist_ok=True)
    sonuclar = []
    with open(cikis / f"{a.etiket}.jsonl", "w", encoding="utf-8") as f:
        for r in kayitlar:
            msgs = mesajlari_hazirla(r, sorular, baglam=not a.baglamsiz)
            t0 = time.time()
            cikti, ilk = motor.uret(msgs, r)
            sure = time.time() - t0
            cikti = cikti.strip()
            k = kontroller(r, cikti, sorular.get(r.get("soru_id")))
            s = {"id": r["id"], "kanal": r["kanal"], "durum": r["durum"], "cikti": cikti,
                 "referans": r["mesajlar"][-1]["metin"], "karakter": len(cikti), "kontroller": k,
                 "tam_gecti": all(v for v in k.values() if v is not None),
                 "chrf": chrf(cikti, r["mesajlar"][-1]["metin"]),
                 "sure_sn": round(sure, 2), "ilk_token_sn": round(ilk, 2) if ilk else None,
                 "manuel_uygun": None, "manuel_not": ""}
            sonuclar.append(s)
            f.write(json.dumps(s, ensure_ascii=False) + "\n")
            isaret = "✓" if s["tam_gecti"] else "✗"
            hatali = [a_ for a_, v in k.items() if v is False]
            print(f"{isaret} {r['id']:9} {r['durum']:14} {s['sure_sn']:5.2f}s  {cikti[:90]!r} {hatali or ''}", flush=True)
    ozet = ozetle(sonuclar)
    ozet["_ayar"] = {k_: v for k_, v in vars(a).items()}
    (cikis / f"{a.etiket}.ozet.json").write_text(json.dumps(ozet, ensure_ascii=False, indent=1), encoding="utf-8")
    print("\nAlan              tam%   uzun%  sızdırmadı%  tepki%  chrF  süre(ort/p90)  n")
    for ad, o in ozet.items():
        if ad.startswith("_"):
            continue
        print(f"{ad:17} {o['tam_gecti']:5}  {o['uzunluk']!s:5}  {o['cevabi_sizdirmadi']!s:11}  "
              f"{o['tepki_uygun']!s:6}  {o['chrf']:4}  {o['sure_ort']}/{o['sure_p90']}  {o['n']}")
    return ozet


def yeniden_puanla(a):
    """Kaydedilmiş sonuçları modeli yeniden çalıştırmadan güncel kurallarla puanlar."""
    kayitlar, sorular = veri_yukle(a.veri, a.bolum)
    kmap = {r["id"]: r for r in kayitlar}
    yol = Path(a.yeniden_puanla)
    sonuclar = [json.loads(s) for s in yol.read_text(encoding="utf-8").splitlines() if s.strip()]
    for s in sonuclar:
        r = kmap[s["id"]]
        s["kontroller"] = kontroller(r, s["cikti"], sorular.get(r.get("soru_id")))
        s["tam_gecti"] = all(v for v in s["kontroller"].values() if v is not None)
    yol.write_text("".join(json.dumps(s, ensure_ascii=False) + "\n" for s in sonuclar), encoding="utf-8")
    ozet = ozetle(sonuclar)
    yol.with_suffix(".ozet.json").write_text(json.dumps(ozet, ensure_ascii=False, indent=1), encoding="utf-8")
    for ad, o in ozet.items():
        print(f"{ad:20} tam={o['tam_gecti']}  tepki={o['tepki_uygun']}  n={o['n']}")


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("--veri", default=str(Path(__file__).resolve().parent.parent / "veri" / "ornek"))
    p.add_argument("--bolum", default="", help="test / val / train (Musa'nın bölünmüş dosyaları için)")
    p.add_argument("--arka", choices=ARKALAR, default="referans")
    p.add_argument("--model", default="")
    p.add_argument("--adapter", default="")
    p.add_argument("--url", default="http://localhost:8000/v1")
    p.add_argument("--etiket", default="")
    p.add_argument("--cikis", default=str(Path(__file__).resolve().parent / "sonuclar"))
    p.add_argument("--baglamsiz", action="store_true", help="Soru bağlam paketini isteme ekleme")
    p.add_argument("--max-token", type=int, default=120)
    p.add_argument("--sicaklik", type=float, default=0.3)
    p.add_argument("--thread", type=int, default=4)
    p.add_argument("--gpu-katman", type=int, default=0)
    p.add_argument("--limit", type=int, default=0)
    p.add_argument("--yeniden-puanla", default="", help="Kaydedilmiş sonuç .jsonl dosyasını yeniden puanla")
    a = p.parse_args()
    if a.yeniden_puanla:
        return yeniden_puanla(a)
    a.etiket = a.etiket or a.arka
    calistir(a)


if __name__ == "__main__":
    main()
