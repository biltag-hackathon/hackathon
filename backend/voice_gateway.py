"""Voice-only origin. The public relay proves it has reached this machine before POST."""

import base64
from pathlib import Path

from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey
from fastapi import FastAPI, Query
from fastapi.responses import PlainTextResponse

from channels import voice
from team_calls import router as team_router


def create_app(key_path: Path):
    app = FastAPI(openapi_url=None, docs_url=None, redoc_url=None)
    app.add_api_route("/webhooks/voice", voice, methods=["POST"])
    app.include_router(team_router)

    @app.get("/_voice/proof")
    def proof(nonce: str = Query(pattern=r"^[a-f0-9]{64}$")):
        key = Ed25519PrivateKey.from_private_bytes(key_path.read_bytes())
        signature = key.sign(b"esitai-voice-v1:" + nonce.encode("ascii"))
        return PlainTextResponse(
            base64.b64encode(signature), headers={"Cache-Control": "no-store"}
        )

    return app


app = create_app(Path.home() / ".config" / "esitai" / "voice-origin.key")
