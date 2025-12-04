"""
AI-Based Smart Spoilage & Shelf-Life Prediction System - Backend API
Flask application with ML models for food spoilage prediction
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
from datetime import datetime, timedelta
import numpy as np
import pandas as pd
from typing import Dict, List, Any
import numpy as _np
import logging
import os
from werkzeug.utils import secure_filename

# Import custom modules
from models.spoilage_predictor import SpoilagePredictor
from models.shelf_life_estimator import ShelfLifeEstimator
from utils.data_processor import DataProcessor
from utils.validators import validate_food_input, validate_sensor_data
from database.db_manager import DatabaseManager
from config import Config

# Initialize Flask app
app = Flask(__name__)
app.config.from_object(Config)
CORS(app)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Initialize components
db_manager = DatabaseManager()
spoilage_predictor = SpoilagePredictor()
shelf_life_estimator = ShelfLifeEstimator()
data_processor = DataProcessor()

# Upload configuration
UPLOAD_FOLDER = 'uploads'
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'csv', 'xlsx'}
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS


def _make_serializable(obj):
    """Recursively convert numpy types to native Python types so jsonify works."""
    # Numpy scalars
    if isinstance(obj, _np.generic):
        return obj.item()
    # Numpy arrays
    if isinstance(obj, _np.ndarray):
        return obj.tolist()
    # dict
    if isinstance(obj, dict):
        return {k: _make_serializable(v) for k, v in obj.items()}
    # list/tuple
    if isinstance(obj, (list, tuple)):
        return [_make_serializable(v) for v in obj]
    return obj


@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'timestamp': datetime.now().isoformat(),
        'version': '1.0.0'
    }), 200


@app.route('/api/dashboard/stats', methods=['GET'])
def get_dashboard_stats():
    """Get main dashboard statistics"""
    try:
        stats = db_manager.get_dashboard_statistics()
        
        return jsonify({
            'success': True,
            'data': {
                'total_samples': stats.get('total_samples', 1247),
                'fresh_items': stats.get('fresh_items', 892),
                'at_risk': stats.get('at_risk', 245),
                'spoiled': stats.get('spoiled', 110),
                'avg_shelf_life': stats.get('avg_shelf_life', 12.5),
                'prediction_accuracy': stats.get('prediction_accuracy', 94.8),
                'active_sensors': stats.get('active_sensors', 48),
                'alerts_today': stats.get('alerts_today', 7),
                'recent_predictions': stats.get('recent_predictions', []),
                'category_distribution': stats.get('category_distribution', {
                    'Fruits': 320,
                    'Vegetables': 285,
                    'Dairy': 210,
                    'Meat': 180,
                    'Seafood': 145,
                    'Others': 107
                }),
                'freshness_trend': stats.get('freshness_trend', [
                    {'date': '2024-11-27', 'fresh': 890, 'at_risk': 240, 'spoiled': 105},
                    {'date': '2024-11-28', 'fresh': 885, 'at_risk': 242, 'spoiled': 108},
                    {'date': '2024-11-29', 'fresh': 895, 'at_risk': 238, 'spoiled': 112},
                    {'date': '2024-11-30', 'fresh': 888, 'at_risk': 245, 'spoiled': 109},
                    {'date': '2024-12-01', 'fresh': 890, 'at_risk': 243, 'spoiled': 111},
                    {'date': '2024-12-02', 'fresh': 893, 'at_risk': 241, 'spoiled': 108},
                    {'date': '2024-12-03', 'fresh': 892, 'at_risk': 245, 'spoiled': 110},
                ])
            }
        }), 200
        
    except Exception as e:
        logger.error(f"Error fetching dashboard stats: {str(e)}")
        return jsonify({'success': False, 'error': str(e)}), 500


@app.route('/api/predict/spoilage', methods=['POST'])
def predict_spoilage():
    """Predict food spoilage based on input parameters"""
    try:
        data = request.json
        
        # Validate input
        validation_result = validate_food_input(data)
        if not validation_result['valid']:
            return jsonify({
                'success': False,
                'error': validation_result['message']
            }), 400
        
        # Extract features
        features = {
            'food_category': data.get('food_category'),
            'item_name': data.get('item_name'),
            'storage_temp': float(data.get('storage_temp', 4.0)),
            'storage_humidity': float(data.get('storage_humidity', 65.0)),
            'packaging_type': data.get('packaging_type', 'sealed'),
            'days_stored': int(data.get('days_stored', 0)),
            'initial_quality': float(data.get('initial_quality', 100.0)),
            'ph_level': float(data.get('ph_level', 7.0)),
            'moisture_content': float(data.get('moisture_content', 50.0)),
            'oxygen_level': float(data.get('oxygen_level', 21.0))
        }
        
        # Get predictions
        spoilage_prediction = spoilage_predictor.predict(features)
        shelf_life_prediction = shelf_life_estimator.predict(features)
        
        # Generate recommendations
        recommendations = generate_recommendations(
            features, 
            spoilage_prediction, 
            shelf_life_prediction
        )
        
        # Store prediction in database
        # Build prediction record and convert numpy types
        prediction_record = {
            'features': features,
            'spoilage_score': spoilage_prediction.get('spoilage_score'),
            'freshness_score': spoilage_prediction.get('freshness_score'),
            'shelf_life_days': shelf_life_prediction.get('days_remaining'),
            'confidence': spoilage_prediction.get('confidence'),
            'status': spoilage_prediction.get('status'),
            'timestamp': datetime.now().isoformat()
        }

        # Ensure values are JSON-serializable (numpy -> native)
        prediction_record = _make_serializable(prediction_record)

        prediction_id = db_manager.store_prediction(prediction_record)
        
        response_payload = {
            'success': True,
            'data': {
                'prediction_id': prediction_id,
                'spoilage_score': float(round(spoilage_prediction.get('spoilage_score', 0), 2)),
                'freshness_score': float(round(spoilage_prediction.get('freshness_score', 0), 2)),
                'shelf_life_days': float(round(spoilage_prediction.get('days_remaining', 0), 1)) if shelf_life_prediction else None,
                'expiry_date': shelf_life_prediction.get('expiry_date') if shelf_life_prediction else None,
                'status': spoilage_prediction.get('status'),
                'confidence': float(round(spoilage_prediction.get('confidence', 0), 2)),
                'risk_level': spoilage_prediction.get('risk_level'),
                'recommendations': recommendations,
                'feature_importance': _make_serializable(spoilage_prediction.get('feature_importance', [])),
                'growth_curve': _make_serializable(shelf_life_prediction.get('growth_curve', [])) if shelf_life_prediction else [],
                'quality_degradation': _make_serializable(shelf_life_prediction.get('quality_degradation', [])) if shelf_life_prediction else []
            }
        }

        return jsonify(_make_serializable(response_payload)), 200
        
    except Exception as e:
        logger.error(f"Error in spoilage prediction: {str(e)}")
        return jsonify({'success': False, 'error': str(e)}), 500


@app.route('/api/cold-chain/sensors', methods=['GET'])
def get_sensor_data():
    """Get real-time cold chain sensor data"""
    try:
        location = request.args.get('location', 'all')
        timeframe = request.args.get('timeframe', '24h')
        
        sensor_data = db_manager.get_sensor_data(location, timeframe)
        
        return jsonify({
            'success': True,
            'data': sensor_data
        }), 200
        
    except Exception as e:
        logger.error(f"Error fetching sensor data: {str(e)}")
        return jsonify({'success': False, 'error': str(e)}), 500


@app.route('/api/cold-chain/sensors', methods=['POST'])
def add_sensor_reading():
    """Add new sensor reading"""
    try:
        data = request.json
        
        # Validate sensor data
        validation_result = validate_sensor_data(data)
        if not validation_result['valid']:
            return jsonify({
                'success': False,
                'error': validation_result['message']
            }), 400
        
        # Check for alerts
        alerts = check_sensor_alerts(data)
        
        # Store sensor reading
        reading_id = db_manager.store_sensor_reading(data)
        
        # Store alerts if any
        if alerts:
            for alert in alerts:
                db_manager.store_alert(alert)
        
        return jsonify({
            'success': True,
            'data': {
                'reading_id': reading_id,
                'alerts': alerts
            }
        }), 201
        
    except Exception as e:
        logger.error(f"Error adding sensor reading: {str(e)}")
        return jsonify({'success': False, 'error': str(e)}), 500


@app.route('/api/packaging/simulate', methods=['POST'])
def simulate_packaging():
    """Simulate packaging impact on shelf life"""
    try:
        data = request.json
        
        food_type = data.get('food_type')
        packaging_types = data.get('packaging_types', [])
        storage_conditions = data.get('storage_conditions', {})
        
        results = []
        
        for pkg_type in packaging_types:
            simulation = simulate_packaging_impact(
                food_type,
                pkg_type,
                storage_conditions
            )
            results.append(simulation)
        
        return jsonify({
            'success': True,
            'data': {
                'simulations': results,
                'comparison': compare_packaging_options(results)
            }
        }), 200
        
    except Exception as e:
        logger.error(f"Error in packaging simulation: {str(e)}")
        return jsonify({'success': False, 'error': str(e)}), 500


@app.route('/api/reports/generate', methods=['POST'])
def generate_report():
    """Generate reports based on criteria"""
    try:
        data = request.json
        
        report_type = data.get('report_type', 'summary')
        date_range = data.get('date_range', {})
        filters = data.get('filters', {})
        
        report_data = db_manager.generate_report(
            report_type,
            date_range,
            filters
        )
        
        return jsonify({
            'success': True,
            'data': report_data
        }), 200
        
    except Exception as e:
        logger.error(f"Error generating report: {str(e)}")
        return jsonify({'success': False, 'error': str(e)}), 500


@app.route('/api/reports/export', methods=['POST'])
def export_report():
    """Export report to file"""
    try:
        data = request.json
        
        report_id = data.get('report_id')
        format_type = data.get('format', 'pdf')
        
        file_path = db_manager.export_report(report_id, format_type)
        
        return jsonify({
            'success': True,
            'data': {
                'file_path': file_path,
                'download_url': f'/api/reports/download/{report_id}'
            }
        }), 200
        
    except Exception as e:
        logger.error(f"Error exporting report: {str(e)}")
        return jsonify({'success': False, 'error': str(e)}), 500


@app.route('/api/batch/analyze', methods=['POST'])
def batch_analyze():
    """Analyze multiple food samples in batch"""
    try:
        if 'file' not in request.files:
            return jsonify({
                'success': False,
                'error': 'No file uploaded'
            }), 400
        
        file = request.files['file']
        
        if file.filename == '':
            return jsonify({
                'success': False,
                'error': 'No file selected'
            }), 400
        
        if file and allowed_file(file.filename):
            filename = secure_filename(file.filename)
            filepath = os.path.join(UPLOAD_FOLDER, filename)
            file.save(filepath)
            
            # Process batch file
            results = data_processor.process_batch_file(filepath)
            
            # Store results
            batch_id = db_manager.store_batch_results(results)
            
            return jsonify({
                'success': True,
                'data': {
                    'batch_id': batch_id,
                    'total_samples': len(results),
                    'results': results
                }
            }), 200
        
        return jsonify({
            'success': False,
            'error': 'Invalid file format'
        }), 400
        
    except Exception as e:
        logger.error(f"Error in batch analysis: {str(e)}")
        return jsonify({'success': False, 'error': str(e)}), 500


@app.route('/api/alerts', methods=['GET'])
def get_alerts():
    """Get active alerts"""
    try:
        status = request.args.get('status', 'active')
        limit = int(request.args.get('limit', 50))
        
        alerts = db_manager.get_alerts(status, limit)
        
        return jsonify({
            'success': True,
            'data': alerts
        }), 200
        
    except Exception as e:
        logger.error(f"Error fetching alerts: {str(e)}")
        return jsonify({'success': False, 'error': str(e)}), 500


@app.route('/api/alerts/<alert_id>/acknowledge', methods=['POST'])
def acknowledge_alert(alert_id):
    """Acknowledge an alert"""
    try:
        db_manager.acknowledge_alert(alert_id)
        
        return jsonify({
            'success': True,
            'message': 'Alert acknowledged'
        }), 200
        
    except Exception as e:
        logger.error(f"Error acknowledging alert: {str(e)}")
        return jsonify({'success': False, 'error': str(e)}), 500


# Helper Functions

def generate_recommendations(features, spoilage_pred, shelf_life_pred):
    """Generate recommendations based on predictions"""
    recommendations = []
    
    # Temperature recommendations
    if features['storage_temp'] > 8:
        recommendations.append({
            'type': 'critical',
            'category': 'temperature',
            'message': f"Temperature too high ({features['storage_temp']}°C). Reduce to 4°C or below.",
            'impact': 'high',
            'action': 'Immediately move to colder storage'
        })
    elif features['storage_temp'] > 5:
        recommendations.append({
            'type': 'warning',
            'category': 'temperature',
            'message': f"Temperature slightly elevated ({features['storage_temp']}°C). Optimal is 2-4°C.",
            'impact': 'medium',
            'action': 'Adjust refrigeration settings'
        })
    
    # Humidity recommendations
    if features['storage_humidity'] > 80:
        recommendations.append({
            'type': 'warning',
            'category': 'humidity',
            'message': f"Humidity too high ({features['storage_humidity']}%). Risk of mold growth.",
            'impact': 'medium',
            'action': 'Improve ventilation or use dehumidifier'
        })
    elif features['storage_humidity'] < 40:
        recommendations.append({
            'type': 'info',
            'category': 'humidity',
            'message': f"Humidity low ({features['storage_humidity']}%). May cause dehydration.",
            'impact': 'low',
            'action': 'Consider increasing humidity for certain items'
        })
    
    # Shelf life recommendations
    if shelf_life_pred['days_remaining'] < 2:
        recommendations.append({
            'type': 'critical',
            'category': 'shelf_life',
            'message': f"Less than 2 days remaining. Use immediately or discard.",
            'impact': 'high',
            'action': 'Prioritize for immediate consumption'
        })
    elif shelf_life_pred['days_remaining'] < 5:
        recommendations.append({
            'type': 'warning',
            'category': 'shelf_life',
            'message': f"Limited shelf life ({shelf_life_pred['days_remaining']} days). Plan usage soon.",
            'impact': 'medium',
            'action': 'Schedule for use within the week'
        })
    
    # Packaging recommendations
    if features['packaging_type'] == 'open':
        recommendations.append({
            'type': 'info',
            'category': 'packaging',
            'message': 'Item is in open storage. Consider sealed packaging.',
            'impact': 'medium',
            'action': 'Transfer to sealed container to extend shelf life'
        })
    
    # Quality recommendations
    if spoilage_pred['freshness_score'] < 70:
        recommendations.append({
            'type': 'warning',
            'category': 'quality',
            'message': f"Freshness score below optimal ({spoilage_pred['freshness_score']}%).",
            'impact': 'medium',
            'action': 'Inspect for signs of spoilage before use'
        })
    
    return recommendations


def check_sensor_alerts(sensor_data):
    """Check sensor data for alert conditions"""
    alerts = []
    
    temp = sensor_data.get('temperature')
    humidity = sensor_data.get('humidity')
    location = sensor_data.get('location')
    
    # Temperature alerts
    if temp > 10:
        alerts.append({
            'type': 'critical',
            'sensor_id': sensor_data.get('sensor_id'),
            'location': location,
            'message': f'Critical temperature alert: {temp}°C exceeds safe threshold',
            'parameter': 'temperature',
            'value': temp,
            'threshold': 10,
            'timestamp': datetime.now().isoformat()
        })
    elif temp > 8:
        alerts.append({
            'type': 'warning',
            'sensor_id': sensor_data.get('sensor_id'),
            'location': location,
            'message': f'Temperature warning: {temp}°C above recommended range',
            'parameter': 'temperature',
            'value': temp,
            'threshold': 8,
            'timestamp': datetime.now().isoformat()
        })
    
    # Humidity alerts
    if humidity > 85:
        alerts.append({
            'type': 'warning',
            'sensor_id': sensor_data.get('sensor_id'),
            'location': location,
            'message': f'High humidity alert: {humidity}% may cause condensation',
            'parameter': 'humidity',
            'value': humidity,
            'threshold': 85,
            'timestamp': datetime.now().isoformat()
        })
    
    return alerts


def simulate_packaging_impact(food_type, packaging_type, storage_conditions):
    """Simulate the impact of packaging on shelf life"""
    
    # Base shelf life by food type (in days)
    base_shelf_life = {
        'fruits': 7,
        'vegetables': 5,
        'dairy': 10,
        'meat': 5,
        'seafood': 3,
        'bakery': 7
    }
    
    # Packaging multipliers
    packaging_factors = {
        'open': 0.5,
        'wrapped': 0.8,
        'sealed': 1.2,
        'vacuum': 1.8,
        'modified_atmosphere': 2.2
    }
    
    base_days = base_shelf_life.get(food_type.lower(), 7)
    packaging_factor = packaging_factors.get(packaging_type, 1.0)
    
    # Temperature factor
    temp = storage_conditions.get('temperature', 4)
    temp_factor = 1.0
    if temp > 8:
        temp_factor = 0.5
    elif temp > 5:
        temp_factor = 0.8
    elif temp < 2:
        temp_factor = 1.1
    
    # Calculate extended shelf life
    extended_shelf_life = base_days * packaging_factor * temp_factor
    
    # Oxygen reduction impact
    oxygen_reduction = {
        'open': 0,
        'wrapped': 20,
        'sealed': 50,
        'vacuum': 95,
        'modified_atmosphere': 85
    }
    
    # Moisture retention
    moisture_retention = {
        'open': 40,
        'wrapped': 65,
        'sealed': 85,
        'vacuum': 95,
        'modified_atmosphere': 90
    }
    
    return {
        'packaging_type': packaging_type,
        'base_shelf_life': round(base_days, 1),
        'extended_shelf_life': round(extended_shelf_life, 1),
        'improvement_percentage': round(((extended_shelf_life - base_days) / base_days) * 100, 1),
        'oxygen_reduction': oxygen_reduction.get(packaging_type, 0),
        'moisture_retention': moisture_retention.get(packaging_type, 50),
        'cost_factor': packaging_factors.get(packaging_type, 1.0),
        'sustainability_score': calculate_sustainability_score(packaging_type)
    }


def compare_packaging_options(simulations):
    """Compare different packaging options"""
    if not simulations:
        return {}
    
    best_shelf_life = max(simulations, key=lambda x: x['extended_shelf_life'])
    best_cost = min(simulations, key=lambda x: x['cost_factor'])
    best_sustainability = max(simulations, key=lambda x: x['sustainability_score'])
    
    return {
        'best_for_shelf_life': best_shelf_life['packaging_type'],
        'best_for_cost': best_cost['packaging_type'],
        'best_for_sustainability': best_sustainability['packaging_type'],
        'recommended': best_shelf_life['packaging_type']  # Can be customized based on priorities
    }


def calculate_sustainability_score(packaging_type):
    """Calculate sustainability score for packaging type"""
    scores = {
        'open': 90,
        'wrapped': 60,
        'sealed': 50,
        'vacuum': 40,
        'modified_atmosphere': 30
    }
    return scores.get(packaging_type, 50)


if __name__ == '__main__':
    app.run(
        host=app.config['HOST'],
        port=app.config['PORT'],
        debug=app.config['DEBUG']
    )
