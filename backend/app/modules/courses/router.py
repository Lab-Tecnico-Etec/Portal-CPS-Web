from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.pagination import paginated_response
from app.modules.courses.service import get_course, get_courses
from app.schemas.common import PaginatedResponse
from app.schemas.content import CourseRead


router = APIRouter()


@router.get("", response_model=PaginatedResponse[CourseRead])
def list_courses(
    q: str | None = Query(default=None, max_length=120),
    area: str | None = Query(default=None, max_length=120),
    unit_id: int | None = Query(default=None, alias="unitId", ge=1),
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=20, alias="pageSize", ge=1, le=100),
    db: Session = Depends(get_db),
):
    items, total = get_courses(
        db,
        search=q,
        area=area,
        unit_id=unit_id,
        page=page,
        page_size=page_size,
    )
    return paginated_response(items, total, page, page_size)


@router.get("/{slug}", response_model=CourseRead)
def get_course_detail(slug: str, db: Session = Depends(get_db)):
    course = get_course(db, slug)
    if course is None:
        raise HTTPException(status_code=404, detail="Curso não encontrado.")
    return course
