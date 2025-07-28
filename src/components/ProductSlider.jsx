import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import {
  FiChevronLeft,
  FiChevronRight,
  FiShoppingCart,
  FiArrowLeft,
} from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import productsService from "../services/ProductsService";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/autoplay";
import "./ProductSlider.css";

const ProductSlider = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  // Get 20 products from different categories
  const allProducts = productsService.getAllProducts();
  const featuredProducts = allProducts.slice(0, 20);

  const handleAddToCart = (product, e) => {
    e.stopPropagation();
    addToCart(product);
  };

  const handleProductClick = (productId) => {
    navigate(`/product/${productId}`);
  };

  const handleViewAllProducts = () => {
    navigate("/products");
  };

  // Format price with Persian numbers
  const formatPrice = (price) => {
    return new Intl.NumberFormat("fa-IR").format(price);
  };

  // Swiper configuration
  const swiperConfig = {
    modules: [Navigation, Autoplay],
    spaceBetween: 20,
    loop: true,
    autoplay: {
      delay: 4000,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },
    navigation: {
      nextEl: ".product-slider-next",
      prevEl: ".product-slider-prev",
    },
    breakpoints: {
      320: {
        slidesPerView: 1.2,
        spaceBetween: 12,
      },
      480: {
        slidesPerView: 2,
        spaceBetween: 16,
      },
      640: {
        slidesPerView: 2.5,
        spaceBetween: 16,
      },
      768: {
        slidesPerView: 3,
        spaceBetween: 20,
      },
      1024: {
        slidesPerView: 4,
        spaceBetween: 20,
      },
      1280: {
        slidesPerView: 5,
        spaceBetween: 24,
      },
    },
  };

  return (
    <section className="py-12 bg-white">
      <div className="bg-gray-50 py-8 mx-4 rounded-xl">
        <div className="max-w-7xl mx-auto px-6">
          {/* Section Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 ml-4">
                محصولات داروکده
              </h2>
              <div className="h-1 w-16 bg-green-500 rounded"></div>
            </div>

            {/* View All Button */}
            <button
              onClick={handleViewAllProducts}
              className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-300 text-sm md:text-base"
            >
              <span className="ml-2">مشاهده همه</span>
              <FiArrowLeft className="w-4 h-4" />
            </button>
          </div>

          {/* Product Slider */}
          <div className="relative">
            {/* Navigation Buttons - Fixed for RTL and horizontal scroll */}
            <button className="product-slider-prev absolute right-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors duration-300">
              <FiChevronLeft className="w-5 h-5 text-gray-600" />
            </button>
            <button className="product-slider-next absolute left-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors duration-300">
              <FiChevronRight className="w-5 h-5 text-gray-600" />
            </button>

            {/* Swiper */}
            <Swiper {...swiperConfig} className="product-slider">
              {featuredProducts.map((product) => (
                <SwiperSlide key={product.id}>
                  <div
                    className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer group overflow-hidden"
                    onClick={() => handleProductClick(product.id)}
                  >
                    {/* Product Image */}
                    <div className="relative overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                        onError={(e) => {
                          e.target.src = "/images/p8.jpg";
                        }}
                      />

                      {/* Discount Badge */}
                      {product.originalPrice &&
                        product.originalPrice > product.price && (
                          <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                            {Math.round(
                              ((product.originalPrice - product.price) /
                                product.originalPrice) *
                                100
                            )}
                            % تخفیف
                          </div>
                        )}

                      {/* Add to Cart Button */}
                      <button
                        onClick={(e) => handleAddToCart(product, e)}
                        className="absolute bottom-2 left-2 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-green-700 transform translate-y-2 group-hover:translate-y-0"
                      >
                        <FiShoppingCart className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Product Info */}
                    <div className="p-4">
                      {/* Category */}
                      <span className="text-xs text-green-600 font-medium bg-green-50 px-2 py-1 rounded-full">
                        {product.category}
                      </span>

                      {/* Product Name */}
                      <h3 className="text-sm font-semibold text-gray-900 mt-2 mb-2 line-clamp-2 leading-tight">
                        {product.name}
                      </h3>

                      {/* Brand */}
                      {product.brand && (
                        <p className="text-xs text-gray-500 mb-2">
                          {product.brand}
                        </p>
                      )}

                      {/* Price */}
                      <div className="flex items-center justify-between">
                        <div className="flex flex-col">
                          <span className="text-lg font-bold text-gray-900">
                            {formatPrice(product.price)} تومان
                          </span>
                          {product.originalPrice &&
                            product.originalPrice > product.price && (
                              <span className="text-sm text-gray-400 line-through">
                                {formatPrice(product.originalPrice)} تومان
                              </span>
                            )}
                        </div>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductSlider;
