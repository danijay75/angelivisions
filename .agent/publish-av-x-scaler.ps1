# Publication des binaires AV X-Scaler sur le VPS (Windows -> VPS)
#
#   .\.agent\publish-av-x-scaler.ps1
#   .\.agent\publish-av-x-scaler.ps1 -Source "D:\builds\release"
#
# Les fichiers sont envoyés UNE SEULE FOIS dans shared/downloads/av-x-scaler,
# qui est relié à public/downloads/av-x-scaler à chaque release par
# server-deploy.sh. Lancez ensuite .\.agent\deploy.ps1 pour que Next les serve.

param(
    [string]$Source = "P:\Projets IA\AV X-Scaler\app\release",
    [string]$Host_ = "angelivisions"
)

$ErrorActionPreference = "Stop"
$remoteDir = "/var/www/angelivisions/shared/downloads/av-x-scaler"

function Invoke-Native {
    param([scriptblock]$Command, [string]$What)

    $previous = $ErrorActionPreference
    $ErrorActionPreference = "Continue"
    try {
        & $Command
        $code = $LASTEXITCODE
    } finally {
        $ErrorActionPreference = $previous
    }

    if ($code -ne 0) { throw "$What a echoue (code $code)" }
}

$required = @(
    "AV-X-Scaler-1.4-windows-setup.zip",
    "AV-X-Scaler-1.4-windows-portable.zip",
    "SHA256SUMS.txt"
)
$optional = @(
    "AV-X-Scaler-1.4-macos-universal.dmg"
)

$files = @()
foreach ($name in $required) {
    $path = Join-Path $Source $name
    if (-not (Test-Path $path)) {
        throw "Fichier manquant : $path. Lancez d'abord 'npm run dist:win:zip' dans P:\Projets IA\AV X-Scaler\app."
    }
    $files += $path
}
foreach ($name in $optional) {
    $path = Join-Path $Source $name
    if (Test-Path $path) {
        $files += $path
    } else {
        Write-Host "   $name absent, ignore." -ForegroundColor DarkGray
    }
}

Write-Host "== 1/3 Preparation du dossier distant ==" -ForegroundColor Cyan
Invoke-Native { ssh $Host_ "mkdir -p $remoteDir" } "creation du dossier distant"

Write-Host "== 2/3 Envoi des binaires ==" -ForegroundColor Cyan
foreach ($file in $files) {
    $size = "{0:N1} Mo" -f ((Get-Item $file).Length / 1MB)
    Write-Host "   $(Split-Path -Leaf $file) ($size)"
    Invoke-Native { scp -q $file "${Host_}:$remoteDir/" } "scp $(Split-Path -Leaf $file)"
}

Write-Host "== 3/3 Droits et verification ==" -ForegroundColor Cyan
Invoke-Native { ssh $Host_ "chown -R ubuntu:ubuntu /var/www/angelivisions/shared/downloads && ls -lh $remoteDir" } "verification distante"

Write-Host "Binaires publies. Lancez maintenant .\.agent\deploy.ps1 pour qu'ils soient servis." -ForegroundColor Green
