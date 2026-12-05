from alembic import op
import sqlalchemy as sa

revision = "0003_editorial_workflow"
down_revision = "0002_editorial_users"
branch_labels = None
depends_on = None


def upgrade():
    for table in ("units", "events", "opportunities"):
        op.add_column(
            table,
            sa.Column("status", sa.String(length=30), nullable=False, server_default="published"),
        )
        op.create_index(f"ix_{table}_status", table, ["status"], unique=False)

    op.create_table(
        "editorial_audit",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("user_id", sa.Integer(), sa.ForeignKey("users.id"), nullable=False),
        sa.Column("entity_type", sa.String(length=40), nullable=False),
        sa.Column("entity_id", sa.Integer(), nullable=False),
        sa.Column("action", sa.String(length=40), nullable=False),
        sa.Column("details", sa.Text(), nullable=False, server_default=""),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False, server_default=sa.func.now()),
    )
    op.create_index("ix_editorial_audit_user_id", "editorial_audit", ["user_id"])
    op.create_index("ix_editorial_audit_entity_type", "editorial_audit", ["entity_type"])
    op.create_index("ix_editorial_audit_entity_id", "editorial_audit", ["entity_id"])


def downgrade():
    op.drop_table("editorial_audit")
    for table in ("opportunities", "events", "units"):
        op.drop_index(f"ix_{table}_status", table_name=table)
        op.drop_column(table, "status")
