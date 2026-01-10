import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { login } from "../services/authService";
import "bootstrap/dist/css/bootstrap.min.css";

export default function LoginForm() {
  const navigate = useNavigate();
  const { role } = useParams();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const mockDB = {
    user: { username: "user", password: "user123" },
    admin: { username: "admin", password: "admin123" },
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (
      username === mockDB[role].username &&
      password === mockDB[role].password
    ) {
      login(username, role.toUpperCase());
      navigate(role === "user" ? "/dashboard" : "/admin");
    } else {
      setError("Invalid credentials");
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{ backgroundColor: "#e6f5e0" }}
    >
      <div
        className="card shadow-lg p-4"
        style={{ minWidth: "350px", borderRadius: "15px" }}
      >
        <div className="card-body">
          <h2
            className="card-title mb-4 text-center"
            style={{ color: "#2c6e49" }}
          >
            {role === "user" ? "User Login" : "Admin Login"}
          </h2>
          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <input
                type="text"
                placeholder="Username"
                className="form-control form-control-lg"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
            <div className="mb-3">
              <input
                type="password"
                placeholder="Password"
                className="form-control form-control-lg"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn btn-success btn-lg w-100 mb-2">
              Login
            </button>
            {error && (
              <div className="text-danger text-center mb-2">{error}</div>
            )}
            <button
              type="button"
              className="btn btn-outline-success btn-sm w-100"
              onClick={() => navigate("/")}
            >
              Back
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
