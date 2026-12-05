import json

from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, ConfigDict, Field
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import Course, EditorialAudit, Event, Opportunity, Unit, User
from app.security import require_roles

router = APIRouter(prefix="/api/v1/editorial/collections", tags=["Editorial collections"])
MODELS = {"units": Unit, "events": Event, "opportunities": Opportunity, "courses": Course}


class CollectionInput(BaseModel):
    model_config = ConfigDict(extra="forbid")
    slug: str | None = Field(default=None, min_length=3, max_length=120, pattern=r"^[a-z0-9]+(?:-[a-z0-9]+)*$")
    title: str | None = Field(default=None, min_length=3, max_length=180)
    name: str | None = Field(default=None, min_length=3, max_length=180)
    summary: str | None = Field(default=None, min_length=10, max_length=320)
    description: str | None = Field(default="", max_length=10000)
    city: str | None = Field(default="", max_length=120)\n    unit_id: int | None = None\n    area: str | None = Field(default="", max_length=120)\n    modality: str | None = Field(default="", max_length=80)\n    level: str | None = Field(default="", max_length=80)
    starts_at: str | None = Field(default="", max_length=40)
    location: str | None = Field(default="A definir", max_length=180)
    organization: str | None = Field(default="Organização demonstrativa", max_length=180)
    deadline: str | None = Field(default="", max_length=40)
    is_demo: bool = True


def _model(collection: str):
    model = MODELS.get(collection)
    if model is None:
        raise HTTPException(status_code=404, detail="Coleção editorial não encontrada.")
    return model


def _audit(db: Session, user: User, collection: str, record_id: int, action: str, details=None):
    db.add(EditorialAudit(
        user_id=user.id,
        entity_type=collection,
        entity_id=record_id,
        action=action,
        details=json.dumps(details or {}, ensure_ascii=False, sort_keys=True),
    ))


def _validate_required(collection: str, values: dict):
    required = {
        "units": ("slug", "name"),
        "events": ("slug", "title", "summary"),
        "opportunities": ("slug", "title", "summary"),\n        "courses": ("slug", "name"),
    }[collection]
    missing = [field for field in required if not values.get(field)]
    if missing:
        raise HTTPException(status_code=422, detail=f"Campos obrigatórios: {', '.join(missing)}")


@router.get("/{collection}")
def list_collection(
    collection: str,
    db: Session = Depends(get_db),
    user: User = Depends(require_roles("admin", "editor", "reviewer")),
):
    model = _model(collection)
    return db.scalars(select(model).order_by(model.id.desc())).all()


@router.post("/{collection}", status_code=status.HTTP_201_CREATED)
def create_collection_record(
    collection: str,
    payload: CollectionInput,
    db: Session = Depends(get_db),
    user: User = Depends(require_roles("admin", "editor")),
):
    model = _model(collection)
    values = payload.model_dump(exclude_unset=True)
    _validate_required(collection, values)
    if db.scalar(select(model.id).where(model.slug == values["slug"])):
        raise HTTPException(status_code=409, detail="Já existe um registro com esse slug.")
    record = model(**values, status="draft")
    db.add(record)
    db.flush()
    _audit(db, user, collection, record.id, "created", {"status": "draft"})
    db.commit()
    db.refresh(record)
    return record


@router.patch("/{collection}/{record_id}")
def update_collection_record(
    collection: str,
    record_id: int,
    payload: CollectionInput,
    db: Session = Depends(get_db),
    user: User = Depends(require_roles("admin", "editor")),
):
    model = _model(collection)
    record = db.get(model, record_id)
    if record is None:
        raise HTTPException(status_code=404, detail="Registro não encontrado.")
    if record.status not in {"draft", "rejected"}:
        raise HTTPException(status_code=409, detail="Somente rascunhos ou itens rejeitados podem ser editados.")
    changes = payload.model_dump(exclude_unset=True)
    if not changes:
        raise HTTPException(status_code=422, detail="Informe ao menos um campo.")
    _validate_required(collection, {**{field: getattr(record, field, None) for field in ("slug", "name", "title", "summary")}, **changes})
    if "slug" in changes and db.scalar(select(model.id).where(model.slug == changes["slug"], model.id != record.id)):
        raise HTTPException(status_code=409, detail="Já existe um registro com esse slug.")
    for key, value in changes.items():
        if hasattr(record, key):
            setattr(record, key, value)
    if record.status == "rejected":
        record.status = "draft"
    _audit(db, user, collection, record.id, "updated", {"fields": sorted(changes)})
    db.commit()
    db.refresh(record)
    return record


@router.post("/{collection}/{record_id}/submit")
def submit_collection_record(
    collection: str,
    record_id: int,
    db: Session = Depends(get_db),
    user: User = Depends(require_roles("admin", "editor")),
):
    model = _model(collection)
    record = db.get(model, record_id)
    if record is None:
        raise HTTPException(status_code=404, detail="Registro não encontrado.")
    if record.status not in {"draft", "rejected"}:
        raise HTTPException(status_code=409, detail="Somente rascunhos podem ser enviados para revisão.")
    record.status = "in_review"
    _audit(db, user, collection, record.id, "submitted_for_review")
    db.commit()
    db.refresh(record)
    return record


@router.post("/{collection}/{record_id}/publish")
def publish_collection_record(
    collection: str,
    record_id: int,
    db: Session = Depends(get_db),
    user: User = Depends(require_roles("admin", "reviewer")),
):
    model = _model(collection)
    record = db.get(model, record_id)
    if record is None:
        raise HTTPException(status_code=404, detail="Registro não encontrado.")
    if record.status != "in_review":
        raise HTTPException(status_code=409, detail="O registro precisa estar em revisão.")
    record.status = "published"
    _audit(db, user, collection, record.id, "published")
    db.commit()
    db.refresh(record)
    return record


@router.post("/{collection}/{record_id}/reject")
def reject_collection_record(
    collection: str,
    record_id: int,
    reason: str,
    db: Session = Depends(get_db),
    user: User = Depends(require_roles("admin", "reviewer")),
):
    model = _model(collection)
    record = db.get(model, record_id)
    if record is None:
        raise HTTPException(status_code=404, detail="Registro não encontrado.")
    if record.status != "in_review":
        raise HTTPException(status_code=409, detail="O registro precisa estar em revisão.")
    if not reason.strip() or len(reason) > 1000:
        raise HTTPException(status_code=422, detail="Informe um motivo de até 1000 caracteres.")
    record.status = "rejected"
    _audit(db, user, collection, record.id, "rejected", {"reason": reason.strip()})
    db.commit()
    db.refresh(record)
    return record


@router.delete("/{collection}/{record_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_collection_record(
    collection: str,
    record_id: int,
    db: Session = Depends(get_db),
    user: User = Depends(require_roles("admin")),
):
    model = _model(collection)
    record = db.get(model, record_id)
    if record is None:
        raise HTTPException(status_code=404, detail="Registro não encontrado.")
    if record.status not in {"draft", "rejected"}:
        raise HTTPException(status_code=409, detail="Somente rascunhos ou itens rejeitados podem ser excluídos.")
    _audit(db, user, collection, record.id, "deleted")
    db.delete(record)
    db.commit()
    return None
