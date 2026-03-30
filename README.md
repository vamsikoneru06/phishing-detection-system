# 🛡️ AI-Based Phishing Website Detection System

A full-stack cybersecurity web application that analyzes URLs for phishing risk using a rule-based scoring system. Built with React, Node.js/Express, and JSON file storage.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [Usage](#usage)
- [API Documentation](#api-documentation)
- [Detection Algorithm](#detection-algorithm)
- [Project Structure](#project-structure)
- [Example Test URLs](#example-test-urls)
- [Troubleshooting](#troubleshooting)

## ✨ Features

### Frontend
- 🎨 Modern, responsive UI with dark mode support
- ⚡ Real-time phishing detection analysis
- 📊 Color-coded results (Green = Safe, Red = Phishing)
- ⏳ Loading spinner during API calls
- 📜 Complete scan history with timestamps
- 📊 Statistics dashboard
- 💾 Export history as JSON
- 🗑️ Clear history functionality
- 🔒 Local-only processing (no data sent to external servers)

### Backend
- 🚀 Express.js REST API
- 📁 JSON file-based storage (no database required)
- 🧮 Advanced rule-based phishing detection
- 📈 Statistics endpoint
- ✅ Comprehensive error handling
- 🔄 CORS enabled for frontend integration

## 🛠️ Tech Stack

**Frontend:**
- React 18.2.0
- Axios for HTTP requests
- CSS3 with responsive design
- Local storage for preferences

**Backend:**
- Node.js
- Express.js 4.18.2
- CORS middleware
- fs module (file system) for storage
- UUID for unique identifiers

**Storage:**
- JSON files (data/history.json)
- No external database required

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Step 1: Clone/Extract Project

```bash
cd phishing-detection-system
```

### Step 2: Setup Backend

```bash
cd server
npm install
```

### Step 3: Setup Frontend

```bash
cd ../client
npm install
```

### Step 4: Verify Installation

Check that both `node_modules` folders exist:
```bash
# From server directory
ls node_modules | head -5

# From client directory
ls node_modules | head -5
```

## 🚀 Running the Application

### Terminal 1: Start Backend Server

```bash
cd server
npm start
```

Expected output:
```
╔════════════════════════════════════════════════════════════╗
║   AI-Based Phishing Website Detection System               ║
║   Backend Server Running                                   ║
╠════════════════════════════════════════════════════════════╣
║   Server: http://localhost:5000                            ║
║   Health Check: http://localhost:5000/api/health           ║
║   API Docs: See README.md for endpoint documentation       ║
╚════════════════════════════════════════════════════════════╝
```

### Terminal 2: Start Frontend Application

```bash
cd client
npm start
```

Expected output:
```
Compiled successfully!

You can now view phishing-detection-client in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://<your-ip>:3000
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📡 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Endpoints

#### 1. Check URL for Phishing
**POST** `/check-url`

**Request:**
```json
{
  "url": "example.com"
}
```

**Response:**
```json
{
  "id": "uuid-string",
  "url": "https://example.com",
  "status": "Safe",
  "score": 35,
  "riskFactors": [
    "Not using HTTPS"
  ],
  "timestamp": "2024-03-30T10:15:30.123Z",
  "date": "30/03/2024",
  "time": "03:45:30 PM"
}
```

#### 2. Get Scan History
**GET** `/history?limit=50`

**Response:**
```json
{
  "total": 15,
  "count": 15,
  "data": [
    {
      "id": "uuid",
      "url": "https://example.com",
      "status": "Safe",
      "score": 35,
      "riskFactors": [],
      "timestamp": "2024-03-30T10:15:30.123Z",
      "date": "30/03/2024",
      "time": "03:45:30 PM"
    }
  ]
}
```

#### 3. Get Specific Scan Result
**GET** `/history/:id`

**Response:**
```json
{
  "id": "uuid",
  "url": "https://example.com",
  "status": "Safe",
  "score": 35,
  "riskFactors": [],
  "timestamp": "2024-03-30T10:15:30.123Z",
  "date": "30/03/2024",
  "time": "03:45:30 PM"
}
```

#### 4. Clear All History
**DELETE** `/history`

**Response:**
```json
{
  "message": "History cleared successfully",
  "totalDeleted": 0
}
```

#### 5. Export History as JSON
**GET** `/history/export/json`

**Response:** JSON file download

#### 6. Get Statistics
**GET** `/stats`

**Response:**
```json
{
  "totalScans": 15,
  "phishingDetected": 3,
  "safeWebsites": 12,
  "averageRiskScore": 32.5,
  "phishingPercentage": "20.00"
}
```

#### 7. Health Check
**GET** `/health`

**Response:**
```json
{
  "status": "Server is running",
  "timestamp": "2024-03-30T10:15:30.123Z"
}
```

## 🧮 Detection Algorithm

### Scoring System

The system uses a rule-based scoring approach where each suspicious pattern adds points to the risk score:

| Risk Factor | Points | Description |
|---|---|---|
| Contains "@" | +30 | Attackers use @ to hide real domain |
| No HTTPS | +25 | Secure sites use HTTPS encryption |
| URL length > 75 | +20 | Suspicious obfuscation attempt |
| Multiple dashes (>2) | +10 | Potential domain spoofing |

### Classification

- **Score > 50**: 🔴 **Phishing** - Suspicious website
- **Score ≤ 50**: 🟢 **Safe** - Appears legitimate (but always be cautious)

### Example Calculations

**Example 1: Safe Website**
```
URL: https://google.com
- Has HTTPS: 0 points
- No "@" symbol: 0 points
- Length 25 chars: 0 points
- One dash: 0 points
Total Score: 0/100 ✅ Safe
```

**Example 2: Suspicious Website**
```
URL: http://example@malicious.com-phishing.xyz
- No HTTPS: +25 points
- Contains "@": +30 points
- Length 41 chars: 0 points
- Multiple dashes: +10 points
Total Score: 65/100 ⚠️ Phishing
```

## 📁 Project Structure

```
phishing-detection-system/
│
├── client/                          # React Frontend
│   ├── public/
│   │   └── index.html               # HTML entry point
│   ├── src/
│   │   ├── components/
│   │   │   ├── UrlChecker.js        # URL input component
│   │   │   ├── ResultDisplay.js     # Result display component
│   │   │   ├── HistoryTable.js      # History table component
│   │   │   └── Stats.js             # Statistics component
│   │   ├── App.js                   # Main app component
│   │   ├── App.css                  # Styles (dark mode included)
│   │   ├── index.js                 # React entry point
│   │   └── .gitignore
│   ├── package.json
│   └── .gitignore
│
├── server/                          # Node.js Backend
│   ├── server.js                    # Main Express server
│   ├── package.json
│   └── .gitignore
│
├── data/
│   └── history.json                 # Scan history storage
│
└── README.md                        # This file
```

## 🧪 Example Test URLs

### Safe Websites (Score: 0-30)
```
https://google.com
https://github.com
https://stackoverflow.com
https://www.amazon.com
https://www.netflix.com
https://twitter.com
https://facebook.com
```

### Phishing Examples (Score: 50-100)
```
http://example@malicious.com-phishing.xyz
http://paypal-security-check-your-account.com
https://secure@bank-login-update-account-verify.com-official.xyz
http://amazon-account-verify-1234567890abcdef.suspicious-domain.com
https://apple@official-account-recovery-update.com-security.xyz
```

### Medium Risk (Score: 30-50)
```
http://example.com
http://very-long-domain-with-many-hyphens-inside-the-url.com
```

## 🔍 How to Test

1. **Open the application**: http://localhost:3000
2. **Enter a test URL** in the input field
3. **Click "Check Website"** button
4. **View the result**:
   - 🟢 Green box = Safe website
   - 🔴 Red box = Phishing website
5. **Check the history** section below to see all scans
6. **Use buttons** to:
   - 📥 Export history as JSON
   - 🗑️ Clear all history
   - 🌙 Toggle dark mode

## 📊 Sample Test Workflow

```
1. Check: https://google.com
   → Result: Safe (0/100)

2. Check: http://example@malicious.com-phishing.xyz
   → Result: Phishing (65/100)

3. Check: http://example.com
   → Result: Safe (25/100)

4. View History
   → Shows all 3 scans with details

5. Export History
   → Downloads JSON file with all scans

6. Clear History
   → Removes all scans from database
```

## 🐛 Troubleshooting

### Port Already in Use

**Problem:** `EADDRINUSE: address already in use :::5000`

**Solution:**
```bash
# Find process using port 5000
lsof -i :5000

# Kill the process
kill -9 <PID>

# Or change port in server.js
```

### CORS Errors

**Problem:** `Access to XMLHttpRequest blocked by CORS policy`

**Solution:** 
- Ensure server is running on port 5000
- Check proxy in client/package.json: `"proxy": "http://localhost:5000"`

### npm install Errors

**Problem:** `npm ERR! code ERESOLVE`

**Solution:**
```bash
# Try with legacy peer deps flag
npm install --legacy-peer-deps
```

### History Not Persisting

**Problem:** History disappears after restart

**Solution:**
- Check `data/history.json` exists and is readable
- Ensure write permissions: `chmod 644 data/history.json`
- Check server logs for file system errors

### Frontend Not Loading

**Problem:** Blank page or 404 errors

**Solution:**
```bash
# Clear cache and reinstall
cd client
rm -rf node_modules package-lock.json
npm install
npm start
```

### Axios Connection Refused

**Problem:** `Error: connect ECONNREFUSED 127.0.0.1:5000`

**Solution:**
- Start backend server first in Terminal 1
- Ensure both ports (3000 and 5000) are free
- Check firewall settings

## 🚀 Performance Tips

1. **Optimize for Production:**
   ```bash
   # Create production build
   cd client
   npm run build
   ```

2. **Clean Old History:**
   - Use "Clear History" button to remove old scans
   - Or delete and recreate `data/history.json`

3. **Monitor Storage:**
   - Each entry is ~500 bytes
   - 1000 entries = ~500KB
   - JSON file is human-readable and portable

## 📝 Limitations

- Local file storage only (best for <10,000 scans)
- No real-time threat intelligence
- Rule-based detection (not machine learning)
- Single server instance (no clustering)

## 🔐 Security Notes

- ✅ No data sent to external services
- ✅ All processing done locally
- ✅ HTTPS recommended in production
- ⚠️ History stored in plain text (consider encryption for sensitive data)

## 📄 License

MIT License - Feel free to use and modify

## 👨‍💻 Author

Created as an educational cybersecurity project.

## 🤝 Contributing

Feel free to fork, modify, and improve this project!

## 📞 Support

For issues and questions:
1. Check the Troubleshooting section
2. Review API documentation
3. Check console logs in both frontend and backend

---

**Happy scanning! 🛡️ Stay secure!**
