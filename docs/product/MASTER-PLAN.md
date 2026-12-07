# Portal CPS — Documento Mestre

> Documento central de produto, arquitetura, governança e evolução do Portal CPS. Esta é a base de planejamento da equipe; não significa que todas as funcionalidades descritas já estejam implementadas ou aprovadas institucionalmente.

- **Projeto:** Portal CPS Web
- **Organização:** Lab-Tecnico-Etec
- **Versão documental:** 0.1
- **Estado:** planejamento em evolução
- **Responsável geral do produto:** Luca
- **Referência de implementação:** branch `desenvolvimento`
- **Natureza:** projeto acadêmico independente

## 1. Como interpretar este documento

Cada informação deve ser tratada conforme seu estado:

| Estado | Significado |
|---|---|
| **Definido** | Diretriz já acordada no planejamento do projeto |
| **Implementado** | Existe no código e foi verificado |
| **Planejado** | Faz parte da visão, mas ainda não foi entregue |
| **Em discussão** | Depende de avaliação e decisão da equipe |
| **Pendente** | Precisa de responsável, informação ou validação |
| **Bloqueado** | Depende de autorização, serviço ou decisão externa |

Não marcar uma funcionalidade como implementada apenas porque existe neste documento, em um protótipo ou em uma branch ainda não integrada.

## 2. Apresentação e visão

O Portal CPS é uma proposta de plataforma digital para facilitar a descoberta de cursos, unidades, eventos, iniciativas, projetos e oportunidades relacionados ao ecossistema ETEC/FATEC. A visão de longo prazo é ir além de um portal informativo: criar uma experiência que conecte educação, produção tecnológica, colaboração, memória e valorização da rede.

O projeto deve preservar a identidade institucional de referência, oferecer experiência responsiva e acessível, permitir evolução modular e dar visibilidade equilibrada às unidades de diferentes regiões do estado de São Paulo.

**Natureza institucional:** este repositório contém um projeto independente. Não representa adoção, parceria, integração ou aprovação oficial do Centro Paula Souza. Uso de marcas, dados institucionais, imagens, conteúdo de estudantes e integração com sistemas oficiais dependem das autorizações aplicáveis.

## 3. Objetivos

### Objetivo geral
Desenvolver e validar uma experiência web pública para apresentar o conceito do Portal CPS e demonstrar a descoberta e valorização de projetos e iniciativas do ecossistema de ensino técnico.

### Objetivos específicos
- Facilitar a descoberta de informações educacionais.
- Apresentar cursos e unidades de forma organizada.
- Divulgar eventos, notícias e serviços com origem identificável.
- Dar visibilidade a projetos, portfólios e trabalhos.
- Incentivar colaboração entre estudantes, professores, unidades e parceiros.
- Preservar histórias e registros relevantes da rede.
- Criar governança editorial e administrativa adequada.
- Projetar uma arquitetura modular, segura e evolutiva.
- Preparar, sem antecipar, possibilidades futuras de integração com o NSA.

## 4. Princípios do produto

1. Preservar a identidade visual e os protótipos de referência.
2. Priorizar clareza, acessibilidade, desempenho e funcionamento.
3. Evitar complexidade sem necessidade demonstrada.
4. Separar visão futura de escopo de entrega.
5. Valorizar a rede inteira, não apenas unidades mais conhecidas.
6. Não confundir popularidade com qualidade ou impacto.
7. Exibir origem e atualização das informações.
8. Proteger dados pessoais e materiais submetidos.
9. Não depender de autorização institucional presumida.
10. Documentar decisões, limitações e mudanças.

## 5. Referências de design

- **Protótipo desktop:** https://www.canva.com/design/DAHZa781oN8/8O-SVqMoKg6gBob0jqRctA/edit
- **Protótipo mobile:** https://www.canva.com/design/DAHalNHDn3o/rMQtfteKkXTgYFqnCMuCMA/edit

Diretrizes:
- Manter continuidade com os protótipos e com a identidade CPS de referência.
- Usar geometria, grids, hierarquia tipográfica e composição modular inspirados na Bauhaus, sem substituir a identidade institucional.
- Desenvolver experiência mobile própria, não apenas reduzir a tela desktop.
- Criar componentes e tokens reutilizáveis.
- Validar cores, fontes, logotipo e aplicações antes de fixá-los no Design System.

Animações planejadas: carregamento com faixa/fita visual original e logotipo autorizado, transições discretas, estados de carregamento e erro. Respeitar `prefers-reduced-motion`; animações não podem atrasar ou bloquear conteúdo essencial.

**Pendências de design:** paleta validada, tipografia, breakpoints, tokens, grid, componentes, acessibilidade e aprovação do responsável de Design.

## 6. Públicos

| Público | Necessidade / tarefa principal |
|---|---|
| Futuro estudante | Descobrir cursos, unidades e formas oficiais de ingresso |
| Estudante | Encontrar eventos, projetos e oportunidades |
| Professor | Apresentar iniciativas e trabalhos |
| Responsável | Consultar informações públicas confiáveis |
| Empresa/parceiro | Conhecer projetos e possibilidades de colaboração |
| Pesquisador | Descobrir produção e iniciativas |
| Comunidade | Acompanhar atividades e resultados |
| Editor/administrador | Gerenciar conteúdo dentro do escopo autorizado |

Personas e jornadas ainda precisam ser validadas com usuários.

## 7. Módulos e visão funcional

### 7.1 Home
Página inicial com navegação, destaques, acesso rápido, cursos, eventos, notícias, Showcase e destaques da rede. A Home não deve depender de uma única chamada agregadora: módulos independentes devem carregar com estados próprios e fallback.

### 7.2 Cursos
Catálogo com busca, filtros por área, unidade, modalidade e turno quando houver dados confiáveis. O modelo deve permitir que um curso exista em várias unidades e ofertas.

### 7.3 Unidades
Diretório de ETECs e FATECs, com tipo, município, região, endereço e contatos públicos, cursos, eventos, projetos e links oficiais, conforme disponibilidade e autorização. A apresentação deve favorecer descoberta equilibrada em todo o estado.

### 7.4 Eventos
Calendário, listagem, categorias, detalhe, organizador, data, local, descrição e link oficial/inscrição. Prever publicação e expiração programadas.

### 7.5 Notícias e serviços
Conteúdo editorial com fonte, responsável e data de atualização. Serviços como Vestibulinho devem direcionar para canais oficiais; o portal não substitui sistemas oficiais de inscrição, seleção ou administração.

### 7.6 Showcase
Vitrine de projetos, TCCs, portfólios, pesquisa, software, robótica, eletrônica, IA, computação gráfica, design, sustentabilidade, arquitetura e engenharia, entre outras áreas. Prevê autoria, integrantes, orientadores, unidade, curso, categorias, mídia, tecnologias, links e moderação. Nenhum envio deve se tornar público automaticamente.

### 7.7 Conecta
Visão futura para parcerias, desafios tecnológicos, pesquisa aplicada, projetos colaborativos e oportunidades. Não deve se limitar a um mural de vagas.

### 7.8 Memorial
Visão futura para histórias, trajetórias, projetos históricos, conquistas, registros e memória institucional. Exige critérios editoriais, direitos de uso e autorizações específicas.

### 7.9 Reconhecimento e destaques
Visão futura de curadoria de projetos e trajetórias por critérios transparentes: inovação, impacto, pesquisa, colaboração, evolução e qualidade. Evitar ranking puramente baseado em votos ou popularidade.

### 7.10 Busca global
Evolução planejada para pesquisar cursos, unidades, eventos, notícias, projetos, oportunidades e Memorial. Começar com busca textual, filtros e indexação; busca semântica/IA só após necessidade demonstrada.

## 8. Escopo: MVP versus visão de longo prazo

O escopo de implementação deve ser aprovado pela equipe e registrado em `docs/product/MVP.md` ou em decisão equivalente. O README atualmente descreve um MVP enxuto de apresentação do conceito, Home, Showcase e detalhe de projeto, com conteúdo demonstrativo revisado. A visão discutida neste documento é maior e não deve ser interpretada como obrigação de entregar tudo na primeira versão.

**MVP de referência para validação:** Home pública, Showcase com dados demonstrativos, detalhe de projeto, responsividade, acessibilidade, conteúdo revisado e testes. Catálogo real de unidades/cursos, autenticação institucional, CMS multiusuário, integrações, ranking e módulos Conecta/Memorial dependem de decisões posteriores.

## 9. Arquitetura e stack

A branch de desenvolvimento observada contém frontend React/Vite e uma base de backend FastAPI. A arquitetura deve ser consolidada a partir do código real e de decisões registradas.

Direção técnica discutida:
- Frontend: React + Vite + JavaScript.
- Backend: Python + FastAPI, somente conforme escopo aprovado.
- Banco: PostgreSQL, se houver necessidade de persistência transacional no MVP ou fase seguinte.
- Persistência inicial: conteúdo versionado pode ser suficiente para um protótipo pequeno.
- ORM/migrações: SQLAlchemy/Alembic, se adotados.
- Testes: Vitest, Testing Library, Pytest e Playwright conforme camadas existentes.
- Versionamento e CI: GitHub e GitHub Actions.
- Frontend: Vercel.
- API, banco e arquivos: infraestrutura independente, a definir.

**Divergência a resolver:** o README atualmente na `main` menciona Next.js e conteúdo versionado no início; a branch `desenvolvimento` contém React/Vite e FastAPI. Não presumir que uma descrição está correta sem revisar o código, PRs e decisões recentes. Registrar uma decisão arquitetural e atualizar a documentação pública em PR separada.

Não introduzir microsserviços, Kubernetes, Redis, mecanismos de busca complexos ou IA antes de justificar necessidade, custo operacional e capacidade de manutenção.

## 10. Disponibilidade e continuidade

Requisito de arquitetura: minimizar interrupções planejadas e impedir que falhas em módulos não essenciais derrubem o portal inteiro. Não prometer disponibilidade absoluta.

Estratégias a avaliar:
- Frontend distribuído por CDN.
- API independente da interface.
- Carregamento modular e isolado.
- Cache e fallback de conteúdo público.
- Health checks, métricas e alertas.
- Deploy gradual/blue-green quando suportado pelo provedor.
- Rollback testado.
- Migrações compatíveis (expand-contract).
- Serviços externos isolados e links alternativos.
- Backups e testes de restauração.
- Publicação editorial sem redeploy do frontend quando existir CMS/API aprovada.

Definir RPO, RTO, SLO e metas de latência após escolha de infraestrutura e avaliação de custos.

## 11. Segurança, privacidade e governança

- Autorização verificada no backend, não apenas na interface.
- Privilégio mínimo e escopo por unidade/região/rede, quando houver multiunidade.
- Senhas com hash moderno; sessões seguras; MFA para perfis administrativos conforme viabilidade.
- Rate limiting, validação de entrada e proteção contra abuso.
- Uploads validados por tamanho, MIME e assinatura; quarentena/varredura quando aplicável.
- Não executar arquivos submetidos.
- Armazenar arquivos grandes fora do banco; manter metadados e controles de acesso.
- Não publicar dados pessoais ou materiais sem base legal, autorização e revisão.
- Minimizar coleta, limitar retenção e proteger logs.
- Considerar regras específicas para dados de crianças e adolescentes.
- Revisar LGPD e obrigações aplicáveis antes de operação real.

## 12. Modelo de dados — domínios conceituais

Possíveis domínios: regiões/municípios/unidades; cursos/ofertas; usuários/funções/permissões; notícias/conteúdo; eventos; projetos/membros/categorias/revisões; parceiros/oportunidades; Memorial; mídias; auditoria.

Entidades e tabelas são propostas, não migrações aprovadas. Ver `docs/architecture/DATA-MODEL.md`.

## 13. API e integrações

Se uma API for necessária, documentar contratos antes de integrar frontend e backend. Prefixo sugerido: `/api/v1`. Domínios candidatos: auth, users, units, courses, events, news, projects, partners, opportunities, memorial, admin e media.

Usar HTTPS, JSON, validação no backend, paginação, filtros, datas ISO 8601, identificadores consistentes, erros padronizados e documentação OpenAPI. Integrações com serviços oficiais só mediante autorização.

## 14. Painel administrativo e fluxo editorial

Painel futuro para conteúdo, eventos, cursos, unidades, projetos, moderação, usuários, permissões, agendamentos e auditoria.

Fluxo proposto: produção → revisão → aprovação → agendamento → publicação → histórico. Estados sugeridos: `draft`, `pending_review`, `approved`, `scheduled`, `published`, `archived`. O fluxo deve ser adaptado ao escopo real e não precisa integrar o MVP demonstrativo.

## 15. Roadmap de alto nível

1. Consolidar escopo, documentação, arquitetura e identidade.
2. Validar a experiência pública e o protótipo.
3. Entregar Home e Showcase demonstrativos.
4. Avaliar catálogo de cursos/unidades e conteúdo dinâmico.
5. Avaliar painel editorial e autenticação.
6. Evoluir Showcase e moderação.
7. Planejar Conecta, Memorial e reconhecimento.
8. Validar segurança, acessibilidade, desempenho e disponibilidade.
9. Preparar apresentação acadêmica e avaliação com usuários.
10. Avaliar expansão e integração futura com NSA.

Cada fase precisa de Issues, critérios de aceite, responsável e PR própria.

## 16. Equipe e áreas

- **Luca:** liderança geral, produto, arquitetura transversal, integração e revisão.
- **Higor:** liderança de backend/API e alinhamento das dependências técnicas.
- **Arthur:** liderança de Design, identidade, UI/UX e frontend.
- **Bianca:** banco/modelagem quando aplicável e apoio multidisciplinar.
- **Fred:** pesquisa, requisitos, documentação e apoio de UX.

As atribuições são referência inicial e devem ser confirmadas pela equipe. Ver `docs/governance/TEAM-WORKSPACE.md`.

## 17. Git e colaboração

- `main`: referência estável/publicável.
- `desenvolvimento`: integração da equipe, conforme fluxo atual do repositório.
- Branches curtas por tarefa: `feat/*`, `fix/*`, `docs/*`, `design/*`.
- Uma PR por entrega coerente.
- Não editar `main` diretamente.
- Descrever contexto, escopo, testes, riscos e evidências visuais.
- Não assumir que a branch está protegida automaticamente; conferir regras no GitHub.
- Decisões de arquitetura, contratos, dados e identidade exigem revisão das áreas envolvidas.

## 18. Critérios de qualidade

- Funcionalidade demonstrável, não apenas layout.
- Identidade visual coerente com protótipos.
- Responsividade e navegação por teclado.
- Sem segredos ou dados privados no repositório.
- Dados fictícios ou autorizados.
- Testes adequados ao escopo.
- Documentação atualizada.
- Revisão de acessibilidade, segurança e desempenho.
- Critérios de aceite verificados antes de marcar como concluído.

## 19. Critérios de sucesso e indicadores

Definir e medir, sem inventar resultados:
- sucesso de tarefas de descoberta;
- tempo para localizar curso/projeto;
- taxa de conclusão e erros de navegação;
- desempenho em dispositivos móveis;
- acessibilidade;
- tempo de atualização editorial;
- falhas isoladas e impacto em outros módulos;
- distribuição de projetos por região/unidade;
- cobertura e aprovação de testes relevantes.

Metas numéricas: **pendentes de definição e validação**.

## 20. Pendências prioritárias

1. Harmonizar README e stack real do repositório.
2. Confirmar o escopo exato do MVP vigente.
3. Revisar PRs abertas antes de sobrepor decisões.
4. Confirmar protótipos e identidade visual com Arthur.
5. Confirmar arquitetura com Luca e Higor.
6. Confirmar necessidade de banco e backend no MVP.
7. Documentar modelo de dados somente após validar os casos de uso.
8. Definir critérios editoriais, privacidade e autorização.
9. Definir critérios de aceite e plano de testes.
10. Registrar decisões e responsáveis.

## 21. Histórico

| Versão | Alteração | Estado |
|---|---|---|
| 0.1 | Consolidação inicial da visão, arquitetura e governança discutidas | Em revisão |

---

**Regra final:** este documento orienta o projeto, mas não substitui decisões técnicas, aprovações institucionais, validação de usuários ou testes. Toda alteração importante deve ser registrada em PR e, quando necessário, em um registro de decisão.
