"""Environment-driven API authentication and CORS helpers for SOC Nexus."""

from __future__ import annotations

import hmac
import os
from typing import Optional

DEFAULT_ALLOWED_ORIGINS = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]


def get_api_token() -> str:
    """Return the configured SOC_NEXUS_API_TOKEN or empty string when unset."""
    return os.environ.get("SOC_NEXUS_API_TOKEN", "").strip()


def get_allowed_origins() -> list[str]:
    """Return CORS origins from SOC_NEXUS_ALLOWED_ORIGINS or safe localhost defaults."""
    raw = os.environ.get("SOC_NEXUS_ALLOWED_ORIGINS", "")
    parsed = [origin.strip() for origin in raw.split(",") if origin.strip()]
    return parsed if parsed else list(DEFAULT_ALLOWED_ORIGINS)


def extract_presented_token(
    authorization: Optional[str] = None,
    x_api_key: Optional[str] = None,
) -> Optional[str]:
    """Extract token from Authorization Bearer header or X-API-Key header."""
    if authorization:
        scheme, _, token = authorization.strip().partition(" ")
        if scheme.lower() == "bearer" and token.strip():
            return token.strip()
    if x_api_key and x_api_key.strip():
        return x_api_key.strip()
    return None


def is_authorized_request(
    authorization: Optional[str] = None,
    x_api_key: Optional[str] = None,
    configured_token: Optional[str] = None,
) -> bool:
    """Validate API credentials when a token is configured."""
    expected = get_api_token() if configured_token is None else configured_token.strip()
    if not expected:
        return True
    presented = extract_presented_token(authorization=authorization, x_api_key=x_api_key)
    if not presented:
        return False
    return hmac.compare_digest(presented, expected)
