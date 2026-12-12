from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health_endpoint_returns_ok():
    response = client.get("/api/v1/health")

    assert response.status_code == 200
    assert response.json() == {
        "status": "ok",
        "service": "portal-cps-api",
    }


def test_root_endpoint_identifies_the_api():
    response = client.get("/")

    assert response.status_code == 200
    assert response.json()["name"] == "Portal CPS API"
    assert response.json()["status"] == "running"


def test_openapi_exposes_versioned_health_route():
    response = client.get("/openapi.json")

    assert response.status_code == 200
    assert "/api/v1/health" in response.json()["paths"]
