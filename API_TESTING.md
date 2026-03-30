# 🧪 API Testing Guide

Test the backend API endpoints using curl, Postman, or any HTTP client.

## Prerequisites

- Backend server running on http://localhost:5000
- curl installed (or Postman)

## 1. Health Check

Verify the server is running.

```bash
curl http://localhost:5000/api/health
```

**Expected Response:**
```json
{
  "status": "Server is running",
  "timestamp": "2024-03-30T10:15:30.123Z"
}
```

## 2. Check URL for Phishing (POST)

Analyze a URL for phishing risk.

### Safe Website Example

```bash
curl -X POST http://localhost:5000/api/check-url \
  -H "Content-Type: application/json" \
  -d '{"url":"google.com"}'
```

**Expected Response:**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "url": "https://google.com",
  "status": "Safe",
  "score": 0,
  "riskFactors": [],
  "timestamp": "2024-03-30T10:15:30.123Z",
  "date": "30/03/2024",
  "time": "03:45:30 PM"
}
```

### Suspicious Website Example

```bash
curl -X POST http://localhost:5000/api/check-url \
  -H "Content-Type: application/json" \
  -d '{"url":"http://example@malicious.com-phishing.xyz"}'
```

**Expected Response:**
```json
{
  "id": "650e8400-e29b-41d4-a716-446655440001",
  "url": "http://example@malicious.com-phishing.xyz",
  "status": "Phishing",
  "score": 65,
  "riskFactors": [
    "Not using HTTPS",
    "Contains @ symbol",
    "Multiple dashes in URL"
  ],
  "timestamp": "2024-03-30T10:15:30.123Z",
  "date": "30/03/2024",
  "time": "03:45:30 PM"
}
```

### Medium Risk Example

```bash
curl -X POST http://localhost:5000/api/check-url \
  -H "Content-Type: application/json" \
  -d '{"url":"http://example.com"}'
```

**Expected Response:**
```json
{
  "id": "750e8400-e29b-41d4-a716-446655440002",
  "url": "http://example.com",
  "status": "Safe",
  "score": 25,
  "riskFactors": [
    "Not using HTTPS"
  ],
  "timestamp": "2024-03-30T10:15:30.123Z",
  "date": "30/03/2024",
  "time": "03:45:30 PM"
}
```

## 3. Get Scan History (GET)

Retrieve all previously scanned URLs.

```bash
curl http://localhost:5000/api/history
```

**Query Parameters:**
- `limit` (optional, default: 100): Number of results to return

```bash
# Get last 10 scans
curl http://localhost:5000/api/history?limit=10
```

**Expected Response:**
```json
{
  "total": 3,
  "count": 3,
  "data": [
    {
      "id": "750e8400-e29b-41d4-a716-446655440002",
      "url": "http://example.com",
      "status": "Safe",
      "score": 25,
      "riskFactors": ["Not using HTTPS"],
      "timestamp": "2024-03-30T10:15:30.123Z",
      "date": "30/03/2024",
      "time": "03:45:30 PM"
    },
    {
      "id": "650e8400-e29b-41d4-a716-446655440001",
      "url": "http://example@malicious.com-phishing.xyz",
      "status": "Phishing",
      "score": 65,
      "riskFactors": [
        "Not using HTTPS",
        "Contains @ symbol",
        "Multiple dashes in URL"
      ],
      "timestamp": "2024-03-30T10:15:29.456Z",
      "date": "30/03/2024",
      "time": "03:45:29 PM"
    },
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "url": "https://google.com",
      "status": "Safe",
      "score": 0,
      "riskFactors": [],
      "timestamp": "2024-03-30T10:15:28.789Z",
      "date": "30/03/2024",
      "time": "03:45:28 PM"
    }
  ]
}
```

## 4. Get Specific Scan Result (GET)

Retrieve a specific scan by ID.

```bash
curl http://localhost:5000/api/history/550e8400-e29b-41d4-a716-446655440000
```

**Expected Response:**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "url": "https://google.com",
  "status": "Safe",
  "score": 0,
  "riskFactors": [],
  "timestamp": "2024-03-30T10:15:30.123Z",
  "date": "30/03/2024",
  "time": "03:45:30 PM"
}
```

## 5. Get Statistics (GET)

Get overall statistics about scanned URLs.

```bash
curl http://localhost:5000/api/stats
```

**Expected Response:**
```json
{
  "totalScans": 3,
  "phishingDetected": 1,
  "safeWebsites": 2,
  "averageRiskScore": 28.33,
  "phishingPercentage": "33.33"
}
```

## 6. Clear History (DELETE)

Remove all scan records.

```bash
curl -X DELETE http://localhost:5000/api/history
```

**Expected Response:**
```json
{
  "message": "History cleared successfully",
  "totalDeleted": 0
}
```

**⚠️ Warning:** This action is permanent and cannot be undone!

## 7. Export History (GET)

Download all history as JSON file.

```bash
curl http://localhost:5000/api/history/export/json > history.json
```

**Returns:** JSON file with all scan records.

## Testing with Postman

### 1. Create New Collection

- Name: "Phishing Detection API"
- Base URL: http://localhost:5000/api

### 2. Add Requests

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | /health | Check server status |
| POST | /check-url | Analyze URL |
| GET | /history | Get all scans |
| GET | /history/{id} | Get specific scan |
| GET | /stats | Get statistics |
| DELETE | /history | Clear all data |
| GET | /history/export/json | Export data |

### 3. POST Request Example

**URL:** http://localhost:5000/api/check-url

**Headers:**
```
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "url": "google.com"
}
```

## Testing with JavaScript Fetch

```javascript
// Check URL
async function checkUrl(url) {
  const response = await fetch('http://localhost:5000/api/check-url', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ url })
  });
  return response.json();
}

// Get History
async function getHistory() {
  const response = await fetch('http://localhost:5000/api/history');
  return response.json();
}

// Get Statistics
async function getStats() {
  const response = await fetch('http://localhost:5000/api/stats');
  return response.json();
}

// Clear History
async function clearHistory() {
  const response = await fetch('http://localhost:5000/api/history', {
    method: 'DELETE'
  });
  return response.json();
}

// Test
(async () => {
  console.log('Checking google.com...');
  const result = await checkUrl('google.com');
  console.log(result);

  console.log('\nFetching history...');
  const history = await getHistory();
  console.log(history);

  console.log('\nFetching stats...');
  const stats = await getStats();
  console.log(stats);
})();
```

## Error Responses

### Bad Request (400)

```json
{
  "error": "URL is required and must be a string"
}
```

### Not Found (404)

```json
{
  "error": "Scan result not found",
  "path": "/api/history/invalid-id",
  "method": "GET"
}
```

### Server Error (500)

```json
{
  "error": "Internal server error",
  "message": "Error details here"
}
```

## Test Scenarios

### Scenario 1: Safe Website Flow

1. Check safe website
   ```bash
   curl -X POST http://localhost:5000/api/check-url \
     -H "Content-Type: application/json" \
     -d '{"url":"github.com"}'
   ```

2. Verify it's in history
   ```bash
   curl http://localhost:5000/api/history
   ```

3. Check stats
   ```bash
   curl http://localhost:5000/api/stats
   ```

### Scenario 2: Phishing Detection Flow

1. Check suspicious URL
   ```bash
   curl -X POST http://localhost:5000/api/check-url \
     -H "Content-Type: application/json" \
     -d '{"url":"http://secure@bank-update.com-verify.xyz"}'
   ```

2. Verify phishing detection
   ```bash
   curl http://localhost:5000/api/stats
   ```

3. Export findings
   ```bash
   curl http://localhost:5000/api/history/export/json
   ```

## Performance Testing

### Test High Load

```bash
# Test 100 requests
for i in {1..100}; do
  curl -X POST http://localhost:5000/api/check-url \
    -H "Content-Type: application/json" \
    -d "{\"url\":\"example${i}.com\"}" &
done
wait
```

### Check File Size

```bash
ls -lh data/history.json
```

## Useful curl Flags

```bash
# Pretty print JSON
curl -s http://localhost:5000/api/stats | json_pp

# Save response to file
curl http://localhost:5000/api/history > history_backup.json

# Show response headers
curl -i http://localhost:5000/api/health

# Include request headers
curl -v http://localhost:5000/api/history

# Follow redirects
curl -L http://localhost:5000/api/history

# Set timeout
curl --max-time 5 http://localhost:5000/api/health
```

---

**Happy testing! 🧪**
