from alembic import op
import sqlalchemy as sa

revision = "0004_submissions"
down_revision = "0003_editorial_workflow"
branch_labels = None
depends_on = None


def upgrade():
    op.create_table(
        "submissions",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("kind", sa.String(length=30), nullable=False),
        sa.Column("title", sa.String(length=180), nullable=False),
        sa.Column("summary", sa.Text(), nullable=False),
        sa.Column("submitter_name", sa.String(length=160), nullable=False),
        sa.Column("contact_email", sa.String(length=254), nullable=False),
        sa.Column("consent", sa.Boolean(), nullable=False, server_default=sa.false()),
        sa.Column("consent_scope", sa.String(length=500), nullable=False, server_default=""),
        sa.Column("consent_version", sa.String(length=30), nullable=False, server_default="2026-12-v1"),
        sa.Column("withdrawal_token_hash", sa.String(length=64), nullable=False),
        sa.Column("status", sa.String(length=40), nullable=False, server_default="pending"),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False, server_default=sa.func.now()),
        sa.Column("reviewed_at", sa.DateTime(timezone=True), nullable=True),\n        sa.Column("review_note", sa.Text(), nullable=False, server_default=""),
    )
    op.create_index("ix_submissions_kind", "submissions", ["kind"])
    op.create_index("ix_submissions_withdrawal_token_hash", "submissions", ["withdrawal_token_hash"], unique=True)
    op.create_index("ix_submissions_status", "submissions", ["status"])


def downgrade():
    op.drop_index("ix_submissions_status", table_name="submissions")
    op.drop_index("ix_submissions_withdrawal_token_hash", table_name="submissions")
    op.drop_index("ix_submissions_kind", table_name="submissions")
    op.drop_table("submissions")
