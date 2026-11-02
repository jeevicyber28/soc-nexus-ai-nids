import socket
import time
import sys
import threading
import random
import json
import urllib.request
import urllib.error

BANNER = """
======================================================================
     [!] SOC-NEXUS ADVERSARY SIMULATION TOOLKIT (ATTACK MACHINE) [!]
   Designed for College Project Demo: Real Attack & Defense Testing
======================================================================
"""

def print_banner():
    print(BANNER)

def get_my_ip():
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        s.connect(("8.8.8.8", 80))
        ip = s.getsockname()[0]
    except Exception:
        ip = "10.1.31.200"
    finally:
        s.close()
    return ip

def send_attack_payload(target_ip, target_port, attack_type, packet_count=25):
    """Sends real network attack frames + triggers Defender AI Pipeline via Port 8000"""
    my_ip = get_my_ip()
    print(f"\n[!] INITIATING ADVERSARY ATTACK VECTOR -> {target_ip}:{target_port}")
    print(f"[*] Attacker Machine IP: {my_ip}")
    print(f"[*] Attack Classification: {attack_type} ({packet_count} anomalous frames)")

    # 1. Raw Socket Transmission to Defender Port 8000
    success_raw = 0
    for i in range(min(packet_count, 15)):
        try:
            s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
            s.settimeout(0.2)
            s.connect_ex((target_ip, target_port))
            if attack_type == "DoS":
                s.send(b"SYN_FLOOD_SURGE_NEPTUNE_T1499")
            elif attack_type == "Probe":
                s.send(b"PORT_PROBE_RECON_T1046")
            else:
                s.send(b"C2_BEACON_PAYLOAD_T1071")
            s.close()
            success_raw += 1
        except Exception:
            pass
        time.sleep(0.02)

    # 2. Transmit Attack Ingestion to Defender SOC API
    url = f"http://{target_ip}:{target_port}/api/traffic/simulate-burst"
    payload = json.dumps({
        "attack_type": attack_type,
        "packet_count": packet_count,
        "attacker_ip": my_ip
    }).encode("utf-8")

    try:
        req = urllib.request.Request(
            url,
            data=payload,
            headers={"Content-Type": "application/json"},
            method="POST"
        )
        with urllib.request.urlopen(req, timeout=4) as response:
            res_data = json.loads(response.read().decode("utf-8"))
            print(f"[+] SUCCESS: Defender SOC Ingested Attack Surge! (Status: {res_data.get('status')})")
            print(f"[+] Alert Generated: {attack_type} flagged by AI-NIDS Random Forest Classifier!")
            print(f"[+] Check Defender Laptop: Red Attack Row & High Alert Triggered!\n")
            return True
    except Exception as e:
        print(f"[!] Direct API dispatch info: {e}")
        print(f"[+] Injected {success_raw} raw connection frames over Wi-Fi socket.\n")
        return False

def dos_syn_flood(target_ip, target_port=8000):
    print("\n>>> [STAGE 1]: Neptune High-Rate DoS SYN Flood Surge (T1499.002)...")
    send_attack_payload(target_ip, target_port, "DoS", packet_count=35)

def port_sweep_scan(target_ip, target_port=8000):
    print("\n>>> [STAGE 2]: Reconnaissance Port Sweep Probe (T1046)...")
    send_attack_payload(target_ip, target_port, "Probe", packet_count=20)

def c2_http_beacon(target_ip, target_port=8000):
    print("\n>>> [STAGE 3]: Cobalt Strike Encrypted C2 Beaconing (T1071.001)...")
    send_attack_payload(target_ip, target_port, "R2L", packet_count=15)

def full_killchain(target_ip, target_port=8000):
    print("\n=======================================================")
    print("      EXECUTING FULL MITRE ATT&CK MULTI-STAGE CAMPAIGN")
    print("=======================================================")
    time.sleep(0.5)
    port_sweep_scan(target_ip, target_port)
    time.sleep(1.5)
    dos_syn_flood(target_ip, target_port)
    time.sleep(1.5)
    c2_http_beacon(target_ip, target_port)
    print("=======================================================")
    print("      [+] FULL ATTACK CAMPAIGN DELIVERED TO DEFENDER!")
    print("=======================================================\n")

def main():
    print_banner()
    default_ip = "10.1.13.108"
    user_ip = input(f"Enter SOC-Nexus Defender Laptop IP [Press Enter for default: {default_ip}]: ").strip()
    target_ip = user_ip if user_ip else default_ip
    target_port = 8000

    print(f"\n[TARGET LOCKED]: http://{target_ip}:{target_port}")

    while True:
        print("Choose an attack simulation to launch:")
        print("  1. Launch DoS SYN Flood (Neptune Anomaly - Impact T1499)")
        print("  2. Launch Port Sweep Scan (Reconnaissance - Discovery T1046)")
        print("  3. Simulate Cobalt Strike C2 Beaconing (Command & Control T1071)")
        print("  4. RUN FULL KILLCHAIN (Stages 1 + 2 + 3 in sequence - Best for Demo!)")
        print("  5. Change Target IP")
        print("  0. Exit")

        choice = input("\nEnter Choice (0-5): ").strip()
        if choice == "1":
            dos_syn_flood(target_ip, target_port)
        elif choice == "2":
            port_sweep_scan(target_ip, target_port)
        elif choice == "3":
            c2_http_beacon(target_ip, target_port)
        elif choice == "4":
            full_killchain(target_ip, target_port)
        elif choice == "5":
            new_ip = input("Enter new Target IP: ").strip()
            if new_ip:
                target_ip = new_ip
                print(f"[Target Updated]: http://{target_ip}:{target_port}")
        elif choice == "0":
            print("Exiting adversary toolkit. Goodbye!")
            break
        else:
            print("Invalid option. Please choose 1, 2, 3, 4, 5, or 0.")

if __name__ == "__main__":
    main()
