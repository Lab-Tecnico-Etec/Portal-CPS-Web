# Arquitetura do frontend — Portal CPS Web

## Objetivo

Organizar o frontend em módulos pequenos, com responsabilidades claras, sem alterar o contrato HTTP do backend nem duplicar regras de negócio.

## Tecnologias

- React 19 para interface.
- Vite para desenvolvimento e build.
- JavaScript (ES Modules) e JSX.
- CSS global em `src/styles.css`.
- API HTTP em FastAPI; o navegador não acessa o banco de dados.

## Estrutura atual

```text
frontend/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── styles.css
    ├── config/
    │   └── api.js
    ├── data/
    │   └── fallbackData.js
    ├── services/
    │   └── portalApi.js
    ├── components/
    │   ├── AdminPanel.jsx
    │   ├── ProjectCard.jsx
    │   ├── PublicSubmissionForm.jsx
    │   ├── SiteFooter.jsx
    │   └── SiteHeader.jsx
    └── pages/
        ├── CollectionPage.jsx
        ├── ConnectPage.jsx
        ├── HomePage.jsx
        ├── MemorialPage.jsx
        └── ProjectDetailPage.jsx
```

## Responsabilidades

| Módulo | Responsabilidade |
|---|---|
| `App.jsx` | Compor layout, carregar coleções e selecionar a página pela rota atual. |
| `config/api.js` | Centralizar a URL-base configurável da API. |
| `data/fallbackData.js` | Manter conteúdo fictício para demonstração quando a API não responder. |
| `services/portalApi.js` | Centralizar requisições HTTP e leitura de coleções/projetos. |
| `components/SiteHeader.jsx` | Navegação principal do portal. |
| `components/SiteFooter.jsx` | Aviso de natureza acadêmica e conteúdo demonstrativo. |
| `components/ProjectCard.jsx` | Apresentação reutilizável de projeto. |
| `components/AdminPanel.jsx` | Login e operações editoriais protegidas pela API. |
| `components/PublicSubmissionForm.jsx` | Envio e retirada de propostas públicas. |
| `pages/*` | Conteúdo e composição específicos de cada página. |

## Fluxo de dados

1. `App.jsx` solicita as coleções necessárias por `loadCollection`.
2. `portalApi.js` faz requisições HTTP para `VITE_API_URL`.
3. Se a API estiver indisponível, as páginas usam dados fictícios de `fallbackData.js`.
4. As páginas recebem dados por props e não conhecem detalhes de conexão com o banco.
5. O backend continua responsável por autenticação, autorização, validação, persistência e publicação.

## Configuração local

Crie `.env.local` dentro de `frontend/` quando precisar apontar para outra API:

```env
VITE_API_URL=http://127.0.0.1:8000
```

Não coloque senhas, tokens ou credenciais nesse arquivo. Variáveis `VITE_*` são expostas ao navegador.

## Regras para novas funcionalidades

- Componentes visuais reutilizáveis ficam em `components/`.
- Páginas e composição de conteúdo ficam em `pages/`.
- Chamadas HTTP ficam em `services/`; não espalhar URLs de API pelas páginas.
- Configurações públicas ficam em `config/`; segredos nunca ficam no frontend.
- Conteúdo fictício deve ser claramente identificado.
- Não publicar submissões automaticamente.
- Não criar ranking de pessoas; qualquer vitrine de projetos deve ter critérios transparentes.
- Não integrar o Portal ao NSA por banco, autenticação ou permissões compartilhadas.
- Alterações devem incluir validação de lint e build e, quando aplicável, testes de interface.

## Próximas etapas técnicas

1. Extrair rotas para um módulo próprio e avaliar React Router quando a navegação exigir histórico sem recarga.
2. Separar a lógica do painel editorial em hooks e serviços específicos.
3. Adicionar testes de componentes e testes E2E das rotas críticas.
4. Fazer auditoria de acessibilidade e estados de erro/carregamento.
5. Homologar a integração com PostgreSQL e ambiente de implantação.

Esta organização modulariza a camada de apresentação; não significa que o produto esteja homologado ou pronto para produção.
