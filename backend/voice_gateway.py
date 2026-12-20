"""Voice-only origin. The public relay proves it has reached this machine before POST."""

import base64
import hmac
import os
from pathlib import Path

from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey
from fastapi import FastAPI, Query
from fastapi.responses import PlainTextResponse

from channels import voice
from team_calls import router as team_router


def create_app(key_path: Path):
    app = FastAPI(openapi_url=None, docs_url=None, redoc_url=None)
    if os.getenv("ESITAI_VOICE_DSN"):
        from voice_store import request_scope

        @app.middleware("http")
        async def private_request(request, call_next):
            token = os.getenv("ESITAI_RELAY_TOKEN")
            if token and not hmac.compare_digest(
                request.headers.get("x-esitai-relay", "").encode(), token.encode()
            ):
                return PlainTextResponse("", status_code=403)
            with request_scope():
                try:
                    response = await call_next(request)
                except Exception:  # noqa: BLE001 - never return DB or provider data to a caller
                    return PlainTextResponse(
                        "", status_code=503, headers={"Cache-Control": "no-store"}
                    )
                response.headers["Cache-Control"] = "private, no-store"
                return response

    app.add_api_route("/webhooks/voice", voice, methods=["POST"])
    app.include_router(team_router)

    @app.get("/_voice/proof")
    def proof(nonce: str = Query(pattern=r"^[a-f0-9]{64}$")):
        raw = (
            base64.b64decode(os.environ["ESITAI_VOICE_SIGNING_KEY"], validate=True)
            if os.getenv("ESITAI_VOICE_DSN")
            else key_path.read_bytes()
        )
        key = Ed25519PrivateKey.from_private_bytes(raw)
        signature = key.sign(b"esitai-voice-v1:" + nonce.encode("ascii"))
        return PlainTextResponse(
            base64.b64encode(signature), headers={"Cache-Control": "no-store"}
        )

    return app


app = create_app(Path.home() / ".config" / "esitai" / "voice-origin.key")
