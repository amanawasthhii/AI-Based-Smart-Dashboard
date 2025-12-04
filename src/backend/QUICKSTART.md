# Quick Start Guide

Get the AI-Based Smart Spoilage & Shelf-Life Prediction System backend up and running in 5 minutes.

## Prerequisites

- Python 3.8+ installed
- pip package manager
- (Optional) Docker and Docker Compose

## Quick Start (Local Development)

### 1. Install Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### 2. Set Up Environment

```bash
cp .env.example .env
```

The default settings work for local development. No changes needed!

### 3. Run the Server

```bash
python run.py
```

The server will start on `http://localhost:5000`

### 4. Test the API

Open a new terminal and test the health endpoint:

```bash
curl http://localhost:5000/api/health
```

Expected response:
```json
{
  "status": "healthy",
  "timestamp": "2024-12-03T10:00:00",
  "version": "1.0.0"
}
```

## Quick Start (Docker)

### 1. Build and Run

```bash
cd backend
docker-compose up -d
```

### 2. Check Status

```bash
docker-compose ps
```

### 3. View Logs

```bash
docker-compose logs -f backend
```

### 4. Stop Services

```bash
docker-compose down
```

## Testing the API

### Get Dashboard Statistics

```bash
curl http://localhost:5000/api/dashboard/stats
```

### Predict Food Spoilage

```bash
curl -X POST http://localhost:5000/api/predict/spoilage \
  -H "Content-Type: application/json" \
  -d '{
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
  }'
```

### Add Sensor Reading

```bash
curl -X POST http://localhost:5000/api/cold-chain/sensors \
  -H "Content-Type: application/json" \
  -d '{
    "sensor_id": "SENSOR_001",
    "location": "Cold Storage A",
    "temperature": 4.5,
    "humidity": 68.0
  }'
```

### Simulate Packaging Impact

```bash
curl -X POST http://localhost:5000/api/packaging/simulate \
  -H "Content-Type: application/json" \
  -d '{
    "food_type": "fruits",
    "packaging_types": ["sealed", "vacuum", "modified_atmosphere"],
    "storage_conditions": {
      "temperature": 4.0,
      "humidity": 65.0
    }
  }'
```

## Integration with Frontend

### 1. Update Frontend API Base URL

In your frontend `.env` file:

```
VITE_API_BASE_URL=http://localhost:5000/api
```

### 2. Configure CORS

In backend `.env`:

```
CORS_ORIGINS=http://localhost:3000,http://localhost:5173
```

### 3. Restart Backend

```bash
python run.py
```

## Common Commands

### Development

```bash
# Run with debug mode
python run.py

# Run tests
pytest tests/ -v

# Run with coverage
pytest tests/ -v --cov=.

# Check code style
flake8 .

# Format code
black .
```

### Production

```bash
# Run with Gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 app:app

# Run with Docker
docker-compose -f docker-compose.yml up -d
```

## Troubleshooting

### Port Already in Use

Change the port in `.env`:
```
PORT=5001
```

### Module Not Found

Ensure virtual environment is activated and dependencies are installed:
```bash
pip install -r requirements.txt
```

### Database Errors

Reset the database:
```bash
rm spoilage_prediction.db
python -c "from database.db_manager import DatabaseManager; DatabaseManager()"
```

### CORS Errors

Update CORS_ORIGINS in `.env` to include your frontend URL.

## Next Steps

1. **Read the full documentation**: Check `README.md` for detailed information
2. **Explore the API**: Use Postman or curl to test all endpoints
3. **Run tests**: Execute `pytest tests/ -v` to verify everything works
4. **Customize configuration**: Modify `.env` for your specific needs
5. **Deploy to production**: Follow the deployment guide in `README.md`

## Support

- 📚 Full Documentation: `README.md`
- 🐛 Report Issues: GitHub Issues
- 💬 Questions: Open a discussion
- 📧 Email: support@spoilagepredictor.com

## API Documentation

After starting the server, access API documentation at:

- Swagger UI: `http://localhost:5000/docs` (coming soon)
- ReDoc: `http://localhost:5000/redoc` (coming soon)

For now, refer to the endpoint descriptions in `README.md`.

---

Happy coding! 🚀
