# Portal CPS Web

> Projeto acadêmico independente: plataforma pública para descoberta e apresentação de projetos, portfólios e iniciativas de inovação relacionadas ao ensino técnico.

**Status:** fundação técnica do monorepo em preparação.  
**Repositório:** https://github.com/Lab-Tecnico-Etec/Portal-CPS-Web

## Natureza e limites

Este projeto não representa produto oficial, parceria, integração ou aprovação do Centro Paula Souza, de qualquer Etec ou Fatec. Marcas institucionais, dados reais, sistemas oficiais, nomes, imagens e trabalhos de estudantes dependem das autorizações aplicáveis. Até lá, utilizar dados demonstrativos ou expressamente autorizados.

## Monorepo

O repositório reúne duas aplicações independentes no mesmo ciclo de desenvolvimento:

- `frontend/`: React + Vite + JavaScript + CSS.
- `backend/`: Python + FastAPI.
- `docs/`: arquitetura, governança, decisões e documentação funcional.

O frontend não acessa banco de dados diretamente. Quando necessário, consome a API HTTP do backend.

## Requisitos

- Node.js 20 ou superior e npm.
- Python 3.11 ou superior.
- Git.

## Executar localmente

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend

Windows PowerShell:

```powershell
cd backend
py -3 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
uvicorn app.main:app --reload
```

Linux/macOS:

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
uvicorn app.main:app --reload
```

API: `http://127.0.0.1:8000`  
Documentação OpenAPI: `http://127.0.0.1:8000/docs`  
Health check: `http://127.0.0.1:8000/health`

## Scripts do frontend

- `npm run dev`: servidor de desenvolvimento.
- `npm run build`: build de produção.
- `npm run preview`: pré-visualização do build.
- `npm run lint`: ESLint.

## Organização de trabalho

- `main`: referência estável.
- `desenvolvimento`: integração da equipe.
- `team/arthur-design`: espaço inicial de trabalho do Arthur.
- `team/higor-backend`: espaço inicial de trabalho do Higor.
- `team/luca-integration`: espaço inicial de trabalho do Luca.

As branches individuais são pontos de partida compartilhados, não substituem branches curtas por tarefa. Para cada Issue, criar uma branch própria a partir de `desenvolvimento`, abrir PR para `desenvolvimento` e aguardar revisão. Não fazer push direto em `main`. Até configurar regras no GitHub, isso é convenção, não proteção automática.

## Qualidade

A fundação inclui lint no frontend e testes básicos do backend. CI e testes de interface serão ampliados conforme as primeiras funcionalidades forem implementadas. Não considerar o projeto pronto apenas porque a estrutura inicial existe.

## MVP atual

1. Home pública e responsiva.
2. Showcase com projetos demonstrativos.
3. Página de detalhes com autoria e créditos fictícios ou autorizados.
4. Conteúdo editorial revisado antes de publicação.

Autenticação institucional, integrações oficiais, ranking, Memorial, oportunidades reais, CMS multiusuário e banco de dados ficam fora do MVP inicial, até decisão e autorização específicas.

## Documentação

- [Blueprint e arquitetura](https://github.com/Lab-Tecnico-Etec/lab-central/tree/main/projetos/portal-cps)
- [Governança da equipe](https://github.com/Lab-Tecnico-Etec/lab-central/blob/main/projetos/portal-cps/governanca/equipe-e-permissoes.md)
- [Fluxo operacional](https://github.com/Lab-Tecnico-Etec/lab-central/blob/main/projetos/portal-cps/governanca/fluxo-operacional.md)
- [Manual da equipe](https://github.com/Lab-Tecnico-Etec/lab-central/blob/main/projetos/portal-cps/governanca/manual-da-equipe.md)
