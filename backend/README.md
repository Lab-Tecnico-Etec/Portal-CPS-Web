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

Endpoints públicos de consulta: `GET /health`, `/api/v1/projects`, `/api/v1/projects/{slug}`, `/api/v1/units`, `/api/v1/events`, `/api/v1/opportunities` e `/api/v1/courses`. A API também possui rotas editoriais de escrita protegidas por autenticação e papéis; consulte as seções abaixo.

O painel editorial inicial está disponível no frontend em `/admin`. Esta implementação é uma etapa de MVP em desenvolvimento, não uma solução pronta para produção. Não habilite dados reais antes do hardening, da revisão de segurança/privacidade e da autorização institucional aplicável.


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

Estados: `draft` → `in_review` → `published` ou `rejected`. O conteúdo público deve permanecer restrito ao estado `published`. O CRUD editorial inicial cobre projetos e coleções de unidades, cursos, eventos e oportunidades; o painel web em `/admin` oferece a interface inicial para autenticação e gestão. A cobertura de testes E2E e a validação manual da interface ainda estão pendentes.


## Diretório e conteúdo editorial

O endpoint público `GET /api/v1/courses` aceita `q`, `area`, `modality`, `unit_id`, `limit` (1–100) e `offset`. Somente cursos publicados são retornados.

Coleções editoriais protegidas:
- `/api/v1/editorial/projects`
- `/api/v1/editorial/collections/units`
- `/api/v1/editorial/collections/courses`
- `/api/v1/editorial/collections/events`
- `/api/v1/editorial/collections/opportunities`

As coleções usam estados de rascunho, revisão, publicado e rejeitado, com permissões verificadas no backend.

## Submissões e consentimento

- `POST /api/v1/submissions`: recebe propostas de projeto, evento, oportunidade, Conecta ou Memorial; exige consentimento e aplica limite inicial de 5 requisições por minuto por IP.
- `GET /api/v1/editorial/submissions`: lista a fila para admin/editor/reviewer.
- `POST /api/v1/editorial/submissions/{id}/approve`: aceita para preparação editorial, sem publicar automaticamente.
- `POST /api/v1/editorial/submissions/{id}/reject?reason=...`: rejeita com motivo.
- `DELETE /api/v1/submissions/withdraw/{token}`: permite retirada usando token único apresentado ao remetente.

O rate limit atual é em memória por processo e não substitui WAF/rate limiting distribuído. O token de retirada deve ser guardado pelo remetente; o hash é armazenado no banco. Antes de produção, definir retenção, base legal, aviso de privacidade, política de backups e processo de atendimento a solicitações de titulares.
