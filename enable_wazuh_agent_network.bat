@echo off
title SOC-NEXUS WAZUH AGENT NETWORK BRIDGE
echo ======================================================================
echo       CONFIGURING WINDOWS TO KALI WSL 2 WAZUH AGENT BRIDGE
echo ======================================================================

net session >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Please right-click this file and select "Run as administrator"!
    pause
    exit /b
)

echo [*] Adding portproxy for Port 1514 (Wazuh Agent Events)...
netsh interface portproxy add v4tov4 listenport=1514 listenaddress=0.0.0.0 connectport=1514 connectaddress=172.18.161.247

echo [*] Adding portproxy for Port 1515 (Wazuh Agent Enrollment)...
netsh interface portproxy add v4tov4 listenport=1515 listenaddress=0.0.0.0 connectport=1515 connectaddress=172.18.161.247

echo [*] Opening Firewall rules for ports 8000, 1514, 1515...
netsh advfirewall firewall add rule name="SOC-Nexus-API" dir=in action=allow protocol=TCP localport=8000 >nul 2>&1
netsh advfirewall firewall add rule name="SOC-Nexus-Wazuh-1514" dir=in action=allow protocol=TCP localport=1514 >nul 2>&1
netsh advfirewall firewall add rule name="SOC-Nexus-Wazuh-1515" dir=in action=allow protocol=TCP localport=1515 >nul 2>&1

echo.
echo ======================================================================
echo [SUCCESS] Windows-to-WSL Wazuh Bridge is ACTIVE!
echo.
echo CURRENT ACTIVE PORT PROXIES:
netsh interface portproxy show v4tov4
echo.
echo ======================================================================
echo COMMAND TO RUN ON FRIEND'S LAPTOP (PowerShell as Admin):
echo.
echo Invoke-WebRequest -Uri https://packages.wazuh.com/4.x/windows/wazuh-agent-4.14.8-1.msi -OutFile $env:tmp\wazuh-agent.msi; msiexec.exe /i $env:tmp\wazuh-agent.msi /q WAZUH_MANAGER='10.20.28.242' WAZUH_REGISTRATION_SERVER='10.20.28.242' WAZUH_AGENT_NAME='WIN-CLIENT-02'; Start-Service -Name 'Wazuh'
echo ======================================================================
pause
