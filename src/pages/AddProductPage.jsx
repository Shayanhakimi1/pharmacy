import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiArrowLeft,
  FiSave,
  FiPackage,
  FiDollarSign,
  FiImage,
  FiFileText,
} from "react-icons/fi";
import { useAdmin } from "../context/AdminContext";
import productsService from "../services/ProductsService";
import toast from "react-hot-toast";

const AddProductPage = () => {
  const navigate = useNavigate();
  const { isAdminAuthenticated } = useAdmin();

  // Redirect if not authenticated
  React.useEffect(() => {
    if (!isAdminAuthenticated) {
      navigate("/");
      toast.error("دسترسی غیرمجاز");
    }
  }, [isAdminAuthenticated, navigate]);

  const [formData, setFormData] = useState({
    name: "", // نام محصول
    category: "", // دسته‌بندی
    price: "", // قیمت
    originalPrice: "", // قیمت اصلی
    image: "", // تصویر
    description: "", // توضیحات
    brand: "", // برند
    inStock: true,
    rating: 4.5,
    reviews: 0,
  });

  const [isLoading, setIsLoading] = useState(false);

  const categories = [
    { value: "cosmetics", label: "آرایشی و بهداشتی" },
    { value: "supplements", label: "مکمل‌های غذایی" },
    { value: "sports-supplements", label: "مکمل‌های ورزشی" },
    { value: "mother-child", label: "مادر و کودک" },
    { value: "medical", label: "تجهیزات پزشکی" },
    { value: "pharmacy", label: "داروخانه" },
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const validateForm = () => {
    const errors = [];

    if (!formData.name.trim()) {
      errors.push("نام محصول الزامی است");
    }

    if (!formData.category) {
      errors.push("انتخاب دسته‌بندی الزامی است");
    }

    if (
      !formData.price ||
      isNaN(formData.price) ||
      parseFloat(formData.price) <= 0
    ) {
      errors.push("قیمت باید عددی مثبت باشد");
    }

    if (
      formData.originalPrice &&
      (isNaN(formData.originalPrice) || parseFloat(formData.originalPrice) <= 0)
    ) {
      errors.push("قیمت اصلی باید عددی مثبت باشد");
    }

    if (
      formData.originalPrice &&
      parseFloat(formData.originalPrice) <= parseFloat(formData.price)
    ) {
      errors.push("قیمت اصلی باید بیشتر از قیمت فروش باشد");
    }

    if (!formData.description.trim()) {
      errors.push("توضیحات محصول الزامی است");
    }

    return errors;
  };

  // These functions are now handled by ProductsService
  // const checkDuplicateProduct = () => { ... }
  // const getNextProductId = () => { ... }

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateForm();
    if (validationErrors.length > 0) {
      validationErrors.forEach((error) => toast.error(error));
      return;
    }

    setIsLoading(true);

    try {
      // Use ProductsService to add the product
      const result = productsService.addProduct({
        name: formData.name,
        category: formData.category,
        price: formData.price,
        originalPrice: formData.originalPrice,
        image: formData.image || "/src/assets/p8.jpg",
        description: formData.description,
        brand: formData.brand,
        inStock: formData.inStock,
        rating: formData.rating,
        reviews: formData.reviews,
      });

      if (result.success) {
        toast.success(result.message);

        // Reset form
        setFormData({
          name: "",
          category: "",
          price: "",
          originalPrice: "",
          image: "",
          description: "",
          brand: "",
          inStock: true,
          rating: 4.5,
          reviews: 0,
        });

        // Navigate to the category page to see the new product
        navigate(`/${formData.category}`);
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      console.error("Error adding product:", error);
      toast.error("خطا در افزودن محصول");
    } finally {
      setIsLoading(false);
    }
  };

  if (!isAdminAuthenticated) {
    return null; // Will redirect in useEffect
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8 pb-16">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4 space-x-reverse">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center text-gray-600 hover:text-gray-800 transition-colors"
            >
              <FiArrowLeft className="w-5 h-5 ml-2" />
              بازگشت
            </button>
            <h1 className="text-3xl font-bold text-gray-800">
              افزودن محصول جدید
            </h1>
          </div>
        </div>

        {/* Form */}
        <div className="max-w-4xl mx-auto">
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-lg shadow-sm p-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Product Name */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <FiPackage className="inline w-4 h-4 ml-1" />
                  نام محصول *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                  placeholder="نام محصول را وارد کنید"
                  required
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  دسته‌بندی *
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                  required
                >
                  <option value="">انتخاب دسته‌بندی</option>
                  {categories.map((cat) => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Brand */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  برند
                </label>
                <input
                  type="text"
                  name="brand"
                  value={formData.brand}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                  placeholder="نام برند"
                />
              </div>

              {/* Image URL */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <FiImage className="inline w-4 h-4 ml-1" />
                  تصویر محصول
                </label>
                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                  placeholder="آدرس تصویر محصول (اختیاری)"
                />
                <p className="text-xs text-gray-500 mt-1">
                  در صورت خالی گذاشتن، تصویر پیش‌فرض استفاده می‌شود
                </p>
              </div>

              {/* Price */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <FiDollarSign className="inline w-4 h-4 ml-1" />
                  قیمت فروش (تومان) *
                </label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                  placeholder="0"
                  min="0"
                  step="1000"
                  required
                />
              </div>

              {/* Original Price */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  قیمت اصلی (تومان)
                </label>
                <input
                  type="number"
                  name="originalPrice"
                  value={formData.originalPrice}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                  placeholder="0"
                  min="0"
                  step="1000"
                />
                <p className="text-xs text-gray-500 mt-1">
                  برای نمایش تخفیف، قیمت اصلی را وارد کنید
                </p>
              </div>

              {/* Description */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <FiFileText className="inline w-4 h-4 ml-1" />
                  توضیحات محصول *
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                  placeholder="توضیحات کامل محصول را وارد کنید"
                  required
                />
              </div>

              {/* Stock Status */}
              <div className="md:col-span-2">
                <label className="flex items-center space-x-3 space-x-reverse">
                  <input
                    type="checkbox"
                    name="inStock"
                    checked={formData.inStock}
                    onChange={handleInputChange}
                    className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
                  />
                  <span className="text-sm font-medium text-gray-700">
                    محصول موجود است
                  </span>
                </label>
              </div>
            </div>

            {/* Submit Button */}
            <div className="mt-8 flex justify-end space-x-4 space-x-reverse">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                انصراف
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className={`px-6 py-3 rounded-lg font-medium transition-colors flex items-center ${
                  isLoading
                    ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                    : "bg-green-600 hover:bg-green-700 text-white"
                }`}
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white ml-2"></div>
                    در حال ذخیره...
                  </>
                ) : (
                  <>
                    <FiSave className="w-4 h-4 ml-2" />
                    ذخیره محصول
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddProductPage;
