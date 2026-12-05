# Plano de testes manuais — Portal CPS

> Escopo: validação funcional do protótipo acadêmico independente. Use somente dados fictícios e ambiente local/de homologação. Não utilize dados reais de estudantes, docentes ou unidades.

## 1. Preparação

1. Siga o README para iniciar backend e frontend.
2. Confirme `GET /health` e `GET /api/v1`.
3. Execute as migrações com `alembic upgrade head`.
4. Crie o primeiro administrador pelo fluxo de bootstrap documentado; não existem credenciais padrão.
5. Abra o frontend e mantenha o console do navegador visível.
6. Registre navegador, sistema operacional, resolução, commit testado e resultado de cada cenário.

## 2. Navegação pública

| ID | Cenário | Resultado esperado |
|---|---|---|
| PUB-01 | Abrir `/` | Home carrega e identifica claramente o projeto como protótipo acadêmico independente. |
| PUB-02 | Usar o menu para abrir Projetos, Unidades, Eventos, Oportunidades e Cursos | Cada rota abre a página correspondente sem erro no console. |
| PUB-03 | Abrir Conecta e Memorial pelo menu | As duas áreas ficam acessíveis pela navegação principal. |
| PUB-04 | Abrir `/showcase` | Lista projetos publicados ou conteúdo demonstrativo de fallback. |
| PUB-05 | Abrir o detalhe de um projeto | Título, resumo, descrição, unidade e autoria são exibidos. |
| PUB-06 | Pesquisar termo existente em cada listagem | A lista é filtrada pelo texto digitado. |
| PUB-07 | Pesquisar termo inexistente | Mensagem de nenhum resultado é exibida. |
| PUB-08 | Abrir slug inexistente em `/showcase/:slug` | Mensagem de projeto não encontrado e link de retorno aparecem. |
| PUB-09 | Abrir rota pública diretamente pela URL e atualizar a página | O servidor de desenvolvimento/homologação entrega o app para a rota. |
| PUB-10 | Navegar em viewport móvel | Menu, textos, formulários e cartões não causam rolagem horizontal nem sobreposição. |

## 3. Conecta e Memorial

| ID | Cenário | Resultado esperado |
|---|---|---|
| SUB-01 | Tentar enviar sem preencher campos obrigatórios | O navegador impede o envio. |
| SUB-02 | Enviar proposta sem consentimento | O navegador/API rejeita o envio. |
| SUB-03 | Enviar proposta fictícia válida em Conecta | A interface confirma recebimento e informa que ficará privada até moderação. |
| SUB-04 | Guardar o token de retirada exibido | O token é exibido uma única vez e pode ser copiado manualmente. |
| SUB-05 | Solicitar retirada com token válido | A interface confirma a retirada. |
| SUB-06 | Reutilizar token já utilizado ou inválido | A API rejeita a operação sem revelar dados privados. |
| MEM-01 | Enviar proposta de Memorial sem escopo de consentimento | Validação impede o envio. |
| MEM-02 | Enviar proposta fictícia com consentimento e escopo | Proposta entra na fila privada; não é publicada automaticamente. |
| MEM-03 | Verificar conteúdo público antes da aprovação editorial | Proposta não aparece nas páginas públicas. |

## 4. Painel editorial e permissões

| ID | Cenário | Resultado esperado |
|---|---|---|
| ADM-01 | Abrir `/admin` sem sessão | Tela de login é exibida; não há credenciais padrão. |
| ADM-02 | Entrar com credenciais inválidas | Login falha com mensagem genérica, sem revelar se o e-mail existe. |
| ADM-03 | Entrar com conta autorizada | Token de sessão é armazenado na sessão do navegador e os registros autorizados carregam. |
| ADM-04 | Criar projeto/unidade/curso/evento/oportunidade fictício | Registro é criado como rascunho. |
| ADM-05 | Enviar rascunho para revisão | Estado muda para revisão conforme as permissões. |
| ADM-06 | Publicar item em revisão com papel autorizado | Item passa a publicado e fica disponível na API pública. |
| ADM-07 | Tentar ação editorial sem permissão | API retorna não autorizado/proibido; estado permanece inalterado. |
| ADM-08 | Encerrar sessão e atualizar a página | Painel retorna à tela de login. |
| ADM-09 | Simular token expirado | Sessão local é limpa e usuário recebe orientação para entrar novamente. |
| ADM-10 | Moderar submissão fictícia | Aceitar para edição/rejeitar não publica automaticamente o conteúdo. |

## 5. API, banco e regressão

- [ ] `GET /api/v1/projects` retorna apenas conteúdo publicado.
- [ ] `GET /api/v1/units`, `events`, `opportunities` e `courses` não expõem rascunhos.
- [ ] Filtros e paginação de cursos respeitam parâmetros e limites.
- [ ] Rotas editoriais exigem autenticação e papel apropriado.
- [ ] Auditoria registra ações editoriais sem armazenar senhas ou tokens em texto puro.
- [ ] Migrações sobem do banco vazio até a revisão atual.
- [ ] Testar com SQLite local e PostgreSQL de homologação separadamente.
- [ ] Verificar que o frontend acessa a API por HTTP e não acessa o banco diretamente.
- [ ] Verificar que NSA e Portal CPS não compartilham banco, autenticação ou permissões.

## 6. Acessibilidade e qualidade

- [ ] Percorrer todas as páginas usando apenas teclado.
- [ ] Verificar foco visível, ordem de tabulação e rótulos dos campos.
- [ ] Conferir contraste, zoom de 200% e leitura em tela pequena.
- [ ] Conferir mensagens de erro e sucesso com leitor de tela.
- [ ] Confirmar ausência de erros e warnings relevantes no console.
- [ ] Rodar `npm run lint`, `npm run build` e `pytest`.
- [ ] Guardar evidências de falha sem expor dados pessoais.

## 7. Registro de execução

Para cada cenário, registrar: ID, resultado (Aprovado/Reprovado/Bloqueado), responsável, data, commit, ambiente, evidência e issue criada para cada falha.

**Critério de aceite:** nenhum cenário crítico de autenticação, autorização, privacidade, publicação ou retirada pode permanecer reprovado antes de uma homologação. Este checklist não substitui auditoria de segurança, avaliação jurídica ou autorização institucional.
