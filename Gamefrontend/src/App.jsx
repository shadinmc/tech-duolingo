// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import ProtectedRoute from "./components/ProtectedRoute";

// // User Pages
// import Login from "./pages/Login";
// import LoginForm from "./pages/LoginForm"; // New page for user/admin login
// import UserDashboard from "./pages/UserDashboard";
// import Courses from "./pages/Courses";
// import Quiz from "./pages/Quiz";
// import Result from "./pages/Result";
// import Scores from "./pages/Scores";
// import Progress from "./pages/Progress";

// // Admin Pages
// import AdminDashboard from "./pages/admin/AdminDashboard";
// import ManageCourses from "./pages/admin/ManageCourses";
// import UserScores from "./pages/admin/UserScores";

// export default function App() {
//   return (
//     <BrowserRouter>
//       <Navbar />
//       <Routes>
//         {/* Main Login Page */}
//         <Route path="/" element={<Login />} />

//         {/* Login Form Page (User/Admin) */}
//         <Route path="/login/:role" element={<LoginForm />} />

//         {/* User Protected Routes */}
//         <Route
//           path="/dashboard"
//           element={
//             <ProtectedRoute role="USER">
//               <UserDashboard />
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/courses"
//           element={
//             <ProtectedRoute role="USER">
//               <Courses />
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/quiz/:courseName"
//           element={
//             <ProtectedRoute role="USER">
//               <Quiz />
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/result"
//           element={
//             <ProtectedRoute role="USER">
//               <Result />
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/scores"
//           element={
//             <ProtectedRoute role="USER">
//               <Scores />
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/progress"
//           element={
//             <ProtectedRoute role="USER">
//               <Progress />
//             </ProtectedRoute>
//           }
//         />

//         {/* Admin Protected Routes */}
//         <Route
//           path="/admin"
//           element={
//             <ProtectedRoute role="ADMIN">
//               <AdminDashboard />
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/admin/courses"
//           element={
//             <ProtectedRoute role="ADMIN">
//               <ManageCourses />
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/admin/users"
//           element={
//             <ProtectedRoute role="ADMIN">
//               <UserScores />
//             </ProtectedRoute>
//           }
//         />
//       </Routes>
//     </BrowserRouter>
//   );
// }
// import { BrowserRouter, Routes, Route } from "react-router-dom";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

// User Pages
import Login from "./pages/Login";
import LoginForm from "./pages/LoginForm";
import UserDashboard from "./pages/UserDashboard";
import Courses from "./pages/Courses";
import Quiz from "./pages/Quiz";
import Result from "./pages/Result";
import Scores from "./pages/Scores";
import Progress from "./pages/Progress";

// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminHome from "./pages/admin/AdminHome";
import ManageCourses from "./pages/admin/ManageCourses";
import UserScores from "./pages/admin/UserScores";
import AddCourse from "./pages/admin/AddCourse";

import LearningPath from "./pages/LearningPath";
import CourseTopics from "./pages/CourseTopics";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        {/* Main Login Page */}
        <Route path="/" element={<Login />} />

        {/* Login Form Page (User/Admin) */}
        <Route path="/login/:role" element={<LoginForm />} />

        {/* User Protected Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute role="USER">
              <UserDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/courses"
          element={
            <ProtectedRoute role="USER">
              <Courses />
            </ProtectedRoute>
          }
        />
        <Route
          path="/quiz/:courseName"
          element={
            <ProtectedRoute role="USER">
              <Quiz />
            </ProtectedRoute>
          }
        />
        <Route
          path="/result"
          element={
            <ProtectedRoute role="USER">
              <Result />
            </ProtectedRoute>
          }
        />
        <Route
          path="/scores"
          element={
            <ProtectedRoute role="USER">
              <Scores />
            </ProtectedRoute>
          }
        />
        <Route
          path="/progress"
          element={
            <ProtectedRoute role="USER">
              <Progress />
            </ProtectedRoute>
          }
        />
        <Route
          path="/learning-path"
          element={
            <ProtectedRoute role="USER">
              <LearningPath />
            </ProtectedRoute>
          }
        />

        <Route
          path="/learning-path/:course"
          element={
            <ProtectedRoute role="USER">
              <CourseTopics />
            </ProtectedRoute>
          }
        />

        {/* Admin Protected Routes with nested routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute role="ADMIN">
              <AdminDashboard />
            </ProtectedRoute>
          }
        >
          {/* Default page for /admin */}
          <Route index element={<AdminHome />} />

          {/* Nested admin routes */}
          <Route path="courses" element={<ManageCourses />} />
          <Route path="users" element={<UserScores />} />
          <Route path="courses/add" element={<AddCourse />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
