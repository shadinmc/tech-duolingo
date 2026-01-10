// import { useNavigate } from "react-router-dom";
// import 'bootstrap/dist/css/bootstrap.min.css';

// export default function ManageCourses() {
//   const navigate = useNavigate();

//   const courses = [
//     { id: 1, name: "HTML Basics", price: "$50" },
//     { id: 2, name: "CSS Advanced", price: "$70" },
//     { id: 3, name: "JavaScript Essentials", price: "$100" },
//   ];

//   return (
//     <div className="container mt-4">
//       <button className="btn btn-outline-success mb-3" onClick={() => navigate("/admin")}>
//         ← Back to Dashboard
//       </button>

//       <h3 className="text-success mb-3">Course List</h3>
//       <div className="table-responsive">
//         <table className="table table-striped table-bordered">
//           <thead className="table-success">
//             <tr>
//               <th>#</th>
//               <th>Course Name</th>
//               <th>Price</th>
//             </tr>
//           </thead>
//           <tbody>
//             {courses.map((c) => (
//               <tr key={c.id}>
//                 <td>{c.id}</td>
//                 <td>{c.name}</td>
//                 <td>{c.price}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }
// import { useNavigate } from "react-router-dom";
// import "bootstrap/dist/css/bootstrap.min.css";

// export default function ManageCourses() {
//   const navigate = useNavigate();

//   const courses = [
//     { id: 1, name: "HTML Basics", price: "$50" },
//     { id: 2, name: "CSS Advanced", price: "$70" },
//     { id: 3, name: "JavaScript Essentials", price: "$100" },
//   ];

//   return (
//     <div className="container mt-4">
//       <button
//         className="btn btn-outline-success mb-3"
//         onClick={() => navigate("/admin")}
//       >
//         ← Back to Dashboard
//       </button>

//       <h3 className="text-success mb-3">Course List</h3>
//       <div className="table-responsive">
//         <table className="table table-striped table-bordered">
//           <thead className="table-success">
//             <tr>
//               <th>#</th>
//               <th>Course Name</th>
//               <th>Price</th>
//             </tr>
//           </thead>
//           <tbody>
//             {courses.map((c) => (
//               <tr key={c.id}>
//                 <td>{c.id}</td>
//                 <td>{c.name}</td>
//                 <td>{c.price}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }
import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function ManageCourses() {
  const [courses, setCourses] = useState([
    { id: 1, title: "React", price: 199 },
    { id: 2, title: "Java", price: 299 },
    { id: 3, title: "Spring Boot", price: 399 },
  ]);

  const deleteCourse = (id) => {
    setCourses(courses.filter((course) => course.id !== id));
  };

  return (
    <div className="card p-4 shadow">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="text-success">Manage Courses</h4>
        <Link to="add" className="btn btn-success">
          + Add Course
        </Link>
      </div>

      <table className="table table-bordered">
        <thead className="table-success">
          <tr>
            <th>ID</th>
            <th>Course Name</th>
            <th>Price</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((course) => (
            <tr key={course.id}>
              <td>{course.id}</td>
              <td>{course.title}</td>
              <td>₹{course.price}</td>
              <td>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteCourse(course.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
