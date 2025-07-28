import React from "react";

import MainSlider from "../components/MainSlider";
import CategoryIcons from "../components/CategoryIcons";
import DiscountSection from "../components/DiscountSection";
import PopularBrands from "../components/PopularBrands";
import PromotionalBanners from "../components/PromotionalBanners";
import ProductShowcase from "../components/ProductShowcase";
import ProductSlider from "../components/ProductSlider";

const Homepage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Slider */}
      <MainSlider />

      {/* Category Icons */}
      <CategoryIcons />

      {/* Discount Products Section */}
      <DiscountSection />

      {/* Popular Brands Section */}
      <PopularBrands />

      {/* Promotional Banners */}
      <PromotionalBanners />

      {/* Product Showcase Section */}
      <ProductShowcase />

      {/* All Products Section */}
      <ProductSlider />
    </div>
  );
};

export default Homepage;
