"""Create initial content tables.

Revision ID: 0001_initial_content
Revises:
"""

from alembic import op
import sqlalchemy as sa


revision = "0001_initial_content"
down_revision = None
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        "units",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("slug", sa.String(length=160), nullable=False, unique=True),
        sa.Column("official_name", sa.String(length=240), nullable=False),
        sa.Column("unit_type", sa.String(length=32), nullable=False),
        sa.Column("city", sa.String(length=120), nullable=False),
        sa.Column("state", sa.String(length=80), nullable=False, server_default="São Paulo"),
        sa.Column("region", sa.String(length=120)),
        sa.Column("address", sa.String(length=500)),
        sa.Column("postal_code", sa.String(length=16)),
        sa.Column("official_website", sa.String(length=2048)),
        sa.Column("phone", sa.String(length=40)),
        sa.Column("email", sa.String(length=254)),
        sa.Column("status", sa.String(length=24), nullable=False, server_default="draft"),
        sa.Column("source_name", sa.String(length=240)),
        sa.Column("source_url", sa.String(length=2048)),
        sa.Column("published_at", sa.DateTime(timezone=True)),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False, server_default=sa.func.now()),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False, server_default=sa.func.now()),
    )
    op.create_index("ix_units_status", "units", ["status"])
    op.create_index("ix_units_region_city", "units", ["region", "city"])

    op.create_table(
        "courses",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("slug", sa.String(length=160), nullable=False, unique=True),
        sa.Column("title", sa.String(length=240), nullable=False),
        sa.Column("area", sa.String(length=120), nullable=False),
        sa.Column("summary", sa.Text(), nullable=False),
        sa.Column("description", sa.Text()),
        sa.Column("duration", sa.String(length=120)),
        sa.Column("modality", sa.String(length=80)),
        sa.Column("enrollment_status", sa.String(length=24), nullable=False, server_default="unknown"),
        sa.Column("enrollment_url", sa.String(length=2048)),
        sa.Column("last_offer_verified_at", sa.DateTime(timezone=True)),
        sa.Column("status", sa.String(length=24), nullable=False, server_default="draft"),
        sa.Column("source_name", sa.String(length=240)),
        sa.Column("source_url", sa.String(length=2048)),
        sa.Column("published_at", sa.DateTime(timezone=True)),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False, server_default=sa.func.now()),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False, server_default=sa.func.now()),
    )
    op.create_index("ix_courses_status", "courses", ["status"])
    op.create_index("ix_courses_status_area", "courses", ["status", "area"])

    op.create_table(
        "events",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("slug", sa.String(length=160), nullable=False, unique=True),
        sa.Column("title", sa.String(length=240), nullable=False),
        sa.Column("summary", sa.Text(), nullable=False),
        sa.Column("description", sa.Text()),
        sa.Column("starts_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("ends_at", sa.DateTime(timezone=True)),
        sa.Column("timezone", sa.String(length=64), nullable=False, server_default="America/Sao_Paulo"),
        sa.Column("venue_name", sa.String(length=240)),
        sa.Column("address", sa.String(length=500)),
        sa.Column("online_url", sa.String(length=2048)),
        sa.Column("organizer", sa.String(length=240)),
        sa.Column("event_status", sa.String(length=24), nullable=False, server_default="scheduled"),
        sa.Column("status", sa.String(length=24), nullable=False, server_default="draft"),
        sa.Column("source_name", sa.String(length=240)),
        sa.Column("source_url", sa.String(length=2048)),
        sa.Column("published_at", sa.DateTime(timezone=True)),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False, server_default=sa.func.now()),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False, server_default=sa.func.now()),
    )
    op.create_index("ix_events_status", "events", ["status"])
    op.create_index("ix_events_status_starts_at", "events", ["status", "starts_at"])

    op.create_table(
        "course_units",
        sa.Column("course_id", sa.Integer(), sa.ForeignKey("courses.id", ondelete="CASCADE"), primary_key=True),
        sa.Column("unit_id", sa.Integer(), sa.ForeignKey("units.id", ondelete="CASCADE"), primary_key=True),
    )
    op.create_table(
        "event_units",
        sa.Column("event_id", sa.Integer(), sa.ForeignKey("events.id", ondelete="CASCADE"), primary_key=True),
        sa.Column("unit_id", sa.Integer(), sa.ForeignKey("units.id", ondelete="CASCADE"), primary_key=True),
    )


def downgrade() -> None:
    op.drop_table("event_units")
    op.drop_table("course_units")
    op.drop_index("ix_events_status_starts_at", table_name="events")
    op.drop_index("ix_events_status", table_name="events")
    op.drop_table("events")
    op.drop_index("ix_courses_status_area", table_name="courses")
    op.drop_index("ix_courses_status", table_name="courses")
    op.drop_table("courses")
    op.drop_index("ix_units_region_city", table_name="units")
    op.drop_index("ix_units_status", table_name="units")
    op.drop_table("units")
