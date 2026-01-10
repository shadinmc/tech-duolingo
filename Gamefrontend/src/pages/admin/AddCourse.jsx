import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddCourse() {
  const navigate = useNavigate();
  const [course, setCourse] = useState({
    title: "",
    price: "",
  });

  const handleChange = (e) => {
    setCourse({ ...course, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Course Added:", course);

    // Later: POST API call
    navigate("/admin/courses");
  };

  return (
    <div className="card p-4 shadow col-md-6 mx-auto">
      <h4 className="text-success mb-3">Add Course</h4>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Course Name</label>
          <input
            type="text"
            name="title"
            className="form-control"
            required
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Price</label>
          <input
            type="number"
            name="price"
            className="form-control"
            required
            onChange={handleChange}
          />
        </div>

        <button className="btn btn-success">Add Course</button>
        <button
          type="button"
          className="btn btn-secondary ms-2"
          onClick={() => navigate(-1)}
        >
          Back
        </button>
      </form>
    </div>
  );
}
