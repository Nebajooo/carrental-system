// OwnerRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";

function OwnerRoute({ children }) {
  const user = JSON.parse(localStorage.getItem("user"));
  if (user && user.role === "owner") {
    return children; // render protected owner page
  }
  return <Navigate to="/login" />; // redirect if not owner
}

export default OwnerRoute;
