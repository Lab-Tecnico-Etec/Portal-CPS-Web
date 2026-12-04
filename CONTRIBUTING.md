# Como contribuir

Este repositório contém o protótipo acadêmico independente Portal CPS Web. Leia o [README](README.md), o [manual da equipe](https://github.com/Lab-Tecnico-Etec/lab-central/blob/main/projetos/portal-cps/governanca/manual-da-equipe.md) e o [fluxo operacional](https://github.com/Lab-Tecnico-Etec/lab-central/blob/main/projetos/portal-cps/governanca/fluxo-operacional.md).

## Fluxo

1. Escolha uma Issue pronta e confirme a atribuição com a liderança da área.
2. Atualize a branch `desenvolvimento`.
3. Crie uma branch curta: `feat/nome`, `fix/nome`, `docs/nome` ou `design/nome`.
4. Faça uma alteração pequena e relacionada à Issue.
5. Execute as verificações aplicáveis e registre o resultado.
6. Abra um Pull Request para `desenvolvimento`, vinculando a Issue.
7. Aguarde revisão e resolva os comentários antes do merge.

Não envie alterações diretamente para `main`. A regra é operacional até que a proteção de branch seja efetivamente configurada.

## Qualidade

- Priorize acessibilidade, responsividade e semântica.
- Não inclua segredos, tokens, senhas ou arquivos de ambiente.
- Use dados fictícios ou expressamente autorizados.
- Respeite licenças, atribuição e consentimento.
- Atualize a documentação quando mudar comportamento ou decisão.

## Escopo

A implementação inicial usa Next.js, JavaScript e CSS, mas a fundação técnica ainda será criada após a validação do primeiro ciclo de Design. Não introduza banco de dados, autenticação institucional, integração CPS ou backend sem Issue e decisão arquitetural.
