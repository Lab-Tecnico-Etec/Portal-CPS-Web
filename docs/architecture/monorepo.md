# Arquitetura inicial do monorepo

## Componentes

- `frontend/`: aplicação SPA em React + Vite + JavaScript + CSS.
- `backend/`: API HTTP em Python + FastAPI.
- `docs/`: decisões, requisitos, governança e documentação.

## Limites

1. O frontend consome a API HTTP; nunca conecta diretamente ao banco.
2. O backend é a fronteira para regras de negócio e futura persistência.
3. Não criar banco de dados até os casos de uso e o modelo de dados do MVP justificarem.
4. Não integrar com o NSA 2.0 nem com sistemas do CPS sem contrato técnico, autorização e revisão de segurança.
5. Dados demonstrativos por padrão; dados reais exigem base legal, autorização, minimização e controles adequados.

## Evolução prevista

- M1: fundação frontend/backend e verificações locais.
- M2: layout, navegação e Home.
- M3: Showcase e detalhes com conteúdo versionado.
- M4: API editorial apenas se necessária; testes, acessibilidade e segurança.
- M5: implantação demonstrativa e documentação.

## Branches

- `main`: referência estável.
- `desenvolvimento`: integração.
- `team/arthur-design`, `team/higor-backend`, `team/luca-integration`: branches iniciais individuais solicitadas para organizar o começo do trabalho.

Branches individuais não substituem branches por tarefa. Abrir PRs para `desenvolvimento`, com Issue, critérios de aceite, testes e revisão.
