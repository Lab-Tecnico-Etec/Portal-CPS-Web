# Organização dos módulos de negócio

Cada domínio deve evoluir de forma independente, mantendo responsabilidades claras:

```
<dominio>/
  router.py       # endpoints HTTP e dependências
  schemas.py      # contratos de entrada e saída (Pydantic)
  service.py      # regras de negócio e validações
  repository.py   # acesso a dados; sem regras HTTP
  models.py       # modelos ORM quando o banco for adotado
  tests/          # testes unitários e de integração do domínio
```

## Domínios previstos

- `courses`: catálogo e filtros de cursos.
- `units`: unidades, municípios e regiões.
- `events`: agenda e inscrições.
- `projects`: Showcase, submissão, revisão e publicação.

Não criar modelos ORM ou migrations antes de fechar o modelo de dados e escolher PostgreSQL/SQLAlchemy/Alembic. Toda escrita futura deve validar autorização no backend; esconder botões no frontend não é controle de acesso.
