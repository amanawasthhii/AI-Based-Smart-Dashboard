#!/usr/bin/env python3
"""
Run script for the Spoilage Prediction System Backend
"""

import os
import sys
from pathlib import Path

# Add backend directory to path
backend_dir = Path(__file__).parent
sys.path.insert(0, str(backend_dir))

# Create necessary directories
os.makedirs('uploads', exist_ok=True)
os.makedirs('reports', exist_ok=True)
os.makedirs('logs', exist_ok=True)
os.makedirs('models/trained', exist_ok=True)

# Load environment variables
from dotenv import load_dotenv
load_dotenv()

# Import and run the app
from app import app

if __name__ == '__main__':
    print("=" * 70)
    print("AI-Based Smart Spoilage & Shelf-Life Prediction System")
    print("Backend API Server")
    print("=" * 70)
    print(f"Starting server on {app.config['HOST']}:{app.config['PORT']}")
    print(f"Debug mode: {app.config['DEBUG']}")
    print(f"Database: {app.config.get('DATABASE_URL', 'sqlite:///spoilage_prediction.db')}")
    print("=" * 70)
    print("\nAPI Endpoints:")
    print("  GET  /api/health                    - Health check")
    print("  GET  /api/dashboard/stats           - Dashboard statistics")
    print("  POST /api/predict/spoilage          - Predict food spoilage")
    print("  GET  /api/cold-chain/sensors        - Get sensor data")
    print("  POST /api/cold-chain/sensors        - Add sensor reading")
    print("  POST /api/packaging/simulate        - Simulate packaging impact")
    print("  POST /api/reports/generate          - Generate reports")
    print("  POST /api/reports/export            - Export reports")
    print("  POST /api/batch/analyze             - Batch analysis")
    print("  GET  /api/alerts                    - Get alerts")
    print("=" * 70)
    print("\nPress Ctrl+C to stop the server\n")
    
    app.run(
        host=app.config['HOST'],
        port=app.config['PORT'],
        debug=app.config['DEBUG']
    )
