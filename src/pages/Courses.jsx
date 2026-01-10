import { useNavigate } from "react-router-dom";
// import "./Courses.css"; // optional, for hover effects

export default function Courses() {
  const navigate = useNavigate();

  // Backend will replace this later
  const courses = [
    { id: 1, name: "React" },
    { id: 2, name: "Java" },
    { id: 3, name: "Spring Boot" },
  ];

  return (
    <div
      className="container mt-5"
      style={{
        minHeight: "80vh",
        backgroundColor: "#e6f5e0",
        borderRadius: "10px",
        padding: "30px",
      }}
    >
      <h2 className="text-center text-secondary mb-4">Select a Course</h2>

      <div className="row mt-4 g-4">
        {courses.map((course) => (
          <div key={course.id} className="col-md-4">
            <div
              className="card course-card shadow-sm text-center p-4"
              onClick={() => navigate(`/quiz/${course.name}`)}
              style={{ cursor: "pointer", transition: "0.3s" }}
            >
              <h5 className="text-secondary mb-3">{course.name}</h5>
              <button
                className="btn btn-success"
                onClick={(e) => {
                  e.stopPropagation(); // prevent card click from triggering twice
                  navigate(`/quiz/${course.name}`);
                }}
              >
                Start
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
