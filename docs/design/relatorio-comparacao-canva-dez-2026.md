# Comparação visual — exportação Canva recebida

## Fontes
- `Alta fidelidade.pdf`: cinco páginas desktop, cada uma em 1440 × 810 px.
- `Alta-fidelidade-mobile.pdf`: cinco páginas mobile, cada uma em 600 × 750 px.
- Arquivos recebidos em `Alta fidelidade(1).zip` e extraídos para inspeção; o ZIP contém somente os dois PDFs.

## Mapeamento das telas
1. Desktop página 1 / mobile página 1: Home.
2. Desktop página 2 / mobile página 2: Login / conta.
3. Desktop página 3 / mobile página 3: Acesso rápido.
4. Desktop página 4 / mobile página 4: Busca e catálogo de cursos.
5. Desktop página 5 / mobile página 5: Próximos eventos.

## Elementos visuais observados
- Barra superior institucional vermelha, com logotipo CPS branco e navegação horizontal no desktop.
- No mobile, cabeçalho vermelho com CPS e menu, além da navegação inferior fixa Home, Cursos, Eventos e Conta.
- Vermelho dominante amostrado nas telas desktop: `#8B1C25`; a tela Acesso rápido usa vermelho mais claro próximo de `#A22E2F`.
- Azul-marinho da navegação lateral: `#132F5B`.
- Amarelo de destaque/CTA: aproximadamente `#F4B12B`.
- Fundo mobile: aproximadamente `#F5F2EF`; cartões brancos com bordas discretas.
- Fontes incorporadas identificadas nos PDFs: Open Sans Bold na Home desktop; Rubik e Baloo nas telas desktop de conta, acesso rápido, cursos e eventos; Arimo nas cinco telas mobile.
- A tela de conta desktop usa painel de formulário à esquerda e fotografia de auditório à direita; a versão mobile usa formulário branco sobre fundo claro.
- Acesso rápido desktop usa barra lateral azul e grade de oito cartões; mobile usa grade de duas colunas.
- Catálogo desktop usa fundo vermelho, título branco, busca branca e lista de cinco cursos; mobile usa fundo claro, filtros em chips e cartões de curso.
- Eventos desktop usa grade de quatro colunas; mobile apresenta quatro cartões em lista vertical.

## Conteúdo identificado
### Home
- “Seu futuro técnico começa na Etec Itaquera”
- “Cursos técnicos gratuitos para transformar seu caminho profissional.”
- CTAs “Inscrever-se” e “Ver cursos”.
- Cursos apresentados: Desenvolvimento de Sistemas, Administração, Eletrotécnica, Logística e Mecânica; a Home desktop também mostra Mecatrônica, Informática e Mecânica.
- Destaque do protótipo: “INOVA ETEC 2026”.

### Conta
- “Entre na sua conta”, “Informe seus dados para continuar.”, “Usuário”, “Digite seu usuário”, “Senha”, “Digite sua senha”, “LOGAR”, “Esqueceu a senha?” e “Cadastre-se”.

### Acesso rápido
- Inscrições abertas; Calendário do Vestibulinho; Manual do candidato; Provas e gabaritos; Perguntas frequentes; Fale Conosco; Sobre a Etec Itaquera; Unidades e Cursos.
- A versão mobile apresenta ainda Área do Candidato, 2ª Via do Boleto e Programação e Calendário.

### Eventos
- Mostra de Robótica; Feira de Profissões; Palestra: Carreiras Tech; Workshop de Programação; Sustentabilidade na Prática; Encontro com Egressos; Semana de Tecnologia; Maratona de Inovação.

## Implementação atual nesta branch
- Refeita a estrutura de navegação desktop/mobile e as cinco páginas para seguir a hierarquia e a composição dos PDFs.
- Reaplicados vermelho, azul-marinho, amarelo, fundo claro e as famílias tipográficas identificadas.
- Corrigido o rótulo de login para “Usuário”.
- Adicionada navegação inferior mobile.
- Mantida a distinção entre os oito serviços de Acesso rápido, o catálogo e os eventos.

## Pendências visuais que não devem ser mascaradas
- As fotografias e artes incorporadas nos PDFs (cards de cursos, banner de inovação, foto do auditório e miniaturas dos eventos) ainda precisam ser adicionadas como arquivos de imagem permanentes ao repositório. Os PDFs foram inspecionados e as imagens foram extraídas localmente, mas a integração binária ao repositório não foi concluída nesta etapa.
- A fotografia do lado direito da tela desktop de login está substituída temporariamente por fundo cromático; isso não atende à referência.
- O menu hamburger mobile ainda é somente visual e precisa abrir/fechar a navegação.
- A busca e os filtros do catálogo usam dados demonstrativos locais; ainda não estão integrados à oferta oficial da unidade.
- Os eventos exibidos são demonstrativos e não devem ser tratados como agenda atual confirmada.
- As imagens de cards ainda são fundos cromáticos temporários; não declarar fidelidade visual final.

## Regra de publicação
A fidelidade visual só pode ser aprovada depois que as imagens originais forem incorporadas, o menu mobile funcionar, e capturas reais das cinco telas em desktop e mobile forem comparadas lado a lado com os PDFs. A PR permanece em revisão; não mesclar na `main` antes da aprovação.
