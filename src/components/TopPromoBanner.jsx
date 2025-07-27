import React from "react";
import promoBannerImage from "../assets/promo-banner.jpg";

const TopPromoBanner = () => {
  const handleBannerClick = () => {
    // Navigate to promotions page or specific offers
    console.log("Promotional banner clicked - Navigate to offers");
  };

  return (
    <div
      className="relative w-full h-12 md:h-14 overflow-hidden cursor-pointer"
      onClick={handleBannerClick}
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${promoBannerImage})`,
        }}
        onError={(e) => {
          // If image fails to load, show gradient background
          e.target.style.display = "none";
        }}
      >
        {/* Semi-transparent overlay for better text readability */}
        <div className="absolute inset-0 bg-black bg-opacity-30"></div>
      </div>

      {/* Fallback solid green background if image fails to load */}
      <div
        className="absolute inset-0"
        style={{ backgroundColor: "#16a085" }}
      ></div>

      {/* Content Overlay */}
      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="text-center px-4">
          <h2 className="text-white font-bold text-sm md:text-base lg:text-lg drop-shadow-lg text-shadow-lg">
            تخفیف ها منتظر شماست!
          </h2>
        </div>
      </div>

      {/* Hover Effect */}
      <div className="absolute inset-0 bg-black opacity-0 hover:opacity-10 transition-opacity duration-300 cursor-pointer"></div>

      {/* Optional animated elements */}
      <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-yellow-300 animate-pulse hidden md:block">
        <span className="text-lg">%</span>
      </div>
      <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-yellow-300 animate-pulse hidden md:block">
        <span className="text-lg">%</span>
      </div>
    </div>
  );
};

export default TopPromoBanner;
