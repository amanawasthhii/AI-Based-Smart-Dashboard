/**
 * API Service for Backend Integration
 * Connects React frontend to Flask Python backend
 */

// Direct URL for backend API (browser-compatible)
// The Python backend is running on port 5002 in the current setup.
export const API_BASE_URL = 'http://localhost:5002/api';

interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

// Helper function for API calls
async function apiCall<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`API Error (${endpoint}):`, error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred',
    };
  }
}

// Health Check
export async function checkHealth() {
  // Use a direct fetch for the health endpoint so we can interpret
  // backends that return different JSON shapes (e.g. { status: 'healthy', ... }).
  try {
    const res = await fetch(`${API_BASE_URL}/health`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });

    const data = await res.json().catch(() => null);

    // Consider healthy if HTTP OK or backend reports status === 'healthy' or success === true
    const okByHttp = res.ok;
    const okByBody = data && (data.status === 'healthy' || data.success === true);

    return {
      success: okByHttp || !!okByBody,
      data: data,
      error: okByHttp || okByBody ? undefined : `HTTP ${res.status}`,
    };
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : String(error) };
  }
}

// Dashboard APIs
export async function getDashboardStats() {
  return apiCall('/dashboard/stats');
}

// Prediction APIs
export async function predictSpoilage(data: {
  food_category: string;
  item_name: string;
  storage_temp: number;
  storage_humidity: number;
  packaging_type: string;
  days_stored: number;
  initial_quality: number;
  ph_level: number;
  moisture_content: number;
  oxygen_level: number;
}) {
  return apiCall('/predict/spoilage', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

// Cold Chain APIs
export async function getSensorData(location: string = 'all', timeframe: string = '24h') {
  return apiCall(`/cold-chain/sensors?location=${location}&timeframe=${timeframe}`);
}

export async function addSensorReading(data: {
  sensor_id: string;
  location: string;
  temperature: number;
  humidity: number;
  timestamp?: string;
}) {
  return apiCall('/cold-chain/sensors', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

// Packaging Simulation APIs
export async function simulatePackaging(data: {
  food_type: string;
  packaging_types: string[];
  storage_conditions: {
    temperature: number;
    humidity: number;
  };
}) {
  return apiCall('/packaging/simulate', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

// Reports APIs
export async function generateReport(data: {
  report_type: string;
  date_range: {
    start_date: string;
    end_date: string;
  };
  filters?: Record<string, any>;
}) {
  return apiCall('/reports/generate', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function exportReport(data: {
  report_id: string;
  format: string;
}) {
  return apiCall('/reports/export', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

// Batch Analysis APIs
export async function batchAnalyze(file: File) {
  const formData = new FormData();
  formData.append('file', file);

  try {
    const response = await fetch(`${API_BASE_URL}/batch/analyze`, {
      method: 'POST',
      body: formData,
    });

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Batch Analysis Error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred',
    };
  }
}

// Alerts APIs
export async function getAlerts(status: string = 'active', limit: number = 50) {
  return apiCall(`/alerts?status=${status}&limit=${limit}`);
}

export async function acknowledgeAlert(alertId: string) {
  return apiCall(`/alerts/${alertId}/acknowledge`, {
    method: 'POST',
  });
}

// Utility function to check if backend is connected
export async function checkBackendConnection(): Promise<boolean> {
  const result = await checkHealth();
  return result && result.success === true;
}