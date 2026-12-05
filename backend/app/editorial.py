import json

from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, ConfigDict, Field
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import EditorialAudit, Project, User
from app.security import require_roles

router = APIRouter(prefix="/api/v1/editorial", tags=["Editorial"])


class ProjectCreate(BaseModel):
    slug: str = Field(min_length=3, max_length=120, pattern=r"^[a-z0-9]+(?:-[a-z0-9]+)*$")
    title: str = Field(min_length=3, max_length=180)
    summary: str = Field(min_length=10, max_length=320)
    description: str = Field(default="", max_length=10000)
    category: str = Field(default="Projeto", max_length=80)
    unit_name: str = Field(default="Unidade demonstrativa", max_length=160)
    authors: str = Field(default="Autoria a confirmar", max_length=320)
    image_url: str | None = Field(default=None, max_length=500)
    is_demo: bool = True


class ProjectUpdate(BaseModel):
    model_config = ConfigDict(extra="forbid")
    slug: str | None = Field(default=None, min_length=3, max_length=120, pattern=r"^[a-z0-9]+(?:-[a-z0-9]+)*$")
    title: str | None = Field(default=None, min_length=3, max_length=180)
    summary: str | None = Field(default=None, min_length=10, max_length=320)
    description: str | None = Field(default=None, max_length=10000)
    category: str | None = Field(default=None, max_length=80)
    unit_name: str | None = Field(default=None, max_length=160)
    authors: str | None = Field(default=None, max_length=320)
    image_url: str | None = Field(default=None, max_length=500)
    is_demo: bool | None = None


class EditorialProjectOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    slug: str
    title: str
    summary: str
    description: str
    category: str
    unit_name: str
    authors: str
    image_url: str | None
    status: str
    is_demo: bool


def _get_project(db: Session, project_id: int) -> Project:
    project = db.get(Project, project_id)
    if project is None:
        raise HTTPException(status_code=404, detail="Projeto não encontrado.")
    return project


def _audit(db: Session, user: User, project: Project, action: str, details: dict | None = None):
    db.add(
        EditorialAudit(
            user_id=user.id,
            entity_type="project",
            entity_id=project.id,
            action=action,
            details=json.dumps(details or {}, ensure_ascii=False, sort_keys=True),
        )
    )


@router.get("/projects", response_model=list[EditorialProjectOut])
def list_editorial_projects(
    db: Session = Depends(get_db),
    user: User = Depends(require_roles("admin", "editor", "reviewer")),
):
    return db.scalars(select(Project).order_by(Project.created_at.desc(), Project.id.desc())).all()


@router.post("/projects", response_model=EditorialProjectOut, status_code=status.HTTP_201_CREATED)
def create_project(
    payload: ProjectCreate,
    db: Session = Depends(get_db),
    user: User = Depends(require_roles("admin", "editor")),
):
    if db.scalar(select(Project.id).where(Project.slug == payload.slug)):
        raise HTTPException(status_code=409, detail="Já existe um projeto com esse slug.")
    project = Project(**payload.model_dump(), status="draft")
    db.add(project)
    db.flush()
    _audit(db, user, project, "created", {"status": "draft"})
    db.commit()
    db.refresh(project)
    return project


@router.patch("/projects/{project_id}", response_model=EditorialProjectOut)
def update_project(
    project_id: int,
    payload: ProjectUpdate,
    db: Session = Depends(get_db),
    user: User = Depends(require_roles("admin", "editor")),
):
    project = _get_project(db, project_id)
    if project.status not in {"draft", "rejected"}:
        raise HTTPException(status_code=409, detail="Somente rascunhos ou itens rejeitados podem ser editados.")
    changes = payload.model_dump(exclude_unset=True)
    changes = {key: value for key, value in changes.items() if value is not None or key == "image_url"}
    if "slug" in changes and db.scalar(
        select(Project.id).where(Project.slug == changes["slug"], Project.id != project.id)
    ):
        raise HTTPException(status_code=409, detail="Já existe um projeto com esse slug.")
    for key, value in changes.items():
        setattr(project, key, value)
    if project.status == "rejected":
        project.status = "draft"
    _audit(db, user, project, "updated", {"fields": sorted(changes)})
    db.commit()
    db.refresh(project)
    return project


@router.post("/projects/{project_id}/submit", response_model=EditorialProjectOut)
def submit_project(
    project_id: int,
    db: Session = Depends(get_db),
    user: User = Depends(require_roles("admin", "editor")),
):
    project = _get_project(db, project_id)
    if project.status not in {"draft", "rejected"}:
        raise HTTPException(status_code=409, detail="Somente rascunhos podem ser enviados para revisão.")
    project.status = "in_review"
    _audit(db, user, project, "submitted_for_review")
    db.commit()
    db.refresh(project)
    return project


@router.post("/projects/{project_id}/publish", response_model=EditorialProjectOut)
def publish_project(
    project_id: int,
    db: Session = Depends(get_db),
    user: User = Depends(require_roles("admin", "reviewer")),
):
    project = _get_project(db, project_id)
    if project.status != "in_review":
        raise HTTPException(status_code=409, detail="O projeto precisa estar em revisão para ser publicado.")
    project.status = "published"
    _audit(db, user, project, "published")
    db.commit()
    db.refresh(project)
    return project


@router.post("/projects/{project_id}/reject", response_model=EditorialProjectOut)
def reject_project(
    project_id: int,
    reason: str,
    db: Session = Depends(get_db),
    user: User = Depends(require_roles("admin", "reviewer")),
):
    project = _get_project(db, project_id)
    if project.status != "in_review":
        raise HTTPException(status_code=409, detail="O projeto precisa estar em revisão para ser rejeitado.")
    if not reason.strip() or len(reason) > 1000:
        raise HTTPException(status_code=422, detail="Informe um motivo de até 1000 caracteres.")
    project.status = "rejected"
    _audit(db, user, project, "rejected", {"reason": reason.strip()})
    db.commit()
    db.refresh(project)
    return project


@router.delete("/projects/{project_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_project(
    project_id: int,
    db: Session = Depends(get_db),
    user: User = Depends(require_roles("admin")),
):
    project = _get_project(db, project_id)
    if project.status not in {"draft", "rejected"}:
        raise HTTPException(status_code=409, detail="Somente rascunhos ou itens rejeitados podem ser excluídos.")
    _audit(db, user, project, "deleted")
    db.delete(project)
    db.commit()
    return None


@router.get("/audit")
def list_audit(
    limit: int = 50,
    db: Session = Depends(get_db),
    user: User = Depends(require_roles("admin")),
):
    if limit < 1 or limit > 100:
        raise HTTPException(status_code=422, detail="O limite deve estar entre 1 e 100.")
    rows = db.scalars(
        select(EditorialAudit).order_by(EditorialAudit.created_at.desc(), EditorialAudit.id.desc()).limit(limit)
    ).all()
    return [
        {
            "id": row.id,
            "user_id": row.user_id,
            "entity_type": row.entity_type,
            "entity_id": row.entity_id,
            "action": row.action,
            "details": row.details,
            "created_at": row.created_at,
        }
        for row in rows
    ]
