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
