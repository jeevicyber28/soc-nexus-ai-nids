@echo off
setlocal enabledelayedexpansion
title SOC Nexus + AI-NIDS Fusion Command Launcher
color 0b

:: Ensure System32 is in PATH
set "PATH=%SystemRoot%\System32;%SystemRoot%;%SystemRoot%\System32\Wbem;%PATH%"

echo ===============================================================================
echo     SOC NEXUS + AI-NIDS UNIFIED DEFENSE PLATFORM
echo     3D Enterprise Cyber Security Operations Center ^& Network IDS
echo ===============================================================================
echo.

:: 1. Auto-detect Python
echo [*] Locating Python runtime...
set "PYTHON_EXE="

if exist "%~dp0.venv\Scripts\python.exe" (
    set "PYTHON_EXE=%~dp0.venv\Scripts\python.exe"
) else if exist "%APPDATA%\uv\python\cpython-3.12.15-windows-x86_64-none\python.exe" (
    set "PYTHON_EXE=%APPDATA%\uv\python\cpython-3.12.15-windows-x86_64-none\python.exe"
) else (
    python --version >nul 2>&1
    if not errorlevel 1 (
        set "PYTHON_EXE=python"
    )
)

if not defined PYTHON_EXE (
    if exist "%LOCALAPPDATA%\Programs\Python\Python313\python.exe" (
        set "PYTHON_EXE=%LOCALAPPDATA%\Programs\Python\Python313\python.exe"
    ) else if exist "%LOCALAPPDATA%\Programs\Python\Python311\python.exe" (
        set "PYTHON_EXE=%LOCALAPPDATA%\Programs\Python\Python311\python.exe"
    ) else if exist "%LOCALAPPDATA%\Programs\Python\Python312\python.exe" (
        set "PYTHON_EXE=%LOCALAPPDATA%\Programs\Python\Python312\python.exe"
    ) else if exist "%LOCALAPPDATA%\Programs\Python\Python310\python.exe" (
        set "PYTHON_EXE=%LOCALAPPDATA%\Programs\Python\Python310\python.exe"
    ) else if exist "%LOCALAPPDATA%\Programs\Python\Launcher\py.exe" (
        set "PYTHON_EXE=%LOCALAPPDATA%\Programs\Python\Launcher\py.exe"
    ) else if exist "C:\Program Files\Python313\python.exe" (
        set "PYTHON_EXE=C:\Program Files\Python313\python.exe"
    ) else if exist "C:\Program Files\Python311\python.exe" (
        set "PYTHON_EXE=C:\Program Files\Python311\python.exe"
    ) else if exist "C:\Python313\python.exe" (
        set "PYTHON_EXE=C:\Python313\python.exe"
    ) else (
        for /d %%D in ("%LOCALAPPDATA%\Programs\Python\Python*") do (
            if exist "%%D\python.exe" set "PYTHON_EXE=%%D\python.exe"
        )
    )
)

if not defined PYTHON_EXE (
    echo [ERROR] Python not found on your system!
    echo Please install Python 3.10+ from https://www.python.org/downloads/
    pause
    exit /b 1
)

echo [OK] Python detected: !PYTHON_EXE!

:: Add Python directory and Scripts to session PATH
for %%F in ("!PYTHON_EXE!") do set "PY_DIR=%%~dpF"
set "PATH=!PY_DIR!;!PY_DIR!Scripts;%PATH%"

:: 2. Auto-detect Node.js (Optional)
echo [*] Locating Node.js runtime...
set "NODE_EXE="
if exist "%USERPROFILE%\nodejs\node.exe" (
    set "NODE_EXE=%USERPROFILE%\nodejs\node.exe"
    set "PATH=%USERPROFILE%\nodejs;%PATH%"
) else (
    node --version >nul 2>&1
    if not errorlevel 1 (
        set "NODE_EXE=node"
    )
)
if not defined NODE_EXE (
    if exist "C:\Program Files\nodejs\node.exe" (
        set "NODE_EXE=C:\Program Files\nodejs\node.exe"
        set "PATH=C:\Program Files\nodejs;%PATH%"
    ) else if exist "%ProgramFiles%\nodejs\node.exe" (
        set "NODE_EXE=%ProgramFiles%\nodejs\node.exe"
        set "PATH=%ProgramFiles%\nodejs;%PATH%"
    )
)

if defined NODE_EXE (
    echo [OK] Node.js detected: !NODE_EXE!
) else (
    echo [INFO] Node.js not detected in PATH. Pre-compiled 3D web UI will be served directly via Python.
)

echo.
echo ===============================================================================
echo   Launching Unified Backend ^& AI ML Engine...
echo ===============================================================================

cd /d "%~dp0backend"
start "SOC Nexus + AI-NIDS Backend Engine" cmd /k "title SOC Nexus Backend && cd /d "%~dp0backend" && "!PYTHON_EXE!" -m uvicorn server:app --host 0.0.0.0 --port 8000"

:: 3. Launch Vite Dev server if node and node_modules exist
cd /d "%~dp0frontend"
if exist "%~dp0frontend\node_modules\vite" (
    echo [*] Starting Vite Frontend Dev Server...
    start "SOC Nexus + AI-NIDS Vite Web UI" cmd /k "title Vite Frontend UI && cd /d "%~dp0frontend" && npm run dev"
) else (
    echo [*] Note: Pre-compiled 3D Web UI is hosted directly inside the Backend server at http://localhost:8000.
)

:: Wait 3 seconds for server initialization
ping 127.0.0.1 -n 3 >nul

echo.
echo ===============================================================================
echo   SUCCESS: SOC NEXUS + AI-NIDS SYSTEM IS ONLINE!
echo.
echo   Primary 3D Web Dashboard:  http://localhost:8000
if exist "%~dp0frontend\node_modules\vite" (
    echo   Vite Dev Server URL:       http://localhost:5173
)
echo   FastAPI Swagger API Docs:  http://localhost:8000/docs
echo   Real-Time Traffic Stream:  ws://localhost:8000/ws/traffic
echo ===============================================================================
echo.
echo Opening Dashboard in your browser...
start http://localhost:8000

echo.
echo You can keep this window open or press any key to close this launcher.
pause
