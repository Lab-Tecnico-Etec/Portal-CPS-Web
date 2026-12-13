from fastapi import APIRouter
from app.modules.auth.router import router as auth_router
from app.modules.courses.router import router as courses_router
from app.modules.events.router import router as events_router
from app.modules.health.router import router as health_router
from app.modules.units.router import router as units_router

api_router = APIRouter()
api_router.include_router(health_router, tags=["Health"])
api_router.include_router(auth_router, prefix="/auth", tags=["Authentication"])
api_router.include_router(courses_router, prefix="/courses", tags=["Courses"])
api_router.include_router(units_router, prefix="/units", tags=["Units"])
api_router.include_router(events_router, prefix="/events", tags=["Events"])
