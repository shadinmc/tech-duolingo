export default function Progress() {
  const coursesCompleted = 2;
  const totalCourses = 5;
  const progressPercentage = Math.round(
    (coursesCompleted / totalCourses) * 100
  );

  return (
    <div
      className="container mt-5 p-4"
      style={{
        backgroundColor: "#e6f5e0",
        borderRadius: "10px",
        minHeight: "80vh",
      }}
    >
      <h2 className="text-center text-success mb-4">
        Your Learning Progress 📊
      </h2>

      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow-sm p-4">
            <h5 className="text-success mb-3">Overall Completion</h5>

            <p className="mb-2">
              Courses Completed:{" "}
              <strong>
                {coursesCompleted} / {totalCourses}
              </strong>
            </p>

            {/* Progress Bar */}
            <div className="progress mb-4" style={{ height: "25px" }}>
              <div
                className="progress-bar bg-success progress-bar-striped progress-bar-animated"
                role="progressbar"
                style={{ width: `${progressPercentage}%` }}
              >
                {progressPercentage}%
              </div>
            </div>

            {/* Stats */}
            <div className="row text-center">
              <div className="col-6">
                <div className="card border-success mb-3">
                  <div className="card-body">
                    <h6 className="text-success">Quizzes Played</h6>
                    <h4>5</h4>
                  </div>
                </div>
              </div>

              <div className="col-6">
                <div className="card border-success mb-3">
                  <div className="card-body">
                    <h6 className="text-success">Accuracy</h6>
                    <h4>80%</h4>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-muted text-center mt-3">
              Keep learning — consistency wins! 🚀
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
