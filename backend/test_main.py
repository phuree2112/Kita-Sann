from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

def test_generate_feature():
    response = client.post(
        "/api/generate_feature",
        json={"description": "A fire attack"}
    )
    assert response.status_code == 200
    data = response.json()
    assert data["title"] == "Mocked Gemini Feature"
    assert data["actionType"] == "Action"
    assert "A fire attack" in data["description"]
