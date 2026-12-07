# Registro de decisões — Portal CPS

Use este arquivo para registrar decisões que afetam escopo, arquitetura, identidade, dados, segurança, contratos ou operação.

## Como registrar

Não apagar decisões antigas. Se uma decisão mudar, criar novo registro com referência à anterior.

### Modelo

```md
## DEC-XXX — Título curto

- Estado: proposta | aprovada | rejeitada | substituída
- Data:
- Responsável:
- Revisores:
- Contexto/problema:
- Alternativas:
- Decisão:
- Justificativa:
- Consequências:
- Riscos:
- Issue/PR:
- Revisão prevista:
```

## Decisões iniciais a formalizar

### DEC-001 — Natureza independente do projeto
- **Estado:** definido como diretriz do projeto.
- **Decisão:** Portal CPS é uma iniciativa acadêmica independente, sem alegação de adoção, parceria ou integração oficial.
- **Consequência:** marcas, dados, conteúdo e integrações institucionais exigem autorização apropriada.

### DEC-002 — Identidade visual de referência
- **Estado:** definido como diretriz; detalhes pendentes.
- **Decisão:** preservar continuidade com protótipos desktop/mobile do Canva e identidade institucional de referência.
- **Consequência:** mudanças visuais precisam de revisão de Design e comparação com protótipos.

### DEC-003 — MVP enxuto e visão de longo prazo separada
- **Estado:** proposta para confirmação da equipe.
- **Decisão proposta:** validar primeiro Home e Showcase demonstrativos; tratar Conecta, Memorial, ranking, integrações e CMS avançado como evolução.
- **Consequência:** evitar dependências e custos prematuros.

### DEC-004 — Divergência de stack/documentação
- **Estado:** pendente.
- **Contexto:** README da main descreve Next.js e conteúdo versionado; branch desenvolvimento contém React/Vite e FastAPI.
- **Ação:** revisar código, PRs e decisões recentes; aprovar uma descrição canônica; atualizar README em PR própria.
- **Responsáveis sugeridos:** Luca e Higor, com revisão de Arthur para impacto no frontend.

### DEC-005 — Banco de dados no MVP
- **Estado:** pendente.
- **Questão:** o Showcase demonstrativo necessita de banco agora ou conteúdo versionado atende ao objetivo acadêmico?
- **Critérios:** escopo, persistência, moderação, segurança, operação, custo e capacidade da equipe.

### DEC-006 — Estratégia de disponibilidade
- **Estado:** princípio definido; metas pendentes.
- **Decisão:** minimizar interrupções planejadas e isolar falhas.
- **Pendências:** provedor, SLO, RPO, RTO, cache, rollback e teste de recuperação.

## Próximas decisões

- [ ] Stack canônica do frontend.
- [ ] Necessidade e escopo do backend no MVP.
- [ ] Necessidade e provedor do banco.
- [ ] Estratégia de conteúdo demonstrativo.
- [ ] Critérios de aprovação do Showcase.
- [ ] Paleta, tipografia e motion.
- [ ] Política de dados e consentimento.
- [ ] Critérios de expansão para unidades.
