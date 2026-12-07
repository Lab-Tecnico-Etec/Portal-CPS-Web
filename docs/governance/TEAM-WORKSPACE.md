# Espaço de trabalho da equipe — Portal CPS

Este arquivo mantém responsabilidades, decisões e espaços de trabalho colaborativo. Atualizar por PR para preservar histórico.

## 1. Papéis de referência

| Pessoa | Área de liderança | Responsabilidades iniciais |
|---|---|---|
| Luca | Produto e integração | Visão, escopo, arquitetura transversal, integração e revisão |
| Higor | Backend | API, regras de negócio, integrações e dependências técnicas |
| Arthur | Design e frontend | Identidade, UI/UX, protótipos, componentes e experiência responsiva |
| Bianca | Dados e apoio técnico | Modelagem quando aplicável, migrações e apoio multidisciplinar |
| Fred | Pesquisa e documentação | Requisitos, pesquisa, documentação e apoio a UX |

A distribuição deve ser confirmada pela equipe. Responsabilidade não significa que a pessoa trabalhará isolada: contratos, interfaces e mudanças transversais exigem alinhamento.

## 2. Regras de colaboração

- Consultar Issues e confirmar responsável antes de começar.
- Uma branch por tarefa coerente.
- PRs direcionadas à branch de integração vigente (`desenvolvimento`, conforme o fluxo atual).
- Não trabalhar diretamente em `main`.
- Não sobrescrever trabalho de outra pessoa.
- Atualizar documentação quando mudar contrato, comportamento ou decisão.
- Incluir testes e evidências visuais pertinentes.
- Pedir revisão à área afetada.
- Não inserir credenciais, dados pessoais ou arquivos privados.

## 3. Áreas e revisores

| Mudança | Responsável principal | Revisores necessários |
|---|---|---|
| Escopo/roadmap | Luca | Equipe |
| Arquitetura/backend | Higor | Luca |
| Banco/migração | Bianca/Higor | Luca |
| Design System | Arthur | Luca |
| Componentes/UI | Arthur | Luca |
| Pesquisa/requisitos | Fred | Luca e área afetada |
| Integração transversal | Luca | Higor/Arthur conforme impacto |

## 4. Modelo de tarefa

```md
### [ID] Título

- Responsável:
- Revisor:
- Área:
- Branch:
- Issue:
- Objetivo:
- Contexto:
- Escopo incluído:
- Fora do escopo:
- Dependências:
- Critérios de aceite:
  - [ ] ...
- Testes:
- Evidências:
- Riscos:
- Estado: planejada | em andamento | revisão | concluída | bloqueada
```

## 5. Registro de reunião

```md
### Reunião [número] — [data]

Participantes:
Pauta:
Decisões:
Pendências:
Responsável por cada pendência:
Prazo:
Próxima reunião:
```

## 6. Registro de decisão

```md
### DEC-XXX — [título]

- Data:
- Responsável:
- Revisores:
- Estado:
- Contexto:
- Alternativas:
- Decisão:
- Justificativa:
- Consequências:
- Issue/PR:
```

## 7. Quadro de tarefas da equipe

### Luca
- [ ] Definir
- [ ] Definir
- [ ] Definir

### Higor
- [ ] Definir
- [ ] Definir
- [ ] Definir

### Arthur
- [ ] Definir
- [ ] Definir
- [ ] Definir

### Bianca
- [ ] Definir
- [ ] Definir
- [ ] Definir

### Fred
- [ ] Definir
- [ ] Definir
- [ ] Definir

## 8. Decisões e pendências para próxima reunião

- [ ] Reconciliar README, branch desenvolvimento e stack real.
- [ ] Confirmar escopo oficial do MVP interno.
- [ ] Rever PRs abertas para evitar sobreposição.
- [ ] Confirmar protótipos e direção visual.
- [ ] Decidir se o MVP exige backend e banco.
- [ ] Atribuir responsáveis e critérios de aceite às próximas entregas.
- [ ] Confirmar fluxo de PR e branch de integração.
