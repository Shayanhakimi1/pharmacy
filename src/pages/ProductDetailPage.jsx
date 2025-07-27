import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  FiArrowLeft,
  FiStar,
  FiShoppingCart,
  FiCheck,
  FiHeart,
  FiShare2,
} from "react-icons/fi";
import { useCart } from "../context/CartContext";
import productsService from "../services/ProductsService";
import ProductCard from "../components/ProductCard";
import toast from "react-hot-toast";
import p8Image from "../assets/p8.jpg";

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, isInCart, getCartItem } = useCart();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    // Find product by ID
    const foundProduct = productsService.getProductById(parseInt(id));
    if (foundProduct) {
      setProduct(foundProduct);

      // Get related products from same category
      const related = productsService
        .getProductsByCategory(foundProduct.category)
        .filter((p) => p.id !== foundProduct.id)
        .slice(0, 4);
      setRelatedProducts(related);
    } else {
      // Product not found, redirect to home
      navigate("/");
    }
  }, [id, navigate]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat("fa-IR").format(price);
  };

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    toast.success(`${product.name} (${quantity} عدد) به سبد خرید اضافه شد`);
  };

  const getCategoryName = (category) => {
    const categoryNames = {
      cosmetics: "آرایشی و بهداشتی",
      supplements: "مکمل غذایی",
      "sports-supplements": "مکمل ورزشی",
      "mother-child": "مادر و کودک",
      medical: "تجهیزات پزشکی",
      pharmacy: "داروخانه",
    };
    return categoryNames[category] || category;
  };

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">در حال بارگذاری...</p>
        </div>
      </div>
    );
  }

  const discountPercentage = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
      )
    : 0;

  const cartItem = getCartItem(product.id);
  const inCart = isInCart(product.id);

  // Mock images array (using same image for gallery)
  const productImages = [p8Image, p8Image, p8Image];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8 pb-16">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 space-x-reverse text-sm text-gray-600 mb-6">
          <Link to="/" className="hover:text-green-600 transition-colors">
            خانه
          </Link>
          <span>/</span>
          <Link
            to={`/${product.category}`}
            className="hover:text-green-600 transition-colors"
          >
            {getCategoryName(product.category)}
          </Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Product Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative bg-white rounded-lg overflow-hidden shadow-sm">
              <img
                src={productImages[activeImageIndex]}
                alt={product.name}
                className="w-full h-96 object-cover"
                onError={(e) => {
                  e.target.src =
                    "https://via.placeholder.com/400x400/e5e7eb/6b7280?text=عکس+محصول";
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

            {/* Thumbnail Images */}
            <div className="flex space-x-2 space-x-reverse">
              {productImages.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImageIndex(index)}
                  className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                    activeImageIndex === index
                      ? "border-green-500"
                      : "border-gray-200"
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Brand */}
            <div className="text-sm text-blue-600 font-medium">
              {product.brand}
            </div>

            {/* Product Name */}
            <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center space-x-2 space-x-reverse">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <FiStar
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(product.rating || 4.5)
                        ? "text-yellow-400 fill-current"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <span className="text-lg font-medium text-gray-700">
                {(product.rating || 4.5).toFixed(1)}
              </span>
              <span className="text-sm text-gray-500">
                ({product.reviews || 23} نظر)
              </span>
            </div>

            {/* Price */}
            <div className="space-y-2">
              {product.originalPrice > product.price && (
                <div className="flex items-center space-x-2 space-x-reverse">
                  <span className="text-lg text-gray-500 line-through">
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

            {/* Description */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-gray-800">
                توضیحات محصول
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Quantity and Add to Cart */}
            <div className="space-y-4">
              <div className="flex items-center space-x-4 space-x-reverse">
                <span className="text-gray-700 font-medium">تعداد:</span>
                <div className="flex items-center border border-gray-300 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-2 hover:bg-gray-50 transition-colors"
                  >
                    -
                  </button>
                  <span className="px-4 py-2 border-x border-gray-300 min-w-[60px] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-2 hover:bg-gray-50 transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex space-x-3 space-x-reverse">
                <button
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className={`flex-1 py-3 px-6 rounded-lg font-bold text-lg transition-colors duration-200 flex items-center justify-center ${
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

                <button className="p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  <FiHeart className="w-6 h-6 text-gray-600" />
                </button>

                <button className="p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  <FiShare2 className="w-6 h-6 text-gray-600" />
                </button>
              </div>

              {inCart && (
                <p className="text-center text-sm text-green-600">
                  این محصول در سبد خرید شما موجود است
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">محصولات مرتبط</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </div>
        )}

        {/* Back Button */}
        <div className="mt-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center text-gray-600 hover:text-gray-800 transition-colors"
          >
            <FiArrowLeft className="w-5 h-5 ml-2" />
            بازگشت
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
