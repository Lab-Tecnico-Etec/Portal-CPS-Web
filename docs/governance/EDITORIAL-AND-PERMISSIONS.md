# Governança editorial e permissões — Portal CPS

**Estado:** diretriz para fases que tenham conteúdo dinâmico, contas ou painel administrativo. Não implica que essas funções façam parte do MVP atual.

## 1. Princípios

- Menor privilégio.
- Permissão verificada no servidor.
- Escopo explícito.
- Separação entre criação, revisão e publicação quando necessário.
- Histórico de alterações.
- Fonte e data de atualização visíveis.
- Privacidade por padrão.
- Nenhum vínculo institucional ou autorização presumidos.

## 2. Perfis candidatos

| Perfil | Responsabilidade | Escopo possível |
|---|---|---|
| Administrador de rede | Configurações e gestão global | Rede autorizada |
| Administrador regional | Coordenação de conteúdo | Regiões atribuídas |
| Administrador de unidade | Conteúdo da unidade | Unidade atribuída |
| Editor | Criar e atualizar conteúdo | Escopo concedido |
| Revisor | Revisar e recomendar aprovação | Escopo concedido |
| Moderador | Analisar projetos e mídia | Escopo concedido |
| Colaborador | Submeter informações e materiais | Próprio conteúdo |
| Visitante | Consultar conteúdo público | Público |

Uma pessoa pode acumular funções, mas o escopo continua limitado. Administrador de uma unidade não recebe automaticamente acesso a outra.

## 3. Verificação de autorização

Para cada operação protegida, validar:
1. identidade autenticada;
2. permissão exigida;
3. escopo do recurso;
4. estado atual do conteúdo;
5. regras específicas da operação.

Não confiar em identificadores de unidade enviados pelo frontend. A autorização deve consultar a relação de acesso no backend.

## 4. Fluxo editorial proposto

Produção → Revisão → Aprovação → Agendamento → Publicação → Histórico.

Estados:
- `draft`: em elaboração;
- `pending_review`: aguardando revisão;
- `approved`: aprovado;
- `scheduled`: publicação programada;
- `published`: público;
- `rejected`: rejeitado com justificativa;
- `archived`: retirado do fluxo público, preservado conforme política.

Regras:
- Rejeição deve incluir justificativa.
- Alteração relevante após aprovação pode exigir nova revisão.
- Publicação agendada pode ser cancelada por perfil autorizado.
- Arquivar não significa apagar o histórico.
- Conteúdo institucional oficial deve ter origem verificável.
- Conteúdo de comunidade deve ser identificado como tal.

## 5. Painel administrativo futuro

Módulos candidatos:
- dashboard;
- notícias e páginas;
- eventos;
- cursos/unidades;
- Showcase e moderação;
- Conecta;
- Memorial;
- usuários e permissões;
- agendamentos;
- auditoria;
- configurações.

O painel usa API autorizada. Não deve editar arquivos do repositório nem acessar diretamente o banco a partir do navegador.

## 6. Auditoria

Registrar, quando aplicável:
- ator;
- ação;
- recurso;
- escopo;
- timestamp;
- resultado;
- request ID;
- justificativa para operações críticas.

Não registrar senhas, tokens, segredos ou conteúdo pessoal desnecessário. Definir política de retenção e acesso aos logs.

## 7. Origem e direitos de conteúdo

Para conteúdo publicado, manter:
- tipo de origem (equipe do portal, unidade, fonte oficial, parceiro autorizado, comunidade);
- fonte e data de verificação;
- autor/responsável editorial;
- créditos;
- licença ou autorização;
- status de revisão.

Fotos, depoimentos, projetos e histórias pessoais precisam de autorização adequada. Atenção especial a estudantes menores de idade.

## 8. Matriz de aprovação — preencher

| Tipo de conteúdo | Quem cria | Quem revisa | Quem publica |
|---|---|---|---|
| Notícia do portal | [definir] | [definir] | [definir] |
| Evento de unidade | [definir] | [definir] | [definir] |
| Projeto Showcase | [definir] | [definir] | [definir] |
| Memorial | [definir] | [definir] | [definir] |
| Parceria/oportunidade | [definir] | [definir] | [definir] |

## 9. Pendências

- Definir papéis realmente necessários.
- Definir se haverá contas no MVP.
- Definir responsáveis editoriais.
- Definir política de moderação.
- Definir política de consentimento e direitos de imagem.
- Definir retenção e descarte.
- Revisar LGPD e exigências institucionais antes da operação.
