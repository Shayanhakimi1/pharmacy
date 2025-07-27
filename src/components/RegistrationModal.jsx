import React, { useState } from "react";
import { FiX, FiUser, FiPhone } from "react-icons/fi";
import toast from "react-hot-toast";

const RegistrationModal = ({ isOpen, onClose, onSwitchToLogin }) => {
  const [formData, setFormData] = useState({
    fullName: "",
    mobile: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.fullName.trim()) {
      toast.error("نام کامل الزامی است");
      return;
    }

    if (!formData.mobile.trim()) {
      toast.error("شماره موبایل الزامی است");
      return;
    }

    // Simple mobile validation
    const mobileRegex = /^09[0-9]{9}$/;
    if (!mobileRegex.test(formData.mobile)) {
      toast.error("فرمت شماره موبایل صحیح نیست (09xxxxxxxxx)");
      return;
    }

    setIsLoading(true);

    // Simulate registration
    setTimeout(() => {
      toast.success("ثبت‌نام موفقیت‌آمیز!");
      setIsLoading(false);

      // Switch to login with mobile pre-filled
      if (onSwitchToLogin) {
        onSwitchToLogin(formData.mobile);
      }

      // Reset form
      setFormData({ fullName: "", mobile: "" });
    }, 1000);
  };

  const handleClose = () => {
    setFormData({ fullName: "", mobile: "" });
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
                ایجاد حساب کاربری
              </h2>
              <p className="text-gray-600">اطلاعات خود را وارد کنید</p>
            </div>

            {/* Registration Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Full Name Input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  نام کامل
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <FiUser className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className="block w-full pr-10 pl-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                    placeholder="نام و نام خانوادگی"
                    disabled={isLoading}
                    required
                  />
                </div>
              </div>

              {/* Mobile Input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  شماره موبایل
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <FiPhone className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="tel"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleInputChange}
                    className="block w-full pr-10 pl-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                    placeholder="09xxxxxxxxx"
                    disabled={isLoading}
                    maxLength="11"
                    required
                  />
                </div>
              </div>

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
                    در حال ثبت‌نام...
                  </div>
                ) : (
                  "ثبت‌نام"
                )}
              </button>
            </form>

            {/* Login Link */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                قبلاً ثبت‌نام کرده‌اید؟{" "}
                <button
                  onClick={() => {
                    if (onSwitchToLogin) {
                      onSwitchToLogin();
                    }
                  }}
                  className="text-green-600 hover:text-green-700 font-medium transition-colors"
                  disabled={isLoading}
                >
                  ورود به حساب کاربری
                </button>
              </p>
            </div>

            {/* Terms Notice */}
            <div className="mt-4 text-center">
              <p className="text-xs text-gray-500">
                با ثبت‌نام، شما با{" "}
                <span className="text-green-600">قوانین و مقررات</span> و{" "}
                <span className="text-green-600">حریم خصوصی</span> موافقت
                می‌کنید
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegistrationModal;
