# Política de Segurança

## Escopo

Esta política cobre o Portal CPS Web, incluindo conteúdo público, contas editoriais, submissões, moderação, integrações e dados tratados pela aplicação.

## Como reportar uma vulnerabilidade

Não publique detalhes exploráveis em Issues, Discussions, Pull Requests ou commits públicos.

Se **Private vulnerability reporting** estiver habilitado, utilize a opção de reporte privado na aba **Security** deste repositório. Caso contrário, procure os mantenedores por um canal privado institucional ou do GitHub que tenha sido previamente confirmado. Não presuma que uma Issue pública seja privada.

Ao relatar, inclua, quando possível:
- componente, versão ou commit afetado;
- impacto e condições necessárias;
- passos mínimos de reprodução com contas e conteúdo fictícios;
- sugestão de mitigação, se conhecida.

Não envie nomes, matrículas, contatos, credenciais, documentos, imagens identificáveis, dados de alunos ou professores, nem qualquer informação pessoal real. Use exclusivamente dados sintéticos para reproduções.

## Princípios de segurança

- Não publique credenciais, tokens, chaves privadas ou arquivos `.env` reais.
- Aplique autenticação e autorização no servidor, com privilégio mínimo.
- Valide e sanitize entradas e arquivos enviados.
- Proteja submissões, moderação e operações editoriais contra abuso.
- Colete e retenha apenas os dados estritamente necessários, com finalidade e consentimento adequados.
- Não integre sistemas institucionais nem utilize dados reais sem autorização formal e validação dos responsáveis.
- Ao expor um segredo, revogue ou rotacione a credencial imediatamente; apagar o arquivo em outro commit não elimina o risco.

## Resposta e divulgação

Não há prazo de resposta ou SLA de correção garantido. Mantenha o relato privado enquanto os mantenedores avaliam o problema e definem uma correção ou mitigação.
