import React from "react";

const PopularBrands = () => {
  // Brand data with image paths
  const brands = [
    {
      id: 1,
      name: "Eurho Vital",
      image: "/images/Eurho-Vital-1.png",
      alt: "برند یورو ویتال"
    },
    {
      id: 2,
      name: "Health Aid",
      image: "/images/Health-aid-brand-1.png",
      alt: "برند هلث اید"
    },
    {
      id: 3,
      name: "Karen",
      image: "/images/Karen.png",
      alt: "برند کارن"
    },
    {
      id: 4,
      name: "Kodex",
      image: "/images/Kodex-1.png",
      alt: "برند کودکس"
    },
    {
      id: 5,
      name: "Moltobella",
      image: "/images/Moltobella.png",
      alt: "برند مولتوبلا"
    },
    {
      id: 6,
      name: "Natures Plenty",
      image: "/images/Natures-Plenty-1.png",
      alt: "برند نیچرز پلنتی"
    }
  ];

  return (
    <div className="py-8 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
            برندهای محبوب داروخانه
          </h2>
          <p className="text-gray-600">
            معتبرترین برندهای دارویی و بهداشتی
          </p>
        </div>

        {/* Brands Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {brands.map((brand) => (
            <div
              key={brand.id}
              className="group bg-white rounded-lg border border-gray-100 hover:border-green-200 shadow-sm hover:shadow-md transition-all duration-300 p-4 flex items-center justify-center cursor-pointer"
            >
              <div className="w-full h-20 flex items-center justify-center">
                <img
                  src={brand.image}
                  alt={brand.alt}
                  className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-300 filter grayscale group-hover:grayscale-0"
                  onError={(e) => {
                    // Fallback to a placeholder if brand image fails to load
                    e.target.src = "/images/p8.jpg";
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Optional: View All Brands Link */}
        <div className="text-center mt-8">
          <button className="text-green-600 hover:text-green-700 font-medium transition-colors duration-300">
            مشاهده همه برندها
          </button>
        </div>
      </div>
    </div>
  );
};

export default PopularBrands;
