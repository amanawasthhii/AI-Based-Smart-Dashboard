// Minimal mock backend for development/demo
// Serves a small subset of endpoints expected by the frontend

const http = require('http');
const url = require('url');

const PORT = process.env.PORT || 5000;

function sendJSON(res, obj, status = 200) {
  const body = JSON.stringify(obj);
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
  });
  res.end(body);
}

const server = http.createServer((req, res) => {
  const parsed = url.parse(req.url, true);
  const { pathname } = parsed;

  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    });
    return res.end();
  }

  if (pathname === '/api/health' && req.method === 'GET') {
    return sendJSON(res, {
      success: true,
      status: 'healthy',
      timestamp: new Date().toISOString(),
      version: '1.0.0',
    });
  }

  if (pathname === '/api/dashboard/stats' && req.method === 'GET') {
    return sendJSON(res, {
      success: true,
      data: {
        total_samples: 1247,
        fresh_items: 892,
        at_risk: 245,
        spoiled: 110,
      }
    });
  }

  if (pathname === '/api/predict/spoilage' && req.method === 'POST') {
    // echo back a demo prediction
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      return sendJSON(res, {
        success: true,
        data: {
          prediction_id: 'demo-123',
          spoilage_score: 12.3,
          freshness_score: 87.7,
          shelf_life_days: 7.5,
          expiry_date: new Date(Date.now() + 7*24*3600*1000).toISOString(),
          status: 'fresh',
          confidence: 0.92,
          recommendations: [],
        }
      });
    });
    return;
  }

  // Fallback
  sendJSON(res, { success: false, error: 'Not found' }, 404);
});

server.listen(PORT, () => {
  console.log(`Mock backend listening on http://127.0.0.1:${PORT}`);
});

module.exports = server;
