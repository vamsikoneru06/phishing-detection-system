import React from "react";

function HistoryTable({ history, onRefresh }) {
  const truncateUrl = (url, maxLength = 50) => {
    return url.length > maxLength ? url.substring(0, maxLength) + "..." : url;
  };

  if (!history || history.length === 0) {
    return (
      <div>
        <h2 style={{ marginBottom: "20px", fontSize: "1.5rem" }}>Scan History</h2>
        <div className="empty-state">
          <p style={{ fontSize: "1.1rem" }}>📋 No scans yet</p>
          <p style={{ marginTop: "10px" }}>
            Start by checking a website above to build your history.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="history-section">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <h2 style={{ fontSize: "1.5rem" }}>
          Scan History ({history.length})
        </h2>
        <button
          className="btn btn-primary"
          onClick={onRefresh}
          style={{ padding: "8px 16px", fontSize: "0.9rem" }}
        >
          🔄 Refresh
        </button>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Website URL</th>
              <th>Status</th>
              <th>Risk Score</th>
              <th>Date & Time</th>
            </tr>
          </thead>
          <tbody>
            {history.map((entry, index) => (
              <tr key={entry.id || index}>
                <td title={entry.url}>
                  <code style={{ fontSize: "0.85rem" }}>
                    {truncateUrl(entry.url)}
                  </code>
                </td>
                <td>
                  <span
                    className={`status-badge ${
                      entry.status === "Safe" ? "safe" : "phishing"
                    }`}
                  >
                    {entry.status === "Safe" ? "✅ Safe" : "⚠️ Phishing"}
                  </span>
                </td>
                <td>
                  <div>
                    <strong>{entry.score}/100</strong>
                    <div className="score-bar">
                      <div
                        className={`score-fill ${
                          entry.score <= 30
                            ? "low"
                            : entry.score <= 70
                            ? "medium"
                            : "high"
                        }`}
                        style={{
                          width: `${entry.score}%`,
                        }}
                      ></div>
                    </div>
                  </div>
                </td>
                <td style={{ fontSize: "0.875rem" }}>
                  <div>{entry.date}</div>
                  <div style={{ color: "var(--text-light)" }}>{entry.time}</div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Table Footer */}
      <div
        style={{
          marginTop: "15px",
          padding: "10px",
          backgroundColor: "var(--bg-light)",
          borderRadius: "8px",
          fontSize: "0.875rem",
          color: "var(--text-light)",
          textAlign: "center",
        }}
      >
        Showing latest {history.length} scans
      </div>
    </div>
  );
}

export default HistoryTable;
