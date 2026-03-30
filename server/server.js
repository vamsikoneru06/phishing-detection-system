const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const fs = require("fs");
const path = require("path");
const { v4: uuidv4 } = require("uuid");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Data file path
const dataDir = path.join(__dirname, "../data");
const dataFile = path.join(dataDir, "history.json");

// Ensure data directory and file exist
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

if (!fs.existsSync(dataFile)) {
  fs.writeFileSync(dataFile, JSON.stringify([], null, 2));
}

// ==================== PHISHING DETECTION LOGIC ====================

/**
 * Analyzes URL for phishing risk
 * Scoring system:
 * - URL contains "@" → +30 risk
 * - No HTTPS → +25 risk
 * - URL length > 75 → +20 risk
 * - Contains "-" → +10 risk
 * Final: score > 50 → "Phishing", else → "Safe"
 */
function analyzeUrl(url) {
  let score = 0;
  const riskFactors = [];

  try {
    // Validate URL format
    new URL(url);
  } catch (error) {
    return {
      score: 100,
      status: "Phishing",
      details: "Invalid URL format",
    };
  }

  // Check 1: URL contains "@" (phishing tactic to hide real domain)
  if (url.includes("@")) {
    score += 30;
    riskFactors.push("Contains @ symbol");
  }

  // Check 2: No HTTPS protocol
  if (!url.startsWith("https://")) {
    score += 25;
    riskFactors.push("Not using HTTPS");
  }

  // Check 3: URL length > 75 characters (suspicious obfuscation)
  if (url.length > 75) {
    score += 20;
    riskFactors.push("Unusually long URL");
  }

  // Check 4: Contains multiple "-" characters (domain spoofing)
  const dashCount = (url.match(/-/g) || []).length;
  if (dashCount > 2) {
    score += 10;
    riskFactors.push("Multiple dashes in URL");
  }

  // Determine status
  const status = score > 50 ? "Phishing" : "Safe";

  return {
    score: Math.min(score, 100),
    status,
    riskFactors,
  };
}

// ==================== FILE OPERATIONS ====================

/**
 * Read history from JSON file
 */
function readHistory() {
  try {
    const data = fs.readFileSync(dataFile, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Error reading history:", error);
    return [];
  }
}

/**
 * Write history to JSON file
 */
function writeHistory(history) {
  try {
    fs.writeFileSync(dataFile, JSON.stringify(history, null, 2));
    return true;
  } catch (error) {
    console.error("Error writing history:", error);
    return false;
  }
}

/**
 * Add new scan result to history
 */
function addToHistory(url, status, score, riskFactors) {
  const history = readHistory();
  const newEntry = {
    id: uuidv4(),
    url,
    status,
    score,
    riskFactors,
    timestamp: new Date().toISOString(),
    date: new Date().toLocaleDateString("en-IN"),
    time: new Date().toLocaleTimeString("en-IN"),
  };

  history.unshift(newEntry); // Add to beginning (newest first)
  writeHistory(history);
  return newEntry;
}

// ==================== API ENDPOINTS ====================

/**
 * Health check endpoint
 */
app.get("/api/health", (req, res) => {
  res.json({ status: "Server is running", timestamp: new Date() });
});

/**
 * POST /api/check-url
 * Analyzes a URL for phishing risk
 * Body: { url: "string" }
 * Response: { id, url, status, score, riskFactors, timestamp }
 */
app.post("/api/check-url", (req, res) => {
  try {
    const { url } = req.body;

    // Validate input
    if (!url || typeof url !== "string") {
      return res.status(400).json({
        error: "URL is required and must be a string",
      });
    }

    // Normalize URL (add https if no protocol)
    let normalizedUrl = url.trim();
    if (!normalizedUrl.startsWith("http://") && !normalizedUrl.startsWith("https://")) {
      normalizedUrl = "https://" + normalizedUrl;
    }

    // Analyze URL
    const analysis = analyzeUrl(normalizedUrl);

    // Add to history
    const result = addToHistory(
      normalizedUrl,
      analysis.status,
      analysis.score,
      analysis.riskFactors
    );

    res.json(result);
  } catch (error) {
    console.error("Error in /api/check-url:", error);
    res.status(500).json({
      error: "Internal server error",
      message: error.message,
    });
  }
});

/**
 * GET /api/history
 * Returns all previously checked URLs
 * Query params: ?limit=50 (optional)
 */
app.get("/api/history", (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 100;
    const history = readHistory();
    const limitedHistory = history.slice(0, limit);

    res.json({
      total: history.length,
      count: limitedHistory.length,
      data: limitedHistory,
    });
  } catch (error) {
    console.error("Error in /api/history:", error);
    res.status(500).json({
      error: "Internal server error",
      message: error.message,
    });
  }
});

/**
 * GET /api/history/:id
 * Get a specific scan result by ID
 */
app.get("/api/history/:id", (req, res) => {
  try {
    const { id } = req.params;
    const history = readHistory();
    const entry = history.find((item) => item.id === id);

    if (!entry) {
      return res.status(404).json({ error: "Scan result not found" });
    }

    res.json(entry);
  } catch (error) {
    console.error("Error in /api/history/:id:", error);
    res.status(500).json({
      error: "Internal server error",
      message: error.message,
    });
  }
});

/**
 * DELETE /api/history
 * Clear all history
 */
app.delete("/api/history", (req, res) => {
  try {
    writeHistory([]);
    res.json({
      message: "History cleared successfully",
      totalDeleted: readHistory().length,
    });
  } catch (error) {
    console.error("Error in DELETE /api/history:", error);
    res.status(500).json({
      error: "Internal server error",
      message: error.message,
    });
  }
});

/**
 * GET /api/history/export/json
 * Export history as JSON file
 */
app.get("/api/history/export/json", (req, res) => {
  try {
    const history = readHistory();
    res.setHeader("Content-Type", "application/json");
    res.setHeader("Content-Disposition", "attachment; filename=history.json");
    res.json(history);
  } catch (error) {
    console.error("Error in export:", error);
    res.status(500).json({
      error: "Internal server error",
      message: error.message,
    });
  }
});

/**
 * GET /api/stats
 * Get statistics about scanned URLs
 */
app.get("/api/stats", (req, res) => {
  try {
    const history = readHistory();
    const phishingCount = history.filter((item) => item.status === "Phishing").length;
    const safeCount = history.filter((item) => item.status === "Safe").length;
    const averageScore =
      history.length > 0
        ? (history.reduce((sum, item) => sum + item.score, 0) / history.length).toFixed(2)
        : 0;

    res.json({
      totalScans: history.length,
      phishingDetected: phishingCount,
      safeWebsites: safeCount,
      averageRiskScore: parseFloat(averageScore),
      phishingPercentage: history.length > 0 ? ((phishingCount / history.length) * 100).toFixed(2) : 0,
    });
  } catch (error) {
    console.error("Error in /api/stats:", error);
    res.status(500).json({
      error: "Internal server error",
      message: error.message,
    });
  }
});

// ==================== ERROR HANDLING ====================

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: "Not Found",
    path: req.path,
    method: req.method,
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({
    error: "Internal Server Error",
    message: err.message,
  });
});

// ==================== START SERVER ====================

app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════════════════╗
║   AI-Based Phishing Website Detection System               ║
║   Backend Server Running                                   ║
╠════════════════════════════════════════════════════════════╣
║   Server: http://localhost:${PORT}                              ║
║   Health Check: http://localhost:${PORT}/api/health            ║
║   API Docs: See README.md for endpoint documentation      ║
╚════════════════════════════════════════════════════════════╝
  `);
});

module.exports = app;
