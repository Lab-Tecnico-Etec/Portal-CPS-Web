param(
    [string]$Repository = "Lab-Tecnico-Etec/Portal-CPS-Web",
    [switch]$RequireCiChecks
)

$ErrorActionPreference = "Stop"

if (-not (Get-Command gh -ErrorAction SilentlyContinue)) {
    throw "GitHub CLI (gh) não encontrado. Instale: https://cli.github.com/"
}

gh auth status | Out-Null
if ($LASTEXITCODE -ne 0) {
    throw "Faça login com gh auth login e use uma conta com permissão de administrador no repositório."
}

$permissions = gh api "repos/$Repository" --jq ".permissions.admin"
if ($LASTEXITCODE -ne 0 -or $permissions -ne "true") {
    throw "A conta autenticada precisa ter permissão de administrador em $Repository."
}

$checks = @(
    "Frontend — lint e build",
    "Backend — migrations e testes"
)

$requiredChecks = $null
if ($RequireCiChecks) {
    $requiredChecks = @{
        strict = $true
        contexts = $checks
    }
}

$protection = @{
    required_status_checks = $requiredChecks
    enforce_admins = $true
    required_pull_request_reviews = @{
        dismiss_stale_reviews = $true
        require_code_owner_reviews = $false
        required_approving_review_count = 1
    }
    restrictions = $null
    required_conversation_resolution = $true
    allow_force_pushes = $false
    allow_deletions = $false
    block_creations = $false
    lock_branch = $false
    allow_fork_syncing = $true
} | ConvertTo-Json -Depth 10 -Compress

$protection | gh api --method PUT "repos/$Repository/branches/main/protection" --input - | Out-Null
if ($LASTEXITCODE -ne 0) {
    throw "O GitHub não aceitou a configuração. Verifique permissões e nomes dos checks."
}

$verified = gh api "repos/$Repository/branches/main" --jq ".protected"
if ($LASTEXITCODE -ne 0 -or $verified -ne "true") {
    throw "A configuração foi enviada, mas a verificação não confirmou protected=true."
}

Write-Host "Proteção da branch main confirmada em $Repository." -ForegroundColor Green
if ($RequireCiChecks) {
    Write-Host "Regras: PR obrigatório, 1 aprovação, conversas resolvidas, checks CI obrigatórios, sem force push e sem exclusão."
} else {
    Write-Host "Regras: PR obrigatório, 1 aprovação, conversas resolvidas, sem force push e sem exclusão. Checks CI ainda não exigidos."
}
