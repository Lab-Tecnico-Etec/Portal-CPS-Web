# Proteção da branch main — Portal CPS Web

## Estado confirmado
Na consulta de 2026-12-05, Portal-CPS-Web/main estava com protected=false e sem rulesets ativos. A branch main ainda não contém o workflow CI que está na branch de MVP; por isso a configuração inicial não deve exigir checks ainda inexistentes.

## Aplicar a proteção inicial

Requisitos: Windows PowerShell 7+, GitHub CLI e permissão de administrador no repositório.

```powershell
gh auth login
./scripts/protect-main.ps1
```

Isso configura:
- Pull request obrigatório.
- Uma aprovação obrigatória e descarte de aprovação antiga quando novos commits forem enviados.
- Conversas de revisão resolvidas.
- Proteção aplicada também a administradores.
- Force push e exclusão da branch bloqueados.

## Exigir CI depois que o workflow chegar à main

Depois que o workflow `.github/workflows/ci.yml` for integrado em main e os checks aparecerem nas execuções, rode:

```powershell
./scripts/protect-main.ps1 -RequireCiChecks
```

Os checks configurados são:
- `Frontend — lint e build`
- `Backend — migrations e testes`

O script verifica no final se o GitHub retorna `protected=true`. Se a verificação falhar, não considere a proteção aplicada.
