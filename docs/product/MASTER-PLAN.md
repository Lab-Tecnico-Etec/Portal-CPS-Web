# Documento Mestre — Portal CPS

- Versão: 0.1
- Estado: proposta inicial para revisão da equipe
- Organização: Lab-Tecnico-Etec
- Responsável geral: Luca
- Data-base: 2026-12-06

## 1. Visão
Construir uma plataforma digital independente que facilite a descoberta de cursos, unidades, eventos e serviços, valorize projetos da comunidade ETEC/FATEC e conecte pessoas, conhecimento, instituições e oportunidades.

## 2. Limites e premissas
- O projeto não é oficialmente adotado pelo Centro Paula Souza.
- O piloto poderá usar a ETEC Itaquera como referência, sem limitar a arquitetura a essa unidade.
- Não substituirá Vestibulinho, Vestibular ou sistemas acadêmicos e administrativos oficiais.
- Integrações, dados restritos, marcas, imagens e implantação institucional exigem autorização.
- Conteúdo público deve registrar origem e data de atualização.
- Propostas futuras não devem ser descritas como funcionalidades implementadas.

## 3. Princípios
1. Funcionalidade e confiabilidade antes de complexidade.
2. Preservar identidade institucional e protótipos Canva.
3. Experiência própria para desktop e mobile.
4. Acessibilidade desde o início.
5. Privacidade e segurança por padrão.
6. Conteúdo editorial independente do ciclo de deploy.
7. Falhas isoladas não devem derrubar módulos não relacionados.
8. Visibilidade equilibrada entre regiões e unidades.
9. Desenvolvimento colaborativo, revisado e documentado.
10. Decisões técnicas registradas.

## 4. Públicos
Futuros estudantes, estudantes, professores, responsáveis, comunidade, empresas, instituições, pesquisadores e administradores. Personas e jornadas detalhadas permanecem pendentes de pesquisa.

## 5. Módulos
- **Portal institucional:** Home, navegação, cursos, unidades, eventos, notícias, serviços e direcionamento ao Vestibulinho oficial.
- **Cursos e unidades:** busca e filtros por área, município, região, tipo, turno e modalidade quando os dados estiverem disponíveis e validados.
- **Eventos e notícias:** listagem, detalhes, categorias, unidade responsável, origem, publicação programada e links externos.
- **Painel administrativo:** gestão de conteúdo, usuários, permissões, revisões, agendamentos e auditoria.
- **Showcase:** submissão moderada de projetos e portfólios com integrantes, orientadores, unidade, curso, categorias, tecnologias, mídia e links.
- **Conecta — futuro:** parcerias, desafios tecnológicos, projetos colaborativos, pesquisa aplicada e oportunidades.
- **Memorial — futuro:** histórias, trajetórias, registros históricos e conquistas, sujeitos a critérios editoriais, consentimento e direitos de uso.
- **Destaques — futuro:** curadoria transparente por qualidade, inovação, impacto e contribuição; evitar ranking baseado somente em popularidade.
- **Busca global — evolução:** busca textual inicial; recursos semânticos e IA somente após necessidade demonstrada.

## 6. Identidade e experiência
Referências: [protótipo desktop](https://www.canva.com/design/DAHZa781oN8/8O-SVqMoKg6gBob0jqRctA/edit) e [protótipo mobile](https://www.canva.com/design/DAHalNHDn3o/rMQtfteKkXTgYFqnCMuCMA/edit).

Preservar estrutura, intenção e identidade das referências. A linguagem Bauhaus pode orientar grids, geometria e hierarquia funcional, sem substituir a identidade CPS. Validar logotipos, cores e tipografia com fontes confiáveis.

Planejar estados de carregamento, erro, offline, ausência de resultados e indisponibilidade parcial. A animação de fita com logotipo deve ser original, leve e respeitar a preferência por movimento reduzido.

## 7. Arquitetura e stack propostas
- Frontend: React + Vite + JavaScript.
- Backend: Python + FastAPI.
- Banco: PostgreSQL.
- ORM e migrações: SQLAlchemy + Alembic.
- Validação: Pydantic.
- Frontend: Vitest e Testing Library.
- Backend: Pytest.
- E2E: Playwright.
- Qualidade Python: Ruff.
- CI: GitHub Actions.
- Hospedagem frontend: Vercel.
- API, banco e mídia: serviços independentes compatíveis, a selecionar.

Começar com monólito modular no backend. Redis, workers, busca especializada e IA ficam condicionados a requisitos reais. Não introduzir microsserviços, Kubernetes ou múltiplas tecnologias equivalentes prematuramente.

## 8. Requisitos funcionais
- RF001 Home institucional.
- RF002 Pesquisa de cursos.
- RF003 Filtros por área e unidade.
- RF004 Consulta de unidades.
- RF005 Consulta de eventos.
- RF006 Direcionamento para Vestibulinho oficial.
- RF007 Notícias e comunicados.
- RF008 Submissão de projetos.
- RF009 Portfólios públicos.
- RF010 Moderação.
- RF011 Oportunidades (fase futura).
- RF012 Memorial (fase futura).
- RF013 Usuários e permissões.
- RF014 Histórico de alterações.
- RF015 Responsividade.
- RF016 Painel de conteúdo.
- RF017 Publicação agendada.
- RF018 Origem e atualização do conteúdo.
- RF019 Busca global.
- RF020 Destaques de projetos e unidades.

## 9. Requisitos não funcionais
- RNF001 Responsividade.
- RNF002 Preservação da identidade.
- RNF003 Acessibilidade.
- RNF004 Autenticação segura.
- RNF005 Autorização por função e escopo.
- RNF006 Desempenho móvel.
- RNF007 Código modular e documentado.
- RNF008 Privacidade e LGPD.
- RNF009 Compatibilidade com navegadores modernos.
- RNF010 Expansibilidade.
- RNF011 Preservação dos protótipos.
- RNF012 Animações leves.
- RNF013 Respeito à redução de movimento.
- RNF014 Descoberta de projetos regionais.
- RNF015 Isolamento de falhas.
- RNF016 Atualizações sem interrupção planejada.
- RNF017 Rollback.
- RNF018 Fallback de módulos não essenciais.
- RNF019 Monitoramento.
- RNF020 Conteúdo sem redeploy do frontend.

## 10. Disponibilidade
Separar frontend, API, banco e armazenamento de mídia. A Home não deve depender de uma única API agregadora. Componentes independentes devem carregar com fallback e cache quando apropriado.

Planejar health checks, alertas, logs, deploy gradual quando suportado, rollback testado, migrações compatíveis, backups, testes de restauração, cache/CDN e isolamento de integrações externas. Definir RPO, RTO e SLO após escolha de infraestrutura e avaliação de custos. Não prometer disponibilidade absoluta.

## 11. Dados e governança
Modelo inicial contempla regiões, municípios, unidades, cursos, usuários, funções, permissões, vínculos por unidade, eventos, notícias, publicações, revisões, projetos, integrantes, categorias, avaliações, parceiros, oportunidades, memorial, arquivos e auditoria.

Usar UUID, chaves estrangeiras, índices, timestamps UTC, migrações versionadas e constraints. Arquivos grandes ficam em object storage; PostgreSQL guarda metadados e referências.

A autorização considera identidade, função, permissão e escopo (rede, região ou unidade). Separar dados públicos, restritos e pessoais.

## 12. Segurança e privacidade
Hash seguro de senhas, sessões protegidas, proteção CSRF quando aplicável, rate limiting, validação server-side, MFA administrativo conforme viabilidade, upload validado e quarentena, logs sem segredos, política de retenção, consentimento e direitos de uso de mídia. Dados de menores exigem tratamento específico. Revisão jurídica/institucional antes da operação real.

## 13. Critérios do MVP
- Home fiel às referências e responsiva.
- Cursos e unidades consultáveis.
- Eventos e notícias gerenciáveis pelo painel.
- Conteúdo atualizado sem redeploy do frontend.
- Autenticação e autorização verificadas no backend.
- Showcase inicial com submissão, moderação e publicação.
- Testes dos fluxos principais.
- Falha de módulo não essencial não derruba a Home.
- Documentação e processo de deploy/rollback demonstráveis.

Conecta, Memorial completo, IA, reconhecimento avançado e integração NSA são evolução posterior, salvo revisão formal do escopo.

## 14. Decisões pendentes
| Tema | Responsável inicial | Estado |
|---|---|---|
| Paleta e tipografia | Arthur | A validar |
| Componentes do Design System | Arthur | A definir |
| Autenticação | Higor | A avaliar |
| Infraestrutura da API | Higor/Luca | A avaliar |
| PostgreSQL | Higor/Bianca | A avaliar |
| Armazenamento de mídia | Higor/Luca | A avaliar |
| Modelo ER e dicionário | Bianca | A elaborar |
| Fluxos administrativos | Arthur/Luca | A elaborar |
| Critérios de moderação | Equipe | A definir |
| Política de privacidade | Luca/equipe | A validar |
| SLO, RPO e RTO | Luca/Higor | A definir |
| Critérios de reconhecimento | Equipe | A definir |

## 15. Espaço de contribuição
Cada responsável deve acrescentar proposta, justificativa, alternativas, dependências, riscos, critérios de aceite, testes e questões pendentes. Não alterar decisões transversais sem registrar justificativa e solicitar revisão.

## 16. Histórico
| Versão | Data | Alteração |
|---|---|---|
| 0.1 | 2026-12-06 | Base inicial consolidada para revisão da equipe |

Este documento é vivo. Uma proposta só passa a ser decisão aprovada após revisão e registro.
