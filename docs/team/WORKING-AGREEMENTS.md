# Acordos de trabalho da equipe

## Papéis iniciais
- Luca: liderança geral, produto, arquitetura, integração e revisão.
- Higor: liderança de backend, APIs, regras de negócio e dependências técnicas.
- Arthur: liderança de design, identidade, UI/UX e frontend.
- Bianca: modelagem, integridade e documentação do banco; apoio técnico.
- Fred: pesquisa, documentação, requisitos e apoio de UX.

A equipe pode ajustar responsabilidades em comum acordo. Liderança de área não significa trabalho isolado.

## Colaboração
- Alinhar contratos de API antes de integrar frontend e backend.
- Higor e Bianca revisam conjuntamente mudanças de dados.
- Arthur e Luca alinham identidade e experiência.
- Mudanças transversais são discutidas com os responsáveis afetados.
- Registrar decisões relevantes em docs/decisions.

## Git
- Não fazer commit diretamente em main.
- Usar branches feature/*, fix/*, docs/* e hotfix/*.
- Abrir PR com objetivo, contexto, alterações, testes e riscos.
- Solicitar revisão de responsável da área.
- Não integrar PR com checks obrigatórios falhando.
- Evitar PRs enormes; dividir entregas.
- Não incluir secrets, tokens, dados pessoais reais ou materiais sem autorização.

## Template de tarefa
Título:
Responsável:
Área:
Contexto/problema:
Resultado esperado:
Critérios de aceite:
- [ ]
Dependências:
Riscos:
Testes:
Documentação afetada:
Estado: Backlog / Em andamento / Em revisão / Concluído

## Template de Pull Request
- Objetivo
- Alterações
- Como testar
- Evidências
- Impacto em API/banco
- Segurança e acessibilidade
- Riscos e rollback
- Checklist de documentação, testes e revisão
