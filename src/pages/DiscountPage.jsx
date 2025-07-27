import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { FiSearch, FiFilter, FiGrid, FiList, FiPercent } from "react-icons/fi";
import productsService from "../services/ProductsService";
import { useCart } from "../context/CartContext";

const DiscountPage = () => {
  const { addToCart } = useCart();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedDiscount, setSelectedDiscount] = useState("all");
  const [sortBy, setSortBy] = useState("discount");
  const [viewMode, setViewMode] = useState("grid");
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 12;

  // Get all discounted products
  const allProducts = productsService.getAllProducts();
  const discountedProducts = allProducts.filter(
    (product) => product.hasDiscount === true
  );

  // Get unique categories from discounted products
  const categories = useMemo(() => {
    const uniqueCategories = [
      ...new Set(discountedProducts.map((product) => product.category)),
    ];
    return uniqueCategories.sort();
  }, [discountedProducts]);

  // Get unique discount percentages
  const discountPercentages = useMemo(() => {
    const uniqueDiscounts = [
      ...new Set(
        discountedProducts.map((product) => product.discountPercentage)
      ),
    ];
    return uniqueDiscounts.sort((a, b) => b - a);
  }, [discountedProducts]);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = discountedProducts.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory =
        selectedCategory === "all" || product.category === selectedCategory;
      const matchesDiscount =
        selectedDiscount === "all" ||
        product.discountPercentage.toString() === selectedDiscount;

      return matchesSearch && matchesCategory && matchesDiscount;
    });

    // Sort products
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "discount":
          return b.discountPercentage - a.discountPercentage;
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "name":
          return a.name.localeCompare(b.name, "fa");
        case "rating":
          return b.rating - a.rating;
        default:
          return 0;
      }
    });

    return filtered;
  }, [
    discountedProducts,
    searchTerm,
    selectedCategory,
    selectedDiscount,
    sortBy,
  ]);

  // Pagination
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * productsPerPage,
    currentPage * productsPerPage
  );

  // Format price for display
  const formatPrice = (price) => {
    return new Intl.NumberFormat("fa-IR").format(price);
  };

  const handleAddToCart = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  const handleProductClick = (productId) => {
    // Navigate to product detail page
    window.location.href = `/product/${productId}`;
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Page Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <FiPercent className="w-8 h-8 text-red-500 ml-2" />
            <h1 className="text-3xl font-bold text-gray-900">
              محصولات تخفیف‌دار
            </h1>
          </div>
          <p className="text-gray-600">
            {discountedProducts.length} محصول با تخفیف‌های ویژه
          </p>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* Search */}
            <div className="relative">
              <FiSearch className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="جستجو در محصولات..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pr-10 pl-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="all">همه دسته‌ها</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            {/* Discount Filter */}
            <select
              value={selectedDiscount}
              onChange={(e) => setSelectedDiscount(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="all">همه تخفیف‌ها</option>
              {discountPercentages.map((discount) => (
                <option key={discount} value={discount}>
                  {discount}% تخفیف
                </option>
              ))}
            </select>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="discount">بیشترین تخفیف</option>
              <option value="price-low">ارزان‌ترین</option>
              <option value="price-high">گران‌ترین</option>
              <option value="name">نام محصول</option>
              <option value="rating">بالاترین امتیاز</option>
            </select>

            {/* View Mode */}
            <div className="flex border border-gray-300 rounded-lg overflow-hidden">
              <button
                onClick={() => setViewMode("grid")}
                className={`flex-1 px-4 py-2 flex items-center justify-center ${
                  viewMode === "grid"
                    ? "bg-green-500 text-white"
                    : "bg-white text-gray-700"
                }`}
              >
                <FiGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`flex-1 px-4 py-2 flex items-center justify-center ${
                  viewMode === "list"
                    ? "bg-green-500 text-white"
                    : "bg-white text-gray-700"
                }`}
              >
                <FiList className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Results Summary */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-600">
            نمایش {paginatedProducts.length} محصول از {filteredProducts.length}{" "}
            محصول
          </p>
        </div>

        {/* Products Grid/List */}
        {paginatedProducts.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <FiPercent className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">محصول تخفیف‌داری یافت نشد</p>
            <p className="text-gray-400 mt-2">
              لطفاً فیلترهای خود را تغییر دهید
            </p>
          </div>
        ) : (
          <div
            className={`grid gap-6 ${
              viewMode === "grid"
                ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                : "grid-cols-1"
            }`}
          >
            {paginatedProducts.map((product) => (
              <div
                key={product.id}
                className={`bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer group ${
                  viewMode === "list" ? "flex" : ""
                }`}
                onClick={() => handleProductClick(product.id)}
              >
                {/* Product Image */}
                <div
                  className={`relative overflow-hidden ${
                    viewMode === "list"
                      ? "w-32 h-32 flex-shrink-0"
                      : "w-full h-48"
                  }`}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      e.target.src = "/src/assets/p8.jpg";
                    }}
                  />

                  {/* Discount Badge */}
                  <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-lg text-sm font-bold">
                    {product.discountPercentage}%
                  </div>
                </div>

                {/* Product Info */}
                <div className={`p-4 ${viewMode === "list" ? "flex-1" : ""}`}>
                  {/* Category */}
                  <span className="text-xs text-green-600 font-medium bg-green-50 px-2 py-1 rounded-full">
                    {product.category}
                  </span>

                  {/* Product Name */}
                  <h3
                    className={`font-semibold text-gray-900 mt-2 mb-2 ${
                      viewMode === "list" ? "text-base" : "text-sm line-clamp-2"
                    }`}
                  >
                    {product.name}
                  </h3>

                  {/* Brand */}
                  {product.brand && (
                    <p className="text-xs text-gray-500 mb-2">
                      {product.brand}
                    </p>
                  )}

                  {/* Prices */}
                  <div className="flex flex-col space-y-1 mb-3">
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-green-600">
                        {formatPrice(product.price)} تومان
                      </span>
                    </div>
                    <div className="text-sm text-gray-400 line-through">
                      {formatPrice(product.originalPrice)} تومان
                    </div>
                    <div className="text-sm text-red-600 font-medium">
                      صرفه‌جویی:{" "}
                      {formatPrice(product.originalPrice - product.price)} تومان
                    </div>
                  </div>

                  {/* Add to Cart Button */}
                  <button
                    onClick={(e) => handleAddToCart(e, product)}
                    className="w-full bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors duration-300"
                  >
                    افزودن به سبد خرید
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center mt-8">
            <div className="flex space-x-2 space-x-reverse">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      currentPage === page
                        ? "bg-green-500 text-white"
                        : "bg-white text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    {page}
                  </button>
                )
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DiscountPage;
