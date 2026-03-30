import React, { useState } from "react";

function UrlChecker({ onCheckUrl, loading }) {
  const [url, setUrl] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (url.trim()) {
      onCheckUrl(url);
      setUrl("");
    }
  };

  const handleExampleClick = (exampleUrl) => {
    setUrl(exampleUrl);
  };

  return (
    <div>
      <h2 style={{ marginBottom: "20px", fontSize: "1.5rem" }}>
        Check Website Safety
      </h2>

      <form onSubmit={handleSubmit}>
        <div className="url-input-container">
          <input
            type="text"
            placeholder="Enter website URL (e.g., example.com or https://example.com)"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            disabled={loading}
            required
          />
          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading || !url.trim()}
          >
            {loading ? "Checking..." : "🔍 Check Website"}
          </button>
        </div>
      </form>

      {/* Quick Examples */}
      <div style={{ marginTop: "20px" }}>
        <p style={{ fontSize: "0.875rem", color: "var(--text-light)", marginBottom: "10px" }}>
          Try these examples:
        </p>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <button
            className="btn"
            style={{
              backgroundColor: "var(--bg-light)",
              color: "var(--text-dark)",
              border: "1px solid var(--border-color)",
            }}
            onClick={() => handleExampleClick("https://google.com")}
            disabled={loading}
          >
            google.com (Safe)
          </button>
          <button
            className="btn"
            style={{
              backgroundColor: "var(--bg-light)",
              color: "var(--text-dark)",
              border: "1px solid var(--border-color)",
            }}
            onClick={() => handleExampleClick("http://example@malicious.com-phishing.xyz")}
            disabled={loading}
          >
            phishing example
          </button>
          <button
            className="btn"
            style={{
              backgroundColor: "var(--bg-light)",
              color: "var(--text-dark)",
              border: "1px solid var(--border-color)",
            }}
            onClick={() => handleExampleClick("https://github.com")}
            disabled={loading}
          >
            github.com (Safe)
          </button>
        </div>
      </div>

      {/* Info Box */}
      <div
        style={{
          marginTop: "20px",
          padding: "15px",
          backgroundColor: "var(--bg-light)",
          borderRadius: "8px",
          fontSize: "0.875rem",
          color: "var(--text-light)",
        }}
      >
        <strong>ℹ️ How it works:</strong>
        <ul style={{ marginTop: "10px", marginLeft: "20px" }}>
          <li>Checks for suspicious URL patterns</li>
          <li>Analyzes protocol, length, and special characters</li>
          <li>Provides risk scoring (0-100)</li>
          <li>Stores history locally</li>
        </ul>
      </div>
    </div>
  );
}

export default UrlChecker;
