# Modelo editorial e de conteúdo do Portal CPS

**Status:** proposta de contrato de conteúdo para a primeira base do portal.  
**Branch:** `feature/base-frontend-backend`  
**Escopo:** estrutura dos dados e regras editoriais; não representa integração oficial, publicação real ou banco implementado.

## 1. Objetivos

- Separar conteúdo editorial da interface e do ciclo de deploy.
- Permitir atualizar cursos, unidades, eventos e notícias sem reconstruir o frontend.
- Exigir origem, responsável e data de atualização para informações factuais.
- Evitar que conteúdo ilustrativo seja confundido com informação oficial.
- Preparar o portal para representar diferentes regiões e unidades sem criar ranking de popularidade.
- Manter compatibilidade entre frontend JavaScript e futura API FastAPI/PostgreSQL.

## 2. Campos comuns

Todo registro editorial publicável deve possuir:

| Campo | Tipo lógico | Regra |
|---|---|---|
| id | identificador estável | Não usar título como identificador; imutável após publicação |
| slug | texto único | URL legível; alterações exigem redirecionamento |
| title | texto | Obrigatório, claro e sem promessa não comprovada |
| summary | texto curto | Obrigatório para cards e prévias |
| status | enum | `draft`, `in_review`, `scheduled`, `published`, `archived` |
| sourceName | texto | Nome da fonte ou responsável pela informação |
| sourceUrl | URL opcional | Link para a fonte primária quando disponível |
| owner | texto/ID | Responsável editorial interno |
| createdAt | data ISO 8601 | Gerado no cadastro |
| updatedAt | data ISO 8601 | Atualizado a cada alteração |
| publishedAt | data ISO 8601 opcional | Obrigatório quando status for published |
| reviewedAt | data ISO 8601 opcional | Revisão factual mais recente |
| expiresAt | data ISO 8601 opcional | Obrigatório para chamadas e oportunidades temporárias |
| isDemonstration | boolean | true para conteúdo ilustrativo; não publicar como fato |
| accessibilityText | texto opcional | Texto alternativo ou descrição de mídia quando aplicável |

Não expor rascunhos, itens em revisão ou agendados antes da data definida em endpoints públicos.

## 3. Entidades da primeira versão

### 3.1 Curso

Campos específicos:
- `area`: eixo/área de conhecimento.
- `description`: descrição revisada.
- `duration`: duração, somente quando confirmada.
- `modality`: modalidade confirmada.
- `requirements`: requisitos de ingresso, com fonte.
- `unitIds`: unidades que ofertam o curso.
- `shifts`: turnos confirmados.
- `enrollmentStatus`: `unknown`, `open`, `closed`, `upcoming`.
- `enrollmentUrl`: destino oficial validado; não usar link fictício.
- `lastOfferVerifiedAt`: data da última verificação da oferta.

A existência de um curso não significa que haja turma ou inscrição aberta. Oferta é informação temporal e deve ser verificada separadamente.

### 3.2 Unidade

Campos específicos:
- `unitType`: ETEC, FATEC ou outro tipo somente se validado.
- `officialName`: nome oficial conforme fonte.
- `city`, `state`, `region`: localização estruturada.
- `address`, `postalCode`, `latitude`, `longitude`: somente dados verificados.
- `officialWebsite`, `phone`, `email`: canais públicos confirmados.
- `courseIds`: cursos vinculados com oferta verificada.
- `accessibilityInfo`: informação confirmada de acessibilidade física e de atendimento.

Não estimar coordenadas nem publicar telefone, endereço ou curso por inferência.

### 3.3 Evento

Campos específicos:
- `startsAt`, `endsAt`: datas em ISO 8601 com fuso explícito.
- `timezone`: fuso do evento.
- `venueName`, `address`, `onlineUrl`: local ou acesso remoto.
- `organizer`: organização responsável.
- `audience`: público-alvo.
- `registrationUrl`, `registrationDeadline`: inscrição e prazo, se houver.
- `eventStatus`: `scheduled`, `postponed`, `cancelled`, `completed`.
- `unitIds`, `region`, `topics`: associação e filtros.

Eventos cancelados ou adiados devem exibir o estado claramente; não podem permanecer apresentados como próximos eventos.

### 3.4 Notícia

Campos específicos:
- `body`: conteúdo editorial.
- `author`: autoria ou equipe responsável.
- `category`, `tags`: classificação.
- `heroMedia`: mídia com direitos e texto alternativo verificados.
- `relatedUnitIds`, `relatedCourseIds`, `relatedEventIds`: relações.
- `correctionNote`: nota pública de correção, quando necessária.

Toda notícia deve informar data, autoria/responsável e fonte. Atualização substancial deve registrar o que foi corrigido.

### 3.5 Serviço

Campos específicos:
- `audiences`: candidato, estudante, professor, responsável, empresa ou comunidade.
- `whatItProvides`: finalidade.
- `eligibility`: quem pode utilizar.
- `steps`: instruções confirmadas.
- `requiredDocuments`: documentos exigidos, se confirmados.
- `channelType`: portal, presencial, telefone ou e-mail.
- `destinationUrl`: canal responsável e validado.
- `availabilityNote`: limitações e disponibilidade.

O Portal não deve simular transações ou assumir que opera serviços de terceiros.

### 3.6 Projeto Showcase

Campos específicos:
- `problem`, `objective`, `solution`, `results`: descrição do projeto.
- `teamMembers`, `advisors`: participantes e orientadores, mediante autorização.
- `unitId`, `area`, `year`: contexto.
- `media`: arquivos com créditos, autorização e texto alternativo.
- `consentStatus`: comprovação de autorização de publicação.
- `curationStatus`: estado da avaliação editorial.

Não publicar nomes, rostos, trabalhos ou dados pessoais sem autorização adequada.

### 3.7 Oportunidade / Conecta CPS

Campos específicos:
- `opportunityType`: vaga, parceria, desafio, bolsa, chamada ou evento.
- `organization`: organização responsável e verificada.
- `eligibility`, `requirements`, `region`.
- `opensAt`, `closesAt`, `expiresAt`.
- `applicationUrl`: link de inscrição verificado.
- `verificationStatus`: `pending`, `verified`, `rejected`, `expired`.

Oportunidades vencidas devem ser retiradas automaticamente da listagem ativa.

### 3.8 Memorial e Destaques da Rede

Campos específicos:
- `personDisplayName`, `role`, `unitId`, `period`.
- `contribution`, `impactDescription`, `evidenceSources`.
- `selectionCriteria`, `reviewPanel`.
- `consentStatus`, `imageRightsStatus`.

O Memorial é curadoria histórica, não ranking de popularidade. Destaques devem ter critérios públicos, período de referência e representação regional equilibrada. Biografias e imagens exigem validação e consentimento.

## 4. Fluxo editorial e publicação

1. **Rascunho:** criado por pessoa responsável; ainda não aparece publicamente.
2. **Revisão:** checagem de fonte, atualidade, direitos, acessibilidade e linguagem.
3. **Aprovação:** responsável editorial confirma conteúdo e destino dos links.
4. **Agendamento ou publicação:** somente itens aprovados podem ser publicados.
5. **Revisão periódica:** eventos, cursos e oportunidades possuem validade e precisam de nova verificação.
6. **Arquivamento:** preservar histórico sem exibir item vencido como ativo.

Separar permissões de autoria, revisão e publicação quando houver painel administrativo. Registrar autor da alteração, data, versão e motivo da correção.

## 5. Regras de API e atualização sem indisponibilidade

- Expor recursos sob `/api/v1`; mudanças incompatíveis exigem nova versão.
- Retornar `id`, `slug`, `status` público, `updatedAt` e dados de fonte relevantes.
- Paginar listas; definir ordenação estável.
- Filtrar conteúdo público no servidor; não depender do frontend para ocultar rascunhos.
- Usar cache para listagens públicas e invalidar cache após publicação/arquivamento.
- Atualizações editoriais não devem exigir deploy do frontend.
- Adicionar migrações compatíveis: primeiro adicionar estrutura, depois migrar dados, por último remover campos antigos.
- Operações administrativas devem ser auditáveis; backups e rollback são requisitos antes de operação real.

## 6. Contrato inicial sugerido para respostas de lista

```json
{
  "items": [],
  "pagination": {
    "page": 1,
    "pageSize": 20,
    "totalItems": 0,
    "totalPages": 0
  },
  "meta": {
    "apiVersion": "v1",
    "generatedAt": "2026-12-12T12:00:00-03:00"
  }
}
```

O exemplo é apenas um contrato ilustrativo; datas e totais devem ser produzidos pelo serviço, nunca copiados literalmente.

## 7. Critérios de aceite da base de conteúdo

- [ ] Cada tipo de conteúdo possui campos obrigatórios e validação documentada.
- [ ] Nenhum item demonstrativo pode ser confundido com conteúdo real.
- [ ] Fonte, responsável e datas acompanham informações factuais.
- [ ] Cursos e unidades não implicam oferta vigente sem verificação.
- [ ] Eventos e oportunidades vencidos deixam de aparecer como ativos.
- [ ] Mídias possuem créditos, direitos e texto alternativo.
- [ ] Publicação e arquivamento não exigem deploy do frontend.
- [ ] API pública não expõe rascunhos nem dados administrativos.
- [ ] Alterações editoriais e administrativas possuem trilha de auditoria.

## 8. Fora do escopo deste documento

Este modelo não implementa banco, CMS, autenticação, painel, integrações oficiais ou rotinas automáticas. Também não concede autorização para coletar ou republicar conteúdo institucional. Esses itens exigem desenho técnico, revisão de segurança e autorização dos responsáveis.


## 9. Implementação técnica inicial

A branch já contém modelos SQLAlchemy para `Course`, `Unit` e `Event`, relações N:N entre cursos/unidades e eventos/unidades, campos editoriais comuns, configuração opcional de sessão via `DATABASE_URL` e a migração Alembic `0001_initial_content`.

A CI valida a criação do schema em SQLite em memória, sem exigir um servidor PostgreSQL no pipeline. A execução #148 aprovou build, cinco testes backend e aplicação da migração. Isso valida a estrutura/migração inicial; **não** significa que PostgreSQL esteja provisionado, que os endpoints de conteúdo estejam implementados ou que haja conteúdo persistido/publicado.

Próximas etapas técnicas: validar a migração em PostgreSQL real, implementar repositórios/serviços e endpoints de leitura, adicionar testes de publicação e filtros, e só então integrar a interface.
