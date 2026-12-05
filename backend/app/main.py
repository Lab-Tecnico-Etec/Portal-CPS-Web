from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="Portal CPS API",
    description="API do protótipo acadêmico independente Portal CPS.",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=False,
    allow_methods=["GET"],
    allow_headers=["*"],
)


@app.get("/health", tags=["Health"])
def health_check() -> dict[str, str]:
    return {"status": "ok", "service": "portal-cps-api"}


@app.get("/api/v1", tags=["API"])
def api_root() -> dict[str, str]:
    return {"message": "Portal CPS API — versão inicial"}
