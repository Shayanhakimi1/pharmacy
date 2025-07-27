import React, { useState, useEffect } from "react";
import { FiPlus, FiStar } from "react-icons/fi";
import productsService from "../services/ProductsService";

const ProductCard = ({ product }) => {
  const discountPercentage = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
      )
    : 0;

  return (
    <div className="bg-white border border-gray-100 rounded-lg shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group">
      {/* Product Image */}
      <div className="relative pb-[75%] overflow-hidden bg-gray-50">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
        />

        {/* Discount Badge */}
        {discountPercentage > 0 && (
          <div className="absolute top-3 right-3 bg-red-500 text-white text-xs px-2 py-1 rounded font-bold">
            {discountPercentage}%
          </div>
        )}

        {/* Add to Cart Button */}
        <button className="absolute top-3 left-3 bg-white border border-gray-200 rounded-full p-2 hover:bg-green-50 hover:border-green-500 transition-all duration-200 opacity-0 group-hover:opacity-100 shadow-sm">
          <FiPlus className="w-4 h-4 text-gray-600 hover:text-green-600" />
        </button>
      </div>

      {/* Product Info */}
      <div className="p-4 border-t border-gray-100">
        {/* Add to Cart Button */}
        <div className="flex items-center justify-between mb-3">
          <button className="bg-white border border-gray-300 rounded-full p-2 hover:bg-green-50 hover:border-green-500 transition-all duration-200">
            <FiPlus className="w-4 h-4 text-gray-600 hover:text-green-600" />
          </button>
        </div>

        {/* Product Name */}
        <h3 className="font-medium text-gray-800 mb-2 text-sm leading-tight text-right line-clamp-2">
          {product.name}
        </h3>

        {/* Brand */}
        <p className="text-xs text-blue-600 mb-2 font-medium">
          {product.brand}
        </p>

        {/* Price Section */}
        <div className="text-right mb-2">
          {product.originalPrice && (
            <div className="flex items-center justify-end gap-2 mb-1">
              <span className="text-sm text-gray-500 line-through">
                {product.originalPrice.toLocaleString()}
              </span>
              <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded">
                {discountPercentage}%
              </span>
            </div>
          )}
          <div className="font-bold text-lg text-gray-900">
            {product.price.toLocaleString()} تومان
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center justify-end gap-1">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <FiStar
                key={i}
                className={`w-3 h-3 ${
                  i < Math.floor(product.rating || 0)
                    ? "text-yellow-400 fill-current"
                    : "text-gray-300"
                }`}
              />
            ))}
          </div>
          <span className="text-sm font-medium text-gray-700">
            {product.rating || 0}
          </span>
        </div>
      </div>
    </div>
  );
};

const ProductSection = ({ title, subtitle, products, bgImage }) => (
  <section className="py-8 bg-white">
    <div className="container mx-auto px-4">
      {/* Section Header */}
      <div className="text-center mb-8">
        {bgImage && (
          <div className="mb-4">
            <img
              src={bgImage}
              alt={title}
              className="mx-auto h-16 object-contain"
            />
          </div>
        )}
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
          {title}
        </h2>
        {subtitle && (
          <div className="flex flex-wrap justify-center gap-2 mb-4">
            {subtitle.map((tag, index) => (
              <span
                key={index}
                className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
        {products.slice(0, 8).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  </section>
);

const ProductList = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    setProducts(productsService.getAllProducts());
  }, []);

  const productSections = [
    {
      title: "پیشنهادات طلایی",
      subtitle: ["ضد آفتاب", "برنزه کننده", "ال کارنیتین", "تونر"],
      products: products.filter((p) => p.category === "cosmetics"),
    },
  ];

  return (
    <div className="space-y-8">
      {productSections.map((section, index) => (
        <ProductSection
          key={index}
          title={section.title}
          subtitle={section.subtitle}
          products={section.products}
        />
      ))}
    </div>
  );
};

export default ProductList;
