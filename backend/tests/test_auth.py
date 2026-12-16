import ast
from pathlib import Path
import sys

import pytest

BACKEND_DIR = Path(__file__).resolve().parent.parent
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from auth import (  # noqa: E402
    DEFAULT_ALLOWED_ORIGINS,
    extract_presented_token,
    get_allowed_origins,
    is_authorized_request,
)


def test_allowed_origins_defaults_and_override(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.delenv("SOC_NEXUS_ALLOWED_ORIGINS", raising=False)
    assert get_allowed_origins() == DEFAULT_ALLOWED_ORIGINS

    monkeypatch.setenv(
        "SOC_NEXUS_ALLOWED_ORIGINS",
        " https://soc.example.com , http://127.0.0.1:5173 , ",
    )
    assert get_allowed_origins() == ["https://soc.example.com", "http://127.0.0.1:5173"]


def test_extract_and_verify_api_tokens(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.delenv("SOC_NEXUS_API_TOKEN", raising=False)
    assert is_authorized_request() is True

    monkeypatch.setenv("SOC_NEXUS_API_TOKEN", "top-secret-token")
    assert extract_presented_token(authorization="Bearer my-token") == "my-token"
    assert extract_presented_token(x_api_key="alt-key") == "alt-key"

    assert is_authorized_request() is False
    assert is_authorized_request(authorization="Bearer wrong") is False
    assert is_authorized_request(authorization="Bearer top-secret-token") is True
    assert is_authorized_request(x_api_key="top-secret-token") is True


def test_server_and_auth_parse_cleanly() -> None:
    for filename in ("auth.py", "server.py"):
        source = (BACKEND_DIR / filename).read_text(encoding="utf-8")
        ast.parse(source, filename=filename)
