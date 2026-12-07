import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { request } from "../api";
import ResultCard from "../components/ResultCard";

const LEVEL_CLASS = { Low: "low", Medium: "mid", High: "high" };

export default function History({ token, onLogout }) {
  const [scans, setScans] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    request("/scan/history", { token })
      .then(setScans)
      .catch((err) => {
        if (err.status === 401) onLogout();
        else setError(err.message);
      });
  }, [token, onLogout]);

  return (
    <div className="history">
      <h1>Your past checks</h1>

      {error && <p className="error" role="alert">{error}</p>}
      {!error && scans === null && <p className="lead">Loading your checks…</p>}

      {scans && scans.length === 0 && (
        <p className="lead">
          No checks yet. <Link to="/">Check a link or message</Link> and it
          will show up here.
        </p>
      )}

      {scans && scans.length > 0 && (
        <ul className="scan-list">
          {scans.map((scan) => (
            <li key={scan._id}>
              <details className="scan">
                <summary>
                  <span className="type">{scan.type === "url" ? "Link" : "Message"}</span>
                  <span className="scan-input">{scan.input}</span>
                  <span className={`chip ${LEVEL_CLASS[scan.riskLevel]}`}>
                    {scan.riskLevel} · {scan.riskScore}
                  </span>
                </summary>
                <div className="scan-body">
  <p className="when">{new Date(scan.createdAt).toLocaleString()}</p>
  <p className="full-input">{scan.input}</p>
  <ResultCard scan={scan} />
</div>
              </details>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}