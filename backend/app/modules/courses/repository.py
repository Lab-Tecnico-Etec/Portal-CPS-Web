"""Consultas públicas para o catálogo de cursos."""

from sqlalchemy.orm import Session

from app.models import Course


def list_public_courses(
    db: Session,
    *,
    search: str | None,
    area: str | None,
    unit_id: int | None,
    page: int,
    page_size: int,
):
    query = db.query(Course).filter(
        Course.status == "published",
        Course.published_at.is_not(None),
        Course.source_name.is_not(None),
    )

    if search:
        term = f"%{search.strip()}%"
        query = query.filter(
            Course.title.ilike(term) | Course.summary.ilike(term)
        )
    if area:
        query = query.filter(Course.area == area)
    if unit_id:
        query = query.join(Course.units).filter_by(id=unit_id)

    total = query.count()
    items = (
        query.order_by(Course.title.asc())
        .offset((page - 1) * page_size)
        .limit(page_size)
        .all()
    )
    return items, total


def get_public_course_by_slug(db: Session, slug: str):
    return db.query(Course).filter(
        Course.slug == slug,
        Course.status == "published",
        Course.published_at.is_not(None),
        Course.source_name.is_not(None),
    ).first()
