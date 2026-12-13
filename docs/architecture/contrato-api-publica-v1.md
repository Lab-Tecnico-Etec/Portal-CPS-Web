# Contrato inicial da API pública — Portal CPS

**Status:** especificação de interface; endpoints de conteúdo ainda não implementados.  
**Versão-alvo:** `/api/v1`  
**Compatibilidade:** frontend React/JavaScript e backend FastAPI.

## 1. Princípios

- A API é a fonte de dados do portal; o frontend não deve manter cópias divergentes de conteúdo institucional.
- Conteúdo público e operações editoriais/administração devem ser separados.
- Respostas públicas incluem apenas registros publicados e dentro da validade.
- A API não deve afirmar vínculo oficial nem oferecer ações de inscrição/serviço sem autorização e destino confirmados.
- Contratos são versionados; mudança incompatível exige nova versão.
- Toda listagem é paginada e tem ordenação estável.

## 2. Endpoints públicos previstos

| Recurso | Método e caminho | Filtros previstos | Detalhe |
|---|---|---|---|
| Saúde | GET `/api/v1/health` | — | Já existe na base |
| Cursos | GET `/api/v1/courses` | `q`, `area`, `unitId`, `modality`, `page`, `pageSize` | GET `/api/v1/courses/{slug}` |
| Unidades | GET `/api/v1/units` | `q`, `unitType`, `city`, `region`, `page`, `pageSize` | GET `/api/v1/units/{slug}` |
| Eventos | GET `/api/v1/events` | `from`, `to`, `region`, `unitId`, `status`, `page`, `pageSize` | GET `/api/v1/events/{slug}` |
| Notícias | GET `/api/v1/news` | `q`, `category`, `from`, `to`, `page`, `pageSize` | GET `/api/v1/news/{slug}` |
| Serviços | GET `/api/v1/services` | `audience`, `category` | GET `/api/v1/services/{slug}` |
| Projetos | GET `/api/v1/projects` | `q`, `area`, `unitId`, `year`, `page`, `pageSize` | GET `/api/v1/projects/{slug}` |
| Oportunidades | GET `/api/v1/opportunities` | `type`, `region`, `unitId`, `page`, `pageSize` | GET `/api/v1/opportunities/{slug}` |
| Memorial | GET `/api/v1/memorial` | `unitId`, `period`, `page`, `pageSize` | GET `/api/v1/memorial/{slug}` |
| Destaques | GET `/api/v1/highlights` | `region`, `period`, `page`, `pageSize` | GET `/api/v1/highlights/{slug}` |

Os caminhos são propostas de contrato e só devem ser anunciados como disponíveis depois de implementados e testados.

## 3. Paginação padrão

Consulta:
- `page`: inteiro a partir de 1; padrão 1.
- `pageSize`: inteiro entre 1 e 100; padrão 20.
- Ordenação padrão: publicação mais recente primeiro; recursos temporais podem definir ordenação por data do evento.

Resposta:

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

## 4. Erros consistentes

Formato proposto:

```json
{
  "error": {
    "code": "RESOURCE_NOT_FOUND",
    "message": "O conteúdo solicitado não foi encontrado.",
    "requestId": "id-de-rastreamento",
    "details": []
  }
}
```

Códigos HTTP:
- `400`: parâmetro inválido.
- `404`: recurso inexistente ou não público.
- `422`: validação de entrada.
- `429`: limite de requisições.
- `500`: erro interno genérico, sem stack trace público.
- `503`: serviço temporariamente indisponível.

Não diferenciar publicamente um rascunho de um registro inexistente.

## 5. Cache e atualização

- Respostas públicas podem usar `ETag` e `Last-Modified`.
- Listagens e detalhes devem ter política de cache explícita.
- Publicar, corrigir, arquivar ou expirar conteúdo deve invalidar o cache correspondente.
- Conteúdo editorial não deve exigir rebuild/redeploy do frontend.
- Respostas devem incluir `updatedAt`; o cliente pode usar isso para indicar atualização.
- Não aplicar cache longo a eventos e oportunidades próximos do vencimento sem invalidação.

## 6. Segurança e privacidade

- Não retornar e-mail privado, telefone pessoal, identificadores internos, dados de login ou registros editoriais não publicados.
- Não colocar credenciais em variáveis `VITE_*`; variáveis do frontend são públicas.
- CORS de produção deve listar origens explícitas.
- Rotas administrativas futuras exigem autenticação, autorização por função, proteção contra abuso e auditoria.
- Links externos devem ser validados e apresentados com domínio/destino claro.
- Aplicar limites de tamanho e validação em parâmetros, paginação e conteúdo.

## 7. Sequência de implementação

1. Consolidar os schemas Pydantic alinhados ao modelo editorial.
2. Implementar repositórios e serviços sem acoplar regras de negócio ao router.
3. Implementar primeiro Cursos, Unidades e Eventos.
4. Adicionar testes de paginação, filtros, publicação/expiração e erros.
5. Ligar o frontend à API com estados de carregamento, vazio e erro.
6. Implementar os demais recursos após a validação do núcleo.
7. Adicionar persistência PostgreSQL e migrações antes de habilitar painel editorial.

## 8. Critérios de aceite

- [ ] OpenAPI descreve parâmetros, schemas, exemplos e erros.
- [ ] Listagens são paginadas e ordenadas de forma estável.
- [ ] Conteúdo não publicado nunca aparece em rotas públicas.
- [ ] Dados temporais respeitam validade e fuso horário.
- [ ] Fontes e datas acompanham conteúdo factual.
- [ ] Cache é invalidado quando o conteúdo muda.
- [ ] Testes cobrem filtros, paginação, expiração e erros.
- [ ] Nenhum endpoint proposto é anunciado como implementado antes de estar disponível.


## 9. Estado da implementação (12/12/2026)

Já estão implementados:
- `GET /api/v1/courses`: busca textual, área, unidade, paginação e ordenação por título.
- `GET /api/v1/units` e `GET /api/v1/units/{slug}`: busca, tipo, cidade, região, paginação e detalhe.
- `GET /api/v1/events` e `GET /api/v1/events/{slug}`: busca, intervalo de datas, unidade, região, paginação e detalhe.
- Schemas Pydantic de leitura com serialização camelCase.
- Repositórios e serviços separados dos routers.
- Filtro obrigatório de publicação, data de publicação e fonte; rascunhos e registros sem origem não aparecem nas rotas públicas.
- Testes com SQLite em memória cobrindo filtros, paginação, datas, detalhes públicos, 404 para rascunhos e conteúdo não publicado.

Os endpoints dependem de `DATABASE_URL`. Sem banco configurado, a dependência responde 503 de forma explícita. A CI usa SQLite para testes e validação da migração; a integração com PostgreSQL real ainda precisa ser executada.
