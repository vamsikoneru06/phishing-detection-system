# 🚀 Quick Start Guide

Get the Phishing Detection System running in 5 minutes!

## Prerequisites

- Node.js installed (v14+)
- npm installed
- 2 terminal windows

## Installation (2 minutes)

### Step 1: Backend Setup
```bash
cd server
npm install
```

### Step 2: Frontend Setup
```bash
cd ../client
npm install
```

## Running (30 seconds)

### Terminal 1: Start Server
```bash
cd server
npm start
```

### Terminal 2: Start Client
```bash
cd client
npm start
```

## Done! 🎉

- Frontend: http://localhost:3000
- Backend: http://localhost:5000

## First Test (1 minute)

1. Go to http://localhost:3000
2. Enter: `google.com`
3. Click "Check Website"
4. See result: ✅ Safe
5. Try another: `http://example@malicious.com-phishing.xyz`
6. See result: ⚠️ Phishing

## Files Modified/Created

```
✅ server/
   ✅ server.js (Main backend)
   ✅ package.json
   ✅ .gitignore

✅ client/
   ✅ src/App.js (Main app)
   ✅ src/App.css (Styles)
   ✅ src/components/* (UI Components)
   ✅ src/index.js
   ✅ public/index.html
   ✅ package.json
   ✅ .gitignore

✅ data/
   ✅ history.json (Auto-created)

✅ README.md (Full documentation)
```

## Common Issues & Fixes

| Issue | Fix |
|-------|-----|
| Port 5000 in use | `kill -9 $(lsof -t -i:5000)` |
| Module not found | `npm install` in both directories |
| CORS error | Ensure backend on port 5000 |
| Blank page | Check browser console for errors |

## Key Features Ready to Use

✅ URL Phishing Detection
✅ Risk Scoring (0-100)
✅ Scan History
✅ Dark Mode
✅ Export History as JSON
✅ Statistics Dashboard
✅ Real-time Results
✅ Color-coded Results (Green/Red)

## What's Under the Hood?

**Detection Algorithm:**
- URL contains @: +30 points
- No HTTPS: +25 points
- URL length > 75: +20 points
- Multiple dashes: +10 points
- **Score > 50 = Phishing**

**Storage:**
- JSON file at `data/history.json`
- No database required
- All data stored locally

## Next Steps

1. ✅ Test with example URLs
2. ✅ Explore dark mode (button in top-right)
3. ✅ Clear history and export features
4. ✅ Check API endpoints at `/api/*`

---

**Stuck? See full README.md for detailed troubleshooting!**
