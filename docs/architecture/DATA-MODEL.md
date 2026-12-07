# Modelo conceitual de dados — Portal CPS

**Estado:** proposta conceitual, não representa schema aprovado nem migrações existentes.

## 1. Princípios

- Modelar apenas casos de uso aprovados.
- Identificadores internos consistentes (UUID é uma opção).
- Chaves estrangeiras e integridade referencial.
- Índices orientados a consultas reais.
- Timestamps em UTC.
- Migrações versionadas e revisadas.
- Dados pessoais minimizados.
- Separar metadados de arquivos do conteúdo binário.
- Escopo de autorização aplicado no backend.

## 2. Domínios e entidades candidatas

### Institucional
- `regions`
- `municipalities`
- `units`
- `courses`
- `course_areas`
- `course_categories`
- `unit_courses`

Uma oferta de curso deve representar a relação entre curso e unidade, permitindo variações de turno/modalidade quando confirmadas pelas fontes.

### Identidade e acesso (fase futura, se necessário)
- `users`
- `roles`
- `permissions`
- `user_roles`
- `role_permissions`
- `user_unit_memberships`

Uma permissão pode ter escopo de unidade, região ou rede. Não inferir acesso global a partir de um cargo local.

### Conteúdo e eventos
- `news`
- `events`
- `event_registrations` (somente se houver inscrição interna aprovada)
- `content_publications`
- `content_revisions`
- `content_approvals`
- `editorial_workflows`
- `scheduled_publications`

### Showcase
- `projects`
- `project_members`
- `project_categories`
- `project_category_links`
- `project_versions`
- `project_reviews`

Projetos podem possuir vários participantes, orientadores, categorias e vínculos com cursos/unidades.

### Conecta e Memorial (evolução)
- `partners`
- `opportunities`
- `memorial_entries`
- `memorial_people`
- `memorial_media`

### Mídia e auditoria
- `media_files`
- `audit_logs`
- `notification_events`

## 3. Relações conceituais

```mermaid
erDiagram
  REGION ||--o{ MUNICIPALITY : contains
  MUNICIPALITY ||--o{ UNIT : locates
  UNIT ||--o{ UNIT_COURSE : offers
  COURSE ||--o{ UNIT_COURSE : appears_in
  UNIT ||--o{ EVENT : organizes
  UNIT ||--o{ PROJECT : contributes
  PROJECT ||--o{ PROJECT_MEMBER : has
  PROJECT ||--o{ PROJECT_REVIEW : receives
  PROJECT }o--o{ PROJECT_CATEGORY : classified_as
  USER ||--o{ USER_ROLE : assigned
  ROLE ||--o{ USER_ROLE : grants
  MEDIA_FILE ||--o{ PROJECT : illustrates
```

O diagrama é indicativo. Cardinalidades e relações reais devem ser confirmadas antes de criar migrações.

## 4. Campos e regras a avaliar

### units
- id
- institutional_code (somente se fonte autorizada)
- name
- type (ETEC/FATEC)
- municipality_id
- public_address
- public_contacts
- official_url
- status
- created_at / updated_at

### courses
- id
- name
- slug
- description
- area_id
- status

### unit_courses
- id
- unit_id
- course_id
- shift
- modality
- source
- last_verified_at

### projects
- id
- title
- slug
- summary
- description
- status
- visibility
- unit_id (quando aplicável)
- course_id (quando aplicável)
- submitted_at
- published_at

### media_files
- id
- storage_key
- mime_type
- size_bytes
- checksum
- visibility
- moderation_status
- uploaded_by
- created_at

## 5. Estados editoriais sugeridos

- `draft`
- `pending_review`
- `approved`
- `scheduled`
- `published`
- `rejected`
- `archived`

A máquina de estados precisa impedir transições não autorizadas e registrar justificativas.

## 6. Privacidade e segurança

- Não armazenar dados que não sejam necessários.
- Não tornar dados pessoais públicos por padrão.
- Definir finalidade, base legal, retenção e descarte.
- Aplicar controles adicionais para menores.
- Registrar consentimentos e direitos de uso quando aplicável.
- Não registrar tokens, senhas ou dados sensíveis em logs.
- Proteger uploads e downloads privados.
- Evitar expor PII em URLs ou respostas públicas.

## 7. Fontes de dados

Cada dado institucional deve ter:
- origem;
- URL ou referência da fonte, quando pública;
- data de consulta/atualização;
- responsável pela conferência;
- autorização ou licença, quando necessária;
- status de verificação.

Não preencher catálogo com dados presumidos. Dado não confirmado deve permanecer pendente ou demonstrativo.

## 8. Decisões pendentes

- O MVP precisa de banco?
- Quais dados serão demonstrativos?
- Quais entidades são realmente necessárias?
- Qual fonte oficial e autorização existem para dados institucionais?
- Como serão gerenciados consentimento e retenção?
- Quem aprova migrações?
- Como serão realizados backup e restauração?

**Responsáveis sugeridos:** Bianca (modelagem), Higor (integração/backend), Luca (aprovação arquitetural).
