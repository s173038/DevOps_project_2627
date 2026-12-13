# Volledige installatie. Veilig om opnieuw uit te voeren: bestaande secrets blijven staan.
$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot

function Write-NoNewline($Path, $Text) {
    [IO.File]::WriteAllText((Join-Path $PSScriptRoot $Path), $Text)
}
function New-Secret {
    $bytes = New-Object byte[] 32
    [Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($bytes)
    -join ($bytes | ForEach-Object { $_.ToString('x2') })
}
# Docker maakt een lege map als een bestand ontbrak bij 'up'. Die ruimen we op.
function Test-Missing($Path) {
    if (Test-Path $Path -PathType Container) { Remove-Item $Path -Recurse -Force }
    -not (Test-Path $Path -PathType Leaf)
}
function Get-EnvValue($Name) {
    $line = Get-Content .env | Where-Object { $_ -match "^\s*$Name\s*=" } | Select-Object -Last 1
    if ($line) { ($line -split '=', 2)[1].Trim().Trim("'") }
}

# 1. Configuratie controleren
if (-not (Test-Path .env)) {
    Copy-Item .env.example .env
    throw '.env is aangemaakt. Vul de lege waarden in en voer setup.ps1 opnieuw uit.'
}
foreach ($name in 'TS_DOMAIN', 'POSTGRES_USER', 'DASHBOARD_USER', 'DASHBOARD_PASSWORD_HASH') {
    if (-not (Get-EnvValue $name)) { throw "$name ontbreekt in .env" }
}

docker compose down
if ($LASTEXITCODE -ne 0) { Write-Warning 'docker compose down mislukte, ik ga verder' }

New-Item -ItemType Directory -Force secrets, data/authelia, data/dumps | Out-Null

# 2. Secrets
foreach ($name in 'authelia_session', 'authelia_storage', 'authelia_jwt', 'homarr_encryption_key',
                  'postgres_password', 'pgadmin_password', 'miniflux_admin_password') {
    if (Test-Missing "secrets/$name") { Write-NoNewline "secrets/$name" (New-Secret) }
}
if (Test-Missing 'secrets/ts_authkey') {
    Write-NoNewline 'secrets/ts_authkey' (Read-Host 'Tailscale auth key (tskey-auth-...)').Trim()
}
if (Test-Missing 'secrets/miniflux_database_url') {
    $user = [uri]::EscapeDataString((Get-EnvValue 'POSTGRES_USER'))
    $db = Get-EnvValue 'POSTGRES_DB'
    if (-not $db) { $db = 'appdb' }
    $pass = [uri]::EscapeDataString([IO.File]::ReadAllText((Join-Path $PSScriptRoot 'secrets/postgres_password')).Trim())
    Write-NoNewline 'secrets/miniflux_database_url' "postgres://${user}:${pass}@postgres:5432/${db}?sslmode=disable"
}

# 3. Authelia-gebruiker
if (Test-Missing 'authelia/users_database.yml') {
    $user = Read-Host 'Gebruikersnaam voor Authelia'
    $mail = Read-Host 'E-mailadres'
    $secure = Read-Host 'Wachtwoord voor Authelia' -AsSecureString
    $plain = [Net.NetworkCredential]::new('', $secure).Password
    $out = docker run --rm authelia/authelia:4.39 authelia crypto hash generate argon2 --password $plain
    $match = $out | Select-String 'Digest:\s*(\S+)'
    if (-not $match) { throw 'Geen wachtwoordhash ontvangen' }
    $hash = $match.Matches.Groups[1].Value
    Write-NoNewline 'authelia/users_database.yml' @"
users:
  ${user}:
    displayname: '${user}'
    password: '${hash}'
    email: '${mail}'
    groups:
      - 'admins'
"@
}

# 4. Starten
docker compose config --quiet
if ($LASTEXITCODE -ne 0) { throw 'compose.yaml of .env is niet geldig' }
docker compose up -d --build --remove-orphans
