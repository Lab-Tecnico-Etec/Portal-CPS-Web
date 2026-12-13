# Escopo de entrega — Portal CPS V1.0.0

**Status:** definição de escopo para orientar a primeira versão utilizável.  
**Projeto:** independente e acadêmico; não representa produto oficial ou integração autorizada do Centro Paula Souza.

## 1. Objetivo da V1.0.0

Entregar um portal web responsivo, navegável e confiável que apresente cursos, unidades, eventos, notícias e serviços com informação rastreável, preservando integralmente a identidade visual definida nos protótipos Canva e sem depender de alterações de frontend para atualizações editoriais.

V1.0.0 não significa que todos os conceitos estratégicos estejam implementados. Significa que o núcleo de descoberta e informação está funcional, validado e pronto para receber conteúdo revisado.

## 2. Escopo obrigatório

### Experiência e interface
- Home desktop e mobile fiel aos protótipos.
- Navegação específica para desktop e mobile conforme os protótipos, sem uniformização arbitrária.
- Cursos: busca, filtros e detalhe.
- Unidades: busca, filtros e detalhe com localização e canais confirmados.
- Eventos: listagem, filtros, detalhe, estados adiado/cancelado/concluído e validade.
- Notícias: listagem, categorias e leitura completa com autoria, data e fonte.
- Serviços: catálogo por público e encaminhamentos reais.
- Conta/Login: tela visual conforme Canva; autenticação só entra no escopo quando serviço e regras forem definidos.
- Estados de carregamento, vazio, erro e sucesso aplicáveis.
- Acessibilidade por teclado, semântica, foco visível e movimento reduzido.
- Rodapé, privacidade, termos, créditos e identificação transparente do projeto independente.

### Plataforma técnica
- Frontend React/Vite em JavaScript.
- Backend FastAPI com API versionada.
- Persistência PostgreSQL com migrações.
- Contratos e validação dos recursos do núcleo.
- Gestão de conteúdo autenticada e controle de permissões antes de permitir publicação.
- Atualizações de conteúdo independentes do deploy do frontend.
- Logs, health checks, monitoramento mínimo, backups e procedimento de restauração.
- CI com build e testes obrigatórios em pull requests.
- Deploy reproduzível e rollback documentado.

### Conteúdo e governança
- Conteúdo real somente com fonte e responsável editorial.
- Dados ilustrativos identificados e removidos/substituídos antes da publicação.
- Links de inscrição, serviços e áreas do candidato apontando somente para destinos oficiais verificados e autorizados.
- Política de correção, expiração e arquivamento.
- Direitos e consentimento para mídias, nomes e projetos.

## 3. Fora do escopo da V1.0.0

A menos que haja decisão explícita posterior:
- Autenticação de estudantes/professores e perfis pessoais avançados.
- Integração com sistemas internos do CPS/NSA ou bases institucionais privadas.
- Matrícula, inscrição, pagamento ou transações operadas pelo próprio Portal.
- Chat, rede social, comentários públicos e mensagens privadas.
- Marketplace completo de oportunidades e parcerias.
- Submissão pública automatizada de projetos.
- Memorial completo e Destaques da Rede com curadoria em escala.
- Aplicativo nativo.
- Analytics comportamental invasivo.

Esses conceitos podem ser preparados na arquitetura e evoluir em versões posteriores, mas não devem atrasar o núcleo funcional.

## 4. Marcos de entrega

### M0 — Base validada
- [x] Estrutura React/Vite e FastAPI existente na PR.
- [x] Documentação de fidelidade visual e inventário de experiência.
- [x] Modelo editorial e contrato de API documentados.
- [x] CI executando build do frontend e testes do backend.
- [x] Build do frontend, 11 testes backend e migração Alembic em SQLite aprovados na execução GitHub Actions #214 (commit `941b60e1274c512ce121c7b595e6b18ee4691e17`).
- [x] Modelos SQLAlchemy iniciais para Cursos, Unidades e Eventos e relações entre unidades e ofertas.
- [x] Endpoints públicos paginados de leitura e detalhe por slug para Cursos, Unidades e Eventos, com filtros e ocultação de conteúdo não publicado.
- [x] Testes para detalhes públicos e resposta 404 para conteúdo em rascunho.
- [ ] Capturas da implementação comparadas com o Canva.
- [ ] Configurar integração GitHub no Vercel para habilitar preview isolado da branch; tentativa automatizada bloqueada porque a integração GitHub ainda não está instalada na equipe Vercel.
- [ ] Aprovação visual de Design.
- [ ] Decisão editorial sobre Portal da rede versus foco Etec Itaquera.

### M1 — Núcleo visual
- [ ] Home e navegação desktop/mobile fiéis ao Canva.
- [ ] Conta/Login visual fiel, sem autenticação fictícia.
- [ ] Acesso rápido e destinos reais validados.
- [ ] Responsividade e acessibilidade validadas.

### M2 — Núcleo informativo
- [ ] Cursos e Unidades completos.
- [ ] Eventos e Notícias completos.
- [ ] Serviços, Sobre e Contato.
- [ ] API, persistência e conteúdo editorial integrados.

### M3 — Operação segura
- [ ] Painel editorial com permissões.
- [ ] Logs, backups, restauração e rollback.
- [ ] Segurança e privacidade revisadas.
- [ ] Testes automatizados e validação manual.
- [ ] Deploy e documentação operacional.

### M4 — Publicação V1.0.0
- [ ] Conteúdo revisado e autorizado.
- [ ] Testes de aceite desktop/mobile concluídos.
- [ ] Critérios de acessibilidade atendidos.
- [ ] CI verde no commit de release.
- [ ] Versão, notas de release e procedimento de suporte publicados.

## 5. Bloqueios que exigem decisão humana

1. **Posicionamento editorial:** os protótipos destacam Etec Itaquera, enquanto a visão do portal pretende representar a rede CPS. A implementação não deve apagar nem generalizar os textos do Canva sem decisão da liderança.
2. **Destinos institucionais:** URLs e ações de Vestibulinho, inscrições, Área do Candidato, boleto e manuais precisam de validação e autorização.
3. **Identidade visual:** só as artes Canva e identidade CPS são fonte de verdade; não inventar paleta, fonte, logo, imagens ou layout para preencher lacunas.
4. **Conteúdo real:** cursos, eventos, contatos e dados de unidades precisam de fonte, revisão e autorização de publicação.

## 6. Definição de pronto

V1.0.0 só pode ser declarada quando:
- todas as páginas obrigatórias estiverem implementadas e navegáveis;
- o conteúdo for real/autorizado ou claramente identificado como demonstrativo em ambiente de demonstração;
- não houver links quebrados nem ações simuladas como se fossem reais;
- build, testes, acessibilidade, responsividade e revisão visual estiverem aprovados;
- API e persistência tiverem tratamento de falhas e recuperação operacional;
- deploy e rollback estiverem documentados e testados;
- a liderança de produto/design aprovar o resultado.

## 7. Regra de gestão

Não declarar o projeto concluído por quantidade de arquivos, rotas ou commits. A conclusão depende dos critérios de aceite observáveis acima. Manter as entregas em PRs revisáveis e não integrar diretamente em `main` sem autorização.
