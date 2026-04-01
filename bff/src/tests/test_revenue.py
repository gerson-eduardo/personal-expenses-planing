from fastapi.testclient import TestClient

from main import app

client = TestClient(app)


def test_health_check():
    response = client.get('/health')
    assert response.status_code == 200
    assert response.json() == {'status': 'ok'}


def test_get_all_revenue():
    response = client.get('/revenue')
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)
    assert len(data) > 0


def test_get_revenue_by_year():
    response = client.get('/revenue?year=2023')
    assert response.status_code == 200
    data = response.json()
    assert all(item['ano'] == 2023 for item in data)


def test_get_revenue_by_year_month():
    response = client.get('/revenue?year=2023&month=8')
    assert response.status_code == 200
    data = response.json()
    assert all(item['ano'] == 2023 and item['mes'] == 8 for item in data)


def test_get_revenue_by_year_path():
    response = client.get('/revenue/2024')
    assert response.status_code == 200
    data = response.json()
    assert all(item['ano'] == 2024 for item in data)


def test_get_revenue_by_year_month_path():
    response = client.get('/revenue/2024/6')
    assert response.status_code == 200
    data = response.json()
    assert all(item['ano'] == 2024 and item['mes'] == 6 for item in data)
