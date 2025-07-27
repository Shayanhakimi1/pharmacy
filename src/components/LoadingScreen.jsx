import React from "react";

const LoadingScreen = ({ isVisible }) => {
  if (!isVisible) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black bg-opacity-70 backdrop-blur-sm loading-container"
      style={{ pointerEvents: "all" }}
      onClick={(e) => e.stopPropagation()}
    >
      <div className="text-center">
        {/* Logo */}
        <div className="mb-8">
          <img
            src="https://statics.darukade.com/Images/Icons/Logo120248395150.png"
            alt="داروکده"
            className="mx-auto h-20 w-auto animate-pulse"
            onError={(e) => {
              e.target.style.display = "none";
              e.target.nextSibling.style.display = "block";
            }}
          />
          <div className="hidden text-4xl font-bold text-green-500 animate-pulse">
            داروکده
          </div>
        </div>

        {/* Loading Spinner */}
        <div className="mb-6 flex justify-center">
          <div className="relative">
            {/* Outer Ring */}
            <div className="w-16 h-16 border-4 border-green-200 rounded-full animate-spin border-t-green-500"></div>
            {/* Inner Ring */}
            <div className="absolute top-2 left-2 w-12 h-12 border-4 border-green-300 rounded-full animate-spin-reverse border-t-green-600"></div>
            {/* Center Dot */}
            <div className="absolute top-6 left-6 w-4 h-4 bg-green-500 rounded-full animate-pulse"></div>
          </div>
        </div>

        {/* Loading Text */}
        <div className="text-white text-xl font-medium mb-4">
          در حال ورود به سیستم...
        </div>

        {/* Loading Dots Animation */}
        <div className="flex justify-center space-x-1 space-x-reverse">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce"></div>
          <div
            className="w-2 h-2 bg-green-500 rounded-full animate-bounce"
            style={{ animationDelay: "0.1s" }}
          ></div>
          <div
            className="w-2 h-2 bg-green-500 rounded-full animate-bounce"
            style={{ animationDelay: "0.2s" }}
          ></div>
        </div>

        {/* Progress Bar */}
        <div className="mt-8 w-64 mx-auto">
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div className="bg-green-500 h-2 rounded-full progress-bar"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
