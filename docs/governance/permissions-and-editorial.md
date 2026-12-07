# Permissões e governança editorial

## Modelo de autorização
Aplicar controle por função e escopo (RBAC + escopo de recurso). Toda operação protegida verifica identidade, permissão exigida, escopo permitido, relação do usuário com o recurso e estado editorial. Ocultar botões na interface não substitui autorização no backend.

## Perfis iniciais
| Perfil | Escopo |
|---|---|
| Administrador da rede | Gestão global autorizada |
| Administrador regional | Unidades da região atribuída |
| Administrador da unidade | Conteúdo da própria unidade |
| Editor | Criar e editar dentro do escopo |
| Revisor | Revisar e recomendar aprovação |
| Moderador | Analisar submissões e projetos |
| Colaborador | Enviar conteúdo para avaliação |
| Visitante | Consultar conteúdo público |

Funções podem ser acumuladas, mas escopos continuam limitados.

## Fluxo editorial
Produção → Revisão → Aprovação → Agendamento → Publicação → Histórico.

Estados propostos: draft, pending_review, approved, scheduled, published, archived e rejected. Rejeições devem conter justificativa e permitir correção.

Registrar autor, revisor, aprovador, datas, justificativas e revisões.

## Origem do conteúdo
Classificar como produzido pela equipe do portal, enviado por unidade, institucional oficial, integração autorizada ou fonte externa direcionada. Exibir fonte e data de atualização quando relevante. Não apresentar conteúdo externo como oficial.

## Auditoria
Registrar operações administrativas, mudanças de permissão, publicação, retirada de conteúdo e decisões de moderação. Não registrar senhas, tokens ou conteúdo sensível desnecessário.

## Pendências
- [ ] Matriz detalhada de permissões.
- [ ] Responsáveis por aprovar cada tipo de conteúdo.
- [ ] Política de conflito de interesses.
- [ ] Procedimento de denúncia e retirada.
- [ ] Política editorial do Memorial.
- [ ] Validação com representantes das unidades.
