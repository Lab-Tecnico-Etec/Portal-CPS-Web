# Segurança e privacidade

**Estado:** requisitos de projeto; revisão jurídica e institucional pendente.

## Princípios
Privacidade por padrão, coleta mínima, acesso mínimo necessário, autorização no backend, separação de dados públicos e restritos, retenção documentada e segurança desde a modelagem.

## Autenticação e sessão
- Hash de senhas com algoritmo apropriado (avaliar Argon2id).
- Sessões seguras, expiradas e revogáveis.
- Cookies HttpOnly, Secure e SameSite conforme arquitetura.
- Proteção CSRF quando aplicável.
- Recuperação de conta com tokens temporários.
- Rate limiting.
- MFA para perfis administrativos conforme viabilidade.

## API
Validar entrada no servidor, verificar permissão e escopo, limitar tamanho e frequência, não expor stack traces ou segredos, configurar CORS restritivo e gerenciar segredos fora do repositório.

## Uploads
Verificar tamanho, extensão, MIME e assinatura. Não confiar no nome fornecido. Armazenar fora do webroot e do banco. Não executar arquivos enviados. Aplicar quarentena e varredura quando possível. Usar URLs temporárias para conteúdo privado. Registrar direitos de uso e autorização.

## LGPD e conteúdo pessoal
Definir finalidade e base legal para cada tratamento. Coletar somente o necessário. Definir canal de acesso, correção e exclusão. Estabelecer retenção e descarte. Proteger dados de menores. Obter autorizações adequadas para fotos, depoimentos e Memorial. Não reutilizar dados externos sem autorização e base legal.

## Backups e incidentes
Backups automatizados e protegidos, testes periódicos de restauração, separação de produção e cópias, plano de resposta a incidentes e definição realista de RPO/RTO.

## Pendências
- [ ] Avaliação de impacto e riscos de privacidade.
- [ ] Política de privacidade e retenção.
- [ ] Procedimento de direitos dos titulares.
- [ ] Política de upload.
- [ ] Plano de resposta a incidentes.
- [ ] Revisão jurídica/institucional.
