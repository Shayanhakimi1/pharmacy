import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiShoppingCart, FiStar, FiPlus, FiCheck } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import toast from "react-hot-toast";
import p8Image from "../assets/p8.jpg";

const ProductCard = ({ product }) => {
  const { addToCart, isInCart, getCartItem } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
    toast.success(`${product.name} به سبد خرید اضافه شد`);
  };

  const discountPercentage = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
      )
    : 0;

  const cartItem = getCartItem(product.id);
  const inCart = isInCart(product.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="bg-white border border-gray-100 rounded-lg shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group relative"
    >
      {/* Link to Product Detail */}
      <Link to={`/product/${product.id}`} className="block">
        {/* Product Image */}
        <div className="relative pb-[75%] overflow-hidden bg-gray-50">
          <img
            src={p8Image}
            alt={product.name}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              e.target.src =
                "https://via.placeholder.com/300x200/e5e7eb/6b7280?text=عکس+محصول";
            }}
          />

          {/* Discount Badge */}
          {discountPercentage > 0 && (
            <div className="absolute top-3 right-3 bg-red-500 text-white text-xs px-2 py-1 rounded font-bold">
              {discountPercentage}%
            </div>
          )}

          {/* Add to Cart Button - darukade.com style */}
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className={`absolute top-3 left-3 border rounded-full p-2 transition-all duration-200 opacity-0 group-hover:opacity-100 shadow-sm ${
              product.inStock
                ? inCart
                  ? "bg-green-100 border-green-500 text-green-600"
                  : "bg-white border-gray-200 hover:bg-green-50 hover:border-green-500"
                : "bg-gray-100 border-gray-300 cursor-not-allowed"
            }`}
          >
            {inCart ? (
              <FiCheck className="w-4 h-4 text-green-600" />
            ) : (
              <FiPlus
                className={`w-4 h-4 ${
                  product.inStock
                    ? "text-gray-600 hover:text-green-600"
                    : "text-gray-400"
                }`}
              />
            )}
          </button>
        </div>
      </Link>

      {/* Product Info - darukade.com style */}
      <div className="p-4 border-t border-gray-100">
        {/* Add to Cart Button */}
        <div className="flex items-center justify-between mb-3">
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className={`border rounded-full p-2 transition-all duration-200 z-10 relative ${
              product.inStock
                ? inCart
                  ? "bg-green-100 border-green-500 text-green-600"
                  : "bg-white border-gray-300 hover:bg-green-50 hover:border-green-500"
                : "bg-gray-100 border-gray-300 cursor-not-allowed"
            }`}
          >
            {inCart ? (
              <FiCheck className="w-4 h-4 text-green-600" />
            ) : (
              <FiPlus
                className={`w-4 h-4 ${
                  product.inStock
                    ? "text-gray-600 hover:text-green-600"
                    : "text-gray-400"
                }`}
              />
            )}
          </button>
          {inCart && cartItem && (
            <span className="text-sm text-green-600 font-medium">
              در سبد: {cartItem.quantity}
            </span>
          )}
        </div>

        {/* Product Details Link */}
        <Link to={`/product/${product.id}`} className="block">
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
        </Link>
      </div>
    </motion.div>
  );
};

export default ProductCard;
