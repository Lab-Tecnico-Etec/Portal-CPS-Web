# Backend — Portal CPS API
Base Python + FastAPI organizada por domínio.

```powershell
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Docs: http://localhost:8000/docs  
Health: http://localhost:8000/api/v1/health

- `app/core`: configurações compartilhadas.
- `app/api/v1`: composição e versionamento.
- `app/modules/<domínio>`: regras e endpoints isolados.
- `tests`: testes automatizados.

Próximas decisões: PostgreSQL/SQLAlchemy/Alembic, autenticação, autorização por escopo, schemas Pydantic e serviços por domínio. Persistência e autenticação ainda não estão implementadas.