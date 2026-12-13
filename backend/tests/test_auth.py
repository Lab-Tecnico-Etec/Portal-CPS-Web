import pytest
from app.core.config import settings

@pytest.fixture(autouse=True)
def auth_secret(monkeypatch):
    monkeypatch.setattr(settings, "jwt_secret_key", "test-only-secret-with-sufficient-length")

def test_register_login_and_read_current_user(client):
    registration = client.post("/api/v1/auth/register", json={
        "name": "Pessoa Teste",
        "email": "pessoa@example.com",
        "password": "senha-segura-123",
    })
    assert registration.status_code == 201
    body = registration.json()
    assert body["user"]["email"] == "pessoa@example.com"
    assert body["access_token"]
    assert "password_hash" not in body["user"]

    duplicate = client.post("/api/v1/auth/register", json={
        "name": "Pessoa Teste",
        "email": "PESSOA@example.com",
        "password": "senha-segura-123",
    })
    assert duplicate.status_code == 409

    login = client.post("/api/v1/auth/login", json={
        "email": "pessoa@example.com",
        "password": "senha-segura-123",
    })
    assert login.status_code == 200
    token = login.json()["access_token"]

    profile = client.get("/api/v1/auth/me", headers={"Authorization": f"Bearer {token}"})
    assert profile.status_code == 200
    assert profile.json()["name"] == "Pessoa Teste"

def test_login_rejects_invalid_password(client):
    client.post("/api/v1/auth/register", json={
        "name": "Pessoa Teste",
        "email": "pessoa@example.com",
        "password": "senha-segura-123",
    })
    response = client.post("/api/v1/auth/login", json={
        "email": "pessoa@example.com",
        "password": "senha-incorreta",
    })
    assert response.status_code == 401


def test_login_rejects_invalid_token(client):
    response = client.get(
        "/api/v1/auth/me",
        headers={"Authorization": "Bearer token-invalido"},
    )
    assert response.status_code == 401


def test_login_rejects_oversized_password(client):
    response = client.post("/api/v1/auth/login", json={
        "email": "pessoa@example.com",
        "password": "x" * 129,
    })
    assert response.status_code == 422


def test_registration_requires_strong_jwt_secret(client, monkeypatch):
    monkeypatch.setattr(settings, "jwt_secret_key", "short-secret")
    response = client.post("/api/v1/auth/register", json={
        "name": "Pessoa Teste",
        "email": "pessoa@example.com",
        "password": "senha-segura-123",
    })
    assert response.status_code == 503


def test_current_user_requires_bearer_token(client):
    response = client.get("/api/v1/auth/me")
    assert response.status_code == 401
    assert response.headers.get("www-authenticate") == "Bearer"
