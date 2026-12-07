import { Link, NavLink } from "react-router-dom";

export default function Navbar({ user, onLogout }) {
  return (
    <header className="nav">
      <Link to="/" className="brand">PhishGuard</Link>
      {user && (
        <nav className="nav-links" aria-label="Main">
          <NavLink to="/" end>Check</NavLink>
          <NavLink to="/history">History</NavLink>
          <span className="who">{user.name}</span>
          <button className="link-btn" onClick={onLogout}>Log out</button>
        </nav>
      )}
    </header>
  );
}