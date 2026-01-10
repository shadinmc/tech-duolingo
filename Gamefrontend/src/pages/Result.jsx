import { useNavigate } from "react-router-dom";

export default function Result() {
  const navigate = useNavigate();

  return (
    <div className="container mt-5 text-center">
      <h2>Quiz Completed 🎉</h2>
      <p>Your results will be shown here.</p>

      <button
        className="btn btn-success mt-3"
        onClick={() => navigate("/scores")}
      >
        View Scores
      </button>
    </div>
  );
}
