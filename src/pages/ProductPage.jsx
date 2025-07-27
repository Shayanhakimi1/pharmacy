import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { FiStar, FiHeart, FiShare2, FiShoppingCart } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import ProductCard from "../components/ProductCard";
import productsService from "../services/ProductsService";

const ProductPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [relatedProducts, setRelatedProducts] = useState([]);
  const { addToCart } = useCart();

  useEffect(() => {
    // Find product by ID
    const allProducts = productsService.getAllProducts();
    const foundProduct = allProducts.find((p) => p.id === parseInt(id));
    setProduct(foundProduct);

    // Get related products
    if (foundProduct) {
      const related = allProducts
        .filter(
          (p) =>
            p.category === foundProduct.category && p.id !== foundProduct.id
        )
        .slice(0, 4);
      setRelatedProducts(related);
    }
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      for (let i = 0; i < quantity; i++) {
        addToCart(product);
      }
    }
  };

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  const images = [product.image, product.image, product.image]; // Simulate multiple images

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <ol className="flex items-center space-x-2 space-x-reverse text-sm text-gray-500">
            <li>
              <a href="/" className="hover:text-primary">
                خانه
              </a>
            </li>
            <li>/</li>
            <li>
              <a href="/products" className="hover:text-primary">
                محصولات
              </a>
            </li>
            <li>/</li>
            <li className="text-gray-800">{product.name}</li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          {/* Product Images */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            {/* Main Image */}
            <div className="relative pb-[100%] bg-white rounded-lg overflow-hidden shadow-md">
              <img
                src={images[selectedImage]}
                alt={product.name}
                className="absolute inset-0 w-full h-full object-cover"
              />
              {product.originalPrice && (
                <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                  {Math.round(
                    ((product.originalPrice - product.price) /
                      product.originalPrice) *
                      100
                  )}
                  % تخفیف
                </div>
              )}
            </div>

            {/* Thumbnail Images */}
            <div className="flex space-x-2 space-x-reverse">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-20 h-20 rounded-md overflow-hidden border-2 ${
                    selectedImage === index
                      ? "border-primary"
                      : "border-gray-200"
                  }`}
                >
                  <img
                    src={image}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {/* Brand */}
            <p className="text-sm text-gray-500">{product.brand}</p>

            {/* Product Name */}
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 text-right">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center justify-end space-x-2 space-x-reverse">
              <span className="text-sm text-gray-500">
                ({product.reviews} نظر)
              </span>
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <FiStar
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(product.rating)
                        ? "text-yellow-400 fill-current"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <span className="font-medium">{product.rating}</span>
            </div>

            {/* Price */}
            <div className="text-right">
              <div className="flex items-center justify-end space-x-3 space-x-reverse">
                <span className="text-3xl font-bold text-primary">
                  {product.price.toLocaleString()} تومان
                </span>
                {product.originalPrice && (
                  <span className="text-xl text-gray-500 line-through">
                    {product.originalPrice.toLocaleString()}
                  </span>
                )}
              </div>
            </div>

            {/* Stock Status */}
            <div className="text-right">
              {product.inStock ? (
                <span className="text-green-600 font-medium">
                  موجود در انبار
                </span>
              ) : (
                <span className="text-red-600 font-medium">ناموجود</span>
              )}
            </div>

            {/* Quantity and Add to Cart */}
            <div className="flex items-center justify-end space-x-4 space-x-reverse">
              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="bg-primary text-white px-8 py-3 rounded-md hover:scale-105 transition-transform duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2 space-x-reverse"
              >
                <FiShoppingCart className="w-5 h-5" />
                <span>افزودن به سبد خرید</span>
              </button>

              <div className="flex items-center border border-gray-300 rounded-md">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 hover:bg-gray-100"
                >
                  -
                </button>
                <span className="px-4 py-2 font-medium">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2 hover:bg-gray-100"
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-end space-x-4 space-x-reverse">
              <button className="flex items-center space-x-2 space-x-reverse text-gray-600 hover:text-red-500 transition-colors">
                <FiHeart className="w-5 h-5" />
                <span>افزودن به علاقه‌مندی‌ها</span>
              </button>
              <button className="flex items-center space-x-2 space-x-reverse text-gray-600 hover:text-primary transition-colors">
                <FiShare2 className="w-5 h-5" />
                <span>اشتراک‌گذاری</span>
              </button>
            </div>

            {/* Tags */}
            <div className="text-right">
              <span className="text-sm text-gray-500 ml-2">برچسب‌ها:</span>
              {product.tags?.map((tag, index) => (
                <span
                  key={index}
                  className="inline-block bg-gray-100 text-gray-700 px-2 py-1 rounded-md text-xs ml-1 mb-1"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Product Details Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg shadow-md mb-12"
        >
          {/* Tab Headers */}
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 space-x-reverse px-6">
              {[
                { id: "description", label: "توضیحات" },
                { id: "specifications", label: "مشخصات" },
                { id: "reviews", label: "نظرات" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-2 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? "border-primary text-primary"
                      : "border-transparent text-gray-500 hover:text-gray-700"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === "description" && (
              <div className="text-right">
                <p className="text-gray-700 leading-relaxed">
                  {product.description}
                </p>
                <p className="text-gray-700 leading-relaxed mt-4">
                  این محصول با بالاترین کیفیت و استانداردهای بین‌المللی تولید
                  شده است. مناسب برای استفاده روزانه و دارای تأیید وزارت بهداشت
                  می‌باشد.
                </p>
              </div>
            )}

            {activeTab === "specifications" && (
              <div className="text-right">
                <table className="w-full">
                  <tbody className="space-y-2">
                    <tr className="border-b">
                      <td className="py-2 font-medium text-gray-800">برند:</td>
                      <td className="py-2 text-gray-600">{product.brand}</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2 font-medium text-gray-800">
                        دسته‌بندی:
                      </td>
                      <td className="py-2 text-gray-600">{product.category}</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2 font-medium text-gray-800">وضعیت:</td>
                      <td className="py-2 text-gray-600">
                        {product.inStock ? "موجود" : "ناموجود"}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="text-right">
                <div className="mb-6">
                  <h3 className="text-lg font-bold mb-4">نظرات کاربران</h3>
                  <div className="space-y-4">
                    {[1, 2, 3].map((review) => (
                      <div key={review} className="border-b pb-4">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2 space-x-reverse">
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <FiStar
                                  key={i}
                                  className="w-4 h-4 text-yellow-400 fill-current"
                                />
                              ))}
                            </div>
                            <span className="font-medium">کاربر {review}</span>
                          </div>
                          <span className="text-sm text-gray-500">
                            ۱۴۰۲/۱۲/۰{review}
                          </span>
                        </div>
                        <p className="text-gray-700">
                          محصول بسیار خوبی است و کیفیت عالی دارد. پیشنهاد
                          می‌کنم.
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              محصولات مرتبط
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </motion.section>
        )}
      </div>
    </div>
  );
};

export default ProductPage;
