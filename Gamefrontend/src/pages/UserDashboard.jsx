import { useNavigate } from "react-router-dom";

export default function UserDashboard() {
  const navigate = useNavigate();

  return (
    <div
      className="container mt-5 d-flex flex-column align-items-center justify-content-center"
      style={{
        minHeight: "80vh",
        backgroundColor: "#e6f5e0",
        borderRadius: "10px",
        padding: "40px",
      }}
    >
      <div className="text-center mb-4">
        <h1 className="display-4 text-success mb-3">Welcome to QuizMania 🎯</h1>
        <p className="lead text-dark">
          Learn tech concepts through fun interactive quizzes.
        </p>
      </div>

      <button
        className="btn btn-success btn-lg shadow-sm"
        style={{ padding: "10px 30px", fontWeight: "bold" }}
        onClick={() => navigate("/courses")}
      >
        Start Quiz
      </button>

      {/* Optional: add a small info card */}
      <div
        className="card mt-5 shadow-sm"
        style={{ maxWidth: "500px", borderColor: "#28a745" }}
      >
        <div className="card-body text-center">
          <h5 className="card-title text-success">Tip</h5>
          <p className="card-text">
            Click "Start Quiz" to explore available courses and improve your
            skills step by step!
          </p>
        </div>
      </div>
    </div>
  );
}
