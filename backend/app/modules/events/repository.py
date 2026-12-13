"""Consultas públicas para a agenda de eventos."""

from datetime import datetime

from sqlalchemy.orm import Session

from app.models import Event, Unit


def list_public_events(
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
    query = db.query(Event).filter(
        Event.status == "published",
        Event.published_at.is_not(None),
        Event.source_name.is_not(None),
    )

    if search:
        term = f"%{search.strip()}%"
        query = query.filter(Event.title.ilike(term) | Event.summary.ilike(term))
    if from_date:
        query = query.filter(Event.starts_at >= from_date)
    if to_date:
        query = query.filter(Event.starts_at <= to_date)
    if unit_id or region:
        query = query.join(Event.units).distinct()
        if unit_id:
            query = query.filter(Unit.id == unit_id)
        if region:
            query = query.filter(Unit.region == region)

    total = query.count()
    items = (
        query.order_by(Event.starts_at.asc())
        .offset((page - 1) * page_size)
        .limit(page_size)
        .all()
    )
    return items, total


def get_public_event_by_slug(db: Session, slug: str):
    return db.query(Event).filter(
        Event.slug == slug,
        Event.status == "published",
        Event.published_at.is_not(None),
        Event.source_name.is_not(None),
    ).first()
