import React, { useState } from "react";
import { FiX, FiUser, FiLock, FiEye, FiEyeOff } from "react-icons/fi";
import { useAdmin } from "../context/AdminContext";
import toast from "react-hot-toast";

const LoginModal = ({ isOpen, onClose, onSwitchToRegister }) => {
  const { adminLogin, isAdminMobile } = useAdmin();
  const [mobile, setMobile] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Check if current input is admin mobile
  const isAdmin = isAdminMobile(mobile);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!mobile.trim()) {
      toast.error("شماره موبایل الزامی است");
      return;
    }

    // Mobile validation
    const mobileRegex = /^09[0-9]{9}$/;
    if (!mobileRegex.test(mobile)) {
      toast.error("فرمت شماره موبایل صحیح نیست (09xxxxxxxxx)");
      return;
    }

    setIsLoading(true);

    // Check if admin mobile
    if (isAdmin) {
      // Admin login
      const adminResult = adminLogin(mobile);

      setTimeout(() => {
        setIsLoading(false);

        if (adminResult.success) {
          toast.success(adminResult.message);
          onClose();
          setMobile("");
        } else {
          toast.error("خطا در ورود مدیر");
        }
      }, 1000);

      return;
    }

    // Regular user login
    setTimeout(() => {
      toast.success("ورود موفقیت‌آمیز!");
      setIsLoading(false);
      onClose();
      setMobile("");
    }, 1000);
  };

  const handleClose = () => {
    setMobile("");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Background Overlay */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm transition-opacity"
        onClick={handleClose}
      ></div>

      {/* Modal Container */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative w-full max-w-md transform overflow-hidden rounded-2xl bg-white shadow-2xl transition-all">
          {/* Close Button */}
          <button
            onClick={handleClose}
            className="absolute left-4 top-4 z-10 rounded-full bg-gray-100 p-2 text-gray-500 hover:bg-gray-200 hover:text-gray-700 transition-colors"
          >
            <FiX className="h-5 w-5" />
          </button>

          {/* Modal Content */}
          <div className="p-8">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <FiUser className="w-8 h-8 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                ورود به حساب کاربری
              </h2>
              <p className="text-gray-600">
                {isAdmin
                  ? "شماره موبایل مدیر را وارد کرده‌اید"
                  : "شماره موبایل خود را وارد کنید"}
              </p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Mobile Input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  شماره موبایل
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <FiUser className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="tel"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    className="block w-full pr-10 pl-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                    placeholder="09xxxxxxxxx"
                    disabled={isLoading}
                    maxLength="11"
                    required
                  />
                </div>
              </div>

              {/* Admin Notice */}
              {isAdmin && (
                <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                  <p className="text-sm text-green-800 text-center font-medium">
                    🔐 شماره مدیر تشخیص داده شد - ورود به پنل مدیریت
                  </p>
                </div>
              )}

              {/* Regular User Notice */}
              {!isAdmin && mobile && (
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-800 text-center">
                    برای کاربران عادی، فقط شماره موبایل کافی است
                  </p>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className={`w-full py-3 px-4 rounded-lg font-medium transition-colors ${
                  isLoading
                    ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                    : "bg-green-600 hover:bg-green-700 text-white"
                }`}
              >
                {isLoading ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    {isAdmin ? "ورود به پنل مدیریت..." : "در حال ورود..."}
                  </div>
                ) : isAdmin ? (
                  "ورود به پنل مدیریت"
                ) : (
                  "ورود"
                )}
              </button>
            </form>

            {/* Create Account Link */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                حساب کاربری ندارید؟{" "}
                <button
                  onClick={() => {
                    if (onSwitchToRegister) {
                      onSwitchToRegister();
                    }
                  }}
                  className="text-green-600 hover:text-green-700 font-medium transition-colors"
                  disabled={isLoading}
                >
                  ایجاد حساب کاربری جدید
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
