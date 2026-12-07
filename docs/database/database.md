# Modelo de dados — base inicial

**Estado:** conceitual; não representa schema implementado.

## Princípios
PostgreSQL, UUID, foreign keys, constraints, índices, timestamps UTC, migrações Alembic, arquivos grandes em object storage e separação entre dados públicos, restritos e pessoais.

## Domínios e entidades
### Institucional
- regions
- municipalities
- units
- courses
- course_areas
- course_categories
- unit_courses

### Identidade e acesso
- users
- roles
- permissions
- user_roles
- role_permissions
- user_unit_memberships

### Conteúdo e eventos
- news
- events
- event_registrations (somente se necessário e com base legal)
- content_publications
- content_revisions
- content_approvals
- editorial_workflows
- scheduled_publications

### Showcase
- projects
- project_members
- project_categories
- project_category_links
- project_versions
- project_reviews

### Conecta e Memorial
- partners
- opportunities
- memorial_entries
- memorial_people
- memorial_media

### Arquivos e auditoria
- media_files
- audit_logs
- notification_events

## Regras
- Um curso pode existir em várias unidades; usar relação associativa.
- Projetos podem ter vários integrantes, orientadores, categorias e versões.
- Conteúdo deve registrar origem, responsável editorial, estado e datas.
- Estados propostos: draft, pending_review, approved, scheduled, published, archived.
- Administrador de unidade não recebe acesso automático a outra unidade.
- Arquivos guardam metadados, checksum, tamanho, MIME, chave de armazenamento e estado de moderação.
- Não guardar senhas em texto puro.
- Evitar dados pessoais em logs, URLs e mensagens de erro.

## Entregáveis pendentes
- [ ] Diagrama ER.
- [ ] Dicionário de dados.
- [ ] Constraints e índices.
- [ ] Política de retenção.
- [ ] Migrações iniciais.
- [ ] Revisão de Bianca.
- [ ] Revisão de Higor.
- [ ] Aprovação arquitetural.
