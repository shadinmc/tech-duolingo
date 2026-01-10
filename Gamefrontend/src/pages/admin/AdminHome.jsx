import React, { useState, useEffect } from "react";

export default function AdminHome() {
  // For now, using static numbers
  const [totalCourses, setTotalCourses] = useState(5);
  const [totalStudents, setTotalStudents] = useState(20);

  // Optional: simulate fetching data from backend later
  useEffect(() => {
    // fetch("/api/courses").then(...);
    // fetch("/api/students").then(...);
  }, []);

  return (
    <div className="container mt-5">
      <h1 className="display-5 text-success mb-4 text-center">
        Welcome to Admin Dashboard
      </h1>
      <p className="lead text-center mb-5">
        Manage students and courses from the navigation bar above.
      </p>

      <div className="row justify-content-center g-4">
        {/* Total Courses Box */}
        <div className="col-md-4">
          <div className="card text-center shadow-sm border-success">
            <div className="card-body">
              <h5 className="card-title text-success">Total Courses</h5>
              <h2 className="display-4">{totalCourses}</h2>
            </div>
          </div>
        </div>

        {/* Total Students Box */}
        <div className="col-md-4">
          <div className="card text-center shadow-sm border-success">
            <div className="card-body">
              <h5 className="card-title text-success">Total Students</h5>
              <h2 className="display-4">{totalStudents}</h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
