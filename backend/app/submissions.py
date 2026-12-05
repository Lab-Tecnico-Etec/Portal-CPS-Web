import hashlib
import json
import secrets
from datetime import datetime, timezone
from typing import Literal

from fastapi import APIRouter, Depends, HTTPException, Request, status
from pydantic import BaseModel, EmailStr, Field, model_validator
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import EditorialAudit, Submission, User
from app.rate_limit import limiter
from app.security import require_roles

router = APIRouter(tags=["Submissions"])


class SubmissionCreate(BaseModel):
    kind: Literal["project", "event", "opportunity", "connect", "memorial"]
    title: str = Field(min_length=4, max_length=180)
    summary: str = Field(min_length=20, max_length=5000)
    submitter_name: str = Field(min_length=2, max_length=160)
    contact_email: EmailStr
    consent: bool
    consent_scope: str = Field(default="", max_length=500)

    @model_validator(mode="after")
    def validate_consent(self):
        if not self.consent:
            raise ValueError("É necessário consentir com o tratamento dos dados para enviar.")
        if self.kind == "memorial" and len(self.consent_scope.strip()) < 12:
            raise ValueError("Descreva o escopo do consentimento para o Memorial.")
        return self


def _hash_token(token: str) -> str:
    return hashlib.sha256(token.encode("utf-8")).hexdigest()


@router.post("/api/v1/submissions", status_code=status.HTTP_201_CREATED)
@limiter.limit("5/minute")
def create_submission(
    request: Request,
    payload: SubmissionCreate,
    db: Session = Depends(get_db),
):
    token = secrets.token_urlsafe(32)
    submission = Submission(
        kind=payload.kind,
        title=payload.title,
        summary=payload.summary,
        submitter_name=payload.submitter_name,
        contact_email=str(payload.contact_email).lower(),
        consent=True,
        consent_scope=payload.consent_scope.strip(),
        consent_version="2026-12-v1",
        withdrawal_token_hash=_hash_token(token),
        status="pending",
    )
    db.add(submission)
    db.commit()
    db.refresh(submission)
    return {
        "id": submission.id,
        "status": submission.status,
        "withdrawal_token": token,
        "message": "Envio recebido para moderação. Guarde o token para solicitar retirada.",
    }


@router.delete("/api/v1/submissions/withdraw/{token}")
def withdraw_submission(token: str, db: Session = Depends(get_db)):
    submission = db.scalar(
        select(Submission).where(Submission.withdrawal_token_hash == _hash_token(token))
    )
    if submission is None or submission.status == "withdrawn":
        raise HTTPException(status_code=404, detail="Solicitação de retirada não encontrada.")
    submission.status = "withdrawn"
    submission.submitter_name = "[dados retirados]"
    submission.contact_email = "removed@invalid.local"
    submission.summary = "[conteúdo retirado a pedido]"
    submission.consent = False
    submission.withdrawal_token_hash = _hash_token(secrets.token_urlsafe(32))
    db.commit()
    return {"status": "withdrawn", "message": "Dados identificáveis e conteúdo foram removidos desta submissão."}


@router.get("/api/v1/editorial/submissions")
def list_submissions(
    limit: int = 50,
    db: Session = Depends(get_db),
    user: User = Depends(require_roles("admin", "editor", "reviewer")),
):
    if limit < 1 or limit > 100:
        raise HTTPException(status_code=422, detail="O limite deve estar entre 1 e 100.")
    rows = db.scalars(
        select(Submission).order_by(Submission.created_at.desc(), Submission.id.desc()).limit(limit)
    ).all()
    return [
        {
            "id": row.id,
            "kind": row.kind,
            "title": row.title,
            "summary": row.summary,
            "submitter_name": row.submitter_name,
            "contact_email": row.contact_email,
            "consent": row.consent,
            "consent_scope": row.consent_scope,
            "consent_version": row.consent_version,
            "status": row.status,
            "created_at": row.created_at,
            "reviewed_at": row.reviewed_at,
            "review_note": row.review_note,
        }
        for row in rows
    ]


@router.post("/api/v1/editorial/submissions/{submission_id}/approve")
def approve_submission(
    submission_id: int,
    db: Session = Depends(get_db),
    user: User = Depends(require_roles("admin", "reviewer")),
):
    row = db.get(Submission, submission_id)
    if row is None:
        raise HTTPException(status_code=404, detail="Submissão não encontrada.")
    if row.status != "pending":
        raise HTTPException(status_code=409, detail="Somente submissões pendentes podem ser aceitas.")
    row.status = "accepted_for_editorial"
    row.reviewed_at = datetime.now(timezone.utc)
    row.review_note = "Aceita para preparação editorial; publicação não é automática."
    db.add(EditorialAudit(
        user_id=user.id, entity_type="submission", entity_id=row.id,
        action="accepted_for_editorial", details=json.dumps({"kind": row.kind}),
    ))
    db.commit()
    return {"id": row.id, "status": row.status, "message": "Aceita para preparação editorial, sem publicação automática."}


@router.post("/api/v1/editorial/submissions/{submission_id}/reject")
def reject_submission(
    submission_id: int,
    reason: str,
    db: Session = Depends(get_db),
    user: User = Depends(require_roles("admin", "reviewer")),
):
    row = db.get(Submission, submission_id)
    if row is None:
        raise HTTPException(status_code=404, detail="Submissão não encontrada.")
    if row.status != "pending":
        raise HTTPException(status_code=409, detail="Somente submissões pendentes podem ser rejeitadas.")
    if not reason.strip() or len(reason) > 1000:
        raise HTTPException(status_code=422, detail="Informe um motivo de até 1000 caracteres.")
    row.status = "rejected"
    row.reviewed_at = datetime.now(timezone.utc)
    row.review_note = reason.strip()
    db.add(EditorialAudit(
        user_id=user.id, entity_type="submission", entity_id=row.id,
        action="rejected", details=json.dumps({"reason": reason.strip()}, ensure_ascii=False),
    ))
    db.commit()
    return {"id": row.id, "status": row.status}
