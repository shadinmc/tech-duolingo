import { Link, useNavigate } from "react-router-dom";
import { logout, getUser } from "../services/authService";

export default function Navbar() {
  const navigate = useNavigate();
  const user = getUser();

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar navbar-dark bg-dark px-4">
      <span className="navbar-brand">CodeVocab</span>

      {user.role === "USER" && (
        <div className="d-flex gap-3">
          <Link className="nav-link text-light" to="/dashboard">
            Home
          </Link>

          <Link className="nav-link text-light" to="/courses">
            Quiz
          </Link>

          {/* ✅ Learning Path added here */}
          <Link className="nav-link text-light" to="/learning-path">
            Learning Path
          </Link>

          <Link className="nav-link text-light" to="/progress">
            Progress
          </Link>

          <Link className="nav-link text-light" to="/scores">
            Scores
          </Link>
        </div>
      )}

      <button className="btn btn-danger" onClick={handleLogout}>
        Logout
      </button>
    </nav>
  );
}
