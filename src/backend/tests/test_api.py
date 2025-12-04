"""
API endpoint tests
"""

import pytest
import json
from app import app


@pytest.fixture
def client():
    """Create test client"""
    app.config['TESTING'] = True
    with app.test_client() as client:
        yield client


def test_health_check(client):
    """Test health check endpoint"""
    response = client.get('/api/health')
    assert response.status_code == 200
    data = json.loads(response.data)
    assert data['status'] == 'healthy'
    assert 'timestamp' in data
    assert 'version' in data


def test_dashboard_stats(client):
    """Test dashboard statistics endpoint"""
    response = client.get('/api/dashboard/stats')
    assert response.status_code == 200
    data = json.loads(response.data)
    assert data['success'] is True
    assert 'data' in data
    assert 'total_samples' in data['data']
    assert 'fresh_items' in data['data']
    assert 'at_risk' in data['data']
    assert 'spoiled' in data['data']


def test_predict_spoilage_success(client):
    """Test successful spoilage prediction"""
    payload = {
        'food_category': 'Fruits',
        'item_name': 'apple',
        'storage_temp': 4.0,
        'storage_humidity': 65.0,
        'packaging_type': 'sealed',
        'days_stored': 3,
        'initial_quality': 100.0,
        'ph_level': 3.5,
        'moisture_content': 85.0,
        'oxygen_level': 21.0
    }
    
    response = client.post(
        '/api/predict/spoilage',
        data=json.dumps(payload),
        content_type='application/json'
    )
    
    assert response.status_code == 200
    data = json.loads(response.data)
    assert data['success'] is True
    assert 'data' in data
    assert 'spoilage_score' in data['data']
    assert 'freshness_score' in data['data']
    assert 'shelf_life_days' in data['data']
    assert 'confidence' in data['data']


def test_predict_spoilage_missing_fields(client):
    """Test spoilage prediction with missing fields"""
    payload = {
        'storage_temp': 4.0
    }
    
    response = client.post(
        '/api/predict/spoilage',
        data=json.dumps(payload),
        content_type='application/json'
    )
    
    assert response.status_code == 400
    data = json.loads(response.data)
    assert data['success'] is False
    assert 'error' in data


def test_predict_spoilage_invalid_temp(client):
    """Test spoilage prediction with invalid temperature"""
    payload = {
        'food_category': 'Fruits',
        'item_name': 'apple',
        'storage_temp': 100.0,  # Invalid temperature
        'storage_humidity': 65.0
    }
    
    response = client.post(
        '/api/predict/spoilage',
        data=json.dumps(payload),
        content_type='application/json'
    )
    
    assert response.status_code == 400


def test_sensor_data_get(client):
    """Test getting sensor data"""
    response = client.get('/api/cold-chain/sensors?location=all&timeframe=24h')
    assert response.status_code == 200
    data = json.loads(response.data)
    assert data['success'] is True
    assert 'data' in data


def test_sensor_data_post_success(client):
    """Test adding sensor reading"""
    payload = {
        'sensor_id': 'TEST_SENSOR_001',
        'location': 'Test Location',
        'temperature': 5.0,
        'humidity': 70.0,
        'timestamp': '2024-12-03T10:00:00'
    }
    
    response = client.post(
        '/api/cold-chain/sensors',
        data=json.dumps(payload),
        content_type='application/json'
    )
    
    assert response.status_code == 201
    data = json.loads(response.data)
    assert data['success'] is True


def test_sensor_data_post_missing_fields(client):
    """Test adding sensor reading with missing fields"""
    payload = {
        'temperature': 5.0
    }
    
    response = client.post(
        '/api/cold-chain/sensors',
        data=json.dumps(payload),
        content_type='application/json'
    )
    
    assert response.status_code == 400


def test_packaging_simulation(client):
    """Test packaging simulation"""
    payload = {
        'food_type': 'fruits',
        'packaging_types': ['sealed', 'vacuum'],
        'storage_conditions': {
            'temperature': 4.0,
            'humidity': 65.0
        }
    }
    
    response = client.post(
        '/api/packaging/simulate',
        data=json.dumps(payload),
        content_type='application/json'
    )
    
    assert response.status_code == 200
    data = json.loads(response.data)
    assert data['success'] is True
    assert 'data' in data
    assert 'simulations' in data['data']
    assert 'comparison' in data['data']


def test_generate_report(client):
    """Test report generation"""
    payload = {
        'report_type': 'summary',
        'date_range': {
            'start_date': '2024-11-01',
            'end_date': '2024-12-03'
        },
        'filters': {}
    }
    
    response = client.post(
        '/api/reports/generate',
        data=json.dumps(payload),
        content_type='application/json'
    )
    
    assert response.status_code == 200
    data = json.loads(response.data)
    assert data['success'] is True
    assert 'data' in data


def test_get_alerts(client):
    """Test getting alerts"""
    response = client.get('/api/alerts?status=active&limit=10')
    assert response.status_code == 200
    data = json.loads(response.data)
    assert data['success'] is True
    assert 'data' in data


def test_cors_headers(client):
    """Test CORS headers"""
    response = client.get('/api/health')
    assert 'Access-Control-Allow-Origin' in response.headers


if __name__ == '__main__':
    pytest.main([__file__, '-v'])
