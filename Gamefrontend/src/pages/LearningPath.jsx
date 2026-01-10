import { useNavigate } from "react-router-dom";

export default function LearningPath() {
  const navigate = useNavigate();

  const courses = [
    { id: 1, name: "React", desc: "Frontend library" },
    { id: 2, name: "Java", desc: "Core backend language" },
    { id: 3, name: "Spring Boot", desc: "Java backend framework" },
  ];

  return (
    <div className="container mt-5">
      <h2 className="text-success text-center mb-4">Learning Path 📘</h2>

      <div className="row">
        {courses.map((course) => (
          <div key={course.id} className="col-md-4 mb-4">
            <div className="card shadow-sm h-100 text-center p-4">
              <h5 className="text-success">{course.name}</h5>
              <p className="text-muted">{course.desc}</p>

              <button
                className="btn btn-outline-success mt-2"
                onClick={() => navigate(`/learning-path/${course.name}`)}
              >
                View Topics
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-4">
        <button
          className="btn btn-secondary"
          onClick={() => navigate("/dashboard")}
        >
          ← Back to Dashboard
        </button>
      </div>
    </div>
  );
}
