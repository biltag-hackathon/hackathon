#!/usr/bin/env bash
# EşitAI SMS + telefon asistanı: tek komutla model sunucusu + asistan servisi.
#
#   ./calistir.sh            # modeli indirir (yoksa), model sunucusunu (:8080) ve asistanı (:8000) başlatır
#   ./calistir.sh deneme     # aynısı + SMS ve telefon senaryolarını uçtan uca çalıştırıp süreleri yazar
#
# Ayarlar (ortam değişkeni):
#   ESITAI_MOTOR=llamacpp | vllm   llamacpp: CPU'da GGUF (varsayılan). vllm: GPU (önerilen, ~10 kat hızlı)
#   ESITAI_GGUF=yol.gguf           ince ayarlı GGUF (Colab çıktısı). Yoksa temel E4B Q4_K_M indirilir.
#   ESITAI_LORA=klasor             vllm ile LoRA adaptörü (Colab'ın lora/ klasörü)
#   ESITAI_RAG_URL=http://...      Temel'in RAG servisi (yoksa yerel soru bankası)
#   MODEL_PORT=8080 PORT=8000 MODELLER=./modeller
# Musa'nın verisiyle ince ayar bitince yalnızca ESITAI_GGUF ya da ESITAI_LORA değişir; kod aynı kalır.
set -euo pipefail
cd "$(dirname "$0")"
MODELLER=${MODELLER:-./modeller}
MODEL_PORT=${MODEL_PORT:-8080}
PORT=${PORT:-8000}
MOTOR=${ESITAI_MOTOR:-llamacpp}
export HF_HUB_DISABLE_XET=1 NO_PROXY="${NO_PROXY:-},127.0.0.1,localhost"
mkdir -p "$MODELLER" ciktilar

python3 -c "import fastapi, uvicorn, faster_whisper, ema_lightning, llama_cpp.server" 2>/dev/null \
  || pip install -q -r requirements.txt

# Whisper (telefon STT)
if [ -z "${ESITAI_WHISPER:-}" ]; then
  ESITAI_WHISPER="$MODELLER/whisper-turbo"
  [ -f "$ESITAI_WHISPER/model.bin" ] || python3 -c "from huggingface_hub import snapshot_download as s; s('deepdml/faster-whisper-large-v3-turbo-ct2', local_dir='$ESITAI_WHISPER')"
fi
export ESITAI_WHISPER

# Model sunucusu (OpenAI uyumlu)
if ! curl -s -m 2 "http://127.0.0.1:$MODEL_PORT/v1/models" >/dev/null; then
  if [ "$MOTOR" = vllm ]; then
    ARG=(google/gemma-4-E4B-it --served-model-name esitai-temel --max-model-len 4096 --port "$MODEL_PORT")
    if [ -n "${ESITAI_LORA:-}" ]; then ARG+=(--enable-lora --lora-modules "esitai=$ESITAI_LORA"); ADI=esitai; else ADI=esitai-temel; fi
    vllm serve "${ARG[@]}" > ciktilar/model_sunucusu.log 2>&1 &
  else
    GGUF=${ESITAI_GGUF:-$MODELLER/gemma-4-E4B-it-Q4_K_M.gguf}
    [ -f "$GGUF" ] || python3 -c "from huggingface_hub import hf_hub_download as h; h('unsloth/gemma-4-E4B-it-GGUF', 'gemma-4-E4B-it-Q4_K_M.gguf', local_dir='$MODELLER')"
    python3 -m llama_cpp.server --model "$GGUF" --model_alias esitai --n_ctx 4096 --n_threads "$(nproc)" \
      --host 127.0.0.1 --port "$MODEL_PORT" > ciktilar/model_sunucusu.log 2>&1 &
    ADI=esitai
  fi
  echo "model sunucusu açılıyor (ilk açılış birkaç dakika sürebilir)..."
  for _ in $(seq 1 120); do curl -s -m 2 "http://127.0.0.1:$MODEL_PORT/v1/models" >/dev/null && break; sleep 5; done
fi
unset ESITAI_GGUF  # asistan modeli süreç içinde değil, sunucudan kullansın
export ESITAI_MODEL_URL="http://127.0.0.1:$MODEL_PORT/v1" ESITAI_MODEL_ADI=${ADI:-esitai} ESITAI_MODEL_ZAMAN_ASIMI=${ESITAI_MODEL_ZAMAN_ASIMI:-60}
echo "model: $ESITAI_MODEL_URL ($ESITAI_MODEL_ADI)"

if [ "${1:-}" = deneme ]; then
  python3 -m asistan.uctan_uca sms | tee ciktilar/sms_deneme.txt
  [ -f ciktilar/ogrenci/1_evet.wav ] || python3 -m asistan.uctan_uca ogrenci-sesleri ciktilar/ogrenci
  python3 -m asistan.telefon_deneme ciktilar/ogrenci/*.wav --kaydet ciktilar/arama.wav | tee ciktilar/telefon_deneme.txt
else
  echo "asistan: http://0.0.0.0:$PORT  (/saglik, /asistan/sms, /webhooks/sms, /telefon/twiml, /telefon/medya)"
  exec uvicorn asistan.servis:app --host 0.0.0.0 --port "$PORT"
fi
