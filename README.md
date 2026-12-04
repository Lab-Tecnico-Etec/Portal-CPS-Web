# Portal CPS Web

> Projeto acadêmico independente e protótipo de uma plataforma pública de descoberta e apresentação de projetos, portfólios e iniciativas de inovação relacionadas ao ecossistema de ensino técnico.

**Status:** preparação do MVP  
**Repositório:** https://github.com/Lab-Tecnico-Etec/Portal-CPS-Web  
**Documentação e governança:** [lab-central — Portal CPS](https://github.com/Lab-Tecnico-Etec/lab-central/tree/main/projetos/portal-cps)

## Importante: natureza do projeto

Este repositório não representa produto oficial, parceria, integração ou aprovação do Centro Paula Souza, de qualquer Etec ou Fatec. O uso de marcas institucionais, dados reais, sistemas oficiais, nomes, imagens e trabalhos de estudantes depende das autorizações aplicáveis.

## Objetivo

Construir uma experiência web pública, responsiva e acessível para apresentar o conceito do Portal CPS e demonstrar uma vitrine de projetos.

## Escopo do MVP

1. Home pública com apresentação do conceito.
2. Página Showcase com projetos demonstrativos.
3. Página de detalhes de projeto com descrição, autoria e créditos fictícios ou devidamente autorizados.
4. Conteúdo editorial revisado antes de ser publicado.
5. Interface responsiva, acessível e testada.

Ficam fora do MVP inicial: autenticação institucional, integração com sistemas oficiais, diretório institucional real, ranking, Memorial, oportunidades reais, CMS multiusuário e banco de dados próprio. Essas funcionalidades exigem decisões e autorizações futuras.

## Stack prevista

- Next.js
- JavaScript (sem TypeScript/TSX)
- CSS
- Conteúdo versionado em arquivos no início; CMS ou API somente se houver necessidade demonstrada.

A stack e a estrutura serão formalizadas na primeira entrega técnica. Não criar banco de dados nem integração com o NSA sem decisão arquitetural registrada.

## Como colaborar

1. Consulte as Issues e confirme a tarefa com a liderança da área.
2. Crie uma branch curta por tarefa; não trabalhe diretamente em `main`.
3. Faça alterações pequenas e execute as verificações disponíveis.
4. Abra um Pull Request com contexto, critérios de aceite, testes e evidências visuais quando aplicável.
5. Aguarde revisão antes da integração.

A branch `main` é a referência estável. A branch `desenvolvimento` será usada para integração após sua criação e configuração. Até a configuração efetiva das regras, esta é uma convenção de equipe, não uma proteção automática do GitHub.

## Equipe

- **Luca:** direção geral, liderança estratégica, arquitetura transversal, integração, escopo e decisões estratégicas.
- **Arthur:** liderança de Design, UI/UX, identidade visual, experiência do produto e direção dos protótipos.
- **Higor:** liderança de Backend/API e coordenação das dependências técnicas; backend só será introduzido se o MVP justificar.
- **Bianca:** desenvolvimento multidisciplinar, com foco em dados/schema, SQL e colaboração em frontend/backend conforme as tarefas.
- **Fred:** pesquisa, requisitos, documentação e apoio multidisciplinar, inclusive pesquisa de UX.

## Documentação

- [Matriz central de responsabilidades da equipe](https://github.com/Lab-Tecnico-Etec/lab-central/blob/main/equipe/matriz-de-responsabilidades.md) — referência de governança compartilhada entre NSA 2.0 e Portal CPS.

- [Blueprint técnico, governança e escopo](https://github.com/Lab-Tecnico-Etec/lab-central/blob/main/projetos/portal-cps/README.md)
- [Governança da equipe e responsabilidades](https://github.com/Lab-Tecnico-Etec/lab-central/blob/main/projetos/portal-cps/governanca/equipe-e-permissoes.md)
- [Fluxo operacional](https://github.com/Lab-Tecnico-Etec/lab-central/blob/main/projetos/portal-cps/governanca/fluxo-operacional.md)
- [Manual de uso da equipe](https://github.com/Lab-Tecnico-Etec/lab-central/blob/main/projetos/portal-cps/governanca/manual-da-equipe.md)

## Qualidade e segurança

- Priorizar acessibilidade, navegação por teclado, foco visível, contraste e semântica.
- Não incluir segredos, tokens, senhas ou arquivos `.env`.
- Usar dados fictícios ou autorizados e respeitar licenças e créditos.
- Não publicar conteúdo real de estudantes sem consentimento e validação.
- Documentar limitações e decisões relevantes.
