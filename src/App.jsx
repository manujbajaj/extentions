import React, { useState } from "react";

export default function App() {
  const [score, setScore] = useState(null);
  const [words, setWords] = useState([]);

  const analyze = () => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      chrome.tabs.sendMessage(
        tabs[0].id,
        { type: "analyze" },
        (response) => {
          setScore(response.score);
          setWords(response.found);
        }
      );
    });
  };

  return (
    <div style={{ width: 280, padding: 20, fontFamily: "sans-serif" }}>
      <h2>🔒 PhishGuard</h2>
      <p>Protect yourself from phishing scams</p>

      <button
        style={{
          width: "100%",
          padding: 10,
          borderRadius: 6,
          border: "none",
          background: "#0066ff",
          color: "white",
          cursor: "pointer",
          marginBottom: 20
        }}
        onClick={analyze}
      >
        Scan Page
      </button>

      {score !== null && (
        <>
          <h3>Risk Score: {score}/100</h3>

          {score >= 60 ? (
            <p style={{ color: "red" }}>⚠ High Risk!</p>
          ) : score >= 20 ? (
            <p style={{ color: "orange" }}>⚡ Medium Risk</p>
          ) : (
            <p style={{ color: "green" }}>🟢 Safe</p>
          )}

          <h4>Suspicious Phrases:</h4>
          {words.length === 0 ? (
            <p>None found</p>
          ) : (
            <ul>
              {words.map((w, i) => (
                <li key={i}>{w}</li>
              ))}
            </ul>
          )}
        </>
      )}
    </div>
  );
}
