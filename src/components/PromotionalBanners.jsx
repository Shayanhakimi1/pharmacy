import React from "react";
import p7 from "../assets/p7.jpg";
import p6 from "../assets/p6 (1).jpg";

const PromotionalBanners = () => {
  // Clickable banner images data
  const imageBanners = [
    {
      id: 1,
      image: p7,
      alt: "تخفیف ویژه محصولات آرایشی",
      onClick: () => {
        // Navigate to cosmetic products or specific promotion
        console.log("Banner 1 clicked - Cosmetic products");
      },
    },
    {
      id: 2,
      image: p6,
      alt: "مکمل های ورزشی",
      onClick: () => {
        // Navigate to sports supplements or specific promotion
        console.log("Banner 2 clicked - Sports supplements");
      },
    },
  ];

  // Remaining promotional banners (bottom section)
  const banners = [
    {
      id: 3,
      title: "محصولات مراقبت پوست",
      subtitle: "با کیفیت بالا",
      image: "/images/p8.jpg",
      bgColor: "bg-gradient-to-r from-blue-500 to-blue-600",
      textColor: "text-white",
    },
    {
      id: 4,
      title: "ویتامین و مکمل غذایی",
      subtitle: "برای سلامتی شما",
      image: "/images/p1.jpg",
      bgColor: "bg-gradient-to-r from-green-500 to-green-600",
      textColor: "text-white",
    },
  ];

  return (
    <div className="py-8 bg-white">
      <div className="container mx-auto px-4">
        {/* Clickable Banner Images Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {imageBanners.map((banner) => (
            <div
              key={banner.id}
              className="relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group"
              onClick={banner.onClick}
            >
              <div className="relative">
                <img
                  src={banner.image}
                  alt={banner.alt}
                  className="w-full h-48 md:h-56 object-cover transition-transform duration-300 group-hover:scale-105"
                  onError={(e) => {
                    e.target.src = "/images/p8.jpg"; // Fallback image
                  }}
                />
                {/* Hover overlay effect */}
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>

                {/* Optional hover content overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-white bg-opacity-90 px-4 py-2 rounded-lg shadow-lg">
                    <span className="text-gray-800 font-medium">
                      مشاهده محصولات
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom banners row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {banners.map((banner) => (
            <div
              key={banner.id}
              className={`relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group ${banner.bgColor}`}
            >
              <div className="p-6 md:p-8 h-48 flex flex-col justify-center">
                <h3
                  className={`text-xl md:text-2xl font-bold mb-2 ${banner.textColor}`}
                >
                  {banner.title}
                </h3>
                <p className={`text-lg ${banner.textColor} opacity-90 mb-4`}>
                  {banner.subtitle}
                </p>
                <button className="bg-white text-gray-800 px-6 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors duration-300 self-start">
                  مشاهده محصولات
                </button>
              </div>
              <div className="absolute top-0 left-0 w-full h-full bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PromotionalBanners;
