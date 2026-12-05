from alembic import op
import sqlalchemy as sa

revision = "0005_courses"
down_revision = "0004_submissions"
branch_labels = None
depends_on = None


def upgrade():
    op.create_table(
        "courses",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("unit_id", sa.Integer(), sa.ForeignKey("units.id"), nullable=True),
        sa.Column("slug", sa.String(length=120), nullable=False),
        sa.Column("name", sa.String(length=180), nullable=False),
        sa.Column("area", sa.String(length=120), nullable=False, server_default=""),
        sa.Column("modality", sa.String(length=80), nullable=False, server_default=""),
        sa.Column("level", sa.String(length=80), nullable=False, server_default=""),
        sa.Column("description", sa.Text(), nullable=False, server_default=""),
        sa.Column("is_demo", sa.Boolean(), nullable=False, server_default=sa.true()),
        sa.Column("status", sa.String(length=30), nullable=False, server_default="published"),
    )
    op.create_index("ix_courses_unit_id", "courses", ["unit_id"])
    op.create_index("ix_courses_slug", "courses", ["slug"], unique=True)
    op.create_index("ix_courses_name", "courses", ["name"])
    op.create_index("ix_courses_status", "courses", ["status"])


def downgrade():
    op.drop_index("ix_courses_status", table_name="courses")
    op.drop_index("ix_courses_name", table_name="courses")
    op.drop_index("ix_courses_slug", table_name="courses")
    op.drop_index("ix_courses_unit_id", table_name="courses")
    op.drop_table("courses")
