from fastapi import FastAPI
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.auth import router as auth_router
from app.database import Base, get_db
from app.editorial_collections import router as collections_router
from app.models import User
from app.security import hash_password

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
app_under_test.include_router(auth_router)
app_under_test.include_router(collections_router)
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

def test_editor_can_create_all_public_content_types_as_drafts(monkeypatch):
    token = token_for("editor", monkeypatch)
    headers = {"Authorization": f"Bearer {token}"}
    cases = [
        ("units", {"slug": "etec-demonstracao", "name": "Etec demonstrativa", "city": "São Paulo"}),
        ("courses", {"slug": "curso-demo", "name": "Curso demonstrativo", "area": "Tecnologia", "modality": "Presencial"}),
        ("events", {"slug": "feira-demonstrativa", "title": "Feira demonstrativa", "summary": "Evento fictício para teste editorial."}),
        ("opportunities", {"slug": "bolsa-demonstrativa", "title": "Bolsa demonstrativa", "summary": "Oportunidade fictícia para teste editorial."}),
    ]
    for collection, payload in cases:
        response = client.post(f"/api/v1/editorial/collections/{collection}", headers=headers, json=payload)
        assert response.status_code == 201
        assert response.json()["status"] == "draft"

def test_review_and_publish_collection_record(monkeypatch):
    editor = token_for("editor", monkeypatch)
    reviewer = token_for("reviewer", monkeypatch)
    created = client.post(
        "/api/v1/editorial/collections/events",
        headers={"Authorization": f"Bearer {editor}"},
        json={"slug": "mostra-teste", "title": "Mostra teste", "summary": "Evento demonstrativo para validar revisão."},
    )
    record_id = created.json()["id"]
    submitted = client.post(
        f"/api/v1/editorial/collections/events/{record_id}/submit",
        headers={"Authorization": f"Bearer {editor}"},
    )
    assert submitted.json()["status"] == "in_review"
    published = client.post(
        f"/api/v1/editorial/collections/events/{record_id}/publish",
        headers={"Authorization": f"Bearer {reviewer}"},
    )
    assert published.json()["status"] == "published"

def test_reader_cannot_create_editorial_collection(monkeypatch):
    reader = token_for("reader", monkeypatch)
    response = client.post(
        "/api/v1/editorial/collections/units",
        headers={"Authorization": f"Bearer {reader}"},
        json={"slug": "unidade-teste", "name": "Unidade teste"},
    )
    assert response.status_code == 403

def test_unknown_collection_is_rejected(monkeypatch):
    editor = token_for("editor", monkeypatch)
    response = client.get(
        "/api/v1/editorial/collections/not-real",
        headers={"Authorization": f"Bearer {editor}"},
    )
    assert response.status_code == 404
