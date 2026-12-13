from datetime import datetime, timezone

import pytest
from pydantic import ValidationError

from app.schemas.common import PaginationMeta
from app.schemas.content import EventRead


def test_pagination_enforces_safe_page_size():
    with pytest.raises(ValidationError):
        PaginationMeta(page=1, pageSize=101)


def test_event_schema_rejects_end_before_start():
    start = datetime(2026, 12, 12, 10, 0, tzinfo=timezone.utc)
    end = datetime(2026, 12, 12, 9, 0, tzinfo=timezone.utc)

    with pytest.raises(ValidationError):
        EventRead(
            id=1,
            slug="evento-de-teste",
            status="published",
            source_name="Equipe editorial",
            published_at=start,
            created_at=start,
            updated_at=start,
            title="Evento de teste",
            summary="Resumo demonstrativo",
            starts_at=start,
            ends_at=end,
            timezone="UTC",
            event_status="scheduled",
        )
