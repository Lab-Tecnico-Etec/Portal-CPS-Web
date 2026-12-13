# Organização dos módulos de negócio

Os módulos atuais mantêm a separação entre HTTP, regras de consulta e acesso a dados:

```
<dominio>/
  router.py       # endpoints HTTP e dependências
  service.py      # orquestração e regras do domínio
  repository.py   # consultas SQLAlchemy; sem regras HTTP
  schemas.py      # contratos Pydantic específicos, quando necessário
  tests/          # testes unitários e de integração do domínio
```

## Estado atual

- `courses`: listagem e detalhe de cursos publicados.
- `units`: listagem e detalhe de unidades publicadas.
- `events`: listagem e detalhe de eventos publicados.
- `auth`: cadastro, login, consulta de sessão e emissão de JWT.
- `health`: endpoint leve para monitoramento.
- `projects`: diretório reservado; ainda sem endpoints, serviços ou persistência.

Os modelos SQLAlchemy e as migrações iniciais de Cursos, Unidades, Eventos e Usuários já existem. A CI testa as consultas com SQLite em memória e aplica as migrações nesse banco; isso não substitui testes de integração em PostgreSQL real.

Toda escrita futura deve validar autorização no backend; esconder botões no frontend não é controle de acesso. Não publicar conteúdo institucional sem fonte, revisão e autorização.
