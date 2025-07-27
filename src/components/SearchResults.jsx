import React from "react";
import ProductCard from "./ProductCard";
import { FiSearch } from "react-icons/fi";

const SearchResults = ({ query, results, isLoading }) => {
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
            <p className="text-gray-600">در حال جستجو...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!query) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8 pb-16">
          <div className="text-center py-12">
            <FiSearch className="mx-auto text-6xl text-gray-300 mb-4" />
            <h2 className="text-2xl font-semibold text-gray-600 mb-2">
              جستجو در محصولات
            </h2>
            <p className="text-gray-500">
              برای جستجو، کلمه مورد نظر خود را در کادر بالا وارد کنید
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8 pb-16">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            نتایج جستجو برای "{query}"
          </h1>
          <p className="text-gray-600">{results.length} محصول یافت شد</p>
        </div>

        {results.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <FiSearch className="mx-auto text-6xl text-gray-300 mb-4" />
            <h2 className="text-xl font-semibold text-gray-600 mb-2">
              محصولی یافت نشد
            </h2>
            <p className="text-gray-500 mb-6">
              متأسفانه محصولی با این کلمه کلیدی پیدا نشد. لطفاً کلمه دیگری
              امتحان کنید.
            </p>
            <div className="text-sm text-gray-500">
              <p className="mb-2">پیشنهادات:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>کلمات کلیدی کوتاه‌تر استفاده کنید</li>
                <li>املای کلمات را بررسی کنید</li>
                <li>از کلمات مترادف استفاده کنید</li>
              </ul>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {results.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchResults;
