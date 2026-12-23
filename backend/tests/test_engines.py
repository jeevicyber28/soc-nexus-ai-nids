import ast
import os
import sys
from pathlib import Path

import pytest

BACKEND_DIR = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(BACKEND_DIR))
os.environ.setdefault("SOC_NEXUS_OFFLINE", "1")

from copilot import SOCCopilot  # noqa: E402
from mcp_agent import MCPSecurityAgent  # noqa: E402
from ml_engine import MLEngine  # noqa: E402
from soc_state import SOCState  # noqa: E402
from threat_engine import ThreatIntelligenceEngine  # noqa: E402
from traffic_engine import TrafficEngine  # noqa: E402


def test_threat_engine_preserves_ipv6_and_handles_invalid_inputs():
    engine = ThreatIntelligenceEngine()
    ipv6_res = engine.lookup_ip("2606:4700:4700::1111")
    assert ipv6_res["indicator"] == "2606:4700:4700::1111"
    assert ipv6_res["verdict"] == "Unflagged"

    bracketed = engine.lookup_ip("[::1]:8443")
    assert bracketed["indicator"] == "::1"
    assert bracketed["verdict"] == "Localhost"

    priv = engine.lookup_ip("10.24.8.31:443")
    assert priv["indicator"] == "10.24.8.31"
    assert priv["verdict"] == "Internal Host"

    empty = engine.lookup_ip("   ")
    assert empty["verdict"] == "Invalid"

    malformed_bracket = engine.lookup_ip("[::1")
    assert malformed_bracket["verdict"] == "Invalid"
    assert engine.lookup_ip("[bad:ip]")["verdict"] == "Invalid"


def test_mcp_agent_recognizes_full_rfc1918_and_loopback_ranges():
    agent = MCPSecurityAgent()
    for internal_ip in ["172.16.0.1", "172.24.10.5", "172.31.255.1", "127.0.0.1", "::1"]:
        res = agent.tool_check_ip_threat_intel(internal_ip)
        assert res["verdict"] == "Internal Clean"

    missing = agent.autonomous_triage_alert(999999)
    assert missing["error"] == "Alert not found"


def test_soc_state_alert_defaults_and_status_validation():
    state = SOCState()
    created = state.add_alert({"sourceIp": "198.51.100.1"})
    assert created["status"] == "Open"
    assert created["severity"] == "Medium"
    assert created["title"] == "Security Alert"

    updated = state.update_alert_status(created["id"], "Contained", "CI Test")
    assert updated is not None and updated["status"] == "Contained"

    with pytest.raises(ValueError):
        state.update_alert_status(created["id"], "BogusStatus")

    assert state.update_alert_status(999999, "Resolved") is None


def test_traffic_engine_caps_injected_history_and_handles_bounds():
    engine = TrafficEngine()
    for _ in range(5):
        pkt = engine.generate_packet(forced_attack="DoS", attacker_ip="203.0.113.9")
        assert pkt["verdict"] == "ATTACK"

    history = engine.get_history(limit=0)
    assert len(history) == 1

    pcap = engine.export_pcap_bytes(limit=2)
    assert len(pcap) > 24
    assert pcap[:4] in (b"\xd4\xc3\xb2\xa1", b"\xa1\xb2\xc3\xd4")


def test_ml_engine_heuristic_and_copilot_validation():
    ml = MLEngine()
    normal = ml.predict({"count": 2, "serror_rate": 0.0, "flag": "SF"})
    assert normal["verdict"] in ("NORMAL", "ATTACK")

    dos = ml._heuristic_predict({"count": 300, "serror_rate": 0.95, "flag": "S0"})
    assert dos["verdict"] == "ATTACK"
    assert "DoS" in dos["attack_type"]

    copilot = SOCCopilot()
    empty_resp = copilot.answer("   ")
    assert empty_resp["engine"] == "Input Validation"
    with pytest.raises(ValueError):
        copilot.set_api_key("   ")


def test_server_module_compiles_cleanly_without_syntax_errors():
    server_src = (BACKEND_DIR / "server.py").read_text(encoding="utf-8")
    ast.parse(server_src)
    assert "os.path.realpath" in server_src
