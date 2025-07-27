import React from "react";
import { FiX, FiStar, FiShoppingCart, FiCheck } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import toast from "react-hot-toast";
import p8Image from "../assets/p8.jpg";

const ProductDetailModal = ({ product, isOpen, onClose }) => {
  const { addToCart, isInCart, getCartItem } = useCart();

  const formatPrice = (price) => {
    return new Intl.NumberFormat("fa-IR").format(price);
  };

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

  if (!isOpen || !product) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Background Overlay */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal Container */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative w-full max-w-4xl transform overflow-hidden rounded-2xl bg-white shadow-2xl transition-all">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute left-4 top-4 z-10 rounded-full bg-gray-100 p-2 text-gray-500 hover:bg-gray-200 hover:text-gray-700 transition-colors"
          >
            <FiX className="h-6 w-6" />
          </button>

          {/* Modal Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
            {/* Product Image */}
            <div className="relative">
              <img
                src={p8Image}
                alt={product.name}
                className="w-full h-96 object-cover rounded-lg"
                onError={(e) => {
                  e.target.src = "https://via.placeholder.com/400x400/e5e7eb/6b7280?text=عکس+محصول";
                }}
              />
              
              {/* Discount Badge */}
              {discountPercentage > 0 && (
                <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                  {discountPercentage}% تخفیف
                </div>
              )}

              {/* Stock Status */}
              <div className="absolute top-4 left-4">
                {product.inStock ? (
                  <div className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center">
                    <FiCheck className="w-4 h-4 mr-1" />
                    موجود
                  </div>
                ) : (
                  <div className="bg-gray-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    ناموجود
                  </div>
                )}
              </div>
            </div>

            {/* Product Info */}
            <div className="flex flex-col">
              {/* Brand */}
              <div className="text-sm text-blue-600 font-medium mb-2">
                {product.brand}
              </div>
              
              {/* Product Name */}
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <FiStar
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating || 0)
                          ? "text-yellow-400 fill-current"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-lg font-medium text-gray-700 mr-2">
                  {product.rating?.toFixed(1)}
                </span>
                <span className="text-sm text-gray-500 mr-2">
                  ({product.reviews} نظر)
                </span>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  توضیحات محصول
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Price */}
              <div className="mb-6">
                {product.originalPrice > product.price && (
                  <div className="flex items-center mb-2">
                    <span className="text-lg text-gray-500 line-through mr-2">
                      {formatPrice(product.originalPrice)} تومان
                    </span>
                    <span className="text-sm bg-red-100 text-red-600 px-2 py-1 rounded">
                      {discountPercentage}% تخفیف
                    </span>
                  </div>
                )}
                <div className="text-3xl font-bold text-green-600">
                  {formatPrice(product.price)} تومان
                </div>
              </div>

              {/* Add to Cart Section */}
              <div className="mt-auto">
                <button
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className={`w-full py-4 px-6 rounded-lg font-bold text-lg transition-colors duration-200 flex items-center justify-center ${
                    product.inStock
                      ? inCart
                        ? "bg-green-100 text-green-700 border-2 border-green-300"
                        : "bg-green-600 hover:bg-green-700 text-white"
                      : "bg-gray-300 text-gray-500 cursor-not-allowed"
                  }`}
                >
                  <FiShoppingCart className="w-5 h-5 ml-2" />
                  {!product.inStock
                    ? "ناموجود"
                    : inCart
                    ? `در سبد (${cartItem?.quantity})`
                    : "افزودن به سبد خرید"}
                </button>

                {inCart && (
                  <p className="text-center text-sm text-green-600 mt-2">
                    این محصول در سبد خرید شما موجود است
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailModal;
