# Plano de qualidade, testes e confiabilidade — Portal CPS

**Estado:** plano inicial. Ferramentas e comandos devem ser confirmados com os arquivos de configuração atuais.

## 1. Objetivos

Comprovar que os fluxos previstos funcionam, que a interface é utilizável, que permissões são respeitadas e que falhas isoladas não comprometem o portal inteiro.

## 2. Camadas de teste

| Camada | Ferramentas candidatas | Exemplos |
|---|---|---|
| Unitário frontend | Vitest | funções, componentes e estados |
| Componentes | Testing Library | navegação, formulários e acessibilidade |
| Backend | Pytest | regras, validação e permissões |
| Integração | Pytest/cliente HTTP | API e persistência |
| E2E | Playwright | jornada do visitante/editor |
| Qualidade Python | Ruff | lint e formatação |
| CI | GitHub Actions | checks em PR |

Não adicionar ferramentas duplicadas sem necessidade.

## 3. Cenários essenciais

- Home continua utilizável quando um módulo não essencial falha.
- Falha no endpoint de eventos não impede consulta de cursos.
- Busca sem resultados apresenta estado vazio claro.
- Imagem quebrada não derruba a página.
- Links oficiais externos indisponíveis mostram alternativa adequada.
- Usuário sem permissão recebe bloqueio no backend.
- Administrador de unidade não acessa outra unidade sem autorização.
- Arquivo inválido ou suspeito não é publicado.
- Migração é testada em cópia controlada do banco.
- Rollback é ensaiado em ambiente não produtivo.
- Backup é restaurado e verificado.
- Layout funciona em desktop e mobile.
- Navegação por teclado, foco, contraste e semântica são avaliados.

## 4. Critérios para PR

- Escopo e critérios de aceite descritos.
- Build/lint/testes aplicáveis executados.
- Mudanças visuais acompanhadas de screenshots ou vídeo.
- Migrações e impacto de dados descritos.
- Segurança e privacidade avaliadas.
- Documentação atualizada.
- Revisores das áreas afetadas aprovam.

A aprovação dos checks não substitui revisão humana.

## 5. Disponibilidade

Objetivo: evitar interrupções planejadas e limitar o impacto de falhas. Não prometer 100% de disponibilidade.

Práticas a avaliar:
- health checks;
- monitoramento e alertas;
- cache;
- fallback de conteúdo;
- isolamento de chamadas externas;
- deploy gradual/blue-green quando disponível;
- rollback;
- migrações expand-contract;
- backups e restauração testada;
- runbook de incidentes.

## 6. Métricas a definir

| Métrica | Meta | Como medir | Responsável |
|---|---|---|---|
| Disponibilidade | [definir] | [definir] | [definir] |
| RPO | [definir] | teste de backup | [definir] |
| RTO | [definir] | teste de recuperação | [definir] |
| LCP/performance mobile | [definir] | Lighthouse/monitoramento | [definir] |
| Erros por requisição | [definir] | logs/métricas | [definir] |
| Sucesso de tarefas | [definir] | teste com usuários | [definir] |

## 7. Evidências de validação

Para cada teste:
- ID;
- ambiente e versão;
- pré-condições;
- passos;
- resultado esperado;
- resultado obtido;
- evidência;
- responsável;
- data;
- defeitos encontrados.

## 8. Plano de teste com usuários

Públicos candidatos:
- pessoa buscando curso/unidade;
- estudante buscando projeto/evento;
- professor submetendo projeto;
- visitante em dispositivo móvel.

Não coletar dados pessoais além do necessário. Registrar consentimento e evitar publicar respostas identificáveis.

## 9. Pendências

- Confirmar scripts reais de frontend/backend.
- Definir cobertura e checks obrigatórios.
- Definir navegadores/dispositivos-alvo.
- Definir ferramenta de monitoramento.
- Definir metas de desempenho e disponibilidade.
- Criar runbook e testar recuperação.
