from fastapi import APIRouter
from app.modules.health.router import router as health_router
# Registrar routers de cursos, unidades, eventos e projetos após definir seus contratos.
api_router = APIRouter()
api_router.include_router(health_router,tags=["Health"])
