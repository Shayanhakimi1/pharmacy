import React from "react";
import ProductCard from "../components/ProductCard";
import productsService from "../services/ProductsService";

const SupplementsPage = () => {
  const supplementsProducts =
    productsService.getProductsByCategory("supplements");

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8 pb-16">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          مکمل غذایی و کمک درمانی
        </h1>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {supplementsProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Empty State */}
        {supplementsProducts.length === 0 && (
          <div className="bg-white rounded-lg shadow-sm p-6 text-center">
            <p className="text-gray-600">محصولی در این دسته‌بندی یافت نشد</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SupplementsPage;
