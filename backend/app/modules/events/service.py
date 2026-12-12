"""Regras de consulta de eventos."""

from datetime import datetime

from sqlalchemy.orm import Session

from app.modules.events.repository import get_public_event_by_slug, list_public_events


def get_events(
    db: Session,
    *,
    search: str | None,
    from_date: datetime | None,
    to_date: datetime | None,
    unit_id: int | None,
    region: str | None,
    page: int,
    page_size: int,
):
    return list_public_events(
        db,
        search=search,
        from_date=from_date,
        to_date=to_date,
        unit_id=unit_id,
        region=region,
        page=page,
        page_size=page_size,
    )


def get_event(db: Session, slug: str):
    return get_public_event_by_slug(db, slug)
