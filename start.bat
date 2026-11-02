@echo off
setlocal enabledelayedexpansion
title SOC NEXUS + AI-NIDS // Cyber Command Center
echo =========================================================================
echo    SOC NEXUS + AI-NIDS FUSION 2.0 // AUTONOMOUS DEFENSE COMMAND CENTER
echo =========================================================================

:: 1. Auto-Detect Python Executable
set "PYTHON_EXE="
if exist "%~dp0.venv\Scripts\python.exe" (
    set "PYTHON_EXE=%~dp0.venv\Scripts\python.exe"
) else if exist "%APPDATA%\uv\python\cpython-3.12.15-windows-x86_64-none\python.exe" (
    set "PYTHON_EXE=%APPDATA%\uv\python\cpython-3.12.15-windows-x86_64-none\python.exe"
) else (
    where python >nul 2>&1
    if not errorlevel 1 (
        set "PYTHON_EXE=python"
    ) else if exist "%LOCALAPPDATA%\Programs\Python\Python313\python.exe" (
        set "PYTHON_EXE=%LOCALAPPDATA%\Programs\Python\Python313\python.exe"
    ) else if exist "%LOCALAPPDATA%\Programs\Python\Python311\python.exe" (
        set "PYTHON_EXE=%LOCALAPPDATA%\Programs\Python\Python311\python.exe"
    ) else if exist "C:\Program Files\Python313\python.exe" (
        set "PYTHON_EXE=C:\Program Files\Python313\python.exe"
    ) else (
        where py >nul 2>&1
        if not errorlevel 1 set "PYTHON_EXE=py"
    )
)

if not defined PYTHON_EXE (
    echo [ERROR] Python not found in system or PATH!
    pause
    exit /b 1
)

:: 2. Auto-Detect Node Executable
set "NODE_EXE=node"
if exist "%USERPROFILE%\nodejs\node.exe" (
    set "NODE_EXE=%USERPROFILE%\nodejs\node.exe"
    set "PATH=%USERPROFILE%\nodejs;%PATH%"
) else (
    where node >nul 2>&1
    if errorlevel 1 (
        if exist "C:\Program Files\nodejs\node.exe" set "NODE_EXE=C:\Program Files\nodejs\node.exe"
    )
)

echo [*] Python Detected: !PYTHON_EXE!
echo [*] Node Detected:   !NODE_EXE!
echo.

echo [1/2] Starting Python FastAPI Backend Server on port 8000...
start "SOC-NEXUS-BACKEND" cmd /k "title SOC-NEXUS-BACKEND && cd /d "%~dp0backend" && "!PYTHON_EXE!" -m uvicorn server:app --host 0.0.0.0 --port 8000"

echo [2/2] Starting React + Vite Frontend Server on port 5173...
start "SOC-NEXUS-FRONTEND" cmd /k "title SOC-NEXUS-FRONTEND && cd /d "%~dp0frontend" && "!NODE_EXE!" node_modules\vite\bin\vite.js --port 5173 --host"

echo =========================================================================
echo Launch complete!
echo Frontend: http://localhost:5173
echo Backend API Docs: http://localhost:8000/docs
echo =========================================================================
timeout /t 3 >nul
start http://localhost:5173
