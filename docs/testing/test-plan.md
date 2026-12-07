# Plano de testes e qualidade

## Ferramentas propostas
- Frontend: Vitest e Testing Library.
- Backend: Pytest.
- E2E: Playwright.
- Qualidade Python: Ruff.
- CI: GitHub Actions.
- Dependências: análise automatizada de vulnerabilidades.

## Níveis
- Unitários: regras, componentes e funções isoladas.
- Integração: API, banco, permissões e serviços.
- E2E: jornadas completas no navegador.
- Não funcionais: acessibilidade, performance, carga e resiliência.

## Cenários prioritários
- Usuário sem permissão não acessa recurso protegido.
- Administrador de unidade não altera outra unidade.
- Evento pode ser criado, revisado e publicado.
- Conteúdo publicado aparece sem novo deploy do frontend.
- Submissão de projeto exige moderação.
- Upload inválido ou suspeito não é publicado.
- Falha da API de eventos não derruba a Home.
- Falha de imagem não impede restante da página.
- Serviço externo indisponível apresenta fallback.
- Migração mantém compatibilidade durante deploy.
- Rollback retorna à versão anterior.
- Backup pode ser restaurado.
- Navegação funciona em desktop e mobile.
- Preferência por movimento reduzido é respeitada.

## Critérios de PR
Build e testes pertinentes aprovados, lint/verificações estáticas aprovados, revisão de código, revisão visual para UI, migrações revisadas, evidências e instruções de teste, riscos e rollback documentados quando necessário.

## Métricas
Tempo de carregamento, latência da API, taxa de erros, taxa de sucesso de tarefas, tempo para publicar conteúdo e impacto de falhas. Não declarar cobertura ou desempenho sem medição reproduzível.
