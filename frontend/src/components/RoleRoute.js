// src/components/RoleRoute.js
import React from "react";
import { Navigate } from "react-router-dom";

function RoleRoute({ children, roles = [] }) {
  const user = JSON.parse(localStorage.getItem("user") || "null");
  if (!user) return <Navigate to="/login" />;
  if (roles.includes(user.role)) return children;
  // If owner_pending, redirect to a "pending" page or homepage
  return <Navigate to="/" />;
}

export default RoleRoute;
