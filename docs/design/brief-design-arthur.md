# Brief de Design — Portal CPS Web

**Responsável pela frente:** Arthur (Chefe de Design)  
**Coordenação geral:** Luca  
**Estado:** checklist complementar de execução; o brief conceitual principal está em [docs/design/brief-inicial.md na branch design/brief-inicial](https://github.com/Lab-Tecnico-Etec/Portal-CPS-Web/blob/design/brief-inicial/docs/design/brief-inicial.md) e é acompanhado pela [Issue #1](https://github.com/Lab-Tecnico-Etec/Portal-CPS-Web/issues/1) e pelo [PR #2](https://github.com/Lab-Tecnico-Etec/Portal-CPS-Web/pull/2). Não é uma identidade institucional oficial.

## 1. Objetivo do trabalho

Definir a experiência visual e a arquitetura de informação do MVP do Portal CPS Web. A proposta deve comunicar inovação, autoria, colaboração e descoberta, sem sugerir que o protótipo é um serviço oficial do Centro Paula Souza.

## 2. Público e tarefas principais

Públicos de referência para o protótipo:
- Estudantes que desejam descobrir e apresentar projetos.
- Professores/orientadores que desejam conhecer trabalhos e iniciativas.
- Visitantes interessados em inovação e ensino técnico.

Tarefas prioritárias:
1. Entender rapidamente o que é o Portal CPS.
2. Encontrar projetos demonstrativos no Showcase.
3. Abrir um projeto e compreender objetivo, processo, autoria e créditos.
4. Navegar confortavelmente em celular e desktop.

## 3. Telas do MVP

- **Home:** proposta de valor, chamada para explorar e projetos em destaque.
- **Showcase:** listagem, busca/filtro simples apenas se couber no MVP.
- **Detalhe do projeto:** contexto, descrição, mídia, autoria e créditos.

Não desenhar como requisito do MVP: login institucional, dashboard administrativo, ranking, Memorial, oportunidades reais, diretório oficial ou integrações.

## 4. Entregáveis de Design

1. Referências visuais com justificativa e licenças verificadas.
2. Direção visual inicial: paleta, tipografia, grid, espaçamento, iconografia e linguagem de imagem.
3. Wireframes de Home, Showcase e detalhe.
4. Protótipo navegável ou especificação visual revisável.
5. Componentes-base e estados: padrão, hover, foco, vazio, carregamento e erro.
6. Variações mobile e desktop.
7. Notas de acessibilidade: contraste, hierarquia, foco, teclado, textos alternativos e movimento reduzido.

## 5. Princípios

- A experiência deve parecer uma plataforma de projetos e descoberta, não um portal burocrático.
- Valorizar processo, criatividade, autoria e colaboração.
- Usar uma identidade própria e provisória, sem reproduzir logotipos, brasões ou identidade visual oficial do CPS/ETEC.
- Não usar trabalhos, fotos ou nomes reais sem autorização.
- Não transformar ranking de pessoas em mecanismo central; qualquer avaliação futura deve ser transparente e focada em projetos.
- Preferir componentes reutilizáveis e padrões simples de implementar.

## 6. Fluxo de colaboração

1. Arthur apresenta referências e primeiras alternativas.
2. Fred pode apoiar com pesquisa, conteúdo e avaliação de usabilidade.
3. Luca revisa alinhamento com propósito, escopo e direção geral.
4. Higor avalia impactos técnicos quando a proposta exigir comportamento de backend/API.
5. Bianca participa da viabilidade e implementação frontend.
6. Registrar decisões e pendências em Issue/PR ou documentação versionada.

## 7. Critérios de aceite

- As três telas do MVP têm hierarquia e navegação coerentes.
- O protótipo cobre mobile e desktop.
- Contraste e legibilidade são verificáveis.
- Estados de foco e teclado estão especificados.
- Componentes e tokens estão documentados o suficiente para implementação.
- Não há uso não autorizado de marcas, conteúdo ou dados reais.
- A proposta pode ser implementada com Next.js, JavaScript e CSS sem dependências desnecessárias.

## 8. Próximo passo

Criar uma primeira proposta de direção visual e wireframes. Antes de avançar para telas de alta fidelidade, apresentar duas ou três referências com vantagens, riscos e justificativa da escolha.
