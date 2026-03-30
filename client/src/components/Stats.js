import React from "react";

function Stats({ stats }) {
  if (!stats) return null;

  return (
    <div className="stats-container">
      <div className="stat-card">
        <div className="stat-label">Total Scans</div>
        <div className="stat-number">{stats.totalScans}</div>
      </div>

      <div className="stat-card danger">
        <div className="stat-label">Phishing Detected</div>
        <div className="stat-number">{stats.phishingDetected}</div>
        <div style={{ fontSize: "0.875rem", marginTop: "5px" }}>
          {stats.phishingPercentage}%
        </div>
      </div>

      <div className="stat-card success">
        <div className="stat-label">Safe Websites</div>
        <div className="stat-number">{stats.safeWebsites}</div>
      </div>

      <div className="stat-card">
        <div className="stat-label">Avg Risk Score</div>
        <div className="stat-number">{stats.averageRiskScore}</div>
        <div style={{ fontSize: "0.875rem", marginTop: "5px" }}>out of 100</div>
      </div>
    </div>
  );
}

export default Stats;
