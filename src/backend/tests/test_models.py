"""
Machine learning model tests
"""

import pytest
from models.spoilage_predictor import SpoilagePredictor
from models.shelf_life_estimator import ShelfLifeEstimator


@pytest.fixture
def spoilage_predictor():
    """Create spoilage predictor instance"""
    return SpoilagePredictor()


@pytest.fixture
def shelf_life_estimator():
    """Create shelf life estimator instance"""
    return ShelfLifeEstimator()


def test_spoilage_predictor_initialization(spoilage_predictor):
    """Test spoilage predictor initialization"""
    assert spoilage_predictor is not None
    assert spoilage_predictor.models is not None
    assert len(spoilage_predictor.feature_names) > 0


def test_spoilage_prediction_fresh_food(spoilage_predictor):
    """Test prediction for fresh food"""
    features = {
        'food_category': 'Fruits',
        'item_name': 'apple',
        'storage_temp': 4.0,
        'storage_humidity': 65.0,
        'packaging_type': 'sealed',
        'days_stored': 1,
        'initial_quality': 100.0,
        'ph_level': 3.5,
        'moisture_content': 85.0,
        'oxygen_level': 21.0
    }
    
    result = spoilage_predictor.predict(features)
    
    assert 'spoilage_score' in result
    assert 'freshness_score' in result
    assert 'status' in result
    assert 'confidence' in result
    assert result['freshness_score'] > 70  # Fresh food should have high freshness
    assert result['status'] in ['Fresh', 'Good']


def test_spoilage_prediction_aged_food(spoilage_predictor):
    """Test prediction for aged food"""
    features = {
        'food_category': 'Meat',
        'item_name': 'chicken',
        'storage_temp': 8.0,  # Higher temperature
        'storage_humidity': 75.0,
        'packaging_type': 'open',  # Poor packaging
        'days_stored': 7,  # Stored for a week
        'initial_quality': 80.0,
        'ph_level': 6.5,
        'moisture_content': 70.0,
        'oxygen_level': 21.0
    }
    
    result = spoilage_predictor.predict(features)
    
    assert 'spoilage_score' in result
    assert 'freshness_score' in result
    assert result['spoilage_score'] > 30  # Should have some spoilage
    assert result['status'] in ['At Risk', 'Spoiled', 'Fair']


def test_spoilage_prediction_temperature_effect(spoilage_predictor):
    """Test temperature effect on spoilage"""
    base_features = {
        'food_category': 'Dairy',
        'item_name': 'milk',
        'storage_humidity': 65.0,
        'packaging_type': 'sealed',
        'days_stored': 3,
        'initial_quality': 100.0,
        'ph_level': 6.5,
        'moisture_content': 90.0,
        'oxygen_level': 21.0
    }
    
    # Test at low temperature
    features_cold = base_features.copy()
    features_cold['storage_temp'] = 2.0
    result_cold = spoilage_predictor.predict(features_cold)
    
    # Test at high temperature
    features_warm = base_features.copy()
    features_warm['storage_temp'] = 10.0
    result_warm = spoilage_predictor.predict(features_warm)
    
    # Warmer temperature should result in higher spoilage
    assert result_warm['spoilage_score'] > result_cold['spoilage_score']
    assert result_warm['freshness_score'] < result_cold['freshness_score']


def test_spoilage_prediction_packaging_effect(spoilage_predictor):
    """Test packaging effect on spoilage"""
    base_features = {
        'food_category': 'Vegetables',
        'item_name': 'lettuce',
        'storage_temp': 4.0,
        'storage_humidity': 65.0,
        'days_stored': 3,
        'initial_quality': 100.0,
        'ph_level': 6.0,
        'moisture_content': 95.0,
        'oxygen_level': 21.0
    }
    
    # Test with open packaging
    features_open = base_features.copy()
    features_open['packaging_type'] = 'open'
    result_open = spoilage_predictor.predict(features_open)
    
    # Test with vacuum packaging
    features_vacuum = base_features.copy()
    features_vacuum['packaging_type'] = 'vacuum'
    result_vacuum = spoilage_predictor.predict(features_vacuum)
    
    # Vacuum packaging should result in lower spoilage
    assert result_vacuum['spoilage_score'] < result_open['spoilage_score']
    assert result_vacuum['freshness_score'] > result_open['freshness_score']


def test_shelf_life_estimator_initialization(shelf_life_estimator):
    """Test shelf life estimator initialization"""
    assert shelf_life_estimator is not None
    assert len(shelf_life_estimator.base_shelf_life) > 0
    assert len(shelf_life_estimator.food_shelf_life) > 0


def test_shelf_life_estimation_fresh_food(shelf_life_estimator):
    """Test shelf life estimation for fresh food"""
    features = {
        'food_category': 'Fruits',
        'item_name': 'apple',
        'storage_temp': 4.0,
        'storage_humidity': 65.0,
        'packaging_type': 'sealed',
        'days_stored': 1,
        'initial_quality': 100.0
    }
    
    result = shelf_life_estimator.predict(features)
    
    assert 'days_remaining' in result
    assert 'total_shelf_life' in result
    assert 'expiry_date' in result
    assert 'growth_curve' in result
    assert 'quality_degradation' in result
    assert result['days_remaining'] > 0
    assert result['total_shelf_life'] > 0


def test_shelf_life_estimation_different_foods(shelf_life_estimator):
    """Test shelf life estimation for different food types"""
    base_features = {
        'storage_temp': 4.0,
        'storage_humidity': 65.0,
        'packaging_type': 'sealed',
        'days_stored': 1,
        'initial_quality': 100.0
    }
    
    # Test seafood (short shelf life)
    features_seafood = base_features.copy()
    features_seafood.update({'food_category': 'Seafood', 'item_name': 'fish'})
    result_seafood = shelf_life_estimator.predict(features_seafood)
    
    # Test dairy (medium shelf life)
    features_dairy = base_features.copy()
    features_dairy.update({'food_category': 'Dairy', 'item_name': 'milk'})
    result_dairy = shelf_life_estimator.predict(features_dairy)
    
    # Dairy should have longer shelf life than seafood
    assert result_dairy['total_shelf_life'] > result_seafood['total_shelf_life']


def test_shelf_life_growth_curve(shelf_life_estimator):
    """Test microbial growth curve generation"""
    features = {
        'food_category': 'Meat',
        'item_name': 'chicken',
        'storage_temp': 4.0,
        'storage_humidity': 65.0,
        'packaging_type': 'sealed',
        'days_stored': 2,
        'initial_quality': 100.0
    }
    
    result = shelf_life_estimator.predict(features)
    
    assert 'growth_curve' in result
    assert len(result['growth_curve']) > 0
    
    # Check growth curve properties
    for point in result['growth_curve']:
        assert 'day' in point
        assert 'microbial_load' in point
        assert 'is_safe' in point
        assert 'status' in point
        assert 0 <= point['microbial_load'] <= 100


def test_shelf_life_quality_degradation(shelf_life_estimator):
    """Test quality degradation curve"""
    features = {
        'food_category': 'Vegetables',
        'item_name': 'broccoli',
        'storage_temp': 4.0,
        'storage_humidity': 65.0,
        'packaging_type': 'sealed',
        'days_stored': 2,
        'initial_quality': 100.0
    }
    
    result = shelf_life_estimator.predict(features)
    
    assert 'quality_degradation' in result
    assert len(result['quality_degradation']) > 0
    
    # Quality should decrease over time
    qualities = [point['quality'] for point in result['quality_degradation']]
    assert qualities[0] > qualities[-1]  # First day > last day


def test_feature_importance_calculation(spoilage_predictor):
    """Test feature importance calculation"""
    features = {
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
    
    result = spoilage_predictor.predict(features)
    
    assert 'feature_importance' in result
    assert len(result['feature_importance']) > 0
    
    # Check feature importance properties
    total_importance = sum(f['importance'] for f in result['feature_importance'])
    assert 95 <= total_importance <= 105  # Should sum to ~100


def test_confidence_calculation(spoilage_predictor):
    """Test confidence score calculation"""
    # Normal conditions should have high confidence
    features_normal = {
        'food_category': 'Fruits',
        'item_name': 'apple',
        'storage_temp': 4.0,
        'storage_humidity': 65.0,
        'packaging_type': 'sealed',
        'days_stored': 3,
        'initial_quality': 100.0,
        'ph_level': 6.5,
        'moisture_content': 85.0,
        'oxygen_level': 21.0
    }
    
    result_normal = spoilage_predictor.predict(features_normal)
    
    # Extreme conditions should have lower confidence
    features_extreme = {
        'food_category': 'Fruits',
        'item_name': 'apple',
        'storage_temp': 30.0,  # Very high
        'storage_humidity': 95.0,  # Very high
        'packaging_type': 'open',
        'days_stored': 50,  # Very long
        'initial_quality': 50.0,
        'ph_level': 2.0,  # Very acidic
        'moisture_content': 10.0,
        'oxygen_level': 5.0
    }
    
    result_extreme = spoilage_predictor.predict(features_extreme)
    
    assert result_normal['confidence'] >= result_extreme['confidence']


if __name__ == '__main__':
    pytest.main([__file__, '-v'])
