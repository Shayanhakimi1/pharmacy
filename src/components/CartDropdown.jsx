import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { FiShoppingCart, FiX } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import p8Image from "../assets/p8.jpg";

const CartDropdown = () => {
  const { items, getCartTotal, getCartItemsCount } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const dropdownRef = useRef(null);

  // Check if mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat("fa-IR").format(price);
  };

  const displayItems = items.slice(0, 3); // Show only first 3 items
  const hasMoreItems = items.length > 3;

  const handleMouseEnter = () => {
    if (!isMobile) {
      setIsOpen(true);
    }
  };

  const handleMouseLeave = () => {
    if (!isMobile) {
      setIsOpen(false);
    }
  };

  const handleClick = () => {
    if (isMobile) {
      setIsOpen(!isOpen);
    } else {
      // On desktop, clicking the cart icon goes to cart page
      window.location.href = "/cart";
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Cart Button */}
      <button
        className="relative p-2 hover:bg-gray-50 rounded-lg transition-colors"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
      >
        <FiShoppingCart className="text-xl text-gray-600" />
        {getCartItemsCount() > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
            {getCartItemsCount()}
          </span>
        )}
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div
          className={`bg-white rounded-lg shadow-lg border border-gray-200 z-50 ${
            isMobile
              ? "fixed top-16 left-4 right-4 w-auto"
              : "absolute left-0 mt-2 w-80"
          }`}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {/* Header */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-800">
                سبد خرید ({getCartItemsCount()} آیتم)
              </h3>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Cart Items */}
          {items.length === 0 ? (
            <div className="p-6 text-center">
              <FiShoppingCart className="mx-auto text-3xl text-gray-300 mb-2" />
              <p className="text-gray-500">سبد خرید شما خالی است</p>
            </div>
          ) : (
            <>
              <div className="max-h-64 overflow-y-auto">
                {displayItems.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 border-b border-gray-100 last:border-b-0"
                  >
                    <div className="flex items-center space-x-3 space-x-reverse">
                      {/* Product Image */}
                      <div className="flex-shrink-0">
                        <img
                          src={p8Image}
                          alt={item.name}
                          className="w-12 h-12 object-cover rounded-lg"
                          onError={(e) => {
                            e.target.src =
                              "https://via.placeholder.com/48x48/e5e7eb/6b7280?text=عکس";
                          }}
                        />
                      </div>

                      {/* Product Info */}
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium text-gray-900 truncate">
                          {item.name}
                        </h4>
                        <div className="flex items-center justify-between mt-1">
                          <span className="text-xs text-gray-500">
                            تعداد: {item.quantity}
                          </span>
                          <span className="text-sm font-semibold text-green-600">
                            {formatPrice(item.price * item.quantity)} تومان
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Show More Items Indicator */}
                {hasMoreItems && (
                  <div className="p-3 text-center border-b border-gray-100">
                    <span className="text-sm text-gray-500">
                      و {items.length - 3} آیتم دیگر...
                    </span>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="p-4 bg-gray-50">
                {/* Total */}
                <div className="flex justify-between items-center mb-3">
                  <span className="font-semibold text-gray-800">جمع کل:</span>
                  <span className="font-bold text-green-600">
                    {formatPrice(getCartTotal())} تومان
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="space-y-2">
                  <Link
                    to="/cart"
                    onClick={() => setIsOpen(false)}
                    className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg font-medium transition-colors text-center block"
                  >
                    مشاهده سبد خرید
                  </Link>
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      // Add checkout functionality here
                    }}
                    className="w-full border border-green-600 text-green-600 hover:bg-green-50 py-2 px-4 rounded-lg font-medium transition-colors"
                  >
                    تسویه حساب
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default CartDropdown;
