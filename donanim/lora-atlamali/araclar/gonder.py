"""Bilgisayar ile LoRa kartları arasında dosya taşır (USB kablosu).

Vericiye dosya yükle (karta yüklenen dosya LoRa ile yayınlanır):
    uv run --with pyserial araclar/gonder.py gonder /dev/cu.usbserial-XXXX ders.webp

Alıcıdan tamamlanan dosyayı al ve parmak izini kontrol et:
    uv run --with pyserial araclar/gonder.py al /dev/cu.usbserial-YYYY cikti.bin

Bağlı kartları listele:
    uv run --with pyserial araclar/gonder.py liste
"""

import base64
import hashlib
import pathlib
import sys
import time

import serial
from serial.tools import list_ports

MAX_FILE = 64 * 1024


def open_port(port: str) -> serial.Serial:
    # ESP32 kartları port açılınca DTR/RTS ile yeniden başlar: hatları bırak, açılışı bekle
    s = serial.Serial()
    s.port, s.baudrate, s.timeout = port, 115200, 1
    s.dtr = s.rts = False
    s.open()
    time.sleep(1.8)
    s.reset_input_buffer()
    return s


def wait_for(s: serial.Serial, prefix: str, seconds: float = 10) -> str:
    end = time.time() + seconds
    while time.time() < end:
        line = s.readline().decode("utf-8", "replace").strip()
        if line:
            print("  kart:", line)
        if line.startswith(prefix):
            return line
        if line.startswith("HATA"):
            raise SystemExit(line)
    raise SystemExit(f"Kart yanıt vermedi ({prefix} bekleniyordu).")


def send(port: str, path: str) -> None:
    data = pathlib.Path(path).read_bytes()
    if not 0 < len(data) <= MAX_FILE:
        raise SystemExit(
            f"Dosya {len(data)} bayt; en fazla {MAX_FILE} bayt olabilir. "
            "Resmi küçültüp WebP'ye çevirin, metni zip'leyin."
        )
    name = pathlib.Path(path).name[:40].replace(" ", "_")
    digest = hashlib.sha256(data).hexdigest()
    with open_port(port) as s:
        s.write(f"DOSYA {len(data)} {name}\n".encode())
        wait_for(s, "HAZIR")
        for i in range(0, len(data), 1024):
            s.write(data[i : i + 1024])
            time.sleep(0.02)
        line = wait_for(s, "ALINDI", 20)
    if digest not in line:
        raise SystemExit("Parmak izi eşleşmedi, tekrar deneyin.")
    sure = len(data) / 600
    print(f"Vericiye yüklendi: {name}, {len(data)} bayt, sha256 {digest[:16]}…")
    print(f"LoRa yayını başladı (SF7'de yaklaşık {sure:.0f}–{sure * 2:.0f} sn).")


def receive(port: str, out: str) -> None:
    with open_port(port) as s:
        s.write(b"AL\n")
        head = wait_for(s, "BASLA", 5).split()
        size, name, digest = int(head[1]), head[2], head[3]
        lines = []
        while True:
            line = s.readline().decode().strip()
            if line == "BITTI":
                break
            if not line and not s.in_waiting:
                raise SystemExit("Aktarım yarıda kesildi.")
            lines.append(line)
    data = base64.b64decode("".join(lines))
    ok = len(data) == size and hashlib.sha256(data).hexdigest() == digest
    pathlib.Path(out).write_bytes(data)
    print(f"{name}: {len(data)} bayt -> {out}  parmak izi {'DOĞRU' if ok else 'YANLIŞ'}")
    if not ok:
        raise SystemExit(1)


def ports() -> None:
    for p in list_ports.comports():
        print(p.device, "-", p.description)


if __name__ == "__main__":
    args = sys.argv[1:]
    if args[:1] == ["gonder"] and len(args) == 3:
        send(args[1], args[2])
    elif args[:1] == ["al"] and len(args) == 3:
        receive(args[1], args[2])
    elif args[:1] == ["liste"]:
        ports()
    else:
        print(__doc__)
        sys.exit(2)
