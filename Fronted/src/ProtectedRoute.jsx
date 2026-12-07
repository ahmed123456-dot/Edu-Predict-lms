// ProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";

/**
 * Roles:
 * 0 = User
 * 1 = Admin
 * 2 = Teacher
 */
export const ProtectedRoute = ({ children, allowedRoles }) => {
  const role = sessionStorage.getItem("role"); // will be: "0", "1", "2"

  // Convert role to number
  const numericRole = Number(role);

  // -----------------------------
  // 1. Not logged in at all
  // -----------------------------
  if (!role) {
    // If the route is Teacher-only
    if (allowedRoles?.includes(2)) {
      return <Navigate to="/Teacher-Login" replace />;
    }

    // Otherwise redirect to normal login
    return <Navigate to="/Login" replace />;
  }

  // -----------------------------
  // 2. Role mismatch
  // -----------------------------
  if (!allowedRoles.includes(numericRole)) {
    // Teacher trying to access user/admin page → send to teacher login
    if (numericRole === 2) {
      return <Navigate to="/Teacher-Login" replace />;
    }

    // User/Admin trying to access teacher page → user login
    return <Navigate to="/Login" replace />;
  }

  // -----------------------------
  // 3. Access granted
  // -----------------------------
  return children;
};
