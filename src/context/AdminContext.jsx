import React, { createContext, useContext, useState, useEffect } from "react";

const AdminContext = createContext();

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error("useAdmin must be used within an AdminProvider");
  }
  return context;
};

export const AdminProvider = ({ children }) => {
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [adminUser, setAdminUser] = useState(null);

  // Admin credentials (in a real app, this would be more secure)
  const ADMIN_CREDENTIALS = {
    email: "admin@darukade.com",
    mobile: "09302467932",
    password: "darukade2024",
    name: "مدیر سیستم",
    role: "admin",
  };

  // Check for existing admin session on mount
  useEffect(() => {
    const savedAdminSession = localStorage.getItem("darukade-admin-session");
    if (savedAdminSession) {
      try {
        const adminData = JSON.parse(savedAdminSession);
        if (adminData.isAuthenticated && adminData.user) {
          setIsAdminAuthenticated(true);
          setAdminUser(adminData.user);
        }
      } catch (error) {
        console.error("Error loading admin session:", error);
        localStorage.removeItem("darukade-admin-session");
      }
    }
  }, []);

  // Save admin session to localStorage
  const saveAdminSession = (user) => {
    const sessionData = {
      isAuthenticated: true,
      user: user,
      timestamp: Date.now(),
    };
    localStorage.setItem("darukade-admin-session", JSON.stringify(sessionData));
  };

  // Admin login function (supports both email+password and mobile-only)
  const adminLogin = (emailOrMobile, password = null) => {
    // Check email + password authentication
    if (
      emailOrMobile === ADMIN_CREDENTIALS.email &&
      password === ADMIN_CREDENTIALS.password
    ) {
      const user = {
        email: ADMIN_CREDENTIALS.email,
        mobile: ADMIN_CREDENTIALS.mobile,
        name: ADMIN_CREDENTIALS.name,
        role: ADMIN_CREDENTIALS.role,
      };

      setIsAdminAuthenticated(true);
      setAdminUser(user);
      saveAdminSession(user);

      return { success: true, message: "ورود موفقیت‌آمیز به پنل مدیریت" };
    }

    // Check mobile-only authentication for admin
    if (emailOrMobile === ADMIN_CREDENTIALS.mobile) {
      const user = {
        email: ADMIN_CREDENTIALS.email,
        mobile: ADMIN_CREDENTIALS.mobile,
        name: ADMIN_CREDENTIALS.name,
        role: ADMIN_CREDENTIALS.role,
      };

      setIsAdminAuthenticated(true);
      setAdminUser(user);
      saveAdminSession(user);

      return { success: true, message: "ورود موفقیت‌آمیز به پنل مدیریت" };
    }

    return { success: false, message: null }; // Don't show error for non-admin credentials
  };

  // Check if credentials are admin credentials
  const isAdminCredentials = (emailOrMobile, password = null) => {
    // Check email + password
    if (
      emailOrMobile === ADMIN_CREDENTIALS.email &&
      password === ADMIN_CREDENTIALS.password
    ) {
      return true;
    }
    // Check admin mobile number
    if (emailOrMobile === ADMIN_CREDENTIALS.mobile) {
      return true;
    }
    return false;
  };

  // Check if mobile number is admin mobile
  const isAdminMobile = (mobile) => {
    return mobile === ADMIN_CREDENTIALS.mobile;
  };

  // Admin logout function
  const adminLogout = () => {
    setIsAdminAuthenticated(false);
    setAdminUser(null);
    localStorage.removeItem("darukade-admin-session");
  };

  // Check if session is expired (24 hours)
  const checkSessionExpiry = () => {
    const savedAdminSession = localStorage.getItem("darukade-admin-session");
    if (savedAdminSession) {
      try {
        const adminData = JSON.parse(savedAdminSession);
        const currentTime = Date.now();
        const sessionTime = adminData.timestamp;
        const twentyFourHours = 24 * 60 * 60 * 1000; // 24 hours in milliseconds

        if (currentTime - sessionTime > twentyFourHours) {
          adminLogout();
          return false;
        }
        return true;
      } catch (error) {
        adminLogout();
        return false;
      }
    }
    return false;
  };

  // Check session expiry on context usage
  useEffect(() => {
    if (isAdminAuthenticated) {
      checkSessionExpiry();
    }
  }, [isAdminAuthenticated]);

  const value = {
    isAdminAuthenticated,
    adminUser,
    adminLogin,
    adminLogout,
    checkSessionExpiry,
    isAdminCredentials,
    isAdminMobile,
  };

  return (
    <AdminContext.Provider value={value}>{children}</AdminContext.Provider>
  );
};

export default AdminContext;
