// // UserScores.jsx
// export default function UserScores() {
//   return <div className="container mt-4">User Scores</div>;
// }

import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

export default function StudentScores() {
  const navigate = useNavigate();

  // Mock student data
  const students = [
    { id: 1, name: "Alice", score: 95 },
    { id: 2, name: "Bob", score: 88 },
    { id: 3, name: "Charlie", score: 76 },
  ];

  return (
    <div className="container mt-4">
      <button
        className="btn btn-outline-success mb-3"
        onClick={() => navigate("/admin")}
      >
        ← Back to Dashboard
      </button>

      <h3 className="text-success mb-3">Student Scores</h3>
      <div className="table-responsive">
        <table className="table table-striped table-bordered">
          <thead className="table-success">
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Score</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{s.name}</td>
                <td>{s.score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
