# Revisão de design e código — Portal CPS

**Data:** 13/12/2026  
**Branch:** `feature/canva-fidelity-auth`  
**PR:** #23 — permanece draft e sem merge.

## Referências visuais
- `Alta fidelidade.pdf`: cinco telas desktop (1440 × 810).
- `Alta-fidelidade-mobile.pdf`: cinco telas mobile (600 × 750).
- Telas: Home, Conta, Acesso rápido, Catálogo de cursos e Próximos eventos.
- Identidade: vermelho CPS `#8B1C25`, vermelho de Acesso rápido `#A22E2F`, azul `#132F5B`, amarelo `#F4B12B`, fundo mobile `#F5F2EF`.
- Tipografia identificada: Open Sans Bold na Home desktop; Rubik/Baloo nas páginas desktop; Arimo no mobile.

## Defeitos corrigidos nesta revisão

### Design e layout
- Removido o segundo sistema de estilos legado que redefinia a raiz visual com Manrope, cores e componentes de outro projeto. Foram removidos cerca de 13,3 KB de CSS conflitante.
- Mantido um único conjunto de tokens e regras globais CPS.
- Acesso rápido: largura da barra lateral corrigida de 100 px para 240 px; cabeçalho desktop ajustado para 118 px; cartões ajustados para 184 px. A versão mobile mantém cabeçalho compacto.
- Catálogo: fundo vermelho voltou a ocupar toda a largura; conteúdo centralizado em largura compatível com a prancha; cartões aumentados e hierarquia do destaque corrigida.
- Catálogo: título, placeholder e rótulo do botão alinhados ao protótipo.
- Conta: cabeçalho, navegação inferior e rodapé globais removidos dessa tela, que passa a ocupar a viewport inteira como na referência.
- Logo oficial CPS voltou a aparecer no cabeçalho mobile.
- Tipografia Open Sans aplicada ao título da Home desktop e Arimo ao conjunto mobile.
- Cores e estilos de página não são mais sobrescritos por regras do tema antigo.

### Navegação e comportamento
- Menu hamburger mobile mantém abertura e fechamento reais.
- Eventos mobile: botão “Ver todos os eventos” expande/recolhe a lista; “Saiba mais” abre uma página de detalhe do evento, sem link circular.
- Links de Acesso rápido que antes recarregavam a própria tela agora abrem uma página de destino explícita, informando quando o endereço oficial ainda não foi integrado. Os links para Cursos e Eventos continuam levando às respectivas páginas.
- Rótulos “Saiba mais” dos eventos deixaram de ser links falsos para a própria página.
- Catálogo: filtros incluem todas as áreas existentes; busca considera nome, descrição e área; botão “Todos os cursos” limpa a busca e os filtros; estado vazio foi adicionado.
- Cursos e descrições reordenados conforme a prancha desktop do protótipo.
- Home: removido array não utilizado; setas passaram a controlar um carrossel real de cursos (mantendo os três primeiros cartões do protótipo no estado inicial); corrigida a associação de imagem mobile e adicionada semântica acessível.
- Conta: o campo está identificado corretamente como “E-mail” e “Digite seu e-mail”, coerente com o contrato atual da API.

### Backend e autenticação
- Modelo de usuário: default booleano passou a usar `true()`, compatível com PostgreSQL e SQLite e alinhado à migração Alembic.
- Autenticação: OpenAPI passou a declarar HTTP Bearer, coerente com o endpoint de login JSON (em vez de anunciar OAuth2 password form).
- Token ausente agora responde 401 com `WWW-Authenticate: Bearer`.
- Tempo de vida JWT rejeita valores zero ou negativos.
- Adicionado teste para ausência de credenciais Bearer.
- Removidos dados/componentes frontend não utilizados que mantinham conteúdo demonstrativo legado; documentação de módulos backend atualizada para refletir o código real.

## Pendências reais — não declarar alta fidelidade concluída
- O repositório ainda não contém arquivos de imagem (PNG/JPG/SVG/WebP). As fotografias e artes originais dos PDFs não foram integradas como assets permanentes.
- Por isso, cards da Home, banner INOVA ETEC, foto do auditório da Conta e miniaturas dos Eventos continuam usando fundos temporários em CSS. São gaps visuais relevantes.
- O logo CPS ainda é carregado de uma URL externa, não de um asset versionado localmente.
- A página de Conta usa e-mail como identificador na API, enquanto a prancha chama o campo de “Usuário”; o rótulo foi preservado por fidelidade, mas a semântica é e-mail.
- Os destinos oficiais de inscrição, manual, provas, boleto, FAQ, sobre e contato ainda precisam ser fornecidos/validados. A interface agora informa isso em vez de simular uma integração.
- Catálogo e eventos do frontend continuam com dados demonstrativos locais; não estão conectados aos endpoints públicos da API.
- A recuperação de senha por e-mail, sessão via cookie HttpOnly, limitação de tentativas e configuração de API de produção continuam fora do MVP atual.
- Ainda falta validar visualmente o site publicado com capturas reais em desktop e mobile, lado a lado com os PDFs.

## Verificações
- A CI já concluiu com sucesso para o commit `552224bf6c8ae92d2d7c2d0392d77b2d1d4aada8`: build do frontend, testes backend e migrações.
- No commit `1d17bb5ce353f587db140f9aeba5dd43533f4510`, a CI concluiu com sucesso: build do frontend e testes backend. A revisão seguinte adicionou busca de cursos sem distinção de acentos e aguarda CI própria.
- O preview do GitHub Pages foi publicado com sucesso para o commit `552224bf6c8ae92d2d7c2d0392d77b2d1d4aada8`. A ferramenta de navegação não conseguiu abrir a URL, portanto a renderização visual no browser ainda precisa de confirmação humana.

## Correções complementares após a revisão inicial
- A busca do catálogo agora normaliza acentos e caixa, então “eletrotecnica” encontra “Eletrotécnica”; o rótulo acessível do campo foi corrigido para “Buscar curso”.
- O slug dos cursos usa normalização Unicode, evitando divergências em nomes acentuados.
- O logotipo CPS tem regra explícita de exibição no cabeçalho mobile.
- A Conta identifica o campo como e-mail, alinhando interface e payload da API.

## Critério de aceite
A PR só deve sair de draft depois que: (1) assets originais forem integrados; (2) os destinos externos forem validados; (3) o preview for inspecionado em desktop e mobile; (4) a CI passar no HEAD final; e (5) as diferenças restantes forem aprovadas. Não fazer merge em `main` sem autorização explícita.


## Integração de leitura com a API — implementação em andamento
- Criado `frontend/src/services/api.js` como cliente HTTP comum, com cancelamento de requisições e mensagens de erro.
- Catálogo agora consulta `GET /api/v1/courses?page=1&pageSize=100`; filtros e pesquisa operam sobre os cursos retornados pela API.
- Detalhe de curso consulta `GET /api/v1/courses/{slug}`.
- Eventos consultam `GET /api/v1/events?page=1&pageSize=100`; detalhe consulta `GET /api/v1/events/{slug}`.
- Os dados locais demonstrativos foram retirados dessas quatro telas. Sem API configurada, o portal informa o erro em vez de apresentar eventos/cursos fictícios como oficiais.
- Configuração: `VITE_API_BASE_URL`; exemplo disponível em `frontend/.env.example`.
- Limitação de ambiente: GitHub Pages hospeda apenas o frontend estático. A URL HTTPS de uma API publicada, com CORS configurado para o domínio do portal, ainda precisa ser fornecida/configurada. A API atual também depende de registros publicados no banco para que o catálogo e a agenda exibam conteúdo.

## Bloqueios externos para conclusão integral
- O pacote de referências de alta fidelidade (PDF/ZIP) não está disponível no ambiente de trabalho desta execução; sem os arquivos de imagem originais não é possível integrar as fotografias exatas do protótipo nem fazer comparação pixel a pixel.
- O endereço oficial de produção da API e os destinos externos oficiais de vestibulinho/serviços não estão definidos nos arquivos acessíveis.
- A migração segura para cookie HttpOnly + CSRF e limitação de tentativas requer decisão de domínio/origem HTTPS de produção e configuração de deployment; não foi simulada com armazenamento inseguro ou rate limiter em memória.
- A inspeção visual de navegador desktop/mobile ainda não foi executada nesta sessão; CI de build não equivale a inspeção visual.

## Validação da integração de leitura — 13/12/2026
- O contrato foi conferido em `backend/app/schemas/content.py`: `CourseRead` e `EventRead` usam alias camelCase; os campos consumidos pelas telas correspondem ao schema (`startsAt`, `venueName`, `onlineUrl`, `enrollmentUrl`, `duration`, `modality`, `area`, `summary`).
- Os routers confirmam `GET /courses`, `GET /courses/{slug}`, `GET /events` e `GET /events/{slug}`. As listas aceitam `pageSize` até 100 e retornam envelope paginado com `items`.
- Corrigida a expressão regular de remoção da barra final em `frontend/src/services/api.js`, que impedia a compilação do frontend.
- CI #435 para o commit `dd1de84d5263debb94278aebe9289af74865535c`: Backend tests + migrações **success**; Frontend build **success**.
- `frontend/.env.example` está presente e documenta `VITE_API_BASE_URL` para desenvolvimento local. O valor de produção ainda depende da URL HTTPS real da API.

## Cliente HTTP compartilhado e autenticação — 13/12/2026
- O cliente `frontend/src/services/api.js` agora centraliza URL base, cabeçalhos JSON, leitura de respostas e mensagens de erro da API; erros carregam o status HTTP para tratamento de sessão expirada.
- A tela de Conta usa o mesmo cliente para login, cadastro e validação de `/auth/me`, evitando uma segunda implementação de URL e parsing de respostas.
- Sessões com HTTP 401 são invalidadas no navegador e o usuário retorna ao formulário de acesso. Erros de conexão permanecem visíveis sem apagar automaticamente o token, evitando desconectar durante uma indisponibilidade temporária.
- A autenticação continua usando JWT em `localStorage`; isso é apenas a implementação atual do protótipo, não um padrão adequado para disponibilizar contas reais em produção. Cookie HttpOnly/Secure/SameSite, CSRF, rate limiting persistente, recuperação de senha e revisão de domínio/origem ainda são requisitos antes de habilitar contas reais.
- A validação da CI para o commit `027a8f7c8894978e62a239e4162ea16050dee2e4` está em andamento no momento desta atualização; não declarar aprovação até o resultado final.
