export default function Scores() {
  return (
    <div
      className="container mt-5 p-4"
      style={{
        backgroundColor: "#e6f5e0",
        borderRadius: "10px",
        minHeight: "80vh",
      }}
    >
      <h2 className="text-center text-success mb-4">Your Scores</h2>

      <div className="table-responsive">
        <table className="table table-hover table-bordered align-middle">
          <thead className="table-success text-center">
            <tr>
              <th>#</th>
              <th>Course</th>
              <th>Score</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody className="text-center">
            <tr>
              <td>1</td>
              <td>Security Basics</td>
              <td>
                <span className="badge bg-success fs-6">8 / 10</span>
              </td>
              <td>Today</td>
            </tr>

            <tr>
              <td>2</td>
              <td>React</td>
              <td>
                <span className="badge bg-warning text-dark fs-6">6 / 10</span>
              </td>
              <td>Yesterday</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Summary Box */}
      <div className="mt-4 text-center">
        <div className="card shadow-sm p-3">
          <h5 className="text-success">Performance Summary</h5>
          <p className="mb-0">Keep practicing to improve your scores 🚀</p>
        </div>
      </div>
    </div>
  );
}
