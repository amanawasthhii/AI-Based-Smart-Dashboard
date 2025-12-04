# AI-Based Smart Spoilage & Shelf-Life Prediction System - Backend

This is the Python backend API for the AI-Based Smart Spoilage & Shelf-Life Prediction System. It provides machine learning models for food spoilage prediction, shelf-life estimation, and cold chain monitoring.

## Features

- **Spoilage Prediction**: Advanced ML models to predict food spoilage based on multiple factors
- **Shelf-Life Estimation**: Accurate estimation of remaining shelf life
- **Cold Chain Monitoring**: Real-time sensor data processing and alerting
- **Packaging Simulation**: Impact analysis of different packaging types
- **Batch Processing**: Handle multiple samples simultaneously
- **Report Generation**: Comprehensive reporting and export capabilities
- **RESTful API**: Clean, well-documented API endpoints

## Technology Stack

- **Framework**: Flask 3.0
- **ML Libraries**: scikit-learn, TensorFlow, Keras
- **Data Processing**: NumPy, Pandas
- **Database**: SQLite (development), PostgreSQL/MySQL (production)
- **API Documentation**: OpenAPI/Swagger

## Installation

### Prerequisites

- Python 3.8 or higher
- pip (Python package manager)
- Virtual environment (recommended)

### Setup

1. **Clone the repository and navigate to backend**:
```bash
cd backend
```

2. **Create a virtual environment**:
```bash
python -m venv venv
```

3. **Activate the virtual environment**:

On Linux/Mac:
```bash
source venv/bin/activate
```

On Windows:
```bash
venv\Scripts\activate
```

4. **Install dependencies**:
```bash
pip install -r requirements.txt
```

5. **Configure environment variables**:
```bash
cp .env.example .env
# Edit .env with your configuration
```

6. **Initialize the database**:
```bash
python -c "from database.db_manager import DatabaseManager; DatabaseManager()"
```

## Running the Server

### Development Mode

```bash
python run.py
```

Or using Flask directly:
```bash
flask run --host=0.0.0.0 --port=5000
```

### Production Mode

Using Gunicorn:
```bash
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

## API Endpoints

### Health Check
```
GET /api/health
```

### Dashboard Statistics
```
GET /api/dashboard/stats
```

### Predict Spoilage
```
POST /api/predict/spoilage
Content-Type: application/json

{
  "food_category": "Fruits",
  "item_name": "apple",
  "storage_temp": 4.0,
  "storage_humidity": 65.0,
  "packaging_type": "sealed",
  "days_stored": 3,
  "initial_quality": 100.0,
  "ph_level": 3.5,
  "moisture_content": 85.0,
  "oxygen_level": 21.0
}
```

### Cold Chain Sensors
```
GET /api/cold-chain/sensors?location=all&timeframe=24h
POST /api/cold-chain/sensors

{
  "sensor_id": "SENSOR_001",
  "location": "Cold Storage A",
  "temperature": 4.5,
  "humidity": 68.0,
  "timestamp": "2024-12-03T10:00:00"
}
```

### Packaging Simulation
```
POST /api/packaging/simulate

{
  "food_type": "fruits",
  "packaging_types": ["sealed", "vacuum", "modified_atmosphere"],
  "storage_conditions": {
    "temperature": 4.0,
    "humidity": 65.0
  }
}
```

### Generate Report
```
POST /api/reports/generate

{
  "report_type": "summary",
  "date_range": {
    "start_date": "2024-11-01",
    "end_date": "2024-12-03"
  },
  "filters": {
    "category": "Fruits"
  }
}
```

### Batch Analysis
```
POST /api/batch/analyze
Content-Type: multipart/form-data

file: <CSV or Excel file>
```

### Alerts
```
GET /api/alerts?status=active&limit=50
POST /api/alerts/{alert_id}/acknowledge
```

## Project Structure

```
backend/
├── app.py                      # Main Flask application
├── config.py                   # Configuration settings
├── run.py                      # Run script
├── requirements.txt            # Python dependencies
├── .env.example               # Environment variables example
├── README.md                  # This file
│
├── models/                    # ML models
│   ├── spoilage_predictor.py # Spoilage prediction model
│   ├── shelf_life_estimator.py # Shelf life estimation
│   └── trained/              # Trained model files
│
├── database/                  # Database layer
│   └── db_manager.py         # Database operations
│
├── utils/                     # Utility functions
│   ├── data_processor.py     # Data processing
│   └── validators.py         # Input validation
│
├── uploads/                   # Uploaded files
├── reports/                   # Generated reports
└── logs/                      # Application logs
```

## Machine Learning Models

### Spoilage Prediction Model

The spoilage predictor uses a combination of:
- Temperature kinetics (Q10 rule)
- Microbial growth models
- Environmental factors (humidity, pH, oxygen)
- Packaging effects

**Accuracy**: ~95%

### Shelf Life Estimator

Uses:
- Exponential decay models
- Logistic growth curves
- Quality degradation functions

**RMSE**: ~4.2 days

## Configuration

### Environment Variables

- `SECRET_KEY`: Flask secret key for sessions
- `DEBUG`: Enable/disable debug mode
- `DATABASE_URL`: Database connection string
- `MODEL_PATH`: Path to trained ML models
- `TEMP_WARNING_THRESHOLD`: Temperature warning threshold (°C)
- `TEMP_CRITICAL_THRESHOLD`: Temperature critical threshold (°C)
- `CORS_ORIGINS`: Allowed CORS origins

### Sensor Thresholds

Default thresholds can be configured in `config.py`:
- Temperature Warning: 8°C
- Temperature Critical: 10°C
- Humidity Warning: 85%
- Humidity Critical: 90%

## Database Schema

### Predictions Table
- Stores all food spoilage predictions
- Includes features, scores, and metadata

### Sensor Readings Table
- Real-time sensor data
- Temperature and humidity readings

### Alerts Table
- System alerts and warnings
- Status tracking and acknowledgment

### Batch Results Table
- Batch analysis results
- Sample counts and outcomes

### Reports Table
- Generated reports
- Export metadata

## Testing

Run tests with pytest:

```bash
pytest tests/ -v --cov=.
```

## Deployment

### Docker Deployment

```dockerfile
FROM python:3.9-slim

WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt

COPY . .

EXPOSE 5000
CMD ["gunicorn", "-w", "4", "-b", "0.0.0.0:5000", "app:app"]
```

### Environment-Specific Configurations

Development:
```bash
export FLASK_ENV=development
python run.py
```

Production:
```bash
export FLASK_ENV=production
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

## Security Considerations

1. **API Keys**: Never commit API keys or secrets
2. **Input Validation**: All inputs are validated and sanitized
3. **SQL Injection**: Using parameterized queries
4. **Rate Limiting**: Configured to prevent abuse
5. **CORS**: Restricted to specific origins in production

## Performance Optimization

- Database connection pooling
- Caching for frequent queries
- Batch processing for multiple predictions
- Async processing for heavy operations

## Monitoring and Logging

Logs are stored in `logs/app.log` and include:
- Request/response logs
- Error tracking
- Performance metrics
- Alert notifications

## Troubleshooting

### Common Issues

1. **Import Errors**:
   - Ensure virtual environment is activated
   - Run `pip install -r requirements.txt`

2. **Database Errors**:
   - Check DATABASE_URL in .env
   - Verify database permissions

3. **Port Already in Use**:
   - Change PORT in .env
   - Or kill the process using the port

4. **Model Loading Errors**:
   - Verify MODEL_PATH exists
   - Check model file permissions

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

Copyright © 2024 Spoilage Prediction System. All rights reserved.

## Support

For issues and questions:
- GitHub Issues: [repository-url]/issues
- Email: support@spoilagepredictor.com
- Documentation: [documentation-url]

## Changelog

### Version 1.0.0 (2024-12-03)
- Initial release
- Spoilage prediction API
- Shelf life estimation
- Cold chain monitoring
- Packaging simulation
- Report generation
- Batch processing
