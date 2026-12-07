from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.v1.api import api_router
from app.core.config import settings

# Ponto de entrada: manter composição global separada das regras dos módulos.
app = FastAPI(title=settings.app_name,version="0.1.0",description="API inicial do protótipo independente Portal CPS")
# Em produção, trocar a origem aberta por domínios explícitos e autorizados.
app.add_middleware(CORSMiddleware,allow_origins=settings.cors_origins,allow_credentials=True,allow_methods=["GET","POST","PUT","PATCH","DELETE","OPTIONS"],allow_headers=["Authorization","Content-Type"])
app.include_router(api_router,prefix=settings.api_v1_prefix)
@app.get("/",tags=["Root"])
def root():
    """Confirma que a API está acessível."""
    return {"name":settings.app_name,"status":"running","docs":"/docs"}
