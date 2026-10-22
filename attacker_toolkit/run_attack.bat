@echo off
title SOC-NEXUS ADVERSARY ATTACK TOOLKIT
cd /d "%~dp0"
python --version >nul 2>&1
if %errorlevel% equ 0 (
    python attack_simulator.py
) else (
    powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0attack_simulator.ps1"
)
pause
