# Brief inicial de design — Portal CPS

> Projeto acadêmico independente. Este repositório não representa produto oficial, parceria, aprovação ou integração autorizada pelo Centro Paula Souza ou por qualquer Etec/Fatec.

## 1. Objetivo do Portal

Criar uma plataforma web de apresentação e descoberta de projetos, portfólios e iniciativas de inovação do ecossistema de educação técnica e tecnológica.

O Portal CPS deve valorizar a produção, a experimentação, a colaboração e a evolução dos projetos. A referência conceitual é a cultura de experimentação interdisciplinar associada à Bauhaus, sem reproduzir sua identidade visual.

## 2. Escopo visual do MVP

Projetar primeiro uma experiência responsiva para:

- **Home:** explicar a proposta e conduzir à descoberta.
- **Vitrine de projetos:** apresentar projetos demonstrativos em cards e permitir explorar detalhes.
- **Detalhe do projeto:** mostrar objetivo, contexto, processo, tecnologias, resultados e créditos.
- **Identidade visual:** definir linguagem visual, tipografia, cores, espaçamento, componentes e princípios de uso.

Rotas previstas inicialmente: `/`, `/showcase` e `/showcase/[slug]`.

## 3. Direção de design

Buscar uma identidade:

- contemporânea, autoral e ligada à cultura de criação;
- técnica sem parecer fria ou excessivamente corporativa;
- editorial, com destaque para imagens, protótipos e narrativas de processo;
- acessível, legível e consistente;
- funcional em dispositivos móveis e desktops.

Evitar: estética genérica de dashboard, excesso de efeitos, animações que atrapalhem a leitura e aparência de portal institucional oficial.

## 4. Entregáveis esperados de UI/UX

1. Pesquisa visual e referências com justificativa.
2. Moodboard e proposta de direção visual.
3. Arquitetura de informação e fluxo principal.
4. Wireframes de Home, Vitrine e Detalhe.
5. Layouts de alta fidelidade desktop e mobile.
6. Estados essenciais: carregamento, vazio, erro e foco/teclado.
7. Mini design system: cores, tipografia, espaçamento, grid, botões, cards e navegação.
8. Especificações para implementação (medidas, comportamento responsivo e exportação de assets).

## 5. Critérios de avaliação

- Clareza da proposta e facilidade de navegação.
- Hierarquia visual e legibilidade.
- Consistência entre páginas e componentes.
- Responsividade real, não apenas redução de escala.
- Acessibilidade: contraste, foco visível, navegação por teclado e textos alternativos.
- Viabilidade técnica para implementação em Next.js, JavaScript e CSS.
- Capacidade de destacar o conteúdo dos projetos sem transformar pessoas em uma competição.

## 6. Princípios de conteúdo e responsabilidade

- Usar conteúdo e imagens fictícios ou autorizados durante o protótipo.
- Não inserir dados pessoais reais de estudantes ou professores sem autorização apropriada.
- Não usar logotipos, brasões ou identidade institucional como se houvesse aprovação oficial.
- Rankings, caso sejam considerados futuramente, devem avaliar projetos por critérios transparentes, nunca o valor das pessoas.
- Um memorial de contribuições deve ser tratado separadamente de rankings, com curadoria, consentimento e possibilidade de correção.

## 7. Fluxo de colaboração

- Arthur coordena a direção de UI/UX e apresenta propostas para discussão.
- Luca coordena escopo, prioridades e integração geral do produto.
- Decisões que afetem arquitetura, escopo ou outras áreas são discutidas antes da implementação.
- Registrar decisões relevantes em Issues ou documentos do repositório.
- Trabalhos de design devem ser entregues em Figma ou ferramenta equivalente, com link e especificações anexados à Issue.
- Mudanças no código devem ocorrer em branches próprias e entrar por Pull Request; não trabalhar diretamente em `main`.

## 8. Primeira tarefa sugerida

**Tarefa:** propor a direção visual inicial do Portal CPS.

**Saída mínima:** referências justificadas, moodboard, paleta preliminar, tipografia, grid e um primeiro wireframe da Home em desktop e mobile.

**Não começar ainda:** desenvolvimento de todas as páginas, backend, autenticação, banco de dados ou funcionalidades fora do MVP.
