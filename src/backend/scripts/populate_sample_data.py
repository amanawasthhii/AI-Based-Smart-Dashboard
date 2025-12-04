#!/usr/bin/env python3
"""
Populate database with sample data for testing and demonstration
"""

import sys
import os
from pathlib import Path

# Add parent directory to path
backend_dir = Path(__file__).parent.parent
sys.path.insert(0, str(backend_dir))

from datetime import datetime, timedelta
import random
from database.db_manager import DatabaseManager
from models.spoilage_predictor import SpoilagePredictor
from models.shelf_life_estimator import ShelfLifeEstimator

# Initialize components
db = DatabaseManager()
spoilage_predictor = SpoilagePredictor()
shelf_life_estimator = ShelfLifeEstimator()

# Sample data
FOOD_CATEGORIES = {
    'Fruits': ['apple', 'banana', 'orange', 'strawberry', 'mango', 'grape', 'watermelon'],
    'Vegetables': ['lettuce', 'tomato', 'carrot', 'broccoli', 'cucumber', 'onion', 'potato'],
    'Dairy': ['milk', 'cheese', 'yogurt', 'butter', 'cream'],
    'Meat': ['chicken', 'beef', 'pork', 'lamb', 'ground meat'],
    'Seafood': ['salmon', 'shrimp', 'crab', 'tuna', 'lobster'],
    'Bakery': ['bread', 'croissant', 'cake', 'cookies', 'muffin']
}

PACKAGING_TYPES = ['open', 'wrapped', 'sealed', 'vacuum', 'modified_atmosphere']

LOCATIONS = [
    'Cold Storage A',
    'Cold Storage B',
    'Refrigerator 1',
    'Refrigerator 2',
    'Freezer 1',
    'Display Case 1',
    'Display Case 2',
    'Warehouse Section A',
    'Warehouse Section B'
]


def generate_predictions(count=100):
    """Generate sample prediction data"""
    print(f"Generating {count} sample predictions...")
    
    for i in range(count):
        # Random food item
        category = random.choice(list(FOOD_CATEGORIES.keys()))
        item_name = random.choice(FOOD_CATEGORIES[category])
        
        # Random storage conditions
        features = {
            'food_category': category,
            'item_name': item_name,
            'storage_temp': round(random.uniform(0, 10), 1),
            'storage_humidity': round(random.uniform(40, 90), 1),
            'packaging_type': random.choice(PACKAGING_TYPES),
            'days_stored': random.randint(0, 20),
            'initial_quality': round(random.uniform(70, 100), 1),
            'ph_level': round(random.uniform(3.0, 8.0), 1),
            'moisture_content': round(random.uniform(10, 95), 1),
            'oxygen_level': round(random.uniform(0.5, 21), 1)
        }
        
        # Get predictions
        spoilage_pred = spoilage_predictor.predict(features)
        shelf_life_pred = shelf_life_estimator.predict(features)
        
        # Create timestamp (spread over last 30 days)
        days_ago = random.randint(0, 30)
        timestamp = (datetime.now() - timedelta(days=days_ago)).isoformat()
        
        # Store prediction
        prediction = {
            'features': features,
            'spoilage_score': spoilage_pred['spoilage_score'],
            'freshness_score': spoilage_pred['freshness_score'],
            'shelf_life_days': shelf_life_pred['days_remaining'],
            'confidence': spoilage_pred['confidence'],
            'status': spoilage_pred['status'],
            'timestamp': timestamp
        }
        
        db.store_prediction(prediction)
        
        if (i + 1) % 10 == 0:
            print(f"  Generated {i + 1}/{count} predictions")
    
    print(f"✓ Generated {count} predictions")


def generate_sensor_readings(count=200):
    """Generate sample sensor readings"""
    print(f"Generating {count} sensor readings...")
    
    for i in range(count):
        location = random.choice(LOCATIONS)
        sensor_id = f"SENSOR_{location.replace(' ', '_').upper()}_{random.randint(1, 5)}"
        
        # Generate realistic temperature based on location type
        if 'Freezer' in location:
            temp = round(random.uniform(-20, -15), 1)
        elif 'Cold Storage' in location or 'Refrigerator' in location:
            temp = round(random.uniform(2, 8), 1)
        else:
            temp = round(random.uniform(15, 25), 1)
        
        humidity = round(random.uniform(50, 85), 1)
        
        # Create timestamp (spread over last 7 days)
        hours_ago = random.randint(0, 168)  # 7 days
        timestamp = (datetime.now() - timedelta(hours=hours_ago)).isoformat()
        
        reading = {
            'sensor_id': sensor_id,
            'location': location,
            'temperature': temp,
            'humidity': humidity,
            'timestamp': timestamp
        }
        
        db.store_sensor_reading(reading)
        
        # Check for alerts
        if temp > 8 and 'Cold Storage' in location:
            alert = {
                'type': 'warning',
                'sensor_id': sensor_id,
                'location': location,
                'message': f'Temperature warning: {temp}°C above recommended range',
                'parameter': 'temperature',
                'value': temp,
                'threshold': 8.0,
                'timestamp': timestamp
            }
            db.store_alert(alert)
        
        if (i + 1) % 20 == 0:
            print(f"  Generated {i + 1}/{count} sensor readings")
    
    print(f"✓ Generated {count} sensor readings")


def generate_alerts(count=20):
    """Generate sample alerts"""
    print(f"Generating {count} alerts...")
    
    alert_types = ['warning', 'critical', 'info']
    parameters = ['temperature', 'humidity', 'quality']
    
    for i in range(count):
        location = random.choice(LOCATIONS)
        sensor_id = f"SENSOR_{location.replace(' ', '_').upper()}_{random.randint(1, 5)}"
        parameter = random.choice(parameters)
        alert_type = random.choice(alert_types)
        
        if parameter == 'temperature':
            value = round(random.uniform(8, 15), 1)
            threshold = 8.0
            message = f'Temperature {alert_type}: {value}°C exceeds threshold'
        elif parameter == 'humidity':
            value = round(random.uniform(85, 95), 1)
            threshold = 85.0
            message = f'Humidity {alert_type}: {value}% exceeds threshold'
        else:
            value = round(random.uniform(30, 50), 1)
            threshold = 60.0
            message = f'Quality {alert_type}: {value}% below threshold'
        
        days_ago = random.randint(0, 7)
        timestamp = (datetime.now() - timedelta(days=days_ago)).isoformat()
        
        alert = {
            'type': alert_type,
            'sensor_id': sensor_id,
            'location': location,
            'message': message,
            'parameter': parameter,
            'value': value,
            'threshold': threshold,
            'timestamp': timestamp
        }
        
        alert_id = db.store_alert(alert)
        
        # Randomly acknowledge some alerts
        if random.random() > 0.5:
            db.acknowledge_alert(alert_id)
        
        if (i + 1) % 5 == 0:
            print(f"  Generated {i + 1}/{count} alerts")
    
    print(f"✓ Generated {count} alerts")


def main():
    """Main function to populate sample data"""
    print("=" * 70)
    print("AI-Based Smart Spoilage & Shelf-Life Prediction System")
    print("Sample Data Population Script")
    print("=" * 70)
    print()
    
    # Check if database already has data
    stats = db.get_dashboard_statistics()
    if stats['total_samples'] > 0:
        response = input(f"Database already contains {stats['total_samples']} samples. Continue? (y/n): ")
        if response.lower() != 'y':
            print("Aborted.")
            return
    
    print("Populating database with sample data...")
    print()
    
    try:
        # Generate sample data
        generate_predictions(100)
        generate_sensor_readings(200)
        generate_alerts(20)
        
        print()
        print("=" * 70)
        print("✓ Sample data population completed successfully!")
        print("=" * 70)
        print()
        
        # Display statistics
        stats = db.get_dashboard_statistics()
        print("Database Statistics:")
        print(f"  Total Samples: {stats['total_samples']}")
        print(f"  Fresh Items: {stats['fresh_items']}")
        print(f"  At Risk: {stats['at_risk']}")
        print(f"  Spoiled: {stats['spoiled']}")
        print(f"  Active Sensors: {stats['active_sensors']}")
        print(f"  Alerts Today: {stats['alerts_today']}")
        print()
        print("You can now start the backend server and test the dashboard!")
        print("Run: python run.py")
        print()
        
    except Exception as e:
        print()
        print(f"✗ Error populating data: {str(e)}")
        import traceback
        traceback.print_exc()
        sys.exit(1)


if __name__ == '__main__':
    main()
