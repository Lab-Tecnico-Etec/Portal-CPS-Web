"""Create public portal content tables."""
from alembic import op
import sqlalchemy as sa

revision = "0001_initial"
down_revision = None
branch_labels = None
depends_on = None


def upgrade():
    op.create_table("projects", sa.Column("id", sa.Integer(), primary_key=True), sa.Column("slug", sa.String(120), nullable=False), sa.Column("title", sa.String(180), nullable=False), sa.Column("summary", sa.String(320), nullable=False), sa.Column("description", sa.Text(), nullable=False, server_default=""), sa.Column("category", sa.String(80), nullable=False, server_default="Projeto"), sa.Column("unit_name", sa.String(160), nullable=False, server_default="Unidade demonstrativa"), sa.Column("authors", sa.String(320), nullable=False, server_default="Equipe demonstrativa"), sa.Column("image_url", sa.String(500), nullable=True), sa.Column("status", sa.String(30), nullable=False, server_default="published"), sa.Column("is_demo", sa.Boolean(), nullable=False, server_default=sa.true()), sa.Column("created_at", sa.DateTime(), nullable=False))
    op.create_index("ix_projects_slug", "projects", ["slug"], unique=True)
    op.create_index("ix_projects_title", "projects", ["title"])
    op.create_index("ix_projects_status", "projects", ["status"])
    for table, title_col, extras in [("units", "name", [sa.Column("city", sa.String(120), nullable=False, server_default=""), sa.Column("description", sa.Text(), nullable=False, server_default="")]), ("events", "title", [sa.Column("starts_at", sa.String(40), nullable=False, server_default=""), sa.Column("location", sa.String(180), nullable=False, server_default="A definir")]), ("opportunities", "title", [sa.Column("organization", sa.String(180), nullable=False, server_default="Organização demonstrativa"), sa.Column("deadline", sa.String(40), nullable=False, server_default="")])]:
        op.create_table(table, sa.Column("id", sa.Integer(), primary_key=True), sa.Column("slug", sa.String(120), nullable=False), sa.Column(title_col, sa.String(180), nullable=False), sa.Column("summary", sa.String(320), nullable=False), *extras, sa.Column("is_demo", sa.Boolean(), nullable=False, server_default=sa.true()))
        op.create_index(f"ix_{table}_slug", table, ["slug"], unique=True)
        op.create_index(f"ix_{table}_{title_col}", table, [title_col])


def downgrade():
    for table in ("opportunities", "events", "units", "projects"):
        op.drop_table(table)
