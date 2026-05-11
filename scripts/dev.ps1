$ErrorActionPreference = "Stop"
$nodeRoot = Join-Path $env:LOCALAPPDATA "mise\installs\node"
if (-not (Test-Path $nodeRoot)) {
  Write-Host "No mise Node installs found at: $nodeRoot" -ForegroundColor Red
  Write-Host "Install Node.js (https://nodejs.org) or run: mise install node" -ForegroundColor Yellow
  exit 1
}

$latest = Get-ChildItem $nodeRoot -Directory |
  Sort-Object { try { [version]$_.Name } catch { [version]"0.0.0" } } -Descending |
  Select-Object -First 1

$nodeHome = $latest.FullName
$npm = Join-Path $nodeHome "npm.cmd"
if (-not (Test-Path $npm)) {
  Write-Host "npm.cmd not found under: $nodeHome" -ForegroundColor Red
  exit 1
}

$projectRoot = Split-Path -Parent $PSScriptRoot
Set-Location $projectRoot
$env:PATH = "$nodeHome;$env:PATH"

Write-Host "Using Node from: $nodeHome" -ForegroundColor DarkGray
& $npm run dev
