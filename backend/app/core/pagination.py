"""Montagem de respostas paginadas da API pública."""

from datetime import datetime, timezone
from math import ceil
from typing import Any

from app.schemas.common import ApiMeta, PaginatedResponse, PaginationMeta


def paginated_response(
    items: list[Any],
    total_items: int,
    page: int,
    page_size: int,
) -> dict[str, Any]:
    total_pages = ceil(total_items / page_size) if total_items else 0
    return PaginatedResponse(
        items=items,
        pagination=PaginationMeta(
            page=page,
            pageSize=page_size,
            totalItems=total_items,
            totalPages=total_pages,
        ),
        meta=ApiMeta(generatedAt=datetime.now(timezone.utc).isoformat()),
    ).model_dump(by_alias=True, mode="json")
