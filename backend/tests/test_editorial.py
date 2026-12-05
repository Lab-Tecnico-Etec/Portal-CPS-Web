from fastapi import Depends, FastAPI
from fastapi.testclient import TestClient
from sqlalchemy import create_engine, select
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.auth import router as auth_router
from app.database import Base, get_db
from app.editorial import router as editorial_router
from app.models import Project, User
from app.security import hash_password

engine = create_engine(
    "sqlite://",
    connect_args={"check_same_thread": False},
    poolclass=StaticPool,
)
TestingSession = sessionmaker(bind=engine, autoflush=False, autocommit=False)


def override_get_db():
    db = TestingSession()
    try:
        yield db
    finally:
        db.close()


app_under_test = FastAPI()
app_under_test.include_router(auth_router)
app_under_test.include_router(editorial_router)


@app_under_test.get("/public/projects")
def public_projects(db=Depends(get_db)):
    return db.scalars(select(Project).where(Project.status == "published")).all()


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


def token_for(role: str, monkeypatch) -> str:
    monkeypatch.setenv("JWT_SECRET_KEY", "test-secret-that-is-long-enough-for-hs256")
    response = client.post(
        "/api/v1/auth/login",
        json={"email": f"{role}@example.com", "password": "Senha-de-teste-123"},
    )
    assert response.status_code == 200
    return response.json()["access_token"]


def test_editorial_workflow_keeps_drafts_private(monkeypatch):
    editor_token = token_for("editor", monkeypatch)
    reviewer_token = token_for("reviewer", monkeypatch)

    created = client.post(
        "/api/v1/editorial/projects",
        headers={"Authorization": f"Bearer {editor_token}"},
        json={
            "slug": "projeto-teste",
            "title": "Projeto de teste",
            "summary": "Resumo demonstrativo para validar o fluxo editorial.",
            "description": "Conteúdo de teste.",
            "authors": "Equipe fictícia",
        },
    )
    assert created.status_code == 201
    project_id = created.json()["id"]
    assert created.json()["status"] == "draft"
    assert client.get("/public/projects").json() == []

    submitted = client.post(
        f"/api/v1/editorial/projects/{project_id}/submit",
        headers={"Authorization": f"Bearer {editor_token}"},
    )
    assert submitted.status_code == 200
    assert submitted.json()["status"] == "in_review"
    assert client.get("/public/projects").json() == []

    published = client.post(
        f"/api/v1/editorial/projects/{project_id}/publish",
        headers={"Authorization": f"Bearer {reviewer_token}"},
    )
    assert published.status_code == 200
    assert published.json()["status"] == "published"
    assert len(client.get("/public/projects").json()) == 1


def test_reader_cannot_access_editorial_routes(monkeypatch):
    reader_token = token_for("reader", monkeypatch)
    response = client.get(
        "/api/v1/editorial/projects",
        headers={"Authorization": f"Bearer {reader_token}"},
    )
    assert response.status_code == 403


def test_audit_log_records_editorial_transitions(monkeypatch):
    editor_token = token_for("editor", monkeypatch)
    admin_token = token_for("admin", monkeypatch)
    created = client.post(
        "/api/v1/editorial/projects",
        headers={"Authorization": f"Bearer {editor_token}"},
        json={
            "slug": "projeto-auditavel",
            "title": "Projeto auditável",
            "summary": "Resumo de teste para registrar ações editoriais.",
        },
    )
    project_id = created.json()["id"]
    client.post(
        f"/api/v1/editorial/projects/{project_id}/submit",
        headers={"Authorization": f"Bearer {editor_token}"},
    )
    response = client.get(
        "/api/v1/editorial/audit",
        headers={"Authorization": f"Bearer {admin_token}"},
    )
    assert response.status_code == 200
    assert [row["action"] for row in response.json()] == [
        "submitted_for_review",
        "created",
    ]
