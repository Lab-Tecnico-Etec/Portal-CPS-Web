# Portal CPS API

FastAPI + SQLAlchemy + Alembic. SQLite é o padrão local; em hospedagem, configure `DATABASE_URL` para PostgreSQL (use `postgresql+psycopg://...`).

## Instalação

```bash
python -m venv .venv
# Ative o ambiente virtual
pip install -r requirements.txt
alembic upgrade head
python -c "from app.database import SessionLocal; from app.seed import seed_demo_data; db=SessionLocal(); seed_demo_data(db); db.close()"
uvicorn app.main:app --reload
```

Endpoints somente leitura: `GET /health`, `/api/v1/projects`, `/api/v1/projects/{slug}`, `/api/v1/units`, `/api/v1/events`, `/api/v1/opportunities`.

Não há painel administrativo nem autenticação editorial nesta etapa. Não criar rotas de escrita sem autenticação, autorização, auditoria e proteção contra abuso.


## Autenticação editorial (primeira etapa)

A API inclui autenticação por e-mail/senha, hash de senha Argon2id via pwdlib, JWT de acesso com validade curta (20 minutos por padrão) e verificação de papel no backend. Papéis previstos: `admin`, `editor`, `reviewer` e `reader`.

1. Aplique as migrações: `alembic upgrade head`.
2. Configure `JWT_SECRET_KEY` com pelo menos 32 caracteres aleatórios. Exemplo para gerar localmente: `python -c "import secrets; print(secrets.token_urlsafe(48))"`.
3. Crie o primeiro administrador com `python -m app.bootstrap_admin`; a senha é solicitada sem eco no terminal.
4. Inicie a API.

Login: `POST /api/v1/auth/login` com JSON `{"email":"...","password":"..."}`. Perfil autenticado: `GET /api/v1/auth/me`. Endpoint de verificação administrativa: `GET /api/v1/admin/health`.

Não use senhas padrão nem compartilhe JWT_SECRET_KEY. O token de acesso é curto; renovação/rotação de sessão, rate limiting, recuperação de conta e trilha completa de auditoria ainda são etapas pendentes antes de produção. O bootstrap administrativo deve ser executado somente por operador autorizado, em ambiente controlado.


## Fluxo editorial de projetos (em desenvolvimento)

- `GET /api/v1/editorial/projects`: lista registros e estados para equipe autorizada.
- `POST /api/v1/editorial/projects`: cria um projeto como `draft` (admin/editor).
- `PATCH /api/v1/editorial/projects/{id}`: edita rascunho ou item rejeitado (admin/editor).
- `POST /api/v1/editorial/projects/{id}/submit`: envia para `in_review` (admin/editor).
- `POST /api/v1/editorial/projects/{id}/publish`: publica após revisão (admin/reviewer).
- `POST /api/v1/editorial/projects/{id}/reject?reason=...`: rejeita com justificativa (admin/reviewer).
- `DELETE /api/v1/editorial/projects/{id}`: exclui somente rascunho/rejeitado (admin).
- `GET /api/v1/editorial/audit`: consulta auditoria (admin).

Estados: `draft` → `in_review` → `published` ou `rejected`. O conteúdo público deve permanecer restrito ao estado `published`. Nesta entrega o CRUD editorial cobre projetos; demais tipos de conteúdo e o painel web serão ampliados nas próximas etapas.
