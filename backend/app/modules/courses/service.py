"""Regras de consulta do catálogo de cursos."""

from sqlalchemy.orm import Session

from app.modules.courses.repository import get_public_course_by_slug, list_public_courses


def get_courses(
    db: Session,
    *,
    search: str | None,
    area: str | None,
    unit_id: int | None,
    page: int,
    page_size: int,
):
    return list_public_courses(
        db,
        search=search,
        area=area,
        unit_id=unit_id,
        page=page,
        page_size=page_size,
    )


def get_course(db: Session, slug: str):
    return get_public_course_by_slug(db, slug)
