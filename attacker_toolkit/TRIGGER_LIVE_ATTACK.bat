@echo off
title TRIGGER SOC-NEXUS LIVE ATTACK
color 0c
echo =========================================================================
echo    [!] LAUNCHING LIVE ADVERSARY ATTACK BURST (NEPTUNE DoS SYN FLOOD)
echo =========================================================================
echo.
"%~dp0.venv\Scripts\python.exe" -c "import urllib.request, json; req = urllib.request.Request('http://127.0.0.1:8000/api/traffic/simulate-burst', data=json.dumps({'attack_type':'DoS','packet_count':35,'attacker_ip':'10.1.31.188'}).encode('utf-8'), headers={'Content-Type':'application/json'}); print('[+] Attack Triggered:', urllib.request.urlopen(req, timeout=3).read().decode('utf-8'))"
echo.
echo =========================================================================
echo [!] Check your browser dashboard: Red Alert Modal & Siren Triggered!
echo =========================================================================
timeout /t 5
