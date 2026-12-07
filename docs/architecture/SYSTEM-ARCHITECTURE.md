# Arquitetura do sistema — Portal CPS

**Estado:** arquitetura proposta; confirmar com a implementação atual antes de adotar.

## 1. Objetivo arquitetural

Construir uma aplicação compreensível e sustentável pela equipe, com fronteiras claras entre interface, regras de negócio, persistência, conteúdo e integrações. A arquitetura deve crescer conforme a necessidade, sem introduzir infraestrutura desnecessária.

## 2. Estado observado e divergência

A branch `desenvolvimento` observada contém:
- frontend com Vite e React;
- backend com FastAPI;
- estrutura inicial de testes e workflow de CI.

O README da `main` descreve Next.js e conteúdo versionado. Essa divergência deve ser resolvida por decisão arquitetural e PR separada. Este documento não altera a stack por si só.

## 3. Arquitetura lógica proposta

```mermaid
flowchart TD
  V[Visitante] --> FE[Frontend React]
  A[Editor / Equipe] --> FE
  FE --> PUB[Conteúdo público]
  FE --> API[API FastAPI, se aprovada]
  API --> RULES[Validação e regras]
  RULES --> DB[(PostgreSQL, se necessário)]
  RULES --> OBJ[Armazenamento de mídia]
  RULES --> AUD[Auditoria]
  EXT[Serviços externos autorizados] <--> API
```

Para o MVP enxuto, parte do conteúdo pode ser versionada junto ao projeto. A API e o banco só devem ser exigidos quando os casos de uso justificarem atualização dinâmica, contas, moderação ou persistência.

## 4. Fronteiras

### Frontend
- Apresentação e navegação.
- Componentes e layouts reutilizáveis.
- Estados de carregamento, erro, vazio e offline.
- Consumo de contratos documentados.
- Não é autoridade para autorização de operações.

### Backend
- Regras de negócio.
- Autenticação e autorização, se houver contas.
- Validação de dados.
- Integrações autorizadas.
- Controle de uploads.
- Auditoria e observabilidade.

### Banco
- Persistência transacional, quando necessária.
- Integridade referencial.
- Migrações versionadas.
- Separação de dados públicos e restritos.

### Armazenamento de arquivos
- Mídias e arquivos grandes fora do banco.
- Metadados e permissões registrados no banco.
- URLs temporárias para conteúdo privado.

## 5. Modularidade

Começar com aplicação modular, não microsserviços prematuros. Módulos candidatos:
- institutional (unidades e cursos);
- content (notícias e páginas);
- events;
- projects/showcase;
- users/auth;
- editorial/admin;
- partners/opportunities;
- memorial;
- media;
- audit.

A implementação de cada módulo depende do escopo aprovado.

## 6. Estrutura de backend candidata

```text
backend/app/modules/<module>/
  router.py
  schemas.py
  models.py
  service.py
  repository.py
  permissions.py
  tests/
```

Não criar todos esses arquivos vazios por antecipação. Introduzir a estrutura ao implementar um módulo real.

## 7. Contratos de API

Se houver API:
- prefixo sugerido: `/api/v1`;
- HTTPS e JSON;
- validação server-side;
- paginação e filtros;
- datas ISO 8601;
- erros padronizados com request ID;
- OpenAPI;
- testes de contrato;
- mudanças compatíveis e depreciação documentada.

Rotas candidatas: `/auth`, `/users`, `/units`, `/courses`, `/events`, `/news`, `/projects`, `/partners`, `/opportunities`, `/memorial`, `/admin`, `/media`.

## 8. Disponibilidade e atualização

Requisitos:
- falha em eventos não pode derrubar cursos/Home;
- conteúdo não essencial deve carregar de forma independente;
- usar cache e fallback quando apropriado;
- conteúdo editorial não deve exigir redeploy do frontend quando houver API/CMS;
- deploy gradual e rollback conforme suporte do provedor;
- migrações compatíveis com versões em transição;
- health checks e alertas;
- backups com restauração testada.

Não assumir que Vercel hospeda automaticamente banco, API persistente ou armazenamento de objetos. Selecionar serviços separadamente e avaliar custos, limites, regiões, segurança e operação.

## 9. Ambientes

- Local: desenvolvimento individual.
- Preview/teste: validação por PR.
- Produção: somente após aprovação e critérios operacionais.

Segredos devem ser armazenados em variáveis protegidas do ambiente, nunca em arquivos versionados. `.env.example` contém apenas nomes e placeholders.

## 10. Pendências de arquitetura

| Item | Responsável sugerido | Estado |
|---|---|---|
| Stack canônica | Luca/Higor | Pendente |
| Limite frontend/backend | Luca/Higor/Arthur | Pendente |
| Persistência no MVP | Luca/Higor/Bianca | Pendente |
| Provedor de API | Higor/Luca | Pendente |
| Banco e backups | Higor/Bianca | Pendente |
| Storage de mídia | Higor/Luca | Pendente |
| Observabilidade | Luca/Higor | Pendente |
| SLO/RPO/RTO | Luca/Higor | Pendente |
