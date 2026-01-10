import React from "react";
import { Link, Outlet } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

export default function AdminDashboard() {
  return (
    <div
      className="container-fluid"
      style={{
        backgroundColor: "#e6f5e0",
        minHeight: "100vh",
        padding: "20px",
      }}
    >
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm rounded mb-4">
        <Link className="navbar-brand text-success fw-bold" to="/admin">
          Admin Dashboard
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#adminNav"
          aria-controls="adminNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="adminNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link text-success" to="">
                Dashboard
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-success" to="users">
                Student Scores
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-success" to="courses">
                Manage Courses
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      {/* Nested pages render here */}
      <Outlet />
    </div>
  );
}
