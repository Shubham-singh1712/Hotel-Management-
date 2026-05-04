import { BrowserRouter, Link, Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { Dashboard } from "./pages/Dashboard";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { BackendStatus } from "./components/BackendStatus";

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">H</div>
          <div>
            <div className="brand-name">Hotel Management</div>
            <div className="brand-tag">React + FastAPI + MySQL</div>
          </div>
        </div>
        <nav className="nav">
          <Link className="nav__link" to="/">
            Dashboard
          </Link>
          <Link className="nav__link" to="/login">
            Sign in
          </Link>
          <Link className="nav__link" to="/register">
            Register
          </Link>
        </nav>
        <div className="sidebar__footer">
          <BackendStatus />
          <p className="sidebar__hint">API docs: <code>/docs</code> on port 8000</p>
        </div>
      </aside>
      <main className="main">{children}</main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Shell>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Shell>
      </BrowserRouter>
    </AuthProvider>
  );
}
