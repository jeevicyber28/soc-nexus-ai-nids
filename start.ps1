# SOC NEXUS + AI-NIDS Unified Launcher
Write-Host "=========================================================================" -ForegroundColor Cyan
Write-Host "   SOC NEXUS + AI-NIDS FUSION 2.0 // AUTONOMOUS DEFENSE COMMAND CENTER   " -ForegroundColor White
Write-Host "=========================================================================" -ForegroundColor Cyan

$backendDir = Join-Path $PSScriptRoot "backend"
$frontendDir = Join-Path $PSScriptRoot "frontend"

Write-Host "[1/2] Starting Python FastAPI Backend on port 8000..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$backendDir'; python -m uvicorn server:app --host 0.0.0.0 --port 8000"

Start-Sleep -Seconds 2

Write-Host "[2/2] Starting React + Vite Frontend on port 5173..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$frontendDir'; node node_modules\vite\bin\vite.js --port 5173 --host"

Start-Sleep -Seconds 2
Write-Host "Launch complete!" -ForegroundColor Cyan
Write-Host "Opening http://localhost:5173 ..." -ForegroundColor White
Start-Process "http://localhost:5173"
