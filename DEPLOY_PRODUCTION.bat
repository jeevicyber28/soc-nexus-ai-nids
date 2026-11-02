@echo off
setlocal enabledelayedexpansion
title SOC-NEXUS PRODUCTION DEPLOYMENT
color 0a

echo ===============================================================================
echo     SOC NEXUS + AI-NIDS // UNIFIED PRODUCTION DEPLOYMENT ENGINE
echo ===============================================================================
echo.

:: 1. Dynamically retrieve current active Wi-Fi IPv4 address
set "LOCAL_IP="
for /f "usebackq tokens=*" %%i in (`powershell -NoProfile -Command "(Get-NetIPAddress -AddressFamily IPv4 -InterfaceAlias 'Wi-Fi*' -ErrorAction SilentlyContinue | Select-Object -First 1).IPAddress"`) do (
    set "LOCAL_IP=%%i"
)
if "!LOCAL_IP!"=="" (
    for /f "usebackq tokens=*" %%i in (`powershell -NoProfile -Command "(Get-NetIPAddress -AddressFamily IPv4 | Where-Object { $_.IPAddress -notlike '127.*' -and $_.IPAddress -notlike '172.*' -and $_.IPAddress -notlike '169.*' } | Select-Object -First 1).IPAddress"`) do (
        set "LOCAL_IP=%%i"
    )
)
if "!LOCAL_IP!"=="" set "LOCAL_IP=127.0.0.1"

echo [*] Current Live Host IP: !LOCAL_IP!
echo [*] Mode: Production Unified Full-Stack Server
echo.

:: 2. Find Python
set "PYTHON_EXE="
if exist "%~dp0.venv\Scripts\python.exe" (
    set "PYTHON_EXE=%~dp0.venv\Scripts\python.exe"
) else if exist "%APPDATA%\uv\python\cpython-3.12.15-windows-x86_64-none\python.exe" (
    set "PYTHON_EXE=%APPDATA%\uv\python\cpython-3.12.15-windows-x86_64-none\python.exe"
) else (
    python --version >nul 2>&1
    if not errorlevel 1 set "PYTHON_EXE=python"
)

if not defined PYTHON_EXE (
    if exist "%LOCALAPPDATA%\Programs\Python\Python313\python.exe" (
        set "PYTHON_EXE=%LOCALAPPDATA%\Programs\Python\Python313\python.exe"
    ) else if exist "C:\Program Files\Python313\python.exe" (
        set "PYTHON_EXE=C:\Program Files\Python313\python.exe"
    )
)

if not defined PYTHON_EXE (
    echo [ERROR] Python not found in system!
    pause
    exit /b 1
)

:: 3. Check if server already running on 8000
netstat -ano | findstr ":8000" | findstr "LISTENING" >nul
if not errorlevel 1 (
    echo [OK] SOC-Nexus Production Server is ALREADY ONLINE on Port 8000!
) else (
    echo [*] Starting Production Server on 0.0.0.0:8000...
    cd /d "%~dp0backend"
    start "SOC-Nexus Production Server" cmd /k "title SOC-Nexus Production Server && cd /d "%~dp0backend" && "!PYTHON_EXE!" -m uvicorn server:app --host 0.0.0.0 --port 8000"
    timeout /t 3 >nul
)

echo.
echo ===============================================================================
echo   >>> PRODUCTION DEPLOYMENT COMPLETE & ONLINE <<<
echo.
echo   [On This Laptop]   : http://localhost:8000
echo   [On Other Devices] : http://!LOCAL_IP!:8000
echo   [API Documentation]: http://localhost:8000/docs
echo   [Traffic Stream]   : ws://localhost:8000/ws/traffic
echo ===============================================================================
echo.
echo To test on phone/friend laptop:
echo   Connect to the same Wi-Fi and open: http://!LOCAL_IP!:8000
echo.
echo Opening Dashboard in your browser...
start http://localhost:8000

echo.
pause
