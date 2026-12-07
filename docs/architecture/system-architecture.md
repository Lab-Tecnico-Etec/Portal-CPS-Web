# Arquitetura do sistema

**Estado:** proposta para revisão técnica.

## Visão lógica
Usuário → CDN/Frontend React + Vite → API FastAPI versionada → PostgreSQL e Object Storage. Cache, fila e workers serão adicionados somente quando houver necessidade comprovada.

## Estilo arquitetural
Começar com monólito modular no backend. Cada domínio possui router, schemas, service, repository quando necessário, regras de autorização e testes. Extrair serviços separados somente quando escala, isolamento, equipe ou requisitos operacionais justificarem.

## Módulos de domínio
- auth/users
- units/courses
- events/news/content
- projects/showcase
- partners/opportunities
- memorial
- administration/audit
- media

## Contratos de API
- Prefixo /api/v1.
- HTTPS e JSON.
- UUID para identificadores internos.
- Datas ISO 8601 em UTC.
- Paginação, limites, filtros e ordenação.
- Erros padronizados com código e request_id.
- OpenAPI atualizado.
- Autorização verificada no backend.

## Disponibilidade
Não criar API agregadora como dependência obrigatória da Home. Carregar módulos de forma independente. Aplicar timeout e retry limitado; circuit breaker quando apropriado. Cache público com política de invalidação. Fallback para serviços externos. Publicação editorial separada do deploy frontend. Migrações expand-contract. Health checks, alertas e rollback.

## Deploy
Vercel é a opção inicial para frontend. API, PostgreSQL e object storage serão selecionados separadamente. Confirmar custos, limites, backups, regiões, variáveis de ambiente, observabilidade e deploy gradual antes da produção.

## Decisões necessárias
- Provedor da API: a definir.
- Provedor PostgreSQL: a definir.
- Object storage: a definir.
- Autenticação: a definir.
- Cache/fila: somente se necessário.
- SLO/RPO/RTO: a definir após análise de custo e criticidade.
