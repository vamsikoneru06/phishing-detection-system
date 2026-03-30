import React from "react";

function ResultDisplay({ result }) {
  const isSafe = result.status === "Safe";
  const statusIcon = isSafe ? "✅" : "⚠️";
  const riskLevel =
    result.score <= 30 ? "Low" : result.score <= 70 ? "Medium" : "High";

  // Determine score bar color
  let scoreBarClass = "low";
  if (result.score > 30 && result.score <= 70) {
    scoreBarClass = "medium";
  } else if (result.score > 70) {
    scoreBarClass = "high";
  }

  return (
    <div>
      <h2 style={{ marginBottom: "20px", fontSize: "1.5rem" }}>Analysis Result</h2>

      <div className={`result-box ${isSafe ? "safe" : "phishing"}`}>
        <p style={{ color: "var(--text-light)", marginBottom: "15px" }}>
          Analyzed: <strong>{result.url}</strong>
        </p>

        <div className="status-label">
          {statusIcon} {result.status}
        </div>

        <div className="risk-score">{result.score}/100</div>

        <div style={{ marginBottom: "15px" }}>
          <p style={{ fontSize: "0.875rem", color: "var(--text-light)" }}>
            Risk Level: <strong>{riskLevel}</strong>
          </p>
          <div className="score-bar">
            <div
              className={`score-fill ${scoreBarClass}`}
              style={{
                width: `${result.score}%`,
              }}
            ></div>
          </div>
        </div>

        {result.riskFactors && result.riskFactors.length > 0 && (
          <div className="risk-factors">
            <h4>Detected Risk Factors:</h4>
            <ul>
              {result.riskFactors.map((factor, index) => (
                <li key={index}>{factor}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Safety Recommendations */}
        <div
          style={{
            marginTop: "20px",
            padding: "15px",
            backgroundColor: "var(--bg-light)",
            borderRadius: "8px",
            fontSize: "0.875rem",
          }}
        >
          <strong>💡 Recommendation:</strong>
          <p style={{ marginTop: "10px", color: "var(--text-light)" }}>
            {isSafe
              ? "✅ This website appears to be safe. However, always exercise caution and verify before entering sensitive information."
              : "⚠️ This website shows signs of phishing. We recommend avoiding this site and reporting it to relevant authorities."}
          </p>
        </div>
      </div>

      {/* Additional Info */}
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
        <strong>📊 Analysis Details:</strong>
        <ul style={{ marginTop: "10px", marginLeft: "20px" }}>
          <li>
            <strong>URL Contains @:</strong> Attackers use "@" to hide real domain
          </li>
          <li>
            <strong>HTTPS Protocol:</strong> Secure websites use HTTPS encryption
          </li>
          <li>
            <strong>URL Length:</strong> Suspiciously long URLs may hide real domain
          </li>
          <li>
            <strong>Domain Hyphens:</strong> Multiple dashes suggest domain spoofing
          </li>
        </ul>
      </div>

      {/* Timestamp */}
      <div
        style={{
          marginTop: "15px",
          textAlign: "right",
          fontSize: "0.75rem",
          color: "var(--text-light)",
        }}
      >
        Analyzed at: {new Date(result.timestamp).toLocaleString("en-IN")}
      </div>
    </div>
  );
}

export default ResultDisplay;
