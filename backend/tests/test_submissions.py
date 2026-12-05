from fastapi import FastAPI
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.auth import router as auth_router
from app.database import Base, get_db
from app.models import User
from app.security import hash_password
from app.rate_limit import limiter
from app.submissions import router as submissions_router

engine = create_engine("sqlite://", connect_args={"check_same_thread": False}, poolclass=StaticPool)
TestingSession = sessionmaker(bind=engine, autoflush=False, autocommit=False)
Base.metadata.create_all(bind=engine)

def override_get_db():
    db = TestingSession()
    try:
        yield db
    finally:
        db.close()

app_under_test = FastAPI()
app_under_test.state.limiter = limiter
app_under_test.include_router(auth_router)
app_under_test.include_router(submissions_router)
app_under_test.dependency_overrides[get_db] = override_get_db
client = TestClient(app_under_test)

def setup_function():
    Base.metadata.drop_all(bind=engine)
    Base.metadata.create_all(bind=engine)
    with TestingSession() as db:
        db.add_all([
            User(email=f"{role}@example.com", password_hash=hash_password("Senha-de-teste-123"), role=role)
            for role in ("admin", "editor", "reviewer", "reader")
        ])
        db.commit()

def token_for(role, monkeypatch):
    monkeypatch.setenv("JWT_SECRET_KEY", "test-secret-that-is-long-enough-for-hs256")
    response = client.post("/api/v1/auth/login", json={
        "email": f"{role}@example.com", "password": "Senha-de-teste-123"
    })
    assert response.status_code == 200
    return response.json()["access_token"]

def test_submission_requires_consent():
    response = client.post("/api/v1/submissions", json={
        "kind": "project",
        "title": "Projeto enviado",
        "summary": "Descrição longa suficiente para atender aos requisitos mínimos do formulário.",
        "submitter_name": "Pessoa de teste",
        "contact_email": "pessoa@example.com",
        "consent": False,
    })
    assert response.status_code == 422

def test_submission_is_moderated_and_can_be_withdrawn():
    response = client.post("/api/v1/submissions", json={
        "kind": "memorial",
        "title": "Memória de projeto",
        "summary": "Relato de demonstração enviado para revisão editorial.",
        "submitter_name": "Pessoa de teste",
        "contact_email": "pessoa@example.com",
        "consent": True,
        "consent_scope": "Autorizo análise editorial deste relato para o Memorial.",
    })
    assert response.status_code == 201
    data = response.json()
    assert data["status"] == "pending"
    withdrawal = client.delete("/api/v1/submissions/withdraw/" + data["withdrawal_token"])
    assert withdrawal.status_code == 200
    assert withdrawal.json()["status"] == "withdrawn"

def test_only_editorial_roles_can_list_submissions(monkeypatch):
    reader = token_for("reader", monkeypatch)
    response = client.get(
        "/api/v1/editorial/submissions",
        headers={"Authorization": f"Bearer {reader}"},
    )
    assert response.status_code == 403

def test_reviewer_can_approve_without_publishing(monkeypatch):
    reviewer = token_for("reviewer", monkeypatch)
    submission = client.post("/api/v1/submissions", json={
        "kind": "event",
        "title": "Evento demonstrativo",
        "summary": "Proposta fictícia de evento para testar moderação e fluxo editorial.",
        "submitter_name": "Pessoa de teste",
        "contact_email": "pessoa@example.com",
        "consent": True,
    }).json()
    response = client.post(
        f"/api/v1/editorial/submissions/{submission['id']}/approve",
        headers={"Authorization": f"Bearer {reviewer}"},
    )
    assert response.status_code == 200
    assert response.json()["status"] == "accepted_for_editorial"
