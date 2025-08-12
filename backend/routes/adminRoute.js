// AdminRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";

function AdminRoute({ children }) {
  const user = JSON.parse(localStorage.getItem("user"));
  if (user && user.role === "admin") {
    return children; // render protected admin page
  }
  return <Navigate to="/login" />; // redirect if not admin
}

export default AdminRoute;
