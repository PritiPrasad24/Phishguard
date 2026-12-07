import { useCallback, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Auth from "./pages/Auth";
import Scan from "./pages/Scan";
import History from "./pages/History";

function readUser() {
  try {
    return JSON.parse(localStorage.getItem("user"));
  } catch {
    return null;
  }
}

export default function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [user, setUser] = useState(readUser());

  const login = (newToken, newUser) => {
    localStorage.setItem("token", newToken);
    localStorage.setItem("user", JSON.stringify(newUser));
    setToken(newToken);
    setUser(newUser);
  };

  const logout = useCallback(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken(null);
    setUser(null);
  }, []);

  return (
    <>
      <Navbar user={token ? user : null} onLogout={logout} />
      <main className="page">
        <Routes>
          <Route
            path="/login"
            element={token ? <Navigate to="/" /> : <Auth onLogin={login} />}
          />
          <Route
            path="/"
            element={token ? <Scan token={token} onLogout={logout} /> : <Navigate to="/login" />}
          />
          <Route
            path="/history"
            element={token ? <History token={token} onLogout={logout} /> : <Navigate to="/login" />}
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </>
  );
}