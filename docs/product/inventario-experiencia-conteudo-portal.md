# Inventário de experiência e conteúdo do Portal CPS

**Status:** diagnóstico de produto/site — não representa funcionalidades concluídas.  
**Branch de referência:** `feature/base-frontend-backend`  
**Objetivo:** orientar a evolução do portal pelo que o visitante vê, entende e consegue fazer, sem confundir acabamento visual com implementação técnica.

## 1. Princípios que não podem ser negociados

1. Preservar as cores, a tipografia, o logotipo, as imagens, a hierarquia, a navegação e a composição dos protótipos Canva desktop e mobile.
2. Orbis e Login Page 9 / Monolith são referências de comportamento e acabamento de controles; não são referências para redesenhar o CPS.
3. Não apresentar conteúdo fictício como informação institucional verdadeira.
4. Não sugerir vínculo, aprovação ou integração oficial com o Centro Paula Souza enquanto não houver autorização.
5. Cada página deve ter propósito, conteúdo útil, caminhos de navegação e estados vazios/indisponíveis compreensíveis.
6. A versão mobile deve preservar a experiência definida no protótipo mobile, sem simplesmente comprimir a versão desktop.

## 2. Diagnóstico do que existe no frontend da branch

| Área visível | Situação observada | Próximo trabalho de produto |
|---|---|---|
| Navegação global | Menu provisório com Início, Cursos, Unidades, Eventos, Notícias e Serviços | Confrontar rótulos, posição e comportamento com os protótipos Canva |
| Início | Hero e seções de proposta, destaques, showcase e acesso rápido | Substituir composição provisória pela tela Canva; validar textos, imagens, chamadas e ordem |
| Cursos | Catálogo com dados locais ilustrativos e busca/filtro | Definir catálogo confiável, detalhes de curso, modalidade, duração, requisitos, unidade e inscrição |
| Unidades | Rota leva a página placeholder | Criar descoberta por região/cidade, lista e página de detalhe com endereço, contatos e cursos |
| Eventos | Rota leva a página placeholder | Definir agenda, detalhe, data/local, público, inscrição e eventos encerrados |
| Notícias | Rota leva a página placeholder | Definir categorias, listagem, matéria completa, autoria, data e fonte |
| Serviços | Rota leva a página placeholder | Mapear serviços por público, instruções, requisitos, canais e encaminhamento |
| Conta/login | Presente no Canva, não identificada como página implementada na estrutura atual | Construir a tela fiel ao Canva e só habilitar fluxos reais quando autenticação estiver disponível |
| Sobre | Não há rota dedicada identificada | Apresentar o CPS e a rede de forma factual, com fontes e limites institucionais |
| Contato | Não há rota dedicada identificada | Oferecer canais corretos e informar claramente o responsável pelo portal independente |
| Showcase | Seção inicial com cartões explicitamente demonstrativos | Definir submissão, curadoria, autorização de publicação e páginas de projetos |
| Conecta CPS | Conceito estratégico, não identificado como experiência implementada | Definir oportunidades, parceiros, critérios de publicação e contato |
| Memorial | Conceito estratégico, não identificado como experiência implementada | Definir critérios de homenagem, consentimento, fontes e curadoria histórica |
| Destaques da Rede | Conceito estratégico, ainda sem experiência própria | Definir critérios transparentes e representação equilibrada das unidades |
| Rodapé | Texto institucional provisório | Incluir navegação auxiliar, contato, privacidade, termos, créditos e aviso de independência |

## 3. Inventário por página — experiência esperada

### Início
- Apresentar com clareza o propósito do Portal CPS.
- Manter a hierarquia e a composição do Canva.
- Priorizar caminhos para cursos, unidades, eventos e serviços.
- Exibir notícias, eventos e projetos somente quando houver conteúdo real, datado e com origem identificada.
- Incluir destaques de diferentes regiões, evitando concentração em poucas unidades.
- Ter estados de conteúdo indisponível sem deixar espaços quebrados.

### Cursos
- Busca por nome e área.
- Filtros definidos com base em dados disponíveis: eixo/área, modalidade, unidade e disponibilidade de oferta.
- Detalhe de curso com descrição, duração, modalidade, requisitos, unidade(s) ofertante(s), período/turno quando confirmado e link oficial de inscrição.
- Aviso de atualização e fonte.
- Diferenciar curso existente de oferta com inscrições abertas.

### Unidades
- Busca por nome, cidade e região.
- Filtros ETEC/FATEC e região.
- Página de detalhe com endereço, contatos, site oficial, cursos e informações de acesso.
- Mapa apenas quando houver dados de endereço verificados.
- Não inferir horários, telefone ou cursos ofertados.

### Eventos
- Agenda de próximos eventos e arquivo de eventos anteriores.
- Filtros por região, unidade, tema e formato.
- Detalhe com data, horário, local, público, acessibilidade, inscrição e organizador.
- Diferenciar evento confirmado de chamada provisória.

### Notícias
- Lista por categoria e período.
- Matéria com título, resumo, conteúdo, autoria/organização, data e fonte.
- Relacionar notícia a unidade, curso, projeto ou evento quando pertinente.
- Política de correção e atualização editorial.

### Serviços
- Organizar por público: candidato, estudante, professor, responsável, empresa e comunidade.
- Explicar o que o serviço oferece, quem pode usar, requisitos, etapas e canal responsável.
- Encaminhar para canais oficiais quando o serviço não for operado pelo portal.
- Não simular serviços transacionais ainda indisponíveis.

### Conta
- Reproduzir a tela Canva desktop/mobile.
- Campos e rótulos conforme protótipo: usuário e senha, ação LOGAR, cadastro e recuperação conforme a versão/tela aprovada.
- Mensagens contextuais, foco acessível, visibilidade de senha quando previsto, carregamento e erro.
- Não afirmar que login, cadastro ou recuperação funcionam até integrar e validar autenticação real.
- Não adicionar login social, passkeys ou novos painéis sem aprovação de produto/design.

### Showcase
- Listagem por área, tema, unidade e ano.
- Página de projeto com objetivo, problema, equipe, orientação, resultados, mídias, créditos e estado do projeto.
- Processo de envio e curadoria.
- Consentimento de imagem e autorização de publicação.
- Identificar claramente projetos demonstrativos enquanto não houver submissões verificadas.

### Conecta CPS
- Separar oportunidades, parcerias, desafios e chamadas.
- Exibir organização responsável, público, região, prazo e requisitos.
- Definir verificação, validade e remoção de oportunidades vencidas.
- Não publicar parceria como oficial sem confirmação/autorização.

### Memorial
- Organizar trajetórias por pessoa, unidade, período e contribuição.
- Definir critérios públicos de seleção e revisão.
- Exigir consentimento e validação de informações biográficas e imagens.
- Preservar contexto histórico e fontes; não transformar em ranking de popularidade.

### Destaques da Rede
- Valorizar alunos, professores, equipes e unidades.
- Critérios claros: inovação, impacto, pesquisa, inclusão, participação e evolução.
- Representação regional equilibrada e possibilidade de rotação dos destaques.
- Informar origem e período de cada reconhecimento.

### Sobre e Contato
- Explicar a proposta, escopo, responsáveis e situação independente do projeto.
- Separar informações oficiais do CPS de conteúdo editorial produzido pela equipe do portal.
- Informar canal de contato real, prazo esperado de resposta quando definido e forma de reportar erro.
- Disponibilizar privacidade, termos, créditos e acessibilidade.

## 4. Padrões transversais de experiência

- Navegação consistente, indicação da página atual e caminhos de retorno.
- Busca com estado vazio, carregamento, erro e resultados.
- Formulários com rótulos persistentes, instruções, validação junto ao campo e resumo de erros quando necessário.
- Feedback de sucesso/erro que não dependa somente de cor.
- Estados de carregamento que evitem duplo envio e não bloqueiem a navegação sem motivo.
- Conteúdo acessível por teclado, foco visível, contraste adequado e sem informação transmitida apenas por animação.
- Respeito a `prefers-reduced-motion`.
- Layout mobile próprio conforme protótipo, com alvos de toque confortáveis.
- Datas, fontes, autoria e última atualização em conteúdos editoriais.
- Estados vazios que expliquem por que não há conteúdo e o que o visitante pode fazer.

## 5. Ordem recomendada de conclusão do site

### P0 — identidade e navegação
- [ ] Validar Home desktop/mobile contra o Canva.
- [ ] Validar navegação global e rodapé contra o Canva e a arquitetura aprovada.
- [ ] Criar Conta/Login fiel ao Canva, sem autenticação fictícia.
- [ ] Substituir textos e imagens provisórios por conteúdo aprovado ou avisos demonstrativos explícitos.

### P1 — núcleo informativo
- [ ] Cursos: catálogo e detalhe.
- [ ] Unidades: descoberta e detalhe.
- [ ] Eventos: agenda e detalhe.
- [ ] Notícias: listagem e matéria.
- [ ] Serviços: catálogo por público e encaminhamentos.
- [ ] Sobre e Contato.

### P2 — diferenciais do portal
- [ ] Showcase com curadoria e submissão.
- [ ] Conecta CPS com oportunidades verificadas.
- [ ] Memorial com critérios e consentimento.
- [ ] Destaques da Rede com critérios e equilíbrio regional.

### P3 — refinamento da experiência
- [ ] Busca global e filtros coerentes.
- [ ] Estados vazios, erros, carregamento e sucesso em todas as áreas.
- [ ] Acessibilidade e navegação por teclado.
- [ ] Revisão de conteúdo, fontes, datas, créditos e políticas.
- [ ] Validação desktop/mobile com pessoas dos públicos previstos.

## 6. Critério de conclusão de uma página

Uma página não será considerada pronta apenas porque existe uma rota ou um layout. Ela deve:
1. corresponder à identidade visual aprovada;
2. cumprir o propósito do público-alvo;
3. apresentar conteúdo real ou demonstrativo claramente identificado;
4. oferecer navegação e ações que funcionem;
5. cobrir carregamento, vazio, erro e sucesso quando aplicável;
6. funcionar em desktop e mobile;
7. ser acessível por teclado e leitor de tela;
8. indicar fonte, autoria ou responsável quando houver informação institucional.

## 7. Fora do escopo desta auditoria

Este documento avalia experiência, conteúdo e estrutura visível do site. Não certifica implementação de backend, autenticação, banco de dados, integrações oficiais, segurança, disponibilidade ou deploy. Esses itens exigem verificações técnicas separadas.


## 8. Conferência direta dos protótipos Canva — conteúdo por tela

Os protótipos têm cinco telas cada. Esta conferência registra o conteúdo textual extraído em 12/12/2026; ela não substitui comparação visual por captura lado a lado.

### Desktop — protótipo “Alta fidelidade”
1. **Home:** navegação Home, Vestibulinho, Eventos, Serviços, Contato e Cursos; chamadas para inscrições abertas; calendário do Vestibulinho; manual do candidato; provas e gabaritos; perguntas frequentes; fale conosco; sobre a ETEC Itaquera; acesso rápido; unidades e cursos.
2. **Conta:** “Entre na sua conta”, “Digite seu usuário”, “Senha”, “Digite sua senha”, “Ainda não tem uma conta?”, “Cadastre-se”, “Informe seus dados para continuar.” e “LOGAR”.
3. **Cursos:** busca por nome/área, filtro “Todos os cursos”, cinco cursos/categorias demonstrados (Desenvolvimento de Sistemas, Administração, Eletrotécnica, Logística e Mecânica) e descrições de habilitações técnicas.
4. **Eventos:** próximos eventos, cartões com data, título, resumo e “Saiba mais”; exemplos textuais incluem Mostra de Robótica, Feira de Profissões, Palestra: Carreiras Tech, Workshop de Programação, Encontro com Egressos, Semana de Tecnologia, Sustentabilidade na Prática e Maratona de Inovação.
5. **Acesso rápido:** o texto extraído identifica calendário, Vestibulinho, inscrições abertas, manual do candidato, provas e gabaritos, perguntas frequentes, contato e unidades/cursos. Confirmar posição e ordem visual diretamente na arte.

### Mobile — protótipo “Alta-fidelidade-mobile”
1. **Home:** marca CPS; navegação inferior Home, Cursos, Eventos e Conta; chamada “Seu futuro técnico começa na Etec Itaquera”; cursos técnicos gratuitos; ações Inscrever-se e Ver cursos; cards de cursos e próximo evento.
2. **Conta:** navegação inferior; “Entre na sua conta”; usuário e senha; controle “Mostrar”; “Esqueceu a senha?”; “LOGAR”; cadastro; identificação “Centro Paula Souza · Etec Itaquera”.
3. **Acesso rápido:** inscrições abertas, “Garanta sua vaga”, iniciar inscrição, área do candidato, dúvidas frequentes, 2ª via do boleto, programação/calendário, provas e gabaritos, unidades/cursos e manual do candidato.
4. **Cursos:** busca por curso ou unidade, botão Buscar, filtro Todos/Administração/Eletrotécnica e lista numerada de cursos.
5. **Eventos:** próximos eventos, data, título, resumo, “Saiba mais” e “Ver todos os eventos”.

### Decisões e pendências de produto reveladas pela conferência

- Os protótipos desktop e mobile não apresentam a mesma arquitetura de navegação: desktop mostra Vestibulinho/Serviços/Contato, enquanto mobile mostra navegação inferior Home/Cursos/Eventos/Conta. Não uniformizar por conveniência técnica; reproduzir cada versão conforme o Canva e validar com Design.
- Há conteúdo explicitamente orientado à Etec Itaquera (“Seu futuro técnico começa na Etec Itaquera”, “Sobre a ETEC Itaquera” e “Centro Paula Souza · Etec Itaquera”), enquanto a proposta estratégica do Portal CPS pretende dar visibilidade à rede inteira. É necessário decidir editorialmente se a Home é uma vitrine da rede com destaque local para Itaquera, ou uma página institucional de uma unidade. Não apagar nem generalizar essas chamadas sem decisão da liderança.
- Cursos e eventos apresentados nos protótipos são exemplos de conteúdo e datas; validar vigência, disponibilidade, nomes oficiais e fontes antes de publicar.
- “Inscrições abertas”, “Inscrever-se”, “Área do Candidato”, “2ª Via do Boleto” e “Manual do Candidato” devem apontar para canais oficiais válidos quando autorizados. Não deixar links fictícios nem reproduzir ações como se fossem funcionais.
- A extração textual não revela com precisão cores, tipografia, margens, proporções de cards, imagens, ícones ou posicionamento. Esses atributos devem ser comparados visualmente com o Canva; não inferir valores a partir do texto.

## 9. Próxima sequência de execução baseada no Canva

1. Fechar com a liderança de produto/design a decisão de posicionamento “rede CPS” versus “ETEC Itaquera” na Home, preservando o conteúdo existente até a decisão.
2. Validar cada tela desktop/mobile por captura visual, começando pela Home e Conta.
3. Criar rotas/telas faltantes de acordo com os protótipos e a navegação própria de cada viewport.
4. Definir os destinos reais de Vestibulinho, Inscrever-se, Área do Candidato e demais atalhos antes de ativá-los.
5. Só então substituir CSS provisório e ajustar componentes, sem criar uma nova identidade visual.


## 10. Contrato editorial para a base de conteúdo

Foi criado `docs/architecture/modelo-de-conteudo-portal.md` para estabelecer os campos e regras comuns e os modelos específicos de Cursos, Unidades, Eventos, Notícias, Serviços, Showcase, Conecta CPS, Memorial e Destaques da Rede. O documento também define estados editoriais, revisão de fontes, validade de eventos/oportunidades, direitos de mídia e requisitos para atualização de conteúdo sem deploy do frontend.

Este contrato é uma especificação de produto/arquitetura, não uma implementação de banco, CMS ou API. A próxima implementação deve começar pelas entidades do núcleo informativo (Cursos, Unidades e Eventos), com dados demonstrativos identificados e sem publicação de informações institucionais não verificadas.
