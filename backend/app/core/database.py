"""Configuração de sessão SQLAlchemy para PostgreSQL."""

from collections.abc import Generator

from fastapi import HTTPException
from sqlalchemy import create_engine
from sqlalchemy.orm import Session, sessionmaker

from app.core.config import settings


engine = (
    create_engine(settings.database_url, pool_pre_ping=True)
    if settings.database_url
    else None
)

SessionLocal = (
    sessionmaker(bind=engine, autoflush=False, autocommit=False)
    if engine is not None
    else None
)


def get_db() -> Generator[Session, None, None]:
    """Disponibiliza uma sessão por requisição quando o banco estiver configurado."""
    if SessionLocal is None:
        raise HTTPException(
            status_code=503,
            detail="Persistência indisponível: DATABASE_URL não configurada.",
        )

    session = SessionLocal()
    try:
        yield session
    finally:
        session.close()
