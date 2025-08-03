// src/components/ProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, allowedRoles }) => {
  const storedUser = localStorage.getItem("userdata");

  // If no user data, redirect to login
  if (!storedUser) {
    return <Navigate to="/login" replace />;
  }

  const userdata = JSON.parse(storedUser);

  // If allowedRoles is provided, check if user's role is included
  if (allowedRoles && !allowedRoles.includes(userdata.data.role)) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
