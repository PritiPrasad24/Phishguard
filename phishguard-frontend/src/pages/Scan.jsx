import { useState } from "react";
import { request } from "../api";
import ResultCard from "../components/ResultCard";

export default function Scan({ token, onLogout }) {
  const [mode, setMode] = useState("url");
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const isUrl = mode === "url";

  function switchMode(next) {
    setMode(next);
    setText("");
    setError("");
    setResult(null);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setResult(null);
    setLoading(true);
    try {
      const data = isUrl
        ? await request("/scan/url", { method: "POST", token, body: { url: text } })
        : await request("/scan/message", { method: "POST", token, body: { message: text } });
      setResult(data);
    } catch (err) {
      if (err.status === 401) {
        onLogout();
        return;
      }
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="narrow">
      <h1>Is this link or message safe?</h1>
      <p className="lead">
        Paste it below. PhishGuard checks it for common scam signs and tells
        you why it looks risky or safe.
      </p>

      <div className="seg" role="group" aria-label="What do you want to check?">
        <button type="button" aria-pressed={isUrl} onClick={() => switchMode("url")}>
          Link
        </button>
        <button type="button" aria-pressed={!isUrl} onClick={() => switchMode("message")}>
          Message
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="scan-input">{isUrl ? "Link to check" : "Message to check"}</label>
          {isUrl ? (
            <input
              id="scan-input"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="https://example.com/login"
              required
            />
          ) : (
            <textarea
              id="scan-input"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Paste the SMS or email text here"
              maxLength={5000}
              required
            />
          )}
        </div>

        {error && <p className="error" role="alert">{error}</p>}

        <button className="btn" type="submit" disabled={loading}>
          {loading ? "Checking…" : isUrl ? "Check link" : "Check message"}
        </button>
      </form>

      {result && <ResultCard scan={result} />}
    </div>
  );
}