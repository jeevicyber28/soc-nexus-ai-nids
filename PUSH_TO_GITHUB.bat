@echo off
title SOC-NEXUS - GitHub Push Assistant
color 0A
cd /d "C:\Users\Jeevi\Downloads\soc-nexus-ai-nids"

:: Fix PATH so Git Credential Manager finds git.exe
set "PATH=C:\Users\Jeevi\.cache\codex-runtimes\codex-primary-runtime\dependencies\native\git\cmd;C:\Users\Jeevi\.cache\codex-runtimes\codex-primary-runtime\dependencies\native\git\mingw64\bin;%PATH%"

echo ======================================================================
echo              SOC-NEXUS - PUSH REPO TO GITHUB
echo ======================================================================
echo Repository: https://github.com/jeevicyber28/soc-nexus-ai-nids
echo Account:    jeevicyber28
echo Branch:     main
echo ======================================================================
echo.

git remote set-url origin https://github.com/jeevicyber28/soc-nexus-ai-nids.git

echo [1/3] Checking committed changes...
git log -1 --oneline
echo.

echo [2/3] How do you want to authenticate with GitHub?
echo.
echo   [1] Browser Login (Default - Press 1 and Enter)
echo   [2] Paste GitHub Personal Access Token (PAT)
echo.
set /p choice="Enter option (1 or 2): "

if "%choice%"=="2" (
    echo.
    set /p mytoken="Paste your GitHub Token (ghp_...): "
    echo.
    echo Pushing using Token...
    git push https://jeevicyber28:%mytoken%@github.com/jeevicyber28/soc-nexus-ai-nids.git main
    goto CHECK_STATUS
)

echo.
echo [3/3] Opening GitHub Sign-In...
echo If a browser window opens, click "Sign in with your browser" / "Authorize".
echo.

git push -u origin main

:CHECK_STATUS
if %ERRORLEVEL% EQU 0 (
    echo.
    echo ======================================================================
    echo           [SUCCESS] ALL CODE PUSHED TO GITHUB SAFELY!
    echo ======================================================================
    echo Verify your files here:
    echo https://github.com/jeevicyber28/soc-nexus-ai-nids
    echo.
) else (
    echo.
    echo ======================================================================
    echo           [ERROR] Push failed. 
    echo ======================================================================
    echo If browser didn't open or failed, use a Personal Access Token (PAT):
    echo 1. Go to https://github.com/settings/tokens
    echo 2. Generate new token (classic) -> Check 'repo' box
    echo 3. Run this script again and choose Option 2
    echo.
)

pause
