import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { BackendStatus } from "../components/BackendStatus";

export function Dashboard() {
  const { user, logout, loading } = useAuth();

  if (loading) {
    return (
      <div className="panel">
        <p>Loading session…</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="panel">
        <h1 className="panel__title">Welcome</h1>
        <p className="panel__lead">Sign in to connect to the Hotel Management API.</p>
        <div className="panel__actions">
          <Link className="btn btn--primary" to="/login">
            Sign in
          </Link>
          <Link className="btn btn--ghost" to="/register">
            Register
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="panel">
      <div className="panel__header">
        <div>
          <h1 className="panel__title">Dashboard</h1>
          <p className="panel__lead">
            Signed in as <strong>{user.full_name}</strong> ({user.email})
          </p>
        </div>
        <BackendStatus />
      </div>
      <p className="panel__muted">
        JWT authentication is active. Extend this area with rooms, bookings, and billing screens wired to
        your FastAPI routes.
      </p>
      <button type="button" className="btn btn--ghost" onClick={logout}>
        Sign out
      </button>
    </div>
  );
}
