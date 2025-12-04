"""
Configuration settings for the Spoilage Prediction System
"""

import os
from datetime import timedelta

class Config:
    """Base configuration"""
    
    # Flask settings
    SECRET_KEY = os.environ.get('SECRET_KEY') or 'dev-secret-key-change-in-production'
    DEBUG = os.environ.get('DEBUG', 'True') == 'True'
    HOST = os.environ.get('HOST', '0.0.0.0')
    PORT = int(os.environ.get('PORT', 5000))
    
    # Database settings
    DATABASE_URL = os.environ.get('DATABASE_URL') or 'sqlite:///spoilage_prediction.db'
    SQLALCHEMY_DATABASE_URI = DATABASE_URL
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    
    # ML Model settings
    MODEL_PATH = os.environ.get('MODEL_PATH', './models/trained')
    MODEL_VERSION = '1.0.0'
    
    # Feature settings
    PREDICTION_FEATURES = [
        'storage_temp',
        'storage_humidity',
        'days_stored',
        'ph_level',
        'moisture_content',
        'oxygen_level',
        'initial_quality'
    ]
    
    # Sensor thresholds
    TEMP_WARNING_THRESHOLD = 8.0  # Celsius
    TEMP_CRITICAL_THRESHOLD = 10.0  # Celsius
    HUMIDITY_WARNING_THRESHOLD = 85.0  # Percentage
    HUMIDITY_CRITICAL_THRESHOLD = 90.0  # Percentage
    
    # Food categories
    FOOD_CATEGORIES = [
        'Fruits',
        'Vegetables',
        'Dairy',
        'Meat',
        'Seafood',
        'Bakery',
        'Beverages',
        'Others'
    ]
    
    # Packaging types
    PACKAGING_TYPES = [
        'open',
        'wrapped',
        'sealed',
        'vacuum',
        'modified_atmosphere'
    ]
    
    # File upload settings
    UPLOAD_FOLDER = 'uploads'
    MAX_CONTENT_LENGTH = 16 * 1024 * 1024  # 16MB max file size
    ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'csv', 'xlsx', 'xls'}
    
    # Report settings
    REPORT_FOLDER = 'reports'
    REPORT_FORMATS = ['pdf', 'csv', 'xlsx', 'json']
    
    # Cache settings
    CACHE_TYPE = 'simple'
    CACHE_DEFAULT_TIMEOUT = 300
    
    # API Rate limiting
    RATELIMIT_ENABLED = True
    RATELIMIT_DEFAULT = "200 per hour"
    RATELIMIT_STORAGE_URL = "memory://"
    
    # Logging
    LOG_LEVEL = os.environ.get('LOG_LEVEL', 'INFO')
    LOG_FILE = 'logs/app.log'
    
    # CORS settings
    CORS_ORIGINS = os.environ.get('CORS_ORIGINS', '*').split(',')
    
    # Model retraining settings
    AUTO_RETRAIN = True
    RETRAIN_INTERVAL = timedelta(days=7)
    MIN_SAMPLES_FOR_RETRAIN = 1000
    
    # Alert settings
    EMAIL_ALERTS_ENABLED = os.environ.get('EMAIL_ALERTS', 'False') == 'True'
    SMTP_SERVER = os.environ.get('SMTP_SERVER', 'smtp.gmail.com')
    SMTP_PORT = int(os.environ.get('SMTP_PORT', 587))
    SMTP_USERNAME = os.environ.get('SMTP_USERNAME', '')
    SMTP_PASSWORD = os.environ.get('SMTP_PASSWORD', '')
    ALERT_EMAIL_FROM = os.environ.get('ALERT_EMAIL_FROM', 'noreply@spoilagepredictor.com')
    ALERT_EMAIL_TO = os.environ.get('ALERT_EMAIL_TO', '').split(',')


class DevelopmentConfig(Config):
    """Development configuration"""
    DEBUG = True
    TESTING = False


class ProductionConfig(Config):
    """Production configuration"""
    DEBUG = False
    TESTING = False
    
    # Override with production values
    SECRET_KEY = os.environ.get('SECRET_KEY')
    DATABASE_URL = os.environ.get('DATABASE_URL')


class TestingConfig(Config):
    """Testing configuration"""
    DEBUG = True
    TESTING = True
    DATABASE_URL = 'sqlite:///test_spoilage_prediction.db'


# Configuration dictionary
config = {
    'development': DevelopmentConfig,
    'production': ProductionConfig,
    'testing': TestingConfig,
    'default': DevelopmentConfig
}
