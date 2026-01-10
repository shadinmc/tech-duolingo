import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Login() {
  const navigate = useNavigate();

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{ backgroundColor: "#e6f5e0" }}
    >
      <div
        className="card shadow-lg p-4"
        style={{ minWidth: "350px", borderRadius: "15px" }}
      >
        <div className="card-body text-center">
          <h1 className="card-title mb-4" style={{ color: "#2c6e49" }}>
            Tech Vocabulary Builder
          </h1>
          <p className="mb-4">Login as:</p>
          <button
            onClick={() => navigate("/login/user")}
            className="btn btn-success btn-lg mb-3 w-100"
          >
            User Login
          </button>
          <button
            onClick={() => navigate("/login/admin")}
            className="btn btn-outline-success btn-lg w-100"
          >
            Admin Login
          </button>
        </div>
      </div>
    </div>
  );
}
