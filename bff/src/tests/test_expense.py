from fastapi.testclient import TestClient

from main import app

client = TestClient(app)


def test_get_all_expenses():
    response = client.get('/expenses')
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)
    assert len(data) > 0


def test_get_expenses_by_year():
    response = client.get('/expenses?year=2025')
    assert response.status_code == 200
    data = response.json()
    assert all(item['ano'] == 2025 for item in data)


def test_get_expenses_by_year_month():
    text_year = 2025
    text_month = 1
    response = client.get(f'/expenses?year={text_year}&month={text_month}')
    assert response.status_code == 200
    data = response.json()
    assert all(item['ano'] == text_year and item['mes'] == text_month for item in data)


def test_expenses_by_year_path():
    response = client.get('/expenses/2024')
    assert response.status_code == 200
    data = response.json()
    assert all(item['ano'] == 2024 for item in data)


def test_expenses_by_year_month_path():
    response = client.get('/expenses/2024/6')
    assert response.status_code == 200
    data = response.json()
    assert all(item['ano'] == 2024 and item['mes'] == 6 for item in data)
