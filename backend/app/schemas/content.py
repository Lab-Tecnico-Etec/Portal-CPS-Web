"""Schemas públicos de leitura do núcleo editorial."""

from datetime import datetime
from typing import Literal

from pydantic import BaseModel, ConfigDict, model_validator


def to_camel(value: str) -> str:
    first, *rest = value.split("_")
    return first + "".join(part.capitalize() for part in rest)


class PublicContentRead(BaseModel):
    model_config = ConfigDict(
        from_attributes=True,
        populate_by_name=True,
        alias_generator=to_camel,
    )

    id: int
    slug: str
    status: Literal["published"] = "published"
    source_name: str
    source_url: str | None = None
    published_at: datetime
    created_at: datetime
    updated_at: datetime


class CourseRead(PublicContentRead):
    title: str
    area: str
    summary: str
    description: str | None = None
    duration: str | None = None
    modality: str | None = None
    enrollment_status: Literal["unknown", "open", "closed", "upcoming"]
    enrollment_url: str | None = None
    last_offer_verified_at: datetime | None = None


class UnitRead(PublicContentRead):
    official_name: str
    unit_type: str
    city: str
    state: str
    region: str | None = None
    address: str | None = None
    postal_code: str | None = None
    official_website: str | None = None
    phone: str | None = None
    email: str | None = None


class EventRead(PublicContentRead):
    title: str
    summary: str
    description: str | None = None
    starts_at: datetime
    ends_at: datetime | None = None
    timezone: str
    venue_name: str | None = None
    address: str | None = None
    online_url: str | None = None
    organizer: str | None = None
    event_status: Literal["scheduled", "postponed", "cancelled", "completed"]

    @model_validator(mode="after")
    def validate_event_dates(self):
        if self.ends_at is not None and self.ends_at < self.starts_at:
            raise ValueError("ends_at não pode ser anterior a starts_at")
        return self
