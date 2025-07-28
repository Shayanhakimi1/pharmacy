import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay, Pagination } from "swiper/modules";
import { FiClock, FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import productsService from "../services/ProductsService";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const DiscountSection = () => {
  // Get products with discounts using the new hasDiscount field
  const allProducts = productsService.getAllProducts();
  const discountedProducts = allProducts.filter(
    (product) => product.hasDiscount === true
  );

  // Calculate discount percentage
  const calculateDiscountPercentage = (originalPrice, currentPrice) => {
    return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
  };

  // Format price for display
  const formatPrice = (price) => {
    return new Intl.NumberFormat("fa-IR").format(price);
  };

  const handleViewAllClick = () => {
    window.location.href = "/discounts";
  };

  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left side - Discount Info Card */}
          <div className="lg:w-1/4 flex-shrink-0 order-1 lg:order-1">
            <div className="bg-white rounded-lg shadow-lg p-6 h-full flex flex-col justify-center items-center text-center">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                به وقت تخفیف
              </h2>

              {/* Discount Icon */}
              <div className="mb-6">
                <div className="w-20 h-20 mx-auto bg-red-100 rounded-full flex items-center justify-center">
                  <FiClock className="w-10 h-10 text-red-500" />
                </div>
              </div>

              {/* View All Button */}
              <button
                onClick={handleViewAllClick}
                className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-300 flex items-center space-x-2 space-x-reverse"
              >
                <span>مشاهده همه</span>
                <FiArrowLeft className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right side - Product Slider */}
          <div className="lg:w-3/4 flex-grow order-2 lg:order-2">
            <div className="relative">
              <Swiper
                modules={[Navigation, Autoplay, Pagination]}
                spaceBetween={20}
                slidesPerView={1}
                navigation={{
                  nextEl: ".discount-swiper-button-next",
                  prevEl: ".discount-swiper-button-prev",
                }}
                autoplay={{
                  delay: 3000,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }}
                loop={true}
                breakpoints={{
                  640: {
                    slidesPerView: 1,
                  },
                  768: {
                    slidesPerView: 2,
                  },
                  1024: {
                    slidesPerView: 3,
                  },
                }}
                className="discount-products-swiper"
              >
                {discountedProducts.map((product) => {
                  const discountPercentage =
                    product.discountPercentage ||
                    calculateDiscountPercentage(
                      product.originalPrice,
                      product.price
                    );

                  return (
                    <SwiperSlide key={product.id}>
                      <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
                        {/* Product Image */}
                        <div className="relative">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                            onError={(e) => {
                              e.target.src = "/images/p8.jpg";
                            }}
                          />

                          {/* Discount Badge */}
                          <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-lg text-sm font-bold">
                            {discountPercentage}%
                          </div>
                        </div>

                        {/* Product Info */}
                        <div className="p-4">
                          <h3 className="text-sm font-medium text-gray-800 mb-2 line-clamp-2">
                            {product.name}
                          </h3>

                          {/* Brand */}
                          <p className="text-xs text-gray-500 mb-2">
                            {product.brand}
                          </p>

                          {/* Prices */}
                          <div className="flex flex-col space-y-1">
                            <div className="flex items-center justify-between">
                              <span className="text-lg font-bold text-green-600">
                                {formatPrice(product.price)} تومان
                              </span>
                            </div>
                            <div className="text-sm text-gray-400 line-through">
                              {formatPrice(product.originalPrice)} تومان
                            </div>
                          </div>

                          {/* Add to Cart Button */}
                          <Link
                            to={`/product/${product.id}`}
                            className="mt-3 w-full bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors duration-300 block text-center"
                          >
                            مشاهده محصول
                          </Link>
                        </div>
                      </div>
                    </SwiperSlide>
                  );
                })}
              </Swiper>

              {/* Navigation Arrows - Fixed for horizontal scroll */}
              <div className="discount-swiper-button-prev absolute top-1/2 -translate-y-1/2 left-2 z-10 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors">
                <FiArrowRight className="w-5 h-5 text-gray-600" />
              </div>
              <div className="discount-swiper-button-next absolute top-1/2 -translate-y-1/2 right-2 z-10 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors">
                <FiArrowLeft className="w-5 h-5 text-gray-600" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiscountSection;
