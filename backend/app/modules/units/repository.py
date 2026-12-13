"""Consultas públicas para unidades."""

from sqlalchemy.orm import Session

from app.models import Unit


def list_public_units(
    db: Session,
    *,
    search: str | None,
    unit_type: str | None,
    city: str | None,
    region: str | None,
    page: int,
    page_size: int,
):
    query = db.query(Unit).filter(
        Unit.status == "published",
        Unit.published_at.is_not(None),
        Unit.source_name.is_not(None),
    )

    if search:
        term = f"%{search.strip()}%"
        query = query.filter(
            Unit.official_name.ilike(term) | Unit.city.ilike(term)
        )
    if unit_type:
        query = query.filter(Unit.unit_type == unit_type)
    if city:
        query = query.filter(Unit.city.ilike(city.strip()))
    if region:
        query = query.filter(Unit.region == region)

    total = query.count()
    items = (
        query.order_by(Unit.region.asc(), Unit.city.asc(), Unit.official_name.asc())
        .offset((page - 1) * page_size)
        .limit(page_size)
        .all()
    )
    return items, total


def get_public_unit_by_slug(db: Session, slug: str):
    return db.query(Unit).filter(
        Unit.slug == slug,
        Unit.status == "published",
        Unit.published_at.is_not(None),
        Unit.source_name.is_not(None),
    ).first()
