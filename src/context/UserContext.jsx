import React, { createContext, useContext, useState, useEffect } from "react";
// import userService from "../services/UserService";

const UserContext = createContext();

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    console.error("useUser must be used within a UserProvider");
    return {
      isAuthenticated: false,
      user: null,
      isLoading: false,
      registerUser: () =>
        Promise.resolve({ success: false, message: "Context not available" }),
      loginUser: () =>
        Promise.resolve({ success: false, message: "Context not available" }),
      logoutUser: () => {},
      validateMobileNumber: () => false,
      checkMobileRegistration: () => false,
    };
  }
  return context;
};

export const UserProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for existing user session on mount
  useEffect(() => {
    setIsLoading(false);
  }, []);

  // Register new user
  const registerUser = async (userData) => {
    try {
      // Simple mock registration
      console.log("Registering user:", userData);
      return {
        success: true,
        message: "ثبت‌نام موفقیت‌آمیز",
      };
    } catch (error) {
      console.error("Error in registerUser:", error);
      return {
        success: false,
        message: "خطا در ثبت‌نام کاربر",
      };
    }
  };

  // Login user
  const loginUser = async (mobile, password = null) => {
    try {
      // Simple mock login
      console.log("Logging in user:", mobile);
      const mockUser = {
        id: 1,
        fullName: "کاربر تست",
        mobile: mobile,
      };

      setIsAuthenticated(true);
      setUser(mockUser);

      return {
        success: true,
        user: mockUser,
        message: `سلام ${mockUser.fullName}، خوش آمدید!`,
      };
    } catch (error) {
      console.error("Error in loginUser:", error);
      return {
        success: false,
        message: "خطا در ورود کاربر",
      };
    }
  };

  // Logout user
  const logoutUser = () => {
    setIsAuthenticated(false);
    setUser(null);
  };

  // Update user profile
  const updateUserProfile = async (userData) => {
    return { success: false, message: "Not implemented" };
  };

  // Check if mobile is registered
  const checkMobileRegistration = (mobile) => {
    return false; // Mock: always return false
  };

  // Validate mobile number format
  const validateMobileNumber = (mobile) => {
    const mobileRegex = /^09[0-9]{9}$/;
    return mobileRegex.test(mobile);
  };

  // Simplified functions
  const sendSMSVerification = async (mobile) => {
    return { success: false, message: "Not implemented" };
  };

  const verifySMSCode = async (mobile, code) => {
    return { success: false, message: "Not implemented" };
  };

  const value = {
    // State
    isAuthenticated,
    user,
    isLoading,

    // Authentication methods
    registerUser,
    loginUser,
    logoutUser,

    // Validation methods
    checkMobileRegistration,
    validateMobileNumber,

    // SMS verification (future)
    sendSMSVerification,
    verifySMSCode,
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

export default UserContext;
