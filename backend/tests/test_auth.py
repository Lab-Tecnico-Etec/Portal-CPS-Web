from fastapi import Depends, FastAPI
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.auth import router as auth_router
from app.database import Base, get_db
from app.models import User
from app.security import hash_password, require_roles

engine = create_engine(
    "sqlite://",
    connect_args={"check_same_thread": False},
    poolclass=StaticPool,
)
TestingSession = sessionmaker(bind=engine, autoflush=False, autocommit=False)
Base.metadata.create_all(bind=engine)


def override_get_db():
    db = TestingSession()
    try:
        yield db
    finally:
        db.close()


auth_app = FastAPI()
auth_app.include_router(auth_router)


@auth_app.get("/admin")
def admin_only(user: User = Depends(require_roles("admin"))):
    return {"email": user.email}


auth_app.dependency_overrides[get_db] = override_get_db
client = TestClient(auth_app)


def setup_function():
    Base.metadata.drop_all(bind=engine)
    Base.metadata.create_all(bind=engine)
    with TestingSession() as db:
        db.add_all([
            User(email="admin@example.test", password_hash=hash_password("Senha-de-teste-123"), role="admin"),
            User(email="reader@example.test", password_hash=hash_password("Senha-de-teste-123"), role="reader"),
        ])
        db.commit()


def test_login_returns_short_lived_access_token(monkeypatch):
    monkeypatch.setenv("JWT_SECRET_KEY", "test-secret-that-is-long-enough-for-hs256")
    response = client.post(
        "/api/v1/auth/login",
        json={"email": "ADMIN@example.test", "password": "Senha-de-teste-123"},
    )
    assert response.status_code == 200
    assert response.json()["token_type"] == "bearer"
    assert response.json()["expires_in"] == 1200


def test_login_rejects_invalid_credentials():
    response = client.post(
        "/api/v1/auth/login",
        json={"email": "admin@example.test", "password": "incorreta"},
    )
    assert response.status_code == 401


def test_me_requires_authentication():
    response = client.get("/api/v1/auth/me")
    assert response.status_code == 401


def test_me_returns_current_user(monkeypatch):
    monkeypatch.setenv("JWT_SECRET_KEY", "test-secret-that-is-long-enough-for-hs256")
    login = client.post(
        "/api/v1/auth/login",
        json={"email": "admin@example.test", "password": "Senha-de-teste-123"},
    )
    token = login.json()["access_token"]
    response = client.get(
        "/api/v1/auth/me", headers={"Authorization": f"Bearer {token}"}
    )
    assert response.status_code == 200
    assert response.json()["role"] == "admin"


def test_reader_cannot_access_admin_endpoint(monkeypatch):
    monkeypatch.setenv("JWT_SECRET_KEY", "test-secret-that-is-long-enough-for-hs256")
    login = client.post(
        "/api/v1/auth/login",
        json={"email": "reader@example.test", "password": "Senha-de-teste-123"},
    )
    token = login.json()["access_token"]
    response = client.get("/admin", headers={"Authorization": f"Bearer {token}"})
    assert response.status_code == 403
