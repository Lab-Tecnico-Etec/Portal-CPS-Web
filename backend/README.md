# Portal CPS API

FastAPI + SQLAlchemy + Alembic. O banco local padrão é SQLite; em ambientes hospedados, configurar `DATABASE_URL` para PostgreSQL.

## Instalar e executar

```bash
python -m venv .venv
# Ative o ambiente virtual
pip install -r requirements.txt
alembic upgrade head
python -c "from app.database import SessionLocal; from app.seed import seed_demo_data; db=SessionLocal(); seed_demo_data(db); db.close()"
uvicorn app.main:app --reload
```

## Endpoints públicos

- `GET /health`
- `GET /api/v1/projects`
- `GET /api/v1/projects/{slug}`
- `GET /api/v1/units`
- `GET /api/v1/events`
- `GET /api/v1/opportunities`

A API pública é somente leitura nesta etapa. Não existe painel administrativo nem autenticação de editor; não expor rotas de escrita sem implementar autenticação, autorização, auditoria e proteção contra abuso.
