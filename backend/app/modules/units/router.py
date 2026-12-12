from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.pagination import paginated_response
from app.modules.units.service import get_unit, get_units
from app.schemas.common import PaginatedResponse
from app.schemas.content import UnitRead


router = APIRouter()


@router.get("", response_model=PaginatedResponse[UnitRead])
def list_units(
    q: str | None = Query(default=None, max_length=120),
    unit_type: str | None = Query(default=None, alias="unitType", max_length=32),
    city: str | None = Query(default=None, max_length=120),
    region: str | None = Query(default=None, max_length=120),
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=20, alias="pageSize", ge=1, le=100),
    db: Session = Depends(get_db),
):
    items, total = get_units(
        db,
        search=q,
        unit_type=unit_type,
        city=city,
        region=region,
        page=page,
        page_size=page_size,
    )
    return paginated_response(items, total, page, page_size)


@router.get("/{slug}", response_model=UnitRead)
def get_unit_detail(slug: str, db: Session = Depends(get_db)):
    unit = get_unit(db, slug)
    if unit is None:
        raise HTTPException(status_code=404, detail="Unidade não encontrada.")
    return unit
