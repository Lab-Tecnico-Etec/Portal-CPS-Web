# Portal CPS Web

> Projeto acadêmico independente: plataforma pública experimental para descoberta e apresentação de projetos, portfólios, unidades, eventos e oportunidades relacionadas ao ensino técnico.

**Repositório:** https://github.com/Lab-Tecnico-Etec/Portal-CPS-Web  
**Branch de integração:** desenvolvimento  
**PR da primeira fatia funcional:** https://github.com/Lab-Tecnico-Etec/Portal-CPS-Web/pull/5

## Natureza e limites

Este projeto não representa produto oficial, parceria, integração ou aprovação do Centro Paula Souza, de qualquer Etec ou Fatec. Marcas institucionais, dados reais, sistemas oficiais, nomes, imagens e trabalhos de estudantes dependem das autorizações aplicáveis. Até lá, utilizar dados demonstrativos ou expressamente autorizados.

## Monorepo

- frontend/: React + Vite + JavaScript + CSS.
- backend/: Python + FastAPI + SQLAlchemy + Alembic.
- docs/: arquitetura, decisões, governança e documentos comerciais.

O frontend consome a API HTTP. Nunca conecta diretamente ao banco de dados. SQLite é o padrão local; PostgreSQL pode ser configurado por DATABASE_URL.

A estrutura modular do frontend, suas responsabilidades e o fluxo de dados estão descritos em [docs/architecture/frontend-structure.md](docs/architecture/frontend-structure.md). A refatoração modular está em branch/PR próprio e depende da integração da cadeia de PRs do MVP.

## Requisitos

- Git.
- Node.js 20+ e npm.
- Python 3.11+.

## Instalação local

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Aplicação: http://localhost:5173

Validação:

```bash
npm run lint
npm run build
```

### Backend — Windows PowerShell

```powershell
cd backend
py -3 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
alembic upgrade head
python -c "from app.database import SessionLocal; from app.seed import seed_demo_data; db=SessionLocal(); seed_demo_data(db); db.close()"
uvicorn app.main:app --reload
```

### Backend — Linux/macOS

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
alembic upgrade head
python -c "from app.database import SessionLocal; from app.seed import seed_demo_data; db=SessionLocal(); seed_demo_data(db); db.close()"
uvicorn app.main:app --reload
```

API: http://127.0.0.1:8000  
OpenAPI: http://127.0.0.1:8000/docs  
Health: http://127.0.0.1:8000/health

Para PostgreSQL, defina DATABASE_URL com driver psycopg, por exemplo: postgresql+psycopg://usuario:senha@host:5432/portal_cps. Nunca comite credenciais.

## Funcionalidades públicas atuais

- Home responsiva.
- Showcase de projetos com filtro textual.
- Página de detalhe por slug.
- Descoberta de unidades demonstrativas.
- Listagem de eventos demonstrativos.
- Listagem de oportunidades demonstrativas.
- Área Conecta com formulário de propostas e fila de moderação privada.
- Área Memorial com formulário, consentimento explícito e retirada por token.
- Painel editorial em /admin para gestão autenticada de projetos, unidades, cursos, eventos, oportunidades e submissões.
- Página pública de cursos com filtros e paginação na API.
- API pública somente leitura para conteúdo publicado.
- Dados fictícios para demonstração.

## Qualidade e CI

GitHub Actions executa:
- ESLint e build do frontend.
- Instalação de dependências Python.
- Migração Alembic em banco SQLite de CI.
- Testes Pytest do backend.

A CI aprovada anteriormente cobre o commit validado naquela execução. Cada PR posterior deve ter sua própria validação. Instalação nos computadores dos integrantes e testes manuais de navegação permanecem necessários.

## Proteção da branch principal

A proteção automática de main ainda precisa ser ativada nas configurações do GitHub. O script [scripts/protect-main.ps1](scripts/protect-main.ps1) configura PR obrigatório, uma aprovação, resolução de conversas, checks obrigatórios, bloqueio de force push e exclusão. Execute em PowerShell com GitHub CLI autenticado como administrador:

```powershell
./scripts/protect-main.ps1
```

Depois confirme que a API de branches retorna protected=true.

## Organização de trabalho

- main: referência estável.
- desenvolvimento: integração da equipe.
- team/arthur-design: branch inicial do Arthur.
- team/higor-backend: branch inicial do Higor.
- team/luca-integration: branch inicial do Luca.

As branches individuais são pontos de partida, não substituem branches curtas por tarefa. Para cada Issue, criar uma branch própria a partir de desenvolvimento, abrir PR para desenvolvimento e aguardar revisão. Não fazer push direto em main. Até configurar regras no GitHub, isso é convenção, não proteção automática.

## O que ainda não está pronto

- Testes automatizados de frontend e Playwright.
- Acessibilidade auditada, SEO, monitoramento, backup e implantação de produção.
- Revisão de segurança e privacidade para ambiente real.
- Homologação com PostgreSQL e validação nos computadores dos integrantes.
- Aprovação institucional e autorizações para conteúdo real.
- Revisão técnica e integração dos PRs ainda abertos.

## Documentação

- [Blueprint e arquitetura](https://github.com/Lab-Tecnico-Etec/lab-central/tree/main/projetos/portal-cps)
- [Arquitetura modular do frontend](docs/architecture/frontend-structure.md)
- [Governança da equipe](https://github.com/Lab-Tecnico-Etec/lab-central/blob/main/projetos/portal-cps/governanca/equipe-e-permissoes.md)
- [Fluxo operacional](https://github.com/Lab-Tecnico-Etec/lab-central/blob/main/projetos/portal-cps/governanca/fluxo-operacional.md)
- [Manual da equipe](https://github.com/Lab-Tecnico-Etec/lab-central/blob/main/projetos/portal-cps/governanca/manual-da-equipe.md)
- [Modelo de licenciamento e serviço continuado](docs/commercial/licensing-model.md)
