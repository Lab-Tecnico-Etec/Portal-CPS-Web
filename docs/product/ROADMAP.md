# Roadmap e limites do MVP — Portal CPS

**Estado:** proposta para revisão da equipe.  
**Documento relacionado:** [Documento Mestre](MASTER-PLAN.md).

## 1. Regra de planejamento

O roadmap organiza dependências e resultados. Não é promessa de prazo nem autorização para ampliar automaticamente o escopo. Cada fase precisa de Issue(s), responsável, critérios de aceite e PR(s).

## 2. MVP demonstrativo recomendado

### Incluído
- Home pública que apresente o conceito.
- Showcase com projetos demonstrativos.
- Página de detalhe do projeto.
- Dados fictícios ou expressamente autorizados.
- Conteúdo revisado antes de publicação.
- Responsividade e acessibilidade.
- Testes e documentação mínima.

### Não presumir como parte do MVP
- Autenticação institucional.
- Integração com sistemas oficiais.
- Diretório institucional completo com dados reais.
- CMS multiusuário.
- Banco de dados próprio, caso conteúdo versionado atenda.
- Ranking.
- Memorial.
- Oportunidades reais e parcerias reais.
- Integração com NSA.
- IA em produção.

A equipe pode aprovar mudanças, mas deve registrar justificativa, impacto e dependências.

## 3. Fases

| Fase | Resultado | Dependências |
|---|---|---|
| 0 — Alinhamento | Escopo, decisões, protótipos e governança claros | Revisão de equipe |
| 1 — Fundação | Estrutura, padrões, CI e documentação | Fase 0 |
| 2 — Experiência pública | Home e navegação | Design aprovado |
| 3 — Showcase | Listagem, detalhe e dados demonstrativos | Modelo de conteúdo |
| 4 — Validação | Testes, acessibilidade, feedback e ajustes | Fases 2–3 |
| 5 — Conteúdo dinâmico | API/CMS, se necessário | Caso de uso comprovado |
| 6 — Expansão | Cursos, unidades, eventos e administração | Dados e governança |
| 7 — Ecossistema | Conecta, Memorial, reconhecimento | Aprovação editorial/institucional |
| 8 — Integrações | NSA e serviços externos autorizados | Contratos e autorização |

## 4. Entregas sugeridas

| ID | Entrega | Critério de aceite | Estado |
|---|---|---|---|
| E00 | Escopo e stack reconciliados | Decisão documentada | Pendente |
| E01 | Design System inicial | Tokens/componentes revisados | Pendente |
| E02 | Home desktop/mobile | Fluxos principais funcionam | Pendente |
| E03 | Showcase | Listagem e detalhe funcionam | Pendente |
| E04 | Conteúdo demonstrativo | Origem e créditos registrados | Pendente |
| E05 | Qualidade | Testes e acessibilidade verificados | Pendente |
| E06 | Apresentação | Demonstração reproduzível | Pendente |

Os estados devem ser atualizados conforme evidências e PRs, não por estimativa.

## 5. Critérios de entrada e saída

Uma fase só começa quando:
- escopo está claro;
- dependências estão identificadas;
- responsável foi confirmado;
- critérios de aceite estão definidos.

Uma fase só termina quando:
- entregáveis existem na branch/PR correspondente;
- testes pertinentes foram executados;
- revisão ocorreu;
- documentação foi atualizada;
- limitações conhecidas foram registradas.

## 6. Planejamento da equipe

- Próxima fase: [PREENCHER]
- Milestone GitHub: [LINK]
- Issues: [LINKS]
- Responsável: [PREENCHER]
- Data-alvo: [PREENCHER]
- Dependências: [PREENCHER]
- Riscos: [PREENCHER]
- Aprovação: [PENDENTE]

## 7. Riscos do roadmap

- Divergência entre README e implementação.
- Escopo futuro ser confundido com MVP.
- Dados reais sem fonte ou autorização.
- Dependência prematura de backend/infraestrutura.
- Trabalho duplicado entre branches e PRs.
- Mudança visual sem validação do protótipo.
- Funcionalidade declarada pronta sem testes.

Mitigação: revisar branches/PRs abertas, manter decisões registradas e atualizar este roadmap somente por PR.
