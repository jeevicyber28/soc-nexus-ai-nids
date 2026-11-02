# SOC Nexus + AI-NIDS Fusion Command Launcher (PowerShell Edition)
Write-Host "===============================================================================" -ForegroundColor Cyan
Write-Host "    SOC NEXUS + AI-NIDS UNIFIED DEFENSE PLATFORM" -ForegroundColor Cyan
Write-Host "    3D Enterprise Cyber Security Operations Center & Network IDS" -ForegroundColor Cyan
Write-Host "===============================================================================" -ForegroundColor Cyan
Write-Host ""

$baseDir = Split-Path -Parent $MyInvocation.MyCommand.Path

# 1. Locate Python
$venvPy = Join-Path $baseDir ".venv\Scripts\python.exe"
if (Test-Path $venvPy) {
    $pythonCmd = $venvPy
} else {
    $pythonCmd = (Get-Command python -ErrorAction SilentlyContinue)?.Source
}
if (-not $pythonCmd) {
    $candidates = @(
        "$env:LOCALAPPDATA\Programs\Python\Python313\python.exe",
        "$env:LOCALAPPDATA\Programs\Python\Python311\python.exe",
        "$env:LOCALAPPDATA\Programs\Python\Python312\python.exe",
        "$env:LOCALAPPDATA\Programs\Python\Launcher\py.exe",
        "C:\Program Files\Python313\python.exe",
        "C:\Program Files\Python311\python.exe",
        "C:\Python313\python.exe"
    )
    foreach ($cand in $candidates) {
        if (Test-Path $cand) {
            $pythonCmd = $cand
            break
        }
    }
}

if (-not $pythonCmd) {
    Write-Host "[ERROR] Python 3.10+ was not found on your system." -ForegroundColor Red
    Write-Host "Please install Python from https://www.python.org/downloads/" -ForegroundColor Yellow
    pause
    exit 1
}

Write-Host "[OK] Python detected: $pythonCmd" -ForegroundColor Green

# 2. Check Node
$nodeUser = "$env:USERPROFILE\nodejs\node.exe"
if (Test-Path $nodeUser) {
    $nodeCmd = $nodeUser
    $env:PATH = "$env:USERPROFILE\nodejs;$env:PATH"
} else {
    $nodeCmd = (Get-Command node -ErrorAction SilentlyContinue)?.Source
}
if (-not $nodeCmd -and (Test-Path "C:\Program Files\nodejs\node.exe")) {
    $nodeCmd = "C:\Program Files\nodejs\node.exe"
}
if ($nodeCmd) {
    Write-Host "[OK] Node.js detected: $nodeCmd" -ForegroundColor Green
} else {
    Write-Host "[INFO] Node.js not detected in PATH. Serving pre-compiled 3D web UI via Python." -ForegroundColor Yellow
}

# 3. Launch Backend
$backendDir = Join-Path $baseDir "backend"
Write-Host "`n[*] Starting Backend ML Engine on http://localhost:8000..." -ForegroundColor Cyan
Start-Process -FilePath $pythonCmd -ArgumentList "-m uvicorn server:app --host 0.0.0.0 --port 8000" -WorkingDirectory $backendDir

# 4. Launch Frontend Dev if node_modules exist
$frontendDir = Join-Path $baseDir "frontend"
$nodeModulesDir = Join-Path $frontendDir "node_modules"
if (Test-Path $nodeModulesDir) {
    Write-Host "[*] Starting Vite Frontend Dev Server on http://localhost:5173..." -ForegroundColor Cyan
    Start-Process -FilePath "cmd.exe" -ArgumentList "/k cd /d `"$frontendDir`" && npm run dev"
}

Start-Sleep -Seconds 3

Write-Host "`n===============================================================================" -ForegroundColor Green
Write-Host "  SUCCESS: SOC NEXUS + AI-NIDS IS READY!" -ForegroundColor Green
Write-Host "  Primary 3D Web Dashboard: http://localhost:8000" -ForegroundColor White
if (Test-Path $nodeModulesDir) {
    Write-Host "  Vite Dev Server URL:      http://localhost:5173" -ForegroundColor White
}
Write-Host "  FastAPI Swagger API Docs: http://localhost:8000/docs" -ForegroundColor White
Write-Host "===============================================================================" -ForegroundColor Green

Start-Process "http://localhost:8000"
