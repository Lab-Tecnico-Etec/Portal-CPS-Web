"""Regras de consulta de unidades."""

from sqlalchemy.orm import Session

from app.modules.units.repository import get_public_unit_by_slug, list_public_units


def get_units(
    db: Session,
    *,
    search: str | None,
    unit_type: str | None,
    city: str | None,
    region: str | None,
    page: int,
    page_size: int,
):
    return list_public_units(
        db,
        search=search,
        unit_type=unit_type,
        city=city,
        region=region,
        page=page,
        page_size=page_size,
    )


def get_unit(db: Session, slug: str):
    return get_public_unit_by_slug(db, slug)
