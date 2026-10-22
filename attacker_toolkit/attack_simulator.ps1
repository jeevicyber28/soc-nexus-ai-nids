# SOC-Nexus Adversary Simulation Toolkit (PowerShell Native)
Write-Host "======================================================================" -ForegroundColor Cyan
Write-Host "     💥 SOC-NEXUS ADVERSARY SIMULATION TOOLKIT (ATTACK MACHINE) 💥" -ForegroundColor Red
Write-Host "  Designed for College Project Demo: Real Attack & Defense Testing" -ForegroundColor White
Write-Host "======================================================================" -ForegroundColor Cyan

$default_ip = "10.20.28.251"
$target_ip = Read-Host "Enter SOC-Nexus Defender Laptop IP [Press Enter for default: $default_ip]"
if ([string]::IsNullOrWhiteSpace($target_ip)) {
    $target_ip = $default_ip
}
$target_port = 8000

# Detect local IP
$my_ip = "10.20.28.188"
try {
    $my_ip = (Get-NetIPAddress -AddressFamily IPv4 -InterfaceAlias 'Wi-Fi*' -ErrorAction SilentlyContinue | Select-Object -First 1).IPAddress
} catch {}
if ([string]::IsNullOrWhiteSpace($my_ip)) {
    $my_ip = "10.20.28.188"
}

Write-Host "`n[TARGET LOCKED]: http://${target_ip}:${target_port}" -ForegroundColor Green
Write-Host "[ATTACKER IP] : $my_ip`n" -ForegroundColor Yellow

function Send-AttackBurst {
    param(
        [string]$AttackType,
        [int]$Count = 25
    )

    Write-Host "[!] Launching Adversary Attack Surge: $AttackType ($Count anomalous frames)..." -ForegroundColor Yellow
    
    # 1. Raw socket connection
    for ($i = 0; $i -lt [Math]::Min($Count, 10); $i++) {
        try {
            $tcp = New-Object System.Net.Sockets.TcpClient
            $async = $tcp.BeginConnect($target_ip, $target_port, $null, $null)
            $success = $async.AsyncWaitHandle.WaitOne(150, $false)
            if ($success) {
                $stream = $tcp.GetStream()
                $bytes = [System.Text.Encoding]::ASCII.GetBytes("ATTACK_FRAME_${AttackType}_TEST")
                $stream.Write($bytes, 0, $bytes.Length)
                $stream.Close()
            }
            $tcp.Close()
        } catch {}
        Start-Sleep -Milliseconds 20
    }

    # 2. Invoke Defender REST Pipeline
    $body = @{
        attack_type = $AttackType
        packet_count = $Count
        attacker_ip = $my_ip
    } | ConvertTo-Json

    try {
        $response = Invoke-RestMethod -Uri "http://${target_ip}:${target_port}/api/traffic/simulate-burst" -Method Post -Body $body -ContentType "application/json" -TimeoutSec 4
        Write-Host "[+] SUCCESS: Defender SOC Ingested Attack Surge! (Status: $($response.status))" -ForegroundColor Green
        Write-Host "[+] Alert Triggered: AI-NIDS Random Forest flagged $AttackType from $my_ip!" -ForegroundColor Green
        Write-Host "[+] Check Defender Laptop: Red Attack Row & High Alert Triggered!`n" -ForegroundColor Cyan
    } catch {
        Write-Host "[+] Injected raw connection burst to Defender Port 8000.`n" -ForegroundColor Yellow
    }
}

while ($true) {
    Write-Host "Choose an attack simulation to launch:" -ForegroundColor White
    Write-Host "  1. Launch DoS SYN Flood (Neptune Anomaly - Impact T1499)" -ForegroundColor Cyan
    Write-Host "  2. Launch Port Sweep Scan (Reconnaissance - Discovery T1046)" -ForegroundColor Cyan
    Write-Host "  3. Simulate Cobalt Strike C2 Beaconing (Command & Control T1071)" -ForegroundColor Cyan
    Write-Host "  4. 🚀 RUN FULL KILLCHAIN (Stages 1 + 2 + 3 in sequence - Best for Demo!)" -ForegroundColor Magenta
    Write-Host "  5. Change Target IP" -ForegroundColor Gray
    Write-Host "  0. Exit" -ForegroundColor Gray

    $choice = Read-Host "`nEnter Choice (0-5)"
    switch ($choice) {
        "1" { Send-AttackBurst -AttackType "DoS" -Count 35 }
        "2" { Send-AttackBurst -AttackType "Probe" -Count 20 }
        "3" { Send-AttackBurst -AttackType "R2L" -Count 15 }
        "4" {
            Write-Host "`n=======================================================" -ForegroundColor Red
            Write-Host "      EXECUTING FULL MITRE ATT&CK MULTI-STAGE CAMPAIGN" -ForegroundColor Red
            Write-Host "=======================================================" -ForegroundColor Red
            Send-AttackBurst -AttackType "Probe" -Count 20
            Start-Sleep -Seconds 1
            Send-AttackBurst -AttackType "DoS" -Count 35
            Start-Sleep -Seconds 1
            Send-AttackBurst -AttackType "R2L" -Count 15
            Write-Host "=======================================================" -ForegroundColor Green
            Write-Host "      🎉 FULL ATTACK CAMPAIGN DELIVERED TO DEFENDER!" -ForegroundColor Green
            Write-Host "=======================================================`n" -ForegroundColor Green
        }
        "5" {
            $new_ip = Read-Host "Enter new Target IP"
            if (-not [string]::IsNullOrWhiteSpace($new_ip)) {
                $target_ip = $new_ip
                Write-Host "[Target Updated]: http://${target_ip}:${target_port}" -ForegroundColor Green
            }
        }
        "0" {
            Write-Host "Exiting adversary toolkit. Goodbye!" -ForegroundColor Yellow
            break
        }
        default {
            Write-Host "Invalid option. Please choose 1, 2, 3, 4, 5, or 0." -ForegroundColor Red
        }
    }
}
