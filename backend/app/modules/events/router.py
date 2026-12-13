from datetime import datetime

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.pagination import paginated_response
from app.modules.events.service import get_event, get_events
from app.schemas.common import PaginatedResponse
from app.schemas.content import EventRead


router = APIRouter()


@router.get("", response_model=PaginatedResponse[EventRead])
def list_events(
    q: str | None = Query(default=None, max_length=120),
    from_date: datetime | None = Query(default=None, alias="from"),
    to_date: datetime | None = Query(default=None, alias="to"),
    unit_id: int | None = Query(default=None, alias="unitId", ge=1),
    region: str | None = Query(default=None, max_length=120),
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=20, alias="pageSize", ge=1, le=100),
    db: Session = Depends(get_db),
):
    if from_date and to_date and from_date > to_date:
        raise HTTPException(
            status_code=422,
            detail="O parâmetro from não pode ser posterior a to.",
        )

    items, total = get_events(
        db,
        search=q,
        from_date=from_date,
        to_date=to_date,
        unit_id=unit_id,
        region=region,
        page=page,
        page_size=page_size,
    )
    return paginated_response(items, total, page, page_size)


@router.get("/{slug}", response_model=EventRead)
def get_event_detail(slug: str, db: Session = Depends(get_db)):
    event = get_event(db, slug)
    if event is None:
        raise HTTPException(status_code=404, detail="Evento não encontrado.")
    return event
