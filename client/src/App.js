import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";
import UrlChecker from "./components/UrlChecker";
import ResultDisplay from "./components/ResultDisplay";
import HistoryTable from "./components/HistoryTable";
import Stats from "./components/Stats";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [currentResult, setCurrentResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [history, setHistory] = useState([]);
  const [stats, setStats] = useState(null);

  // Load dark mode preference from localStorage
  useEffect(() => {
    const savedDarkMode = localStorage.getItem("darkMode");
    if (savedDarkMode) {
      setDarkMode(JSON.parse(savedDarkMode));
    }
  }, []);

  // Update dark mode in DOM and localStorage
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);

  // Fetch history and stats on component mount
  useEffect(() => {
    fetchHistory();
    fetchStats();
  }, []);

  // Handle URL check
  const handleCheckUrl = async (url) => {
    setLoading(true);
    setError(null);
    setCurrentResult(null);

    try {
      const response = await axios.post("/api/check-url", { url });
      setCurrentResult(response.data);
      fetchHistory();
      fetchStats();
    } catch (err) {
      console.error("Error checking URL:", err);
      setError(
        err.response?.data?.error || "Failed to check URL. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Fetch history from server
  const fetchHistory = async () => {
    try {
      const response = await axios.get("/api/history");
      setHistory(response.data.data || []);
    } catch (err) {
      console.error("Error fetching history:", err);
    }
  };

  // Fetch statistics
  const fetchStats = async () => {
    try {
      const response = await axios.get("/api/stats");
      setStats(response.data);
    } catch (err) {
      console.error("Error fetching stats:", err);
    }
  };

  // Clear history
  const handleClearHistory = async () => {
    if (
      window.confirm(
        "Are you sure you want to clear all history? This action cannot be undone."
      )
    ) {
      try {
        await axios.delete("/api/history");
        setHistory([]);
        setCurrentResult(null);
        fetchStats();
        alert("History cleared successfully!");
      } catch (err) {
        console.error("Error clearing history:", err);
        setError("Failed to clear history. Please try again.");
      }
    }
  };

  // Export history as JSON
  const handleExportHistory = async () => {
    try {
      const response = await axios.get("/api/history/export/json");
      const dataStr = JSON.stringify(response.data, null, 2);
      const dataBlob = new Blob([dataStr], { type: "application/json" });
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `phishing-history-${new Date().toISOString().slice(0, 10)}.json`;
      link.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Error exporting history:", err);
      setError("Failed to export history. Please try again.");
    }
  };

  return (
    <div className="container">
      {/* Header */}
      <div className="header">
        <h1>🛡️ Phishing Detection System</h1>
        <p>AI-Powered Website Safety Analysis</p>
      </div>

      {/* Top Controls */}
      <div className="top-controls">
        <button
          className="btn btn-toggle-dark"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
        {history.length > 0 && (
          <>
            <button className="btn btn-success" onClick={handleExportHistory}>
              📥 Export History
            </button>
            <button className="btn btn-danger" onClick={handleClearHistory}>
              🗑️ Clear History
            </button>
          </>
        )}
      </div>

      {/* Stats */}
      {stats && <Stats stats={stats} />}

      {/* URL Checker */}
      <div className="card">
        <UrlChecker onCheckUrl={handleCheckUrl} loading={loading} />
      </div>

      {/* Error Message */}
      {error && (
        <div className="card" style={{ borderLeft: "4px solid var(--danger-color)" }}>
          <p style={{ color: "var(--danger-color)", fontWeight: "600" }}>
            ❌ {error}
          </p>
        </div>
      )}

      {/* Result Display */}
      {currentResult && !loading && (
        <div className="card">
          <ResultDisplay result={currentResult} />
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="card">
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Analyzing URL...</p>
          </div>
        </div>
      )}

      {/* History */}
      <div className="card">
        <HistoryTable history={history} onRefresh={fetchHistory} />
      </div>

      {/* Footer */}
      <div style={{ textAlign: "center", marginTop: "40px", color: "var(--text-light)" }}>
        <p>
          🔒 Your privacy is important. All data is processed locally and never
          shared.
        </p>
        <p style={{ marginTop: "10px", fontSize: "0.875rem" }}>
          © 2024 Phishing Detection System. All rights reserved.
        </p>
      </div>
    </div>
  );
}

export default App;
