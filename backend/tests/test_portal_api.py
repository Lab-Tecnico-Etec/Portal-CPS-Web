from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool
from fastapi.testclient import TestClient

from app.database import Base, get_db
from app.main import app
from app.seed import seed_demo_data

engine = create_engine("sqlite://", connect_args={"check_same_thread": False}, poolclass=StaticPool)
TestingSession = sessionmaker(bind=engine, autoflush=False, autocommit=False)
Base.metadata.create_all(bind=engine)


def override_get_db():
    db = TestingSession()
    try:
        seed_demo_data(db)
        yield db
    finally:
        db.close()


app.dependency_overrides[get_db] = override_get_db
client = TestClient(app)


def test_projects_endpoint_returns_demo_projects():
    response = client.get("/api/v1/projects")
    assert response.status_code == 200
    assert len(response.json()) >= 1
    assert response.json()[0]["is_demo"] is True


def test_project_detail_returns_404_for_unknown_slug():
    response = client.get("/api/v1/projects/slug-inexistente")
    assert response.status_code == 404


def test_units_events_and_opportunities_endpoints():
    for endpoint in ("/api/v1/units", "/api/v1/events", "/api/v1/opportunities"):
        response = client.get(endpoint)
        assert response.status_code == 200
        assert len(response.json()) >= 1
