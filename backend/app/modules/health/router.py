from fastapi import APIRouter
router = APIRouter()
@router.get("/health")
def health_check():
    # Endpoint leve para health checks de deploy e monitoramento.
    return {"status":"ok","service":"portal-cps-api"}
