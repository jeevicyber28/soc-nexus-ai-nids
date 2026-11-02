# SOC NEXUS + AI-NIDS Unified Launcher
Write-Host "=========================================================================" -ForegroundColor Cyan
Write-Host "   SOC NEXUS + AI-NIDS FUSION 2.0 // AUTONOMOUS DEFENSE COMMAND CENTER   " -ForegroundColor White
Write-Host "=========================================================================" -ForegroundColor Cyan

$backendDir = Join-Path $PSScriptRoot "backend"
$frontendDir = Join-Path $PSScriptRoot "frontend"

$pythonCmd = Join-Path $PSScriptRoot ".venv\Scripts\python.exe"
if (-not (Test-Path $pythonCmd)) {
    $pythonCmd = "python"
}

$nodeCmd = "$env:USERPROFILE\nodejs\node.exe"
if (-not (Test-Path $nodeCmd)) {
    $nodeCmd = "node"
}

Write-Host "[1/2] Starting Python FastAPI Backend on port 8000..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$backendDir'; & '$pythonCmd' -m uvicorn server:app --host 0.0.0.0 --port 8000"

Start-Sleep -Seconds 2

Write-Host "[2/2] Starting React + Vite Frontend on port 5173..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$frontendDir'; & '$nodeCmd' node_modules\vite\bin\vite.js --port 5173 --host"

Start-Sleep -Seconds 2
Write-Host "Launch complete!" -ForegroundColor Cyan
Write-Host "Opening http://localhost:5173 ..." -ForegroundColor White
Start-Process "http://localhost:5173"
