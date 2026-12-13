# Backend — Portal CPS API

Base Python + FastAPI organizada por domínio, com configuração inicial de SQLAlchemy e migrações Alembic.

## Requisitos

- Python 3.12+
- PostgreSQL 16+ para persistência local
- Ambiente virtual Python

## Instalação (PowerShell)

```powershell
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install -r requirements-dev.txt
Copy-Item .env.example .env
```

Edite `.env` e configure `DATABASE_URL` com a conexão local do PostgreSQL. O exemplo versionado é apenas ilustrativo; substitua a senha de demonstração e nunca faça commit de credenciais.

## Banco de dados

Com PostgreSQL em execução e `DATABASE_URL` configurada:

```powershell
alembic upgrade head
```

A migração inicial cria:
- `units`: cadastro editorial das unidades;
- `courses`: catálogo editorial de cursos;
- `events`: agenda editorial;
- `course_units` e `event_units`: relações entre unidades e ofertas/eventos.

Para verificar o estado das migrações:

```powershell
alembic current
```

## Executar API e testes

```powershell
uvicorn app.main:app --reload
```

- Docs: http://localhost:8000/docs
- Health: http://localhost:8000/api/v1/health

Para testes:

```powershell
$env:PYTHONPATH = "."
pytest -q
```

## Estrutura

- `app/core`: configurações e sessão de banco.
- `app/api/v1`: composição e versionamento da API.
- `app/models`: modelos SQLAlchemy.
- `app/schemas`: schemas Pydantic de leitura e paginação.
- `app/modules/<domínio>`: regras e endpoints isolados por domínio.
- `migrations`: histórico de migrações Alembic.
- `tests`: testes automatizados.

## Estado real da implementação

- FastAPI, health check e endpoints públicos de listagem e detalhe para Cursos, Unidades e Eventos estão implementados.
- Modelos SQLAlchemy iniciais de Cursos, Unidades e Eventos estão criados.
- Migração Alembic inicial está criada e validada na CI com SQLite em memória.
- Schemas Pydantic públicos de leitura (camelCase) e paginação estão criados.
- A CI executa build do frontend, testes backend e aplicação das migrações.
- Autenticação inicial adicionada: cadastro, login, consulta da conta autenticada e tokens JWT com hash Argon2 das senhas. Requer `DATABASE_URL` e `JWT_SECRET_KEY` configuradas no ambiente.
- **Ainda não há** conexão PostgreSQL de produção, painel editorial, recuperação de senha por e-mail ou configuração de sessão por cookie HttpOnly.
- Não inserir dados institucionais sem fonte, revisão e autorização.

A validação SQLite da CI verifica a estrutura e a migração; não substitui um teste de integração com servidor PostgreSQL real.
