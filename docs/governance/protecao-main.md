# Proteção da branch `main`

## Estado verificado
Na consulta de 2026-12-05, `main` estava com `protected: false` e a API de rulesets retornou uma lista vazia. Este documento registra a configuração necessária; ele não ativa a proteção sozinho.

## Configuração no GitHub
Acesse **Settings → Rules → Rulesets → New branch ruleset** no repositório Portal-CPS-Web.

- Nome: `Protect main`
- Enforcement status: `Active`
- Target branches: incluir somente `main`
- Bypass list: vazia para o fluxo normal de desenvolvimento
- Require a pull request before merging: ativo
- Required approvals: 1
- Dismiss stale pull request approvals when new commits are pushed: ativo
- Require conversation resolution before merging: ativo
- Require status checks to pass: ativo, selecionar:
  - `Frontend — lint e build`
  - `Backend — migrations e testes`
- Require branches to be up to date before merging: ativo
- Block force pushes: ativo
- Restrict deletions: ativo

## Fluxo esperado
1. Desenvolver em branches de tarefa.
2. Abrir PR para `desenvolvimento`.
3. Fazer revisão técnica e funcional e aguardar CI.
4. Integrar em `desenvolvimento`.
5. Promover para `main` somente após validação de release e aprovação exigida.

## Observações
- Regras de branch não substituem revisão de segurança, backups ou autorizações institucionais.
- A branch `desenvolvimento` pode receber regras próprias depois que o fluxo da equipe estiver estabilizado.
- Após salvar, verificar em **Settings → Rules → Rulesets** se o ruleset está ativo e consultar a API de branches para confirmar `protected: true`.
