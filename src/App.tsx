import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./Login";
import AdminDashboard from "./AdminDashboard";
import FacultyDashboard from "./FacultyDashboard";
import StudentDashboard from "./StudentDashboard";
import { NewRegistration } from "./NewRegistration";

interface ProtectedRouteProps {
  children: React.ReactNode;
  role: "admin" | "faculty" | "student" | "newuser";
}


function ProtectedRoute({ children, role }: ProtectedRouteProps) {
  const user = localStorage.getItem("user");

    if (role === "newuser") {
    return children;
  }

  if (!user) return <Navigate to="/v1" />;

  const parsedUser = JSON.parse(user);
  if (parsedUser.role !== role) return <Navigate to="/v1" />;

  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/faculty-dashboard"
          element={
            <ProtectedRoute role="faculty">
              <FacultyDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/student-dashboard"
          element={
            <ProtectedRoute role="student">
              <StudentDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/new-registration"
          element={
            <ProtectedRoute role="newuser">
              <NewRegistration />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
