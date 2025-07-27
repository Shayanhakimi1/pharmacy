import React from "react";

import MainSlider from "../components/MainSlider";
import CategoryIcons from "../components/CategoryIcons";
import ProductSlider from "../components/ProductSlider";
import PromotionalBanners from "../components/PromotionalBanners";
import ProductShowcase from "../components/ProductShowcase";
import DiscountSection from "../components/DiscountSection";

const Homepage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Slider */}
      <MainSlider />

      {/* Category Icons */}
      <CategoryIcons />

      {/* Product Slider */}
      <ProductSlider />

      {/* Promotional Banners */}
      <PromotionalBanners />

      {/* Product Showcase Section */}
      <ProductShowcase />

      {/* Discount Products Section */}
      <DiscountSection />
    </div>
  );
};

export default Homepage;
