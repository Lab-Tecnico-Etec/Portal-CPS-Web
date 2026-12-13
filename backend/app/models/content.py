"""Entidades editoriais iniciais do núcleo informativo."""

from datetime import datetime

from sqlalchemy import (
    Column,
    DateTime,
    ForeignKey,
    Index,
    Integer,
    String,
    Table,
    Text,
    func,
)
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.models.base import Base


course_units = Table(
    "course_units",
    Base.metadata,
    Column("course_id", ForeignKey("courses.id", ondelete="CASCADE"), primary_key=True),
    Column("unit_id", ForeignKey("units.id", ondelete="CASCADE"), primary_key=True),
)

event_units = Table(
    "event_units",
    Base.metadata,
    Column("event_id", ForeignKey("events.id", ondelete="CASCADE"), primary_key=True),
    Column("unit_id", ForeignKey("units.id", ondelete="CASCADE"), primary_key=True),
)


class TimestampMixin:
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), nullable=False
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now(),
        nullable=False,
    )


class PublicationMixin:
    status: Mapped[str] = mapped_column(
        String(24), default="draft", nullable=False, index=True
    )
    source_name: Mapped[str | None] = mapped_column(String(240))
    source_url: Mapped[str | None] = mapped_column(String(2048))
    published_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))


class Unit(TimestampMixin, PublicationMixin, Base):
    __tablename__ = "units"
    __table_args__ = (Index("ix_units_region_city", "region", "city"),)

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    slug: Mapped[str] = mapped_column(String(160), unique=True, nullable=False)
    official_name: Mapped[str] = mapped_column(String(240), nullable=False)
    unit_type: Mapped[str] = mapped_column(String(32), nullable=False)
    city: Mapped[str] = mapped_column(String(120), nullable=False)
    state: Mapped[str] = mapped_column(String(80), nullable=False, default="São Paulo")
    region: Mapped[str | None] = mapped_column(String(120))
    address: Mapped[str | None] = mapped_column(String(500))
    postal_code: Mapped[str | None] = mapped_column(String(16))
    official_website: Mapped[str | None] = mapped_column(String(2048))
    phone: Mapped[str | None] = mapped_column(String(40))
    email: Mapped[str | None] = mapped_column(String(254))

    courses: Mapped[list["Course"]] = relationship(
        secondary=course_units, back_populates="units"
    )
    events: Mapped[list["Event"]] = relationship(
        secondary=event_units, back_populates="units"
    )


class Course(TimestampMixin, PublicationMixin, Base):
    __tablename__ = "courses"
    __table_args__ = (Index("ix_courses_status_area", "status", "area"),)

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    slug: Mapped[str] = mapped_column(String(160), unique=True, nullable=False)
    title: Mapped[str] = mapped_column(String(240), nullable=False)
    area: Mapped[str] = mapped_column(String(120), nullable=False)
    summary: Mapped[str] = mapped_column(Text, nullable=False)
    description: Mapped[str | None] = mapped_column(Text)
    duration: Mapped[str | None] = mapped_column(String(120))
    modality: Mapped[str | None] = mapped_column(String(80))
    enrollment_status: Mapped[str] = mapped_column(
        String(24), default="unknown", nullable=False
    )
    enrollment_url: Mapped[str | None] = mapped_column(String(2048))
    last_offer_verified_at: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True)
    )

    units: Mapped[list[Unit]] = relationship(
        secondary=course_units, back_populates="courses"
    )


class Event(TimestampMixin, PublicationMixin, Base):
    __tablename__ = "events"
    __table_args__ = (Index("ix_events_status_starts_at", "status", "starts_at"),)

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    slug: Mapped[str] = mapped_column(String(160), unique=True, nullable=False)
    title: Mapped[str] = mapped_column(String(240), nullable=False)
    summary: Mapped[str] = mapped_column(Text, nullable=False)
    description: Mapped[str | None] = mapped_column(Text)
    starts_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False)
    ends_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))
    timezone: Mapped[str] = mapped_column(String(64), default="America/Sao_Paulo")
    venue_name: Mapped[str | None] = mapped_column(String(240))
    address: Mapped[str | None] = mapped_column(String(500))
    online_url: Mapped[str | None] = mapped_column(String(2048))
    organizer: Mapped[str | None] = mapped_column(String(240))
    event_status: Mapped[str] = mapped_column(
        String(24), default="scheduled", nullable=False
    )

    units: Mapped[list[Unit]] = relationship(
        secondary=event_units, back_populates="events"
    )
