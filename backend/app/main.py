import os
from fastapi import Depends, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import Course, Event, Opportunity, Project, Unit
from app.schemas import CourseOut, EventOut, OpportunityOut, ProjectOut, UnitOut
from app.auth import router as auth_router
from app.security import require_roles
from app.editorial import router as editorial_router
from app.editorial_collections import router as collections_router
from app.submissions import router as submissions_router
from app.rate_limit import limiter
from slowapi import _rate_limit_exceeded_handler
from slowapi.errors import RateLimitExceeded

app = FastAPI(title="Portal CPS API", description="API pública e editorial do projeto acadêmico independente Portal CPS.", version="0.3.0")
app.include_router(auth_router)
app.include_router(editorial_router)
app.include_router(collections_router)
app.include_router(submissions_router)
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

allowed_origins = os.getenv("CORS_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173").split(",")
app.add_middleware(CORSMiddleware, allow_origins=[origin.strip() for origin in allowed_origins if origin.strip()], allow_credentials=False, allow_methods=["GET", "POST", "PATCH", "DELETE", "OPTIONS"], allow_headers=["*"])


@app.get("/api/v1/admin/health", tags=["Editorial"], dependencies=[Depends(require_roles("admin"))])
def editorial_health() -> dict[str, str]:
    return {"status": "ok", "scope": "admin"}


@app.get("/health", tags=["Health"])
def health_check() -> dict[str, str]:
    return {"status": "ok", "service": "portal-cps-api"}


@app.get("/api/v1/projects", response_model=list[ProjectOut], tags=["Projects"])
def list_projects(q: str | None = None, db: Session = Depends(get_db)):
    statement = select(Project).where(Project.status == "published").order_by(Project.id.desc())
    if q:
        statement = statement.where(Project.title.ilike(f"%{q}%"))
    return db.scalars(statement).all()


@app.get("/api/v1/projects/{slug}", response_model=ProjectOut, tags=["Projects"])
def get_project(slug: str, db: Session = Depends(get_db)):
    project = db.scalar(select(Project).where(Project.slug == slug, Project.status == "published"))
    if project is None:
        raise HTTPException(status_code=404, detail="Projeto não encontrado")
    return project


@app.get("/api/v1/units", response_model=list[UnitOut], tags=["Units"])
def list_units(db: Session = Depends(get_db)):
    return db.scalars(select(Unit).where(Unit.status == "published").order_by(Unit.name)).all()


@app.get("/api/v1/events", response_model=list[EventOut], tags=["Events"])
def list_events(db: Session = Depends(get_db)):
    return db.scalars(select(Event).where(Event.status == "published").order_by(Event.id.desc())).all()


@app.get("/api/v1/opportunities", response_model=list[OpportunityOut], tags=["Opportunities"])
def list_opportunities(db: Session = Depends(get_db)):
    return db.scalars(select(Opportunity).where(Opportunity.status == "published").order_by(Opportunity.id.desc())).all()



@app.get("/api/v1/courses", response_model=list[CourseOut], tags=["Courses"])
def list_courses(
    q: str | None = None,
    area: str | None = None,
    modality: str | None = None,
    unit_id: int | None = None,
    limit: int = 50,
    offset: int = 0,
    db: Session = Depends(get_db),
):
    if limit < 1 or limit > 100 or offset < 0:
        raise HTTPException(status_code=422, detail="Paginação inválida.")
    statement = select(Course).where(Course.status == "published").order_by(Course.name)
    if q:
        statement = statement.where(Course.name.ilike(f"%{q}%"))
    if area:
        statement = statement.where(Course.area.ilike(f"%{area}%"))
    if modality:
        statement = statement.where(Course.modality == modality)
    if unit_id:
        statement = statement.where(Course.unit_id == unit_id)
    return db.scalars(statement.offset(offset).limit(limit)).all()


@app.get("/api/v1", tags=["API"])
def api_root() -> dict[str, str]:
    return {"message": "Portal CPS API — v1"}
