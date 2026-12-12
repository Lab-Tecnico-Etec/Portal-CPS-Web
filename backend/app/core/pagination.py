"""Montagem de respostas paginadas da API pública."""

from datetime import datetime, timezone
from math import ceil
from typing import Any

from app.schemas.common import ApiMeta, PaginationMeta


def paginated_response(
    items: list[Any],
    total_items: int,
    page: int,
    page_size: int,
) -> dict[str, Any]:
    total_pages = ceil(total_items / page_size) if total_items else 0
    pagination = PaginationMeta(
        page=page,
        pageSize=page_size,
        totalItems=total_items,
        totalPages=total_pages,
    )
    meta = ApiMeta(generatedAt=datetime.now(timezone.utc).isoformat())

    # Deixar a conversão dos itens ORM para o response_model tipado do FastAPI.
    return {
        "items": items,
        "pagination": pagination.model_dump(by_alias=True),
        "meta": meta.model_dump(by_alias=True),
    }
