const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3001;

// Enable CORS for frontend requests
app.use(cors());

// Delay middleware to simulate 2.5 seconds network response
app.use((req, res, next) => {
  setTimeout(next, 2500);
});

// Helper to load JSON files from data directory
const sendJson = (filename, res) => {
  try {
    const filepath = path.join(__dirname, 'data', filename);
    const data = JSON.parse(fs.readFileSync(filepath, 'utf8'));
    res.json(data);
  } catch (error) {
    console.error(`Error loading ${filename}:`, error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// ==========================================
// DTX (Direct Tax) ENDPOINTS
// ==========================================

app.get('/dev/api/cl-aggregation-service/v1/DTX/issue-cl-distribution', (req, res) => {
  sendJson('issue-cl-distribution 1.json', res);
});

app.get('/dev/api/cl-aggregation-service/v1/DTX/issue-quarterly-movement', (req, res) => {
  sendJson('quarterly-movement-of-issue-wise-cl 1.json', res);
});

app.get('/dev/api/cl-aggregation-service/v1/DTX/cl-summary', (req, res) => {
  sendJson('cl-summary.json', res);
});

app.get('/dev/api/cl-aggregation-service/v1/DTX/cl-summary-range', (req, res) => {
  sendJson('cl-summary-range.json', res);
});

app.get('/dev/api/cl-aggregation-service/v1/DTX/tax-deposits', (req, res) => {
  sendJson('tax-deposits 1.json', res);
});

app.get('/dev/api/cl-aggregation-service/v1/DTX/cl-movement', (req, res) => {
  sendJson('contigent-liability-movement 1.json', res);
});


// ==========================================
// ITX (Indirect Tax / GST) ENDPOINTS
// ==========================================

app.get('/dev/api/cl-aggregation-service/v1/ITX/issue-cl-distribution', (req, res) => {
  sendJson('gst-issue-cl-distribution.json', res);
});

app.get('/dev/api/cl-aggregation-service/v1/ITX/cl-summary', (req, res) => {
  sendJson('gst-cl-summary.json', res);
});

app.get('/dev/api/cl-aggregation-service/v1/ITX/cl-summary-range', (req, res) => {
  sendJson('gst-cl-summary-range.json', res);
});

app.get('/dev/api/cl-aggregation-service/v1/ITX/notice-management', (req, res) => {
  sendJson('gst-notice-management.json', res);
});

app.get('/dev/api/cl-aggregation-service/v1/ITX/cl-impact-issued-orders', (req, res) => {
  sendJson('gst-cl-impact-of-issued-orders.json', res);
});

// START SERVER
app.listen(PORT, () => {
  console.log(`Mock server is running on http://localhost:${PORT}`);
  console.log(`Delay is set to 2.5 seconds per request. \\nEndpoints ready.`);
});
