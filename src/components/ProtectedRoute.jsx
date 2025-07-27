import React from "react";
import { Navigate } from "react-router-dom";
import { useAdmin } from "../context/AdminContext";
import toast from "react-hot-toast";

const ProtectedRoute = ({ children }) => {
  const { isAdminAuthenticated, checkSessionExpiry } = useAdmin();

  // Check if session is still valid
  React.useEffect(() => {
    if (isAdminAuthenticated && !checkSessionExpiry()) {
      toast.error("جلسه کاری شما منقضی شده است");
    }
  }, [isAdminAuthenticated, checkSessionExpiry]);

  if (!isAdminAuthenticated) {
    toast.error("برای دسترسی به این صفحه باید وارد شوید");
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
