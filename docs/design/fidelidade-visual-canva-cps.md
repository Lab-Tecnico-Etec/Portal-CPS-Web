# Direção visual — fidelidade ao protótipo CPS

## Regra principal

O Portal CPS deve preservar a identidade visual do CPS e reproduzir os protótipos de alta fidelidade aprovados no Canva. Esta etapa é de implementação fiel, não de redesign.

Nenhuma cor, fonte, logotipo, ícone, ilustração, textura, composição ou padrão visual novo deve ser inventado para substituir o que já existe nas referências.

## Referências obrigatórias

- Desktop: https://www.canva.com/design/DAHZa781oN8/8O-SVqMoKg6gBob0jqRctA/edit
- Mobile: https://www.canva.com/design/DAHalNHDn3o/rMQtfteKkXTgYFqnCMuCMA/edit

Consultar as páginas correspondentes nos dois protótipos antes de implementar cada tela. O desktop contém cinco páginas de referência em 1920 × 1080; o mobile contém cinco páginas em 800 × 1000. Essas dimensões são as dimensões dos arquivos de design, não uma exigência de tamanho físico do dispositivo.

## Elementos que devem ser preservados

- Paleta, tipografia, logotipo, ícones, imagens e elementos gráficos existentes no CPS e nos protótipos Canva.
- Hierarquia, proporções, alinhamentos, espaçamentos, bordas, fundos, cards, navegação e comportamento visual demonstrados.
- Conteúdo e nomenclatura apresentados nas telas, sem substituir textos por slogans criados pela implementação.
- Diferenças específicas entre desktop e mobile, incluindo a navegação mobile com Home, Cursos, Eventos e Conta.

## Telas cobertas pelas referências

1. Home.
2. Login / conta.
3. Acesso rápido.
4. Busca e catálogo de cursos.
5. Próximos eventos.

Os textos identificados nos protótipos incluem, entre outros, “Seu futuro técnico começa na Etec Itaquera”, “Cursos técnicos gratuitos para transformar seu caminho profissional”, “Inscrições abertas”, “Buscar cursos” e “Próximos eventos”. Usar a redação e a disposição efetivamente mostradas em cada tela.

## O que pode evoluir sem alterar a identidade

- HTML semântico, componentes React reutilizáveis e organização do CSS.
- Responsividade para larguras intermediárias, mantendo a composição de referência.
- Acessibilidade, navegação por teclado, contraste validado e suporte a `prefers-reduced-motion`.
- Desempenho, carregamento de imagens, divisão de código e estabilidade.
- Integração com API e dados reais autorizados, sem mudar a apresentação aprovada.

## O que não está autorizado como substituição visual

- Criar uma paleta alternativa ou aplicar cores escolhidas arbitrariamente.
- Trocar a tipografia por uma fonte escolhida apenas por preferência de implementação.
- Substituir o logotipo por letra, monograma ou desenho improvisado.
- Criar hero, formas geométricas, ilustrações ou cards que não estejam nas referências e tratá-los como design aprovado.
- Alterar textos, estrutura de navegação ou ordem de conteúdo por iniciativa técnica.
- Usar Bauhaus como identidade substituta. Bauhaus pode ser apenas referência conceitual complementar quando isso já estiver compatível com o protótipo, nunca uma justificativa para redesenhar a interface.

## Critérios de aceite visual

- Comparar cada tela implementada com a página equivalente do Canva em desktop e mobile.
- Conferir cores, fontes, logo, imagens, textos, alinhamento, dimensões relativas e espaçamentos.
- Conferir estados de navegação, botões, campos, filtros e adaptação responsiva.
- Anexar capturas da implementação e registrar diferenças ainda não resolvidas na PR.
- Não marcar a identidade visual como concluída enquanto houver elementos provisórios ou diferenças relevantes.

## Estado da implementação inicial

A primeira versão técnica da PR #20 contém escolhas visuais provisórias (incluindo paleta verde/laranja, fontes Manrope/DM Mono, marca textual e formas geométricas). Essas escolhas não constituem aprovação de identidade visual e devem ser substituídas pela reprodução fiel das referências antes da aprovação visual ou integração da interface.

A PR deve permanecer aberta e em revisão até que a comparação visual seja concluída.


## Referências complementares de interação (sem redesign)

As referências abaixo foram indicadas para elevar a qualidade de interação de componentes específicos. Elas não substituem os protótipos Canva nem autorizam alterar a identidade, as cores ou a composição do Portal CPS.

- Orbis (Code and Chill): https://codeandchill.store/components/orbis
- Login Page 9 / Monolith (Code & Craft): https://github.com/code-and-craft-dev/Login-Page-9

### Princípios que podem ser aproveitados

- Transições suaves e compreensíveis entre estados de login, cadastro e recuperação de acesso, quando esses fluxos forem implementados.
- Feedback de validação junto ao campo correspondente, com mensagens claras e sem depender apenas de cor ou animação.
- Alternância de visibilidade da senha e estados de foco/erro/sucesso bem comunicados.
- Estados de carregamento nos botões, evitando submissões repetidas e deixando claro que uma ação está em andamento.
- Labels que permaneçam legíveis durante preenchimento, autofill e navegação por teclado.
- Adaptação mobile que preserve a hierarquia e a estrutura estabelecidas no Canva.
- Animações discretas, funcionais e não obrigatórias, respeitando `prefers-reduced-motion`.

### Limites obrigatórios

- Não importar a paleta azul do Orbis, o painel escuro/obsidiana do Monolith, esferas, efeitos 3D, composição de três colunas ou qualquer outro elemento visual dessas referências como identidade do CPS.
- Não alterar cores, tipografia, logotipo, imagens, proporções, ordem de conteúdo, navegação ou layout dos protótipos Canva.
- Não transformar a tela de login do CPS em uma cópia dessas páginas. A estrutura visual deve continuar sendo a do protótipo Canva; as referências externas servem somente para estudar comportamento e acabamento dos controles.
- Não adicionar animações decorativas que prejudiquem desempenho, acessibilidade ou leitura.

### Aplicação prevista no Portal CPS

1. **Conta / login:** aprimorar feedback de campos, visibilidade de senha, validação, carregamento e transições apenas dentro da estrutura visual existente no Canva.
2. **Formulários futuros:** reutilizar o mesmo padrão de mensagens de validação, foco, sucesso e erro.
3. **Mobile:** preservar a composição mobile do Canva e adaptar apenas o comportamento dos controles, sem reorganizar a página por inspiração externa.

### Critérios de aceite

- A captura da tela antes/depois deve manter a mesma identidade e composição do Canva.
- A melhoria deve ser perceptível na usabilidade, acessibilidade ou clareza do estado, não em uma mudança de estilo.
- Campos devem funcionar com teclado e leitores de tela, apresentar mensagens associadas e não depender exclusivamente de movimento.
- Movimento reduzido deve ser respeitado.
- Nenhum fluxo de autenticação pode ser apresentado como real enquanto não houver backend de autenticação integrado; demonstrações devem ser identificadas como protótipo.

Estas referências complementam, mas não substituem, os critérios de aceite visual definidos neste documento.


## Leitura específica da tela Conta / Login (Canva, página 2)

A tela de conta deve seguir os elementos efetivamente presentes nos protótipos, sem importar a estrutura dos exemplos externos.

### Desktop
Textos/controles identificados: “Entre na sua conta”, “Digite seu usuário”, “Senha”, “Digite sua senha”, “Ainda não tem uma conta?”, “Cadastre-se”, “Informe seus dados para continuar.” e botão “LOGAR”.

### Mobile
Além da estrutura de acesso, a página apresenta navegação inferior Home, Cursos, Eventos e Conta; campos Usuário e Senha; ação “Mostrar”; “Esqueceu a senha?”; botão “LOGAR”; chamada “Ainda não tem uma conta? Cadastre-se”; identificação “Centro Paula Souza · Etec Itaquera”.

### Regras de comportamento a detalhar na implementação
- Campo Usuário: foco visível, indicação de obrigatório e mensagem contextual quando estiver vazio ou inválido.
- Campo Senha: manter o controle “Mostrar” no padrão visual do protótipo mobile; no desktop, só acrescentar controle equivalente se isso não deslocar nem alterar a composição aprovada e após validação de Design.
- “Esqueceu a senha?”: encaminhar para um fluxo de recuperação quando este existir; enquanto não houver serviço real, não simular envio de e-mail como se fosse funcional.
- “Cadastre-se”: abrir fluxo de cadastro apenas quando houver regra de elegibilidade e serviço definidos; caso contrário, apresentar informação honesta sobre disponibilidade.
- “LOGAR”: indicar carregamento, impedir duplo envio e exibir erro de autenticação sem apagar o que o usuário digitou indevidamente.
- Mensagens de erro e sucesso devem ser associadas aos campos/ações e acessíveis por teclado e leitor de tela.
- Não inserir passkey, “remember me”, login corporativo, OAuth, esferas animadas, painel de boas-vindas ou etapas que não existam no escopo aprovado do CPS.

O protótipo Canva continua sendo a referência para dimensões, posição, espaçamento, cores, tipografia, hierarquia e navegação. A melhoria externa se limita aos estados e à resposta dos controles.
