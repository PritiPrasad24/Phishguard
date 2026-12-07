import { useState } from "react";
import { request } from "../api";
import RiskMeter from "../components/RiskMeter";

export default function Auth({ onLogin }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const isRegister = mode === "register";

  function update(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (isRegister) {
        await request("/auth/register", { method: "POST", body: form });
      }
      const data = await request("/auth/login", {
        method: "POST",
        body: { email: form.email, password: form.password },
      });
      onLogin(data.token, data.user);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth">
      <section className="auth-copy">
        <h1>Check before you click.</h1>
        <p>
          Paste a suspicious link or message. PhishGuard shows how risky it
          looks and explains why, in plain words.
        </p>
        <div className="demo">
          <p className="demo-title">Example: a fake bank alert</p>
          <RiskMeter score={82} />
          <ul>
            <li>Uses a link shortener that hides the real destination</li>
            <li>Pressures you to act now or lose access</li>
          </ul>
        </div>
      </section>

      <section className="auth-card">
        <h2>{isRegister ? "Create your account" : "Log in"}</h2>
        <form onSubmit={handleSubmit}>
          {isRegister && (
            <div className="field">
              <label htmlFor="name">Name</label>
              <input id="name" name="name" value={form.name} onChange={update} required />
            </div>
          )}
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" value={form.email} onChange={update} required />
          </div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              value={form.password}
              onChange={update}
              minLength={6}
              required
            />
          </div>

          {error && <p className="error" role="alert">{error}</p>}

          <button className="btn" type="submit" disabled={loading}>
            {loading ? "Please wait…" : isRegister ? "Create account" : "Log in"}
          </button>
        </form>

        <p className="switch">
          {isRegister ? "Already have an account?" : "New to PhishGuard?"}{" "}
          <button
            className="link-btn"
            type="button"
            onClick={() => {
              setMode(isRegister ? "login" : "register");
              setError("");
            }}
          >
            {isRegister ? "Log in" : "Create an account"}
          </button>
        </p>
      </section>
    </div>
  );
}