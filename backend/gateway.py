"""Expose only provider callbacks on the tunnel port. The student API stays local."""

from fastapi import FastAPI

from channels import webhooks

app = FastAPI(openapi_url=None, docs_url=None, redoc_url=None)
app.include_router(webhooks)
