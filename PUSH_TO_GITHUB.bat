@echo off
title SOC-NEXUS - Push to GitHub
cd /d "C:\Users\Jeevi\Downloads\soc-nexus-ai-nids"

set "GIT_CMD=C:\Users\Jeevi\.cache\codex-runtimes\codex-primary-runtime\dependencies\native\git\cmd\git.exe"

echo ========================================================
echo       SOC-NEXUS - PUSHING ALL UPDATES TO GITHUB
echo ========================================================
echo Repository: https://github.com/jeevicyber28/soc-nexus-ai-nids.git
echo Branch:     main
echo.

"%GIT_CMD%" remote set-url origin https://github.com/jeevicyber28/soc-nexus-ai-nids.git

echo Checking status...
"%GIT_CMD%" status

echo.
echo Pushing commits to GitHub...
echo (If a browser window pops up, click 'Sign in with your browser' / 'Authorize')
echo.

"%GIT_CMD%" push -u origin main

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================================
    echo      SUCCESS! ALL FILES PUSHED TO GITHUB SAFELY!
    echo ========================================================
    echo Link: https://github.com/jeevicyber28/soc-nexus-ai-nids
    echo.
) else (
    echo.
    echo [NOTE] If you have a GitHub Personal Access Token (PAT):
    echo Run: git push https://YOUR_TOKEN@github.com/jeevicyber28/soc-nexus-ai-nids.git main
    echo.
)

pause
