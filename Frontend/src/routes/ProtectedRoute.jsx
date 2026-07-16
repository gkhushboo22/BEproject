import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export const ProtectedRoute = ({ children, allowedRoles }) => {
  const { isAuthenticated, role } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    // Redirect to login but preserve target URL
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Admin role is allowed to bypass specific role checks
  if (allowedRoles && !allowedRoles.includes(role) && role !== "admin") {
    return <Navigate to={`/${role}/dashboard`} replace />;
  }

  return children;
};

export default ProtectedRoute;
