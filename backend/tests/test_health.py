from fastapi.testclient import TestClient
from app.main import app
client=TestClient(app)
def test_health_endpoint_returns_ok():
    # Teste de contrato mínimo para proteger o endpoint contra regressões.
    response=client.get("/api/v1/health")
    assert response.status_code==200
    assert response.json()["status"]=="ok"
