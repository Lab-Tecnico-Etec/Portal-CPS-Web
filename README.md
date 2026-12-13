# Portal CPS Web
Protótipo acadêmico independente para descoberta de cursos, unidades, eventos e projetos do ecossistema de educação técnica.

**Status:** base inicial de frontend e backend em desenvolvimento.  
**Natureza:** não é produto oficial, parceria, integração ou aprovação do Centro Paula Souza. Marcas, dados reais, imagens e conteúdo de estudantes exigem as autorizações aplicáveis.

## Stack
- Frontend: React 19 + Vite + JavaScript + CSS.
- Backend: Python + FastAPI, preparado para expansão modular.
- Persistência: não implementada; PostgreSQL/SQLAlchemy/Alembic ficam para etapa própria.

## Estrutura
```
frontend/  # React: components, pages, data e styles
backend/   # FastAPI: core, api/v1, modules e tests
docs/      # planejamento e decisões
```

## Execução
Frontend: [frontend/README.md](frontend/README.md).  
Backend: [backend/README.md](backend/README.md).

## Já incluído
Navegação Início, Cursos, Unidades, Eventos, Notícias e Serviços; busca/filtro local de cursos; layout responsivo; placeholders; API com endpoint raiz e health check; teste inicial do health check.

## Ainda não implementado
Autenticação, painel administrativo, banco de dados, conteúdo real, submissão/moderação de projetos, integrações oficiais, deploy da API e CI.

Trabalhar em branches e Pull Requests. Não fazer commits diretamente em `main`. Mudanças visuais devem ser revisadas com Design; mudanças de API/dados devem incluir testes e documentação.