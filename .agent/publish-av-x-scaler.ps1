# Publication des binaires AV X-Scaler sur le VPS (Windows -> VPS)
#
#   .\.agent\publish-av-x-scaler.ps1
#   .\.agent\publish-av-x-scaler.ps1 -Source "D:\builds\release"
#
# Recalcule automatiquement SHA256SUMS.txt (incluant le .dmg macOS s'il est
# present), copie SHA256SUMS.txt vers public/downloads/av-x-scaler/, puis envoie
# les archives une seule fois dans shared/downloads/av-x-scaler sur le VPS.
# Lancez ensuite .\.agent\deploy.ps1 pour que Next les serve.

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

$requiredDownloads = @(
    "AV-X-Scaler-1.4-windows-setup.zip",
    "AV-X-Scaler-1.4-windows-portable.zip"
)
$optionalDownloads = @(
    "AV-X-Scaler-1.4-macos-universal.dmg"
)
$checksumOnlyArtifacts = @(
    "AV-X-Scaler-1.4-windows-setup.exe",
    "AV-X-Scaler-1.4-windows-portable.exe"
)

$filesToUpload = @()
foreach ($name in $requiredDownloads) {
    $path = Join-Path $Source $name
    if (-not (Test-Path $path)) {
        throw "Fichier manquant : $path. Lancez d'abord 'npm run dist:win:zip' dans P:\Projets IA\AV X-Scaler\app."
    }
    $filesToUpload += $path
}
foreach ($name in $optionalDownloads) {
    $path = Join-Path $Source $name
    if (Test-Path $path) {
        $filesToUpload += $path
    } else {
        Write-Host "   $name absent, ignore." -ForegroundColor DarkGray
    }
}

$hashTargets = @()
foreach ($name in ($requiredDownloads + $optionalDownloads + $checksumOnlyArtifacts)) {
    $path = Join-Path $Source $name
    if (Test-Path $path) {
        $hashTargets += $path
    }
}

$checksumsPath = Join-Path $Source "SHA256SUMS.txt"
$hashLines = foreach ($target in $hashTargets) {
    $hash = (Get-FileHash -Path $target -Algorithm SHA256).Hash
    "$hash  $(Split-Path -Leaf $target)"
}
Set-Content -Path $checksumsPath -Value $hashLines -Encoding ASCII
$filesToUpload += $checksumsPath
Write-Host "== 0/3 SHA256SUMS.txt recalcule ($($hashTargets.Count) artefact(s)) ==" -ForegroundColor Cyan

$root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$webDownloadsDir = Join-Path $root "public\downloads\av-x-scaler"
New-Item -ItemType Directory -Force -Path $webDownloadsDir | Out-Null
Copy-Item $checksumsPath -Destination (Join-Path $webDownloadsDir "SHA256SUMS.txt") -Force

Write-Host "== 1/3 Preparation du dossier distant ==" -ForegroundColor Cyan
Invoke-Native { ssh $Host_ "mkdir -p $remoteDir" } "creation du dossier distant"

Write-Host "== 2/3 Envoi des binaires ==" -ForegroundColor Cyan
foreach ($file in $filesToUpload) {
    $size = "{0:N1} Mo" -f ((Get-Item $file).Length / 1MB)
    Write-Host "   $(Split-Path -Leaf $file) ($size)"
    Invoke-Native { scp -q $file "${Host_}:$remoteDir/" } "scp $(Split-Path -Leaf $file)"
}

Write-Host "== 3/3 Droits et verification ==" -ForegroundColor Cyan
Invoke-Native { ssh $Host_ "chown -R ubuntu:ubuntu /var/www/angelivisions/shared/downloads && ls -lh $remoteDir" } "verification distante"

Write-Host "Binaires publies. Lancez maintenant .\.agent\deploy.ps1 pour qu'ils soient servis." -ForegroundColor Green
