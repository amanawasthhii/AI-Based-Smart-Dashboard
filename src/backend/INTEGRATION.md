# Frontend-Backend Integration Guide

Complete guide for integrating the React frontend with the Python backend.

## Architecture Overview

```
┌─────────────────┐         ┌─────────────────┐         ┌─────────────┐
│                 │  HTTP   │                 │  SQL    │             │
│  React Frontend │────────▶│  Flask Backend  │────────▶│  Database   │
│  (Port 5173)    │◀────────│  (Port 5000)    │◀────────│  (SQLite)   │
│                 │  JSON   │                 │         │             │
└─────────────────┘         └─────────────────┘         └─────────────┘
```

## Setup Instructions

### 1. Backend Setup

```bash
# Navigate to backend
cd backend

# Install dependencies
pip install -r requirements.txt

# Configure environment
cp .env.example .env

# Start backend server
python run.py
```

Backend will run on `http://localhost:5000`

### 2. Frontend API Configuration

Create or update your frontend API service file:

**File: `/frontend/src/services/api.ts`**

```typescript
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const api = {
  // Health check
  async checkHealth() {
    const response = await fetch(`${API_BASE_URL}/health`);
    return response.json();
  },

  // Dashboard statistics
  async getDashboardStats() {
    const response = await fetch(`${API_BASE_URL}/dashboard/stats`);
    return response.json();
  },

  // Predict spoilage
  async predictSpoilage(data: any) {
    const response = await fetch(`${API_BASE_URL}/predict/spoilage`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  // Get sensor data
  async getSensorData(location = 'all', timeframe = '24h') {
    const response = await fetch(
      `${API_BASE_URL}/cold-chain/sensors?location=${location}&timeframe=${timeframe}`
    );
    return response.json();
  },

  // Add sensor reading
  async addSensorReading(data: any) {
    const response = await fetch(`${API_BASE_URL}/cold-chain/sensors`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  // Simulate packaging
  async simulatePackaging(data: any) {
    const response = await fetch(`${API_BASE_URL}/packaging/simulate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  // Generate report
  async generateReport(data: any) {
    const response = await fetch(`${API_BASE_URL}/reports/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  // Export report
  async exportReport(reportId: string, format: string) {
    const response = await fetch(`${API_BASE_URL}/reports/export`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ report_id: reportId, format }),
    });
    return response.json();
  },

  // Batch analyze
  async batchAnalyze(file: File) {
    const formData = new FormData();
    formData.append('file', file);
    
    const response = await fetch(`${API_BASE_URL}/batch/analyze`, {
      method: 'POST',
      body: formData,
    });
    return response.json();
  },

  // Get alerts
  async getAlerts(status = 'active', limit = 50) {
    const response = await fetch(
      `${API_BASE_URL}/alerts?status=${status}&limit=${limit}`
    );
    return response.json();
  },

  // Acknowledge alert
  async acknowledgeAlert(alertId: string) {
    const response = await fetch(`${API_BASE_URL}/alerts/${alertId}/acknowledge`, {
      method: 'POST',
    });
    return response.json();
  },
};
```

### 3. Frontend Environment Variables

**File: `/frontend/.env`**

```bash
VITE_API_BASE_URL=http://localhost:5000/api
```

For production:
```bash
VITE_API_BASE_URL=https://your-api-domain.com/api
```

## Integration Examples

### Example 1: Dashboard Statistics

**Frontend Component:**

```typescript
import { useEffect, useState } from 'react';
import { api } from './services/api';

export function MainDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      try {
        const response = await api.getDashboardStats();
        if (response.success) {
          setStats(response.data);
        }
      } catch (error) {
        console.error('Error loading stats:', error);
      } finally {
        setLoading(false);
      }
    }

    loadStats();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h1>Total Samples: {stats?.total_samples}</h1>
      <h2>Fresh Items: {stats?.fresh_items}</h2>
      {/* ... more stats ... */}
    </div>
  );
}
```

### Example 2: Food Spoilage Prediction

**Frontend Form Component:**

```typescript
import { useState } from 'react';
import { api } from './services/api';

export function PredictionForm() {
  const [formData, setFormData] = useState({
    food_category: 'Fruits',
    item_name: '',
    storage_temp: 4.0,
    storage_humidity: 65.0,
    packaging_type: 'sealed',
    days_stored: 0,
    initial_quality: 100.0,
    ph_level: 7.0,
    moisture_content: 50.0,
    oxygen_level: 21.0,
  });
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await api.predictSpoilage(formData);
      if (response.success) {
        setResult(response.data);
      }
    } catch (error) {
      console.error('Prediction error:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Form fields */}
      <button type="submit">Predict</button>
      
      {result && (
        <div>
          <h3>Results:</h3>
          <p>Spoilage Score: {result.spoilage_score}%</p>
          <p>Freshness Score: {result.freshness_score}%</p>
          <p>Shelf Life: {result.shelf_life_days} days</p>
          <p>Status: {result.status}</p>
        </div>
      )}
    </form>
  );
}
```

### Example 3: Real-time Sensor Data

**Frontend Component with Polling:**

```typescript
import { useEffect, useState } from 'react';
import { api } from './services/api';

export function SensorMonitor() {
  const [sensorData, setSensorData] = useState([]);

  useEffect(() => {
    // Initial load
    loadSensorData();

    // Poll every 30 seconds
    const interval = setInterval(loadSensorData, 30000);

    return () => clearInterval(interval);
  }, []);

  async function loadSensorData() {
    try {
      const response = await api.getSensorData('all', '24h');
      if (response.success) {
        setSensorData(response.data.readings);
      }
    } catch (error) {
      console.error('Error loading sensor data:', error);
    }
  }

  return (
    <div>
      {sensorData.map((reading) => (
        <div key={reading.id}>
          <p>Sensor: {reading.sensor_id}</p>
          <p>Temperature: {reading.temperature}°C</p>
          <p>Humidity: {reading.humidity}%</p>
        </div>
      ))}
    </div>
  );
}
```

### Example 4: File Upload (Batch Analysis)

**Frontend Component:**

```typescript
import { useState } from 'react';
import { api } from './services/api';

export function BatchUpload() {
  const [file, setFile] = useState<File | null>(null);
  const [results, setResults] = useState(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    try {
      const response = await api.batchAnalyze(file);
      if (response.success) {
        setResults(response.data);
      }
    } catch (error) {
      console.error('Upload error:', error);
    }
  };

  return (
    <div>
      <input type="file" accept=".csv,.xlsx" onChange={handleFileChange} />
      <button onClick={handleUpload} disabled={!file}>
        Upload and Analyze
      </button>

      {results && (
        <div>
          <h3>Batch Results:</h3>
          <p>Total Samples: {results.total_samples}</p>
          {/* Display results */}
        </div>
      )}
    </div>
  );
}
```

## Error Handling

**Centralized Error Handler:**

```typescript
export async function apiCall(
  endpoint: string,
  options?: RequestInit
): Promise<any> {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'API request failed');
    }

    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}
```

## CORS Configuration

### Backend CORS Setup (Already Configured)

The backend is configured with CORS in `app.py`:

```python
from flask_cors import CORS

CORS(app)
```

### Production CORS

For production, update backend `.env`:

```bash
CORS_ORIGINS=https://your-frontend-domain.com
```

## Authentication (Future Enhancement)

For adding authentication:

### 1. Backend Changes

```python
from flask_jwt_extended import JWTManager, create_access_token

jwt = JWTManager(app)

@app.route('/api/auth/login', methods=['POST'])
def login():
    # Validate credentials
    access_token = create_access_token(identity=username)
    return jsonify(access_token=access_token)
```

### 2. Frontend Changes

```typescript
// Store token
localStorage.setItem('token', response.access_token);

// Include in requests
headers: {
  'Authorization': `Bearer ${localStorage.getItem('token')}`,
  'Content-Type': 'application/json',
}
```

## Testing Integration

### 1. Backend Tests

```bash
cd backend
pytest tests/ -v
```

### 2. Frontend Tests

```bash
cd frontend
npm test
```

### 3. Integration Tests

Test the complete flow:

```bash
# Start backend
cd backend && python run.py

# In another terminal, start frontend
cd frontend && npm run dev

# Test in browser
open http://localhost:5173
```

## Deployment

### Option 1: Separate Deployment

**Backend (Heroku):**
```bash
cd backend
heroku create your-backend-app
git push heroku main
```

**Frontend (Vercel):**
```bash
cd frontend
vercel deploy
```

### Option 2: Docker Deployment

```bash
# Build and deploy both services
docker-compose up -d
```

### Option 3: Same Server

Use nginx to proxy both:

```nginx
server {
    listen 80;
    
    location / {
        proxy_pass http://localhost:5173;  # Frontend
    }
    
    location /api {
        proxy_pass http://localhost:5000;  # Backend
    }
}
```

## Monitoring

### Backend Monitoring

Add logging:
```python
import logging

logging.basicConfig(
    filename='logs/app.log',
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s'
)
```

### Frontend Monitoring

Add error tracking:
```typescript
window.addEventListener('error', (event) => {
  console.error('Frontend error:', event.error);
  // Send to monitoring service
});
```

## Troubleshooting

### Common Issues

**1. CORS Errors**
- Update `CORS_ORIGINS` in backend `.env`
- Restart backend server

**2. Connection Refused**
- Ensure backend is running on port 5000
- Check firewall settings

**3. 404 Errors**
- Verify API_BASE_URL is correct
- Check endpoint paths

**4. Data Not Loading**
- Check browser console for errors
- Verify API response format
- Test endpoints with curl

## Support

- Backend API Documentation: `/backend/README.md`
- Frontend Documentation: `/frontend/README.md`
- Quick Start: `/backend/QUICKSTART.md`

---

Happy integrating! 🚀
