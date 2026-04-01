from fastapi.testclient import TestClient

from main import app

client = TestClient(app)


def test_dashboard_routes():
    resp = client.get('/dashboard/revenue-vs-expenses?year=2024')
    assert resp.status_code == 200
    assert isinstance(resp.json(), list)

    resp = client.get('/dashboard/expenses-by-category?year=2024')
    assert resp.status_code == 200
    assert isinstance(resp.json(), list)

    resp = client.get('/dashboard/monthly-expenses-by-category?year=2024&month=6')
    assert resp.status_code == 200
    assert isinstance(resp.json(), list)

    resp = client.get('/dashboard/credit-card-bill?year=2024&month=6')
    assert resp.status_code == 200
    assert isinstance(resp.json(), list)

    resp = client.get('/dashboard/expense-list?year=2024&month=6')
    assert resp.status_code == 200
    assert isinstance(resp.json(), list)
