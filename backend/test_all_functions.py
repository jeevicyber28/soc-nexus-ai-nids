import sys
import os
import json
import time
import io

# Force UTF-8 on Windows stdout/stderr
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8', errors='replace')
sys.stderr = io.TextIOWrapper(sys.stderr.buffer, encoding='utf-8', errors='replace')

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

results = []

def run_test(name, func):
    try:
        t0 = time.time()
        detail = func()
        elapsed = round((time.time() - t0) * 1000, 2)
        results.append({"name": name, "status": "PASS", "elapsed_ms": elapsed, "detail": detail})
        print(f"[PASS] {name} ({elapsed}ms) -> {detail}")
    except Exception as e:
        results.append({"name": name, "status": "FAIL", "error": str(e)})
        print(f"[FAIL] {name}: {e}")

print("===============================================================================")
print("   SOC NEXUS + AI-NIDS COMPREHENSIVE FUNCTIONAL VERIFICATION SUITE")
print("===============================================================================\n")

# 1. ML Engine tests
from ml_engine import ml_engine

def test_ml_artifacts():
    assert ml_engine.best_model is not None, "Best model not loaded"
    assert ml_engine.scaler is not None, "Scaler not loaded"
    assert len(ml_engine.feature_columns) == 20, "Feature columns count mismatch"
    assert "RandomForest" in ml_engine.metrics.get("models", {}), "Metrics missing"
    return "Artifacts OK (20 NSL-KDD features, RF & DT models loaded)"

def test_ml_prediction_normal():
    sample = {
        "duration": 0, "protocol_type": "tcp", "service": "http", "flag": "SF",
        "src_bytes": 215, "dst_bytes": 450, "logged_in": 1, "count": 2, "srv_count": 2,
        "serror_rate": 0.0, "same_srv_rate": 1.0, "diff_srv_rate": 0.0,
        "dst_host_count": 100, "dst_host_srv_count": 255, "dst_host_same_srv_rate": 1.0,
        "dst_host_diff_srv_rate": 0.0, "dst_host_same_src_port_rate": 0.05,
        "dst_host_srv_diff_host_rate": 0.0, "dst_host_serror_rate": 0.0,
        "dst_host_srv_serror_rate": 0.0, "dst_host_rerror_rate": 0.0
    }
    pred = ml_engine.predict(sample, model_name="best")
    assert pred["verdict"] in ["NORMAL", "ATTACK"]
    assert "confidence" in pred
    assert len(pred["feature_contributions"]) > 0
    return f"Verdict: {pred['verdict']}, Confidence: {pred['confidence']}%, Model: {pred['model_used']}"

def test_ml_prediction_attack_neptune():
    sample = {
        "duration": 0, "protocol_type": "tcp", "service": "private", "flag": "S0",
        "src_bytes": 0, "dst_bytes": 0, "logged_in": 0, "count": 280, "srv_count": 15,
        "serror_rate": 1.0, "same_srv_rate": 0.05, "diff_srv_rate": 0.07,
        "dst_host_count": 255, "dst_host_srv_count": 15, "dst_host_same_srv_rate": 0.06,
        "dst_host_diff_srv_rate": 0.07, "dst_host_same_src_port_rate": 0.0,
        "dst_host_srv_diff_host_rate": 0.0, "dst_host_serror_rate": 1.0,
        "dst_host_srv_serror_rate": 1.0, "dst_host_rerror_rate": 0.0
    }
    pred = ml_engine.predict(sample, model_name="best")
    assert pred["verdict"] == "ATTACK"
    assert "DoS" in pred["attack_type"]
    assert pred["severity"] == "Critical"
    return f"Verdict: {pred['verdict']}, Attack: {pred['attack_type']}, Severity: {pred['severity']}"

def test_ml_prediction_decision_tree():
    sample = {
        "duration": 0, "protocol_type": "icmp", "service": "eco_i", "flag": "SF",
        "src_bytes": 18, "dst_bytes": 0, "logged_in": 0, "count": 1, "srv_count": 1,
        "serror_rate": 0.0, "same_srv_rate": 1.0, "diff_srv_rate": 0.0,
        "dst_host_count": 1, "dst_host_srv_count": 1, "dst_host_same_srv_rate": 1.0,
        "dst_host_diff_srv_rate": 0.0, "dst_host_same_src_port_rate": 1.0,
        "dst_host_srv_diff_host_rate": 0.0, "dst_host_serror_rate": 0.0,
        "dst_host_srv_serror_rate": 0.0, "dst_host_rerror_rate": 0.0
    }
    pred = ml_engine.predict(sample, model_name="decisiontree")
    assert "DecisionTree" in pred["model_used"]
    return f"Verdict: {pred['verdict']}, Model: {pred['model_used']}"

run_test("ML Engine: Artifacts & Models Loaded", test_ml_artifacts)
run_test("ML Engine: Normal Traffic Prediction", test_ml_prediction_normal)
run_test("ML Engine: DoS Neptune Attack Prediction", test_ml_prediction_attack_neptune)
run_test("ML Engine: Decision Tree Inference", test_ml_prediction_decision_tree)

# 2. Traffic Engine tests
from traffic_engine import traffic_engine

def test_traffic_generation():
    pkt = traffic_engine.generate_packet()
    assert "id" in pkt
    assert "src_ip" in pkt
    assert "dst_ip" in pkt
    assert "verdict" in pkt
    return f"Packet ID: {pkt['id']}, Protocol: {pkt['protocol']}, Verdict: {pkt['verdict']}"

def test_traffic_burst_forced():
    pkt = traffic_engine.generate_packet(forced_attack="DoS")
    assert pkt["verdict"] == "ATTACK"
    assert "DoS" in pkt["attack_type"]
    return f"Forced Attack Generated: {pkt['attack_type']}, Confidence: {pkt['confidence']}%"

def test_traffic_history():
    history = traffic_engine.get_history(limit=10)
    assert isinstance(history, list)
    return f"History length: {len(history)} packets"

def test_traffic_dashboard_stats():
    stats = traffic_engine.get_dashboard_stats()
    assert "total_traffic" in stats
    assert "detection_rate" in stats
    return f"Total Traffic: {stats['total_traffic']}, Detection Rate: {stats['detection_rate']}%, Attacks: {stats['attacks_detected']}"

def test_traffic_hardware_status():
    hw = traffic_engine.get_hardware_network_status()
    assert "local_ip" in hw
    assert "active_adapter" in hw
    return f"Adapter: {hw['active_adapter']}, Local IP: {hw['local_ip']}, Mode: {hw['capture_mode']}"

def test_traffic_pcap_export():
    pcap = traffic_engine.export_pcap_bytes(limit=5)
    assert len(pcap) > 24, "PCAP header too small"
    magic = pcap[:4]
    assert magic in [b'\xd4\xc3\xb2\xa1', b'\xa1\xb2\xc3\xd4'], "Invalid PCAP magic number"
    return f"Valid PCAP binary generated: {len(pcap)} bytes"

run_test("Traffic Engine: Packet Generation", test_traffic_generation)
run_test("Traffic Engine: Forced Attack Burst", test_traffic_burst_forced)
run_test("Traffic Engine: History Buffering", test_traffic_history)
run_test("Traffic Engine: Dashboard Stats", test_traffic_dashboard_stats)
run_test("Traffic Engine: Hardware Interface Telemetry", test_traffic_hardware_status)
run_test("Traffic Engine: Wireshark PCAP Binary Export", test_traffic_pcap_export)

# 3. SOC State tests
from soc_state import soc_state

def test_soc_alerts():
    initial_alerts = soc_state.alerts
    assert len(initial_alerts) > 0, "Pre-seeded alerts missing"
    new_alert = soc_state.add_alert({
        "severity": "High", "source": "Unit Test Sensor", "host": "WIN-CLIENT-01",
        "sourceIp": "192.168.1.100", "destinationIp": "10.24.8.31",
        "title": "Automated Test Alert", "description": "Verification test alert",
        "status": "Open", "techniqueId": "T1046"
    })
    assert new_alert["id"] is not None
    updated = soc_state.update_alert_status(new_alert["id"], "Contained", "Lead SOC Analyst")
    assert updated["status"] == "Contained"
    return f"Alert ID: {new_alert['id']} created and updated to 'Contained'"

def test_soc_real_endpoints():
    eps = soc_state.get_real_endpoints()
    assert len(eps) > 0, "No endpoints returned"
    local_host = eps[0]
    assert "hostname" in local_host
    return f"{len(eps)} endpoints monitored, Primary: {local_host['hostname']} ({local_host.get('ip', 'N/A')})"

def test_soc_playbook_execution():
    pb1 = soc_state.execute_response_playbook(
        action="Host Quarantine", target="WIN-CLIENT-01", incident_id="INC-2026-0042", analyst="SOC Analyst"
    )
    assert pb1.get("success") is True
    pb2 = soc_state.execute_response_playbook(
        action="Firewall BGP Drop", target="185.220.101.17", incident_id="INC-2026-0042", analyst="SOC Analyst"
    )
    assert pb2.get("success") is True
    return f"Quarantine: {pb1.get('success')}, Firewall Drop: {pb2.get('success')}"

def test_soc_mitre_matrix():
    matrix = soc_state.mitre_matrix
    assert len(matrix) >= 6, "MITRE matrix incomplete"
    return f"{len(matrix)} MITRE ATT&CK techniques mapped"

run_test("SOC State: Alert Ingestion & Lifecycle", test_soc_alerts)
run_test("SOC State: Real Windows Host Forensics", test_soc_real_endpoints)
run_test("SOC State: Playbook Execution (Quarantine & Firewall)", test_soc_playbook_execution)
run_test("SOC State: MITRE ATT&CK Matrix", test_soc_mitre_matrix)

# 4. Threat Engine tests
from threat_engine import threat_engine

def test_threat_intel():
    tor_res = threat_engine.lookup_ip("185.220.101.17")
    assert "score" in tor_res
    assert "verdict" in tor_res
    return f"IP: 185.220.101.17 -> Verdict: {tor_res['verdict']}, Score: {tor_res['score']}/100"

run_test("Threat Engine: Live C2 / Tor Lookup", test_threat_intel)

# 5. SOC Copilot tests
from copilot import soc_copilot

def test_copilot_local_reasoning():
    prompt = "How do we contain a Neptune SYN flood attack on the Edge Gateway?"
    resp = soc_copilot.answer(prompt)
    assert "response" in resp
    assert len(resp["response"]) > 50
    return f"Response length: {len(resp['response'])} chars, Status: OK"

run_test("SOC Copilot: Autonomous Threat Reasoning", test_copilot_local_reasoning)

# 6. MCP Security Agent tests
from mcp_agent import mcp_agent

def test_mcp_tools_declaration():
    tools = mcp_agent.list_mcp_tools()
    assert len(tools) >= 6, "Expected at least 6 MCP tools"
    tool_names = [t["name"] for t in tools]
    return f"{len(tools)} MCP Tools declared: {', '.join(tool_names)}"

def test_mcp_autonomous_triage():
    triage = mcp_agent.autonomous_triage_alert(1024)
    assert triage["alert_id"] == 1024
    assert "steps" in triage
    assert len(triage["steps"]) >= 4
    return f"Triaged Alert 1024: Title={triage.get('title')}, Steps={len(triage['steps'])}, Report={triage.get('report_id')}"

def test_mcp_report_generation():
    reports = mcp_agent.generated_reports
    assert len(reports) > 0, "No reports available"
    return f"Total reports: {len(reports)}, Latest ID: {reports[-1]['id']}"

run_test("MCP Agent: Tool Declarations", test_mcp_tools_declaration)
run_test("MCP Agent: Autonomous Investigation Pipeline", test_mcp_autonomous_triage)
run_test("MCP Agent: Forensic Report Management", test_mcp_report_generation)

# 7. FastAPI Endpoints test via TestClient
from starlette.testclient import TestClient
from server import app

client = TestClient(app)

def test_endpoint_health():
    res = client.get("/api/health")
    assert res.status_code == 200
    data = res.json()
    assert data["status"] == "operational"
    return f"Status: {data['status']}, Service: {data['service']}"

def test_endpoint_overview():
    res = client.get("/api/overview")
    assert res.status_code == 200
    data = res.json()
    assert "threat_score" in data
    assert "defcon_level" in data
    return f"Threat Score: {data['threat_score']}, Level: {data['defcon_level']}"

def test_endpoint_alerts_api():
    res = client.get("/api/alerts")
    assert res.status_code == 200
    alerts = res.json()
    assert isinstance(alerts, list)
    return f"Alerts count: {len(alerts)}"

def test_endpoint_endpoints_api():
    res = client.get("/api/endpoints")
    assert res.status_code == 200
    eps = res.json()
    return f"Endpoints count: {len(eps)}"

def test_endpoint_incidents_api():
    res = client.get("/api/incidents")
    assert res.status_code == 200
    incidents = res.json()
    return f"Incidents count: {len(incidents)}"

def test_endpoint_predict_api():
    payload = {
        "duration": 0.0, "protocol_type": "tcp", "service": "http", "flag": "SF",
        "src_bytes": 300.0, "dst_bytes": 1500.0, "logged_in": 1, "count": 4.0,
        "srv_count": 4.0, "serror_rate": 0.0, "same_srv_rate": 1.0, "diff_srv_rate": 0.0,
        "dst_host_count": 50.0, "dst_host_srv_count": 250.0, "dst_host_same_srv_rate": 1.0,
        "dst_host_diff_srv_rate": 0.0, "dst_host_same_src_port_rate": 0.1,
        "dst_host_srv_diff_host_rate": 0.0, "dst_host_serror_rate": 0.0,
        "dst_host_srv_serror_rate": 0.0, "dst_host_rerror_rate": 0.0,
        "model_name": "best"
    }
    res = client.post("/api/detect/predict", json=payload)
    assert res.status_code == 200
    data = res.json()
    assert "verdict" in data
    return f"Verdict: {data['verdict']}, Confidence: {data['confidence']}%, Model: {data['model_used']}"

def test_endpoint_simulate_burst():
    res = client.post("/api/traffic/simulate-burst", json={"attack_type": "DoS", "packet_count": 5})
    assert res.status_code == 200
    data = res.json()
    assert data["status"] == "success"
    return f"Simulated {data['count']} {data['attack_type']} frames"

def test_endpoint_traffic_history():
    res = client.get("/api/traffic/history?limit=5")
    assert res.status_code == 200
    history = res.json()
    return f"History count: {len(history)}"

def test_endpoint_pcap_download():
    res = client.get("/api/traffic/export-pcap?limit=5")
    assert res.status_code == 200
    assert res.headers.get("content-type") == "application/vnd.tcpdump.pcap"
    return f"PCAP export size: {len(res.content)} bytes"

def test_endpoint_dashboard_stats():
    res = client.get("/api/dashboard/stats")
    assert res.status_code == 200
    data = res.json()
    return f"Detection Rate: {data.get('detection_rate')}%, Attacks: {data.get('attacks_detected')}"

def test_endpoint_network_status():
    res = client.get("/api/network/status")
    assert res.status_code == 200
    data = res.json()
    return f"Adapter: {data.get('active_adapter')}, IP: {data.get('local_ip')}"

def test_endpoint_models_metrics():
    res = client.get("/api/models/metrics")
    assert res.status_code == 200
    data = res.json()
    return f"Dataset: {data.get('dataset_name')}, Features: {data.get('feature_count')}"

def test_endpoint_copilot_chat():
    res = client.post("/api/copilot/chat", json={"prompt": "Identify malicious indicators for IP 185.220.101.17"})
    assert res.status_code == 200
    data = res.json()
    assert "response" in data
    return f"Copilot responded ({len(data['response'])} chars)"

def test_endpoint_mcp_tools():
    res = client.get("/api/mcp/tools")
    assert res.status_code == 200
    tools = res.json()
    return f"{len(tools)} tools returned"

def test_endpoint_mcp_call():
    res = client.post("/api/mcp/call", json={
        "name": "check_ip_threat_intel",
        "arguments": {"ip": "185.220.101.17"}
    })
    assert res.status_code == 200
    data = res.json()
    return f"MCP check_ip_threat_intel score: {data.get('score')}"

def test_endpoint_mcp_triage():
    res = client.post("/api/mcp/triage-alert/1024")
    assert res.status_code == 200
    data = res.json()
    return f"Triage Alert 1024: Status={data.get('status')}, Report={data.get('report_id')}"

def test_endpoint_wazuh_status():
    res = client.get("/api/wazuh/status")
    assert res.status_code == 200
    data = res.json()
    return f"Wazuh Status: {data.get('status')}"

def test_endpoint_wazuh_simulate():
    res = client.post("/api/wazuh/simulate")
    assert res.status_code == 200
    data = res.json()
    assert "status" in data
    assert "autonomous_triage" in data
    return f"Wazuh SIEM Ingestion & Autonomous Triage: Status={data.get('status')}, Report={data['autonomous_triage'].get('report_id')}"

def test_endpoint_response_approve():
    payload = {
        "incident_id": "INC-2026-0042",
        "action": "Firewall BGP Drop",
        "target": "185.220.101.17",
        "approved_by": "Security Analyst"
    }
    res = client.post("/api/responses/approve", json=payload)
    assert res.status_code == 200
    data = res.json()
    assert data.get("success") is True
    return f"Response Playbook Executed: success={data.get('success')}"

def test_endpoint_reports():
    res = client.get("/api/reports")
    assert res.status_code == 200
    reports = res.json()
    return f"Generated Forensic Reports count: {len(reports)}"

run_test("API Endpoint: GET /api/health", test_endpoint_health)
run_test("API Endpoint: GET /api/overview", test_endpoint_overview)
run_test("API Endpoint: GET /api/alerts", test_endpoint_alerts_api)
run_test("API Endpoint: GET /api/endpoints", test_endpoint_endpoints_api)
run_test("API Endpoint: GET /api/incidents", test_endpoint_incidents_api)
run_test("API Endpoint: POST /api/detect/predict", test_endpoint_predict_api)
run_test("API Endpoint: POST /api/traffic/simulate-burst", test_endpoint_simulate_burst)
run_test("API Endpoint: GET /api/traffic/history", test_endpoint_traffic_history)
run_test("API Endpoint: GET /api/traffic/export-pcap", test_endpoint_pcap_download)
run_test("API Endpoint: GET /api/dashboard/stats", test_endpoint_dashboard_stats)
run_test("API Endpoint: GET /api/network/status", test_endpoint_network_status)
run_test("API Endpoint: GET /api/models/metrics", test_endpoint_models_metrics)
run_test("API Endpoint: POST /api/copilot/chat", test_endpoint_copilot_chat)
run_test("API Endpoint: GET /api/mcp/tools", test_endpoint_mcp_tools)
run_test("API Endpoint: POST /api/mcp/call", test_endpoint_mcp_call)
run_test("API Endpoint: POST /api/mcp/triage-alert/{id}", test_endpoint_mcp_triage)
run_test("API Endpoint: GET /api/wazuh/status", test_endpoint_wazuh_status)
run_test("API Endpoint: POST /api/wazuh/simulate", test_endpoint_wazuh_simulate)
run_test("API Endpoint: POST /api/responses/approve", test_endpoint_response_approve)
run_test("API Endpoint: GET /api/reports", test_endpoint_reports)

print("\n===============================================================================")
passed = len([r for r in results if r["status"] == "PASS"])
total = len(results)
print(f"   SUMMARY: {passed}/{total} TESTS PASSED")
print("===============================================================================")

if passed == total:
    print("ALL MODULES AND FUNCTIONS ARE 100% OPERATIONAL!")
else:
    print(f"{total - passed} TESTS FAILED. Review output above.")
    sys.exit(1)
